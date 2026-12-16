#!/usr/bin/env python3
"""Build the parts of feshiibakes.com that come from products.json.

Run `python3 build.py` after changing products.json (Netlify also runs it on every deploy).
It rewrites, in place and only between <!-- build:... --> markers in index.html:
  seo    -> canonical, share-preview tags and structured data in <head>
  cards  -> the cake cards (plain HTML, so search engines see names and prices)
  links  -> links to each cake page in the footer
  data   -> the product list app.js reads for the cart
and it writes cakes/<slug>/index.html, sitemap.xml and robots.txt.
Standard library only.
"""
import datetime, html, json, pathlib, re, shutil

ROOT = pathlib.Path(__file__).resolve().parent
DATA = json.loads((ROOT / "products.json").read_text(encoding="utf-8"))
S, CAKES = DATA["shop"], DATA["cakes"]
SITE = S["site"].rstrip("/")
TODAY = datetime.date.today().isoformat()
POLICIES = {  # Shopify-hosted policy pages (the theme does not redirect /policies/*)
    "Shipping": f"https://{S['shopify']}/policies/shipping-policy",
    "Refunds": f"https://{S['shopify']}/policies/refund-policy",
    "Privacy": f"https://{S['shopify']}/policies/privacy-policy",
    "Contact": f"https://{S['shopify']}/policies/contact-information",
}

e = lambda s: html.escape(str(s), quote=True)
inr = lambda n: "₹" + f"{n:,}"
wt = lambda c: (f"{c['grams'] / 1000:g} kg" if c["grams"] >= 1000 else f"{c['grams']} g") if c.get("grams") else ""
off = lambda c: round((1 - c["price"] / c["mrp"]) * 100)
img = lambda c, i, base="": f"{base}images/products/{c['id']}-{i}.jpg"
url = lambda c: f"{SITE}/cakes/{c['slug']}/"
address = f"{S['street']}, {S['locality']}, {S['district']}, {S['region']} {S['postcode']}"

def fssai(egg):
    col = "#7a3b12" if egg else "#178a3a"
    shape = '<path d="M10 4.5 15.5 14.5h-11z" fill="#7a3b12"/>' if egg else '<circle cx="10" cy="10" r="4.6" fill="#178a3a"/>'
    return (f'<svg class="fssai" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="1" y="1" width="18" height="18" '
            f'rx="2" fill="#fff" stroke="{col}" stroke-width="2"/>{shape}</svg>')

def diet(c):
    if c.get("egg") is True: return "nv", "Contains egg"
    if c.get("egg") is False: return "v", "Eggless"
    print(f"WARNING: set egg true/false for {c['name']} to show its veg/non-veg mark")
    return None

def diet_badge(c):
    d = diet(c)
    return f'<span class="diet {d[0]}">{fssai(c["egg"])}<span>{d[1]}</span></span>' if d else ""

def ld(obj):  # JSON-LD block; </ is escaped so it can never close the script tag
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False).replace("</", "<\\/") + "</script>"

BUSINESS = {
    "@type": "Bakery", "@id": f"{SITE}/#bakery", "name": S["name"], "url": f"{SITE}/",
    "logo": f"{SITE}/images/brand/logo-sm.png", "image": f"{SITE}/{img(CAKES[2], 1)}",
    "telephone": S["phone"].replace(" ", ""), "email": S["email"],
    "priceRange": f"{inr(min(c['price'] for c in CAKES))}–{inr(max(c['price'] for c in CAKES))}",
    "address": {"@type": "PostalAddress", "streetAddress": S["street"], "addressLocality": S["locality"],
                "addressRegion": S["region"], "postalCode": S["postcode"], "addressCountry": "IN"},
}

def product_ld(c):
    d = diet(c)
    return {
        "@type": "Product", "@id": url(c) + "#product", "name": c["name"], "sku": c["id"], "url": url(c),
        "image": [f"{SITE}/{img(c, i)}" for i in range(1, c["imgs"] + 1)],
        "description": f"{c['d']} {c['note']}".strip(),
        "brand": {"@type": "Brand", "name": S["name"]},
        "weight": {"@type": "QuantitativeValue", "value": c["grams"], "unitCode": "GRM"},
        **({"additionalProperty": [{"@type": "PropertyValue", "name": "Egg", "value": d[1]}]} if d else {}),
        "offers": {"@type": "Offer", "url": url(c), "priceCurrency": "INR", "price": str(c["price"]),
                   "availability": "https://schema.org/InStock", "itemCondition": "https://schema.org/NewCondition",
                   "seller": {"@id": f"{SITE}/#bakery"}},
    }

