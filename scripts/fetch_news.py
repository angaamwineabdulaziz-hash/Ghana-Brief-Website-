
import json
import os
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

FEEDS = [
    {
        "url": "https://newsghana.com.gh/feed/",
        "source": "NewsGhana",
        "category": "Ghana"
    },
    {
        "url": "https://cdn.ghanaweb.com/feed/newsfeed.xml",
        "source": "GhanaWeb",
        "category": "Ghana"
    }
]

OUTPUT = "data/news.json"


def clean_tag(tag):
    return tag.split("}")[-1].lower()


def get_text(element, name):
    for child in element:
        if clean_tag(child.tag) == name.lower():
            return "".join(child.itertext()).strip()
    return ""


def get_link(element):
    for child in element:
        if clean_tag(child.tag) == "link":
            href = child.attrib.get("href")
            if href:
                return href.strip()
            return (child.text or "").strip()
    return ""


def get_date(element):
    value = (
        get_text(element, "pubDate")
        or get_text(element, "published")
        or get_text(element, "updated")
        or get_text(element, "date")
    )

    if not value:
        return ""

    try:
        return parsedate_to_datetime(value).isoformat()
    except (TypeError, ValueError):
        try:
            return datetime.fromisoformat(
                value.replace("Z", "+00:00")
            ).isoformat()
        except ValueError:
            return value


def fetch_feed(feed):
    request = urllib.request.Request(
        feed["url"],
        headers={"User-Agent": "GhanaBriefNewsBot/1.0"}
    )

    with urllib.request.urlopen(request, timeout=25) as response:
        xml_data = response.read()

    root = ET.fromstring(xml_data)

    entries = [
        element for element in root.iter()
        if clean_tag(element.tag) in ("item", "entry")
    ]

    articles = []

    for entry in entries:
        title = get_text(entry, "title")
        link = get_link(entry)

        if not title or not link:
            continue

        articles.append({
            "title": title,
            "link": link,
            "source": feed["source"],
            "category": feed["category"],
            "published": get_date(entry)
        })

    return articles


def main():
    articles = []
    errors = []

    for feed in FEEDS:
        try:
            items = fetch_feed(feed)
            articles.extend(items)
            print(f'{feed["source"]}: collected {len(items)} headlines')
        except Exception as error:
            errors.append(f'{feed["source"]}: {error}')
            print(errors[-1])

    if not articles:
        raise RuntimeError(
            "No headlines collected. Existing news file was preserved."
        )

    unique = {}
    for article in articles:
        unique[article["link"]] = article

    results = list(unique.values())
    results.sort(
        key=lambda item: item["published"],
        reverse=True
    )

    os.makedirs("data", exist_ok=True)

    with open(OUTPUT, "w", encoding="utf-8") as file:
        json.dump(results[:60], file, ensure_ascii=False, indent=2)

    print(f"Saved {min(len(results), 60)} headlines to {OUTPUT}")

    if errors:
        print("Some feeds were unavailable; successful feeds were retained.")


if __name__ == "__main__":
    main()
