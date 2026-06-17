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

const searchPlaceholders = {
  chinese: "例如：燒餅油條、鹹豆漿、飯糰、韭菜盒",
  western: "例如：早自己 檸檬、麥味登 丹麥、Q Burger 紅茶",
  convenience: "例如：7-11 鮪魚、全家 三明治、菠蘿麵包",
  homemade: "例如：燕麥、雞胸、乳清、地瓜"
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

breakfastItems.push(
  food("ws-mwd-tofu-skin-omelet", "western", "蛋餅／抓餅", "豆皮蛋餅（麥味登參考）", 420, 18, 25, 28, 2, 890, "reference"),
  food("ws-mwd-cheese-omelet", "western", "蛋餅／抓餅", "起司蛋餅（麥味登參考）", 370, 15, 20, 35, 2, 880, "reference"),
  food("ws-mwd-corn-tuna-omelet", "western", "蛋餅／抓餅", "玉米鮪魚蛋餅（麥味登參考）", 490, 20, 27, 43, 5, 980, "reference"),
  food("ws-mwd-basil-chicken-omelet", "western", "蛋餅／抓餅", "羅勒燻雞蛋餅（麥味登參考）", 470, 24, 24, 38, 3, 1050, "reference"),
  food("ws-mwd-denmark-ham", "western", "丹麥堡／可頌", "火腿丹麥堡（麥味登參考）", 520, 18, 30, 45, 8, 980, "reference"),
  food("ws-mwd-denmark-chicken", "western", "丹麥堡／可頌", "燻雞丹麥堡（麥味登參考）", 580, 27, 32, 47, 8, 1180, "reference"),
  food("ws-mwd-denmark-pork", "western", "丹麥堡／可頌", "豬排丹麥堡（麥味登參考）", 650, 31, 38, 49, 8, 1380, "reference"),
  food("ws-mwd-croissant-egg", "western", "丹麥堡／可頌", "起司蛋可頌（麥味登參考）", 500, 18, 29, 42, 7, 850, "reference"),
  food("ws-mwd-croissant-tuna", "western", "丹麥堡／可頌", "鮪魚可頌（麥味登參考）", 590, 20, 38, 43, 6, 950, "reference"),
  food("ws-mwd-milk-toast-ham", "western", "湯種／吐司", "火腿蛋湯種吐司（麥味登參考）", 390, 18, 17, 41, 8, 860, "reference"),
  food("ws-mwd-milk-toast-pork", "western", "湯種／吐司", "豬排蛋湯種吐司（麥味登參考）", 570, 29, 29, 47, 9, 1250, "reference"),
  food("ws-mwd-milk-toast-chicken", "western", "湯種／吐司", "燻雞湯種吐司（麥味登參考）", 460, 25, 18, 45, 9, 980, "reference"),
  food("ws-mwd-muffin-chicken", "western", "鬆餅／蛋白堡", "香雞鬆餅堡（麥味登參考）", 610, 23, 33, 58, 17, 1180, "reference"),
  food("ws-mwd-muffin-pork", "western", "鬆餅／蛋白堡", "豬肉起司鬆餅堡（麥味登參考）", 670, 28, 38, 58, 17, 1320, "reference"),
  food("ws-mwd-protein-burger-chicken", "western", "鬆餅／蛋白堡", "嫩雞蛋白堡（麥味登參考）", 360, 31, 18, 18, 6, 820, "reference"),
  food("ws-mwd-protein-burger-beef", "western", "鬆餅／蛋白堡", "牛肉蛋白堡（麥味登參考）", 430, 34, 26, 16, 5, 940, "reference"),
  food("ws-ziji-lemon-chicken-egg-burger", "western", "早自己", "檸檬雞柳條漢堡（早自己新品推估）", 540, 29, 27, 45, 8, 1120, "database"),
  food("ws-ziji-american-beef-burger", "western", "早自己", "美式牛肉漢堡（早自己參考）", 620, 31, 35, 48, 10, 1280, "reference"),
  food("ws-ziji-american-pork-burger", "western", "早自己", "美式豬肉漢堡（早自己參考）", 590, 27, 34, 47, 10, 1220, "reference"),
  food("ws-ziji-milk-toast-chicken", "western", "早自己", "檸檬雞湯種吐司（早自己參考）", 500, 27, 22, 48, 9, 1050, "reference"),
  food("ws-ziji-milk-toast-tuna", "western", "早自己", "鮪魚蛋湯種吐司（早自己參考）", 470, 22, 24, 43, 8, 930, "reference"),
  food("ws-ziji-rabbit-burger", "western", "早自己", "兔寶堡（早自己參考）", 520, 22, 28, 45, 9, 1080, "reference"),
  food("ws-ziji-pineapple-burger", "western", "早自己", "菠蘿堡（早自己參考）", 610, 23, 32, 61, 19, 880, "reference"),
  food("ws-ziji-salt-bread-egg", "western", "早自己", "鹽麵包起司蛋（早自己參考）", 450, 17, 24, 43, 6, 780, "reference"),
  food("ws-ziji-croissant-chicken", "western", "早自己", "可頌燻雞蛋（早自己參考）", 580, 29, 34, 44, 7, 1120, "reference"),
  food("ws-toast-strawberry", "western", "吐司／厚片", "草莓吐司", 260, 6, 6, 47, 17, 320, "database"),
  food("ws-toast-peanut", "western", "吐司／厚片", "花生吐司", 360, 10, 18, 40, 11, 360, "database"),
  food("ws-toast-chocolate", "western", "吐司／厚片", "巧克力吐司", 340, 7, 14, 49, 22, 330, "database"),
  food("ws-toast-milk", "western", "吐司／厚片", "奶酥吐司", 390, 8, 18, 51, 20, 360, "database"),
  food("ws-toast-garlic", "western", "吐司／厚片", "香蒜吐司", 330, 8, 15, 41, 5, 560, "database"),
  food("ws-thick-strawberry", "western", "吐司／厚片", "草莓厚片", 330, 8, 9, 57, 22, 360, "database"),
  food("ws-thick-peanut", "western", "吐司／厚片", "花生厚片", 430, 12, 22, 50, 14, 420, "database"),
  food("ws-thick-chocolate", "western", "吐司／厚片", "巧克力厚片", 410, 9, 18, 58, 28, 380, "database"),
  food("ws-thick-milk", "western", "吐司／厚片", "奶酥厚片", 470, 10, 24, 58, 26, 420, "database"),
  food("ws-thick-coconut", "western", "吐司／厚片", "椰香厚片", 450, 9, 23, 57, 24, 400, "database"),
  food("ws-soy-black-tea-unsweet", "western", "點心／飲品", "豆漿紅茶（無糖 中杯 500ml）", 95, 5, 3, 12, 3, 55, "reference")
);

breakfastItems.push(
  food("ws-ziji-corn-veg-burger", "western", "早自己麵包", "玉米蔬菜湯種堡（早自己參考）", 360, 11, 14, 48, 8, 760, "reference"),
  food("ws-ziji-ham-burger", "western", "早自己麵包", "火腿湯種堡（早自己參考）", 380, 16, 17, 43, 7, 880, "reference"),
  food("ws-ziji-egg-burger", "western", "早自己麵包", "起司蛋湯種堡（早自己參考）", 390, 17, 18, 42, 7, 820, "reference"),
  food("ws-ziji-tuna-burger", "western", "早自己麵包", "鮪魚湯種堡（早自己參考）", 470, 22, 25, 43, 7, 980, "reference"),
  food("ws-ziji-potato-burger", "western", "早自己麵包", "薯餅湯種堡（早自己參考）", 520, 15, 29, 54, 7, 930, "reference"),
  food("ws-ziji-black-pork-burger", "western", "早自己麵包", "黑胡椒豬排湯種堡（早自己參考）", 560, 28, 29, 46, 8, 1250, "reference"),
  food("ws-ziji-fragrant-pork-burger", "western", "早自己麵包", "香煎豬排湯種堡（早自己參考）", 560, 28, 29, 46, 8, 1200, "reference"),
  food("ws-ziji-german-sausage-burger", "western", "早自己麵包", "德式香腸湯種堡（早自己參考）", 600, 24, 35, 45, 8, 1380, "reference"),
  food("ws-ziji-chicken-burger", "western", "早自己麵包", "燻雞湯種堡（早自己參考）", 500, 27, 22, 48, 9, 1050, "reference"),
  food("ws-ziji-spicy-pork-burger", "western", "早自己麵包", "辣腩燒肉湯種堡（早自己參考）", 650, 31, 36, 50, 9, 1420, "reference"),
  food("ws-ziji-peanut-pork-burger", "western", "早自己麵包", "花生豬排湯種堡（早自己參考）", 680, 31, 40, 54, 12, 1280, "reference"),
  food("ws-ziji-kimchi-pork-burger", "western", "早自己麵包", "泡菜烤肉湯種堡（早自己參考）", 650, 32, 34, 52, 10, 1460, "reference"),
  food("ws-ziji-rosemary-chicken-burger", "western", "早自己麵包", "迷迭香雞腿排湯種堡（早自己參考）", 610, 32, 32, 48, 8, 1260, "reference"),
  food("ws-ziji-pepper-chicken-burger", "western", "早自己麵包", "椒麻雞腿排湯種堡（早自己參考）", 650, 33, 36, 49, 8, 1380, "reference"),
  food("ws-ziji-thai-chicken-burger", "western", "早自己麵包", "泰式咔啦雞腿湯種堡（早自己參考）", 690, 32, 39, 53, 10, 1500, "reference"),
  food("ws-ziji-salsa-chicken-burger", "western", "早自己麵包", "莎卡莎卡咔啦湯種堡（早自己參考）", 700, 32, 40, 55, 10, 1520, "reference"),
  food("ws-ziji-cod-burger", "western", "早自己麵包", "鱈魚排湯種堡（早自己參考）", 580, 23, 31, 53, 8, 1080, "reference"),
  food("ws-ziji-spain-beef-burger", "western", "早自己麵包", "墨西哥牛肉湯種堡（早自己參考）", 660, 33, 36, 51, 10, 1350, "reference"),
  food("ws-ziji-cheese-beef-burger", "western", "早自己麵包", "花生起司牛湯種堡（早自己參考）", 720, 35, 43, 54, 13, 1380, "reference"),
  food("ws-ziji-fried-shrimp-burger", "western", "早自己麵包", "海老厚蝦排湯種堡（早自己參考）", 760, 30, 44, 63, 10, 1420, "reference"),
  food("ws-ziji-traditional-omelet", "western", "早自己蛋餅", "傳統蛋餅（早自己參考）", 250, 9, 11, 31, 2, 560, "reference"),
  food("ws-ziji-corn-omelet", "western", "早自己蛋餅", "玉米蛋餅（早自己參考）", 330, 10, 14, 45, 5, 670, "reference"),
  food("ws-ziji-ham-omelet", "western", "早自己蛋餅", "火腿蛋餅（早自己參考）", 350, 15, 17, 33, 2, 830, "reference"),
  food("ws-ziji-bacon-omelet", "western", "早自己蛋餅", "培根蛋餅（早自己參考）", 390, 16, 22, 33, 2, 980, "reference"),
  food("ws-ziji-veg-cheese-omelet", "western", "早自己蛋餅", "蔬菜起司乳酪絲蛋餅（早自己參考）", 430, 18, 23, 39, 3, 940, "reference"),
  food("ws-ziji-tuna-omelet", "western", "早自己蛋餅", "鮪魚蛋餅（早自己參考）", 430, 18, 25, 35, 3, 920, "reference"),
  food("ws-ziji-black-pork-omelet", "western", "早自己蛋餅", "黑胡椒豬排蛋餅（早自己參考）", 500, 26, 27, 39, 3, 1180, "reference"),
  food("ws-ziji-popcorn-chicken-omelet", "western", "早自己蛋餅", "卡滋雞腿蛋餅（早自己參考）", 570, 27, 33, 45, 4, 1320, "reference"),
  food("ws-ziji-german-sausage-omelet", "western", "早自己蛋餅", "德式香腸蛋餅（早自己參考）", 510, 22, 30, 38, 3, 1280, "reference"),
  food("ws-ziji-french-toast", "western", "早自己鐵板吐司", "法式吐司（早自己參考）", 430, 13, 20, 50, 16, 560, "reference"),
  food("ws-ziji-milk-toast", "western", "早自己抹醬", "湯種吐司（早自己參考）", 250, 7, 6, 42, 7, 300, "reference"),
  food("ws-ziji-denmark-toast", "western", "早自己抹醬", "丹麥吐司（早自己參考）", 360, 8, 19, 42, 6, 360, "reference"),
  food("ws-ziji-brioche-toast", "western", "早自己抹醬", "布里歐吐司（早自己參考）", 330, 8, 15, 44, 8, 340, "reference"),
  food("ws-ziji-thick-toast", "western", "早自己抹醬", "厚片吐司（早自己參考）", 310, 8, 8, 52, 8, 340, "reference"),
  food("ws-ziji-strawberry-spread", "western", "早自己抹醬", "草莓抹醬吐司（早自己參考）", 310, 7, 7, 57, 22, 340, "reference"),
  food("ws-ziji-peanut-spread", "western", "早自己抹醬", "花生抹醬吐司（早自己參考）", 410, 11, 20, 50, 14, 380, "reference"),
  food("ws-ziji-choco-spread", "western", "早自己抹醬", "巧克力抹醬吐司（早自己參考）", 390, 8, 16, 58, 27, 360, "reference"),
  food("ws-ziji-garlic-spread", "western", "早自己抹醬", "香蒜抹醬吐司（早自己參考）", 370, 8, 18, 45, 5, 620, "reference"),
  food("ws-ziji-cream-spread", "western", "早自己抹醬", "奶酥抹醬吐司（早自己參考）", 430, 9, 21, 56, 24, 400, "reference"),
  food("ws-ziji-mushroom-noodle", "western", "早自己鐵板麵", "蘑菇鐵板麵（早自己參考）", 520, 13, 20, 72, 10, 1380, "reference"),
  food("ws-ziji-blackpepper-noodle", "western", "早自己鐵板麵", "黑胡椒鐵板麵（早自己參考）", 540, 14, 21, 74, 8, 1500, "reference"),
  food("ws-ziji-satay-noodle", "western", "早自己鐵板麵", "沙茶鐵板麵（早自己參考）", 570, 15, 24, 73, 8, 1480, "reference"),
  food("ws-ziji-mala-noodle", "western", "早自己鐵板麵", "川味麻辣鐵板麵（早自己參考）", 590, 16, 25, 75, 8, 1580, "reference"),
  food("ws-ziji-flower-pork-noodle", "western", "早自己鐵板麵", "花生炸豬排鐵板麵（早自己參考）", 760, 31, 39, 78, 11, 1780, "reference"),
  food("ws-ziji-sun-egg", "western", "早自己點心", "太陽蛋（早自己參考）", 90, 7, 6, 1, 0, 70, "reference"),
  food("ws-ziji-hotdog3", "western", "早自己點心", "小熱狗 3 支（早自己參考）", 190, 8, 15, 5, 1, 560, "reference"),
  food("ws-ziji-hashbrown", "western", "早自己點心", "脆薯餅（早自己參考）", 170, 2, 11, 17, 0, 330, "reference"),
  food("ws-ziji-chicken-nuggets5", "western", "早自己點心", "咕咕雞塊 5 塊（早自己參考）", 260, 13, 16, 16, 0, 560, "reference"),
  food("ws-ziji-popcorn-chicken", "western", "早自己點心", "港式雞米花（早自己參考）", 360, 18, 22, 22, 1, 780, "reference"),
  food("ws-ziji-fries", "western", "早自己點心", "薯條（早自己參考）", 330, 4, 16, 43, 0, 470, "reference"),
  food("ws-ziji-mozzarella", "western", "早自己點心", "白玉雞捲 3 個（早自己參考）", 280, 11, 15, 25, 2, 620, "reference"),
  food("ws-ziji-scallion-pancake", "western", "早自己點心", "手作蔥片（早自己參考）", 280, 6, 13, 36, 2, 520, "reference"),
  food("ws-ziji-soup", "western", "早自己點心", "冬多濃湯（早自己參考）", 180, 4, 8, 24, 6, 650, "reference"),
  food("ws-ziji-fish-rice", "western", "早自己點心", "魚米花（早自己參考）", 300, 14, 18, 21, 1, 650, "reference"),

  food("ws-mwd-chicken-burger", "western", "麥味登麵包", "香雞漢堡（麥味登參考）", 430, 18, 22, 42, 7, 920, "reference"),
  food("ws-mwd-pork-burger", "western", "麥味登麵包", "豬肉漢堡（麥味登參考）", 450, 20, 24, 42, 7, 980, "reference"),
  food("ws-mwd-eggsalad-burger", "western", "麥味登麵包", "鮮蛋沙拉漢堡（麥味登參考）", 430, 14, 24, 42, 6, 760, "reference"),
  food("ws-mwd-veg-burger", "western", "麥味登麵包", "鮮蔬漢堡（麥味登參考）", 360, 10, 14, 48, 8, 680, "reference"),
  food("ws-mwd-tuna-burger", "western", "麥味登麵包", "鮪魚漢堡（麥味登參考）", 470, 21, 25, 43, 7, 930, "reference"),
  food("ws-mwd-omelet-burger", "western", "麥味登麵包", "歐姆蛋漢堡（麥味登參考）", 460, 18, 24, 43, 7, 820, "reference"),
  food("ws-mwd-bacon-burger", "western", "麥味登麵包", "培根漢堡（麥味登參考）", 480, 20, 27, 41, 7, 1050, "reference"),
  food("ws-mwd-smoked-chicken-burger", "western", "麥味登麵包", "燻雞漢堡（麥味登參考）", 490, 27, 22, 45, 8, 1040, "reference"),
  food("ws-mwd-blackpepper-pork-burger", "western", "麥味登麵包", "黑胡椒豬里肌漢堡（麥味登參考）", 540, 29, 28, 45, 8, 1180, "reference"),
  food("ws-mwd-thick-chicken-burger", "western", "麥味登麵包", "超厚雞肉起司堡（麥味登參考）", 650, 33, 36, 48, 8, 1320, "reference"),
  food("ws-mwd-crunchy-chicken-burger", "western", "麥味登麵包", "卡滋雞腿堡（麥味登參考）", 700, 32, 41, 52, 9, 1480, "reference"),
  food("ws-mwd-spicy-chicken-burger", "western", "麥味登麵包", "椒麻雞漢堡（麥味登參考）", 710, 32, 42, 52, 9, 1520, "reference"),
  food("ws-mwd-thick-beef-burger", "western", "麥味登麵包", "起司厚牛肉漢堡（麥味登參考）", 740, 36, 44, 50, 10, 1380, "reference"),
  food("ws-mwd-hashbrown-muffin", "western", "麥味登滿分堡", "火腿薯餅滿分堡（麥味登參考）", 470, 18, 26, 43, 5, 960, "reference"),
  food("ws-mwd-tuna-egg-muffin", "western", "麥味登滿分堡", "鮪魚蛋滿分堡（麥味登參考）", 480, 23, 24, 43, 5, 920, "reference"),
  food("ws-mwd-peanut-beef-muffin", "western", "麥味登滿分堡", "花生厚牛肉滿分堡（麥味登參考）", 650, 35, 40, 43, 9, 1120, "reference"),
  food("ws-mwd-pickled-chicken-muffin", "western", "麥味登滿分堡", "酸菜花生厚雞滿分堡（麥味登參考）", 680, 33, 42, 47, 11, 1380, "reference"),
  food("ws-mwd-eggwrap-tuna", "western", "麥味登握蛋捲餅", "鮪魚握蛋捲餅（麥味登參考）", 500, 22, 25, 48, 4, 940, "reference"),
  food("ws-mwd-eggwrap-smoked-chicken", "western", "麥味登握蛋捲餅", "燻雞握蛋捲餅（麥味登參考）", 520, 28, 24, 49, 5, 1050, "reference"),
  food("ws-mwd-eggwrap-sausage", "western", "麥味登握蛋捲餅", "德腸握蛋捲餅（麥味登參考）", 540, 24, 30, 47, 4, 1260, "reference"),
  food("ws-mwd-eggwrap-pork", "western", "麥味登握蛋捲餅", "豬里肌握蛋捲餅（麥味登參考）", 540, 29, 27, 49, 4, 1180, "reference"),
  food("ws-mwd-eggwrap-pickled-stick", "western", "麥味登握蛋捲餅", "酸菜油條握蛋捲餅（麥味登參考）", 620, 17, 35, 62, 5, 1180, "reference"),
  food("ws-mwd-hotplate-mushroom", "western", "麥味登鐵板麵", "蘑菇鐵板麵（麥味登參考）", 500, 12, 19, 70, 9, 1350, "reference"),
  food("ws-mwd-hotplate-blackpepper", "western", "麥味登鐵板麵", "黑胡椒鐵板麵（麥味登參考）", 520, 13, 20, 72, 8, 1480, "reference"),
  food("ws-mwd-hotplate-sesame", "western", "麥味登鐵板麵", "香村麻醬鐵板麵（麥味登參考）", 610, 16, 29, 74, 7, 1420, "reference"),
  food("ws-mwd-hotplate-spicy", "western", "麥味登鐵板麵", "川味麻辣鐵板麵（麥味登參考）", 590, 16, 25, 75, 8, 1580, "reference"),
  food("ws-mwd-egg-salad", "western", "麥味登沙拉湯品", "鮮蛋沙拉（麥味登參考）", 260, 14, 18, 12, 6, 620, "reference"),
  food("ws-mwd-smoked-chicken-salad", "western", "麥味登沙拉湯品", "燻雞沙拉（麥味登參考）", 310, 28, 17, 14, 7, 720, "reference"),
  food("ws-mwd-sweet-potato-salad", "western", "麥味登沙拉湯品", "地瓜沙拉（麥味登參考）", 360, 8, 12, 56, 17, 420, "reference"),
  food("ws-mwd-tender-chicken-salad", "western", "麥味登沙拉湯品", "嫩雞沙拉（麥味登參考）", 380, 32, 18, 20, 7, 780, "reference"),
  food("ws-mwd-corn-soup", "western", "麥味登沙拉湯品", "奶油玉米濃湯（麥味登參考）", 160, 4, 7, 21, 6, 620, "reference"),
  food("ws-mwd-chowder", "western", "麥味登沙拉湯品", "巧達濃湯（麥味登參考）", 210, 6, 11, 22, 7, 720, "reference"),
  food("ws-mwd-radish-omelet", "western", "麥味登點心", "菜脯蛋（麥味登參考）", 230, 13, 16, 8, 2, 700, "reference"),
  food("ws-mwd-chicken-nuggets5", "western", "麥味登點心", "雞塊 5 塊（麥味登參考）", 260, 13, 16, 16, 0, 560, "reference"),
  food("ws-mwd-fries", "western", "麥味登點心", "法式脆薯（麥味登參考）", 330, 4, 16, 43, 0, 470, "reference"),
  food("ws-mwd-golden-hashbrown", "western", "麥味登點心", "黃金脆薯（麥味登參考）", 350, 4, 18, 43, 0, 520, "reference"),
  food("ws-mwd-onion-pancake", "western", "麥味登點心", "四角薯餅 2 片（麥味登參考）", 300, 4, 18, 32, 0, 560, "reference"),
  food("ws-mwd-lemon-tenders", "western", "麥味登點心", "檸檬雞柳條 3 條（麥味登參考）", 330, 22, 18, 20, 1, 760, "reference"),
  food("ws-mwd-taiwan-burger", "western", "麥味登點心", "台灣番薯（麥味登參考）", 210, 3, 0, 50, 18, 60, "reference"),
  food("ws-mwd-hashbrown-tart", "western", "麥味登點心", "薯餅蛋塔（麥味登參考）", 320, 10, 20, 26, 4, 620, "reference"),
  food("ws-mwd-chicken-thigh", "western", "麥味登點心", "嫩煎腿排（麥味登參考）", 300, 26, 19, 6, 1, 760, "reference"),
  food("ws-mwd-king-oyster", "western", "麥味登點心", "酥炸杏鮑菇（麥味登參考）", 310, 8, 18, 32, 3, 620, "reference"),
  food("ws-mwd-black-tea", "western", "麥味登飲品", "錫蘭紅茶（麥味登參考 中杯 500ml）", 150, 0, 0, 38, 36, 20, "reference"),
  food("ws-mwd-milk-tea", "western", "麥味登飲品", "招牌奶茶（麥味登參考 中杯 500ml）", 250, 3, 7, 45, 36, 120, "reference"),
  food("ws-mwd-soy-black-tea", "western", "麥味登飲品", "豆漿紅茶（麥味登參考 中杯 500ml）", 120, 5, 3, 18, 8, 60, "reference"),

  food("ws-qb-classic-full", "western", "Q Burger套餐", "QB經典大滿足（Q Burger參考）", 880, 36, 44, 86, 16, 1850, "reference"),
  food("ws-qb-german-sausage-set", "western", "Q Burger套餐", "活力德式香腸（Q Burger參考）", 620, 28, 32, 56, 10, 1420, "reference"),
  food("ws-qb-club-set", "western", "Q Burger套餐", "總匯餐（Q Burger參考）", 690, 31, 34, 66, 12, 1520, "reference"),
  food("ws-qb-spicy-noodle-set", "western", "Q Burger套餐", "椒麻炒泡麵經典組合（Q Burger參考）", 850, 33, 43, 84, 10, 1980, "reference"),
  food("ws-qb-tuna-croffle-set", "western", "Q Burger套餐", "鮪魚玉米可朗芙套餐（Q Burger參考）", 720, 28, 36, 73, 15, 1380, "reference"),
  food("ws-qb-hotplate-set", "western", "Q Burger套餐", "鐵板麵經典組合（Q Burger參考）", 760, 28, 36, 82, 12, 1780, "reference"),
  food("ws-qb-omelet-set", "western", "Q Burger套餐", "樂活歐姆（Q Burger參考）", 620, 26, 32, 57, 12, 1280, "reference"),
  food("ws-qb-cream-pasta", "western", "Q Burger套餐", "奶香培根義大利麵（Q Burger參考）", 760, 24, 38, 82, 10, 1520, "reference"),
  food("ws-qb-kids-set", "western", "Q Burger套餐", "歡樂兒童餐（Q Burger參考）", 650, 24, 32, 68, 12, 1220, "reference"),
  food("ws-qb-spicy-chicken-burger", "western", "Q Burger漢堡", "卡啦雞腿堡（Q Burger參考）", 640, 28, 36, 52, 9, 1380, "reference"),
  food("ws-qb-crispy-chicken-burger", "western", "Q Burger漢堡", "嫩脆雞胸堡（Q Burger參考）", 560, 31, 27, 48, 8, 1180, "reference"),
  food("ws-qb-beef-cheese-burger", "western", "Q Burger漢堡", "經典牛肉起士堡（Q Burger參考）", 590, 30, 32, 45, 9, 1180, "reference"),
  food("ws-qb-sesame-chicken-burger", "western", "Q Burger漢堡", "麥香雞堡（Q Burger參考）", 460, 18, 23, 45, 7, 920, "reference"),
  food("ws-qb-pork-burger", "western", "Q Burger漢堡", "香煎豬堡（Q Burger參考）", 510, 25, 27, 44, 8, 1120, "reference"),
  food("ws-qb-pork-loin-burger", "western", "Q Burger漢堡", "里肌豬排堡（Q Burger參考）", 540, 29, 28, 45, 8, 1180, "reference"),
  food("ws-qb-fried-fish-burger", "western", "Q Burger漢堡", "阿拉斯加鱈魚堡（Q Burger參考）", 550, 23, 30, 50, 8, 980, "reference"),
  food("ws-qb-honey-chicken-burger", "western", "Q Burger漢堡", "蜜汁嫩雞腿堡（Q Burger參考）", 610, 32, 32, 48, 10, 1260, "reference"),
  food("ws-qb-pita", "western", "Q Burger烤餅", "瑪格麗特烤餅（Q Burger參考）", 430, 17, 20, 48, 8, 880, "reference"),
  food("ws-qb-hawaii-pita", "western", "Q Burger烤餅", "夏威夷烤餅（Q Burger參考）", 500, 21, 24, 52, 12, 1050, "reference"),
  food("ws-qb-peanut-cheese-pita", "western", "Q Burger烤餅", "花生乳酪烤餅（Q Burger參考）", 560, 20, 32, 52, 14, 920, "reference"),
  food("ws-qb-tuna-omelet", "western", "Q Burger蛋餅", "鮪魚蛋餅（Q Burger參考）", 430, 18, 25, 35, 3, 920, "reference"),
  food("ws-qb-original-omelet", "western", "Q Burger蛋餅", "原味蛋餅（Q Burger參考）", 300, 10, 14, 34, 2, 650, "reference"),
  food("ws-qb-corn-omelet", "western", "Q Burger蛋餅", "玉米蛋餅（Q Burger參考）", 360, 11, 15, 45, 5, 700, "reference"),
  food("ws-qb-basil-omelet", "western", "Q Burger蛋餅", "九層塔蛋餅（Q Burger參考）", 330, 11, 16, 35, 2, 720, "reference"),
  food("ws-qb-ham-omelet", "western", "Q Burger蛋餅", "火腿蛋餅（Q Burger參考）", 360, 15, 17, 34, 2, 850, "reference"),
  food("ws-qb-bacon-omelet", "western", "Q Burger蛋餅", "培根蛋餅（Q Burger參考）", 410, 16, 23, 34, 2, 1050, "reference"),
  food("ws-qb-pork-omelet", "western", "Q Burger蛋餅", "里肌豬排蛋餅（Q Burger參考）", 500, 26, 27, 39, 3, 1180, "reference"),
  food("ws-qb-weird-omelet", "western", "Q Burger蛋餅", "怪怪總匯蛋餅（Q Burger參考）", 620, 29, 34, 52, 5, 1480, "reference"),
  food("ws-qb-croffle-tuna-corn", "western", "Q Burger可朗芙", "鮪魚玉米可朗芙（Q Burger參考）", 460, 18, 24, 48, 12, 820, "reference"),
  food("ws-qb-croffle-ham-cheese", "western", "Q Burger可朗芙", "起士嫩蛋可朗芙（Q Burger參考）", 430, 17, 23, 45, 12, 760, "reference"),
  food("ws-qb-croffle-choco", "western", "Q Burger可朗芙", "巧克力可朗芙（Q Burger參考）", 390, 8, 18, 52, 26, 350, "reference"),
  food("ws-qb-croffle-peanut", "western", "Q Burger可朗芙", "花生可朗芙（Q Burger參考）", 430, 10, 23, 49, 18, 380, "reference"),
  food("ws-qb-blackpepper-noodle", "western", "Q Burger炒泡麵／鐵板麵", "黑胡椒鐵板麵（Q Burger參考）", 520, 13, 20, 72, 8, 1480, "reference"),
  food("ws-qb-mushroom-noodle", "western", "Q Burger炒泡麵／鐵板麵", "蘑菇鐵板麵（Q Burger參考）", 500, 12, 19, 70, 9, 1350, "reference"),
  food("ws-qb-miso-noodle", "western", "Q Burger炒泡麵／鐵板麵", "蘿蔔味噌鐵板麵（Q Burger參考）", 560, 15, 23, 74, 8, 1420, "reference"),
  food("ws-qb-spicy-fried-noodle", "western", "Q Burger炒泡麵／鐵板麵", "椒麻炒泡麵（Q Burger參考）", 650, 18, 31, 76, 8, 1750, "reference"),
  food("ws-qb-satay-fried-noodle", "western", "Q Burger炒泡麵／鐵板麵", "沙茶鐵板麵（Q Burger參考）", 570, 15, 24, 73, 8, 1480, "reference"),
  food("ws-qb-hotpot-noodle", "western", "Q Burger鍋燒麵", "鍋燒意麵（Q Burger參考）", 560, 22, 20, 74, 6, 1800, "reference"),
  food("ws-qb-udon", "western", "Q Burger鍋燒麵", "烏龍麵（Q Burger參考）", 520, 20, 16, 74, 6, 1650, "reference"),
  food("ws-qb-potato-balls", "western", "Q Burger點心", "QQ地瓜球（Q Burger參考）", 290, 3, 12, 42, 13, 160, "reference"),
  food("ws-qb-chicken-nuggets", "western", "Q Burger點心", "麥克雞塊 4 塊（Q Burger參考）", 210, 11, 13, 12, 0, 450, "reference"),
  food("ws-qb-fries", "western", "Q Burger點心", "經典香脆薯條（Q Burger參考）", 330, 4, 16, 43, 0, 470, "reference"),
  food("ws-qb-qq-ball", "western", "Q Burger點心", "QQ地瓜球（Q Burger參考）", 290, 3, 12, 42, 13, 160, "reference"),
  food("ws-qb-custard-bun", "western", "Q Burger點心", "奶皇包（Q Burger參考）", 220, 5, 7, 34, 12, 220, "reference"),
  food("ws-qb-black-tea", "western", "Q Burger飲品", "中杯紅茶（Q Burger參考 500ml）", 150, 0, 0, 38, 36, 20, "reference"),
  food("ws-qb-soy-milk", "western", "Q Burger飲品", "豆漿（Q Burger參考 400ml）", 120, 9, 5, 10, 4, 70, "reference"),
  food("ws-qb-soy-black-tea", "western", "Q Burger飲品", "豆漿紅茶（Q Burger參考 500ml）", 120, 5, 3, 18, 8, 60, "reference"),
  food("ws-qb-milk-tea", "western", "Q Burger飲品", "經典奶茶（Q Burger參考 500ml）", 250, 3, 7, 45, 36, 120, "reference"),
  food("ws-qb-sugarfree-tea", "western", "Q Burger飲品", "無糖紅茶（Q Burger參考 500ml）", 0, 0, 0, 0, 0, 10, "reference")
);

breakfastItems.push(
  food("ws-ziji-black-tea", "western", "早自己飲品", "早自己紅茶（早自己參考 中杯 500ml）", 150, 0, 0, 38, 36, 20, "reference"),
  food("ws-ziji-sugarfree-black-tea", "western", "早自己飲品", "無糖紅茶（早自己參考 中杯 500ml）", 0, 0, 0, 0, 0, 10, "reference"),
  food("ws-ziji-soy-milk", "western", "早自己飲品", "豆漿（早自己參考 中杯 400ml）", 150, 8, 5, 21, 14, 75, "reference"),
  food("ws-ziji-sugarfree-soy", "western", "早自己飲品", "無糖豆漿（早自己參考 中杯 400ml）", 120, 9, 5, 10, 4, 70, "reference"),
  food("ws-ziji-soy-black-tea", "western", "早自己飲品", "紅白配豆漿紅茶（早自己參考 中杯 500ml）", 120, 5, 3, 18, 8, 60, "reference"),
  food("ws-ziji-fresh-milk-tea", "western", "早自己飲品", "朝食鮮奶茶（早自己參考 中杯 500ml）", 230, 7, 7, 35, 30, 105, "reference"),
  food("ws-ziji-yuanyang", "western", "早自己飲品", "鴛鴦奶茶（早自己參考 中杯 500ml）", 260, 6, 8, 40, 34, 110, "reference"),
  food("ws-ziji-milk", "western", "早自己飲品", "牧場牛奶（早自己參考 360ml）", 235, 12, 12, 17, 17, 150, "reference"),
  food("ws-ziji-caramel-milk-tea", "western", "早自己飲品", "焦糖鮮奶茶（早自己參考 中杯 500ml）", 280, 7, 8, 45, 39, 115, "reference"),
  food("ws-ziji-black-coffee", "western", "早自己飲品", "製作所黑咖啡（早自己參考 360ml）", 15, 1, 0, 2, 0, 10, "reference"),
  food("ws-ziji-special-coffee", "western", "早自己飲品", "特調咖啡（早自己參考 360ml）", 180, 4, 5, 30, 25, 80, "reference"),
  food("ws-ziji-latte", "western", "早自己飲品", "拿鐵（早自己參考 360ml）", 185, 10, 10, 14, 13, 115, "reference"),
  food("ws-ziji-caramel-macchiato", "western", "早自己飲品", "焦糖瑪奇朵（早自己參考 360ml）", 280, 10, 11, 35, 30, 140, "reference"),
  food("ws-ziji-choco-toast", "western", "早自己甜甜", "巧克力吐司（早自己參考）", 340, 7, 14, 49, 22, 330, "reference"),
  food("ws-ziji-strawberry-toast", "western", "早自己甜甜", "草莓吐司（早自己參考）", 260, 6, 6, 47, 17, 320, "reference"),
  food("ws-ziji-peanut-toast", "western", "早自己甜甜", "花生吐司（早自己參考）", 360, 10, 18, 40, 11, 360, "reference"),
  food("ws-ziji-choco-thick", "western", "早自己甜甜", "巧克力厚片（早自己參考）", 410, 9, 18, 58, 28, 380, "reference"),
  food("ws-ziji-strawberry-thick", "western", "早自己甜甜", "草莓厚片（早自己參考）", 330, 8, 9, 57, 22, 360, "reference"),
  food("ws-ziji-peanut-thick", "western", "早自己甜甜", "花生厚片（早自己參考）", 430, 12, 22, 50, 14, 420, "reference"),
  food("ws-ziji-oreo-thick", "western", "早自己甜甜", "OREO 厚片（早自己參考）", 480, 9, 22, 65, 32, 430, "reference"),
  food("ws-ziji-natural-butter-thick", "western", "早自己甜甜", "天然鹹奶油厚片（早自己參考）", 420, 9, 22, 48, 10, 520, "reference")
);

breakfastItems.push(
  food("cn-savory-soy-milk", "chinese", "豆漿／飲品", "鹹豆漿", 220, 12, 10, 22, 4, 980, "reference"),
  food("cn-soy-rice-milk", "chinese", "豆漿／飲品", "豆米漿", 230, 7, 6, 38, 22, 80, "reference"),
  food("cn-black-soy-milk", "chinese", "豆漿／飲品", "黑豆漿", 140, 10, 6, 12, 5, 70, "reference"),
  food("cn-egg-roll-ham", "chinese", "蛋餅類", "火腿蛋餅", 360, 15, 17, 33, 2, 830, "reference"),
  food("cn-egg-roll-rousong", "chinese", "蛋餅類", "肉鬆蛋餅", 390, 15, 18, 42, 6, 880, "reference"),
  food("cn-egg-roll-vegetable", "chinese", "蛋餅類", "蔬菜蛋餅", 330, 11, 14, 39, 3, 680, "reference"),
  food("cn-egg-roll-youtiao", "chinese", "蛋餅類", "油條蛋餅", 560, 16, 30, 56, 3, 950, "reference"),
  food("cn-flatbread-youtiao-egg", "chinese", "燒餅／油條", "燒餅油條加蛋", 620, 19, 33, 63, 3, 990, "reference"),
  food("cn-flatbread-scallion-egg", "chinese", "燒餅／油條", "燒餅夾蔥蛋", 380, 14, 17, 40, 2, 700, "reference"),
  food("cn-flatbread-ham-egg", "chinese", "燒餅／油條", "燒餅火腿蛋", 430, 19, 20, 41, 2, 920, "reference"),
  food("cn-flatbread-rousong-egg", "chinese", "燒餅／油條", "燒餅肉鬆蛋", 460, 18, 21, 48, 5, 930, "reference"),
  food("cn-scallion-pancake", "chinese", "米食／糕點", "蔥油餅", 360, 7, 17, 45, 2, 720, "reference"),
  food("cn-scallion-pancake-cheese", "chinese", "米食／糕點", "蔥油餅加起司", 430, 11, 23, 46, 2, 900, "reference"),
  food("cn-leek-box", "chinese", "米食／糕點", "韭菜盒", 320, 9, 13, 43, 3, 680, "reference"),
  food("cn-sweet-rice-roll", "chinese", "米食／糕點", "甜飯糰", 560, 10, 14, 96, 18, 680, "reference"),
  food("cn-veg-rice-roll", "chinese", "米食／糕點", "素飯糰", 470, 10, 13, 78, 5, 760, "reference"),
  food("cn-rousong-rice-roll", "chinese", "米食／糕點", "肉鬆飯糰", 570, 15, 21, 82, 7, 1080, "reference"),
  food("cn-pan-fried-bun", "chinese", "包子／饅頭", "水煎包", 190, 7, 8, 23, 3, 420, "reference"),
  food("cn-sesame-bun", "chinese", "包子／饅頭", "芝麻包", 270, 7, 6, 49, 16, 250, "reference"),
  food("cn-taro-bun", "chinese", "包子／饅頭", "芋泥包", 280, 6, 5, 54, 19, 240, "reference"),
  food("cn-wholewheat-mantou", "chinese", "包子／饅頭", "全麥饅頭", 230, 8, 2, 46, 4, 260, "reference"),
  food("cn-mantou-pork-egg", "chinese", "包子／饅頭", "饅頭夾豬排蛋", 510, 27, 24, 51, 5, 1040, "reference"),
  food("cn-fried-dumpling", "chinese", "麵食／湯品", "煎餃（10顆）", 620, 24, 29, 66, 5, 1380, "reference"),
  food("cn-boiled-dumpling", "chinese", "麵食／湯品", "水餃（10顆）", 520, 22, 19, 66, 5, 1180, "reference"),
  food("cn-hot-sour-soup", "chinese", "麵食／湯品", "酸辣湯", 180, 8, 7, 22, 3, 980, "reference"),
  food("cn-egg-drop-soup", "chinese", "麵食／湯品", "蛋花湯", 90, 7, 5, 5, 1, 620, "reference"),
  food("cn-radish-soup", "chinese", "麵食／湯品", "蘿蔔湯", 80, 3, 2, 12, 4, 680, "reference")
);

breakfastItems.push(
  food("cv-711-tuna-mayo-riceball", "convenience", "御飯糰", "鮪魚美乃滋御飯糰（7-11參考）", 210, 5, 6, 34, 3, 470, "reference"),
  food("cv-711-salmon-riceball", "convenience", "御飯糰", "鮭魚御飯糰（7-11參考）", 190, 6, 3, 35, 2, 430, "reference"),
  food("cv-711-pork-floss-riceball", "convenience", "御飯糰", "肉鬆御飯糰（7-11參考）", 235, 6, 7, 38, 5, 560, "reference"),
  food("cv-711-kombu-riceball", "convenience", "御飯糰", "昆布御飯糰（7-11參考）", 185, 4, 2, 37, 3, 520, "reference"),
  food("cv-711-ham-egg-sandwich", "convenience", "三明治／飯食", "火腿蛋三明治（7-11參考）", 260, 12, 10, 30, 6, 620, "reference"),
  food("cv-711-tuna-sandwich", "convenience", "三明治／飯食", "鮪魚三明治（7-11參考）", 310, 12, 17, 29, 5, 640, "reference"),
  food("cv-711-egg-salad-sandwich", "convenience", "三明治／飯食", "雞蛋沙拉三明治（7-11參考）", 290, 11, 16, 27, 5, 560, "reference"),
  food("cv-711-club-sandwich", "convenience", "三明治／飯食", "總匯三明治（7-11參考）", 390, 18, 19, 38, 7, 880, "reference"),
  food("cv-711-pineapple-bun", "convenience", "麵包", "菠蘿麵包（7-11參考）", 390, 8, 15, 56, 18, 390, "reference"),
  food("cv-711-custard-bread", "convenience", "麵包", "卡士達麵包（7-11參考）", 360, 8, 12, 58, 24, 310, "reference"),
  food("cv-711-cheese-bread", "convenience", "麵包", "起司麵包（7-11參考）", 380, 12, 16, 47, 8, 620, "reference"),
  food("cv-711-cinnamon-roll", "convenience", "麵包", "肉桂捲（7-11參考）", 380, 6, 16, 54, 24, 350, "reference"),
  food("cv-fm-tuna-riceball", "convenience", "御飯糰", "鮪魚御飯糰（全家參考）", 205, 5, 5, 35, 3, 460, "reference"),
  food("cv-fm-salmon-riceball", "convenience", "御飯糰", "鮭魚御飯糰（全家參考）", 190, 6, 3, 35, 2, 430, "reference"),
  food("cv-fm-chicken-riceball", "convenience", "御飯糰", "照燒雞御飯糰（全家參考）", 220, 7, 5, 37, 5, 520, "reference"),
  food("cv-fm-korean-riceball", "convenience", "御飯糰", "韓式泡菜豬肉飯糰（全家參考）", 250, 8, 8, 38, 5, 680, "reference"),
  food("cv-fm-egg-sandwich", "convenience", "三明治／飯食", "雞蛋沙拉三明治（全家參考）", 290, 11, 16, 27, 5, 560, "reference"),
  food("cv-fm-ham-egg-sandwich", "convenience", "三明治／飯食", "火腿蛋三明治（全家參考）", 260, 12, 10, 30, 6, 620, "reference"),
  food("cv-fm-tuna-sandwich", "convenience", "三明治／飯食", "鮪魚三明治（全家參考）", 310, 12, 17, 29, 5, 640, "reference"),
  food("cv-fm-club-sandwich", "convenience", "三明治／飯食", "總匯三明治（全家參考）", 390, 18, 19, 38, 7, 880, "reference"),
  food("cv-fm-salt-bread", "convenience", "麵包", "鹽可頌（全家參考）", 290, 7, 14, 34, 4, 470, "reference"),
  food("cv-fm-pineapple-bun", "convenience", "麵包", "菠蘿麵包（全家參考）", 390, 8, 15, 56, 18, 390, "reference"),
  food("cv-fm-cream-bread", "convenience", "麵包", "奶酥麵包（全家參考）", 430, 9, 21, 56, 24, 400, "reference"),
  food("cv-fm-cheese-bread", "convenience", "麵包", "起司麵包（全家參考）", 380, 12, 16, 47, 8, 620, "reference")
);

const subgroupAliases = {
  western: [
    [/套餐/, "套餐"],
    [/蛋餅|握蛋捲餅/, "蛋餅"],
    [/漢堡|滿分堡|蛋白堡|麵包|早自己$/, "漢堡"],
    [/吐司|湯種|抹醬|甜甜|丹麥|可頌|菠蘿|鹽麵包|可朗芙|烤餅/, "吐司／湯種"],
    [/鐵板麵|炒泡麵|鍋燒麵|義大利麵/, "麵類"],
    [/沙拉|湯品/, "沙拉／湯品"],
    [/飲品/, "飲品"],
    [/點心/, "點心"]
  ]
};

breakfastItems.forEach(item => {
  const aliases = subgroupAliases[item.group] || [];
  const matched = aliases.find(([pattern]) => pattern.test(item.subgroup));
  if (matched) item.subgroup = matched[1];
});

let activeGroup = "chinese";
let activeSubgroup = "";
let meal = [];
let searchTerm = "";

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
  "ws-soy-black-tea-unsweet": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-mwd-black-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-mwd-milk-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-mwd-soy-black-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "cv-americano": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "cv-latte": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "cv-oat-latte": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "cv-soy-milk": { base: 300, defaultValue: 300, presets: [["小", 300], ["中", 400], ["大", 500]] },
  "cv-milk": { base: 290, defaultValue: 290, presets: [["小", 290], ["中", 500], ["大", 936]] },
  "hm-soy-milk": { base: 300, defaultValue: 300, presets: [["小", 200], ["中", 300], ["大", 500]] },
  "hm-milk": { base: 300, defaultValue: 300, presets: [["小", 200], ["中", 300], ["大", 500]] },
  "ws-ziji-black-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-ziji-sugarfree-black-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-ziji-soy-milk": { base: 400, defaultValue: 400, presets: [["小", 300], ["中", 400], ["大", 500]] },
  "ws-ziji-sugarfree-soy": { base: 400, defaultValue: 400, presets: [["小", 300], ["中", 400], ["大", 500]] },
  "ws-ziji-soy-black-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-ziji-fresh-milk-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-ziji-yuanyang": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-ziji-milk": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 500]] },
  "ws-ziji-caramel-milk-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-ziji-black-coffee": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "ws-ziji-special-coffee": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "ws-ziji-latte": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "ws-ziji-caramel-macchiato": { base: 360, defaultValue: 360, presets: [["小", 240], ["中", 360], ["大", 480]] },
  "ws-qb-black-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-qb-soy-milk": { base: 400, defaultValue: 400, presets: [["小", 300], ["中", 400], ["大", 500]] },
  "ws-qb-soy-black-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-qb-milk-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] },
  "ws-qb-sugarfree-tea": { base: 500, defaultValue: 500, presets: [["小", 360], ["中", 500], ["大", 700]] }
};

