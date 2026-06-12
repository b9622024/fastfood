function food(id, name, category, kcal, protein, fat, carbs, sugar, sodium, source = "reference") {
  return { id, name, category, kcal, protein, fat, carbs, sugar, sodium, source };
}

const brands = {
  mcd: {
    name: "麥當勞",
    en: "McDonald's TW",
    items: [
      food("mcd-200028", "豬肉滿福堡加蛋", "main", 389.04, 22, 20, 30, 1.9, 725.2, "verified"),
      food("mcd-200027", "豬肉滿福堡", "main", 327.86, 17, 16, 30, 1.7, 668.3, "verified"),
      food("mcd-200032", "無敵豬肉滿福堡加蛋", "main", 512.79, 30, 30, 31, 1.9, 916.9, "verified"),
      food("mcd-200026", "滿福堡", "main", 286.37, 17, 11, 30, 2.2, 689.8, "verified"),
      food("mcd-200031", "青蔬滿福堡", "main", 288.07, 17, 11, 30, 2.4, 690.8, "verified"),
      food("mcd-200041", "豬肉蛋堡", "main", 410.26, 21, 23, 31, 6, 719.5, "verified"),
      food("mcd-200039", "火腿蛋堡", "main", 302.43, 15, 13, 31, 6.2, 643.7, "verified"),
      food("mcd-200038", "吉事蛋堡", "main", 281.34, 12, 12, 30, 5.8, 487.4, "verified"),
      food("mcd-200285", "蕈菇起司嫩蛋焙果堡", "main", 478.45, 22, 19, 56, 6.8, 836.4, "verified"),
      food("mcd-200265", "番茄嫩蛋焙果堡", "main", 452.13, 20, 17, 53, 6.2, 684.4, "verified"),
      food("mcd-200008", "大麥克", "main", 503.17, 26, 25, 43, 6.1, 1092.5, "verified"),
      food("mcd-200007", "雙層牛肉吉事堡", "main", 475, 26, 26, 35, 7.2, 855.3, "verified"),
      food("mcd-200290", "麥克雙牛堡", "main", 429, 24, 22, 35, 6.8, 680, "verified"),
      food("mcd-200006", "漢堡", "main", 276, 13, 10, 34, 6.5, 433.7, "verified"),
      food("mcd-200005", "吉事漢堡", "main", 325, 16, 14, 34, 6.8, 618.1, "verified"),
      food("mcd-200302", "四盎司牛肉堡", "main", 541.29, 32, 28, 40, 9.7, 1001.6, "verified"),
      food("mcd-200342", "辣味四盎司牛肉堡", "main", 630.46, 33, 39, 37, 8.3, 1136.8, "verified"),
      food("mcd-200303", "雙層四盎司牛肉堡", "main", 779.94, 52, 46, 40, 9.7, 1059.8, "verified"),
      food("mcd-200343", "辣味雙層四盎司牛肉堡", "main", 802.92, 52, 50, 36, 6.6, 1278.1, "verified"),
      food("mcd-hutong-double-beef", "胡同炭燒雙牛堡", "main", 681, 46.4, 37.8, 39.8, 9.4, 958.8, "verified"),
      food("mcd-hutong-beef", "胡同炭燒牛肉堡", "main", 442.1, 26.6, 20.3, 39.4, 9.4, 772.9, "verified"),
      food("mcd-hutong-chicken", "胡同香烙鷄腿堡", "main", 354.1, 25.2, 10.7, 40.9, 10.1, 862.5, "verified"),
      food("mcd-200019", "麥香鷄", "main", 393.02, 14, 17, 45, 6.6, 796.8, "verified"),
      food("mcd-200297", "雙層麥香鷄", "main", 528.62, 22, 25, 54, 6.6, 1125.8, "verified"),
      food("mcd-200158", "嫩煎鷄腿堡", "main", 391.17, 25, 13, 43, 13, 738.2, "verified"),
      food("mcd-200017", "勁辣鷄腿堡", "main", 536.52, 23, 28, 49, 6.4, 977.1, "verified"),
      food("mcd-200162", "原味麥脆鷄腿（2塊）", "main", 699.81, 43, 46, 28, 0, 1079.1, "verified"),
      food("mcd-200163", "辣味麥脆鷄腿（2塊）", "main", 714.4, 41, 47, 31, 0, 1410.7, "verified"),
      food("mcd-main-nuggets6", "麥克鷄塊（6塊）", "main", 261.43, 16, 16, 14, 0, 555.4, "verified"),
      food("mcd-main-nuggets10", "麥克鷄塊（10塊）", "main", 435.71, 26, 26, 24, 0, 925.7, "verified"),
      food("mcd-200012", "麥香魚", "main", 342.92, 15, 15, 36, 4.3, 602.5, "verified"),
      food("mcd-200341", "雙層麥香魚", "main", 491.8, 24, 25, 44, 4.5, 829.8, "verified"),
      food("mcd-200009", "BLT 安格斯牛肉堡", "main", 543.46, 29, 29, 41, 10, 922.5, "verified"),
      food("mcd-200166", "BLT 嫩煎鷄腿堡", "main", 456.73, 27, 20, 42, 11, 952.5, "verified"),
      food("mcd-200300", "帕瑪森安格斯牛肉堡", "main", 560.19, 27, 34, 37, 7.2, 850.9, "verified"),
      food("mcd-200301", "帕瑪森主廚鷄腿堡", "main", 715.67, 28, 41, 58, 8, 1332.6, "verified"),
      food("mcd-200010", "蕈菇安格斯牛肉堡", "main", 592.74, 31, 35, 40, 7.4, 1055.1, "verified"),
      food("mcd-200299", "蕈菇主廚鷄腿堡", "main", 743.74, 31, 42, 60, 8.2, 1486.2, "verified"),
      food("mcd-200323", "藜麥沙拉", "main", 96.2, 4.1, 2.6, 14, 3.8, 172.9, "verified"),
      food("mcd-200324", "藜麥鱈魚沙拉", "main", 218.3, 12, 9.7, 21, 3.8, 301.4, "verified"),
      food("mcd-200325", "藜麥烤鷄沙拉", "main", 264.24, 22, 13, 16, 4.6, 433.9, "verified"),
      food("mcd-200326", "藜麥辣脆鷄沙拉", "main", 376.95, 20, 21, 27, 3.8, 683.4, "verified"),
      food("mcd-200076", "薯條（小）", "side", 240.94, 3.7, 11, 31, 0, 171.1, "verified"),
      food("mcd-fries-m", "薯條（中）", "side", 376, 5.7, 17, 49, 0, 267, "database"),
      food("mcd-fries-l", "薯條（大）", "side", 510, 7, 24, 66, 0, 360, "database"),
      food("mcd-curly-fries-2026", "捲捲薯條", "side", 307.1, 3.4, 13.5, 43, 0, 720, "verified"),
      food("mcd-200037", "薯餅", "side", 177.42, 1.9, 13, 14, 0, 320.2, "verified"),
      food("mcd-200182", "原味麥脆鷄腿（棒腿）", "side", 275.09, 18, 17, 11, 0, 458.6, "verified"),
      food("mcd-200179", "原味麥脆鷄腿（大腿）", "side", 424.73, 25, 29, 16, 0, 620.5, "verified"),
      food("mcd-200181", "辣味麥脆鷄腿（棒腿）", "side", 267.3, 18, 17, 10, 0, 620.9, "verified"),
      food("mcd-200180", "辣味麥脆鷄腿（大腿）", "side", 447.1, 23, 30, 21, 0, 789.8, "verified"),
      food("mcd-200018", "勁辣香鷄翅（2塊）", "side", 249.53, 12, 17, 12, 0, 384.2, "verified"),
      food("mcd-200169", "勁辣香鷄翅（6塊）", "side", 748.6, 35, 52, 35, 0, 1152.5, "verified"),
      food("mcd-200016", "麥克鷄塊（4塊）", "side", 174.28, 10, 11, 9.7, 0, 370.3, "verified"),
      food("mcd-200015", "麥克鷄塊（6塊）", "side", 261.43, 16, 16, 14, 0, 555.4, "verified"),
      food("mcd-200170", "麥克鷄塊（10塊）", "side", 435.71, 26, 26, 24, 0, 925.7, "verified"),
      food("mcd-200020", "玉米杯", "side", 93.09, 3, 1.2, 18, 6.5, 174, "verified"),
      food("mcd-200025", "四季沙拉", "side", 19.71, 0.7, 0.2, 3.9, 1.4, 25.4, "verified"),
      food("mcd-200075", "水果袋", "side", 30.52, 0.4, 0, 7.2, 3.6, 2.7, "verified"),
      food("mcd-200021", "玉米湯（小）", "side", 93, 1.9, 2.1, 17, 5.3, 637.5, "verified"),
      food("mcd-200339", "金選美式咖啡（冰大杯）", "drink", 25.16, 1.4, 0.5, 3.6, 0, 2.2, "verified"),
      food("mcd-200332", "金選美式咖啡（熱）", "drink", 15.01, 0.9, 0.3, 2.2, 0, 1.3, "verified"),
      food("mcd-200334", "金選美式咖啡（冰）", "drink", 20.16, 1.2, 0.4, 2.9, 0, 1.7, "verified"),
      food("mcd-200333", "金選那堤（熱）", "drink", 123.52, 6.4, 6.5, 9.9, 8.1, 66.2, "verified"),
      food("mcd-200335", "金選那堤（冰）", "drink", 117.48, 6.1, 6.1, 9.5, 7.6, 62.4, "verified"),
      food("mcd-200058", "經典美式咖啡（熱）", "drink", 15.01, 0.9, 0.3, 2.2, 0, 1.3, "verified"),
      food("mcd-200072", "經典美式咖啡（冰）", "drink", 20.16, 1.2, 0.4, 2.9, 0, 1.7, "verified"),
      food("mcd-200059", "經典那堤（熱）", "drink", 123.48, 6.4, 6.5, 9.9, 8.1, 66.2, "verified"),
      food("mcd-200108", "經典那堤（冰）", "drink", 117.45, 6.1, 6.1, 9.5, 7.6, 62.4, "verified"),
      food("mcd-200245", "蜂蜜紅茶（冰）", "drink", 138.39, 0, 0, 34, 31, 9.1, "verified"),
      food("mcd-200275", "蜂蜜奶茶（熱）", "drink", 176.99, 2.6, 4.7, 31, 28, 43.4, "verified"),
      food("mcd-200266", "蜂蜜奶茶（冰）", "drink", 212.46, 2.6, 4.7, 39, 36, 44.4, "verified"),
      food("mcd-200321", "焦糖奶茶（冰）", "drink", 187.99, 2.8, 4.4, 34, 30, 58, "verified"),
      food("mcd-200055", "紅茶（熱）", "drink", 0, 0, 0, 0, 0, 0, "verified"),
      food("mcd-200057", "奶茶（熱）", "drink", 74.83, 2.7, 4.9, 5, 4.6, 37.1, "verified"),
      food("mcd-200110", "奶茶（冰）", "drink", 212.75, 2.5, 4.5, 41, 38, 38.8, "verified"),
      food("mcd-200273", "台灣鮮榨柳丁汁", "drink", 118.72, 2.1, 0, 28, 25, 3.7, "verified"),
      food("mcd-200073", "鮮乳", "drink", 145.42, 7.3, 8.1, 11, 11, 99, "verified"),
      food("mcd-200288", "Evian 天然礦泉水", "drink", 0, 0, 0, 0, 0, 113.9, "verified"),
      food("mcd-200063", "可口可樂（小）", "drink", 157.94, 0, 0, 39, 39, 7.5, "verified"),
      food("mcd-coke-m", "可口可樂（中）", "drink", 197.4, 0, 0, 48.8, 48.8, 9.4, "database"),
      food("mcd-coke-l", "可口可樂（大）", "drink", 276.4, 0, 0, 68.3, 68.3, 13.1, "database"),
      food("mcd-200066", "可口可樂 zero（小）", "drink", 0, 0, 0, 0, 0, 39.1, "verified"),
      food("mcd-zero-m", "可口可樂 zero（中）", "drink", 0, 0, 0, 0, 0, 48.9, "database"),
      food("mcd-zero-l", "可口可樂 zero（大）", "drink", 0, 0, 0, 0, 0, 68.4, "database"),
      food("mcd-200069", "雪碧（小）", "drink", 128.24, 0, 0, 32, 32, 41, "verified"),
      food("mcd-sprite-m", "雪碧（中）", "drink", 160.3, 0, 0, 40, 40, 51.3, "database"),
      food("mcd-sprite-l", "雪碧（大）", "drink", 224.4, 0, 0, 56, 56, 71.8, "database"),
      food("mcd-200104", "檸檬風味紅茶（冰小杯）", "drink", 122.99, 0, 0, 31, 30, 14.9, "verified"),
      food("mcd-lemon-tea-m", "檸檬風味紅茶（冰中杯）", "drink", 153.7, 0, 0, 38.8, 37.5, 18.6, "database"),
      food("mcd-lemon-tea-l", "檸檬風味紅茶（冰大杯）", "drink", 215.2, 0, 0, 54.3, 52.5, 26.1, "database"),
      food("mcd-200098", "無糖紅茶（冰小杯）", "drink", 0, 0, 0, 0, 0, 4.6, "verified"),
      food("mcd-black-tea-m", "無糖紅茶（冰中杯）", "drink", 0, 0, 0, 0, 0, 5.8, "database"),
      food("mcd-black-tea-l", "無糖紅茶（冰大杯）", "drink", 0, 0, 0, 0, 0, 8.1, "database"),
      food("mcd-200101", "無糖綠茶（冰小杯）", "drink", 0, 0, 0, 0, 0, 0, "verified"),
      food("mcd-green-tea-m", "無糖綠茶（冰中杯）", "drink", 0, 0, 0, 0, 0, 0, "database"),
      food("mcd-green-tea-l", "無糖綠茶（冰大杯）", "drink", 0, 0, 0, 0, 0, 0, "database"),
      food("mcd-200080", "蘋果派", "extra", 216.84, 2, 9.2, 32, 9.4, 123.2, "verified"),
      food("mcd-200082", "蛋捲冰淇淋", "extra", 145, 2.5, 4.6, 23, 18, 68.9, "verified"),
      food("mcd-200083", "大蛋捲冰淇淋", "extra", 202, 3.6, 6.5, 32, 25, 100.4, "verified"),
      food("mcd-200081", "OREO 冰炫風", "extra", 311.72, 5.2, 11, 49, 38, 209.9, "verified"),
      food("mcd-200286", "雙倍 OREO 冰炫風", "extra", 381.72, 6.1, 13, 60, 44, 305.1, "verified"),
      food("mcd-200337", "香草奶昔", "extra", 430.15, 3.6, 3, 21, 14, 90.7, "verified"),
      food("mcd-200338", "草莓奶昔", "extra", 427.13, 3.6, 3, 20, 16, 75.1, "verified"),
      food("mcd-200050", "原味可頌", "extra", 255.99, 4.8, 13, 30, 4.6, 273.2, "verified"),
      food("mcd-200051", "巧克力榛果風味可頌", "extra", 264.12, 4.3, 14, 31, 11, 215.8, "verified"),
      food("mcd-200053", "肉桂捲", "extra", 350, 5.5, 19, 41, 14, 328.5, "verified")
    ]
  },
  kfc: {
    name: "肯德基",
    en: "KFC Taiwan",
    items: [
      food("kfc-zinger", "咔啦雞腿堡", "main", 458, 25, 22, 41, 5.2, 1080),
      food("kfc-double-zinger", "雙層咔啦雞腿堡", "main", 690, 43, 38, 45, 6, 1680, "database"),
      food("kfc-sriracha-zinger", "是拉差咔啦雞腿堡", "main", 515, 26, 27, 43, 8, 1240, "database"),
      food("kfc-green-pepper-zinger", "青花椒咔啦雞腿堡", "main", 525, 26, 28, 43, 7, 1330, "database"),
      food("kfc-golden-shrimp", "黃金魚子海陸 Q 蝦堡", "main", 610, 26, 33, 52, 8, 1390, "database"),
      food("kfc-boneless-thigh", "爆脆無骨雞腿霸", "main", 545, 30, 29, 42, 6, 1280, "database"),
      food("kfc-crispy-2pc", "咔啦脆雞（2塊）", "main", 645, 43, 43, 25, 0, 1570, "database"),
      food("kfc-original-2pc", "上校薄皮嫩雞（2塊）", "main", 590, 44, 38, 18, 0, 1390, "database"),
      food("kfc-green-pepper-2pc", "青花椒香麻脆雞（2塊）", "main", 680, 43, 46, 26, 2, 1770, "database"),
      food("kfc-herb-paper-chicken", "義式香草紙包雞", "main", 385, 38, 20, 14, 4, 1040, "database"),
      food("kfc-original", "上校薄脆雞（1塊）", "side", 270, 22, 17, 8, 0, 740),
      food("kfc-crispy-leg", "咔啦脆雞（棒腿）", "side", 255, 18, 16, 11, 0, 660, "database"),
      food("kfc-crispy-thigh", "咔啦脆雞（大腿）", "side", 390, 25, 27, 14, 0, 910, "database"),
      food("kfc-roast", "紐奧良烤雞（1塊）", "side", 220, 29, 10, 5, 2, 720, "database"),
      food("kfc-fries-s", "香酥脆薯（小）", "side", 260, 4, 13, 34, 0.3, 430),
      food("kfc-fries-l", "香酥脆薯（大）", "side", 420, 6, 21, 55, 0.5, 690, "database"),
      food("kfc-egg", "經典原味蛋撻", "side", 183, 3.2, 10, 20, 10, 95),
      food("kfc-egg2", "經典原味蛋撻（2顆）", "side", 366, 6.4, 20, 40, 20, 190),
      food("kfc-coleslaw", "鮮蔬沙拉", "side", 150, 1, 10, 14, 11, 180),
      food("kfc-corn", "香甜玉米", "side", 96, 3, 1.5, 20, 6, 15, "database"),
      food("kfc-mash", "奶油香蒜比司吉", "side", 230, 5, 11, 29, 4, 540, "database"),
      food("kfc-nuggets", "上校雞塊（8塊）", "side", 360, 20, 23, 18, 0, 840, "database"),
      food("kfc-wings", "香酥雞柳條（3條）", "side", 310, 23, 17, 18, 1, 890, "database"),
      food("kfc-soup", "玉米濃湯", "side", 145, 3, 6, 20, 6, 590, "database"),
      food("kfc-coke-s", "百事可樂（小）", "drink", 150, 0, 0, 40, 40, 21, "database"),
      food("kfc-coke-m", "百事可樂（中）", "drink", 210, 0, 0, 56, 56, 30),
      food("kfc-coke-l", "百事可樂（大）", "drink", 310, 0, 0, 83, 83, 45, "database"),
      food("kfc-zero-s", "百事可樂 Zero（小）", "drink", 0, 0, 0, 0, 0, 25, "database"),
      food("kfc-zero", "百事可樂 Zero（中）", "drink", 0, 0, 0, 0, 0, 35),
      food("kfc-zero-l", "百事可樂 Zero（大）", "drink", 0, 0, 0, 0, 0, 52, "database"),
      food("kfc-7up-s", "七喜（小）", "drink", 136, 0, 0, 35, 35, 25, "database"),
      food("kfc-7up", "七喜（中）", "drink", 190, 0, 0, 49, 49, 35, "database"),
      food("kfc-7up-l", "七喜（大）", "drink", 280, 0, 0, 72, 72, 52, "database"),
      food("kfc-tea", "無糖冰紅茶", "drink", 0, 0, 0, 0, 0, 10),
      food("kfc-milk-tea", "冰奶茶", "drink", 190, 2, 4, 37, 34, 55, "database"),
      food("kfc-coffee", "經典美式咖啡", "drink", 5, 0.3, 0, 1, 0, 10, "database"),
      food("kfc-latte", "經典拿鐵", "drink", 120, 6, 6, 10, 9, 90, "database"),
      food("kfc-biscuit", "比司吉", "extra", 180, 4, 8, 23, 2, 530),
      food("kfc-chocolate", "巧克力蛋撻", "extra", 205, 3.5, 11, 23, 13, 110, "database"),
      food("kfc-icecream", "雙色蛋捲冰淇淋", "extra", 190, 4, 7, 29, 22, 85, "database")
    ]
  },
  bk: {
    name: "漢堡王",
    en: "Burger King TW",
    items: [
      food("bk-whopper", "皇家華堡", "main", 657, 28, 40, 49, 11, 980),
      food("bk-spicy-whopper", "辣味皇家華堡", "main", 690, 28, 43, 50, 12, 1120, "database"),
      food("bk-double-whopper", "皇家雙層華堡", "main", 900, 48, 58, 50, 11, 1050, "database"),
      food("bk-triple-whopper", "皇家三層華堡", "main", 1130, 70, 75, 51, 11, 1260, "database"),
      food("bk-angus", "安格斯厚切牛肉堡", "main", 680, 35, 42, 44, 9, 1120, "database"),
      food("bk-angus-peanut", "花生安格斯牛肉堡", "main", 760, 37, 50, 46, 12, 1240, "database"),
      food("bk-angus-cheese", "勁濃安格斯牛肉堡", "main", 790, 39, 52, 45, 10, 1390, "database"),
      food("bk-bacon-double", "重磅培根雙層牛肉堡", "main", 850, 49, 55, 39, 8, 1750, "database"),
      food("bk-whopper-jr", "單層小華堡（原味）", "main", 330, 14, 18, 28, 7, 560, "database"),
      food("bk-whopper-jr-spicy", "單層小華堡（辣味）", "main", 350, 14, 20, 29, 7, 650, "database"),
      food("bk-double-jr", "雙層小華堡（原味）", "main", 470, 25, 30, 29, 7, 720, "database"),
      food("bk-double-jr-spicy", "雙層小華堡（辣味）", "main", 490, 25, 32, 30, 7, 810, "database"),
      food("bk-bbq-bacon", "BBQ 培根牛肉堡", "main", 440, 23, 25, 32, 8, 930, "database"),
      food("bk-double-cheese-bacon", "雙起士培根牛肉堡", "main", 530, 31, 34, 31, 7, 1210, "database"),
      food("bk-peanut-bacon", "花生培根牛肉堡", "main", 550, 25, 35, 36, 10, 980, "database"),
      food("bk-black-angus", "黑醬安格斯牛肉堡", "main", 740, 37, 47, 45, 11, 1380, "database"),
      food("bk-no-bun-double", "雙層牛無麵包堡", "main", 620, 47, 45, 10, 6, 990, "database"),
      food("bk-no-bun-four", "四層牛無麵包堡", "main", 1060, 84, 78, 12, 6, 1480, "database"),
      food("bk-chicken", "原味國王大雞堡", "main", 680, 28, 38, 57, 9, 1480, "database"),
      food("bk-spicy-chicken", "辣味國王大雞堡", "main", 700, 28, 40, 58, 9, 1580, "database"),
      food("bk-crispy-chicken", "經典脆雞堡", "main", 430, 20, 23, 38, 7, 1030, "database"),
      food("bk-peanut-chicken", "花生培根脆雞堡", "main", 560, 24, 34, 42, 10, 1190, "database"),
      food("bk-double-crispy", "美式花生雙層脆雞堡", "main", 790, 40, 48, 49, 12, 1770, "database"),
      food("bk-grilled-bacon", "火烤雞腿培根堡", "main", 560, 32, 29, 41, 8, 1280, "database"),
      food("bk-cheesy-grilled", "勁濃培根烤腿堡", "main", 610, 34, 34, 42, 8, 1490, "database"),
      food("bk-black-chicken", "黑醬烤雞堡", "main", 590, 31, 32, 44, 11, 1320, "database"),
      food("bk-crispy", "華鱈魚堡", "main", 510, 18, 27, 49, 8, 980, "database"),
      food("bk-double-fish", "雙層田園華鱈魚堡", "main", 690, 29, 39, 54, 9, 1390, "database"),
      food("bk-shrimp-beef", "Q 彈海老牛肉堡", "main", 650, 30, 36, 50, 9, 1330, "database"),
      food("bk-shrimp", "Q 彈海老堡", "main", 520, 19, 28, 49, 8, 1050, "database"),
      food("bk-veggie", "洋蔥圈蔬菜堡", "main", 390, 9, 20, 45, 8, 790, "database"),
      food("bk-chicken-no-bun", "雙層脆雞無麵包堡", "main", 610, 39, 42, 12, 5, 1380, "database"),
      food("bk-hotdog", "捲捲德腸堡", "main", 530, 20, 31, 43, 8, 1290, "database"),
      food("bk-hotdog-beef", "捲捲德腸烤牛堡", "main", 690, 32, 43, 45, 8, 1510, "database"),
      food("bk-fries-s", "薯條（小）", "side", 280, 4, 13, 37, 0.3, 230, "database"),
      food("bk-fries-m", "薯條（中）", "side", 370, 5, 17, 49, 0.4, 310),
      food("bk-fries-l", "薯條（大）", "side", 430, 6, 20, 57, 0.5, 360, "database"),
      food("bk-onion", "洋蔥圈（中）", "side", 410, 6, 21, 50, 5, 840),
      food("bk-nuggets4", "雞塊（4塊）", "side", 174, 9, 11, 11, 0, 313, "database"),
      food("bk-nuggets6", "雞塊（6塊）", "side", 260, 13, 16, 16, 0, 470),
      food("bk-chicken-fries", "雞柳條（6條）", "side", 260, 15, 17, 20, 1, 850, "database"),
      food("bk-hash", "薯球", "side", 300, 4, 17, 34, 0, 590, "database"),
      food("bk-salad", "田園沙拉", "side", 55, 3, 2, 8, 4, 90, "database"),
      food("bk-coke-s", "可口可樂（小）", "drink", 150, 0, 0, 38, 38, 14, "database"),
      food("bk-coke-m", "可口可樂（中）", "drink", 210, 0, 0, 53, 53, 20),
      food("bk-coke-l", "可口可樂（大）", "drink", 290, 0, 0, 74, 74, 30, "database"),
      food("bk-zero-s", "可口可樂 Zero（小）", "drink", 0, 0, 0, 0, 0, 29, "database"),
      food("bk-zero", "可口可樂 Zero（中）", "drink", 0, 0, 0, 0, 0, 40),
      food("bk-zero-l", "可口可樂 Zero（大）", "drink", 0, 0, 0, 0, 0, 58, "database"),
      food("bk-sprite-s", "雪碧（小）", "drink", 136, 0, 0, 35, 35, 36, "database"),
      food("bk-sprite", "雪碧（中）", "drink", 190, 0, 0, 49, 49, 50, "database"),
      food("bk-sprite-l", "雪碧（大）", "drink", 262, 0, 0, 68, 68, 69, "database"),
      food("bk-tea", "無糖綠茶", "drink", 0, 0, 0, 0, 0, 5, "database"),
      food("bk-coffee", "美式咖啡", "drink", 5, 0.3, 0, 1, 0, 10),
      food("bk-latte", "拿鐵咖啡", "drink", 130, 7, 7, 10, 9, 95, "database"),
      food("bk-pie", "蘋果派", "extra", 304, 3, 16, 38, 13, 310),
      food("bk-sundae", "巧克力聖代", "extra", 270, 6, 8, 44, 35, 160, "database"),
      food("bk-cone", "蛋捲冰淇淋", "extra", 160, 4, 5, 26, 20, 95, "database"),
      food("bk-cheese", "加起司", "extra", 80, 4, 7, 1, 0, 360, "database"),
      food("bk-bacon", "加培根", "extra", 70, 5, 5, 1, 0, 280, "database")
    ]
  },
  subway: {
    name: "SUBWAY",
    en: "Build your sub",
    items: [
      food("sub-wrap-chicken", "嫩雞沙拉捲餅（固定配料）", "side", 398, 26, 17.8, 34, 3, 820, "reference"),
      food("sub-wrap-taco", "辣牛沙拉捲餅（固定配料）", "side", 394, 18, 19.7, 37, 4, 880, "reference"),
      food("sub-wrap-falafel", "鷹嘴豆泥捲餅（固定配料）", "side", 398, 12, 23.8, 35, 4, 760, "reference"),
      food("sub-wrap-blt", "美式 B.L.T. 捲餅（固定配料）", "side", 534, 15, 31.4, 46, 6, 1080, "reference"),
      food("sub-hash-brown", "薯餅", "side", 115, 1.4, 6.7, 12, 0.4, 230, "reference"),
      food("sub-falafel-side", "鷹嘴豆泥餅（3顆）", "side", 175, 6, 7.6, 19, 4, 420, "reference"),
      food("sub-mini-salad", "迷你沙拉", "side", 13, 1, 0.1, 2.8, 1.8, 15, "reference"),
      food("sub-soup", "蘑菇濃湯", "side", 152, 3.2, 9.8, 12.3, 5.3, 700, "reference"),
      food("sub-chips", "薯片", "side", 230, 3, 15, 23, 0, 170),
      food("sub-cookie-macadamia", "白巧克力夏威夷豆餅乾", "side", 217, 2, 10.8, 28, 18, 130, "reference"),
      food("sub-cookie-choc", "巧克力豆餅乾", "side", 220, 2, 10.4, 30, 18, 130, "reference"),
      food("sub-cookie-double", "濃巧克力餅乾", "side", 200, 2, 8.9, 28, 19, 120, "reference"),
      food("sub-cookie-oat", "葡萄燕麥餅乾", "side", 187, 2, 7.6, 28, 11, 130, "reference"),
      food("sub-coke-s", "可口可樂（小杯）", "drink", 150, 0, 0, 38, 38, 14, "database"),
      food("sub-coke", "可口可樂（大杯）", "drink", 290, 0, 0, 74, 74, 30, "database"),
      food("sub-zero-s", "可口可樂 Zero（小杯）", "drink", 0, 0, 0, 0, 0, 29, "database"),
      food("sub-zero", "可口可樂 Zero（大杯）", "drink", 0, 0, 0, 0, 0, 58, "database"),
      food("sub-sprite-s", "雪碧（小杯）", "drink", 136, 0, 0, 35, 35, 36, "database"),
      food("sub-sprite", "雪碧（大杯）", "drink", 262, 0, 0, 68, 68, 69, "database"),
      food("sub-green-tea", "原萃日式綠茶", "drink", 0, 0, 0, 0, 0, 10, "database"),
      food("sub-schweppes", "舒味思原味", "drink", 132, 0, 0, 33, 33, 25, "database"),
      food("sub-apple-juice", "樹頂 100% 蘋果汁", "drink", 120, 0, 0, 29, 26, 5, "database"),
      food("sub-coffee", "美式咖啡", "drink", 5, 0.3, 0, 1, 0, 10, "database"),
      food("sub-cappuccino", "卡布奇諾", "drink", 110, 6, 5, 10, 8, 80, "database"),
      food("sub-latte", "拿鐵", "drink", 130, 7, 7, 10, 9, 90, "database"),
      food("sub-milo", "美祿", "drink", 170, 4, 4, 30, 25, 100, "database"),
      food("sub-thai-tea", "泰式奶茶", "drink", 210, 3, 5, 39, 35, 75, "database"),
      food("sub-matcha", "抹茶拿鐵", "drink", 190, 6, 6, 29, 25, 85, "database"),
      food("sub-black-tea-iced", "無糖紅茶（冰）", "drink", 0, 0, 0, 0, 0, 5, "database"),
      food("sub-black-tea-hot", "無糖紅茶（熱）", "drink", 0, 0, 0, 0, 0, 5, "database"),
      food("sub-water", "水森活／鹼性離子水", "drink", 0, 0, 0, 0, 0, 10, "database"),
      food("sub-extra-cookie", "再加一片餅乾", "extra", 220, 2, 10.4, 30, 18, 130, "reference"),
      food("sub-extra-chips", "再加一包洋芋片", "extra", 230, 3, 15, 23, 0, 170)
    ]
  },
  mos: {
    name: "摩斯漢堡",
    en: "MOS Burger TW",
    items: [
      food("mos-yakiniku", "燒肉珍珠堡", "main", 409, 13.8, 12.8, 59.7, 8.5, 919),
      food("mos-barley-yakiniku", "超級大麥燒肉珍珠堡", "main", 430, 15, 13, 64, 9, 930, "database"),
      food("mos-korean-beef", "韓式燒肉珍珠堡", "main", 440, 15, 14, 64, 11, 1020, "database"),
      food("mos-korean-pork", "韓式豚肉珍珠堡", "main", 455, 17, 16, 62, 10, 1080, "database"),
      food("mos-ginger", "薑燒珍珠堡", "main", 400, 13, 12, 59, 9, 900, "database"),
      food("mos-barley-ginger", "超級大麥薑燒珍珠堡", "main", 425, 14, 13, 64, 9, 910, "database"),
      food("mos-seafood", "海洋珍珠堡", "main", 356, 10.2, 9.4, 57.3, 5.8, 826),
      food("mos-barley-seafood", "超級大麥海洋珍珠堡", "main", 380, 12, 10, 62, 6, 840, "database"),
      food("mos-kakiage", "元氣牛蒡珍珠堡", "main", 371, 7.8, 10.5, 62, 8, 780, "database"),
      food("mos-burdock-bacon", "牛蒡培根珍珠堡", "main", 420, 14, 16, 57, 8, 970, "database"),
      food("mos-barley-burdock", "超級大麥牛蒡培根珍珠堡", "main", 445, 15, 17, 62, 8, 980, "database"),
      food("mos-mushroom-rice", "杏鮑菇珍珠堡", "main", 350, 8, 9, 61, 7, 760, "database"),
      food("mos-barley-mushroom", "超級大麥杏鮑菇珍珠堡", "main", 375, 9, 10, 66, 7, 770, "database"),
      food("mos-beef-rice", "元氣牛肉珍珠堡", "main", 450, 20, 18, 54, 7, 980, "database"),
      food("mos-barley-beef", "超級大麥元氣牛肉珍珠堡", "main", 475, 21, 19, 59, 7, 990, "database"),
      food("mos-morley-rice", "元氣摩力珍珠堡", "main", 430, 15, 16, 57, 8, 920, "database"),
      food("mos-barley-morley", "超級大麥元氣摩力珍珠堡", "main", 455, 16, 17, 62, 8, 930, "database"),
      food("mos-eel", "蒲燒鰻珍珠堡", "main", 470, 18, 14, 67, 12, 1050, "database"),
      food("mos-tendon", "極上天丼珍珠堡", "main", 520, 16, 21, 68, 10, 1180, "database"),
      food("mos-burger", "摩斯漢堡", "main", 367, 15.4, 16.5, 39.3, 8.2, 819),
      food("mos-cheese", "摩斯吉士漢堡", "main", 418, 18.6, 21, 40, 8.5, 1060, "database"),
      food("mos-spicy", "辣味摩斯漢堡", "main", 380, 15.5, 17, 41, 9, 910, "database"),
      food("mos-chicken", "蜜汁烤雞堡", "main", 376, 20.2, 13.2, 43.6, 8.1, 932),
      food("mos-teriyaki", "蜜汁烤肉堡", "main", 420, 18, 20, 43, 10, 990, "database"),
      food("mos-fish", "摩斯炸蝦堡", "main", 410, 14, 20, 45, 7, 850, "database"),
      food("mos-baseball", "炸和牛棒球堡", "main", 560, 25, 32, 42, 7, 1150, "database"),
      food("mos-green-beef", "摘鮮綠元氣牛肉堡", "main", 280, 20, 15, 16, 6, 750, "database"),
      food("mos-green-morley", "摘鮮綠元氣摩力堡", "main", 270, 16, 14, 18, 7, 720, "database"),
      food("mos-green-shrimp", "摘鮮綠摩斯炸蝦堡", "main", 260, 13, 16, 18, 6, 680, "database"),
      food("mos-green-cheese-chicken", "摘鮮綠烤雞起司堡", "main", 295, 24, 16, 15, 6, 790, "database"),
      food("mos-hotdog", "摩斯熱狗堡", "main", 390, 15, 18, 42, 8, 1090, "database"),
      food("mos-spicy-hotdog", "辣味吉利熱狗堡", "main", 420, 16, 20, 43, 9, 1220, "database"),
      food("mos-natsumi", "摘鮮綠烤雞堡", "main", 230, 20, 11, 14, 6, 720, "database"),
      food("mos-double", "雙層摩斯漢堡", "main", 590, 31, 34, 42, 9, 1370, "database"),
      food("mos-fries", "黃金脆薯", "side", 292, 4.1, 14.2, 37.2, 0.4, 251),
      food("mos-fries-l", "黃金脆薯（大）", "side", 440, 6, 21, 56, 0.6, 380, "database"),
      food("mos-chicken-piece", "摩斯雞塊（5塊）", "side", 251, 14.5, 15.1, 14.2, 0.7, 510),
      food("mos-fried-chicken", "和風炸雞", "side", 330, 21, 22, 13, 1, 720, "database"),
      food("mos-onion", "洋蔥圈", "side", 250, 4, 14, 28, 4, 520, "database"),
      food("mos-croquette", "可樂餅", "side", 180, 3, 9, 22, 3, 330, "database"),
      food("mos-hotdog-side", "MOS 熱狗", "side", 220, 9, 14, 15, 4, 720, "database"),
      food("mos-curry-fries", "灑粉薯條（可可咖哩）", "side", 315, 4, 15, 40, 1, 390, "database"),
      food("mos-curry-chicken", "和風雞腿塊（可可咖哩）", "side", 350, 22, 23, 14, 2, 760, "database"),
      food("mos-salad", "和風元氣蛋沙拉", "side", 104, 5.2, 5.1, 10.4, 5.1, 348),
      food("mos-corn-soup", "玉米濃湯", "side", 154, 3.2, 6.7, 20.5, 5.7, 563),
      food("mos-clam", "北海道濃湯", "side", 180, 5, 8, 22, 6, 650, "database"),
      food("mos-tea", "冰紅茶（無糖）", "drink", 1, 0, 0, 0.2, 0, 6),
      food("mos-black-tea", "摩斯紅茶", "drink", 120, 0, 0, 30, 29, 10, "database"),
      food("mos-milk-tea", "摩斯奶茶", "drink", 190, 3, 5, 34, 31, 55, "database"),
      food("mos-coke-s", "可口可樂（小）", "drink", 130, 0, 0, 33, 33, 13, "database"),
      food("mos-coke", "可口可樂（中）", "drink", 180, 0, 0, 45, 45, 18),
      food("mos-coke-l", "可口可樂（大）", "drink", 250, 0, 0, 63, 63, 25, "database"),
      food("mos-zero-s", "可口可樂 Zero（小）", "drink", 0, 0, 0, 0, 0, 25, "database"),
      food("mos-zero", "可口可樂 Zero（中）", "drink", 0, 0, 0, 0, 0, 35, "database"),
      food("mos-zero-l", "可口可樂 Zero（大）", "drink", 0, 0, 0, 0, 0, 49, "database"),
      food("mos-coffee", "美式咖啡", "drink", 8, 0.5, 0, 1.2, 0, 10, "database"),
      food("mos-latte", "拿鐵咖啡", "drink", 130, 7, 7, 10, 9, 90, "database"),
      food("mos-orange", "100% 柳橙汁", "drink", 125, 2, 0, 29, 26, 5, "database"),
      food("mos-icecream", "北海道牛奶冰淇淋", "extra", 210, 5, 9, 28, 22, 100, "database"),
      food("mos-pie", "紅豆派", "extra", 230, 4, 10, 32, 13, 180, "database"),
      food("mos-cheese-stick", "起司棒", "extra", 260, 10, 17, 18, 1, 610, "database"),
      food("mos-nuggets-extra", "加點摩斯雞塊（5塊）", "extra", 251, 14.5, 15.1, 14.2, 0.7, 510)
    ]
  }
};

