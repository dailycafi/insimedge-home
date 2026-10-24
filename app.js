const products = [
 {letter:'B',name:'Base',zh:'底座',role:'九个公共能力模块',intro:'为产品提供共同规则、数据与隐私能力。',features:['契约、身份与认证、动作稽查与签名','交换、模型网关','脱敏与隐私评估、数据合成、PSI、术语与编码'],detail:'Base 汇集九个公共能力模块，支撑产品间的对象定义、身份认证、动作记录、数据交换、隐私处理与术语一致性。其中五项已有基础，四项为新增规划；部分已有能力仍需完善。华胥使用这些能力构建医院模拟世界，并通过已知真值的测试场景检验底座模块。',audience:'产品集成与部署团队'},
 {letter:'R',name:'Revera',zh:'循真',role:'真实世界研究',intro:'从研究假设出发，组织真实世界证据。',features:['研究人群与假设管理','样本验证与结果汇集','研究链路与证据核对'],detail:'循真是真实世界研究平台，也是产品联动的研究中枢。它组织研究对象、假设与验证流程，连接临床事实、样本申请和检测结果。',audience:'研究者、研究团队与数据管理人员'},
 {letter:'I',name:'Ionvelis',zh:'谱澈',role:'质谱、代谢组与数据分析',intro:'贯通检测处理、质量控制与进一步分析。',features:['质谱数据处理、定量与质量控制','代谢组与多路数据分析','结果解读与分析过程追溯'],detail:'谱澈整合原谱澈与溯微的分析职责，覆盖质谱与代谢组数据处理、定量、质量控制、进一步分析和结果解读。通过带参数与版本的结果记录支持研究复核。',audience:'实验室、研究者与数据分析团队'},
 {letter:'D',name:'Descartes',zh:'华胥',role:'医院模拟与测试',intro:'在可控的医院模拟环境中检验流程。',features:['疾病状态机与虚拟医联体','院内流转、接口与故障模拟','带真值的测试台与控制台'],detail:'华胥是使用底座能力的医院模拟应用，也是底座模块的测试环境。它按疾病状态机推演患者事件、医院文书和系统流转，保留已知真值，用于测试、演示与考核。Base 的数据合成采用真实数据分布生成副本，两种方式相互补充。',audience:'产品验证、流程设计与集成团队'},
 {letter:'G',name:'Graham',zh:'白圭',role:'生物医药投研',intro:'组织研发与市场证据，支持价值研判。',features:['研发管线与资产信息','证据整理与交叉核对','投研分析与价值研判'],detail:'Graham 面向生物医药投研，规划整合研发管线、资产与市场信息，支持证据整理、项目评估和价值研判。目前处于方案阶段。',audience:'生物医药投研与战略分析团队',planned:true},
 {letter:'E',name:'Eusebius',zh:'辨章',role:'临床数据整理',intro:'包含数据抽取核对与组织。',features:['临床数据抽取与核对','原文定位与事实追溯','患者与病种数据组织'],detail:'辨章包含数据抽取核对与组织，支持临床文书识别、事实抽取与人工核对，保留原文定位，并按患者、病种与时间组织数据。',audience:'临床数据管理、病历核对与研究人员'},
 {letter:'',name:'门户',zh:'',role:'对外服务环境',intro:'对外提供训练环境、API 与 Biobank 在线结果访问。',features:['训练环境','对外 API','Biobank 在线环境的结果访问与展示'],detail:'门户是对外服务入口，面向外部使用者提供训练环境、API，以及 Biobank 在线环境中的结果访问与展示。具体接口与访问范围按部署方案确定。',audience:'外部使用者、开发者与合作团队',planned:true},
 {letter:'H',name:'Hydro',zh:'若存',role:'转化管线管理',intro:'逐条管线组织技术能力、申报、医院合作、市场与证据。',features:['管线与技术能力登记','申报进展与医院合作记录','市场信息与证据汇集'],detail:'若存面向转化管线管理。它按管线逐条组织技术能力、申报进展、医院合作、市场信息与研究证据，让团队在一处跟踪每条管线的转化进度。',audience:'转化医学、产品与商务团队'}
];
const baseModules = [
 ['契约','对象定义与 Schema、标识格式、组织对象、状态机与动词表。','已有基础'],
 ['身份与认证','OIDC/OAuth 2.0、双因素、服务令牌、设备密钥与签名前重新认证。','已有最小实现'],
 ['动作、稽查与签名','动作执行记录、哈希链稽查轨迹与电子签名。','已有基础'],
 ['交换','变更记录、同步客户端、结果包、证据包与签名离线发布包。','已有基础'],
 ['脱敏与隐私评估','字段分级、去标识化、隐私与再识别风险评估、小格抑制。','新增规划'],
 ['数据合成','学习真实数据分布，生成合成副本，并验证分布、结论复现与隐私。','新增规划'],
 ['隐私求交 PSI','跨机构识别共同患者，支持去重、联邦计数与跨院对齐。','新增规划'],
 ['模型网关','模型调用、结构化输出与数字回查；规划强化本机和内网端点白名单。','已有基础 · 待完善'],
 ['术语与编码','临床诊断、操作、检验、药物与中医病证代码，以及带版本的映射表。','新增规划']
];
function baseDetails(){return `<section class="base-modules"><h3>九个模块</h3><p class="module-summary">五项已有基础 · 四项新增规划</p>${baseModules.map((m,i)=>`<article><span class="module-number">${String(i+1).padStart(2,'0')}</span><div><h4>${m[0]}</h4><p>${m[1]}</p></div><span class="module-status ${m[2].includes('新增')?'planned':''}">${m[2]}</span></article>`).join('')}</section><section class="generation-comparison"><h3>与华胥的分工</h3><div class="exchange-grid"><div><h4>华胥 · 世界生成</h4><p>模型驱动，按疾病状态机推演。可从头生成，保留已知真值，服务测试、演示与考核。</p></div><div><h4>Base · 数据合成</h4><p>数据驱动，在院内本机学习真实数据分布。生成合成副本，附分布、结论复现与隐私验证报告。</p></div></div><p class="module-summary">经审批的汇总统计可用于校准华胥。每个底座模块配套华胥测试计划。</p></section>`;}
const exchanges = [
 {input:'各产品的对象与动作定义、组织及术语编码；数据合成规划在院内本机使用真实数据。',output:'共同契约、认证、记录与交换能力；规划提供去标识化、隐私评估、合成副本与跨机构隐私求交能力。',links:['Base → 各产品：共同规则与公共能力。','Base → 华胥：组织对象、事件模型与公共引擎。','华胥 → Base：带真值的测试场景与验证结果。','Base → 华胥：经审批的汇总统计，可用于校准疾病模块（规划）。']},
 {input:'辨章提供的临床事实、谱澈的检测与分析结果。',output:'研究人群、研究假设、分析需求，以及研究结果与证据包。',links:['辨章 → 循真：核对后的临床事实。','谱澈 → 循真：检测结果，供研究对照。','循真 → Graham：经审批、去标识化的证据包与汇总文件（规划）。']},
 {input:'样本信息、检测清单与仪器原始数据。',output:'定量结果、质量控制结果，以及带参数与版本的结果包。',links:['谱澈 → 循真：检测结果，支持研究对照。','谱澈 → 门户：经授权的分析结果，供在线服务使用（规划）。']},
 {input:'医院业务、疾病状态机、测试配置，以及 Base 提供的公共能力；规划可用经审批的汇总统计校准模型。',output:'合成病历、结构化模拟数据、接口响应与测试比对结果。',links:['华胥 → 辨章：合成病历，用于抽取与核对测试。','华胥 → 循真：模拟数据，用于研究流程测试。','华胥 → Base：验证脱敏、数据合成、PSI、认证与编码等模块。','华胥保留疾病世界、医院流转、接口风格、故障目录、测试台与控制台。']},
 {input:'公开研发与市场信息，以及经审批、去标识化的证据包与汇总文件。',output:'规划产出项目评估、证据研判与价值分析。',links:['循真 → Graham：通过文件衔接研究证据（规划）。','Graham 整理证据，用于生物医药项目评估。']},
 {input:'临床文书、病历原件与相关临床数据；测试时可使用华胥合成数据。',output:'经抽取核对、带原文定位的事实，以及按患者、病种与时间组织的数据。',links:['华胥 → 辨章：合成病历，用于流程测试。','辨章 → 循真：核对后的临床事实，支持研究人群与终点定义。']},
 {input:'训练资源、API 服务与经授权的 Biobank 在线结果。',output:'对外可访问的训练环境、API 与结果展示。',links:['各产品 → 门户：按授权范围提供能力与结果（规划）。','门户 → 外部使用者：训练、接口调用与在线结果访问（规划）。']},
 {input:'各管线的技术能力、申报与医院合作信息，以及循真提供的研究结果与证据。',output:'逐条管线的进展记录、证据汇集与评估材料。',links:['循真 → 若存：研究结果与证据，用于管线评估。','若存按管线组织技术能力、申报、医院合作、市场与证据，供团队跟踪转化进度。']}
];
const logoSource = name => name==='Base' ? '/brand/base-fresh.png' : name==='Ionvelis' ? '/brand/ionvelis-mark-refined.svg' : name==='Revera' ? '/brand/revera-rws.png' : name==='门户' ? '/brand/stoa-colonnade.png' : name==='Descartes' ? '/brand/descartes-world.png' : name==='Hydro' ? '/brand/bridges.svg' : `/brand/${name.toLowerCase()}-flow${["Revera","Sequi"].includes(name)?"-v2":""}.png`;
const dialog=document.querySelector('#product-dialog');
function openProduct(index){
 const p=products[index], exchange=exchanges[index]; if(!p)return;
 dialog.classList.toggle("base-detail",index===0);
 document.querySelector('#detail-content').innerHTML=`<p class="eyebrow">${p.role}${p.planned?' · 规划中':''}</p><div class="dialog-identity"><img src="${logoSource(p.name)}" alt=""><h2 id="detail-title">${p.name}<span>${p.zh}</span></h2></div><p class="detail-description">${p.detail}</p><h3>主要能力${p.planned?'（规划）':''}</h3><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><div class="exchange-grid"><div><h3>输入</h3><p>${exchange.input}</p></div><div><h3>产出</h3><p>${exchange.output}</p></div></div><h3>与其他产品的关系</h3><ul class="detail-relations">${exchange.links.map(f=>`<li>${f}</li>`).join('')}</ul>${index===0?baseDetails():''}<h3>适用团队</h3><p>${p.audience}</p>`;
 dialog.showModal();document.body.classList.add('dialog-open');
}
document.addEventListener('click',e=>{const target=e.target.closest('[data-product]');if(target)openProduct(Number(target.dataset.product));});
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
const menu=document.querySelector('.menu');const navigation=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'关闭导航':'打开导航');navigation.classList.toggle('is-open',open);});
navigation.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','打开导航');navigation.classList.remove('is-open');}});
document.querySelector('#year').textContent=new Date().getFullYear();