def meta(title, desc, canonical, image, kind="website"):
    return "\n".join([
        f'<link rel="canonical" href="{e(canonical)}">',
        f'<meta property="og:type" content="{kind}">',
        f'<meta property="og:site_name" content="{e(S["name"])}">',
        f'<meta property="og:title" content="{e(title)}">',
        f'<meta property="og:description" content="{e(desc)}">',
        f'<meta property="og:url" content="{e(canonical)}">',
        f'<meta property="og:image" content="{e(image)}">',
        '<meta property="og:locale" content="en_IN">',
        '<meta name="twitter:card" content="summary_large_image">',
    ])

def card(c):
    n = c["imgs"]
    slides = "".join(f'<img src="{img(c, i)}" alt="{e(c["alt"])}, photo {i}" loading="lazy" width="1000" height="1000">' for i in range(1, n + 1))
    dots = "".join(f'<span class="{"" if i else "on"}"></span>' for i in range(n))
    w = f'<span class="wt">/ {wt(c)}</span>' if wt(c) else ""
    return f'''<article class="card glass" data-id="{e(c["id"])}">
  <div class="gal">
    <span class="tag">Save {inr(c["mrp"] - c["price"])}</span>{diet_badge(c)}
    <div class="slides" tabindex="0" aria-label="{e(c["name"])} photos">{slides}</div>
    <div class="arrows"><button data-dir="-1" aria-label="Previous photo">‹</button><button data-dir="1" aria-label="Next photo">›</button></div>
  </div>
  <div class="dots">{dots}</div>
  <h3><a href="cakes/{e(c["slug"])}/">{e(c["name"])}</a></h3>
  <p class="d">{e(c["d"])}</p>
  <div class="price"><b>{inr(c["price"])}</b>{w}<s>MRP {inr(c["mrp"])}</s><em>{off(c)}% off</em><small class="dx">+ delivery charges extra</small></div>
  <div class="buy"><div class="qty"><button data-q="-1" aria-label="Less">−</button><output>1</output><button data-q="1" aria-label="More">+</button></div><button class="btn btn-red add">Add to cart</button></div>
  <p class="note">{e(c["note"])} <a class="more" href="cakes/{e(c["slug"])}/">Cake details</a></p>
</article>'''

def replace_block(text, name, body):
    pat = re.compile(rf"(<!-- build:{name} -->).*?(<!-- /build:{name} -->)", re.S)
    if not pat.search(text):
        raise SystemExit(f"index.html is missing the <!-- build:{name} --> ... <!-- /build:{name} --> markers")
    return pat.sub(lambda m: f"{m.group(1)}\n{body}\n{m.group(2)}", text, count=1)

# ---------- index.html ----------
index_path = ROOT / "index.html"
page = index_path.read_text(encoding="utf-8")
title = re.search(r"<title>(.*?)</title>", page, re.S).group(1)
desc = re.search(r'<meta name="description" content="(.*?)">', page, re.S).group(1)
home_ld = {"@context": "https://schema.org", "@graph": [
    BUSINESS,
    {"@type": "WebSite", "@id": f"{SITE}/#site", "url": f"{SITE}/", "name": S["name"], "inLanguage": "en-IN"},
    {"@type": "ItemList", "name": "Cakes", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "url": url(c), "name": c["name"]} for i, c in enumerate(CAKES)]},
]}
page = replace_block(page, "seo", meta(html.unescape(title), html.unescape(desc), f"{SITE}/", f"{SITE}/{img(CAKES[2], 1)}") + "\n" + ld(home_ld))
page = replace_block(page, "cards", "\n".join(card(c) for c in CAKES))
page = replace_block(page, "links", " · ".join(f'<a href="cakes/{e(c["slug"])}/">{e(c["short"])}</a>' for c in CAKES))
cart_data = [{k: c.get(k) for k in ("id", "name", "price", "grams", "egg", "variant", "slug")} for c in CAKES]
page = replace_block(page, "data", '<script type="application/json" id="product-data">'
                     + json.dumps({"shopify": S["shopify"], "whatsapp": S["whatsapp"], "cakes": cart_data}, ensure_ascii=False).replace("</", "<\\/")
                     + "</script>")