const subwayBuilder = {
  sizes: [
    { id: "six", name: "6 吋潛艇堡", multiplier: 1, type: "sandwich" },
    { id: "footlong", name: "12 吋潛艇堡", multiplier: 2, type: "sandwich" },
    { id: "salad", name: "精選沙拉", multiplier: 1, type: "salad" }
  ],
  breads: [
    food("bread-white", "白麵包", "bread", 195, 7, 2.5, 35, 3, 350, "reference"),
    food("bread-wheat", "小麥麵包", "bread", 195, 8, 2.1, 35, 3, 360, "reference"),
    food("bread-honey-oat", "蜂蜜燕麥麵包", "bread", 210, 8, 2.3, 38, 4, 370, "reference"),
    food("bread-parmesan", "巴馬乾酪麵包", "bread", 206, 8, 2.7, 37, 3, 400, "reference"),
    food("bread-flatbread", "火焰烤餅", "bread", 258, 9.3, 4.8, 44, 0.1, 430, "reference")
  ],
  proteins: [
    food("protein-sliced-chicken", "嫩切雞肉", "protein", 50, 10, 0.6, 1, 0, 420, "reference"),
    food("protein-teriyaki", "照燒雞肉", "protein", 112, 17, 1.6, 7, 6, 620, "reference"),
    food("protein-chicken-strips", "鮮嫩雞柳", "protein", 74, 15, 1.4, 0, 0, 330, "reference"),
    food("protein-roast", "香烤雞肉", "protein", 81, 13, 2.3, 2, 2, 350, "reference"),
    food("protein-ham", "火腿", "protein", 67, 8, 1.7, 4, 1, 460, "reference"),
    food("protein-meatball", "義大利牛肉丸", "protein", 133, 10, 6.1, 8, 3, 740, "reference"),
    food("protein-roast-beef", "燒烤牛肉", "protein", 96, 11, 1.4, 1, 1, 480, "reference"),
    food("protein-taco", "墨西哥辣牛", "protein", 70, 7, 3.2, 3, 1, 560, "reference"),
    food("protein-bmt", "義大利經典", "protein", 159, 12, 11, 3, 1, 780, "reference"),
    food("protein-club", "百味俱樂部", "protein", 75, 10, 1.5, 2, 1, 590, "reference"),
    food("protein-melt", "哈燒起司總匯", "protein", 71, 8, 2.9, 3, 1, 610, "reference"),
    food("protein-tuna", "鮪魚", "protein", 257, 12, 23.5, 0, 0, 480, "reference"),
    food("protein-egg-mayo", "蛋沙拉", "protein", 171, 6.5, 15.1, 2.3, 1.3, 360, "reference"),
    food("protein-diced-beef", "厚切嫩牛", "protein", 116, 17, 4.8, 1, 1, 560, "reference"),
    food("protein-falafel", "鷹嘴豆泥餅", "protein", 175, 6, 7.6, 19, 4, 420, "reference"),
    food("protein-veggie", "素食蔬菜", "protein", 0, 0, 0, 0, 0, 0, "reference"),
    food("protein-mala-beef", "辣豆瓣嫩牛", "protein", 157, 18, 7.2, 5, 0.8, 690, "reference"),
    food("protein-pulled-pork", "墨西哥手撕豬", "protein", 118, 9, 7.6, 3.8, 2.3, 570, "reference")
  ],
  saladProteins: [
    food("salad-teriyaki", "照燒雞肉", "protein", 109, 16.3, 1.5, 8, 6, 590, "reference"),
    food("salad-chicken-strips", "鮮嫩雞柳", "protein", 72, 14.3, 0.8, 0.8, 0.3, 320, "reference"),
    food("salad-diced-beef", "厚切嫩牛", "protein", 75, 13.3, 1.8, 1.1, 0.5, 540, "reference"),
    food("salad-taco", "墨西哥辣牛", "protein", 96, 11.3, 4.8, 1.7, 1.1, 540, "reference"),
    food("salad-ham", "火腿", "protein", 57, 8.3, 1.7, 1.8, 0.8, 440, "reference"),
    food("salad-tuna", "鮪魚", "protein", 250, 12.3, 22.8, 0.1, 0.1, 460, "reference"),
    food("salad-egg-mayo", "蛋沙拉", "protein", 171, 6.3, 14.8, 2.3, 1.3, 350, "reference"),
    food("salad-falafel", "鷹嘴豆泥餅", "protein", 163, 6.3, 5.8, 18, 3.8, 410, "reference"),
    food("salad-veggie", "素食蔬菜", "protein", 0, 0, 0, 0, 0, 0, "reference")
  ],
  cheeses: [
    food("cheese-none", "不加起司", "cheese", 0, 0, 0, 0, 0, 0),
    food("cheese-english", "英式切片起司", "cheese", 20, 1, 1.7, 0, 0, 160, "reference"),
    food("cheese-shredded", "切絲巧達起司", "cheese", 55, 3.3, 4.6, 0.2, 0.1, 100, "reference")
  ],
  vegetables: [
    food("veg-lettuce", "生菜", "vegetable", 3, 0.2, 0, 0.5, 0.2, 3),
    food("veg-tomato", "番茄", "vegetable", 5, 0.2, 0, 1, 0.7, 2),
    food("veg-cucumber", "大黃瓜", "vegetable", 2, 0.1, 0, 1, 0, 1, "reference"),
    food("veg-onion", "洋蔥", "vegetable", 3, 0.1, 0, 0.7, 0.3, 1),
    food("veg-pepper", "青椒", "vegetable", 2, 0.1, 0, 0.5, 0.2, 1),
    food("veg-pickle", "醃黃瓜", "vegetable", 1, 0, 0, 0.2, 0, 110, "reference"),
    food("veg-olive", "黑橄欖", "vegetable", 4, 0, 0.3, 0.2, 0, 115, "reference"),
    food("veg-jalapeno", "醃辣椒", "vegetable", 2, 0, 0, 0.2, 0, 70, "reference")
  ],
  sauces: [
    food("sauce-none", "不加醬", "sauce", 0, 0, 0, 0, 0, 0),
    food("sauce-chipotle", "墨西哥西南醬", "sauce", 66, 0, 6.7, 1, 1, 220, "reference"),
    food("sauce-mustard", "黃芥末", "sauce", 9, 1, 0.6, 1, 0, 170, "reference"),
    food("sauce-marinara", "獨家秘方義大利番茄醬", "sauce", 10, 0, 0.2, 2, 1, 160, "reference"),
    food("sauce-sweet-onion", "甜蔥醬", "sauce", 33, 0, 0.1, 8, 7, 120, "reference"),
    food("sauce-honey-mustard", "蜂蜜芥末醬", "sauce", 21, 0, 0.1, 5, 4, 130, "reference"),
    food("sauce-mayo", "美乃滋", "sauce", 100, 0, 11, 0, 0, 80, "reference"),
    food("sauce-oil", "橄欖油", "sauce", 44, 0, 4.9, 0, 0, 0, "reference"),
    food("sauce-vinegar", "紅酒醋", "sauce", 0.3, 0, 0, 0.1, 0, 0, "reference"),
    food("sauce-italian", "義大利油醋醬", "sauce", 14.8, 0, 0, 3.6, 3.3, 180, "reference"),
    food("sauce-thousand", "千島醬", "sauce", 36.7, 0.2, 2.7, 3, 2.4, 170, "reference"),
    food("sauce-ranch", "鄉村醬", "sauce", 74, 0.1, 6.5, 3.7, 2.4, 210, "reference"),
    food("sauce-jalapeno-cheese", "墨西哥辣椒起司醬", "sauce", 37, 0, 3.1, 2, 1.1, 190, "reference")
  ],
  extras: [
    food("subextra-none", "不加購", "subextra", 0, 0, 0, 0, 0, 0),
    food("subextra-bacon", "加培根（1條）", "subextra", 24, 2, 1.8, 0, 0, 250, "reference"),
    food("subextra-avocado", "加酪梨泥（1球）", "subextra", 75, 1, 7, 2, 0, 100, "reference"),
    food("subextra-egg", "加嫩煎蛋", "subextra", 41, 5, 2.1, 1, 0, 100, "reference"),
    food("subextra-egg-mayo", "加蛋沙拉（1球）", "subextra", 86, 3.3, 7.5, 1.2, 0.7, 180, "reference"),
    food("subextra-falafel", "加鷹嘴豆泥餅（1顆）", "subextra", 58, 2, 2.5, 6, 1, 140, "reference"),
    food("subextra-protein", "雙份肉料", "subextra", 0, 0, 0, 0, 0, 0, "reference"),
    food("subextra-cheese", "雙份目前所選起司", "subextra", 0, 0, 0, 0, 0, 0, "reference")
  ],
  saladBase: food("salad-base", "沙拉基底", "base", 44, 3.7, 3.1, 1.7, 2.7, 30, "reference")
};

