from conftest import PW
def test_wrong_password(c):
    r=c.post("/admin/login",json={"password":"tscheck-wrong"}); assert r.status_code==401 and "Contraseña incorrecta" in r.text
def test_put_without_token(c):
    r=c.put("/settings",json={"whatsapp":"5212221234567"}); assert r.status_code==401
def test_login_save_invalid_and_restore(c):
    orig=c.get("/settings").json()
    t=c.post("/admin/login",json={"password":PW}).json()["token"]; h={"Authorization":f"Bearer {t}"}
    try:
        r=c.put("/settings",headers=h,json={**orig,"whatsapp":"12ab"}); assert r.status_code==422 and "Número inválido" in r.text
        r=c.put("/settings",headers=h,json={**orig,"whatsapp":"5212221234567"}); assert r.status_code==200
        assert c.get("/settings").json()["whatsapp"]=="5212221234567"
    finally:
        c.put("/settings",headers=h,json=orig)
