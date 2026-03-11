#!/usr/bin/env python3
"""
Nemat Perfumes — Shopify Seed Data Scraper
==========================================
Pulls product and collection data from Shopify's public JSON endpoints.
No API token required — uses Shopify's built-in public storefront feeds.

Outputs:
  public/seed/products.json       — Full product manifest with images
  public/seed/collections.json    — All collection metadata
  public/seed/seed-data.json      — Combined manifest for Next.js dev import
  public/seed/seed-data.ts        — TypeScript shim (auto-generated)

Usage:
  pip install requests tqdm
  python scrape-nemat-seed-data.py
  python scrape-nemat-seed-data.py --no-images
  python scrape-nemat-seed-data.py --token YOUR_STOREFRONT_TOKEN
"""

import os, re, sys, json, time, argparse
from pathlib import Path
from datetime import datetime
from urllib.parse import urlencode

try:
    import requests
    from tqdm import tqdm
except ImportError:
    print("Run: pip install requests tqdm")
    sys.exit(1)

STORE_DOMAIN   = "nematperfumes.com"
STORE_URL      = f"https://{STORE_DOMAIN}"
RATE_LIMIT_SEC = 0.5
IMAGE_SIZE     = "1200x1200"

SESSION = requests.Session()
SESSION.headers.update({
    "User-Agent": "Mozilla/5.0 (compatible; NematSeedScraper/1.0)",
    "Accept": "application/json",
})

def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")

def shopify_image_url(url, size=IMAGE_SIZE):
    if not url: return url
    return re.sub(r"(\.[a-z]+)(\?.*)?$", f"_{size}\\1\\2", url)

def get_json(path, params=None):
    url = f"{STORE_URL}{path}"
    if params: url += "?" + urlencode(params)
    try:
        resp = SESSION.get(url, timeout=15)
        if resp.status_code == 200: return resp.json()
        elif resp.status_code == 429:
            time.sleep(5); return get_json(path, params)
        else:
            print(f"  ⚠ {resp.status_code} for {url}"); return None
    except Exception as e:
        print(f"  ✗ {e}"); return None
    finally:
        time.sleep(RATE_LIMIT_SEC)

def download_image(url, dest):
    if dest.exists(): return True
    try:
        dest.parent.mkdir(parents=True, exist_ok=True)
        resp = SESSION.get(url, timeout=30, stream=True)
        if resp.status_code == 200:
            with open(dest, "wb") as f:
                for chunk in resp.iter_content(8192): f.write(chunk)
            return True
    except Exception as e:
        print(f"    ✗ Image download failed: {e}")
    return False

def fetch_all_products():
    products, page = [], 1
    print("\n📦 Fetching products...")
    while True:
        data = get_json("/products.json", {"limit": 250, "page": page})
        if not data or not data.get("products"): break
        batch = data["products"]
        products.extend(batch)
        print(f"  Page {page}: {len(batch)} products (total: {len(products)})")
        if len(batch) < 250: break
        page += 1
    print(f"  ✓ {len(products)} products"); return products

def fetch_all_collections():
    collections, page = [], 1
    print("\n🗂  Fetching collections...")
    while True:
        data = get_json("/collections.json", {"limit": 250, "page": page})
        if not data or not data.get("collections"): break
        batch = data["collections"]
        collections.extend(batch)
        if len(batch) < 250: break
        page += 1
    print(f"  ✓ {len(collections)} collections"); return collections

def fetch_collection_products(handle):
    data = get_json(f"/collections/{handle}/products.json", {"limit": 250})
    return [p["handle"] for p in data.get("products", [])] if data else []