index_path.write_text(page, encoding="utf-8")

# ---------- one page per cake ----------
base_css = re.search(r"<style>(.*?)</style>", page, re.S).group(1)  # shared colours, type, buttons, glass
fonts = re.search(r'(<link rel="preconnect".*?\n<link href="https://fonts.googleapis.com[^>]*>)', page, re.S).group(1)
PAGE_CSS = """
header{padding:14px 0}.bar{display:flex;align-items:center;gap:14px;padding:8px 10px 8px 12px;border-radius:999px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);margin-inline-end:auto}
.brand img{width:44px;height:44px;object-fit:contain}.brand span{font:600 19px Fredoka,sans-serif;line-height:1.1}
.brand small{display:block;font:700 12px Nunito;color:var(--soft)}
.crumbs{font-size:14px;font-weight:700;color:var(--soft);margin:18px 0 0}.crumbs a{color:var(--soft)}
.pd{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(22px,4vw,52px);align-items:start;padding:18px 0 40px}
.gal{position:relative;border-radius:26px;overflow:hidden;aspect-ratio:1;background:#fff;border:6px solid #fff;box-shadow:var(--shadow)}
.slides{display:flex;height:100%;overflow-x:auto;scroll-snap-type:x mandatory}
.slides img{flex:0 0 100%;width:100%;height:100%;object-fit:cover;scroll-snap-align:center}
.thumbs{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}.thumbs img{width:72px;height:72px;border-radius:14px;object-fit:cover;border:3px solid #fff}
.diet{position:absolute;top:14px;right:14px;display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.94);padding:5px 11px 5px 6px;border-radius:999px;font:800 12px Nunito}
.diet.nv{color:#7a3b12}.diet.v{color:#178a3a}.fssai{width:18px;height:18px;flex:none;display:block}
h1{font-size:clamp(32px,4.4vw,50px)}
.price{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:16px 0 6px}
.price b{font:700 34px Fredoka}.price .wt{font:700 16px Nunito;color:var(--soft);margin-left:-6px}
.price s{color:var(--soft)}.price em{font-style:normal;font-weight:800;font-size:13px;color:var(--green);background:#dff6ea;padding:3px 9px;border-radius:999px}
.lead{font-size:18px;margin:14px 0}.ctas{display:flex;gap:12px;flex-wrap:wrap;margin:20px 0}
.facts{border-radius:24px;padding:18px 22px;margin:18px 0}.facts dl{display:grid;grid-template-columns:auto 1fr;gap:8px 18px;margin:0}
.facts dt{font-weight:800}.facts dd{margin:0;color:var(--soft)}
.others{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr));gap:16px;margin-top:20px}
.other{display:flex;gap:12px;align-items:center;border-radius:20px;padding:10px;text-decoration:none;color:var(--ink);font-weight:800}
.other img{width:64px;height:64px;border-radius:14px;object-fit:cover}.other small{display:block;color:var(--soft);font-weight:700}
footer{padding:36px 0 56px;text-align:center;color:var(--soft);font-size:14px}footer a{color:var(--soft);margin:0 8px}
@media(max-width:820px){.pd{grid-template-columns:1fr}.brand small{display:none}}
"""

