export type RoastLabel = "浅焙" | "中焙" | "中深焙" | "深焙";

export interface Product {
  id: string;
  name: string;
  en: string;
  country: string;
  region: string;
  process: string;
  roast: RoastLabel;
  /** 1 浅 / 2 中 / 3 深，用于烘焙度图示 */
  roastLevel: 1 | 2 | 3;
  notes: string[];
  price: number;
  weight: number;
  altitude: string;
  variety: string;
  score: number;
  stock: number;
  badge?: string;
  desc: string;
  brew: { ratio: string; temp: string; time: string; grind: string };
  image: string;
}

export const FREE_SHIPPING = 128;
export const SHIPPING_FEE = 10;

export const ROAST_DOT: Record<RoastLabel, string> = {
  浅焙: "bg-roastlevel-light",
  中焙: "bg-roastlevel-medium",
  中深焙: "bg-roastlevel-mediumdark",
  深焙: "bg-roastlevel-dark",
};

export const CATEGORIES: Array<"全部" | RoastLabel> = ["全部", "浅焙", "中焙", "中深焙", "深焙"];

export const PRODUCTS: Product[] = [
  {
    id: "yirgacheffe",
    name: "耶加雪菲 · 果丁丁 G1",
    en: "Ethiopia Yirgacheffe Gedeb",
    country: "埃塞俄比亚",
    region: "耶加雪菲 · 果丁丁处理厂",
    process: "水洗处理",
    roast: "浅焙",
    roastLevel: 1,
    notes: ["茉莉花", "佛手柑", "蜂蜜柠檬"],
    price: 88,
    weight: 200,
    altitude: "1950 – 2100 m",
    variety: "Heirloom 原生种",
    score: 88.5,
    stock: 32,
    badge: "本周主打",
    desc: "来自耶加雪菲海拔两千米处的果丁丁处理厂，樱桃成熟度高、手工采收后 12 小时内完成脱皮发酵。入口是茉莉与佛手柑的花香，中段浮现蜂蜜柠檬的清甜，尾韵干净明亮，像一杯春日的果茶。",
    brew: { ratio: "1 : 16", temp: "92°C", time: "2:00", grind: "中细研磨" },
    image: "https://image.qwenlm.ai/generated-images/01275298-1dc6-4cd0-b74f-35ccf7b8c332/_result.png",
  },
  {
    id: "kenya-aa",
    name: "肯尼亚 AA TOP · 涅里",
    en: "Kenya Nyeri AA TOP",
    country: "肯尼亚",
    region: "涅里产区 · 基里尼亚加工厂",
    process: "水洗双重发酵",
    roast: "浅焙",
    roastLevel: 1,
    notes: ["黑加仑", "西柚", "红糖"],
    price: 96,
    weight: 200,
    altitude: "1700 – 1850 m",
    variety: "SL28 & SL34",
    score: 87.5,
    stock: 21,
    desc: "肯尼亚标志性的双重水洗发酵工艺，让酸质如黑加仑汁般立体饱满。高温冲煮时西柚的明亮感率先登场，降温后转为红糖与乌梅的甜感，层次分明，是一支会随温度变化的豆子。",
    brew: { ratio: "1 : 15", temp: "93°C", time: "2:10", grind: "中细研磨" },
    image: "https://image.qwenlm.ai/generated-images/97b1fdec-da30-464c-b602-9cf9c4f92cf4/_result.png",
  },
  {
    id: "panama-geisha",
    name: "巴拿马瑰夏 · 翡翠红标",
    en: "Panama Geisha Hacienda La Esmeralda",
    country: "巴拿马",
    region: "波奎特产区 · 翡翠庄园",
    process: "精致水洗",
    roast: "浅焙",
    roastLevel: 1,
    notes: ["白桃", "杏花", "蜂蜜红茶"],
    price: 168,
    weight: 100,
    altitude: "1600 – 1800 m",
    variety: "Geisha 瑰夏",
    score: 91,
    stock: 8,
    badge: "微批次 · 限量",
    desc: "翡翠庄园红标批次，竞标级瑰夏。干香即有扑鼻的杏花与白桃甜香，入口丝滑如绸，蜂蜜红茶的余韵可停留十余分钟。每炉仅烘 4 公斤，售完即止，附独立烘焙曲线卡。",
    brew: { ratio: "1 : 16.5", temp: "90°C", time: "2:15", grind: "中研磨" },
    image: "https://image.qwenlm.ai/generated-images/c42696f0-7fef-416f-ac1a-f012c953e136/_result.png",
  },
  {
    id: "colombia-huila",
    name: "哥伦比亚 · 慧兰厌氧",
    en: "Colombia Huila Anaerobic",
    country: "哥伦比亚",
    region: "慧兰省 · 圣奥古斯丁",
    process: "双重厌氧日晒",
    roast: "中焙",
    roastLevel: 2,
    notes: ["焦糖", "红布林", "榛果"],
    price: 78,
    weight: 200,
    altitude: "1650 m",
    variety: "Caturra 卡杜拉",
    score: 86.5,
    stock: 40,
    desc: "72 小时厌氧发酵赋予这支豆子迷人的酒酿甜感。中焙发展出焦糖与榛果的扎实基底，红布林般的酸质点缀其间，甜感与醇厚度平衡得恰到好处，日常手冲与爱乐压皆宜。",
    brew: { ratio: "1 : 15.5", temp: "91°C", time: "2:05", grind: "中研磨" },
    image: "https://image.qwenlm.ai/generated-images/e1bc3747-7881-40ff-8962-e13e7ce06a14/_result.png",
  },
  {
    id: "brazil-cerrado",
    name: "巴西 · 喜拉多日晒",
    en: "Brazil Cerrado Natural",
    country: "巴西",
    region: "米纳斯吉拉斯 · 喜拉多",
    process: "缓慢日晒",
    roast: "中深焙",
    roastLevel: 2,
    notes: ["烤花生", "牛奶巧克力", "甘蔗"],
    price: 62,
    weight: 200,
    altitude: "1100 – 1300 m",
    variety: "Mundo Novo 新世界",
    score: 84,
    stock: 56,
    desc: "高架网床缓慢日晒 21 天，甜感集中而干净。中深焙后呈现烤花生与牛奶巧克力的经典风味，油脂丰厚，做拿铁能喝出甘蔗般的回甘，是意式奶咖的安心之选。",
    brew: { ratio: "1 : 13（奶咖）", temp: "93°C", time: "26s 萃取", grind: "意式细粉" },
    image: "https://image.qwenlm.ai/generated-images/a1cefd42-7ee5-4c57-a155-e927efe677ef/_result.png",
  },
  {
    id: "sumatra-mandheling",
    name: "苏门答腊 · 林东曼特宁",
    en: "Sumatra Mandheling Lintong",
    country: "印度尼西亚",
    region: "北苏门答腊 · 林东高原",
    process: "湿刨处理",
    roast: "深焙",
    roastLevel: 3,
    notes: ["黑巧克力", "雪松", "香料"],
    price: 72,
    weight: 200,
    altitude: "1400 – 1600 m",
    variety: "Ateng 阿腾",
    score: 84.5,
    stock: 26,
    desc: "托巴湖畔的湿刨法造就曼特宁标志性的醇厚骨架。深焙后酸质收敛，黑巧克力与雪松木质调占据主导，尾段透出肉桂般的香料感，厚重顺滑，适合法压与摩卡壶。",
    brew: { ratio: "1 : 14", temp: "94°C", time: "4:00 法压", grind: "粗研磨" },
    image: "https://image.qwenlm.ai/generated-images/91cb3502-9953-4081-b37b-7580a3ec631d/_result.png",
  },
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p])
);

export const ROASTERY_IMAGE =
  "https://image.qwenlm.ai/generated-images/fd2d6011-951b-4e7a-8ada-10f61f47721a/_result.png";

export const ROAST_SCHEDULE = [
  { time: "08:00", batch: "耶加雪菲 · 果丁丁", roast: "浅焙", note: "一爆后 30s 出炉" },
  { time: "10:30", batch: "肯尼亚 AA · 涅里", roast: "浅焙", note: "保留明亮酸质" },
  { time: "13:00", batch: "哥伦比亚 · 慧兰", roast: "中焙", note: "一爆密集后 45s" },
  { time: "15:30", batch: "巴西 · 喜拉多", roast: "中深焙", note: "二爆初即停" },
  { time: "17:00", batch: "林东曼特宁", roast: "深焙", note: "养豆 72h 再发" },
];
