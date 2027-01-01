#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Cap nhat data/news.json moi ngay bang Python stdlib (khong can pip install).
Lay tin RSS Google News (tieng Viet) va ty gia tham khao JPY/VND.
"""

from __future__ import annotations

import email.utils
import html
import json
import re
import unicodedata
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

VN_TZ = timezone(timedelta(hours=7))
DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "news.json"

WEEKDAYS_VI = {
    0: "Thứ Hai",
    1: "Thứ Ba",
    2: "Thứ Tư",
    3: "Thứ Năm",
    4: "Thứ Sáu",
    5: "Thứ Bảy",
    6: "Chủ Nhật",
}

FEEDS = [
    {
        "category": "auto_tokutei",
        "label": "Ô tô & Tokutei",
        "query": '(kỹ sư ô tô Nhật Bản OR tokutei ginou OR "kỹ năng đặc định" ô tô)',
        "limit": 6,
        "days": 30,
    },
    {
        "category": "visa_policy",
        "label": "Visa & Chính sách",
        "query": '("lao động Việt Nam" Nhật Bản OR "kỹ năng đặc định" OR "visa kỹ sư" Nhật OR nhập cư Nhật Bản)',
        "limit": 6,
        "days": 30,
    },
    {
        "category": "yen_economy",
        "label": "Tỷ giá & Kinh tế Nhật",
        "query": "(tỷ giá yên Nhật hôm nay OR đồng yên Nhật)",
        "limit": 5,
    },
    {
        "category": "japan_general",
        "label": "Nhật Bản chung",
        "query": "(đời sống Nhật Bản OR việc làm Nhật Bản)",
        "limit": 4,
    },
]

USER_AGENT = (
    "Mozilla/5.0 (compatible; VuHubDailyBot/1.0; +https://github.com/)"
)


def strip_html(text: str) -> str:
    if not text:
        return ""
    unescaped = html.unescape(text)
    cleaned = re.sub(r"<[^>]+>", " ", unescaped)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned


def is_safe_url(url: str) -> bool:
    return bool(url) and (url.startswith("https://") or url.startswith("http://"))


def fetch_url(url: str, timeout: int = 15) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def parse_pub_date(raw: str | None) -> tuple[str | None, float]:
    if not raw:
        return None, 0.0
    try:
        dt = email.utils.parsedate_to_datetime(raw)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        dt_vn = dt.astimezone(VN_TZ)
        return dt_vn.strftime("%d/%m/%Y %H:%M"), dt.timestamp()
    except Exception:
        return None, 0.0


# Chỉ giữ tin mà TIÊU ĐỀ đúng chủ đề
JAPAN = r"\bnhật\b(?! (ký|vượng))|\btokutei\b|kỹ năng đặc định"
MUST = {
    "auto_tokutei": r"ô tô|\bxe\b|kỹ sư|tokutei|kỹ năng đặc định",
    "visa_policy": r"lao động|thực tập sinh|kỹ năng đặc định|tokutei|nhập cư|tư cách lưu trú|kỹ sư|(visa|thị thực).*(làm việc|kỹ năng)",
    "yen_economy": r"\byên\b|\byen\b|\bjpy\b",
    "japan_general": r"việc làm|lao động|lương|làm thêm|tuyển dụng",
}
SKIP = r"du lịch|du khách|hàn quốc|trung quốc|đài loan|\busd\b"


def is_relevant(category: str, title: str) -> bool:
    t = unicodedata.normalize("NFC", title).lower()
    if category == "yen_economy":  # tin "USD/yên" vẫn hữu ích
        return bool(re.search(MUST[category], t))
    return bool(re.search(JAPAN, t) and re.search(MUST[category], t) and not re.search(SKIP, t))


def fetch_rss_items(feed: dict) -> list[dict]:
    encoded_q = urllib.parse.quote(feed["query"] + f" when:{feed.get('days', 7)}d")
    url = (
        f"https://news.google.com/rss/search"
        f"?q={encoded_q}&hl=vi&gl=VN&ceid=VN:vi"
    )
    raw = fetch_url(url)
    root = ET.fromstring(raw)
    items: list[dict] = []
    for node in root.findall(".//item"):
        title = strip_html(node.findtext("title") or "")
        link = (node.findtext("link") or "").strip()
        pub_raw = node.findtext("pubDate")
        source_el = node.find("source")
        source = strip_html(source_el.text if source_el is not None else "")
        if not title or not is_safe_url(link) or not is_relevant(feed["category"], title):
            continue
        # Remove trailing " - Source" Google News appends when source matches
        if source and title.endswith(f" - {source}"):
            title = title[: -(len(source) + 3)].strip()
        pub_vn, sort_ts = parse_pub_date(pub_raw)
        items.append(
            {
                "category": feed["category"],
                "category_label": feed["label"],
                "title": title,
                "source": source or "Google News",
                "url": link,
                "published_at_vn": pub_vn,
                "sort_ts": sort_ts,
            }
        )
    items.sort(key=lambda x: x["sort_ts"], reverse=True)
    return items[: feed["limit"]]


def fetch_jpy_vnd() -> dict:
    # Public no-key reference FX endpoint (ExchangeRate-API open access)
    url = "https://open.er-api.com/v6/latest/JPY"
    raw = fetch_url(url, timeout=15)
    payload = json.loads(raw.decode("utf-8"))
    if payload.get("result") != "success":
        raise ValueError("FX endpoint returned non-success result")
    rate = payload.get("rates", {}).get("VND")
    if not isinstance(rate, (int, float)) or rate <= 0:
        raise ValueError("Invalid VND rate value")
    return {
        "rate": round(float(rate), 2),
        "source": "open.er-api.com (tỷ giá tham khảo)",
        "updated_at": payload.get("time_last_update_utc"),
    }


def load_previous() -> dict:
    if DATA_PATH.exists():
        try:
            return json.loads(DATA_PATH.read_text(encoding="utf-8"))
        except Exception:
            return {}
    return {}


def main() -> None:
    now_vn = datetime.now(VN_TZ)
    prev = load_previous()
    errors: list[str] = []
    collected: list[dict] = []
    seen_urls: set[str] = set()
    seen_titles: set[str] = set()

    for feed in FEEDS:
        try:
            entries = fetch_rss_items(feed)
            for entry in entries:
                norm_title = re.sub(r"\W+", "", entry["title"].lower())
                if entry["url"] in seen_urls or norm_title in seen_titles:
                    continue
                seen_urls.add(entry["url"])
                seen_titles.add(norm_title)
                collected.append(entry)
        except Exception as exc:
            errors.append(f"RSS {feed['category']}: {type(exc).__name__}: {exc}")

    collected.sort(key=lambda x: x.get("sort_ts", 0.0), reverse=True)
    for item in collected:
        item.pop("sort_ts", None)

    # FX rate with safe fallback to previous real rate
    jpy_rate = prev.get("jpy_vnd_rate")
    jpy_source = prev.get("jpy_rate_source")
    jpy_updated = prev.get("jpy_rate_updated_at")
    try:
        fx = fetch_jpy_vnd()
        jpy_rate = fx["rate"]
        jpy_source = fx["source"]
        jpy_updated = fx["updated_at"] or now_vn.strftime("%d/%m/%Y %H:%M UTC+7")
    except Exception as exc:
        errors.append(f"FX JPY/VND: {type(exc).__name__}: {exc}")

    if collected:
        final_items = collected
        status = "ok" if not errors else "partial"
        note = None
    elif prev.get("items"):
        final_items = prev["items"]
        status = "stale"
        note = "Lần chạy mới không tải được RSS; đang giữ lại dữ liệu từ lần cập nhật trước."
    else:
        final_items = []
        status = "error"
        note = "Không tải được tin RSS trong lần chạy này. Xem mục errors để kiểm tra."

    result = {
        "schema_version": 1,
        "status": status,
        "updated_at_vn": now_vn.strftime("%d/%m/%Y %H:%M UTC+7"),
        "date_vn": now_vn.strftime("%Y-%m-%d"),
        "weekday_vi": WEEKDAYS_VI[now_vn.weekday()],
        "jpy_vnd_rate": jpy_rate,
        "jpy_rate_source": jpy_source,
        "jpy_rate_updated_at": jpy_updated,
        "items": final_items,
        "errors": errors,
        "note": note,
    }

    DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    DATA_PATH.write_text(
        json.dumps(result, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Updated {DATA_PATH} | status={status} | items={len(final_items)} | errors={len(errors)}")


if __name__ == "__main__":
    main()
