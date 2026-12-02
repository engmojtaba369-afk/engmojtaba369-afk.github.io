# -*- coding: utf-8 -*-
"""Build the static guides library: python3 build.py <site_root>"""
import sys, os, json, html, re
sys.path.insert(0, os.path.dirname(__file__))
from articles import CATS, ARTICLES, UPDATED

ROOT = sys.argv[1]
BASE = "https://engmojtaba369-afk.github.io"   # غيّرها عند ربط النطاق الخاص
OUT = os.path.join(ROOT, "guides")
os.makedirs(OUT, exist_ok=True)
CATMAP = {c[0]: c for c in CATS}
AMAP = {a["slug"]: a for a in ARTICLES}
AUTHOR = "م. مجتبى محمد عبدالله إدريس"
MONTHS=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"]
y,m,d=UPDATED.split("-"); UPD_AR=f"{int(d)} {MONTHS[int(m)-1]} {y}"

ICON = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%230f1b2b'/><path d='M14 48V22l18-10 18 10v26' fill='none' stroke='%23c9a66b' stroke-width='5'/><path d='M26 48V34h12v14' fill='none' stroke='%23c9a66b' stroke-width='5'/></svg>"

def esc(s): return html.escape(s, quote=True)
def words(h): return len(re.sub(r"<[^>]+>", " ", h).split())

def head(title, desc, url, extra_ld, og_type="article"):
    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{url}"><meta property="og:type" content="{og_type}">
<meta property="og:image" content="{BASE}/assets/img/og.jpg">
<meta property="og:locale" content="ar_SA">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{ICON}">
<link rel="stylesheet" href="../assets/css/site.css">
<link rel="stylesheet" href="guides.css">
{extra_ld}
<script>try{{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}}catch(e){{}}</script>
</head>
<body>
<header class="gnav">
  <a href="../index.html" class="brand"><span class="logo">م</span><span>م. مجتبى إدريس</span></a>
  <nav><a href="index.html">مكتبة الأدلة</a><a href="../index.html#hub">المرجع الهندسي</a><a href="../index.html#services">الخدمات</a></nav>
  <button class="pill icon" id="themeBtn" aria-label="المظهر">☀</button>
</header>
"""

FOOT = """
<footer class="gfoot">
  <p>المحتوى تبسيط تعريفي مبني على المصادر الرسمية المذكورة، ولا يغني عن النص الرسمي المحدَّث أو استشارة مكتب هندسي مرخص.</p>
  <p>© 2026 م. مجتبى محمد عبدالله إدريس · عضو الهيئة السعودية للمهندسين (1227210) · <a href="../privacy.html">الخصوصية</a></p>