const categoryLabels = {
  main: { title: "主餐", placeholder: "選擇一份主餐" },
  side: { title: "副餐", placeholder: "選擇一份副餐" },
  drink: { title: "飲料", placeholder: "選擇一杯飲料" },
  extra: { title: "額外加點", placeholder: "想再加點什麼？" }
};

const sourceLabels = {
  verified: "台灣官方",
  reference: "品牌參考",
  database: "資料庫估算"
};

const mcdSauces = [
  food("mcd-sauce-hutong", "胡同鷄塊沾醬", "sauce", 34, 0.4, 0.8, 6.2, 4.3, 242, "verified"),
  food("mcd-sauce-sweet-sour", "糖醋醬", "sauce", 50, 0, 0, 11, 10, 150, "reference"),
  food("mcd-sauce-ketchup", "番茄醬", "sauce", 10, 0, 0, 2, 2, 90, "reference")
];

let activeBrand = "mcd";
let selectors = defaultSelectors();
let subwayState = defaultSubwayState();
let mcdSauceState = defaultMcdSauceState();

const $ = selector => document.querySelector(selector);
const brandTabs = $("#brandTabs");
const selectionList = $("#selectionList");
const detailsBody = $("#detailsBody");

function defaultSelectors() {
  return [
    { category: "main", itemId: "" },
    { category: "side", itemId: "" },
    { category: "drink", itemId: "" },
    { category: "extra", itemId: "" }
  ];
}