def transform_product(raw, download_images=False, image_dir=None):
    images = []
    for img in raw.get("images", []):
        src = shopify_image_url(img.get("src", ""))
        entry = {
            "id": str(img.get("id", "")), "src": src,
            "original": img.get("src", ""), "alt": img.get("alt") or raw.get("title", ""),
            "width": img.get("width"), "height": img.get("height"),
        }
        if download_images and img.get("src") and image_dir:
            fname = f"{slug(raw['handle'])}-{img['position']:02d}.jpg"
            local = image_dir / slug(raw.get("product_type", "misc")) / fname
            entry["local"] = str(local)
            download_image(src or img["src"], local)
        images.append(entry)

    variants = [{
        "id": str(v.get("id", "")), "title": v.get("title", "Default Title"),
        "sku": v.get("sku", ""), "price": v.get("price", "0.00"),
        "compareAtPrice": v.get("compare_at_price"), "available": v.get("available", True),
        "inventoryQuantity": v.get("inventory_quantity"),
        "weight": v.get("weight"), "weightUnit": v.get("weight_unit", "oz"),
        "option1": v.get("option1"), "option2": v.get("option2"), "option3": v.get("option3"),
        "imageId": str(v["image_id"]) if v.get("image_id") else None,
    } for v in raw.get("variants", [])]

    raw_tags = raw.get("tags", [])
    if isinstance(raw_tags, str):
        tags = [t.strip().lower() for t in raw_tags.split(",") if t.strip()]
    else:
        tags = [str(t).strip().lower() for t in raw_tags if str(t).strip()]
    scent_map = {
        "amber": "Amber", "musk": "Musk", "floral": "Floral", "woody": "Woody",
        "vanilla": "Vanilla", "citrus": "Citrus", "oriental": "Oriental",
        "fresh": "Fresh", "spicy": "Spicy",
    }
    scent_family = next((scent_map[t] for t in tags if t in scent_map), None)

    return {
        "shopifyId": f"gid://shopify/Product/{raw.get('id')}",
        "legacyId": str(raw.get("id", "")), "handle": raw.get("handle", ""),
        "title": raw.get("title", ""), "vendor": raw.get("vendor", "Nemat Perfumes"),
        "productType": raw.get("product_type", ""), "tags": tags,
        "priceRange": {
            "min": variants[0]["price"] if variants else "0.00",
            "max": variants[-1]["price"] if variants else "0.00",
        },
        "descriptionHtml": raw.get("body_html", "") or "",
        "description": re.sub(r"<[^>]+>", "", raw.get("body_html", "") or ""),
        "featuredImage": images[0] if images else None, "images": images,
        "variants": variants,
        "options": [{"name": o["name"], "values": o["values"]} for o in raw.get("options", [])],
        "availableForSale": any(v["available"] for v in variants),
        "metadata": {
            "scentFamily": scent_family, "topNotes": None, "heartNotes": None,
            "baseNotes": None, "heritageStory": None, "ingredients": None, "howToUse": None,
        },
        "createdAt": raw.get("created_at"), "updatedAt": raw.get("updated_at"),
        "publishedAt": raw.get("published_at"),
    }

def transform_collection(raw):
    img = raw.get("image") or {}
    return {
        "shopifyId": f"gid://shopify/Collection/{raw.get('id')}",
        "legacyId": str(raw.get("id", "")), "handle": raw.get("handle", ""),
        "title": raw.get("title", ""),
        "description": re.sub(r"<[^>]+>", "", raw.get("body_html", "") or ""),
        "image": {"src": img["src"], "alt": img.get("alt") or raw["title"]} if img.get("src") else None,
        "updatedAt": raw.get("updated_at"), "productCount": None,
    }

STOREFRONT_QUERY = """
query GetAllProducts($first: Int!, $after: String) {
  products(first: $first, after: $after) {
    pageInfo { hasNextPage endCursor }
    edges {
      node {
        id handle title vendor productType tags availableForSale
        description descriptionHtml
        priceRange {
          minVariantPrice { amount currencyCode }
          maxVariantPrice { amount currencyCode }
        }
        featuredImage { url altText width height }
        images(first: 10) { edges { node { url altText width height } } }
        variants(first: 50) {
          edges {
            node {
              id title sku availableForSale
              price { amount currencyCode }
              compareAtPrice { amount currencyCode }
              selectedOptions { name value }
            }
          }
        }
        metafields(identifiers: [
          {namespace: "nemat", key: "scent_family"}
          {namespace: "nemat", key: "top_notes"}
          {namespace: "nemat", key: "heart_notes"}
          {namespace: "nemat", key: "base_notes"}
          {namespace: "nemat", key: "how_to_use"}
          {namespace: "nemat", key: "ingredients"}
          {namespace: "nemat", key: "heritage_story"}
          {namespace: "nemat", key: "short_description"}
        ]) { key namespace value }
      }
    }
  }
}
"""

def fetch_via_storefront_api(token):
    endpoint = f"https://{STORE_DOMAIN}/api/2024-10/graphql.json"
    headers = {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
    }
    products, cursor, page = [], None, 1
    print("\n🔑 Using Shopify Storefront API...")
    while True:
        resp = SESSION.post(
            endpoint, headers=headers,
            json={"query": STOREFRONT_QUERY, "variables": {"first": 50, "after": cursor}},
            timeout=15,
        )
        data = resp.json()
        if "errors" in data:
            print(f"  ✗ GraphQL errors: {data['errors']}"); break
        page_data = data["data"]["products"]
        for edge in page_data["edges"]:
            node = edge["node"]
            node["_metafields"] = {m["key"]: m["value"] for m in (node.get("metafields") or [])}
            products.append(node)
        print(f"  Page {page}: {len(page_data['edges'])} products (total: {len(products)})")
        if not page_data["pageInfo"]["hasNextPage"]: break
        cursor = page_data["pageInfo"]["endCursor"]
        page += 1; time.sleep(RATE_LIMIT_SEC)
    return products, []

