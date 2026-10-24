from pathlib import Path
import shutil
import xml.etree.ElementTree as ET
P=Path(__file__).parent
root=P.parent.parent
for name,src in [('ionvelis','ionvelis/frontend/public/brand/ionvelis-mark.svg')]:
    shutil.copyfile(root/src,P/f'{name}-mark.svg')
shapes={
'revera': '<path d="M46 20A20 20 0 1 0 47 44" stroke="url(#g)" stroke-width="6.5" stroke-linecap="round"/><path d="M13 47C24 45 30 36 34 30S41 20 45 17" stroke="#4038FF" stroke-width="4" stroke-linecap="round"/><circle cx="54" cy="13" r="3.5" fill="#7770FF"/>',
 'descartes': '<path d="M12 24 32 13l20 11-20 11-20-11Z" stroke="url(#g)" stroke-width="5" stroke-linejoin="round"/><path d="m12 35 20 11 20-11M12 45l20 11 20-11" stroke="url(#g)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
'graham': '<path d="M32 16v34M20 51h24M13 24l38-8" stroke="url(#g)" stroke-width="5" stroke-linecap="round"/><path d="m15 24-7 14h14l-7-14Zm33-6-7 14h14l-7-14Z" stroke="url(#g)" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="20" r="3.5" fill="#7770FF"/>',
'eusebius': '<path d="M10 16h12c6 0 10 4 10 9v27c0-5-4-8-10-8H10V16Zm44 0H42c-6 0-10 4-10 9v27c0-5 4-8 10-8h12V16Z" stroke="url(#g)" stroke-width="5" stroke-linejoin="round"/><path d="M17 25h6M17 33h6m17-5 4 4 6-8" stroke="#4038FF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
'sequi': '<path d="M14 45V31c0-10 9-17 18-17h12M20 45h12c10 0 18-7 18-17v-8" stroke="url(#g)" stroke-width="5" stroke-linecap="round"/><circle cx="14" cy="47" r="6" stroke="#4038FF" stroke-width="4"/><circle cx="49" cy="14" r="6" stroke="#7770FF" stroke-width="4"/><circle cx="32" cy="31" r="4" fill="#635BFF"/>'}

for name,shape in shapes.items():
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><title>{name}</title><defs><linearGradient id="g" x1="12" y1="52" x2="50" y2="12" gradientUnits="userSpaceOnUse"><stop stop-color="#4038FF"/><stop offset="1" stop-color="#7770FF"/></linearGradient></defs>{shape}</svg>'
    (P/f'{name}-mark.svg').write_text(svg+'\n')
for file in list(P.glob('*-mark.svg')):
    svg=file.read_text()
    mono=svg.replace('#4038FF','#FFFFFF').replace('#7770FF','#FFFFFF').replace('#5C54FF','#FFFFFF')
    (P/(file.stem+'-white.svg')).write_text(mono)
    black=svg.replace('#4038FF','#18182B').replace('#7770FF','#18182B').replace('#5C54FF','#18182B')
    (P/(file.stem+'-mono.svg')).write_text(black)
    inner=svg[svg.index('>')+1:svg.rindex('</svg>')]
    (P/(file.stem.replace('-mark','-app-icon')+'.svg')).write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="20" fill="#F0EEFF"/><g fill="none" transform="translate(8 8)">'+inner+'</g></svg>\n')
products=[('revera','Revera','循真','开放圆环与路径 · 循证研究'),('ionvelis','Ionvelis','谱澈','保留现有图形 · 质谱分析'),('descartes','Descartes','华胥','叠层空间 · 医院模拟'),('graham','Graham','白圭','证据天平 · 价值研判'),('eusebius','Eusebius','辨章','篇章与核对 · 数据组织'),('sequi','Sequi','溯微','节点与连接 · 来源追溯')]
cards=''
for slug,en,zh,note in products:
    cards+=f'<article><div class="large"><img src="{slug}-mark.svg" alt="{en} logo"></div><h2>{en}<span>{zh}</span></h2><p>{note}</p><div class="variants"><img src="{slug}-mark.svg"><img src="{slug}-mark-mono.svg"><span class="dark"><img src="{slug}-mark-white.svg"></span><img src="{slug}-app-icon.svg"></div><div class="sizes">'+''.join(f'<img style="width:{s}px;height:{s}px" src="{slug}-mark.svg">' for s in [16,24,32,48])+'</div></article>'
