import json
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from pathlib import Path

TZ_VN = timezone(timedelta(hours=7))


def fetch_text(url: str, timeout: int = 15) -> str:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (VuHubBot/1.0)"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def get_jpy_vnd():
    try:
        raw = fetch_text("https://open.er-api.com/v6/latest/JPY")
        data = json.loads(raw)
        rate = data.get("rates", {}).get("VND")
        if rate:
            return round(float(rate), 2)
    except Exception:
        pass
    return None


def get_news():
    items = []
    urls = [
        "https://news.google.com/rss/search?q=%C4%91i%20Nh%E1%BA%ADt%20lao%20%C4%91%E1%BB%99ng&hl=vi&gl=VN&ceid=VN:vi",
        "https://news.google.com/rss/search?q=Japan%20economy%20yen&hl=en-US&gl=US&ceid=US:en",
    ]
    for url in urls:
        try:
            xml_data = fetch_text(url)
            root = ET.fromstring(xml_data)
            for item in root.findall("./channel/item")[:5]:
                title = (item.findtext("title") or "").strip()
                link = (item.findtext("link") or "").strip()
                pub = (item.findtext("pubDate") or "").strip()
                if title and link:
                    items.append({"title": title, "link": link, "published": pub})
        except Exception:
            continue
    return items[:8]


def main():
    out_path = Path("data/news.json")
    out_path.parent.mkdir(parents=True, exist_ok=True)

    payload = {
        "updated_at": datetime.now(TZ_VN).isoformat(),
        "jpy_vnd": get_jpy_vnd(),
        "news": get_news(),
    }

    out_path.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