function defaultSubwayState() {
  return {
    size: "six",
    bread: "bread-wheat",
    protein: "",
    cheese: "cheese-english",
    vegetables: subwayBuilder.vegetables.map(item => item.id),
    sauces: [],
    subextra: "subextra-none",
    side: "",
    drink: "",
    extra: ""
  };
}

function defaultMcdSauceState() {
  return Object.fromEntries(mcdSauces.map(item => [item.id, 0]));
}

function renderBrands() {
  brandTabs.innerHTML = Object.entries(brands).map(([key, brand]) => `
    <button class="brand-tab ${key === activeBrand ? "active" : ""}" data-brand="${key}" type="button">
      ${brand.name}<small>${brand.en}</small>
    </button>
  `).join("");
}

function renderSelectors() {
  if (activeBrand === "subway") {
    renderSubwayBuilder();
    return;
  }
  const brand = brands[activeBrand];
  const selectorCards = selectors.map((selector, index) => {
    const category = categoryLabels[selector.category];
    const options = getCategoryOptions(activeBrand, selector.category);
    return `
      <div class="selector-card">
        <div class="selector-index">${String(index + 1).padStart(2, "0")}</div>
        <div class="selector-content">
          <label for="selector-${index}">${category.title} · ${options.length} 個選擇</label>
          <select id="selector-${index}" data-index="${index}">
            <option value="">${category.placeholder}</option>
            ${renderOptions(options, selector)}
          </select>
        </div>
      </div>
    `;
  }).join("");
  selectionList.innerHTML = selectorCards + (activeBrand === "mcd" ? renderMcdSauces() : "");
}

