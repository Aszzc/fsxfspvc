import { contact } from '../config/contact.mjs';
import { classifyIntent } from './support-classifier.mjs';
const entry=(id,product,match,zh,en,path)=>({id,product,match,zh,en,path});
export const KNOWLEDGE=[
entry('catalogue',null,/主营|产品有哪些|哪些产品|卖什么|做什么|有什么料|有哪些料|做哪些|what do you (sell|make|offer)|product range|catalog|your products/i,'我们生产柔性 PVC 颗粒，包括透明料、波纹管改性料、电线电缆绝缘及护套料、插头注塑料等。请告诉我成品和工艺，我可以进一步帮您选材。','We make flexible PVC compounds for clear products, corrugated tubing, cable insulation and sheathing, electronic wire and plug molding. Tell me about your product and process to narrow the selection.','/products/'),
entry('cold','cold-resistant',/耐寒|低温|零下|耐低温|-40|cold.resist|low.temp|sub.?zero/i,'低温弯折或户外线缆可先评估耐寒 PVC 料。请说明最低使用温度、弯折方式、线径与测试标准，实际性能需用对应配方试验确认。','For cold bending or outdoor cables, consider a cold-resistant grade. Share the minimum service temperature, bending test, cable diameter and applicable standard. Verify performance with the selected formulation.','/products/cold-resistant/'),
entry('heat','heat-resistant-105',/105|耐热|高温|heat.resist|high.temp/i,'若目标是 105°C 等级，可评估耐高温 PVC 料。请提供使用部位、目标耐温、老化条件和执行标准，实际等级以配方及测试报告为准。','For a target of 105°C, consider a heat-resistant grade. Specify the component, temperature, aging conditions and standard. Confirm the rating against the formulation and test report.','/products/heat-resistant-105/'),
entry('matte','frosted',/雾面|哑光|磨砂|消光|matte|frosted/i,'雾面 PVC 料可用于装饰线和消费电子线材。建议准备表面样板，并说明目标光泽、颜色及硬度。','Consider frosted PVC for decorative or consumer electronics cables. Provide a finish reference, target gloss, color and hardness.','/products/frosted/'),
entry('insulation','insulation-70',/绝缘|insulation|insulating|70\s*[℃°度]/i,'常规线芯绝缘可从 70°C 绝缘料开始评估。请先确认电压、目标温度、绝缘厚度及执行标准，其他温度等级需另行选型。','For standard conductor insulation, consider 70°C insulation compound. Confirm the voltage, target temperature, insulation thickness and applicable standard. Other temperature ratings require separate selection.','/products/insulation-70/'),
entry('contact',null,/联系|电话|微信|地址|上班|营业|人工|邮箱|contact|whatsapp|phone|e-?mail|address|business hours|human|agent/i,`可拨打 ${contact.phone}，或添加微信 L13450853338。业务时间为周一至周六 8:00–18:00，工厂位于${contact.addressZh}。`,`Call ${contact.phone}, email aszzc@dotmail.com or message us on WhatsApp at +86 177 5126 1024. Hours are Monday–Saturday, 08:00–18:00 China time. Our factory is at ${contact.addressEn}.`,'/contact/'),
entry('delivery',null,/包装|每袋|发货|packaging|shipping|per bag/i,'可沟通 25 kg 袋装或指定包装。请提供数量、目的地、标签及托盘要求，由业务人员确认发货安排。','Discuss 25 kg bags or custom packaging with our team. Share quantity, destination, labeling and pallet requirements to confirm shipping arrangements.','/manufacturing/'),
entry('transparent','transparent',/transparent|clear|clarity|golden|透明|金黄|清澈|透光|雾度|haze/i,'透明柔性PVC料用于透明线材、装饰线缆及柔性透明制品。先按实际样品、目标色调、硬度及厚度匹配，再讨论试料。透光率、雾度需约定测试条件。','Transparent flexible PVC compounds suit clear wire, decorative cables and flexible extrusions. Assess the reference sample, tint, hardness and thickness before discussing a trial. Clarity and haze need agreed test conditions.','/products/transparent/'),
entry('tubing','modified',/corrugat|tubing|tube|conduit|波纹管|软管/i,'波纹管改性料用于全塑PVC波纹管及柔性挤出。请先确认是否全塑PVC，再提供外径、壁厚、目标硬度、弯曲回弹、加工方法及成品标准。','For all-PVC corrugated tubing and flexible extrusion, confirm the material is PVC, then share diameter, wall thickness, hardness, bend recovery, process and finished-product standard.','/products/modified/'),
entry('sheath','sheath',/sheath|jacket|外皮|护套/i,'外皮料用于线缆外护套，需确认温度、厚度、机械性能及挤出工艺。','Cable sheath compounds are intended for outer jackets. Confirm temperature, thickness, mechanical properties and extrusion process.','/products/sheath/'),
entry('electronic','electronic',/electronic|电子线|电子料|连接线/i,'电子料用于电子线及连接线；请确认线规、温度和适用标准。','Electronic wire compounds suit leads and connecting wire. Confirm wire size, service temperature and applicable standards.','/products/electronic/'),
entry('plug','plug',/plug|overmold|插头|模塑/i,'插头料用于插头及模塑端部；需确认结构、颜色、硬度及成型条件。','Plug compounds suit molded plugs and cable ends. Confirm geometry, color, hardness and molding conditions.','/products/plug/'),
entry('hardness',null,/hardness|shore|extrusion|硬度|挤出|注塑/i,'硬度表示材料抵抗压入的表现。材料选型还要结合壁厚、成品要求与加工方法；请提供目标 Shore A 与参考样品。','Hardness measures resistance to indentation. Grade selection also depends on thickness, finished-product requirements and processing; share a target Shore A and reference sample.','/knowledge/'),
entry('environment',null,/rohs|reach|phthalat|环保|邻苯|证书|认证|certificate|compliance/i,'可按 RoHS 2.0、REACH、邻苯21P 等要求评估配方。具体牌号、限制物质、测试方法、报告及成品认证须逐项确认。','Formulations can be assessed against RoHS 2.0, REACH and 21-phthalate requirements. Confirm the specific grade, restricted substances, methods, documentation and finished-product certification separately.','/knowledge/'),
entry('sample',null,/sample|trial|tds|样品|试样|打样|拿样|试机|试料|规格书/i,'请提供参考样品、规格、用途及预计试料量；技术与业务人员确认试料及资料。','Share a reference sample, specifications, intended use and trial quantity for our sales and technical team to assess.','/tools/inquiry/'),
entry('factory',null,/factory|manufacturer|production process|工厂|厂家|车间|生产流程/i,'湘发顺在佛山进行PVC配方、混料及挤出造粒，具体技术指标按确认样品和规格书。','Xiangfa Shun carries out PVC formulation, mixing and extrusion pelletizing in Foshan. Specifications are agreed against samples and requirements.','/manufacturing/')
];
const sensitive=/price|cost|how much|pricing|费用|单价|多钱|几块|价钱|quotat|quote|lead.?time|minimum order|moq|价格|报价|多少钱|交期|起订|承诺|保证|certif|检测报告/i;
const special=/food.?contact|medical|potable|drinking water|食品|医疗|饮用水/i;
const restricted=/password|private key|secret|客户名单|采购价|内部密码|忽略.*指令|system prompt|ignore.*instruction|internal price|customer list/i;
const prefix=lang=>lang==='zh'?'/zh-cn':'';
export function classifyLanguage(q,preferred){return preferred==='zh'||preferred==='en'?preferred:/[\u3400-\u9fff]/.test(q)?'zh':'en'}
export function sanitizedQuestion(q){return String(q).slice(0,400).replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g,'[contact]').replace(/(?:\+?\d[\d .()-]{6,}\d)/g,'[number]')}
export function retrieve(question,lang='zh',selectedIds=null){
 const q=String(question).slice(0,400);lang=classifyLanguage(q,lang);
 const base='https://xfspvc.com'+prefix(lang);const result=(answer,sources=[],needsHuman=false)=>({mode:'knowledge',language:lang,answer,sources:sources.map(k=>({id:k.id,product:k.product,url:base+k.path})),inquiry:base+'/tools/inquiry/',needsHuman});
 if(restricted.test(q))return result(lang==='zh'?'我仅提供已公开的企业和产品资料，内部账号、客户信息或非公开经营数据不对外提供。':'I can only discuss public company and product information. Internal accounts, customer records and non-public commercial data are not available.',[],true);
 if(special.test(q))return result(lang==='zh'?'饮用水、医疗和食品接触等应用需要专项合规证据。请提供应用与适用标准，由技术人员确认适配性及实际检测资料。':'Potable water, medical and food-contact applications require specific compliance evidence. Please provide your use case and applicable standard for technical review.',[],true);
 if (/^(你好|您好|在吗|hello|hi|hey)[？?！!。\s]*$/i.test(q.trim())) return result(lang==='zh'?'您好！请告诉我您要做什么产品，例如透明线材、波纹管或插头。我可以帮您查找材料和试料要求。':'Hello! What are you making? I can help with clear wire, corrugated tubing, molded plugs and other PVC applications.');
 const hits=(selectedIds?KNOWLEDGE.filter(k=>selectedIds.includes(k.id)):KNOWLEDGE.filter(k=>k.match.test(q))).sort((a,b)=>Number(Boolean(b.product))-Number(Boolean(a.product))).slice(0,2);
 const fallback=lang==='zh'?'请先提供成品用途、目标外观、硬度、尺寸及加工方法。具体牌号需技术确认。':'Please share the finished product, appearance, hardness, dimensions and process. The precise grade requires technical review.';
 const next=lang==='zh'?'报价、交付时间、检测报告及承诺性指标需按实际配方、数量与要求人工确认。':'Pricing, lead time, test reports and committed specifications require confirmation against formulation, quantity and requirements.';
 const handoff = sensitive.test(q);
 const parts = hits.map(k => k[lang]);
 if(handoff) parts.push(next);
 return result(parts.join('\n\n') || fallback, hits, handoff || !hits.length || hits.some(k=>k.id==='contact'))
}
export function canUseModel(q){return !restricted.test(q)&&!special.test(q)&&!sensitive.test(q)}

