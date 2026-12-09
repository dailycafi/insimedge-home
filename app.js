const products = [
 {letter:'T',name:'Tagent',zh:'经纶',role:'组织协作与内控',intro:'承载战略研判、项目、会议、任务与决策记录。',features:['战略总览、知识库与政策情报研究','项目、会议纪要审核与任务执行','向循真移交 RWS 候选项目','跨产品任务派发与仪器预约（未建成）'],detail:'经纶是实验室的组织协作与内控系统，处理“人和事”：项目由谁推进、会议定了什么、待办由谁负责。RWS 候选项目可由经纶移交循真立项。向其他产品派发任务、平台处仪器预约尚未建成。',audience:'实验室负责人、部门负责人与项目成员'},
 {letter:'H',name:'Hydro',zh:'若存',role:'转化管线管理',intro:'逐条管线组织技术能力、申报、医院合作、市场与证据。',features:['管线依赖图与技术能力登记','申报进展与医院合作记录','市场信息与证据的字段级核实'],detail:'若存面向转化管线管理。它按管线逐条组织技术能力、申报进展、医院合作、市场信息与研究证据，让团队在一处跟踪每条管线的转化进度。证据目前由人工录入并逐字段核实，尚未从循真或谱澈读取。',audience:'转化医学、产品与商务团队'},
 {letter:'E',name:'Exedra',zh:'兰台',role:'服务门户',status:'0.2.0 · 部分建成',intro:'面向合作机构的数据汇入、授权、审核与成果交付。',features:['数据汇入：分片上传、校验与交付回执','独立审核、受控下载、更正与撤回','机构、成员与 TJ Pass 登录','通往其他产品的接口网关、计算工作区与受控训练（未建成）'],detail:'兰台是 THE BRIDGES 的服务门户，面向合作机构提供数据汇入、授权、审核与成果交付。当前版本 0.2.0：数据汇入、审核与交付、机构与登录已建成，可在沙箱模式完整演练。通往其他产品的接口网关、计算工作区与受控训练尚未建成，与谱澈的正式联调尚未进行。',audience:'合作机构、数据提供方、审核人员与内部研究者'},
 {letter:'B',name:'Base',zh:'星枢',role:'九个公共能力模块',intro:'为产品提供共同规则、数据与隐私能力。',features:['契约、身份与认证、动作稽查与签名','交换、模型网关','脱敏与隐私评估、数据合成、PSI、术语与编码'],detail:'星枢 Base 汇集九个公共能力模块，支撑产品间的对象定义、身份认证、动作记录、数据交换、隐私处理与术语一致性。其中五项已有基础，四项为新增规划；部分已有能力仍需完善。华胥使用这些能力构建医院模拟世界，并通过已知真值的测试场景检验这些模块。',audience:'产品集成与部署团队'},
 {letter:'R',name:'Revera',zh:'循真',role:'真实世界研究',intro:'从研究假设出发，组织真实世界证据。',features:['研究人群与假设管理','样本验证与结果汇集','研究链路与证据核对'],detail:'循真是真实世界研究平台，也是产品联动的研究中枢。它组织研究对象、假设与验证流程，连接临床事实、样本申请和检测结果。',audience:'研究者、研究团队与数据管理人员'},
 {letter:'I',name:'Ionvelis',zh:'谱澈',role:'生物医学数据分析',intro:'贯通数据处理、质量控制与进一步分析。',features:['质谱与代谢组数据处理、定量与质量控制','统计分析、结果解读与分析过程追溯','测序、医学影像、数字病理与多组学整合（规划）'],detail:'谱澈是生物医学数据计算分析平台，范围包括质谱、测序、医学影像、数字病理与多组学整合分析。当前提供质谱与代谢组的数据处理、定量、质量控制和统计分析，其余数据类型在规划中。分析结果以带参数与版本的结果包发布，支持研究复核。',audience:'实验室、研究者与数据分析团队'},
 {letter:'D',name:'Descartes',zh:'华胥',role:'医院模拟与测试',intro:'在可控的医院模拟环境中检验流程。',features:['疾病状态机与虚拟医联体','院内流转、接口与故障模拟','带真值的测试台与控制台'],detail:'华胥是使用星枢能力的医院模拟应用，也是星枢模块的测试环境。它按疾病状态机推演患者事件、医院文书和系统流转，保留已知真值，用于测试、演示与考核。Base 的数据合成采用真实数据分布生成副本，两种方式相互补充。',audience:'产品验证、流程设计与集成团队'},
 {letter:'G',name:'Graham',zh:'白圭',role:'生命科学投研',status:'第一版',intro:'组织资产证据，支持成功概率与估值判断。',features:['公开数据拉取与文件上传，出处定位到原文','结论抽取、审核与带回链的阶段文档','成功概率、净现值与授权估值','医院证据包导入与交易室（未建成）'],detail:'白圭面向生命科学一级市场投资与授权交易，把资产的证据、成功概率与估值组织成可核对的材料。第一版已有代码：估值引擎、公开数据拉取、文件上传与出处定位、结论抽取与审核、三份阶段文档。统一登录尚未与身份服务联调；循真证据包的导入正在开发，交易室尚未建成。',audience:'投资机构的投资、业务拓展与尽调团队'},
 {letter:'E',name:'Eusebius',zh:'辨章',role:'临床数据整理',intro:'包含数据抽取核对与组织。',features:['临床数据抽取与核对','原文定位与事实追溯','患者与病种数据组织'],detail:'辨章包含数据抽取核对与组织，支持临床文书识别、事实抽取与人工核对，保留原文定位，并按患者、病种与时间组织数据。',audience:'临床数据管理、病历核对与研究人员'},
 {letter:'S',name:'Sequi',zh:'溯微',role:'样本与实验追溯',intro:'管理样本的接收、监管、库存与流转。',features:['样本接收、监管链与库存','样本申请审批、出库与上机清单','实验方案与实验记录（规划）'],detail:'溯微管理研究样本的接收、监管、库存、流转与追溯，承接循真的样本申请，并向谱澈提供上机清单。实验方案与实验记录在规划中。',audience:'样本库管理员、实验人员与研究团队'}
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
function baseDetails(){return `<section class="base-modules"><h3>九个模块</h3><p class="module-summary">五项已有基础 · 四项新增规划</p>${baseModules.map((m,i)=>`<article><span class="module-number">${String(i+1).padStart(2,'0')}</span><div><h4>${m[0]}</h4><p>${m[1]}</p></div><span class="module-status ${m[2].includes('新增')?'planned':''}">${m[2]}</span></article>`).join('')}</section><section class="generation-comparison"><h3>与华胥的分工</h3><div class="exchange-grid"><div><h4>华胥 · 世界生成</h4><p>模型驱动，按疾病状态机推演。可从头生成，保留已知真值，服务测试、演示与考核。</p></div><div><h4>Base · 数据合成</h4><p>数据驱动，在院内本机学习真实数据分布。生成合成副本，附分布、结论复现与隐私验证报告。</p></div></div><p class="module-summary">经审批的汇总统计可用于校准华胥。每个星枢模块配套华胥测试计划。</p></section>`;}
const exchanges = [
 {input:'项目、会议、合同与制度文件，以及政策与研究资料。',output:'会议纪要、任务与决策记录、战略研判与政策简报；RWS 候选项目资料。',links:['经纶 → 循真：RWS 候选项目移交，循真据此建立研究项目。','经纶 → 其他产品：任务派发（未建成）。','经纶平台处：仪器预约与平台资源（规划）。']},
 {input:'各管线的技术能力、申报与医院合作信息；证据由人工录入并逐字段核实。',output:'逐条管线的进展记录、证据汇集与评估材料。',links:['循真 → 若存：研究结果与证据，用于管线评估（规划，尚未接通）。','若存按管线组织技术能力、申报、医院合作、市场与证据，供团队跟踪转化进度。']},
 {input:'合作机构按授权提交的数据文件。',output:'校验结果、交付回执、经审核的成果下载与使用记录。',links:['兰台 → 谱澈：汇入数据经校验后交付谱澈（沙箱已演练，正式联调尚未进行）。','各产品 → 兰台：经接口网关对外提供能力与结果（规划）。','兰台 → 华胥：开通合成环境用于模型评测（规划）。']},
 {input:'各产品的对象与动作定义、组织及术语编码；数据合成规划在院内本机使用真实数据。',output:'共同契约、认证、记录与交换能力；规划提供去标识化、隐私评估、合成副本与跨机构隐私求交能力。',links:['Base → 各产品：共同规则与公共能力。','Base → 华胥：组织对象、事件模型与公共引擎。','华胥 → Base：带真值的测试场景与验证结果。','Base → 华胥：经审批的汇总统计，可用于校准疾病模块（规划）。']},
 {input:'辨章提供的临床事实、溯微的样本记录、谱澈的检测与分析结果。',output:'研究人群、研究假设、样本申请，以及研究结果与证据包。',links:['辨章 → 循真：核对后的临床事实。','循真 → 溯微：样本申请。','谱澈 → 循真：检测结果，供研究对照。','经纶 → 循真：RWS 候选项目移交。','循真 → 白圭：经审批、去标识化的证据包（白圭一侧的导入正在开发）。','循真 → 若存：研究结果与证据（规划）。']},
 {input:'溯微的上机清单、样本信息与仪器原始数据。',output:'定量结果、质量控制结果，以及带参数与版本的结果包。',links:['溯微 → 谱澈：上机清单。','谱澈 → 循真：结果包，支持研究对照。','兰台 → 谱澈：外部汇入数据的交付（沙箱已演练，正式联调尚未进行）。']},
 {input:'医院业务、疾病状态机、测试配置，以及 Base 提供的公共能力；规划可用经审批的汇总统计校准模型。',output:'合成病历、结构化模拟数据、接口响应与测试比对结果。',links:['华胥 → 辨章：合成病历，用于抽取与核对测试。','华胥 → 循真：模拟数据，用于研究流程测试。','华胥 → Base：验证脱敏、数据合成、PSI、认证与编码等模块。','华胥保留疾病世界、医院流转、接口风格、故障目录、测试台与控制台。']},
 {input:'公开的试验登记、审评与文献数据，以及使用者上传的 PDF、Word、Excel 与文本文件。',output:'带出处的结论、成功概率与估值，以及初筛备忘录、尽调报告与投委会备忘录。',links:['循真 → 白圭：经审批、去标识化的证据包（导入正在开发，尚未接通）。','白圭整理证据，用于生命科学资产的评估与估值。']},
 {input:'临床文书、病历原件与相关临床数据；测试时可使用华胥合成数据。',output:'经抽取核对、带原文定位的事实，以及按患者、病种与时间组织的数据。',links:['华胥 → 辨章：合成病历，用于流程测试。','辨章 → 循真：核对后的临床事实，支持研究人群与终点定义。']},
 {input:'样本及其采集、处理与储存信息，以及循真的样本申请。',output:'样本监管与流转记录、出库记录与上机清单。',links:['循真 → 溯微：样本申请。','溯微 → 循真：审批、出库与样本变更记录。','溯微 → 谱澈：上机清单。']}
];
const logoSource = name => name==='Base' ? '/brand/base-fresh.png' : name==='Ionvelis' ? '/brand/ionvelis-mark-refined.svg' : name==='Revera' ? '/brand/revera-rws.png' : name==='Exedra' ? '/brand/stoa-colonnade.png' : name==='Descartes' ? '/brand/descartes-world.png' : ['Hydro','Tagent'].includes(name) ? '/brand/bridges.svg' : `/brand/${name.toLowerCase()}-flow${["Revera","Sequi"].includes(name)?"-v2":""}.png`;
const dialog=document.querySelector('#product-dialog');
function openProduct(index){
 const p=products[index], exchange=exchanges[index]; if(!p)return;
 dialog.classList.toggle("base-detail",p.name==='Base');
 document.querySelector('#detail-content').innerHTML=`<p class="eyebrow">${p.role}${p.status?' · '+p.status:''}</p><div class="dialog-identity"><img src="${logoSource(p.name)}" alt=""><h2 id="detail-title">${p.name}<span>${p.zh}</span></h2></div><p class="detail-description">${p.detail}</p><h3>主要能力</h3><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><div class="exchange-grid"><div><h3>输入</h3><p>${exchange.input}</p></div><div><h3>产出</h3><p>${exchange.output}</p></div></div><h3>与其他产品的关系</h3><ul class="detail-relations">${exchange.links.map(f=>`<li>${f}</li>`).join('')}</ul>${p.name==='Base'?baseDetails():''}<h3>适用团队</h3><p>${p.audience}</p>`;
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