function renderMcdSauces() {
  const sauceCards = mcdSauces.map(item => {
    const quantity = mcdSauceState[item.id] || 0;
    return `
      <div class="sauce-quantity-card ${quantity ? "selected" : ""}">
        <div class="sauce-copy">
          <strong>${item.name}</strong>
          <small>每盒 ${format(item.kcal)} kcal · 糖 ${format(item.sugar)}g · 鈉 ${format(item.sodium)}mg</small>
        </div>
        <div class="sauce-qty-control" aria-label="${item.name}份數">
          <button type="button" data-sauce-action="minus" data-sauce-id="${item.id}" aria-label="減少一盒" ${quantity === 0 ? "disabled" : ""}>−</button>
          <output aria-live="polite">${quantity}<small>盒</small></output>
          <button type="button" data-sauce-action="plus" data-sauce-id="${item.id}" aria-label="增加一盒" ${quantity >= 6 ? "disabled" : ""}>＋</button>
        </div>
      </div>
    `;
  }).join("");
  return `
    <section class="mcd-sauce-section">
      <div class="subway-intro">
        <div><span class="subway-step">SAUCE</span><h3>沾醬要幾盒？</h3></div>
        <p>點「＋」即可加醬，同一種可選多盒；不使用的醬料維持 0 盒即可。</p>
      </div>
      <div class="sauce-grid">${sauceCards}</div>
      <p class="sauce-rule">麥克鷄塊官方供應參考：4／6 塊附 1 盒、10 塊附 2 盒、20 塊附 4 盒、30 塊附 6 盒；請依實際拿取盒數選擇。</p>
    </section>
  `;
}

