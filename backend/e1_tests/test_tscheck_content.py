import json
def test_content(c):
    r=c.get("/content"); assert r.status_code==200
    s=json.dumps(r.json(),ensure_ascii=False)
    for t in ["Miss World","Maryely Leal","Hyderabad","Eduarda Braum","Cassandra García Olea","solamente es fierro sin una misión"]: assert t in s, t
