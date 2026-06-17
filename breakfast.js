function food(id, group, subgroup, name, kcal, protein, fat, carbs, sugar, sodium, source = "database") {
  return { id, group, subgroup, name, kcal, protein, fat, carbs, sugar, sodium, source };
}

const groups = {
  chinese: {
    name: "中式早餐",
    en: "Soy Milk Shops",
    note: "永和豆漿型早餐店常見餐點，油量與大小差異較大。"
  },
  western: {
    name: "西式早餐",
    en: "Breakfast Stores",
    note: "美而美、麥味登、Q BURGER 與一般早餐店常見品項。"
  },
  convenience: {
    name: "便利商店",
    en: "Convenience Stores",
    note: "涵蓋 7-ELEVEN、全家、萊爾富、OK 常見早餐商品。實際以包裝標示為準。"
  },
  homemade: {
    name: "自己準備",
    en: "Homemade",
    note: "以家用常見份量建檔，適合快速記錄自備早餐。"
  }
};

const sourceLabels = {
  verified: "官方／包裝",
  reference: "品牌參考",
  database: "常見估算"
};

const breakfastItems = [
  food("cn-egg-roll", "chinese", "蛋餅類", "原味蛋餅", 290, 10, 13, 33, 2, 620),
  food("cn-cheese-egg-roll", "chinese", "蛋餅類", "起司蛋餅", 350, 14, 18, 34, 2, 850),
  food("cn-corn-egg-roll", "chinese", "蛋餅類", "玉米蛋餅", 350, 11, 15, 45, 5, 700),
  food("cn-tuna-egg-roll", "chinese", "蛋餅類", "鮪魚蛋餅", 430, 18, 25, 35, 3, 920),
  food("cn-bacon-egg-roll", "chinese", "蛋餅類", "培根蛋餅", 410, 16, 23, 34, 2, 1050),
  food("cn-pork-egg-roll", "chinese", "蛋餅類", "豬排蛋餅", 490, 24, 26, 39, 3, 1180),
  food("cn-scallion-pancake-egg", "chinese", "蛋餅類", "蔥抓餅加蛋", 520, 14, 30, 50, 3, 920),
  food("cn-turnip-cake-egg", "chinese", "米食／糕點", "蘿蔔糕加蛋", 410, 12, 20, 46, 3, 980),
  food("cn-turnip-cake", "chinese", "米食／糕點", "煎蘿蔔糕", 280, 4, 12, 39, 2, 680),
  food("cn-rice-roll", "chinese", "米食／糕點", "傳統飯糰", 520, 12, 17, 80, 5, 950),
  food("cn-purple-rice-roll", "chinese", "米食／糕點", "紫米飯糰", 500, 12, 14, 82, 5, 780),
  food("cn-rice-roll-egg", "chinese", "米食／糕點", "飯糰加蛋", 610, 18, 24, 81, 5, 1120),
  food("cn-sticky-rice", "chinese", "米食／糕點", "油飯", 480, 13, 18, 66, 3, 900),
  food("cn-rice-milk-cake", "chinese", "米食／糕點", "米糕", 430, 11, 14, 64, 4, 830),
  food("cn-sesame-flatbread", "chinese", "燒餅／油條", "燒餅", 260, 7, 9, 38, 2, 520),
  food("cn-youtiao", "chinese", "燒餅／油條", "油條", 270, 6, 17, 24, 1, 330),
  food("cn-flatbread-youtiao", "chinese", "燒餅／油條", "燒餅油條", 530, 13, 26, 62, 3, 850),
  food("cn-flatbread-egg", "chinese", "燒餅／油條", "燒餅夾蛋", 360, 13, 16, 39, 2, 660),
  food("cn-flatbread-pork-egg", "chinese", "燒餅／油條", "燒餅豬排蛋", 540, 26, 27, 43, 3, 1180),
  food("cn-steamed-bun", "chinese", "包子／饅頭", "白饅頭", 240, 7, 2, 49, 5, 280),
  food("cn-brown-bun", "chinese", "包子／饅頭", "黑糖饅頭", 285, 7, 2, 60, 14, 280),
  food("cn-egg-bun", "chinese", "包子／饅頭", "饅頭夾蛋", 330, 13, 9, 50, 5, 420),
  food("cn-meat-bun", "chinese", "包子／饅頭", "鮮肉包", 280, 11, 10, 36, 4, 560),
  food("cn-veg-bun", "chinese", "包子／饅頭", "菜包", 240, 7, 6, 40, 5, 460),
  food("cn-red-bean-bun", "chinese", "包子／饅頭", "豆沙包", 260, 7, 3, 52, 18, 240),
  food("cn-dumpling", "chinese", "麵食／湯品", "鍋貼（8顆）", 520, 20, 25, 55, 5, 1150),
  food("cn-xiaolongbao", "chinese", "麵食／湯品", "小籠包（8顆）", 560, 24, 28, 54, 5, 1200),
  food("cn-scallion-noodle", "chinese", "麵食／湯品", "陽春麵", 390, 12, 9, 63, 3, 1200),
  food("cn-danbing-noodle", "chinese", "麵食／湯品", "肉燥麵", 520, 18, 22, 62, 4, 1350),
  food("cn-soy-milk-s", "chinese", "豆漿／飲品", "無糖豆漿（中杯 400ml）", 120, 9, 5, 10, 4, 70, "reference"),
  food("cn-soy-milk-sweet", "chinese", "豆漿／飲品", "甜豆漿（中杯 400ml）", 190, 8, 5, 28, 20, 75),
  food("cn-rice-milk", "chinese", "豆漿／飲品", "米漿（中杯 400ml）", 260, 6, 7, 45, 25, 80),
  food("cn-milk-tea", "chinese", "豆漿／飲品", "奶茶（中杯 500ml）", 250, 3, 7, 45, 36, 120),
  food("cn-black-tea", "chinese", "豆漿／飲品", "紅茶（中杯 500ml）", 150, 0, 0, 38, 36, 20),

  food("ws-ham-sandwich", "western", "三明治", "火腿蛋三明治", 330, 16, 14, 36, 7, 850, "reference"),
  food("ws-cheese-sandwich", "western", "三明治", "起司蛋三明治", 340, 15, 16, 35, 7, 780, "reference"),
  food("ws-tuna-sandwich", "western", "三明治", "鮪魚蛋三明治", 430, 20, 24, 37, 7, 900, "reference"),
  food("ws-pork-sandwich", "western", "三明治", "豬排蛋三明治", 520, 28, 26, 41, 8, 1200, "reference"),
  food("ws-chicken-sandwich", "western", "三明治", "燻雞蛋三明治", 420, 24, 18, 40, 8, 950, "reference"),
  food("ws-veg-sandwich", "western", "三明治", "蔬菜蛋三明治", 300, 13, 12, 35, 8, 620, "reference"),
  food("ws-peanut-toast", "western", "吐司／厚片", "花生厚片", 410, 10, 20, 48, 14, 420, "reference"),
  food("ws-chocolate-toast", "western", "吐司／厚片", "巧克力厚片", 390, 8, 16, 56, 24, 360, "reference"),
  food("ws-garlic-toast", "western", "吐司／厚片", "香蒜厚片", 360, 9, 17, 43, 5, 620, "reference"),
  food("ws-french-toast", "western", "吐司／厚片", "法式吐司", 430, 13, 20, 50, 16, 560, "reference"),
  food("ws-burger-egg", "western", "漢堡", "豬肉蛋漢堡", 520, 24, 29, 43, 8, 1120, "reference"),
  food("ws-chicken-burger", "western", "漢堡", "卡啦雞腿堡", 610, 26, 34, 51, 9, 1280, "reference"),
  food("ws-beef-burger", "western", "漢堡", "牛肉起司蛋堡", 590, 30, 32, 45, 9, 1180, "reference"),
  food("ws-fish-burger", "western", "漢堡", "鮪魚蛋堡", 540, 23, 29, 47, 8, 980, "reference"),
  food("ws-omelet", "western", "蛋餅／抓餅", "原味蛋餅", 300, 10, 14, 34, 2, 650, "reference"),
  food("ws-cheese-omelet", "western", "蛋餅／抓餅", "起司蛋餅", 360, 14, 19, 35, 2, 880, "reference"),
  food("ws-tuna-omelet", "western", "蛋餅／抓餅", "鮪魚蛋餅", 440, 18, 25, 36, 3, 930, "reference"),
  food("ws-hashbrown-omelet", "western", "蛋餅／抓餅", "薯餅蛋餅", 500, 12, 27, 55, 3, 920, "reference"),
  food("ws-scallion-pancake", "western", "蛋餅／抓餅", "蔥抓餅加蛋", 520, 14, 30, 50, 3, 920),
  food("ws-teppan-noodle", "western", "鐵板麵", "蘑菇鐵板麵加蛋", 620, 18, 28, 76, 11, 1450, "reference"),
  food("ws-blackpepper-noodle", "western", "鐵板麵", "黑胡椒鐵板麵加蛋", 650, 19, 29, 78, 10, 1580, "reference"),
  food("ws-pesto-noodle", "western", "鐵板麵", "青醬鐵板麵加蛋", 700, 20, 35, 74, 8, 1400, "reference"),
  food("ws-hashbrown", "western", "點心／飲品", "薯餅", 170, 2, 11, 17, 0, 330, "reference"),
  food("ws-chicken-nuggets", "western", "點心／飲品", "雞塊（5塊）", 260, 13, 16, 16, 0, 560, "reference"),
  food("ws-fries", "western", "點心／飲品", "薯條", 330, 4, 16, 43, 0, 470, "reference"),
  food("ws-black-tea", "western", "點心／飲品", "紅茶（中杯 500ml）", 150, 0, 0, 38, 36, 20),
  food("ws-milk-tea", "western", "點心／飲品", "奶茶（中杯 500ml）", 250, 3, 7, 45, 36, 120),
  food("ws-soy-milk", "western", "點心／飲品", "無糖豆漿（中杯 400ml）", 120, 9, 5, 10, 4, 70, "reference"),
  food("ws-latte", "western", "點心／飲品", "拿鐵咖啡（中杯 360ml）", 150, 8, 8, 12, 10, 95, "reference"),

  food("cv-tuna-riceball", "convenience", "御飯糰", "鮪魚御飯糰", 205, 5, 5, 35, 3, 460, "verified"),
  food("cv-salmon-riceball", "convenience", "御飯糰", "鮭魚御飯糰", 190, 6, 3, 35, 2, 430, "verified"),
  food("cv-chicken-riceball", "convenience", "御飯糰", "照燒雞御飯糰", 220, 7, 5, 37, 5, 520, "verified"),
  food("cv-pork-riceball", "convenience", "御飯糰", "肉鬆御飯糰", 235, 6, 7, 38, 5, 560, "verified"),
  food("cv-kimbap", "convenience", "御飯糰", "韓式飯捲", 360, 12, 11, 54, 7, 880, "verified"),
  food("cv-ham-egg-sandwich", "convenience", "三明治／飯食", "火腿蛋三明治", 260, 12, 10, 30, 6, 620, "verified"),
  food("cv-tuna-sandwich", "convenience", "三明治／飯食", "鮪魚三明治", 310, 12, 17, 29, 5, 640, "verified"),
  food("cv-chicken-salad-sandwich", "convenience", "三明治／飯食", "雞肉沙拉三明治", 285, 15, 12, 30, 6, 590, "verified"),
  food("cv-hotdog", "convenience", "三明治／飯食", "熱狗堡", 390, 13, 21, 38, 8, 980, "verified"),
  food("cv-grilled-chicken-box", "convenience", "三明治／飯食", "舒肥雞胸餐盒", 320, 32, 8, 30, 6, 760, "verified"),
  food("cv-salad", "convenience", "三明治／飯食", "雞肉生菜沙拉", 210, 20, 9, 13, 6, 560, "verified"),
  food("cv-croissant", "convenience", "麵包", "可頌", 280, 6, 15, 30, 7, 330, "verified"),
  food("cv-milk-bread", "convenience", "麵包", "牛奶麵包", 330, 8, 10, 52, 18, 360, "verified"),
  food("cv-pineapple-bun", "convenience", "麵包", "菠蘿麵包", 390, 8, 15, 56, 18, 390, "verified"),
  food("cv-redbean-bread", "convenience", "麵包", "紅豆麵包", 310, 8, 6, 58, 22, 260, "verified"),
  food("cv-chocolate-bread", "convenience", "麵包", "巧克力麵包", 420, 8, 18, 58, 28, 360, "verified"),
  food("cv-americano", "convenience", "咖啡／飲品", "大杯美式咖啡（360ml）", 15, 1, 0, 2, 0, 10, "verified"),
  food("cv-latte", "convenience", "咖啡／飲品", "大杯拿鐵（360ml）", 185, 10, 10, 14, 13, 115, "verified"),
  food("cv-oat-latte", "convenience", "咖啡／飲品", "燕麥拿鐵（360ml）", 210, 4, 7, 34, 16, 120, "verified"),
  food("cv-soy-milk", "convenience", "咖啡／飲品", "無糖豆漿（300ml）", 110, 8, 5, 8, 3, 65, "verified"),
  food("cv-milk", "convenience", "咖啡／飲品", "鮮乳 290ml", 190, 9, 10, 14, 14, 125, "verified"),
  food("cv-tea-egg", "convenience", "茶葉蛋／小品", "茶葉蛋", 80, 7, 5, 1, 0, 250, "verified"),
  food("cv-sweet-potato", "convenience", "茶葉蛋／小品", "烤地瓜", 210, 3, 0, 50, 18, 60, "verified"),
  food("cv-yogurt", "convenience", "茶葉蛋／小品", "無糖優格", 130, 8, 5, 12, 8, 70, "verified"),

  food("hm-toast", "homemade", "主食", "全麥吐司 2 片", 190, 8, 3, 34, 5, 300, "reference"),
  food("hm-oatmeal", "homemade", "主食", "燕麥片 40g", 150, 5, 3, 27, 1, 5, "reference"),
  food("hm-sweet-potato", "homemade", "主食", "蒸地瓜 200g", 210, 3, 0, 50, 18, 60, "reference"),
  food("hm-rice", "homemade", "主食", "白飯半碗", 140, 3, 0, 31, 0, 0, "reference"),
  food("hm-bagel", "homemade", "主食", "原味貝果", 260, 10, 2, 52, 6, 430, "reference"),
  food("hm-boiled-egg", "homemade", "蛋白質", "水煮蛋", 80, 7, 5, 1, 0, 70, "reference"),
  food("hm-scrambled-egg", "homemade", "蛋白質", "炒蛋 2 顆", 220, 14, 17, 2, 1, 170, "reference"),
  food("hm-chicken-breast", "homemade", "蛋白質", "雞胸肉 100g", 165, 31, 4, 0, 0, 75, "reference"),
  food("hm-tuna", "homemade", "蛋白質", "水煮鮪魚半罐", 110, 24, 1, 0, 0, 250, "reference"),
  food("hm-tofu", "homemade", "蛋白質", "板豆腐半盒", 160, 14, 10, 5, 1, 20, "reference"),
  food("hm-banana", "homemade", "蔬果", "香蕉 1 根", 105, 1, 0, 27, 14, 1, "reference"),
  food("hm-apple", "homemade", "蔬果", "蘋果 1 顆", 95, 0, 0, 25, 19, 2, "reference"),
  food("hm-salad", "homemade", "蔬果", "生菜沙拉一碗", 80, 3, 3, 12, 5, 150, "reference"),
  food("hm-avocado", "homemade", "蔬果", "酪梨半顆", 160, 2, 15, 9, 1, 7, "reference"),
  food("hm-soy-milk", "homemade", "飲品／乳品", "無糖豆漿 300ml", 120, 10, 6, 8, 3, 80, "reference"),
  food("hm-milk", "homemade", "飲品／乳品", "鮮乳 300ml", 195, 10, 10, 14, 14, 130, "reference"),
  food("hm-greek-yogurt", "homemade", "飲品／乳品", "無糖希臘優格 150g", 150, 15, 7, 8, 5, 60, "reference"),
  food("hm-black-coffee", "homemade", "飲品／乳品", "黑咖啡", 5, 0, 0, 1, 0, 5, "reference"),
  food("hm-protein-shake", "homemade", "飲品／乳品", "乳清蛋白 30g", 120, 24, 2, 3, 2, 150, "reference")
];