def main():
    parser = argparse.ArgumentParser(description="Nemat Perfumes — Shopify Seed Data Scraper")
    parser.add_argument("--no-images", action="store_true")
    parser.add_argument("--token", metavar="STOREFRONT_TOKEN")
    parser.add_argument("--output", default="public/seed")
    args = parser.parse_args()

    OUTPUT_DIR = Path(args.output)
    IMAGE_DIR  = Path("public/images/products")
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    print("=" * 60)
    print("  Nemat Perfumes — Shopify Seed Data Scraper")
    print(f"  Mode: {'Storefront API' if args.token else 'Public JSON endpoints'}")
    print(f"  Images: {'downloading' if not args.no_images else 'skipped'}")
    print("=" * 60)

    if args.token:
        products_out, collections_out = fetch_via_storefront_api(args.token)
    else:
        raw_p = fetch_all_products()
        raw_c = fetch_all_collections()
        print("\n⚙️  Transforming...")
        products_out = [transform_product(p, not args.no_images, IMAGE_DIR) for p in raw_p]
        collections_out = [transform_collection(c) for c in raw_c]
        print("\n🔗 Fetching collection associations...")
        for coll in collections_out:
            handles = fetch_collection_products(coll["handle"])
            coll["productHandles"] = handles
            coll["productCount"]   = len(handles)
            print(f"  {coll['handle']}: {len(handles)} products")

    print("\n💾 Writing manifests...")
    with open(OUTPUT_DIR / "products.json", "w") as f:
        json.dump(products_out, f, indent=2, default=str)
    with open(OUTPUT_DIR / "collections.json", "w") as f:
        json.dump(collections_out, f, indent=2, default=str)

    manifest = {
        "meta": {
            "store": STORE_DOMAIN, "scrapedAt": datetime.utcnow().isoformat() + "Z",
            "source": "storefront-api" if args.token else "public-json",
            "productCount": len(products_out), "collectionCount": len(collections_out),
        },
        "products": products_out, "collections": collections_out,
    }
    with open(OUTPUT_DIR / "seed-data.json", "w") as f:
        json.dump(manifest, f, indent=2, default=str)

    shim_path = OUTPUT_DIR / "seed-data.ts"
    with open(shim_path, "w") as f:
        f.write(f"""\
/**
 * Nemat Perfumes — Seed Data (auto-generated)
 * Generated: {datetime.utcnow().isoformat()}Z
 * Source: {"Shopify Storefront API" if args.token else "Shopify Public JSON Endpoints"}
 * Products: {len(products_out)} | Collections: {len(collections_out)}
 *
 * USAGE: Imported automatically by lib/shopify/products.ts when
 * NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN is not set.
 * Do not edit manually — regenerate with scrape-nemat-seed-data.py
 */
import data from './seed-data.json';

export const seedProducts    = data.products;
export const seedCollections = data.collections;
export const seedMeta        = data.meta;

export function getProductByHandle(handle: string) {{
  return seedProducts.find((p: any) => p.handle === handle) ?? null;
}}
export function getProductsByCollection(collectionHandle: string) {{
  const c = seedCollections.find((c: any) => c.handle === collectionHandle);
  if (!c) return [];
  const handles = new Set((c as any).productHandles ?? []);
  return seedProducts.filter((p: any) => handles.has(p.handle));
}}
export function getScentFamilies(): string[] {{
  const f = seedProducts.map((p: any) => p.metadata?.scentFamily).filter(Boolean);
  return [...new Set(f)] as string[];
}}
export function getFeaturedProducts(limit = 8) {{
  const f = seedProducts.filter((p: any) => (p.tags ?? []).includes('best-seller'));
  return (f.length ? f : seedProducts).slice(0, limit);
}}
""")

    print(f"  ✓ products.json ({len(products_out)} products)")
    print(f"  ✓ collections.json ({len(collections_out)} collections)")
    print(f"  ✓ seed-data.json (combined manifest)")
    print(f"  ✓ seed-data.ts (Next.js import shim)")
    print("\n✅ Done. Next steps:")
    print("  1. Copy public/seed/ into your Next.js root")
    print("  2. Set NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN when ready for live data")
    print("  3. Re-run with --token for full metafield enrichment")

if __name__ == "__main__":
    main()
