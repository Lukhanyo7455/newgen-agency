import os
import time
import requests
from dotenv import load_dotenv

load_dotenv("/app/backend/.env")
KEY = os.environ["EMERGENT_LLM_KEY"]
# Fal Universal Key supports queue inference through Emergent proxy, not Platform APIs.
BASE = os.environ.get("INTEGRATION_PROXY_URL", "https://integrations.emergentagent.com").rstrip("/") + "/api/v1/fal"
H = {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"}
ENDPOINT = "cassetteai/music-generator"
PROMPT = (
    "Cinematic modern tech commercial soundtrack, instrumental, 120 BPM, pulsing synth bass, "
    "warm analog pads, crisp electronic drums, uplifting and confident, building energy, "
    "polished premium agency showreel, no vocals"
)

r = requests.post(f"{BASE}/proxy", headers={**H, "X-Fal-Target-Url": f"https://queue.fal.run/{ENDPOINT}"},
                  json={"prompt": PROMPT, "duration": 48}, timeout=60)
print("submit", r.status_code, r.text[:300])
r.raise_for_status()
sub = r.json()
deadline = time.monotonic() + 600
while time.monotonic() < deadline:
    s = requests.get(sub["status_url"], headers=H, timeout=30).json()
    st = (s.get("status") or "").upper()
    if st in {"COMPLETED", "OK"}:
        res = requests.get(sub["response_url"], headers=H, timeout=60).json()
        url = res["audio_file"]["url"]
        audio = requests.get(url, timeout=120)
        audio.raise_for_status()
        ext = url.split("?")[0].rsplit(".", 1)[-1]
        out = f"/app/scripts/showreel-music.{ext}"
        open(out, "wb").write(audio.content)
        print("saved", out, len(audio.content))
        break
    if st in {"FAILED", "ERROR", "CANCELLED", "CANCELED"}:
        print("failed", s)
        break
    time.sleep(3)
