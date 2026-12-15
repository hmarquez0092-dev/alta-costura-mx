# René Fosado México API regression tests: content, settings (public/admin), auth, openapi, sitemap
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
ADMIN_PW = "RFcouture-2026-xHWor4F7xw3P"  # from /app/memory/test_credentials.md


@pytest.fixture(scope="module")
def s():
    return requests.Session()


@pytest.fixture(scope="module")
def token(s):
    r = s.post(f"{BASE_URL}/api/admin/login", json={"password": ADMIN_PW})
    if r.status_code != 200:
        pytest.skip("admin login failed")
    return r.json()["token"]


@pytest.fixture(scope="module")
def original_settings(s):
    orig = s.get(f"{BASE_URL}/api/settings").json()
    yield orig
    # restore original settings (WhatsApp empty by default)
    t = s.post(f"{BASE_URL}/api/admin/login", json={"password": ADMIN_PW}).json()["token"]
    s.put(f"{BASE_URL}/api/settings", json=orig, headers={"Authorization": f"Bearer {t}"})


# Content
class TestContent:
    def test_content_10_dresses(self, s):
        r = s.get(f"{BASE_URL}/api/content")
        assert r.status_code == 200
        d = r.json()
        assert "_id" not in d
        assert len(d["dresses"]) == 10
        slugs = [x["slug"] for x in d["dresses"]]
        assert slugs[0] == "perlas-del-pacifico"
        assert "noir-sculpte" in slugs
        assert [c["slug"] for c in d["collections"]] == ["novias", "xv-anos", "reinas", "gala", "piezas-especiales"]
        assert "estelar" in d

    def test_no_novias_dresses(self, s):
        d = s.get(f"{BASE_URL}/api/content").json()
        assert not [x for x in d["dresses"] if x["collection"] == "novias"]

    def test_media_dress_slugs_valid(self, s):
        d = s.get(f"{BASE_URL}/api/content").json()
        slugs = {x["slug"] for x in d["dresses"]}
        for k, m in d["media"].items():
            if m.get("dressSlug"):
                assert m["dressSlug"] in slugs, k

    def test_openapi(self, s):
        r = s.get(f"{BASE_URL}/api/openapi.json")
        assert r.status_code == 200
        assert "/api/settings" in r.json()["paths"]

    def test_sitemap(self, s):
        r = s.get(f"{BASE_URL}/api/sitemap.xml")
        assert r.status_code == 200
        assert "/vestido/perlas-del-pacifico" in r.text


# Auth + settings
class TestSettings:
    def test_get_settings_public(self, s):
        r = s.get(f"{BASE_URL}/api/settings")
        assert r.status_code == 200
        assert "whatsapp" in r.json()

    def test_put_no_token_401(self, s):
        r = s.put(f"{BASE_URL}/api/settings", json={"whatsapp": "5212221234567"})
        assert r.status_code == 401

    def test_put_bad_token_401(self, s):
        r = s.put(f"{BASE_URL}/api/settings", json={}, headers={"Authorization": "Bearer xyz"})
        assert r.status_code == 401

    def test_login_wrong(self, s):
        r = s.post(f"{BASE_URL}/api/admin/login", json={"password": "wrong"})
        assert r.status_code == 401
        assert r.json()["detail"] == "Contraseña incorrecta"

    def test_admin_me(self, s, token):
        r = s.get(f"{BASE_URL}/api/admin/me", headers={"Authorization": f"Bearer {token}"})
        assert r.status_code == 200 and r.json()["ok"] is True

    def test_put_valid_persists(self, s, token, original_settings):
        payload = {**original_settings, "whatsapp": "5212221234567", "instagram": "https://www.instagram.com/renefosado.mexico/"}
        r = s.put(f"{BASE_URL}/api/settings", json=payload, headers={"Authorization": f"Bearer {token}"})
        assert r.status_code == 200
        g = s.get(f"{BASE_URL}/api/settings").json()
        assert g["whatsapp"] == "5212221234567"
        assert "updated_at" not in g

    def test_put_invalid_whatsapp(self, s, token, original_settings):
        r = s.put(f"{BASE_URL}/api/settings", json={**original_settings, "whatsapp": "12ab"}, headers={"Authorization": f"Bearer {token}"})
        assert r.status_code == 422
        assert r.json()["detail"]["message"] == "Número inválido"

    def test_put_invalid_url(self, s, token, original_settings):
        r = s.put(f"{BASE_URL}/api/settings", json={**original_settings, "facebook": "facebook.com/x"}, headers={"Authorization": f"Bearer {token}"})
        assert r.status_code == 422
        assert r.json()["detail"]["field"] == "facebook"

    def test_put_invalid_email(self, s, token, original_settings):
        r = s.put(f"{BASE_URL}/api/settings", json={**original_settings, "email": "abc"}, headers={"Authorization": f"Bearer {token}"})
        assert r.status_code == 422