(P/'index.html').write_text('''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BRIDGES 产品标识</title><style>*{box-sizing:border-box}body{margin:0;background:#f7f7fb;color:#242438;font-family:Arial,"PingFang SC",sans-serif;padding:56px 6vw}header{margin-bottom:36px}h1{font-size:38px;letter-spacing:-1px;margin:10px 0}header p{color:#75758c}.eyebrow{font-size:12px;letter-spacing:4px;color:#4038ff}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}article{background:white;border:1px solid #e9e8f2;border-radius:20px;padding:28px}.large{height:128px;display:flex;align-items:center}.large img{width:100px;height:100px}h2{font-size:23px;margin:20px 0 8px}h2 span{font-size:14px;font-weight:400;color:#75758c;margin-left:12px}p{font-size:13px;color:#75758c}.variants{display:flex;gap:20px;align-items:center;margin-top:26px}.variants img{width:36px;height:36px}.dark{background:#242438;padding:6px;border-radius:10px}.sizes{display:flex;gap:18px;align-items:center;border-top:1px solid #efeff5;margin-top:22px;padding-top:20px}footer{margin-top:32px;padding:28px;border:1px solid #e9e8f2;border-radius:20px;background:white}footer img{width:48px;vertical-align:middle;margin:12px 16px 12px 0}footer span{margin-right:36px;font-size:14px}@media(max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:560px){.grid{grid-template-columns:1fr}}</style><header><div class="eyebrow">INSIMEDGE / BRIDGES</div><h1>产品标识</h1><p>统一紫色几何语言 · 彩色 / 单色 / 深色背景 / 应用图标 · 16–48 px 尺寸检查</p></header><main class="grid">'''+cards+'''</main></html>''')
for f in P.glob('*.svg'): ET.parse(f)
print(f'Validated {len(list(P.glob("*.svg")))} SVG files; preview: {P/"index.html"}')

# A square review sheet renders consistently in Quick Look.
import re
sheet=['<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900"><rect width="900" height="900" fill="#F7F7FB"/><text x="40" y="60" font-family="Arial" font-size="22" fill="#242438">INSIMEDGE / BRIDGES — refined marks</text>']
for i,(slug,en,zh,note) in enumerate(products):
    x=30+(i%3)*290; y=100+(i//3)*360
    svg=(P/f'{slug}-mark.svg').read_text()
    inner=svg[svg.index('>')+1:svg.rindex('</svg>')]
    inner=re.sub(r'id="([^"]+)"',lambda m:f'id="{slug}-{m[1]}"',inner)
    inner=re.sub(r'url\(#([^\)]+)\)',lambda m:f'url(#{slug}-{m[1]})',inner)
    sheet.append(f'<rect x="{x}" y="{y}" width="260" height="330" rx="18" fill="white"/><g fill="none" transform="translate({x+66} {y+42}) scale(2)">{inner}</g><text x="{x+130}" y="{y+230}" text-anchor="middle" font-family="Arial" font-size="22" fill="#242438">{en}</text>')
    for j,size in enumerate([16,24,32,48]):
        unique=inner.replace(slug+'-',slug+f'-small{j}-')
        sheet.append(f'<g fill="none" transform="translate({x+38+j*52} {y+264}) scale({size/64})">{unique}</g>')
sheet.append('</svg>')
(P/'overview.svg').write_text(''.join(sheet))
