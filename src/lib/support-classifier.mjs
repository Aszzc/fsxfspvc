// Bilingual training examples for a small nearest-neighbour intent classifier.
// Keep examples public. The same model runs in the browser and the Pages Function.
const examples = {
  transparent: ['能看清里面铜芯的线','水晶线','通透不发黄','透明软胶','透光装饰线','clear insulation','see through wire','crystal clear cable','optical clarity','transparent extrusion'],
  tubing: ['吸尘器管子','管壁回弹','伸缩软管','全塑波纹管','管径和壁厚','ribbed flexible hose','vacuum cleaner hose','flex tube','corrugated conduit','tube recovery'],
  sheath: ['电线外面包的一层','电缆外层','电源线外被','耐磨外套','线缆护套','outer layer of a cable','outer skin','power cable covering','protective jacket','cable sheath'],
  electronic: ['家电内部配线','细规格连接线','电子线材','细电线','内部导线','hook up wire','appliance leads','thin gauge wire','internal wiring','electronic leads'],
  plug: ['电源线插头','线尾包胶','连接器注塑','电源接头','插头模具','overmolding connector','moulded plug','strain relief','cord end','power plug'],
  cold: ['冬天开裂','零下弯折','低温变脆','北方户外电缆','耐寒电线','freezing weather','winter cracking','brittle in winter','subzero flexibility','low temperature'],
  heat: ['高温老化','耐热家电线','105度','高温电线','耐高温','heat aging','high temperature','105 degree wire','heat resistance'],
  insulation: ['包在铜丝上','电气绝缘','70度绝缘料','导体外层','conductor coating','cover a copper core','70 degree wire','electrical insulation'],
  matte: ['不反光','哑光表面','磨砂质感','低光泽','消光','dull finish','non glossy','low gloss','matte surface','frosted finish'],
  hardness: ['软硬程度','太硬了','软一点','怎么测硬度','邵氏硬度','softer feel','shore a','how soft','stiffness','hardness'],
  environment: ['限制物质','欧盟环保','无邻苯','有害物质','环保要求','restricted substances','phthalate free','rohs compliance','reach requirements'],
  sample: ['拿点料试机','寄点样板','先试一下','试料流程','索取样品','send me a sample','try on my machine','test batch','trial order','sample request'],
  factory: ['能参观车间吗','你们是工厂吗','怎么造粒','生产流程','visit the plant','how are pellets made','production process','factory tour'],
  contact: ['怎么联系','厂址在哪','人工客服','联系电话','几点上班','如何找到你们','talk to sales','speak to someone','where are you located','opening hours','contact details'],
  delivery: ['每包多重','怎么包装','一袋几公斤','发货方式','bag weight','kg per bag','packaging options','shipping arrangements'],
};

function features(text) {
  const tokens = text.toLowerCase().match(/[a-z]+|\d+|[\u3400-\u9fff]+/g) || [];
  const result = new Set();
  for (const word of tokens) {
    if (/^[\u3400-\u9fff]/.test(word)) {
      for (let i = 0; i < word.length - 1; i++) result.add(word.slice(i,i+2));
    } else if (!/^(the|what|how|are|you|pvc|for|can|and|me|do|to|my|of|in)$/.test(word)) {
      result.add(word);
      for (let i = 0; i <= word.length - 4; i++) result.add(word.slice(i,i+4));
    }
  }
  return result;
}

const corpus = Object.entries(examples).flatMap(([id, phrases]) =>
  phrases.map(phrase => ({id, terms:features(phrase)})));
const counts = new Map();
for (const item of corpus) {
  for (const term of item.terms) counts.set(term, (counts.get(term) || 0) + 1);
}
const weight = term => Math.log((corpus.length + 1) / (1 + counts.get(term))) ** 2;
const norm = terms => Math.sqrt([...terms].reduce((sum,t) => sum + weight(t),0));
for (const item of corpus) item.length = norm(item.terms);

export function classifyIntent(text) {
  const query = [...features(text)].filter(term => counts.has(term));
  if (!query.length) return null;
  const length = norm(query);
  const ranking = corpus.map(({id, terms, length: size}) => {
    const matches = query.filter(term => terms.has(term));
    const score = matches.reduce((sum,t) => sum + weight(t),0) / (length * size);
    return {id,score,matches};
  }).sort((a,b) => b.score - a.score);
  const best = ranking[0];
  const second = ranking.find(item => item.id !== best.id);
  // Abstain on generic terms and near ties. Exact product names have dedicated rules.
  if (best.score < .52 || best.score - second.score < .08) return null;
  if (best.matches.length === 1 && (counts.get(best.matches[0]) > 1 || best.score < .95)) return null;
  return best.id;
}
