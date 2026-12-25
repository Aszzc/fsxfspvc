// A matching JPG exists for each studio image except the illustration-only grades.
export const illustrations: Record<string, [string,string,string,string][]> = {
  'insulation-70': [['pellets-insulation','70°C 绝缘料','70°C insulation compound','#1643ac']],
  'heat-resistant-105': [['pellets-heat','105°C 耐高温料','105°C heat-resistant compound','#e7681f']],
  'cold-resistant': [['pellets-cold','耐寒料','Cold-resistant compound','#99d8f6']],
  frosted: [['pellets-matte','雾面料','Matte compound','#97a2ac']],
};
export const samples: Record<string, [string,string,string,string][]> = {
  ...illustrations,
  transparent: [
    ['pellets-clear', '无色透明', 'Clear', 'linear-gradient(135deg,#869fb6,#fff 48%,#adc6df)'],
    ['pellets-amber', '透明金黄', 'Golden', '#f6ae19'],
  ],
  modified: [
    ['corrugated-tube-gray','灰色波纹管','Gray tube','#89929d'],
    ['corrugated-tube-white','白色波纹管','White tube','#f9f3e5'],
  ],
  sheath: [['pellets-white','白色外皮料','White sheath pellets','#fff']],
  electronic: [['pellets-red','红色电子料','Red wire pellets','#b51e25']],
  plug: [['pellets-black','黑色插头料','Black plug pellets','#181922']],
};