function renderOptions(options, selector) {
  const option = item => `<option value="${item.id}" ${item.id === selector.itemId ? "selected" : ""}>${item.name} · ${format(item.kcal)} kcal</option>`;
  if (selector.category !== "extra") return options.map(option).join("");
  const mains = options.filter(item => item.category === "main");
  const sides = options.filter(item => item.category === "side");
  const treats = options.filter(item => item.category === "extra");
  return `
    ${mains.length ? `<optgroup label="第二份主餐">${mains.map(option).join("")}</optgroup>` : ""}
    ${sides.length ? `<optgroup label="炸物、鹹食與副餐">${sides.map(option).join("")}</optgroup>` : ""}
    ${treats.length ? `<optgroup label="甜點與其他加點">${treats.map(option).join("")}</optgroup>` : ""}
  `;
}

function getCategoryOptions(brandKey, category) {
  const items = brands[brandKey].items;
  if (category !== "extra") return items.filter(item => item.category === category);
  return items.filter(item =>
    item.category === "extra" ||
    item.category === "side" ||
    item.category === "main"
  );
}

function renderSubwayBuilder() {
  const subwayItems = brands.subway.items;
  const selectedSize = subwayBuilder.sizes.find(item => item.id === subwayState.size) || subwayBuilder.sizes[0];
  const sizeMultiplier = selectedSize.multiplier;
  const isSalad = selectedSize.type === "salad";
  const proteinItems = isSalad ? subwayBuilder.saladProteins : subwayBuilder.proteins;
  const saladCalories = {
    "salad-teriyaki": 195,
    "salad-chicken-strips": 158,
    "salad-diced-beef": 161,
    "salad-taco": 182,
    "salad-ham": 143,
    "salad-tuna": 336,
    "salad-egg-mayo": 257,
    "salad-falafel": 249,
    "salad-veggie": 86
  };
  const selectField = (label, key, items, placeholder = "請選擇", scaleWithSize = false, displayKcal = null) => `
    <div class="custom-field">
      <label for="sub-${key}">${label}${scaleWithSize ? `（${selectedSize.name}份量）` : ""}</label>
      <select id="sub-${key}" data-subway-key="${key}">
        ${placeholder ? `<option value="">${placeholder}</option>` : ""}
        ${items.map(item => {
          const displayedKcal = displayKcal ? displayKcal(item) : item.kcal * (scaleWithSize ? sizeMultiplier : 1);
          return `<option value="${item.id}" ${subwayState[key] === item.id ? "selected" : ""}>${item.name}${displayedKcal ? ` · ${format(displayedKcal)} kcal` : ""}</option>`;
        }).join("")}
      </select>
    </div>
  `;
  const sizeOptions = subwayBuilder.sizes.map(item => `
    <button type="button" class="choice-pill ${subwayState.size === item.id ? "active" : ""}" data-subway-size="${item.id}">${item.name}</button>
  `).join("");
  const vegetableOptions = subwayBuilder.vegetables.map(item => `
    <label class="check-chip">
      <input type="checkbox" data-subway-group="vegetables" value="${item.id}" ${subwayState.vegetables.includes(item.id) ? "checked" : ""}>
      <span>${item.name}</span>
    </label>
  `).join("");
  const sauceOptions = subwayBuilder.sauces.filter(item => item.id !== "sauce-none").map(item => `
    <label class="check-chip sauce-chip">
      <input type="checkbox" data-subway-group="sauces" value="${item.id}" ${subwayState.sauces.includes(item.id) ? "checked" : ""}>
      <span>${item.name}<small>${format(item.kcal * sizeMultiplier)} kcal</small></span>
    </label>
  `).join("");

  selectionList.innerHTML = `
    <div class="subway-intro">
      <div><span class="subway-step">SUB 01</span><h3>${isSalad ? "先做你的精選沙拉" : "先做你的潛艇堡"}</h3></div>
      <p>${isSalad ? "沙拉可選主料、起司、蔬菜與醬料；官方標準沙拉含英式切片起司。" : "營養值會依尺寸、麵包、主料、起司、蔬菜與醬料逐項加總。"}</p>
    </div>
    <div class="subway-builder">
      <div class="custom-field full">
        <label>餐點形式</label>
        <div class="choice-pills">${sizeOptions}</div>
      </div>
      ${isSalad ? "" : selectField("麵包", "bread", subwayBuilder.breads, "", true)}
      ${selectField(
        isSalad ? "沙拉主料" : "主料",
        "protein",
        proteinItems,
        "選擇肉類或蔬食主料",
        !isSalad,
        isSalad ? item => saladCalories[item.id] : null
      )}
      ${selectField("起司", "cheese", subwayBuilder.cheeses, "", true)}
      ${selectField("額外加料", "subextra", subwayBuilder.extras, "", true, item => {
        if (item.id === "subextra-protein") return proteinItems.find(protein => protein.id === subwayState.protein)?.kcal * sizeMultiplier || 0;
        if (item.id === "subextra-cheese") return subwayBuilder.cheeses.find(cheese => cheese.id === subwayState.cheese)?.kcal * sizeMultiplier || 0;
        return item.kcal * sizeMultiplier;
      })}
      <div class="custom-field full">
        <div class="field-heading"><label>蔬菜</label><button type="button" class="mini-button" data-select-all="vegetables">全部都要</button></div>
        <div class="chip-grid">${vegetableOptions}</div>
      </div>
      <div class="custom-field full">
        <div class="field-heading"><label>醬料（${selectedSize.name}份量） <small>可複選</small></label><button type="button" class="mini-button" data-clear-group="sauces">不加醬</button></div>
        <div class="chip-grid">${sauceOptions}</div>
      </div>
    </div>
    <div class="subway-intro second">
      <div><span class="subway-step">SUB 02</span><h3>再搭配套餐</h3></div>
      <p>菠菜捲餅為官網固定配方，不能在上方客製；薯餅、鷹嘴豆泥餅、湯品與餅乾可直接選取。</p>
    </div>
    <div class="subway-meal-grid">
      ${selectField("副餐", "side", subwayItems.filter(item => item.category === "side"))}
      ${selectField("飲料", "drink", subwayItems.filter(item => item.category === "drink"))}
      ${selectField("額外加點", "extra", subwayItems.filter(item => item.category === "extra"))}
    </div>
  `;
}