const modifiers = [
  { id: "light-sauce", label: "少醬", kcal: -25, protein: 0, fat: -1, carbs: -4, sugar: -3, sodium: -90 },
  { id: "no-sauce", label: "去醬", kcal: -45, protein: 0, fat: -1, carbs: -8, sugar: -6, sodium: -180 }
];

const $ = selector => document.querySelector(selector);
const mealTabs = $("#mealTabs");
const subcategoryTabs = $("#subcategoryTabs");
const itemSearch = $("#itemSearch");
const itemSelect = $("#itemSelect");
const servingInput = $("#servingInput");
const servingLabel = $("#servingLabel");
const servingHint = $("#servingHint");
const servingPresets = $("#servingPresets");
const modifierPanel = $(".modifier-panel");
const modifierChips = $("#modifierChips");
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
  const keyword = searchTerm.trim().toLowerCase();
  const items = keyword
    ? groupItems()
    : groupItems().filter(item => item.subgroup === activeSubgroup);
  if (!keyword) return items;
  const terms = keyword.split(/\s+/).filter(Boolean);
  return items.filter(item => {
    const haystack = `${item.name} ${item.subgroup}`.toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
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

function supportsModifiers(item) {
  return item.group === "western" && !item.subgroup.includes("飲品") && !item.subgroup.includes("甜甜");
}

function resetServingInput() {
  const item = selectedItem();
  if (!item) {
    servingLabel.textContent = "份量";
    servingInput.value = 1;
    servingHint.textContent = "請先選擇一個品項。";
    servingPresets.hidden = true;
    servingPresets.innerHTML = "";
    modifierPanel.hidden = true;
    return;
  }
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
  modifierPanel.hidden = !supportsModifiers(item);
  if (!supportsModifiers(item)) {
    modifierChips.querySelectorAll("input:checked").forEach(input => {
      input.checked = false;
    });
  }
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

function renderModifiers() {
  modifierChips.innerHTML = modifiers.map(item => `
    <label class="modifier-chip">
      <input type="checkbox" value="${item.id}">
      <span>${item.label}<small>${item.kcal} kcal</small></span>
    </label>
  `).join("");
}

function selectedModifiers() {
  const item = selectedItem();
  if (!item || !supportsModifiers(item)) return [];
  const selected = [...modifierChips.querySelectorAll("input:checked")].map(input => input.value);
  const normalized = selected.includes("no-sauce")
    ? selected.filter(id => id !== "light-sauce")
    : selected;
  return modifiers.filter(item => normalized.includes(item.id));
}

function applyModifiers(item, selected) {
  if (!selected.length || !supportsModifiers(item)) return item;
  const modified = { ...item };
  selected.forEach(modifier => {
    ["kcal", "protein", "fat", "carbs", "sugar", "sodium"].forEach(key => {
      modified[key] = Math.max(0, modified[key] + modifier[key]);
    });
  });
  const labels = selected.map(item => item.label).join("、");
  modified.name = `${item.name}（${labels}）`;
  modified.detail = `${item.detail} · ${labels}`;
  modified.source = item.source === "verified" ? "reference" : item.source;
  return modified;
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
  `).join("") || `<option value="">找不到符合的品項</option>`;
  $("#pickerNote").textContent = groups[activeGroup].note;
  itemSearch.placeholder = searchPlaceholders[activeGroup] || "輸入品項關鍵字";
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
  renderModifiers();
  renderCart();
  calculate();
}

mealTabs.addEventListener("click", event => {
  const button = event.target.closest("[data-group]");
  if (!button) return;
  activeGroup = button.dataset.group;
  activeSubgroup = "";
  searchTerm = "";
  itemSearch.value = "";
  renderAll();
});

subcategoryTabs.addEventListener("click", event => {
  const button = event.target.closest("[data-subgroup]");
  if (!button) return;
  activeSubgroup = button.dataset.subgroup;
  searchTerm = "";
  itemSearch.value = "";
  renderPicker();
});

itemSelect.addEventListener("change", resetServingInput);

itemSearch.addEventListener("input", () => {
  searchTerm = itemSearch.value;
  renderPicker();
});

servingPresets.addEventListener("click", event => {
  const button = event.target.closest("[data-serving-preset]");
  if (!button) return;
  servingInput.value = button.dataset.servingPreset;
});

$("#addItemButton").addEventListener("click", () => {
  const item = selectedItem();
  if (!item) return;
  meal.push(applyModifiers(scaleItem(item, servingInput.value), selectedModifiers()));
  modifierChips.querySelectorAll("input:checked").forEach(input => {
    input.checked = false;
  });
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
