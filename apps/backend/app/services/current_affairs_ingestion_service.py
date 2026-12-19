"""Deterministic RSS/Atom ingestion service for UPSC/State PSC Current Affairs (zero LLM)."""

import datetime as dt
import html
import re
import urllib.request
import xml.etree.ElementTree as ET
from typing import Dict, List, Optional, Tuple

from sqlmodel import select
from app.config.logger import setup_logger
from app.db.models.current_affairs import CurrentAffair
from app.db.models.taxonomy import Subject, Topic
from app.db.session import managed_async_session

logger = setup_logger("CurrentAffairsIngestion")

DEFAULT_RSS_FEEDS: List[Tuple[str, str]] = [
    ("PIB India", "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3"),
    ("RBI Press Releases", "https://www.rbi.org.in/pressreleases_rss.xml"),
]

TOPIC_KEYWORDS: Dict[str, Tuple[str, ...]] = {
    "Economy": ("rbi", "inflation", "gdp", "fiscal", "repo", "bank", "sebi", "gst", "trade", "export", "import", "budget", "monetary"),
    "Polity": ("supreme court", "parliament", "constitution", "bill", "act", "amendment", "lok sabha", "rajya sabha", "cabinet", "election", "governor"),
    "Environment": ("climate", "biodiversity", "wildlife", "forest", "tiger", "carbon", "renewable", "solar", "wetland", "ramsar", "pollution"),
    "Science & Tech": ("isro", "space", "satellite", "ai", "quantum", "semiconductor", "biotech", "vaccine", "drdo", "missile", "nuclear"),
    "International Relations": ("un ", "united nations", "bilateral", "summit", "g20", "brics", "asean", "treaty", "foreign", "embassy"),
}


def _clean_html(raw: str) -> str:
    text = html.unescape(raw or "")
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def classify_topic(title: str, content: str) -> str:
    combined = f"{title} {content}".lower()
    for topic, keywords in TOPIC_KEYWORDS.items():
        if any(kw in combined for kw in keywords):
            return topic
    return "National"


def fetch_rss_items(url: str, source_name: str, limit: int = 10) -> List[Dict[str, str]]:
    req = urllib.request.Request(url, headers={"User-Agent": "UttirnaBot/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        xml_bytes = resp.read()
    root = ET.fromstring(xml_bytes)
    items: List[Dict[str, str]] = []
    for item in root.findall(".//item")[:limit]:
        title = _clean_html(item.findtext("title") or "")
        desc = _clean_html(item.findtext("description") or "")
        link = (item.findtext("link") or "").strip()
        if not title:
            continue
        body = f"{desc}\n\nSource: {source_name}" + (f" ({link})" if link else "")
        items.append({"title": title[:250], "content": body.strip(), "source": source_name})
    return items


async def ingest_current_affairs_from_rss(
    feeds: Optional[List[Tuple[str, str]]] = None,
    publish: bool = True,
    limit_per_feed: int = 10,
) -> Dict[str, int]:
    """Fetches RSS feeds, deduplicates by title, auto-tags topic, and inserts into current_affairs."""
    target_feeds = feeds or DEFAULT_RSS_FEEDS
    fetched = 0
    inserted = 0
    errors = 0

    all_items: List[Dict[str, str]] = []
    for source_name, url in target_feeds:
        try:
            items = fetch_rss_items(url, source_name, limit=limit_per_feed)
            fetched += len(items)
            all_items.extend(items)
        except Exception as exc:
            errors += 1
            logger.warning(f"Failed to fetch RSS feed '{source_name}' ({url}): {exc}")

    if not all_items:
        return {"fetched": fetched, "inserted": 0, "errors": errors}

    async with managed_async_session() as session:
        existing_titles = set(
            (await session.execute(select(CurrentAffair.title))).scalars().all()
        )
        syllabus_rows = (
            await session.execute(
                select(Topic.name, Subject.name).join(Subject, Topic.subject_id == Subject.id)
            )
        ).all()
        today = dt.date.today()
        for item in all_items:
            if item["title"] in existing_titles:
                continue
            existing_titles.add(item["title"])
            combined_lower = f"{item['title']} {item['content']}".lower()
            matched_topic = None
            matched_subject = None
            for t_name, s_name in syllabus_rows:
                if t_name and len(t_name) >= 4 and t_name.lower() in combined_lower:
                    matched_topic = t_name
                    matched_subject = s_name
                    break

            affair = CurrentAffair(
                title=item["title"],
                content=item["content"],
                topic=matched_subject or classify_topic(item["title"], item["content"]),
                subtopic=matched_topic or item["source"],
                date=today,
                is_published=publish,
            )
            session.add(affair)
            inserted += 1
        await session.commit()

    logger.info(f"Current Affairs RSS ingestion complete: fetched={fetched}, inserted={inserted}, errors={errors}")
    return {"fetched": fetched, "inserted": inserted, "errors": errors}