function selectedRows() {
  if (activeBrand === "subway") return selectedSubwayRows();
  const itemMap = new Map(brands[activeBrand].items.map(item => [item.id, item]));
  const rows = selectors
    .filter(row => row.itemId && itemMap.has(row.itemId))
    .map(row => ({ ...itemMap.get(row.itemId), selectionCategory: row.category }));
  if (activeBrand === "mcd") rows.push(...selectedMcdSauceRows());
  return rows;
}

function selectedMcdSauceRows() {
  return mcdSauces.flatMap(item => {
    const quantity = mcdSauceState[item.id] || 0;
    if (!quantity) return [];
    const totals = addNutrition(emptyTotals(), item, quantity);
    return [{
      ...item,
      ...totals,
      quantity,
      selectionCategory: "sauce",
      detail: `沾醬 · ${quantity} 盒（每盒 ${format(item.kcal)} kcal）`
    }];
  });
}

function selectedSubwayRows() {
  const rows = [];
  if (subwayState.protein) {
    const selectedSize = subwayBuilder.sizes.find(item => item.id === subwayState.size) || subwayBuilder.sizes[0];
    const multiplier = selectedSize.multiplier;
    const isSalad = selectedSize.type === "salad";
    const bread = isSalad ? null : findSubwayItem("breads", subwayState.bread);
    const protein = findSubwayItem(isSalad ? "saladProteins" : "proteins", subwayState.protein);
    const cheese = findSubwayItem("cheeses", subwayState.cheese);
    const subextra = findSubwayItem("extras", subwayState.subextra);
    const vegetables = subwayBuilder.vegetables.filter(item => subwayState.vegetables.includes(item.id));
    const sauces = subwayBuilder.sauces.filter(item => subwayState.sauces.includes(item.id));
    const dynamicExtraIds = ["subextra-protein", "subextra-cheese"];
    const standardExtra = dynamicExtraIds.includes(subextra?.id) ? null : subextra;
    const components = [
      isSalad ? subwayBuilder.saladBase : bread,
      protein,
      cheese,
      standardExtra,
      ...vegetables,
      ...sauces
    ].filter(Boolean);
    if (subextra?.id === "subextra-protein") components.push(protein);
    if (subextra?.id === "subextra-cheese" && cheese?.kcal) components.push(cheese);
    const meal = components.reduce((sum, item) => addNutrition(sum, item, multiplier), emptyTotals());
    const customText = [
      selectedSize.name,
      bread?.name,
      protein?.name,
      cheese?.kcal ? cheese.name : null,
      vegetables.length ? `${vegetables.length} 種蔬菜` : "不加蔬菜",
      sauces.length ? sauces.map(item => item.name).join("、") : "不加醬",
      subextra?.id !== "subextra-none" ? subextra?.name : null
    ].filter(Boolean).join(" · ");
    rows.push({
      id: "custom-sub",
      name: `${protein.name}${isSalad ? "精選沙拉" : bread?.id === "bread-flatbread" ? "火焰烤餅" : "潛艇堡"}`,
      category: "main",
      ...meal,
      source: "reference",
      detail: customText
    });
  }
  const itemMap = new Map(brands.subway.items.map(item => [item.id, item]));
  ["side", "drink", "extra"].forEach(key => {
    if (subwayState[key] && itemMap.has(subwayState[key])) rows.push(itemMap.get(subwayState[key]));
  });
  return rows;
}

