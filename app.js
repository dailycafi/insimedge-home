import { meta, products, baseModules, exchanges } from './data.mjs';
function baseDetails(){return `<section class="base-modules"><h3>九个模块</h3><p class="module-summary">九项均有代码与自动测试 · ${baseModules.filter(m=>m[2].includes('待')).length} 项尚待真实数据、跨机构或生产环境验证（按星枢 1.10.0 核对）</p>${baseModules.map((m,i)=>`<article><span class="module-number">${String(i+1).padStart(2,'0')}</span><div><h4>${m[0]}</h4><p>${m[1]}</p><p class="module-scope">验证范围：${m[3]}</p></div><span class="module-status ${m[2].includes('待')?'planned':''}">${m[2]}</span></article>`).join('')}</section><section class="generation-comparison"><h3>与华胥的分工</h3><div class="exchange-grid"><div><h4>华胥 · 世界生成</h4><p>模型驱动，按疾病状态机推演。可从头生成，保留已知真值，服务测试、演示与考核。</p></div><div><h4>Base · 数据合成</h4><p>数据驱动，在院内本机学习真实数据分布。生成合成副本，附分布、结论复现与隐私验证报告。</p></div></div><p class="module-summary">经审批的汇总统计可用于校准华胥。每个星枢模块配套华胥测试计划。</p></section>`;}
const logoSource = name => name==='Base' ? '/brand/base-fresh.png' : name==='Ionvelis' ? '/brand/ionvelis-mark-refined.svg' : name==='Revera' ? '/brand/revera-rws.png' : name==='Exedra' ? '/brand/stoa-colonnade.png' : name==='Descartes' ? '/brand/descartes-world.png' : ['Hydro','Tagent'].includes(name) ? '/brand/bridges.svg' : `/brand/${name.toLowerCase()}-flow${["Revera","Sequi"].includes(name)?"-v2":""}.png`;
const dialog=document.querySelector('#product-dialog');
function openProduct(index){
 const p=products[index], exchange=exchanges[index]; if(!p)return;
 dialog.classList.toggle("base-detail",p.name==='Base');
 document.querySelector('#detail-content').innerHTML=`<p class="eyebrow">${p.role}${p.status?' · '+p.status:''}</p><div class="dialog-identity"><img src="${logoSource(p.name)}" alt=""><h2 id="detail-title">${p.name}<span>${p.zh}</span></h2></div><p class="detail-description">${p.detail}</p><h3>主要能力</h3><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><div class="exchange-grid"><div><h3>输入</h3><p>${exchange.input}</p></div><div><h3>产出</h3><p>${exchange.output}</p></div></div><h3>与其他产品的关系</h3><ul class="detail-relations">${exchange.links.map(f=>`<li>${f}</li>`).join('')}</ul>${p.name==='Base'?baseDetails():''}<h3>适用团队</h3><p>${p.audience}</p><h3>验证范围</h3><p>${p.scope}</p><p class="detail-version">内容版本 ${meta.version} · ${meta.released} 发布 · 本页固定链接 <a href="#product-${p.id}">#product-${p.id}</a></p>`;
 if(!dialog.open)dialog.showModal();document.body.classList.add('dialog-open');
 if(location.hash!=='#product-'+p.id)history.replaceState(null,'','#product-'+p.id);
}
document.addEventListener('click',e=>{const target=e.target.closest('[data-product]');if(target)openProduct(Number(target.dataset.product));});
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');if(location.hash.startsWith('#product-'))history.replaceState(null,'',location.pathname+location.search);});
// 固定链接：/#product-revera 直接打开对应产品
function openFromHash(){const m=location.hash.match(/^#product-([a-z]+)$/);if(!m)return;const i=products.findIndex(p=>p.id===m[1]);if(i>=0)openProduct(i);}
window.addEventListener('hashchange',openFromHash);openFromHash();
document.querySelector('#content-version').textContent=`内容版本 ${meta.version} · ${meta.released} 发布 · 依据${meta.basis}核对`;
document.querySelector('#materials-list').innerHTML=meta.materials.map(m=>`<li><a href="${m.url}">${m.title}</a><span>版本 ${m.version} · ${m.released}</span></li>`).join('');
const menu=document.querySelector('.menu');const navigation=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'关闭导航':'打开导航');navigation.classList.toggle('is-open',open);});
navigation.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','打开导航');navigation.classList.remove('is-open');}});
document.querySelector('#year').textContent=new Date().getFullYear();