</footer>
<script>
document.getElementById('themeBtn').onclick=function(){var d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',d.dataset.theme)}catch(e){}};
</script>
</body></html>"""

def ld(obj): return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False) + "</script>"

def article_page(a):
    cat = CATMAP[a["cat"]]
    url = f"{BASE}/guides/{a['slug']}.html"
    mins = max(2, round(words(a["body"]) / 180))
    lds = ld({"@context":"https://schema.org","@type":"Article","headline":a["title"],"description":a["desc"],
              "inLanguage":"ar","datePublished":UPDATED,"dateModified":UPDATED,"mainEntityOfPage":url,
              "image":f"{BASE}/assets/img/og.jpg",
              "author":{"@type":"Person","name":AUTHOR,"jobTitle":"مهندس معماري ومخطط حضري","url":BASE+"/"},
              "publisher":{"@type":"Person","name":AUTHOR}})
    lds += ld({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":"الرئيسية","item":BASE+"/"},
        {"@type":"ListItem","position":2,"name":"مكتبة الأدلة","item":BASE+"/guides/"},
        {"@type":"ListItem","position":3,"name":cat[1],"item":f"{BASE}/guides/#{cat[0]}"},
        {"@type":"ListItem","position":4,"name":a["title"],"item":url}]})
    if a.get("faq"):
        lds += ld({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
            {"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":ans}} for q,ans in a["faq"]]})
    faq = "".join(f"<details><summary>{esc(q)}</summary><p>{esc(ans)}</p></details>" for q,ans in a.get("faq",[]))
    src = "".join(f'<li><a href="{esc(u)}" target="_blank" rel="noopener">{esc(t)}</a></li>' for t,u in a["sources"])
    rel = "".join(f'<a class="rcard" href="{r}.html"><small>{esc(CATMAP[AMAP[r]["cat"]][1])}</small><b>{esc(AMAP[r]["title"])}</b></a>'
                  for r in a.get("related",[]) if r in AMAP)
    share = esc(f"{a['title']} {url}")
    return head(a["title"] + " | مكتبة الأدلة الهندسية", a["desc"], url, lds) + f"""
<main class="gwrap article">
  <nav class="crumbs"><a href="../index.html">الرئيسية</a> › <a href="index.html">مكتبة الأدلة</a> › <a href="index.html#{cat[0]}">{esc(cat[1])}</a></nav>
  <h1>{esc(a['title'])}</h1>
  <div class="meta"><span>✍️ {AUTHOR}</span><span>🗓️ آخر تحديث: {UPD_AR}</span><span>⏱️ {mins} دقائق قراءة</span></div>
  <article class="prose">{a['body']}</article>
  <div class="adslot" data-slot="guide" hidden></div>
  {'<section class="faq"><h2>أسئلة شائعة</h2>'+faq+'</section>' if faq else ''}
  <section class="sources"><h2>المصادر الرسمية</h2><ol>{src}</ol></section>
  <div class="share"><span>شارك الدليل:</span>
    <a href="https://wa.me/?text={share}" target="_blank" rel="noopener">واتساب</a>
    <a href="https://www.linkedin.com/sharing/share-offsite/?url={esc(url)}" target="_blank" rel="noopener">لينكد إن</a>
    <a href="https://x.com/intent/post?text={share}" target="_blank" rel="noopener">X</a>
  </div>
  {'<section class="related"><h2>أدلة ذات صلة</h2><div class="rgrid">'+rel+'</div></section>' if rel else ''}
</main>""" + FOOT

def index_page():
    url = f"{BASE}/guides/"
    title = "مكتبة الأدلة الهندسية السعودية — كود البناء، بلدي، الاشتراطات وكل التخصصات"
    desc = "مرجع عربي مجاني يجمع اشتراطات البناء في المملكة لكل التخصصات: التخطيط، العمارة، الإنشائي، الكهرباء، الميكانيكا، الصحي، الحريق، الطاقة، والتراخيص عبر بلدي — من المصادر الرسمية."
    lds = ld({"@context":"https://schema.org","@type":"CollectionPage","name":title,"description":desc,"url":url,"inLanguage":"ar",
              "hasPart":[{"@type":"Article","headline":a["title"],"url":f"{BASE}/guides/{a['slug']}.html"} for a in ARTICLES]})
    secs = []
    for key, name, sub in CATS:
        arts = [a for a in ARTICLES if a["cat"] == key]
        cards = "".join(f'<a class="gcard" href="{a["slug"]}.html" data-q="{esc(a["title"]+" "+a["desc"])}"><b>{esc(a["title"])}</b><p>{esc(a["desc"])}</p><span>اقرأ الدليل ←</span></a>' for a in arts)
        if not cards: continue
        secs.append(f'<section class="gcat" id="{key}"><div class="gcat-h"><h2>{esc(name)}</h2><small>{esc(sub)} · {len(arts)} دليل</small></div><div class="ggrid">{cards}</div></section>')
    cnt = lambda k: sum(1 for a in ARTICLES if a["cat"]==k)
    toc = "".join(f'<a href="#{k}">{esc(n)}<i>{cnt(k)}</i></a>' for k,n,_ in CATS if cnt(k))
    soon = "، ".join(n for k,n,_ in CATS if not cnt(k))
    secs.append(f'<section class="gcat"><div class="soon"><b>قيد الإعداد ويُضاف تباعاً:</b> {esc(soon)}.</div></section>')
    return head(title, desc, url, lds, "website") + f"""
<main class="gwrap">
  <section class="ghero">
    <p class="kick">مرجع مجاني · من المصادر الرسمية · يُحدَّث باستمرار</p>
    <h1>مكتبة الأدلة الهندسية السعودية</h1>
    <p>كل ما يحتاجه المالك والمهندس عن البناء في المملكة في مكان واحد: من التخطيط الإقليمي والحضري إلى آخر تخصص في المبنى، مع روابط النصوص الرسمية.</p>
    <input id="q" type="search" placeholder="ابحث: رخصة بناء، ارتداد، شهادة إشغال، كود 801…" aria-label="بحث في الأدلة">
  </section>
  <nav class="gtoc">{toc}</nav>
  <div class="adslot" data-slot="guides" hidden></div>
  {''.join(secs)}
</main>
<script>
document.getElementById('q').addEventListener('input',function(e){{var v=e.target.value.trim();document.querySelectorAll('.gcard').forEach(function(c){{c.style.display=!v||c.dataset.q.indexOf(v)>-1?'':'none'}});}});
</script>""" + FOOT

with open(os.path.join(OUT, "index.html"), "w", encoding="utf-8") as f: f.write(index_page())
for a in ARTICLES:
    with open(os.path.join(OUT, a["slug"] + ".html"), "w", encoding="utf-8") as f: f.write(article_page(a))

# sitemap + robots
urls = [BASE + "/", BASE + "/guides/"] + [f"{BASE}/guides/{a['slug']}.html" for a in ARTICLES] + [BASE + "/privacy.html"]
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + \
     "".join(f"  <url><loc>{u}</loc><lastmod>{UPDATED}</lastmod></url>\n" for u in urls) + "</urlset>\n"
open(os.path.join(ROOT, "sitemap.xml"), "w").write(sm)
open(os.path.join(ROOT, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {BASE}/sitemap.xml\n")
print("built", len(ARTICLES), "articles")
