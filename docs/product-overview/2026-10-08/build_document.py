from pathlib import Path
import base64
import hashlib
import json
import re
import shutil
import markdown

ROOT = Path(__file__).resolve().parent
WORKSPACE = next(parent for parent in ROOT.parents if (parent / "base/pyproject.toml").is_file())
sources = [
    ('01-base-login.png', Path('/tmp/tj-pass-login-final.png')),
    ('02-base-access.png', Path('/tmp/tj-pass-admin-access.png')),
    ('03-revera-omop.png', WORKSPACE / 'base/archive/workspace-output/playwright/r94-pages/revera--omop-1440.png'),
    ('04-revera-flow.png', WORKSPACE / 'base/archive/workspace-output/playwright/r94-pages/revera-page--tower-1440.png'),
    ('05-ionvelis-results.png', WORKSPACE / 'base/archive/workspace-output/playwright/ionvelis-results.png'),
    ('06-descartes-tests.png', WORKSPACE / 'base/archive/workspace-output/playwright/r94-pages/descartes----tests-1440.png'),
    ('07-eusebius-review.png', WORKSPACE / 'base/archive/workspace-output/playwright/eusebius-review.png'),
    ('08-sequi-samples.png', WORKSPACE / 'base/archive/workspace-output/playwright/sequi-redesign/sequi-samples.png'),
]
inventory = []
for name, source in sources:
    target = ROOT / 'assets' / name
    shutil.copy2(source, target)
    inventory.append({'file': name, 'source': str(source), 'sha256': hashlib.sha256(target.read_bytes()).hexdigest(), 'use': '历史开发或演练界面，按原图保留'})
(ROOT / '截图来源.json').write_text(json.dumps(inventory, ensure_ascii=False, indent=2))
md = (ROOT / 'BRIDGES产品与协作说明.md').read_text()
body = markdown.markdown(md, extensions=['tables', 'toc'], extension_configs={'toc': {'permalink': False}})
body = body.replace('<table>', '<table class="overview">', 1)
body = re.sub(r'<p><img alt="([^"]*)" src="assets/([^"]*)" /></p>', lambda m: '<figure><a href="data:image/png;base64,' + base64.b64encode((ROOT/'assets'/m[2]).read_bytes()).decode() + '" target="_blank"><img alt="'+m[1]+'" src="data:image/png;base64,'+base64.b64encode((ROOT/'assets'/m[2]).read_bytes()).decode()+'"></a></figure>', body)
# Keep each screenshot, its heading, and its explanation together.
body = re.sub(r'(<h3[^>]*>图[\s\S]*?)(?=<h3|<h2)', r'<section class="screenshot">\1</section>', body)
toc = []
for ident, title in re.findall(r'<h2 id="([^"]+)">([^<]+)</h2>', body):
    toc.append(f'<a href="#{ident}">{title}</a>')
css = '''
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f4f6f8;color:#17232c;font-family:"PingFang SC","Microsoft YaHei",sans-serif;font-size:16px;line-height:1.85}
nav{position:fixed;left:24px;top:32px;width:210px;font-size:13px}nav strong{font-size:21px;letter-spacing:2px;display:block;color:#143f50;margin-bottom:22px}nav a{display:block;text-decoration:none;color:#526471;margin:14px 0;line-height:1.6}nav a:hover{color:#087a85}
main{max-width:1030px;margin:28px 28px 60px 265px;background:white;padding:64px 65px 70px}h1{font-size:34px;line-height:1.35;color:#111;margin:0 0 18px;font-weight:650}h2{font-size:26px;line-height:1.4;margin:65px 0 25px;color:#153f50;scroll-margin-top:25px}h3{font-size:21px;line-height:1.5;margin:35px 0 15px;color:#203b48}h4{font-size:17px;margin:26px 0 12px}p{margin:13px 0}strong{font-weight:600}a{color:#156578;word-wrap:break-word}main>p:nth-child(2){font-size:17px;color:#62717c}main>p:nth-child(3){font-size:13px;color:#75818a}
table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.7;margin:24px 0;table-layout:fixed}th{background:#eef3f5;text-align:left;color:#234554;font-weight:600}th,td{padding:12px 13px;border-bottom:1px solid #dce4e8;vertical-align:top;overflow-wrap:anywhere}tr:nth-child(even) td{background:#fafcfc}td:first-child,th:first-child{width:21%}figure{margin:20px 0 16px;break-inside:avoid}figure img{max-width:100%;height:auto;display:block;border:1px solid #e0e7eb}figure a{display:block}.screenshot{margin-top:35px}.screenshot p{font-size:15px;color:#485c67}footer{font-size:12px;color:#839099;margin-top:45px}
@media(max-width:1100px){nav{position:static;width:auto;padding:20px 24px}nav strong{margin-bottom:10px}nav a{display:inline-block;margin:5px 15px 0 0}main{margin:0 15px 30px;padding:30px}}@media(max-width:650px){body{font-size:15px}main{padding:24px 18px}h1{font-size:28px}table{font-size:12px}td,th{padding:7px 5px}}
@page{size:A4;margin:17mm 15mm 18mm}
@media print{body{background:white;font-size:10pt;line-height:1.65;-webkit-print-color-adjust:exact;print-color-adjust:exact}nav{display:none}main{margin:0;padding:0;max-width:none}h1{font-size:25pt;margin-bottom:14pt}h2{font-size:18pt;break-before:page;margin:0 0 17pt;break-after:avoid}h3{font-size:14pt;margin:19pt 0 10pt;break-after:avoid}h4{font-size:11pt;break-after:avoid}p{margin:8pt 0;orphans:3;widows:3}table{font-size:8.6pt;line-height:1.55;margin:12pt 0}td,th{padding:7pt 8pt}tr{break-inside:avoid}thead{display:table-header-group}a{color:#254c5c;text-decoration:none}.screenshot{break-inside:avoid;margin-top:17pt}.screenshot h3{margin-top:10pt}.screenshot figure{margin:9pt 0}.screenshot img{max-height:145mm;width:100%;object-fit:contain;object-position:left center;border:none}.screenshot p{font-size:9pt}.screenshot+.screenshot{break-before:page}main>p:nth-child(2){font-size:12pt}main>p:nth-child(3){font-size:9pt}footer{display:none}}
'''
html = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>BRIDGES 产品与协作说明</title><style>'+css+'</style></head><body><nav><strong>BRIDGES</strong>'+''.join(toc)+'</nav><main>'+body+'<footer>BRIDGES · 产品与协作说明 · 2026年10月8日</footer></main></body></html>'
html = html.replace('</style>', 'table.overview td:first-child,table.overview th:first-child{width:7%}table.overview td:nth-child(2),table.overview th:nth-child(2){width:22%}table.overview td:nth-child(3),table.overview th:nth-child(3){width:43%}table.overview td:nth-child(4),table.overview th:nth-child(4){width:28%}@media print{main>h2:first-of-type{break-before:auto;margin-top:24pt}.screenshot:nth-of-type(even){break-before:auto}} </style>')
(ROOT / 'BRIDGES产品与协作说明.html').write_text(html)
print(json.dumps({'characters':len(md),'images':len(inventory),'html_bytes':len(html.encode()),'sections':len(toc)},ensure_ascii=False))
