// Product names follow the supplied sample labels. A color sample by itself
// only illustrates a finish and cannot establish a material grade.
type Example = [image: string, zh: string, en: string];
interface Pellet {
  key: string;
  color: [string, string];
  title: [string, string];
  category: [string, string];
  accent: string;
  colorOnly?: boolean;
  examples: [Example, Example, Example];
}

export const pellets: Pellet[] = [
  {
    key: 'amber', color: ['琥珀金','Amber'], accent: '#ffb120',
    title: ['透明金黄料','Golden amber'], category: ['透明 PVC 胶粒','Transparent PVC pellets'],
    examples: [
      ['amber-wire','金黄透明线','Amber twin wire'],
      ['light-string','装饰灯线','Decorative light string'],
      ['amber-hose','金黄透明软管','Amber tubing'],
    ],
  },
  {
    key: 'yellow', color: ['明黄','Yellow'], accent: '#ffda24', colorOnly: true,
    title: ['黄色胶粒','Sun yellow'], category: ['胶条配色示意','Strip color concepts'],
    examples: [
      ['wear-strip-coil','胶条卷材','Coiled strip'],
      ['wear-strip-profile','平面胶条','Flat strip'],
      ['yellow-rib','条纹胶条','Ribbed strip'],
    ],
  },
  {
    key: 'red', color: ['鲜红','Red'], accent: '#ff4b45',
    title: ['红色电子料','Signal red'], category: ['电子线用 PVC 胶粒','PVC pellets for electronic wire'],
    examples: [
      ['red-lead','单芯电子线','Hookup wire'],
      ['red-flat','电子排线','Ribbon cable'],
      ['red-harness','双线连接线','Two-wire lead'],
    ],
  },
  {
    key: 'brown', color: ['棕色','Brown'], accent: '#c98862', colorOnly: true,
    title: ['棕色胶粒','Chestnut'], category: ['家居型材配色示意','Trim color concepts'],
    examples: [
      ['brown-edge','家具封边条','Edge banding'],
      ['brown-seal','门窗密封条','Door seal'],
      ['brown-angle','L 形护角条','Corner trim'],
    ],
  },
  {
    key: 'green', color: ['绿色','Green'], accent: '#21d495', colorOnly: true,
    title: ['绿色胶粒','Emerald green'], category: ['挤出型材配色示意','Profile color concepts'],
    examples: [
      ['green-u','U 形包边条','U-channel trim'],
      ['green-cord','实心圆条','Round cord'],
      ['green-t','T 形嵌条','T-molding'],
    ],
  },
  {
    key: 'blue', color: ['蓝色','Blue'], accent: '#438eff', colorOnly: true,
    title: ['蓝色胶粒','Cobalt blue'], category: ['管材与接头配色示意','Tube and fitting color concepts'],
    examples: [
      ['blue-conduit','蓝色波纹管','Blue corrugated tube'],
      ['blue-cuff','蓝色软管接头','Blue hose cuff'],
      ['blue-hose','蓝色平滑软管','Smooth blue hose'],
    ],
  },
  {
    key: 'black', color: ['黑色','Black'], accent: '#8393aa',
    title: ['黑色插头料','Jet black'], category: ['插头成型用 PVC 胶粒','PVC pellets for plug molding'],
    examples: [
      ['plug-cord','电源插头','Power plug'],
      ['black-connector','连接器包胶','Connector molding'],
      ['black-relief','线尾护套','Strain relief'],
    ],
  },
  {
    key: 'white', color: ['白色','White'], accent: '#eef1f4',
    title: ['白色外皮料','Pure white'], category: ['线缆护套用 PVC 胶粒','PVC cable sheath compound'],
    examples: [
      ['white-round','圆线外护套','Round cable jacket'],
      ['white-flat','扁线外护套','Flat cable jacket'],
      ['computer-power-cord','电源线外皮','Power cord jacket'],
    ],
  },
  {
    key: 'clear', color: ['透明','Clear'], accent: '#b6eaff',
    title: ['透明胶粒','Crystal clear'], category: ['无色透明 PVC 胶粒','Colorless PVC pellets'],
    examples: [
      ['clear-wire','透明电线','Clear wire'],
      ['clear-hose','透明软管','Clear tubing'],
      ['clear-profile','透明包边条','Clear edge trim'],
    ],
  },
];
