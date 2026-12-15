import hmac
import json
import logging
import os
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path

import jwt
from dotenv import load_dotenv
from fastapi import APIRouter, Depends, FastAPI, Header, HTTPException, Request
from fastapi.responses import Response
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]
ADMIN_PASSWORD = os.environ['ADMIN_PASSWORD']
JWT_SECRET = os.environ['JWT_SECRET']
SEED_PATH = ROOT_DIR / 'seed' / 'content.json'

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

app = FastAPI(title="René Fosado México API", openapi_url="/api/openapi.json", docs_url="/api/docs")
api = APIRouter(prefix="/api")

SETTINGS_ID = "settings"
CONTENT_ID = "site"
URL_FIELDS = ["instagram", "facebook", "tiktok", "youtube", "x", "other_url"]
DEFAULT_SETTINGS = {
    "whatsapp": "", "email": "", "address": "",
    "instagram": "https://www.instagram.com/renefosado.mexico/",
    "facebook": "", "tiktok": "", "youtube": "", "x": "", "other_name": "", "other_url": "",
}


class SiteSettings(BaseModel):
    whatsapp: str = ""
    email: str = ""
    address: str = ""
    instagram: str = ""
    facebook: str = ""
    tiktok: str = ""
    youtube: str = ""
    x: str = ""
    other_name: str = ""
    other_url: str = ""


class LoginIn(BaseModel):
    password: str


def validate_settings(s: SiteSettings) -> SiteSettings:
    data = {k: (v or "").strip() for k, v in s.model_dump().items()}
    if data["whatsapp"] and (not data["whatsapp"].isdigit() or len(data["whatsapp"]) < 10):
        raise HTTPException(422, {"field": "whatsapp", "message": "Número inválido"})
    if data["email"] and not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", data["email"]):
        raise HTTPException(422, {"field": "email", "message": "Correo inválido"})
    for f in URL_FIELDS:
        if data[f] and not re.match(r"^https?://", data[f]):
            raise HTTPException(422, {"field": f, "message": "URL inválida"})
    return SiteSettings(**data)


def require_admin(authorization: str = Header(default="")) -> None:
    token = authorization.removeprefix("Bearer ").strip()
    if not token:
        raise HTTPException(401, "No autorizado")
    try:
        jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
    except jwt.PyJWTError:
        raise HTTPException(401, "No autorizado")


@api.get("/")
async def root():
    return {"message": "René Fosado México"}


@api.get("/content")
async def get_content():
    doc = await db.site_content.find_one({"_id": CONTENT_ID}, {"_id": 0})
    if not doc:
        raise HTTPException(503, "Contenido no disponible")
    return doc


@api.get("/settings", response_model=SiteSettings)
async def get_settings():
    doc = await db.site_settings.find_one({"_id": SETTINGS_ID}, {"_id": 0}) or {}
    return SiteSettings(**doc)


@api.put("/settings", response_model=SiteSettings, dependencies=[Depends(require_admin)])
async def put_settings(payload: SiteSettings):
    clean = validate_settings(payload)
    doc = {**clean.model_dump(), "updated_at": datetime.now(timezone.utc).isoformat()}
    await db.site_settings.update_one({"_id": SETTINGS_ID}, {"$set": doc}, upsert=True)
    return clean


@api.post("/admin/login")
async def admin_login(body: LoginIn):
    if not hmac.compare_digest(body.password.encode(), ADMIN_PASSWORD.encode()):
        raise HTTPException(401, "Contraseña incorrecta")
    exp = datetime.now(timezone.utc) + timedelta(hours=12)
    token = jwt.encode({"sub": "admin", "exp": exp}, JWT_SECRET, algorithm="HS256")
    return {"token": token}


@api.get("/admin/me", dependencies=[Depends(require_admin)])
async def admin_me():
    return {"ok": True}


@api.get("/sitemap.xml")
async def sitemap(request: Request):
    host = request.headers.get("x-forwarded-host") or request.headers.get("host")
    base = f"https://{host}"
    content = await db.site_content.find_one({"_id": CONTENT_ID}, {"dresses.slug": 1}) or {}
    paths = ["/", "/aviso-de-privacidad", "/terminos"] + [f"/vestido/{d['slug']}" for d in content.get("dresses", [])]
    urls = "".join(f"<url><loc>{base}{p}</loc></url>" for p in paths)
    xml = f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>'
    return Response(xml, media_type="application/xml")


async def seed() -> None:
    seed_doc = json.loads(SEED_PATH.read_text(encoding="utf-8"))
    current = await db.site_content.find_one({"_id": CONTENT_ID}, {"version": 1})
    if not current or current.get("version") != seed_doc["version"]:
        await db.site_content.replace_one({"_id": CONTENT_ID}, {"_id": CONTENT_ID, **seed_doc}, upsert=True)
        logger.info("Content seeded, version %s", seed_doc["version"])
    if not await db.site_settings.find_one({"_id": SETTINGS_ID}):
        await db.site_settings.insert_one({"_id": SETTINGS_ID, **DEFAULT_SETTINGS})


app.include_router(api)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ['CORS_ORIGINS'].split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def on_startup():
    await seed()


@app.on_event("shutdown")
async def on_shutdown():
    client.close()