def cake_page(c):
    d = diet(c)
    t = f"{c['short']} ({wt(c)}), Homemade | {S['name']}"
    ds = f"{c['d']} {wt(c)}, {inr(c['price'])}. Baked to order in {S['locality']}, Bhilai–{S['district']} and delivered by Shadowfax."
    wa = "https://wa.me/" + S["whatsapp"] + "?text=" + __import__("urllib.parse").parse.quote(
        f"Hello Feshii! I'd like to order:\n• {c['name']} ({wt(c)}) × 1 = {inr(c['price'])}\n\nMy delivery address:")
    slides = "".join(f'<img src="/{img(c, i)}" alt="{e(c["alt"])}, photo {i}" width="1000" height="1000"{"" if i == 1 else " loading=\"lazy\""}>' for i in range(1, c["imgs"] + 1))
    thumbs = "".join(f'<img src="/{img(c, i)}" alt="" loading="lazy" width="72" height="72">' for i in range(1, c["imgs"] + 1)) if c["imgs"] > 1 else ""
    others = "".join(f'<a class="other glass" href="/cakes/{e(o["slug"])}/"><img src="/{img(o, 1)}" alt="" loading="lazy" width="64" height="64"><span>{e(o["short"])}<small>{inr(o["price"])} / {wt(o)}</small></span></a>' for o in CAKES if o is not c)
    graph = {"@context": "https://schema.org", "@graph": [product_ld(c), BUSINESS, {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{SITE}/"},
        {"@type": "ListItem", "position": 2, "name": "Cakes", "item": f"{SITE}/#cakes"},
        {"@type": "ListItem", "position": 3, "name": c["short"], "item": url(c)}]}]}
    facts = [("Weight", wt(c)), ("Egg", f"{d[1]} (non-veg)" if d and c["egg"] else (f"{d[1]} (veg)" if d else "")),
             ("Good to know", c["note"]), ("Baked", f"Fresh in our home kitchen in {S['locality']}, only after you order. Please order 2–3 days ahead."),
             ("Delivery", "Across India by Shadowfax, with a tracking link on your phone. Delivery charges are shown at checkout."),
             ("Payment", "Shopify's secure checkout.")]
    dl = "".join(f"<dt>{e(k)}</dt><dd>{e(v)}</dd>" for k, v in facts if v)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(t)}</title>
<meta name="description" content="{e(ds)}">
<link rel="icon" href="/images/brand/favicon.png">
<link rel="apple-touch-icon" href="/images/brand/apple-touch-icon.png">
{fonts}
{meta(t, ds, url(c), f"{SITE}/{img(c, 1)}", "product")}
{ld(graph)}
<style>{base_css}{PAGE_CSS}</style>
</head>
<body>
<header><div class="wrap"><div class="bar glass">
  <a class="brand" href="/"><img src="/images/brand/logo-sm.png" alt="Feshii Culinary Corner logo" width="44" height="44"><span>Feshii<small>Culinary Corner · {e(S["locality"])}, {e(S["district"])}</small></span></a>
  <a class="btn btn-glass" href="/#cakes">All cakes</a>
</div></div></header>
<main class="wrap">
  <p class="crumbs"><a href="/">Home</a> › <a href="/#cakes">Cakes</a> › {e(c["short"])}</p>
  <div class="pd">
    <div>
      <div class="gal">{diet_badge(c)}<div class="slides" tabindex="0" aria-label="{e(c["name"])} photos">{slides}</div></div>
      <div class="thumbs" aria-hidden="true">{thumbs}</div>
    </div>
    <div>
      <h1>{e(c["name"])}</h1>
      <div class="price"><b>{inr(c["price"])}</b><span class="wt">/ {wt(c)}</span><s>MRP {inr(c["mrp"])}</s><em>{off(c)}% off</em></div>
      <p class="muted" style="margin:0;font-weight:700;font-size:14px">+ delivery charges extra</p>
      <p class="lead">{e(c["d"])}</p>
      <div class="ctas">
        <a class="btn btn-red" href="/?add={e(c["id"])}#cakes">Add to cart</a>
        <a class="btn btn-green" href="{e(wa)}">Order on WhatsApp</a>
      </div>
      <div class="facts glass"><dl>{dl}</dl></div>
    </div>
  </div>
  <section>
    <h2>More from our kitchen</h2>
    <div class="others">{others}</div>
  </section>
</main>
<footer><div class="wrap">
  <p>{e(S["name"])} · {e(address)} · WhatsApp {e(S["phone"])}</p>
  <p>{" ".join(f'<a href="{e(u)}">{e(k)}</a>' for k, u in POLICIES.items())}</p>
</div></footer>
</body>
</html>
'''

out = ROOT / "cakes"
if out.exists(): shutil.rmtree(out)
for c in CAKES:
    p = out / c["slug"]; p.mkdir(parents=True)
    (p / "index.html").write_text(cake_page(c), encoding="utf-8")

# ---------- sitemap.xml and robots.txt ----------
urls = [(f"{SITE}/", "1.0")] + [(url(c), "0.8") for c in CAKES]
(ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{u}</loc><lastmod>{TODAY}</lastmod><priority>{p}</priority></url>\n" for u, p in urls) + "</urlset>\n", encoding="utf-8")
(ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
print(f"Built {len(CAKES)} cake pages, index.html blocks, sitemap.xml and robots.txt")