let activeGroup = "chinese";
let activeSubgroup = "";
let meal = [];

const servingRules = {
  "cn-dumpling": { label: "顆數", unit: "顆", base: 8, defaultValue: 8, min: 1, step: 1 },
  "cn-xiaolongbao": { label: "顆數", unit: "顆", base: 8, defaultValue: 8, min: 1, step: 1 },
  "ws-chicken-nuggets": { label: "塊數", unit: "塊", base: 5, defaultValue: 5, min: 1, step: 1 },
  "hm-toast": { label: "片數", unit: "片", base: 2, defaultValue: 2, min: 1, step: 1 },
  "hm-oatmeal": { label: "公克數", unit: "g", base: 40, defaultValue: 40, min: 5, step: 5 },
  "hm-sweet-potato": { label: "公克數", unit: "g", base: 200, defaultValue: 200, min: 20, step: 10 },
  "hm-rice": { label: "公克數", unit: "g", base: 100, defaultValue: 100, min: 20, step: 10 },
  "hm-bagel": { label: "顆數", unit: "顆", base: 1, defaultValue: 1, min: 0.5, step: 0.5 },
  "hm-boiled-egg": { label: "顆數", unit: "顆", base: 1, defaultValue: 1, min: 1, step: 1 },
  "hm-scrambled-egg": { label: "顆數", unit: "顆", base: 2, defaultValue: 2, min: 1, step: 1 },
  "hm-chicken-breast": { label: "公克數", unit: "g", base: 100, defaultValue: 100, min: 20, step: 10 },
  "hm-tuna": { label: "公克數", unit: "g", base: 75, defaultValue: 75, min: 15, step: 5 },
  "hm-tofu": { label: "公克數", unit: "g", base: 150, defaultValue: 150, min: 30, step: 10 },
  "hm-banana": { label: "根數", unit: "根", base: 1, defaultValue: 1, min: 0.5, step: 0.5 },
  "hm-apple": { label: "顆數", unit: "顆", base: 1, defaultValue: 1, min: 0.5, step: 0.5 },
  "hm-salad": { label: "公克數", unit: "g", base: 150, defaultValue: 150, min: 30, step: 10 },
  "hm-avocado": { label: "顆數", unit: "顆", base: 0.5, defaultValue: 0.5, min: 0.25, step: 0.25 },
  "hm-soy-milk": { label: "毫升數", unit: "ml", base: 300, defaultValue: 300, min: 50, step: 50 },
  "hm-milk": { label: "毫升數", unit: "ml", base: 300, defaultValue: 300, min: 50, step: 50 },
  "hm-greek-yogurt": { label: "公克數", unit: "g", base: 150, defaultValue: 150, min: 30, step: 10 },
  "hm-black-coffee": { label: "毫升數", unit: "ml", base: 240, defaultValue: 240, min: 50, step: 10, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "hm-protein-shake": { label: "公克數", unit: "g", base: 30, defaultValue: 30, min: 10, step: 5 }
};

const drinkRules = {
  "cn-soy-milk-s": { base: 400, defaultValue: 400, presets: [["小", 300], ["中", 400], ["大", 500]] },
  "cn-soy-milk-sweet": { base: 400, defaultValue: 400, presets: [["小", 300], ["中", 400], ["大", 500]] },
  "cn-rice-milk": { base: 400, defaultValue: 400, presets: [["小", 300], ["中", 400], ["大", 500]] },
  "cn-milk-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "cn-black-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-black-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-milk-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-soy-milk": { base: 400, defaultValue: 400, presets: [["小", 300], ["中", 400], ["大", 500]] },
  "ws-latte": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "cv-americano": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "cv-latte": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "cv-oat-latte": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "cv-soy-milk": { base: 300, defaultValue: 300, presets: [["小", 300], ["中", 400], ["大", 500]] },
  "cv-milk": { base: 290, defaultValue: 290, presets: [["小", 290], ["中", 500], ["大", 936]] },
  "hm-soy-milk": { base: 300, defaultValue: 300, presets: [["小", 200], ["中", 300], ["大", 500]] },
  "hm-milk": { base: 300, defaultValue: 300, presets: [["小", 200], ["中", 300], ["大", 500]] }
};

const $ = selector => document.querySelector(selector);
const mealTabs = $("#mealTabs");
const subcategoryTabs = $("#subcategoryTabs");
const itemSelect = $("#itemSelect");
const servingInput = $("#servingInput");
const servingLabel = $("#servingLabel");
const servingHint = $("#servingHint");
const servingPresets = $("#servingPresets");
const mealCart = $("#mealCart");
const detailsBody = $("#detailsBody");

function format(value) {
  return Number(value.toFixed(1)).toLocaleString("zh-TW", { maximumFractionDigits: 1 });
}

function groupItems() {
  return breakfastItems.filter(item => item.group === activeGroup);
}

function subgroups() {
  return [...new Set(groupItems().map(item => item.subgroup))];
}

function activeItems() {
  return groupItems().filter(item => item.subgroup === activeSubgroup);
}

function servingRuleFor(item) {
  if (drinkRules[item.id]) {
    return { label: "容量", unit: "ml", min: 50, step: 10, ...drinkRules[item.id] };
  }
  return servingRules[item.id] || { label: "份數", unit: "份", base: 1, defaultValue: 1, min: 0.5, step: 0.5 };
}

function selectedItem() {
  return breakfastItems.find(item => item.id === itemSelect.value);
}

function resetServingInput() {
  const item = selectedItem();
  if (!item) return;
  const rule = servingRuleFor(item);
  servingLabel.textContent = rule.label;
  servingInput.min = rule.min;
  servingInput.step = rule.step;
  servingInput.value = rule.defaultValue;
  servingHint.textContent = rule.unit === "份"
    ? "一般品項預設為 1 份；想吃兩份可以輸入 2，或再加入一次。"
    : `此品項以 ${format(rule.base)}${rule.unit} 為原始份量，可依實際吃的 ${rule.label} 換算。`;
  servingPresets.innerHTML = rule.presets ? rule.presets.map(([label, value]) => `
    <button type="button" data-serving-preset="${value}">${label}<small>${value}${rule.unit}</small></button>
  `).join("") : "";
  servingPresets.hidden = !rule.presets;
}

function scaleItem(item, amount) {
  const rule = servingRuleFor(item);
  const safeAmount = Math.max(Number(amount) || rule.defaultValue, rule.min);
  const multiplier = safeAmount / rule.base;
  const baseName = item.name
    .replace(/（[^）]+）$/, "")
    .replace(/\s\d+(?:\.\d+)?\s?(?:g|ml|片|顆|根|份)$/, "")
    .replace(/^(小杯|中杯|大杯)/, "");
  const scaled = { ...item };
  ["kcal", "protein", "fat", "carbs", "sugar", "sodium"].forEach(key => {
    scaled[key] = item[key] * multiplier;
  });
  scaled.detail = `${groups[item.group].name} · ${item.subgroup} · ${format(safeAmount)}${rule.unit}`;
  scaled.name = rule.unit === "份" && multiplier === 1 ? item.name : `${baseName}（${format(safeAmount)}${rule.unit}）`;
  return scaled;
}

function renderTabs() {
  mealTabs.innerHTML = Object.entries(groups).map(([key, group]) => `
    <button class="brand-tab ${key === activeGroup ? "active" : ""}" data-group="${key}" type="button">
      ${group.name}<small>${group.en}</small>
    </button>
  `).join("");
}

function renderPicker() {
  const tabs = subgroups();
  if (!tabs.includes(activeSubgroup)) activeSubgroup = tabs[0] || "";
  subcategoryTabs.innerHTML = tabs.map(name => `
    <button class="category-chip ${name === activeSubgroup ? "active" : ""}" data-subgroup="${name}" type="button">${name}</button>
  `).join("");
  itemSelect.innerHTML = activeItems().map(item => `
    <option value="${item.id}">${item.name} · ${format(item.kcal)} kcal</option>
  `).join("");
  $("#pickerNote").textContent = groups[activeGroup].note;
  resetServingInput();
}

function renderCart() {
  if (!meal.length) {
    mealCart.innerHTML = `
      <div class="cart-empty">
        <strong>目前還沒有加入早餐</strong>
        <p>從上方選一個品項加入；若要吃兩份同樣餐點，再加入一次即可。</p>
      </div>
    `;
    return;
  }
  mealCart.innerHTML = meal.map((item, index) => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <small>${item.detail} · ${format(item.kcal)} kcal</small>
      </div>
      <button class="remove-button" data-remove-index="${index}" type="button">移除</button>
    </div>
  `).join("");
}

function selectedTotals() {
  return meal.reduce((sum, item) => addNutrition(sum, item), emptyTotals());
}

function renderDetails() {
  if (!meal.length) {
    detailsBody.innerHTML = `<tr class="empty-row"><td colspan="8">加入早餐後，明細會出現在這裡。</td></tr>`;
    return;
  }
  detailsBody.innerHTML = meal.map(item => `
    <tr>
      <td class="food-name">${item.name}<small>${item.detail || `${groups[item.group].name} · ${item.subgroup}`}</small></td>
      <td>${format(item.kcal)} kcal</td>
      <td>${format(item.protein)}g</td>
      <td>${format(item.fat)}g</td>
      <td>${format(item.carbs)}g</td>
      <td>${format(item.sugar)}g</td>
      <td>${format(item.sodium)}mg</td>
      <td><span class="status ${item.source}">${sourceLabels[item.source]}</span></td>
    </tr>
  `).join("");
}

function emptyTotals() {
  return { kcal: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 0 };
}

function addNutrition(sum, item) {
  ["kcal", "protein", "fat", "carbs", "sugar", "sodium"].forEach(key => {
    sum[key] += item[key];
  });
  return sum;
}

function setLimit(type, value, limit) {
  const percent = value / limit * 100;
  const bar = $(`#${type}Bar`);
  bar.style.width = `${Math.min(percent, 100)}%`;
  bar.style.background = percent > 100 ? "var(--danger)" : percent > 70 ? "var(--orange)" : "var(--lime)";
  $(`#${type}Caption`).textContent = `每日參考上限 ${limit.toLocaleString()}${type === "sodium" ? "mg" : "g"} · 已達 ${Math.round(percent)}%`;
}

function updateMealMessage(totals) {
  const note = $("#mealNote");
  note.className = "meal-note";
  let text = "加入早餐後，這裡會顯示簡短的攝取提醒。";
  if (meal.length) {
    const sodiumPct = totals.sodium / 2000 * 100;
    const sugarPct = totals.sugar / 50 * 100;
    $("#calorieCaption").textContent = `約占 2,000 kcal 每日參考值的 ${Math.round(totals.kcal / 20)}%`;
    if (sodiumPct >= 100 || sugarPct >= 100) {
      note.classList.add("danger");
      text = `這份早餐的${sodiumPct >= sugarPct ? "鈉" : "糖"}已超過每日參考上限，下一餐建議選擇少醬、少加工與無糖飲品。`;
    } else if (sodiumPct >= 70 || sugarPct >= 70) {
      note.classList.add("warning");
      text = `這份早餐的${sodiumPct >= sugarPct ? "鈉" : "糖"}偏高，可以考慮少醬、飲料改無糖，或減少加工肉品。`;
    } else {
      text = "目前糖與鈉都在每日參考上限內；仍請依全天飲食整體判斷。";
    }
  } else {
    $("#calorieCaption").textContent = "尚未加入早餐";
  }
  note.querySelector("p").textContent = text;
}

function calculate() {
  const totals = selectedTotals();
  $("#calories").textContent = format(totals.kcal);
  $("#itemCount").textContent = `${meal.length} 個品項`;
  $("#proteinValue").textContent = `${format(totals.protein)}g`;
  $("#fatValue").textContent = `${format(totals.fat)}g`;
  $("#carbValue").textContent = `${format(totals.carbs)}g`;
  $("#sugarValue").textContent = `${format(totals.sugar)} g`;
  $("#sodiumValue").textContent = `${format(totals.sodium)} mg`;

  const macroCalories = totals.protein * 4 + totals.carbs * 4 + totals.fat * 9;
  const proteinPct = macroCalories ? totals.protein * 4 / macroCalories * 100 : 0;
  const carbPct = macroCalories ? totals.carbs * 4 / macroCalories * 100 : 0;
  const fatPct = macroCalories ? 100 - proteinPct - carbPct : 0;
  const carbEnd = proteinPct + carbPct;

  $("#macroTotal").textContent = `${format(totals.protein + totals.fat + totals.carbs)}g`;
  $("#proteinPercent").textContent = `${Math.round(proteinPct)}%`;
  $("#carbPercent").textContent = `${Math.round(carbPct)}%`;
  $("#fatPercent").textContent = `${Math.round(fatPct)}%`;
  $("#macroDonut").style.background = macroCalories
    ? `conic-gradient(var(--mint) 0 ${proteinPct}%, var(--yellow) ${proteinPct}% ${carbEnd}%, var(--orange) ${carbEnd}% 100%)`
    : "conic-gradient(#324b42 0 100%)";

  setLimit("sugar", totals.sugar, 50);
  setLimit("sodium", totals.sodium, 2000);
  updateMealMessage(totals);
  renderDetails();
}

function renderAll() {
  renderTabs();
  renderPicker();
  renderCart();
  calculate();
}

mealTabs.addEventListener("click", event => {
  const button = event.target.closest("[data-group]");
  if (!button) return;
  activeGroup = button.dataset.group;
  activeSubgroup = "";
  renderAll();
});

subcategoryTabs.addEventListener("click", event => {
  const button = event.target.closest("[data-subgroup]");
  if (!button) return;
  activeSubgroup = button.dataset.subgroup;
  renderPicker();
});

itemSelect.addEventListener("change", resetServingInput);

servingPresets.addEventListener("click", event => {
  const button = event.target.closest("[data-serving-preset]");
  if (!button) return;
  servingInput.value = button.dataset.servingPreset;
});

$("#addItemButton").addEventListener("click", () => {
  const item = selectedItem();
  if (!item) return;
  meal.push(scaleItem(item, servingInput.value));
  renderCart();
  calculate();
});

mealCart.addEventListener("click", event => {
  const button = event.target.closest("[data-remove-index]");
  if (!button) return;
  meal.splice(Number(button.dataset.removeIndex), 1);
  renderCart();
  calculate();
});

$("#resetButton").addEventListener("click", () => {
  meal = [];
  renderCart();
  calculate();
});

renderAll();
