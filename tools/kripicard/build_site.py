#!/usr/bin/env python3
"""
SAKK · website API builder
-----------------------------
Generates the static JSON API consumed by the interactive gallery site:
  site/api/index.json          full catalog (671 items)
  site/api/item/<id>.json      one image + its prompt/image URLs
  site/api/llms.txt            agent-oriented plain-text guide

The prompts themselves stay in image-prompts/<id>.md and the images in
kripicard-feed/images/ (both are served by GitHub Pages from the repo root).

Usage (from the repo root):
    python3 tools/kripicard/build_site.py
"""
import json
import pathlib
from datetime import datetime, timezone

REPO = pathlib.Path(__file__).resolve().parents[2]
FEED = REPO / "kripicard-feed"
PROMPTS = REPO / "image-prompts"
SITE_API = REPO / "site" / "api"
ITEMS_DIR = SITE_API / "item"
BASE_URL = "https://3rafat000-alt.github.io/sakk-launch-campaign"


def load_captions():
    p = FEED / "posts.json"
    if not p.exists():
        return {}
    data = json.loads(p.read_text(encoding="utf-8"))
    return {str(it["status_id"]): (it.get("text") or "").strip() for it in data.get("items", []) if it.get("text")}


def orientation(w, h):
    if not w or not h:
        return "unknown"
    if w > h:
        return "landscape"
    if w < h:
        return "portrait"
    return "square"


def main():
    manifest = json.loads((FEED / "media.json").read_text(encoding="utf-8"))
    raw_items = manifest.get("items", [])
    captions = load_captions()

    ITEMS_DIR.mkdir(parents=True, exist_ok=True)
    # remove stale per-item files
    expected = {f"{it['status_id']}_{it['photo']}.json" for it in raw_items}
    for old in ITEMS_DIR.glob("*.json"):
        if old.name not in expected:
            old.unlink()

    items = []
    for idx, it in enumerate(raw_items, 1):
        status_id = str(it["status_id"])
        photo = it["photo"]
        item_id = f"{status_id}_{photo}"
        prompt_file = PROMPTS / f"{item_id}.md"
        if not prompt_file.exists():
            raise SystemExit(f"missing prompt file: {prompt_file}")
        w, h = it.get("width"), it.get("height")
        image_file = pathlib.Path(it["local"]).name
        caption = captions.get(status_id, "")
        item = {
            "index": idx,
            "id": item_id,
            "status_id": status_id,
            "photo": photo,
            "width": w,
            "height": h,
            "orientation": orientation(w, h),
            "status_url": it["status_url"],
            "media_url": it["media_url"],
            "image_file": image_file,
            "image_url": f"{BASE_URL}/kripicard-feed/images/{image_file}",
            "prompt_url": f"{BASE_URL}/image-prompts/{item_id}.md",
            "item_url": f"{BASE_URL}/site/api/item/{item_id}.json",
            "has_caption": bool(caption),
            "caption": caption[:220],
        }
        items.append(item)
        (ITEMS_DIR / f"{item_id}.json").write_text(json.dumps(item, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    stats = {
        "count": len(items),
        "with_caption": sum(1 for i in items if i["has_caption"]),
        "orientation": {
            "landscape": sum(1 for i in items if i["orientation"] == "landscape"),
            "square": sum(1 for i in items if i["orientation"] == "square"),
            "portrait": sum(1 for i in items if i["orientation"] == "portrait"),
        },
    }

    catalog = {
        "name": "SAKK Launch Campaign — Image Prompts",
        "description": "Catalog of @kripicard source images with a short, self-contained SAKK redesign prompt for each image.",
        "base_url": BASE_URL,
        "site_url": f"{BASE_URL}/",
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "count": len(items),
        "stats": stats,
        "endpoints": {
            "catalog": f"{BASE_URL}/site/api/index.json",
            "item": f"{BASE_URL}/site/api/item/{{id}}.json",
            "prompt": f"{BASE_URL}/image-prompts/{{id}}.md",
            "image": f"{BASE_URL}/kripicard-feed/images/{{image_file}}",
            "llms": f"{BASE_URL}/site/api/llms.txt",
            "skill": f"{BASE_URL}/skills/sakk-image-redesign/SKILL.md",
        },
        "id_format": "<status_id>_<photo>",
        "items": items,
    }
    (SITE_API / "index.json").write_text(json.dumps(catalog, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    llms = f"""# SAKK Launch Campaign — Image Prompt API

Base URL: {BASE_URL}

This site is the public interface for the SAKK launch image-redesign prompts.
Every image has its own short, self-contained prompt: redesign the attached
image the same way but for the SAKK brand (colors, typography, official logo,
core rules, output contract).

## Endpoints
- Interactive gallery: {BASE_URL}/
- Catalog (JSON): {BASE_URL}/site/api/index.json
- One image (JSON): {BASE_URL}/site/api/item/{{id}}.json
- Prompt (Markdown, full rules): {BASE_URL}/image-prompts/{{id}}.md
- Image (JPG/PNG): use `image_url` from the catalog item
- Agent skill: {BASE_URL}/skills/sakk-image-redesign/SKILL.md
- Logo assets: {BASE_URL}/assets/logo/...
- Fonts: {BASE_URL}/assets/fonts/...
- Tokens: {BASE_URL}/assets/tokens/sakk-brand.tokens.json

`id` format: `<status_id>_<photo>`, e.g. `2136457455278174622_1`.
Catalog count: {stats['count']}.

## Quick start
```bash
BASE="{BASE_URL}"
# 1) catalog
curl -s "$BASE/site/api/index.json" | head -c 400
# 2) pick a random id (python3)
python3 - <<'PY'
import json, random, urllib.request
d = json.load(urllib.request.urlopen("{BASE_URL}/site/api/index.json"))
print(random.choice(d["items"])["id"])
PY
# 3) one item
curl -s "$BASE/site/api/item/2136457455278174622_1.json"
# 4) download the image
curl -sSL -o 2136457455278174622_1.jpg "$BASE/kripicard-feed/images/2136457455278174622_1.jpg"
# 5) fetch the full prompt
curl -s "$BASE/image-prompts/2136457455278174622_1.md" -o 2136457455278174622_1.md
```

## Rules
- The prompt comes from the website API (the Markdown URL above), not from a repo clone.
- Do not copy text, logo, photos or style from the @kripicard reference image; it is an idea reference only.
- Official SAKK logo files only (never redraw), Arabic-only RTL, brand tokens only (`#C8FF00`, never `#B6FF00`), flat surfaces, no invented numbers/claims.
"""
    (SITE_API / "llms.txt").write_text(llms, encoding="utf-8")
    print(f"wrote catalog ({len(items)} items), item files, llms.txt -> {SITE_API}")


if __name__ == "__main__":
    main()