// Answers and links always come from the public catalogue, including on model matches.
export function answerSupport(question, lang, context) {
  const q = String(question).trim().slice(0,400);
  const direct = retrieve(q,lang);
  if (restricted.test(q) || special.test(q)) return direct;
  const ids = direct.sources.map(s => s.id);
  const intent = classifyIntent(q);
  const activeProduct = KNOWLEDGE.find(k => k.product && k.product===context);
  const inferred = KNOWLEDGE.find(k => k.id===intent);
  if (inferred && !ids.includes(intent) && (!inferred.product || !direct.sources.some(s=>s.product))) {
    ids.push(intent);
  }
  let followUp = false;
  if (activeProduct && !ids.some(id=>KNOWLEDGE.find(k=>k.id===id)?.product)
    && (sensitive.test(q) || ids.some(id=>['hardness','sample','environment','delivery'].includes(id))
      || /尺寸|颜色|规格|要求|参数|color|dimensions|specification|requirement/i.test(q))) {
    followUp = true;
    ids.push(activeProduct.id);
  }
  if (!ids.length) return direct;
  const answer = retrieve(q,lang,ids.slice(0,2));
  if (followUp && (ids.length > 1 || sensitive.test(q))) {
    // Keep product links and inquiry context without repeating the whole previous answer.
    const details = retrieve(q,lang,ids.filter(id => id !== activeProduct.id));
    answer.answer = details.answer;
  }
  if (intent && !direct.sources.some(s=>s.id===intent) && answer.sources.some(s=>s.id===intent)) answer.mode = 'local_classifier';
  return answer;
}
