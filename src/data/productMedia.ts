// Image stem shared by the sample JPG and studio WebP, localized caption and swatch.
export const samples: Record<string, [string,string,string,string][]> = {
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
