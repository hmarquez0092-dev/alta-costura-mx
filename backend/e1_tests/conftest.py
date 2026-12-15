import httpx, pytest
BASE="http://localhost:8001/api"
PW="RFcouture-2026-xHWor4F7xw3P"
@pytest.fixture
def c():
    with httpx.Client(base_url=BASE, timeout=20) as c: yield c
