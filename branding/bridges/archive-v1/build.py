from pathlib import Path
from html import escape
import shutil
import xml.etree.ElementTree as ET
P=Path(__file__).parent
root=P.parent.parent
for name,src in [('ionvelis','ionvelis/frontend/public/brand/ionvelis-mark.svg'),('revera','tervia/web/public/brand/tervia-mark.svg')]:
    shutil.copyfile(root/src,P/f'{name}-mark.svg')
shapes={
'descartes': '<path d="M16 49V15h13c14 0 23 7 23 17s-9 17-23 17H16Z" stroke="url(#g)" stroke-width="6" stroke-linejoin="round"/><path d="M16 33h25M30 46V21" stroke="#4038FF" stroke-width="3.5" stroke-linecap="round"/><circle cx="30" cy="33" r="4" fill="#7770FF"/>',
'graham': '<path d="M49 21a21 21 0 1 0 1 23V33H35" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 41l8-8 7 3 8-12" stroke="#4038FF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="17" r="3.5" fill="#7770FF"/>',
'eusebius': '<path d="M46 14H18v36h28M18 32h22" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M47 26v17" stroke="#7770FF" stroke-width="3" stroke-linecap="round"/><circle cx="47" cy="25" r="3.5" fill="#7770FF"/><circle cx="47" cy="44" r="3.5" fill="#7770FF"/>',
'sequi': '<path d="M47 17C39 9 19 11 17 23c-2 11 30 7 30 19 0 12-21 15-31 6" stroke="url(#g)" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="48" r="4" fill="#4038FF"/><circle cx="49" cy="15" r="3.5" fill="#7770FF"/>'}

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
    (P/(file.stem.replace('-mark','-app-icon')+'.svg')).write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="20" fill="#F0EEFF"/><g transform="translate(8 8)">'+inner+'</g></svg>\n')
products=[('revera','Revera','循真','现有图形 · 原 Tervia'),('ionvelis','Ionvelis','谱澈','现有图形'),('descartes','Descartes','华胥','坐标与 D · 模拟空间'),('graham','Graham','投研工具','G 与折线 · 价值研判'),('eusebius','Eusebius','辨章','E 与时间节点 · 事实编排'),('sequi','Sequi','溯微','S 与连续路径 · 来源追溯')]
cards=''
for slug,en,zh,note in products:
    cards+=f'<article><div class="large"><img src="{slug}-mark.svg" alt="{en} logo"></div><h2>{en}<span>{zh}</span></h2><p>{note}</p><div class="variants"><img src="{slug}-mark.svg"><img src="{slug}-mark-mono.svg"><span class="dark"><img src="{slug}-mark-white.svg"></span><img src="{slug}-app-icon.svg"></div><div class="sizes">'+''.join(f'<img style="width:{s}px;height:{s}px" src="{slug}-mark.svg">' for s in [16,24,32,48])+'</div></article>'
(P/'index.html').write_text('''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BRIDGES 产品标识</title><style>*{box-sizing:border-box}body{margin:0;background:#f7f7fb;color:#242438;font-family:Arial,"PingFang SC",sans-serif;padding:56px 6vw}header{margin-bottom:36px}h1{font-size:38px;letter-spacing:-1px;margin:10px 0}header p{color:#75758c}.eyebrow{font-size:12px;letter-spacing:4px;color:#4038ff}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}article{background:white;border:1px solid #e9e8f2;border-radius:20px;padding:28px}.large{height:128px;display:flex;align-items:center}.large img{width:100px;height:100px}h2{font-size:23px;margin:20px 0 8px}h2 span{font-size:14px;font-weight:400;color:#75758c;margin-left:12px}p{font-size:13px;color:#75758c}.variants{display:flex;gap:20px;align-items:center;margin-top:26px}.variants img{width:36px;height:36px}.dark{background:#242438;padding:6px;border-radius:10px}.sizes{display:flex;gap:18px;align-items:center;border-top:1px solid #efeff5;margin-top:22px;padding-top:20px}footer{margin-top:32px;padding:28px;border:1px solid #e9e8f2;border-radius:20px;background:white}footer img{width:48px;vertical-align:middle;margin:12px 16px 12px 0}footer span{margin-right:36px;font-size:14px}@media(max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:560px){.grid{grid-template-columns:1fr}}</style><header><div class="eyebrow">INSIMEDGE / BRIDGES</div><h1>产品标识</h1><p>统一紫色几何语言 · 彩色 / 单色 / 深色背景 / 应用图标 · 16–48 px 尺寸检查</p></header><main class="grid">'''+cards+'''</main></html>''')
for f in P.glob('*.svg'): ET.parse(f)
print(f'Validated {len(list(P.glob("*.svg")))} SVG files; preview: {P/"index.html"}')