function findSubwayItem(group, id) {
  return subwayBuilder[group].find(item => item.id === id);
}

function emptyTotals() {
  return { kcal: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 0 };
}

function addNutrition(sum, item, multiplier = 1) {
  ["kcal", "protein", "fat", "carbs", "sugar", "sodium"].forEach(key => {
    sum[key] += item[key] * multiplier;
  });
  return sum;
}

function calculate() {
  const rows = selectedRows();
  const totals = rows.reduce((sum, item) => addNutrition(sum, item), emptyTotals());
  const itemCount = rows.reduce((sum, item) => sum + (item.quantity || 1), 0);

  $("#calories").textContent = format(totals.kcal);
  $("#itemCount").textContent = `${itemCount} 個品項`;
  $("#proteinValue").textContent = `${format(totals.protein)}g`;
  $("#fatValue").textContent = `${format(totals.fat)}g`;
  $("#carbValue").textContent = `${format(totals.carbs)}g`;
  $("#sugarValue").textContent = `${format(totals.sugar)} g`;
  $("#sodiumValue").textContent = `${format(totals.sodium)} mg`;

  const macroCalories = totals.protein * 4 + totals.carbs * 4 + totals.fat * 9;
  const proteinPct = macroCalories ? totals.protein * 4 / macroCalories * 100 : 0;
  const carbPct = macroCalories ? totals.carbs * 4 / macroCalories * 100 : 0;
  const fatPct = macroCalories ? 100 - proteinPct - carbPct : 0;
  const pEnd = proteinPct;
  const cEnd = proteinPct + carbPct;

  $("#macroTotal").textContent = `${format(totals.protein + totals.fat + totals.carbs)}g`;
  $("#proteinPercent").textContent = `${Math.round(proteinPct)}%`;
  $("#carbPercent").textContent = `${Math.round(carbPct)}%`;
  $("#fatPercent").textContent = `${Math.round(fatPct)}%`;
  $("#macroDonut").style.background = macroCalories
    ? `conic-gradient(var(--mint) 0 ${pEnd}%, var(--yellow) ${pEnd}% ${cEnd}%, var(--orange) ${cEnd}% 100%)`
    : "conic-gradient(#324b42 0 100%)";

  setLimit("sugar", totals.sugar, 50);
  setLimit("sodium", totals.sodium, 2000);
  updateMealMessage(totals, itemCount);
  renderDetails(rows);
}

function setLimit(type, value, limit) {
  const percent = value / limit * 100;
  const bar = $(`#${type}Bar`);
  bar.style.width = `${Math.min(percent, 100)}%`;
  bar.style.background = percent > 100 ? "var(--danger)" : percent > 70 ? "var(--orange)" : "var(--lime)";
  $(`#${type}Caption`).textContent = `每日參考上限 ${limit.toLocaleString()}${type === "sodium" ? "mg" : "g"} · 已達 ${Math.round(percent)}%`;
}

function updateMealMessage(totals, count) {
  const note = $("#mealNote");
  note.className = "meal-note";
  let text = "選擇餐點後，這裡會顯示簡短的攝取提醒。";
  if (count) {
    const sodiumPct = totals.sodium / 2000 * 100;
    const sugarPct = totals.sugar / 50 * 100;
    $("#calorieCaption").textContent = `約占 2,000 kcal 每日參考值的 ${Math.round(totals.kcal / 20)}%`;
    if (sodiumPct >= 100 || sugarPct >= 100) {
      note.classList.add("danger");
      text = `這餐的${sodiumPct >= sugarPct ? "鈉" : "糖"}已超過每日參考上限。下一餐建議選擇原型食物與無糖飲品。`;
    } else if (sodiumPct >= 70 || sugarPct >= 70) {
      note.classList.add("warning");
      text = `這餐的${sodiumPct >= sugarPct ? "鈉" : "糖"}已接近每日上限，搭配白開水並留意下一餐的調味。`;
    } else {
      text = "目前糖與鈉都在每日參考上限內；仍請依個人需求與全天飲食整體判斷。";
    }
  } else {
    $("#calorieCaption").textContent = activeBrand === "subway" ? "先選擇潛艇堡主料" : "尚未選擇餐點";
  }
  note.querySelector("p").textContent = text;
}

function renderDetails(rows) {
  if (!rows.length) {
    detailsBody.innerHTML = `<tr class="empty-row"><td colspan="8">選擇上方餐點後，明細會出現在這裡。</td></tr>`;
    return;
  }
  detailsBody.innerHTML = rows.map(item => `
    <tr>
      <td class="food-name">${item.name}<small>${item.detail || `${brands[activeBrand].name} · ${categoryLabels[item.selectionCategory || item.category]?.title || "客製項目"}`}</small></td>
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

function format(value) {
  return Number(value.toFixed(1)).toLocaleString("zh-TW", { maximumFractionDigits: 1 });
}

brandTabs.addEventListener("click", event => {
  const button = event.target.closest("[data-brand]");
  if (!button) return;
  activeBrand = button.dataset.brand;
  selectors = defaultSelectors();
  subwayState = defaultSubwayState();
  mcdSauceState = defaultMcdSauceState();
  renderBrands();
  renderSelectors();
  toggleExtraButton();
  calculate();
});

selectionList.addEventListener("change", event => {
  if (event.target.matches("select[data-index]")) {
    selectors[Number(event.target.dataset.index)].itemId = event.target.value;
  }
  if (event.target.matches("[data-subway-key]")) {
    subwayState[event.target.dataset.subwayKey] = event.target.value;
  }
  if (event.target.matches("input[data-subway-group]")) {
    const group = event.target.dataset.subwayGroup;
    const values = [...selectionList.querySelectorAll(`input[data-subway-group="${group}"]:checked`)].map(input => input.value);
    subwayState[group] = values;
  }
  calculate();
});

selectionList.addEventListener("click", event => {
  const sauceButton = event.target.closest("[data-sauce-action]");
  if (sauceButton) {
    const id = sauceButton.dataset.sauceId;
    const change = sauceButton.dataset.sauceAction === "plus" ? 1 : -1;
    mcdSauceState[id] = Math.max(0, Math.min(6, (mcdSauceState[id] || 0) + change));
    renderSelectors();
    calculate();
    return;
  }
  const size = event.target.closest("[data-subway-size]");
  if (size) {
    const oldType = subwayBuilder.sizes.find(item => item.id === subwayState.size)?.type;
    const newType = subwayBuilder.sizes.find(item => item.id === size.dataset.subwaySize)?.type;
    subwayState.size = size.dataset.subwaySize;
    if (oldType !== newType) {
      subwayState.protein = "";
      if (newType === "salad" && subwayState.cheese === "cheese-none") subwayState.cheese = "cheese-english";
    }
    renderSelectors();
    calculate();
    return;
  }
  if (event.target.closest("[data-select-all='vegetables']")) {
    subwayState.vegetables = subwayBuilder.vegetables.map(item => item.id);
    renderSelectors();
    calculate();
    return;
  }
  if (event.target.closest("[data-clear-group='sauces']")) {
    subwayState.sauces = [];
    renderSelectors();
    calculate();
  }
});

$("#addExtraButton").addEventListener("click", () => {
  selectors.push({ category: "extra", itemId: "" });
  renderSelectors();
  selectionList.lastElementChild?.scrollIntoView({ behavior: "smooth", block: "center" });
});

$("#resetButton").addEventListener("click", () => {
  selectors = defaultSelectors();
  subwayState = defaultSubwayState();
  mcdSauceState = defaultMcdSauceState();
  renderSelectors();
  calculate();
});

function toggleExtraButton() {
  $("#addExtraButton").hidden = activeBrand === "subway";
}

const dialog = $("#sourceDialog");
$("#sourceHelp").addEventListener("click", () => dialog.showModal());
$("#dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

renderBrands();
renderSelectors();
toggleExtraButton();
calculate();
