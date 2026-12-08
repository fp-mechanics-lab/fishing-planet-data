// 1823 items, 1823 with hidden stats

const TACKLE_DATA = [
  {
    "id": 315,
    "name": "TeleFloat 450",
    "cls": "Rod",
    "subType": 23,
    "attrs": {
      "length": 4.5,
      "loadMin": 1.0,
      "loadMax": 1.82,
      "action": "中快",
      "power": null,
      "sections": 5.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 1.82,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 1.82,
      "castWeightMin": 0.004,
      "castWeightMax": 0.03
    }
  },
  {
    "id": 172,
    "name": "椭圆形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "14 x 2厘米",
      "shape": "椭圆",
      "colors": "天然/红/绿",
      "maxFloat": "中等",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.6,
      "sinkerMass": 0.003
    }
  },
  {
    "id": 254,
    "name": "MiniSpin 800",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 1.25,
      "retrieveSpeed": 50.0,
      "lineCapacity": "单丝线0.12/65，编织线0.12/80",
      "bearings": "2+1",
      "weight": 225.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.5,
      "castFriction": 0.9,
      "backlashProb": 0.005,
      "maxLoad": 1.25,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1514,
    "name": "X-Series梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 7厘米",
      "shape": "梨形",
      "colors": "黄/黑",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 210,
    "name": "钩8号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": 8,
      "sizeRaw": "8",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 6,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 6930,
    "name": "单丝线前导线 0.16",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 3.15,
      "diameter": 0.16,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.16,
      "visibility": 1,
      "maxLoad": 3.15,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 246,
    "name": "ValueSpin 190",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 1.9,
      "loadMin": 1.5,
      "loadMax": 3.0,
      "lureWeightMin": 5.0,
      "lureWeightMax": 18.0,
      "action": "快",
      "power": "软",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 1.7,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 3,
      "castWeightMin": 0.005,
      "castWeightMax": 0.018
    }
  },
  {
    "id": 275,
    "name": "碳素线0.2毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 2.7,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 2.7
    }
  },
  {
    "id": 264,
    "name": "EspiraSlim 1000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.4,
      "maxDrag": 2.3,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.12/100，编织线0.12/100",
      "bearings": "12+1",
      "weight": 180.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.4,
      "speed": 0.8,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 2.3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1511,
    "name": "X-Series 4/0号钩",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0",
      "type": "鲶鱼、鲈鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.55,
      "hasBarb": true
    }
  },
  {
    "id": 1680,
    "name": "CrucianHunter 4000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.9,
      "maxDrag": 3.5,
      "retrieveSpeed": 76.0,
      "lineCapacity": "单丝线0.4/100，编织线0.28/135",
      "bearings": "5+1",
      "weight": 380.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.9,
      "speed": 0.76,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 3.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1685,
    "name": "Breamer 4500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 5.9,
      "retrieveSpeed": 93.0,
      "lineCapacity": "单丝线0.4/110，编织线0.28/145",
      "bearings": "7+1",
      "weight": 431.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.93,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 5.9,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 847,
    "name": "Thora 210",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.1,
      "loadMin": 3.0,
      "loadMax": 7.5,
      "lureWeightMin": 20.0,
      "lureWeightMax": 50.0,
      "action": "中快",
      "power": "重",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 5.8,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 7.5,
      "castWeightMin": 0.02,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 14075,
    "name": "钛丝前导线0.13",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 5.8,
      "diameter": 0.13,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.13,
      "visibility": -1,
      "maxLoad": 5.8,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 2900,
    "name": "隐形鱼线",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 75.0,
      "color": ""
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -5,
      "maxLoad": 3.9
    }
  },
  {
    "id": 1515,
    "name": "X-Series细长浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "13 x 1厘米",
      "shape": "细长",
      "colors": "黄/黑",
      "maxFloat": "低",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 1,
      "sinkerMass": 0.001
    }
  },
  {
    "id": 1508,
    "name": "X-Series 单丝线 0.5毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1500.0,
      "testKg": 17.5,
      "diameter": 0.55,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 17.5
    }
  },
  {
    "id": 1066,
    "name": "无倒刺钩1/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "1/0",
      "sizeRaw": "1/0",
      "type": "章鱼",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 12,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 11190,
    "name": "Bottom Sniper 300",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.0,
      "loadMin": 4.5,
      "loadMax": 14.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 7,
      "progressive": 1,
      "maxCastLength": 100,
      "maxLoad": 14,
      "castWeightMin": 0.09,
      "castWeightMax": 0.19
    }
  },
  {
    "id": 907,
    "name": "Hornet Swarm 6000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.0,
      "maxDrag": 11.0,
      "retrieveSpeed": 90.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "9+1",
      "weight": 395.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5,
      "speed": 0.9,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 11,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1027,
    "name": "碳素线0.45毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 11.3
    }
  },
  {
    "id": 3680,
    "name": "铅坠150克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 150.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 14665,
    "name": "碳氟前导线0.45",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -1,
      "maxLoad": 11.3,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 1069,
    "name": "无倒刺钩4/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 11200,
    "name": "Bottom Sniper 330",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.3,
      "loadMin": 5.0,
      "loadMax": 15.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 7.5,
      "progressive": 1,
      "maxCastLength": 105,
      "maxLoad": 15,
      "castWeightMin": 0.1,
      "castWeightMax": 0.21
    }
  },
  {
    "id": 1687,
    "name": "Mega Tank 6000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 14.5,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "11+1",
      "weight": 752.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1,
      "castFriction": 1.2,
      "backlashProb": 0.01,
      "maxLoad": 14.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1181,
    "name": "编织线0.28毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 13.6,
      "diameter": 0.28,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.28,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 13.6
    }
  },
  {
    "id": 3690,
    "name": "铅坠175克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 175.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 14165,
    "name": "钛丝前导线0.22",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 11.8,
      "diameter": 0.22,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.22,
      "visibility": -2,
      "maxLoad": 11.8,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 1071,
    "name": "无倒刺钩6/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "6/0",
      "sizeRaw": "6/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 22,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 14675,
    "name": "碳氟前导线0.5",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 12.7,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -1,
      "maxLoad": 12.7,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14695,
    "name": "碳氟前导线0.54",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 15.2,
      "diameter": 0.54,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.54,
      "visibility": -1,
      "maxLoad": 15.2,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 1719,
    "name": "X-Series夜光梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 6厘米",
      "shape": "梨形",
      "colors": "金/白/绿",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 1330,
    "name": "Rivertex™ Zeus® 270",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.7,
      "loadMin": 8.5,
      "loadMax": 21.0,
      "lureWeightMin": 21.0,
      "lureWeightMax": 60.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 21,
      "castWeightMin": 0.021,
      "castWeightMax": 0.06
    }
  },
  {
    "id": 4370,
    "name": "Ambusher 8500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.0,
      "maxDrag": 21.0,
      "retrieveSpeed": 90.0,
      "lineCapacity": "单丝线0.5/170，编织线0.28/300",
      "bearings": "11+1",
      "weight": 800.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5,
      "speed": 0.9,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 21,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 583,
    "name": "JigWinner 270",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.7,
      "loadMin": 1.5,
      "loadMax": 6.0,
      "lureWeightMin": 4.0,
      "lureWeightMax": 18.0,
      "action": "快",
      "power": "软",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 5.05,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 6,
      "castWeightMin": 0.004,
      "castWeightMax": 0.018
    }
  },
  {
    "id": 3940,
    "name": "钩14号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": 14,
      "sizeRaw": "14",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 3.6,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 1051,
    "name": "Brutus 300",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.0,
      "loadMin": 5.0,
      "loadMax": 16.0,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 13.0
    },
    "hidden": {
      "curveTest": 7,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 16,
      "castWeightMin": 0.01,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1331,
    "name": "ThunderSpin® 4500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.4,
      "maxDrag": 16.0,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.4/110，编织线0.28/145",
      "bearings": "12+1",
      "weight": 335.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.4,
      "speed": 0.8,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 16,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1068,
    "name": "无倒刺钩3/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "3/0",
      "sizeRaw": "3/0",
      "type": "章鱼",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 16,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 1362,
    "name": "碳素线 0.55毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 15.8,
      "diameter": 0.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 15.8
    }
  },
  {
    "id": 4560,
    "name": "Heavy Chaser 300",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.0,
      "loadMin": 10.0,
      "loadMax": 25.5,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 15.5,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 25.5,
      "castWeightMin": 0.17,
      "castWeightMax": 0.25
    }
  },
  {
    "id": 6270,
    "name": "Leviathan 9000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.3,
      "maxDrag": 24.2,
      "retrieveSpeed": 106.0,
      "lineCapacity": "单丝线0.5/180，编织线0.28/320",
      "bearings": "9+3",
      "weight": 680.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.3,
      "speed": 1.06,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 24.2,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 3700,
    "name": "铅坠200克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 200.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 1075,
    "name": "无倒刺钩10/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 32,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 14225,
    "name": "钛丝前导线0.35",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 25.1,
      "diameter": 0.35,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -3,
      "maxLoad": 25.1,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 1513,
    "name": "X-Series 浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10厘米",
      "shape": "球形",
      "colors": "黄/黑",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.3,
      "sinkerMass": 0.017
    }
  },
  {
    "id": 6710,
    "name": "Power Launcher Spod 365",
    "cls": "SpodRod",
    "subType": 130,
    "attrs": {
      "length": 3.65,
      "loadMin": 8.0,
      "loadMax": 20.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 10,
      "progressive": 1,
      "maxCastLength": 150,
      "maxLoad": 20,
      "castWeightMin": 0.085,
      "castWeightMax": 0.19
    }
  },
  {
    "id": 6250,
    "name": "Kraken 9000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 21.15,
      "retrieveSpeed": 114.0,
      "lineCapacity": "单丝线0.5/180，编织线0.28/320",
      "bearings": "10+1",
      "weight": 640.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 1.14,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 21.15,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1509,
    "name": "X-Series 碳素线 0.6毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1500.0,
      "testKg": 20.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.65,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 20
    }
  },
  {
    "id": 6680,
    "name": "Deep Horizon 420",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 4.2,
      "loadMin": 7.0,
      "loadMax": 26.5,
      "castWeightMin": 110.0,
      "castWeightMax": 230.0,
      "action": "快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 17.65,
      "progressive": 1,
      "maxCastLength": 170,
      "maxLoad": 26.5,
      "castWeightMin": 0.11,
      "castWeightMax": 0.23
    }
  },
  {
    "id": 7090,
    "name": "迷彩鲤钓铅坠185克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 185.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 6820,
    "name": "鲤鱼钩10/0号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 32,
      "hookingMult": 1.3,
      "autoStrike": 0,
      "hitchChance": 0.95,
      "hasBarb": true
    }
  },
  {
    "id": 7330,
    "name": "编织线0.29毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 25.9,
      "diameter": 0.29,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.29,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 25.9
    }
  },
  {
    "id": 6280,
    "name": "Leviathan 10000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.3,
      "maxDrag": 26.2,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.55/180，编织线0.32/310",
      "bearings": "9+3",
      "weight": 705.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.3,
      "speed": 1.1,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 26.2,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1368,
    "name": "碳素线 0.6毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 18.1,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 18.1
    }
  },
  {
    "id": 215,
    "name": "钩2号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": 2,
      "sizeRaw": "2",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 9,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 209,
    "name": "钩10号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": 10,
      "sizeRaw": "10",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 5,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 212,
    "name": "钩6号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": 6,
      "sizeRaw": "6",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 7,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 214,
    "name": "钩4号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": 4,
      "sizeRaw": "4",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 8,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 216,
    "name": "钩1号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": 1,
      "sizeRaw": "1",
      "type": "章鱼",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 10,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 3920,
    "name": "12号钩",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": 12,
      "sizeRaw": "12",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 4.4,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 3930,
    "name": "16号钩",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": 16,
      "sizeRaw": "16",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 3.2,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 5000,
    "name": "铅坠15克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 15.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 248,
    "name": "铅坠25克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 25.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 249,
    "name": "铅坠50克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 50.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 250,
    "name": "铅坠75克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 75.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 3660,
    "name": "铅坠100克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 100.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 3670,
    "name": "铅坠125克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 125.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 3710,
    "name": "铅坠225克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 225.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 1415,
    "name": "荧光梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 6厘米",
      "shape": "梨形",
      "colors": "绿/橙/黑",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 7200,
    "name": "编织线0.21毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 15.4,
      "diameter": 0.21,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.21,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 15.4
    }
  },
  {
    "id": 840,
    "name": "Troy 600",
    "cls": "Rod",
    "subType": 23,
    "attrs": {
      "length": 6.0,
      "loadMin": 1.0,
      "loadMax": 5.0,
      "action": "中快",
      "power": null,
      "sections": 6.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 3.5,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 5,
      "castWeightMin": 0.004,
      "castWeightMax": 0.03
    }
  },
  {
    "id": 825,
    "name": "EspiraMLR 3000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 5.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "8+1",
      "weight": 330.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 1.1,
      "backlashProb": 0.0075,
      "maxLoad": 5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 192,
    "name": "圆胖浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "15 x 4厘米",
      "shape": "圆胖",
      "colors": "天然/红/绿",
      "maxFloat": "高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.4,
      "sinkerMass": 0.007
    }
  },
  {
    "id": 1161,
    "name": "碳素线0.3毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 5.5,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 5.5
    }
  },
  {
    "id": 1176,
    "name": "编织线0.18毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 3.6,
      "diameter": 0.18,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.18,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 3.6
    }
  },
  {
    "id": 845,
    "name": "Fenix 450",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 4.5,
      "loadMin": 2.5,
      "loadMax": 10.0,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 15.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 10,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1146,
    "name": "单丝线0.3毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 5.4,
      "diameter": 0.3,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 5.4
    }
  },
  {
    "id": 867,
    "name": "钩5/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "5/0",
      "sizeRaw": "5/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 20,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 3140,
    "name": "奖杯蓝色荧光浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10厘米",
      "shape": "球形",
      "colors": "自然/蓝",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.3,
      "sinkerMass": 0.017
    }
  },
  {
    "id": 6360,
    "name": "Griffon Spod 10000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.2,
      "maxDrag": 21.5,
      "retrieveSpeed": 155.0,
      "lineCapacity": "单丝线0.55/180，编织线0.32/310",
      "bearings": "6",
      "weight": 710.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.2,
      "speed": 1.55,
      "castFriction": 1.15,
      "backlashProb": 0.005,
      "maxLoad": 21.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1669,
    "name": "Big Alli 450",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 4.5,
      "loadMin": 3.0,
      "loadMax": 9.0,
      "action": "快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 13.0
    },
    "hidden": {
      "curveTest": 6.75,
      "progressive": 1,
      "maxCastLength": 130,
      "maxLoad": 9,
      "castWeightMin": 0.085,
      "castWeightMax": 0.17
    }
  },
  {
    "id": 1683,
    "name": "Big River 6500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.0,
      "maxDrag": 8.6,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线0.5/130，编织线0.28/215",
      "bearings": "7+1",
      "weight": 555.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6,
      "speed": 1.25,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 8.61,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 14635,
    "name": "碳氟前导线0.4",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 9.1,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -1,
      "maxLoad": 9.1,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 3120,
    "name": "褒奖的编织线 0.28毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1500.0,
      "testKg": 13.6,
      "diameter": 0.28,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.28,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 13.6
    }
  },
  {
    "id": 3100,
    "name": "褒奖的单丝线0.5毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1500.0,
      "testKg": 14.5,
      "diameter": 0.5,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 14.5
    }
  },
  {
    "id": 602,
    "name": "Jester 210",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.1,
      "loadMin": 2.5,
      "loadMax": 5.2,
      "lureWeightMin": 10.0,
      "lureWeightMax": 30.0,
      "action": "中快",
      "power": "中等",
      "sections": 1.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 2.4,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 5.2,
      "castWeightMin": 0.01,
      "castWeightMax": 0.03
    }
  },
  {
    "id": 1173,
    "name": "编织线0.15毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 2.7,
      "diameter": 0.15,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.15,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 2.7
    }
  },
  {
    "id": 357,
    "name": "Attorney 3000 P",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.4,
      "maxDrag": 5.0,
      "retrieveSpeed": 70.0,
      "bearings": "5+1",
      "weight": 255.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.4,
      "speed": 0.7,
      "castFriction": 0.9,
      "backlashProb": 0.02,
      "maxLoad": 5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 217,
    "name": "钩1/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "1/0",
      "sizeRaw": "1/0",
      "type": "章鱼",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 12,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 3110,
    "name": "褒奖的碳素线 0.6毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1500.0,
      "testKg": 18.1,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 18.1
    }
  },
  {
    "id": 1512,
    "name": "X-Series 无倒刺钩 4/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0",
      "type": "鲶鱼、鲈鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.55,
      "hasBarb": false
    }
  },
  {
    "id": 3130,
    "name": "褒奖的梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 7厘米",
      "shape": "梨形",
      "colors": "绿/黑",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 1165,
    "name": "碳素线0.4毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 9.1,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 9.1
    }
  },
  {
    "id": 6810,
    "name": "鲤鱼钩8/0号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 28,
      "hookingMult": 1.3,
      "autoStrike": 0,
      "hitchChance": 0.95,
      "hasBarb": true
    }
  },
  {
    "id": 30284,
    "name": "RiverSpear 250",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.5,
      "loadMin": 10.0,
      "loadMax": 23.0,
      "lureWeightMin": 3.0,
      "lureWeightMax": 14.0,
      "action": "中快",
      "power": "软",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 23,
      "castWeightMin": 0.003,
      "castWeightMax": 0.014
    }
  },
  {
    "id": 16370,
    "name": "TropiCana™ 220",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.2,
      "loadMin": 17.0,
      "loadMax": 42.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 100.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 42,
      "castWeightMin": 0.024,
      "castWeightMax": 0.1
    }
  },
  {
    "id": 16340,
    "name": "Bailarina 8000",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.7,
      "maxDrag": 40.0,
      "retrieveSpeed": 110.0,
      "bearings": "9+1",
      "weight": 570.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.7,
      "speed": 1.1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 40,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 12465,
    "name": "子弹形铅坠56克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 56.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 28360,
    "name": "EquatorMatch™ 260",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 2.6,
      "loadMin": 13.0,
      "loadMax": 38.0,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 38,
      "castWeightMin": 0.01,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 29070,
    "name": "Fileur™ 10000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 38.0,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.85/123，编织线0.35/300",
      "bearings": "10+1",
      "weight": 570.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 1.1,
      "castFriction": 1.1,
      "backlashProb": 0.01,
      "maxLoad": 38,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 16180,
    "name": "浮子Waggler超硬",
    "cls": "Waggler",
    "subType": 151,
    "attrs": {
      "size": "40 x 2.5厘米",
      "shape": "摇摆器浮子",
      "colors": "红/黑/黄",
      "maxFloat": "超高",
      "material": "轻木"
    },
    "hidden": {
      "delaySinking": 1.75,
      "windage": 0
    }
  },
  {
    "id": 28920,
    "name": "曲柄钩13/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "13/0",
      "sizeRaw": "13/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 38,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 27490,
    "name": "X-Series 单丝线0.85毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1500.0,
      "testKg": 38.0,
      "diameter": 0.85,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 28280,
    "name": "NileChasseur™ 200",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 1.9,
      "loadMin": 22.0,
      "loadMax": 46.0,
      "lureWeightMin": 28.0,
      "lureWeightMax": 80.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 22,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 46,
      "castWeightMin": 0.028,
      "castWeightMax": 0.074
    }
  },
  {
    "id": 28310,
    "name": "GiantSpin™ 10000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 45.0,
      "retrieveSpeed": 115.0,
      "lineCapacity": "单丝线0.55/180，编织线0.32/310",
      "bearings": "12+1",
      "weight": 610.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 1.15,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 45,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 28930,
    "name": "曲柄钩14/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "14/0",
      "sizeRaw": "14/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 40,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 28610,
    "name": "钛丝前导线0.49",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 43.5,
      "diameter": 0.49,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.49,
      "visibility": -3,
      "maxLoad": 43.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31093,
    "name": "Torii Dai-Kichi 190",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.9,
      "loadMin": 14.0,
      "loadMax": 45.5,
      "lureWeightMin": 10.0,
      "lureWeightMax": 90.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 45.5,
      "castWeightMin": 0.01,
      "castWeightMax": 0.09
    }
  },
  {
    "id": 31050,
    "name": "TsuruOcean LP 11000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 44.0,
      "retrieveSpeed": 125.0,
      "bearings": "8+1",
      "weight": 558.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.25,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 44,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 28890,
    "name": "曲柄钩10/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 32,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 31040,
    "name": "Kōdo Kyatchā 220",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 2.2,
      "loadMin": 25.0,
      "loadMax": 67.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 112.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 25,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 67,
      "castWeightMin": 0.014,
      "castWeightMax": 0.112
    }
  },
  {
    "id": 31043,
    "name": "Tsunami Koiru 15000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 66.0,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线0.95/345、编织线0.41/800",
      "bearings": "12+1",
      "weight": 757.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.25,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 66,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 30687,
    "name": "OceanPower 单丝线 0.95毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 55.0,
      "diameter": 0.95,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 55
    }
  },
  {
    "id": 27200,
    "name": "编织线0.36毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 40.0,
      "diameter": 0.36,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.36,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 40
    }
  },
  {
    "id": 235,
    "name": "无倒刺钩8号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": 8,
      "sizeRaw": "8",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 6,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 30822,
    "name": "咸水弯钩 10/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 32,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 30795,
    "name": "鲷鱼铅坠 350克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 350.0,
      "material": "涂层铅",
      "shape": "柠檬"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31039,
    "name": "AquaStrike FJ 180",
    "cls": "Rod",
    "subType": 176,
    "attrs": {
      "length": 1.8,
      "loadMin": 32.0,
      "loadMax": 69.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 32,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 69,
      "castWeightMin": 0.1,
      "castWeightMax": 0.5
    }
  },
  {
    "id": 31046,
    "name": "TitanGolda LWR 16000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 57.0,
      "retrieveSpeed": 115.0,
      "bearings": "8+1",
      "weight": 612.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 57,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 30753,
    "name": "HinomaruClear 碳氟前导线1.0",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 55.0,
      "diameter": 1.0,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 55,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30952,
    "name": "褒奖的 HinomaruClear 碳氟前导线0.9",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 45.0,
      "diameter": 0.9,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.9,
      "visibility": -2,
      "maxLoad": 45,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31853,
    "name": "Kaku Tsuribari 钩 5/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "5/0",
      "sizeRaw": "5/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 20,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 30981,
    "name": "褒奖的 Fabulous Point 钩 12/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 36,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30941,
    "name": "褒奖的 OceanPower 单丝线 1.0毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 3000.0,
      "testKg": 60.0,
      "diameter": 1.0,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 60
    }
  },
  {
    "id": 30815,
    "name": "Fabulous Point 钩 14/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "14/0",
      "sizeRaw": "14/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 40,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 31022,
    "name": "Tri-Flex Graphite 180",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.8,
      "loadMin": 21.5,
      "loadMax": 58.0,
      "lureWeightMin": 48.0,
      "lureWeightMax": 166.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 21.5,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 58,
      "castWeightMin": 0.048,
      "castWeightMax": 0.166
    }
  },
  {
    "id": 30949,
    "name": "褒奖的 ZenLine 编织线0.43毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 3000.0,
      "testKg": 53.0,
      "diameter": 0.43,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.43,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 53
    }
  },
  {
    "id": 30973,
    "name": "褒奖的鲷鱼铅坠 250克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 250.0,
      "material": "涂层黄铜",
      "shape": "柠檬"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 28950,
    "name": "子弹形铅坠70克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 70.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30695,
    "name": "OceanPower 单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 65.0,
      "diameter": 1.05,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 65
    }
  },
  {
    "id": 31015,
    "name": "Kōdo Kyatchā 210",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 2.1,
      "loadMin": 25.0,
      "loadMax": 69.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 112.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 25,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 69,
      "castWeightMin": 0.014,
      "castWeightMax": 0.112
    }
  },
  {
    "id": 31045,
    "name": "Tsunami Koiru 16000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 6.6,
      "maxDrag": 68.0,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线1.0/330、编织线0.42/800",
      "bearings": "12+1",
      "weight": 760.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.25,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 68,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31031,
    "name": "ReefRider 165 Max",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.65,
      "loadMin": 27.5,
      "loadMax": 72.5,
      "lureWeightMin": 36.0,
      "lureWeightMax": 200.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 27.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 72.5,
      "castWeightMin": 0.036,
      "castWeightMax": 0.2
    }
  },
  {
    "id": 31068,
    "name": "MaguroMaster Silver 18000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 66.0,
      "retrieveSpeed": 120.0,
      "bearings": "8+1",
      "weight": 619.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 1.2,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 66,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 30699,
    "name": "OceanPower 单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 70.0,
      "diameter": 1.1,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 70
    }
  },
  {
    "id": 31683,
    "name": "HinomaruClear 碳氟前导线 1.45",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 103.0,
      "diameter": 1.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.45,
      "visibility": -2,
      "maxLoad": 103,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31512,
    "name": "拖钓裙钩 8/0号",
    "cls": "Hook",
    "subType": 173,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0号",
      "type": "拖钓裙钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 28,
      "hookingMult": 1.15,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31611,
    "name": "Kaigen 碳氟线 1.05毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 2500.0,
      "testKg": 85.0,
      "diameter": 1.05,
      "color": "透明粉红"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 85
    }
  },
  {
    "id": 30712,
    "name": "OceanPower 单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 85.0,
      "diameter": 1.25,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 85
    }
  },
  {
    "id": 30776,
    "name": "HinomaruClear 碳氟前导线1.3",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 85.0,
      "diameter": 1.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.3,
      "visibility": -2,
      "maxLoad": 85,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30778,
    "name": "HinomaruClear 碳氟前导线1.3",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 85.0,
      "diameter": 1.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.3,
      "visibility": -2,
      "maxLoad": 85,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31709,
    "name": "TitanGuard 钛丝前导线 0.50",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 71.0,
      "diameter": 0.5,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -3,
      "maxLoad": 71,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31711,
    "name": "TitanGuard 钛丝前导线 0.50",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 71.0,
      "diameter": 0.5,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -3,
      "maxLoad": 71,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31717,
    "name": "TitanGuard 钛丝前导线 0.52",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 85.0,
      "diameter": 0.52,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.52,
      "visibility": -3,
      "maxLoad": 85,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31719,
    "name": "TitanGuard 钛丝前导线 0.52",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 85.0,
      "diameter": 0.52,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.52,
      "visibility": -3,
      "maxLoad": 85,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31510,
    "name": "拖钓裙钩 6/0号",
    "cls": "Hook",
    "subType": 173,
    "attrs": {
      "size": "6/0",
      "sizeRaw": "6/0号",
      "type": "拖钓裙钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 22,
      "hookingMult": 1.15,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31511,
    "name": "拖钓裙钩 7/0号",
    "cls": "Hook",
    "subType": 173,
    "attrs": {
      "size": "7/0",
      "sizeRaw": "7/0号",
      "type": "拖钓裙钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 25,
      "hookingMult": 1.15,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31514,
    "name": "拖钓裙钩 10/0号",
    "cls": "Hook",
    "subType": 173,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0号",
      "type": "拖钓裙钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 32,
      "hookingMult": 1.15,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31516,
    "name": "拖钓裙钩 12/0号",
    "cls": "Hook",
    "subType": 173,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0号",
      "type": "拖钓裙钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 36,
      "hookingMult": 1.15,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 30864,
    "name": "活饵拖钓鱼钩 5/0号",
    "cls": "Hook",
    "subType": 185,
    "attrs": {
      "size": "5/0",
      "sizeRaw": "5/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 20,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30866,
    "name": "活饵拖钓鱼钩 8/0号",
    "cls": "Hook",
    "subType": 185,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 28,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30867,
    "name": "活饵拖钓鱼钩 10/0号",
    "cls": "Hook",
    "subType": 185,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 32,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 31580,
    "name": "活饵拖钓鱼钩 12/0号",
    "cls": "Hook",
    "subType": 185,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 36,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 31581,
    "name": "活饵拖钓鱼钩 14/0号",
    "cls": "Hook",
    "subType": 185,
    "attrs": {
      "size": "14/0",
      "sizeRaw": "14/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 40,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30809,
    "name": "Head Starter 铅坠 100克",
    "cls": "Sinker",
    "subType": 186,
    "attrs": {
      "weight": 100.0,
      "material": "金属/塑料",
      "shape": "鱼头"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30810,
    "name": "Head Starter 铅坠 135克",
    "cls": "Sinker",
    "subType": 186,
    "attrs": {
      "weight": 135.0,
      "material": "金属/塑料",
      "shape": "鱼头"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31119,
    "name": "Head Starter 铅坠 170克",
    "cls": "Sinker",
    "subType": 186,
    "attrs": {
      "weight": 170.0,
      "material": "金属/塑料",
      "shape": "鱼头"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31806,
    "name": "Head Starter 铅坠 240克",
    "cls": "Sinker",
    "subType": 186,
    "attrs": {
      "weight": 240.0,
      "material": "金属/塑料",
      "shape": "鱼头"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31807,
    "name": "Head Starter 铅坠 300克",
    "cls": "Sinker",
    "subType": 186,
    "attrs": {
      "weight": 300.0,
      "material": "金属/塑料",
      "shape": "鱼头"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31808,
    "name": "Head Starter 铅坠 350克",
    "cls": "Sinker",
    "subType": 186,
    "attrs": {
      "weight": 350.0,
      "material": "金属/塑料",
      "shape": "鱼头"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31420,
    "name": "X-Series 金字塔形铅坠 850克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 850.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31638,
    "name": "OceanPower 单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 108.0,
      "diameter": 1.4,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 108
    }
  },
  {
    "id": 31666,
    "name": "CrystalPower 单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 117.0,
      "diameter": 1.25,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 117
    }
  },
  {
    "id": 6960,
    "name": "单丝线前导线 0.22",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 5.0,
      "diameter": 0.22,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.22,
      "visibility": 0,
      "maxLoad": 5,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 1148,
    "name": "单丝线0.35毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 7.2,
      "diameter": 0.35,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 7.2
    }
  },
  {
    "id": 13525,
    "name": "深色金鱼藻纤维线",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 2.7,
      "diameter": 0.15,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 0.15,
      "toughness": 0,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 2.7
    }
  },
  {
    "id": 6800,
    "name": "鲤鱼钩6/0号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": "6/0",
      "sizeRaw": "6/0",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 22,
      "hookingMult": 1.3,
      "autoStrike": 0,
      "hitchChance": 0.95,
      "hasBarb": true
    }
  },
  {
    "id": 6790,
    "name": "鲤鱼钩4/0号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 1.3,
      "autoStrike": 0,
      "hitchChance": 0.95,
      "hasBarb": true
    }
  },
  {
    "id": 6780,
    "name": "鲤鱼钩3/0号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": "3/0",
      "sizeRaw": "3/0",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 16,
      "hookingMult": 1.3,
      "autoStrike": 0,
      "hitchChance": 0.95,
      "hasBarb": true
    }
  },
  {
    "id": 6770,
    "name": "鲤鱼钩2/0号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": "2/0",
      "sizeRaw": "2/0",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 14,
      "hookingMult": 1.3,
      "autoStrike": 0,
      "hitchChance": 0.95,
      "hasBarb": true
    }
  },
  {
    "id": 7760,
    "name": "小PVA 水溶袋",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶袋",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.03,
      "dissolveTime": 60
    }
  },
  {
    "id": 7050,
    "name": "迷彩鲤钓铅坠85克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 85.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 7780,
    "name": "大PVA 水溶袋",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶袋",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.06,
      "dissolveTime": 60
    }
  },
  {
    "id": 7770,
    "name": "平均PVA 水溶袋",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶袋",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.045,
      "dissolveTime": 60
    }
  },
  {
    "id": 7490,
    "name": "单丝线0.7毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 27.0,
      "diameter": 0.7,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.7,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 27
    }
  },
  {
    "id": 10710,
    "name": "褒奖的超大远程打窝器",
    "cls": "SpodFeeder",
    "subType": 136,
    "attrs": {
      "weight": 70.0,
      "material": null,
      "feederType": "远程打窝器",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.16,
      "dissolveTime": 0
    }
  },
  {
    "id": 1159,
    "name": "碳素线0.28毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 4.5,
      "diameter": 0.28,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.28,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 4.5
    }
  },
  {
    "id": 594,
    "name": "ValueCast 160",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.6,
      "loadMin": 2.0,
      "loadMax": 4.0,
      "lureWeightMin": 7.0,
      "lureWeightMax": 25.0,
      "action": "中快",
      "power": "中软",
      "sections": 1.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 1.8,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 4,
      "castWeightMin": 0.007,
      "castWeightMax": 0.025
    }
  },
  {
    "id": 355,
    "name": "Attorney 3000 S",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 7.3,
      "maxDrag": 4.0,
      "retrieveSpeed": 80.0,
      "bearings": "6+1",
      "weight": 255.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 7.3,
      "speed": 0.8,
      "castFriction": 0.9,
      "backlashProb": 0.02,
      "maxLoad": 4,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 601,
    "name": "Jester 190",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.9,
      "loadMin": 2.0,
      "loadMax": 5.2,
      "lureWeightMin": 7.0,
      "lureWeightMax": 25.0,
      "action": "中快",
      "power": "中软",
      "sections": 1.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 2.3,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 5.2,
      "castWeightMin": 0.007,
      "castWeightMax": 0.025
    }
  },
  {
    "id": 1274,
    "name": "BassCaster 220",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.2,
      "loadMin": 3.5,
      "loadMax": 10.5,
      "lureWeightMin": 10.0,
      "lureWeightMax": 40.0,
      "action": "快",
      "power": "重",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 5.5,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 10.5,
      "castWeightMin": 0.01,
      "castWeightMax": 0.04
    }
  },
  {
    "id": 388,
    "name": "Counsellor 3500 S",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 7.2,
      "maxDrag": 10.0,
      "retrieveSpeed": 85.0,
      "bearings": "11+1",
      "weight": 255.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.2,
      "speed": 0.85,
      "castFriction": 0.95,
      "backlashProb": 0.01,
      "maxLoad": 10,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1167,
    "name": "碳素线0.45毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 11.3
    }
  },
  {
    "id": 31361,
    "name": "Kōdo Kage 155",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.55,
      "loadMin": 55.0,
      "loadMax": 115.0,
      "lureWeightMin": 80.0,
      "lureWeightMax": 500.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 5.0
    },
    "hidden": {
      "curveTest": 50.5,
      "progressive": 1,
      "maxCastLength": 35,
      "maxLoad": 115,
      "castWeightMin": 0.08,
      "castWeightMax": 0.5
    }
  },
  {
    "id": 31381,
    "name": "Jōnin 22000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 113.0,
      "retrieveSpeed": 115.0,
      "bearings": "12+1",
      "weight": 711.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 113,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 848,
    "name": "Thora 240",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.4,
      "loadMin": 3.0,
      "loadMax": 8.5,
      "lureWeightMin": 20.0,
      "lureWeightMax": 50.0,
      "action": "中快",
      "power": "重",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 6,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 8.5,
      "castWeightMin": 0.02,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1510,
    "name": "X-Series 编织线 0.28毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1500.0,
      "testKg": 18.7,
      "diameter": 0.3,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 18.7
    }
  },
  {
    "id": 28880,
    "name": "曲柄钩9/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "9/0",
      "sizeRaw": "9/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 30,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 1074,
    "name": "无倒刺钩9/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "9/0",
      "sizeRaw": "9/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 30,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 28370,
    "name": "EquatorMatch™ 280",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 2.8,
      "loadMin": 14.0,
      "loadMax": 40.0,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 85,
      "maxLoad": 40,
      "castWeightMin": 0.01,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1073,
    "name": "无倒刺钩8/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 28,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 29030,
    "name": "Mokonzi™ 360",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.6,
      "loadMin": 19.0,
      "loadMax": 39.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 19,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 39,
      "castWeightMin": 0.18,
      "castWeightMax": 0.29
    }
  },
  {
    "id": 27400,
    "name": "钛丝前导线0.47",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 39.5,
      "diameter": 0.47,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.47,
      "visibility": -3,
      "maxLoad": 39.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 1072,
    "name": "无倒刺钩7/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "7/0",
      "sizeRaw": "7/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 25,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 16380,
    "name": "TropiCana™ 240",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.4,
      "loadMin": 15.0,
      "loadMax": 38.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 80.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 85,
      "maxLoad": 38,
      "castWeightMin": 0.024,
      "castWeightMax": 0.08
    }
  },
  {
    "id": 4420,
    "name": "Rivertex™ Tornado 7500",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 29.5,
      "retrieveSpeed": 80.0,
      "bearings": "5+1",
      "weight": 350.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 29.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13950,
    "name": "编织线0.32毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 31.5,
      "diameter": 0.32,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.32,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 31.5
    }
  },
  {
    "id": 28300,
    "name": "GiantSpin™ 9000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 43.0,
      "retrieveSpeed": 115.0,
      "lineCapacity": "单丝线0.5/120，编织线0.3/300",
      "bearings": "12+1",
      "weight": 590.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 1.15,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 43,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 28480,
    "name": "0.87毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.87,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 955,
    "name": "FeatherLight 215",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.15,
      "loadMin": 1.5,
      "loadMax": 4.0,
      "lureWeightMin": 1.5,
      "lureWeightMax": 11.0,
      "action": "快",
      "power": "超软",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 2.8,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 4,
      "castWeightMin": 0.0015,
      "castWeightMax": 0.011
    }
  },
  {
    "id": 1678,
    "name": "CrucianHunter 3000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.9,
      "maxDrag": 3.0,
      "retrieveSpeed": 64.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "5+1",
      "weight": 317.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.9,
      "speed": 0.64,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 476,
    "name": "OmniFloat 450",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 4.5,
      "loadMin": 1.5,
      "loadMax": 3.5,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 2.75,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 3.5,
      "castWeightMin": 0.006,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 6350,
    "name": "Griffon Spod 9000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.2,
      "maxDrag": 20.5,
      "retrieveSpeed": 150.0,
      "lineCapacity": "单丝线0.5/180，编织线0.28/320",
      "bearings": "6",
      "weight": 685.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.2,
      "speed": 1.5,
      "castFriction": 1.15,
      "backlashProb": 0.005,
      "maxLoad": 20.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 227,
    "name": "钩2/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "2/0",
      "sizeRaw": "2/0",
      "type": "章鱼",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 14,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 228,
    "name": "钩3/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "3/0",
      "sizeRaw": "3/0",
      "type": "章鱼",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 16,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 1065,
    "name": "无倒刺钩1号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": 1,
      "sizeRaw": "1",
      "type": "章鱼",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 10,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 1067,
    "name": "无倒刺钩2/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "2/0",
      "sizeRaw": "2/0",
      "type": "章鱼",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 14,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 15010,
    "name": "浮子Waggler中等",
    "cls": "Waggler",
    "subType": 151,
    "attrs": {
      "size": "25 x 2厘米",
      "shape": "摇摆器浮子",
      "colors": "黄/红/蓝/白",
      "maxFloat": "中等",
      "material": "聚氨酯"
    },
    "hidden": {
      "delaySinking": 1.75,
      "windage": 0
    }
  },
  {
    "id": 16210,
    "name": "浮子Waggler硬",
    "cls": "Waggler",
    "subType": 151,
    "attrs": {
      "size": "30 x 2.5厘米",
      "shape": "摇摆器浮子",
      "colors": "红/黑/黄",
      "maxFloat": "高",
      "material": "轻木"
    },
    "hidden": {
      "delaySinking": 1.75,
      "windage": 0
    }
  },
  {
    "id": 14035,
    "name": "钛丝前导线0.1",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 3.2,
      "diameter": 0.1,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.1,
      "visibility": -1,
      "maxLoad": 3.2,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14065,
    "name": "钛丝前导线0.12",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 5.0,
      "diameter": 0.12,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.12,
      "visibility": -1,
      "maxLoad": 5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 229,
    "name": "钩4/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 230,
    "name": "钩6/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "6/0",
      "sizeRaw": "6/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 22,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 232,
    "name": "钩8/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 28,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 1679,
    "name": "CrucianHunter 3500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.9,
      "maxDrag": 3.25,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/120，编织线0.23/160",
      "bearings": "5+1",
      "weight": 355.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.9,
      "speed": 0.7,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 3.25,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 7450,
    "name": "单丝线0.65毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 23.0,
      "diameter": 0.65,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.65,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 23
    }
  },
  {
    "id": 13560,
    "name": "0.7毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 24.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 24
    }
  },
  {
    "id": 6240,
    "name": "Kraken 8000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 19.65,
      "retrieveSpeed": 107.0,
      "lineCapacity": "单丝线0.7/115，编织线0.32/250",
      "bearings": "10+1",
      "weight": 622.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 1.07,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 19.65,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 4860,
    "name": "0.65毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 20.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.65,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 20
    }
  },
  {
    "id": 13420,
    "name": "Majesty™ 450",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 4.5,
      "loadMin": 10.0,
      "loadMax": 20.5,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 15.0
    },
    "hidden": {
      "curveTest": 10,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 20.5,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 26780,
    "name": "Cap'n Hook 钩10/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 32,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 26810,
    "name": "Cap'n Hook 钩13/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "13/0",
      "sizeRaw": "13/0",
      "type": "圆",
      "color": "金色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 38,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 6260,
    "name": "Leviathan 8000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.3,
      "maxDrag": 22.2,
      "retrieveSpeed": 102.0,
      "lineCapacity": "单丝线0.7/115，编织线0.32/250",
      "bearings": "9+3",
      "weight": 645.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.3,
      "speed": 1.02,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 22.2,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 15900,
    "name": "SpellLauncher™ 350",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.5,
      "loadMin": 16.0,
      "loadMax": 31.5,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 16.0
    },
    "hidden": {
      "curveTest": 16,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 31.5,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 16010,
    "name": "Torbellino™ 10000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.3,
      "maxDrag": 30.3,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.55/180，编织线0.32/310",
      "bearings": "9+3",
      "weight": 714.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.3,
      "speed": 1.1,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 30.3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13650,
    "name": "0.8毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 32
    }
  },
  {
    "id": 26760,
    "name": "Cap'n Hook 钩8/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 28,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 236,
    "name": "无倒刺钩6号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": 6,
      "sizeRaw": "6",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 7,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 747,
    "name": "圆胖浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "15 x 4厘米",
      "shape": "圆胖",
      "colors": "黑/红/浅绿",
      "maxFloat": "高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.4,
      "sinkerMass": 0.007
    }
  },
  {
    "id": 13350,
    "name": "Thetis™ 250",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.5,
      "loadMin": 10.0,
      "loadMax": 25.5,
      "lureWeightMin": 14.0,
      "lureWeightMax": 49.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 11,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 25.5,
      "castWeightMin": 0.014,
      "castWeightMax": 0.049
    }
  },
  {
    "id": 12385,
    "name": "曲柄钩4/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 12395,
    "name": "曲柄钩5/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "5/0",
      "sizeRaw": "5/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 20,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 12405,
    "name": "曲柄钩6/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "6/0",
      "sizeRaw": "6/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 22,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 12615,
    "name": "水滴形铅坠21克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 21.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 6340,
    "name": "Griffon Spod 8000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.2,
      "maxDrag": 19.5,
      "retrieveSpeed": 145.0,
      "lineCapacity": "单丝线0.7/115，编织线0.32/250",
      "bearings": "6",
      "weight": 650.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.2,
      "speed": 1.45,
      "castFriction": 1.15,
      "backlashProb": 0.005,
      "maxLoad": 19.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 28500,
    "name": "碳氟前导线0.87",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.87,
      "visibility": -2,
      "maxLoad": 38,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 27350,
    "name": "碳氟前导线0.85",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 36.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "visibility": -2,
      "maxLoad": 36,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 13790,
    "name": "编织线 0.15毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 6.0,
      "diameter": 0.15,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.15,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 6
    }
  },
  {
    "id": 13610,
    "name": "0.75毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 27.5,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 27.5
    }
  },
  {
    "id": 1070,
    "name": "无倒刺钩5/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "5/0",
      "sizeRaw": "5/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 20,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 30881,
    "name": "X-Series OceanPower 单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 3000.0,
      "testKg": 65.0,
      "diameter": 1.05,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 65
    }
  },
  {
    "id": 1063,
    "name": "无倒刺钩4号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": 4,
      "sizeRaw": "4",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 8,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 31251,
    "name": "马鬃线前导线",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 35.0,
      "diameter": null,
      "color": "黑色/白色"
    },
    "hidden": {
      "thickness": 0.65,
      "visibility": -2,
      "maxLoad": 35,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 1018,
    "name": "编织线0.2毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 4.5,
      "diameter": 0.2,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 4.5
    }
  },
  {
    "id": 31121,
    "name": "钢前导线",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 36.0,
      "diameter": null,
      "color": "生锈的"
    },
    "hidden": {
      "thickness": 0.47,
      "visibility": -3,
      "maxLoad": 36,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31718,
    "name": "TitanGuard 钛丝前导线 0.52",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 85.0,
      "diameter": 0.52,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.52,
      "visibility": -3,
      "maxLoad": 85,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31708,
    "name": "TitanGuard 钛丝前导线 0.50",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 71.0,
      "diameter": 0.5,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -3,
      "maxLoad": 71,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31247,
    "name": "猴子头骨铅坠200克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 200.0,
      "material": "骨头",
      "shape": "头骨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30685,
    "name": "OceanPower 单丝线 0.95毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 55.0,
      "diameter": 0.95,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 55
    }
  },
  {
    "id": 30751,
    "name": "HinomaruClear 碳氟前导线1.0",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 55.0,
      "diameter": 1.0,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 55,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 13370,
    "name": "SharpCaster™ 210",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.1,
      "loadMin": 14.0,
      "loadMax": 33.0,
      "lureWeightMin": 21.0,
      "lureWeightMax": 63.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 33,
      "castWeightMin": 0.021,
      "castWeightMax": 0.063
    }
  },
  {
    "id": 826,
    "name": "EspiraMLR 3500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 6.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/120，编织线0.23/160",
      "bearings": "8+1",
      "weight": 335.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 1.1,
      "backlashProb": 0.0075,
      "maxLoad": 6,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1143,
    "name": "单丝线0.25毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 3.6,
      "diameter": 0.25,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.25,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 3.6
    }
  },
  {
    "id": 1163,
    "name": "碳素线0.35毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 6.8,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 6.8
    }
  },
  {
    "id": 14605,
    "name": "碳氟前导线0.35",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 6.8,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -1,
      "maxLoad": 6.8,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 1668,
    "name": "Big Alli 420",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 4.2,
      "loadMin": 3.0,
      "loadMax": 8.5,
      "action": "快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 6.35,
      "progressive": 1,
      "maxCastLength": 125,
      "maxLoad": 8.5,
      "castWeightMin": 0.08,
      "castWeightMax": 0.15
    }
  },
  {
    "id": 14625,
    "name": "碳氟前导线0.38",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 8.2,
      "diameter": 0.38,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.38,
      "visibility": -1,
      "maxLoad": 8.3,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 12505,
    "name": "子弹形铅坠28克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 28.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12375,
    "name": "曲柄钩3/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "3/0",
      "sizeRaw": "3/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 16,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 28400,
    "name": "编织线0.37毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 44.0,
      "diameter": 0.37,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.37,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 44
    }
  },
  {
    "id": 16130,
    "name": "铅坠250克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 250.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30743,
    "name": "HinomaruClear 碳氟前导线0.9",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 45.0,
      "diameter": 0.9,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.9,
      "visibility": -2,
      "maxLoad": 45,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 872,
    "name": "Hell Troy 700",
    "cls": "Rod",
    "subType": 23,
    "attrs": {
      "length": 7.0,
      "loadMin": 1.5,
      "loadMax": 6.0,
      "action": "中快",
      "power": null,
      "sections": 7.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 6,
      "castWeightMin": 0.004,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 3830,
    "name": "封闭端饵笼140克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 140.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 9020,
    "name": "蠕虫钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "蠕虫",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9030,
    "name": "软体动物钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "软体动物",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "紫",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 30285,
    "name": "RiverSpear 230",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.3,
      "loadMin": 11.0,
      "loadMax": 24.5,
      "lureWeightMin": 3.0,
      "lureWeightMax": 14.0,
      "action": "中快",
      "power": "软",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 15,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 24.5,
      "castWeightMin": 0.003,
      "castWeightMax": 0.014
    }
  },
  {
    "id": 30289,
    "name": "Ultimate Roller 3000S",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.0,
      "maxDrag": 24.0,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "12+1",
      "weight": 225.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6,
      "speed": 1,
      "castFriction": 1.05,
      "backlashProb": 0.005,
      "maxLoad": 24,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 26800,
    "name": "Cap'n Hook 钩12/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0",
      "type": "圆",
      "color": "金色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 36,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 6580,
    "name": "Carp Ranger 390",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 3.9,
      "loadMin": 6.0,
      "loadMax": 21.5,
      "castWeightMin": 85.0,
      "castWeightMax": 190.0,
      "action": "中慢",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 10.75,
      "progressive": 1,
      "maxCastLength": 140,
      "maxLoad": 21.5,
      "castWeightMin": 0.085,
      "castWeightMax": 0.19
    }
  },
  {
    "id": 7590,
    "name": "鲤鱼前导线24.9千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 23.6,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -3,
      "maxLoad": 23.6,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 7730,
    "name": "超大远程打窝器",
    "cls": "SpodFeeder",
    "subType": 136,
    "attrs": {
      "weight": 75.0,
      "material": null,
      "feederType": "远程打窝器",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.185,
      "dissolveTime": 0
    }
  },
  {
    "id": 26770,
    "name": "Cap'n Hook 钩9/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "9/0",
      "sizeRaw": "9/0",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 30,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 28440,
    "name": "单丝线0.87毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 41.0,
      "diameter": 0.87,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.87,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 41
    }
  },
  {
    "id": 7250,
    "name": "编织线0.24毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 20.85,
      "diameter": 0.24,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.24,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 20.85
    }
  },
  {
    "id": 4690,
    "name": "单丝线前导线 0.5",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 19.5,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -1,
      "maxLoad": 19.5,
      "flexibility": 1,
      "toughness": 0.683
    }
  },
  {
    "id": 28290,
    "name": "GiantSpin™ 8000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 41.0,
      "retrieveSpeed": 115.0,
      "lineCapacity": "单丝线0.7/115，编织线0.3/266",
      "bearings": "12+1",
      "weight": 560.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 1.15,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 41,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 9260,
    "name": "虾颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "虾",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "粉红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        },
        {
          "id": 2600,
          "a": 30
        },
        {
          "id": 2601,
          "a": 30
        },
        {
          "id": 2602,
          "a": 30
        },
        {
          "id": 2603,
          "a": 30
        },
        {
          "id": 2604,
          "a": 30
        },
        {
          "id": 2605,
          "a": 30
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9140,
    "name": "虾颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "虾",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "粉红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 5120,
    "name": "封闭端饵笼100克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 100.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 12545,
    "name": "子弹形铅坠2克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 2.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30878,
    "name": "X-Series 炮弹铅坠 250克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 250.0,
      "material": "涂层铅",
      "shape": "炮弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 849,
    "name": "Thora 290",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.9,
      "loadMin": 3.5,
      "loadMax": 9.5,
      "lureWeightMin": 20.0,
      "lureWeightMax": 50.0,
      "action": "中快",
      "power": "重",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 7,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 9.5,
      "castWeightMin": 0.02,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 8460,
    "name": "磷虾钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "磷虾",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "粉红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8090,
    "name": "香蕉钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "香蕉",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "黄",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8240,
    "name": "李子钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "李子",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "紫",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 14615,
    "name": "碳氟前导线0.38",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 8.2,
      "diameter": 0.38,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.38,
      "visibility": -1,
      "maxLoad": 8.3,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 1166,
    "name": "碳素线0.4毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 9.1,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 9.1
    }
  },
  {
    "id": 15940,
    "name": "MatchCatch™ 9000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 30.5,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.5/120，编织线0.3/300",
      "bearings": "10+1",
      "weight": 590.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.2,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 30.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 31013,
    "name": "Ryōshi Kaito HJ 155",
    "cls": "Rod",
    "subType": 176,
    "attrs": {
      "length": 1.55,
      "loadMin": 37.5,
      "loadMax": 92.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 37.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 92,
      "castWeightMin": 0.2,
      "castWeightMax": 0.85
    }
  },
  {
    "id": 31579,
    "name": "Kaku Tsuribari 钩 20/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "20/0",
      "sizeRaw": "20/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 74,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31577,
    "name": "Kaku Tsuribari 钩 18/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "18/0",
      "sizeRaw": "18/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 62,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 30819,
    "name": "Fabulous Point 钩 18/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "18/0",
      "sizeRaw": "18/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 62,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 31654,
    "name": "CrystalPower 单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 88.0,
      "diameter": 1.1,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 88
    }
  },
  {
    "id": 30781,
    "name": "金字塔形铅坠 550克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 550.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31672,
    "name": "HinomaruClear 碳氟前导线 1.35",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 90.0,
      "diameter": 1.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.35,
      "visibility": -2,
      "maxLoad": 90,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30830,
    "name": "咸水弯钩 18/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "18/0",
      "sizeRaw": "18/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 62,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 31369,
    "name": "BreakwaterX 260",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 2.6,
      "loadMin": 35.0,
      "loadMax": 80.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 168.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 40,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 80,
      "castWeightMin": 0.024,
      "castWeightMax": 0.168
    }
  },
  {
    "id": 31399,
    "name": "XCurrent 12000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 78.0,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线0.9/350、编织线0.4/795",
      "bearings": "10+3",
      "weight": 710.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.25,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 78,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30848,
    "name": "ZenLine 编织线0.47毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 79.0,
      "diameter": 0.47,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.47,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 79
    }
  },
  {
    "id": 30807,
    "name": "Head Starter 铅坠 50克",
    "cls": "Sinker",
    "subType": 186,
    "attrs": {
      "weight": 50.0,
      "material": "金属/塑料",
      "shape": "鱼头"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30862,
    "name": "活饵拖钓鱼钩 2/0号",
    "cls": "Hook",
    "subType": 185,
    "attrs": {
      "size": "2/0",
      "sizeRaw": "2/0号",
      "type": "J型钩",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 14,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 835,
    "name": "GalaxyCast 260",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.6,
      "loadMin": 3.0,
      "loadMax": 13.0,
      "lureWeightMin": 21.0,
      "lureWeightMax": 60.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 8.5,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 13,
      "castWeightMin": 0.021,
      "castWeightMax": 0.06
    }
  },
  {
    "id": 1665,
    "name": "CreekPro 300",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 3.0,
      "loadMin": 1.0,
      "loadMax": 3.5,
      "action": "中快",
      "power": "软",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 2.3,
      "progressive": 1,
      "maxCastLength": 100,
      "maxLoad": 3.5,
      "castWeightMin": 0.015,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 4180,
    "name": "单丝线前导线 0.18",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 3.8,
      "diameter": 0.18,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.18,
      "visibility": 1,
      "maxLoad": 3.8,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 1157,
    "name": "碳素线0.23毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 3.6,
      "diameter": 0.23,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 3.6
    }
  },
  {
    "id": 30524,
    "name": "复古火箭形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "14 x 2厘米",
      "shape": "复古形式",
      "colors": "红/黑/白",
      "maxFloat": "低",
      "material": "軟木"
    },
    "hidden": {
      "sensitivity": 0.85,
      "sinkerMass": 0.002
    }
  },
  {
    "id": 30525,
    "name": "复古伞形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "15 x 4厘米",
      "shape": "复古形式",
      "colors": "绿/白/橙",
      "maxFloat": "中等",
      "material": "軟木"
    },
    "hidden": {
      "sensitivity": 0.6,
      "sinkerMass": 0.003
    }
  },
  {
    "id": 30526,
    "name": "复古纺锤浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "25 x 2厘米",
      "shape": "复古形式",
      "colors": "黄/红/黑",
      "maxFloat": "超低",
      "material": "軟木"
    },
    "hidden": {
      "sensitivity": 1,
      "sinkerMass": 0.001
    }
  },
  {
    "id": 13280,
    "name": "Empress™ 6000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 22.1,
      "retrieveSpeed": 115.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "10+1",
      "weight": 540.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.15,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 22.1,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 6760,
    "name": "鲤鱼钩1/0号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": "1/0",
      "sizeRaw": "1/0",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 12,
      "hookingMult": 1.3,
      "autoStrike": 0,
      "hitchChance": 0.95,
      "hasBarb": true
    }
  },
  {
    "id": 7680,
    "name": "托饵器100克",
    "cls": "Feeder",
    "subType": 134,
    "attrs": {
      "weight": 100.0,
      "material": null,
      "feederType": "平方法",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.035,
      "dissolveTime": 0
    }
  },
  {
    "id": 415,
    "name": "单丝线0.4毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 9.0,
      "diameter": 0.4,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 9
    }
  },
  {
    "id": 15000,
    "name": "浮子Waggler偏轻",
    "cls": "Waggler",
    "subType": 151,
    "attrs": {
      "size": "15 x 1厘米",
      "shape": "摇摆器浮子",
      "colors": "红/黑/白",
      "maxFloat": "低",
      "material": "塑料"
    },
    "hidden": {
      "delaySinking": 1.75,
      "windage": 0
    }
  },
  {
    "id": 13410,
    "name": "Majesty™ 350",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.5,
      "loadMin": 14.0,
      "loadMax": 26.0,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 105,
      "maxLoad": 26,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 13290,
    "name": "Empress™ 7000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 25.2,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.6/120，编织线0.3/215",
      "bearings": "10+1",
      "weight": 560.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.2,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 25.2,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13310,
    "name": "PowerGrab™ 7500",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 35.0,
      "retrieveSpeed": 95.0,
      "bearings": "7+1",
      "weight": 500.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.95,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 35,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 7270,
    "name": "编织线0.27毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 24.0,
      "diameter": 0.27,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.27,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 24
    }
  },
  {
    "id": 14760,
    "name": "X-Series 曲柄钩3/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "3/0",
      "sizeRaw": "3/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 16,
      "hookingMult": 0.75,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 901,
    "name": "Loki 270",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.7,
      "loadMin": 4.0,
      "loadMax": 12.0,
      "lureWeightMin": 25.0,
      "lureWeightMax": 70.0,
      "action": "中等",
      "power": "重",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 9,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 12,
      "castWeightMin": 0.025,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 1475,
    "name": "FatBoySpin 6000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 9.0,
      "retrieveSpeed": 75.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "7+1",
      "weight": 420.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.75,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 9,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 16170,
    "name": "封闭端饵笼 220克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 220.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 16530,
    "name": "飞德竿姜饼屋50克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 50.0,
      "material": "姜饼",
      "feederType": "封闭端",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 696,
    "name": "LineGlider 4000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 10.0,
      "retrieveSpeed": 75.0,
      "lineCapacity": "单丝线0.4/100，编织线0.28/135",
      "bearings": "9+1",
      "weight": 340.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.75,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 10,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13820,
    "name": "编织线 0.19毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 10.4,
      "diameter": 0.19,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.19,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 10.4
    }
  },
  {
    "id": 14135,
    "name": "钛丝前导线0.2",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 10.1,
      "diameter": 0.2,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": -2,
      "maxLoad": 10.1,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 899,
    "name": "Loki 200",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 3.5,
      "loadMax": 10.5,
      "lureWeightMin": 20.0,
      "lureWeightMax": 65.0,
      "action": "中等",
      "power": "重",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 7.75,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 10.5,
      "castWeightMin": 0.02,
      "castWeightMax": 0.065
    }
  },
  {
    "id": 1670,
    "name": "Laker Pro 340",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 3.4,
      "loadMin": 2.0,
      "loadMax": 6.0,
      "action": "中快",
      "power": "中等",
      "sections": 3.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 6,
      "castWeightMin": 0.015,
      "castWeightMax": 0.06
    }
  },
  {
    "id": 16550,
    "name": "Waggler 圣诞点心",
    "cls": "Waggler",
    "subType": 151,
    "attrs": {
      "size": "30 x 2.5厘米",
      "shape": "摇摆器浮子",
      "colors": "糖果",
      "maxFloat": "高",
      "material": "轻木"
    },
    "hidden": {
      "delaySinking": 1.75,
      "windage": 0
    }
  },
  {
    "id": 1053,
    "name": "Brutus 360",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.6,
      "loadMin": 5.0,
      "loadMax": 15.0,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 6,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 15,
      "castWeightMin": 0.01,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 31670,
    "name": "CrystalPower 单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 124.0,
      "diameter": 1.3,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 124
    }
  },
  {
    "id": 31856,
    "name": "Kaku Tsuribari 钩 8/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 28,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 26750,
    "name": "Cap'n Hook 钩7/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "7/0",
      "sizeRaw": "7/0",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 25,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 586,
    "name": "Nero 390",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.9,
      "loadMin": 2.5,
      "loadMax": 5.5,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 3,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 5.5,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1682,
    "name": "Big River 6000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.0,
      "maxDrag": 8.15,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "7+1",
      "weight": 545.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6,
      "speed": 1.2,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 8.15,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1584,
    "name": "Ardix 400",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 4.0,
      "loadMin": 4.0,
      "loadMax": 11.5,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 15.0
    },
    "hidden": {
      "curveTest": 4.5,
      "progressive": 1,
      "maxCastLength": 125,
      "maxLoad": 11.5,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 13720,
    "name": "单丝线前导线 0.55",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 23.3,
      "diameter": 0.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.55,
      "visibility": -1,
      "maxLoad": 23.3,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 31855,
    "name": "Kaku Tsuribari 钩 7/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "7/0",
      "sizeRaw": "7/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 25,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 30865,
    "name": "活饵拖钓鱼钩 7/0号",
    "cls": "Hook",
    "subType": 185,
    "attrs": {
      "size": "7/0",
      "sizeRaw": "7/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 25,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30863,
    "name": "活饵拖钓鱼钩 3/0号",
    "cls": "Hook",
    "subType": 185,
    "attrs": {
      "size": "3/0",
      "sizeRaw": "3/0号",
      "type": "J型钩",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 16,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 1333,
    "name": "ThunderSpin® 5500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.4,
      "maxDrag": 19.0,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.5/110，编织线0.28/180",
      "bearings": "12+1",
      "weight": 375.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.4,
      "speed": 0.8,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 19,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 14750,
    "name": "X-Series 碳氟前导线0.8",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 32,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 7600,
    "name": "鲤鱼前导线27.2千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 25.4,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -3,
      "maxLoad": 25.4,
      "flexibility": 1,
      "toughness": 0.2
    }
  },
  {
    "id": 1417,
    "name": "荧光纤细浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "17 x 1厘米",
      "shape": "细长",
      "colors": "自然/红",
      "maxFloat": "低",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.85,
      "sinkerMass": 0.002
    }
  },
  {
    "id": 26820,
    "name": "Cap'n Hook 钩14/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "14/0",
      "sizeRaw": "14/0",
      "type": "圆",
      "color": "金色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 40,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 1162,
    "name": "碳素线0.3毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 5.5,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 5.5
    }
  },
  {
    "id": 1147,
    "name": "单丝线0.35毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 7.2,
      "diameter": 0.35,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 7.2
    }
  },
  {
    "id": 31373,
    "name": "KarasuTōha 180",
    "cls": "Rod",
    "subType": 168,
    "attrs": {
      "length": 1.8,
      "loadMin": 70.0,
      "loadMax": 105.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 55.5,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 105,
      "castWeightMin": 0.2,
      "castWeightMax": 1.1
    }
  },
  {
    "id": 31386,
    "name": "Tengu Kai 20000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 102.5,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线1.2/360、编织线0.46/950",
      "bearings": "11+1",
      "weight": 677.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 102.5,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31625,
    "name": "ZenLine 编织线 0.52毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 110.0,
      "diameter": 0.52,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.52,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 110
    }
  },
  {
    "id": 30788,
    "name": "炮弹铅坠 200克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 200.0,
      "material": "涂层铅",
      "shape": "炮弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31680,
    "name": "HinomaruClear 碳氟前导线 1.45",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 103.0,
      "diameter": 1.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.45,
      "visibility": -2,
      "maxLoad": 103,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 9160,
    "name": "红蚯蚓颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "红蚯蚓",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9110,
    "name": "鲽颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鲽",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "黑",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9130,
    "name": "金枪鱼颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "金枪鱼",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "紫",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 568,
    "name": "ValueSpin 230",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.3,
      "loadMin": 1.5,
      "loadMax": 3.4,
      "lureWeightMin": 7.0,
      "lureWeightMax": 20.0,
      "action": "中快",
      "power": "软",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 2,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 3.4,
      "castWeightMin": 0.007,
      "castWeightMax": 0.02
    }
  },
  {
    "id": 569,
    "name": "ValueSpin 260",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.6,
      "loadMin": 1.5,
      "loadMax": 3.5,
      "lureWeightMin": 7.0,
      "lureWeightMax": 21.0,
      "action": "中快",
      "power": "软",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 2,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 3.5,
      "castWeightMin": 0.007,
      "castWeightMax": 0.021
    }
  },
  {
    "id": 572,
    "name": "Elemental 200",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 1.5,
      "loadMax": 3.2,
      "lureWeightMin": 2.0,
      "lureWeightMax": 9.0,
      "action": "快",
      "power": "超软",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 3,
      "progressive": 1,
      "maxCastLength": 51,
      "maxLoad": 3.2,
      "castWeightMin": 0.002,
      "castWeightMax": 0.009
    }
  },
  {
    "id": 573,
    "name": "Elemental 240",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.4,
      "loadMin": 1.5,
      "loadMax": 3.4,
      "lureWeightMin": 5.0,
      "lureWeightMax": 12.0,
      "action": "快",
      "power": "超软",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 3.2,
      "progressive": 1,
      "maxCastLength": 59.5,
      "maxLoad": 3.4,
      "castWeightMin": 0.005,
      "castWeightMax": 0.012
    }
  },
  {
    "id": 574,
    "name": "Elemental 260",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.6,
      "loadMin": 1.5,
      "loadMax": 3.5,
      "lureWeightMin": 6.0,
      "lureWeightMax": 14.0,
      "action": "快",
      "power": "超软",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 3.4,
      "progressive": 1,
      "maxCastLength": 68,
      "maxLoad": 3.6,
      "castWeightMin": 0.006,
      "castWeightMax": 0.014
    }
  },
  {
    "id": 575,
    "name": "Aurora 190",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 1.9,
      "loadMin": 1.5,
      "loadMax": 4.5,
      "lureWeightMin": 7.0,
      "lureWeightMax": 14.0,
      "action": "快",
      "power": "软",
      "sections": 1.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 3,
      "progressive": 1,
      "maxCastLength": 51,
      "maxLoad": 4.5,
      "castWeightMin": 0.007,
      "castWeightMax": 0.014
    }
  },
  {
    "id": 576,
    "name": "Aurora 230",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.3,
      "loadMin": 1.5,
      "loadMax": 4.5,
      "lureWeightMin": 10.0,
      "lureWeightMax": 21.0,
      "action": "快",
      "power": "软",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 3.15,
      "progressive": 1,
      "maxCastLength": 59.5,
      "maxLoad": 4.5,
      "castWeightMin": 0.01,
      "castWeightMax": 0.021
    }
  },
  {
    "id": 577,
    "name": "Aurora 250",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.5,
      "loadMin": 1.5,
      "loadMax": 4.5,
      "lureWeightMin": 10.0,
      "lureWeightMax": 21.0,
      "action": "快",
      "power": "软",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 3.3,
      "progressive": 1,
      "maxCastLength": 68,
      "maxLoad": 4.5,
      "castWeightMin": 0.01,
      "castWeightMax": 0.021
    }
  },
  {
    "id": 581,
    "name": "JigWinner 200",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 1.5,
      "loadMax": 5.0,
      "lureWeightMin": 4.0,
      "lureWeightMax": 18.0,
      "action": "快",
      "power": "软",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 3.8,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 5,
      "castWeightMin": 0.004,
      "castWeightMax": 0.018
    }
  },
  {
    "id": 582,
    "name": "JigWinner 240",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.4,
      "loadMin": 1.5,
      "loadMax": 5.5,
      "lureWeightMin": 4.0,
      "lureWeightMax": 18.0,
      "action": "快",
      "power": "软",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 4.45,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 5.5,
      "castWeightMin": 0.004,
      "castWeightMax": 0.018
    }
  },
  {
    "id": 900,
    "name": "Loki 230",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.3,
      "loadMin": 3.5,
      "loadMax": 11.0,
      "lureWeightMin": 20.0,
      "lureWeightMax": 65.0,
      "action": "中等",
      "power": "重",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 8.1,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 11,
      "castWeightMin": 0.02,
      "castWeightMax": 0.065
    }
  },
  {
    "id": 953,
    "name": "FeatherLight 190",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 1.9,
      "loadMin": 1.5,
      "loadMax": 4.0,
      "lureWeightMin": 0.5,
      "lureWeightMax": 7.0,
      "action": "快",
      "power": "超软",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 2.8,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 4,
      "castWeightMin": 0.0005,
      "castWeightMax": 0.007
    }
  },
  {
    "id": 954,
    "name": "FeatherLight 200",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 1.5,
      "loadMax": 4.0,
      "lureWeightMin": 1.0,
      "lureWeightMax": 9.0,
      "action": "快",
      "power": "超软",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 2.8,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 4,
      "castWeightMin": 0.001,
      "castWeightMax": 0.009
    }
  },
  {
    "id": 1217,
    "name": "FeatherLight 200 SE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 1.5,
      "loadMax": 4.0,
      "lureWeightMin": 1.0,
      "lureWeightMax": 9.0,
      "action": "快",
      "power": "超软",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 2.8,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 4,
      "castWeightMin": 0.001,
      "castWeightMax": 0.009
    }
  },
  {
    "id": 1328,
    "name": "Rivertex™ Zeus® 220",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.2,
      "loadMin": 7.0,
      "loadMax": 19.5,
      "lureWeightMin": 18.0,
      "lureWeightMax": 56.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 12,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 19.5,
      "castWeightMin": 0.018,
      "castWeightMax": 0.056
    }
  },
  {
    "id": 1329,
    "name": "Rivertex™ Zeus® 250",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.5,
      "loadMin": 7.0,
      "loadMax": 19.5,
      "lureWeightMin": 18.0,
      "lureWeightMax": 56.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 12,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 19.5,
      "castWeightMin": 0.018,
      "castWeightMax": 0.056
    }
  },
  {
    "id": 1411,
    "name": "Zeus™ 250 NE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.5,
      "loadMin": 7.0,
      "loadMax": 19.5,
      "lureWeightMin": 18.0,
      "lureWeightMax": 56.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 12,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 19.5,
      "castWeightMin": 0.018,
      "castWeightMax": 0.056
    }
  },
  {
    "id": 1412,
    "name": "FeatherLight™ 200 NE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 1.5,
      "loadMax": 4.5,
      "lureWeightMin": 1.0,
      "lureWeightMax": 9.0,
      "action": "快",
      "power": "超软",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 2.8,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 4.5,
      "castWeightMin": 0.001,
      "castWeightMax": 0.009
    }
  },
  {
    "id": 1468,
    "name": "JigWinner 270 SE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.7,
      "loadMin": 1.5,
      "loadMax": 6.0,
      "lureWeightMin": 4.0,
      "lureWeightMax": 18.0,
      "action": "快",
      "power": "软",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 5.05,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 6,
      "castWeightMin": 0.004,
      "castWeightMax": 0.018
    }
  },
  {
    "id": 1469,
    "name": "Loki 230 SE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.3,
      "loadMin": 3.5,
      "loadMax": 11.0,
      "lureWeightMin": 20.0,
      "lureWeightMax": 65.0,
      "action": "中等",
      "power": "重",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 8.1,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 11,
      "castWeightMin": 0.02,
      "castWeightMax": 0.065
    }
  },
  {
    "id": 1470,
    "name": "Rivertex™ Zeus® 270 SE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.7,
      "loadMin": 8.5,
      "loadMax": 21.0,
      "lureWeightMin": 21.0,
      "lureWeightMax": 60.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 21,
      "castWeightMin": 0.021,
      "castWeightMax": 0.06
    }
  },
  {
    "id": 13340,
    "name": "Thetis™ 230",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.3,
      "loadMin": 11.0,
      "loadMax": 27.5,
      "lureWeightMin": 18.0,
      "lureWeightMax": 56.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 27.5,
      "castWeightMin": 0.018,
      "castWeightMax": 0.056
    }
  },
  {
    "id": 13360,
    "name": "Thetis™ 200",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 13.0,
      "loadMax": 30.5,
      "lureWeightMin": 21.0,
      "lureWeightMax": 63.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 30.5,
      "castWeightMin": 0.021,
      "castWeightMax": 0.063
    }
  },
  {
    "id": 13460,
    "name": "Thetis™ 230 SE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.3,
      "loadMin": 11.0,
      "loadMax": 27.5,
      "lureWeightMin": 18.0,
      "lureWeightMax": 56.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 27.5,
      "castWeightMin": 0.018,
      "castWeightMax": 0.056
    }
  },
  {
    "id": 15170,
    "name": "Aguarayo™ 190",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 1.9,
      "loadMin": 16.0,
      "loadMax": 31.0,
      "lureWeightMin": 40.0,
      "lureWeightMax": 70.0,
      "action": "中快",
      "power": "超硬",
      "sections": 1.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 31,
      "castWeightMin": 0.04,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 15180,
    "name": "Aguarayo™ 200",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 17.0,
      "loadMax": 32.25,
      "lureWeightMin": 50.0,
      "lureWeightMax": 80.0,
      "action": "中快",
      "power": "超硬",
      "sections": 1.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 32.25,
      "castWeightMin": 0.05,
      "castWeightMax": 0.08
    }
  },
  {
    "id": 15190,
    "name": "Aguarayo™ 210",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.1,
      "loadMin": 18.0,
      "loadMax": 34.5,
      "lureWeightMin": 60.0,
      "lureWeightMax": 100.0,
      "action": "中快",
      "power": "超硬",
      "sections": 1.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 34.5,
      "castWeightMin": 0.06,
      "castWeightMax": 0.1
    }
  },
  {
    "id": 15600,
    "name": "Aguarayo™ 200 SE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 17.0,
      "loadMax": 33.0,
      "lureWeightMin": 50.0,
      "lureWeightMax": 80.0,
      "action": "中快",
      "power": "超硬",
      "sections": 1.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 33,
      "castWeightMin": 0.05,
      "castWeightMax": 0.082
    }
  },
  {
    "id": 28260,
    "name": "NileChasseur™ 180",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 1.8,
      "loadMin": 18.0,
      "loadMax": 42.0,
      "lureWeightMin": 21.0,
      "lureWeightMax": 70.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 20,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 42,
      "castWeightMin": 0.021,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 28270,
    "name": "NileChasseur™ 190",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 1.9,
      "loadMin": 21.0,
      "loadMax": 44.0,
      "lureWeightMin": 28.0,
      "lureWeightMax": 74.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 21,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 44,
      "castWeightMin": 0.028,
      "castWeightMax": 0.074
    }
  },
  {
    "id": 28670,
    "name": "NileChasseur™ 190 SE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 1.9,
      "loadMin": 21.0,
      "loadMax": 44.0,
      "lureWeightMin": 28.0,
      "lureWeightMax": 74.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 21,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 44,
      "castWeightMin": 0.028,
      "castWeightMax": 0.074
    }
  },
  {
    "id": 30286,
    "name": "RiverSpear 210",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.1,
      "loadMin": 12.0,
      "loadMax": 26.0,
      "lureWeightMin": 3.0,
      "lureWeightMax": 14.0,
      "action": "中快",
      "power": "软",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 16,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 26,
      "castWeightMin": 0.003,
      "castWeightMax": 0.014
    }
  },
  {
    "id": 30287,
    "name": "RiverSpear 230 SE",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.3,
      "loadMin": 11.0,
      "loadMax": 24.5,
      "lureWeightMin": 3.0,
      "lureWeightMax": 14.0,
      "action": "中快",
      "power": "软",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 15,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 24.5,
      "castWeightMin": 0.003,
      "castWeightMax": 0.014
    }
  },
  {
    "id": 30482,
    "name": "Club-Series SilverStrike™ 200",
    "cls": "Rod",
    "subType": 25,
    "attrs": {
      "length": 2.0,
      "loadMin": 22.0,
      "loadMax": 46.0,
      "lureWeightMin": 28.0,
      "lureWeightMax": 80.0,
      "action": "中快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 22,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 46,
      "castWeightMin": 0.028,
      "castWeightMax": 0.074
    }
  },
  {
    "id": 472,
    "name": "Caesar 500",
    "cls": "Rod",
    "subType": 23,
    "attrs": {
      "length": 5.0,
      "loadMin": 1.5,
      "loadMax": 4.0,
      "action": "中快",
      "power": null,
      "sections": 6.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 3,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 4,
      "castWeightMin": 0.003,
      "castWeightMax": 0.03
    }
  },
  {
    "id": 564,
    "name": "TeleFloat 650",
    "cls": "Rod",
    "subType": 23,
    "attrs": {
      "length": 6.5,
      "loadMin": 1.0,
      "loadMax": 2.67,
      "action": "中快",
      "power": null,
      "sections": 7.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 2.67,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 2.67,
      "castWeightMin": 0.004,
      "castWeightMax": 0.03
    }
  },
  {
    "id": 566,
    "name": "Caesar 700",
    "cls": "Rod",
    "subType": 23,
    "attrs": {
      "length": 7.0,
      "loadMin": 1.5,
      "loadMax": 4.5,
      "action": "中快",
      "power": null,
      "sections": 8.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 3.5,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 4.5,
      "castWeightMin": 0.003,
      "castWeightMax": 0.03
    }
  },
  {
    "id": 839,
    "name": "Troy 500",
    "cls": "Rod",
    "subType": 23,
    "attrs": {
      "length": 5.0,
      "loadMin": 1.0,
      "loadMax": 5.0,
      "action": "中快",
      "power": null,
      "sections": 5.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 3.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 5,
      "castWeightMin": 0.004,
      "castWeightMax": 0.03
    }
  },
  {
    "id": 841,
    "name": "Troy 700 SE",
    "cls": "Rod",
    "subType": 23,
    "attrs": {
      "length": 7.0,
      "loadMin": 1.5,
      "loadMax": 6.0,
      "action": "中快",
      "power": null,
      "sections": 7.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 6,
      "castWeightMin": 0.004,
      "castWeightMax": 0.04
    }
  },
  {
    "id": 474,
    "name": "OmniFloat 350",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.5,
      "loadMin": 1.5,
      "loadMax": 3.0,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 13.0
    },
    "hidden": {
      "curveTest": 2.5,
      "progressive": 1,
      "maxCastLength": 105,
      "maxLoad": 3,
      "castWeightMin": 0.006,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 585,
    "name": "Nero 330",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.3,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 2.9,
      "progressive": 1,
      "maxCastLength": 100,
      "maxLoad": 5,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 587,
    "name": "Nero 450",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 4.5,
      "loadMin": 2.5,
      "loadMax": 6.0,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 3.3,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 6,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 844,
    "name": "Fenix 390",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.9,
      "loadMin": 2.5,
      "loadMax": 9.0,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 15.0
    },
    "hidden": {
      "curveTest": 3.6,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 9,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1029,
    "name": "Fenix 350",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.5,
      "loadMin": 3.0,
      "loadMax": 8.0,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 3.2,
      "progressive": 1,
      "maxCastLength": 105,
      "maxLoad": 8,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1052,
    "name": "Brutus 330",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.3,
      "loadMin": 5.0,
      "loadMax": 15.5,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 6.5,
      "progressive": 1,
      "maxCastLength": 100,
      "maxLoad": 15.5,
      "castWeightMin": 0.01,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1192,
    "name": "OmniFloat 450 SE",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 4.5,
      "loadMin": 1.5,
      "loadMax": 3.5,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 2.75,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 3.5,
      "castWeightMin": 0.006,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1194,
    "name": "Brutus 330 SE",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.3,
      "loadMin": 5.0,
      "loadMax": 15.5,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 6.5,
      "progressive": 1,
      "maxCastLength": 100,
      "maxLoad": 15.5,
      "castWeightMin": 0.01,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1582,
    "name": "Ardix 340",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.4,
      "loadMin": 5.0,
      "loadMax": 13.5,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 5.5,
      "progressive": 1,
      "maxCastLength": 105,
      "maxLoad": 13.5,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 1583,
    "name": "Ardix 370",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.7,
      "loadMin": 4.5,
      "loadMax": 12.5,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 5,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 12.5,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 13400,
    "name": "Majesty™ 390",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.9,
      "loadMin": 12.0,
      "loadMax": 23.0,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 15.0
    },
    "hidden": {
      "curveTest": 12.6,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 23,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 13470,
    "name": "Majesty™ 350 SE",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.5,
      "loadMin": 14.0,
      "loadMax": 26.0,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 105,
      "maxLoad": 26,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 15880,
    "name": "SpellLauncher™ 290",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 2.9,
      "loadMin": 14.0,
      "loadMax": 29.0,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 105,
      "maxLoad": 29,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 15890,
    "name": "SpellLauncher™ 320",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.2,
      "loadMin": 15.0,
      "loadMax": 30.3,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 15.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 30.3,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 15910,
    "name": "SpellLauncher™ 320 SE",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 3.2,
      "loadMin": 15.0,
      "loadMax": 30.3,
      "action": "中快",
      "power": null,
      "sections": 3.0,
      "guides": 15.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 30.3,
      "castWeightMin": 0.005,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 28350,
    "name": "EquatorMatch™ 240",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 2.4,
      "loadMin": 12.0,
      "loadMax": 36.0,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 36,
      "castWeightMin": 0.01,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 28660,
    "name": "EquatorMatch™ 260 SE",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 2.6,
      "loadMin": 13.0,
      "loadMax": 38.0,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 38,
      "castWeightMin": 0.01,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 30486,
    "name": "Club-Series MagmaBlast™ 280",
    "cls": "Rod",
    "subType": 24,
    "attrs": {
      "length": 2.8,
      "loadMin": 14.0,
      "loadMax": 40.0,
      "action": "中等",
      "power": null,
      "sections": 3.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 85,
      "maxLoad": 40,
      "castWeightMin": 0.01,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 312,
    "name": "Argo 160",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.6,
      "loadMin": 2.5,
      "loadMax": 6.0,
      "lureWeightMin": 9.0,
      "lureWeightMax": 28.0,
      "action": "快",
      "power": "中软",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 3,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 6,
      "castWeightMin": 0.009,
      "castWeightMax": 0.028
    }
  },
  {
    "id": 313,
    "name": "FarCaster 190",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.9,
      "loadMin": 3.0,
      "loadMax": 7.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 42.0,
      "action": "快",
      "power": "中等",
      "sections": 1.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 7,
      "castWeightMin": 0.014,
      "castWeightMax": 0.042
    }
  },
  {
    "id": 595,
    "name": "ValueCast 200",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.0,
      "loadMin": 2.0,
      "loadMax": 4.0,
      "lureWeightMin": 7.0,
      "lureWeightMax": 25.0,
      "action": "中快",
      "power": "中软",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 1.9,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 4,
      "castWeightMin": 0.007,
      "castWeightMax": 0.025
    }
  },
  {
    "id": 597,
    "name": "Argo 190",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.9,
      "loadMin": 2.5,
      "loadMax": 6.0,
      "lureWeightMin": 9.0,
      "lureWeightMax": 28.0,
      "action": "快",
      "power": "中软",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 3.2,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 6,
      "castWeightMin": 0.009,
      "castWeightMax": 0.028
    }
  },
  {
    "id": 600,
    "name": "Jester 170",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.7,
      "loadMin": 2.0,
      "loadMax": 5.2,
      "lureWeightMin": 7.0,
      "lureWeightMax": 21.0,
      "action": "快",
      "power": "软",
      "sections": 1.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 2.3,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 5.2,
      "castWeightMin": 0.007,
      "castWeightMax": 0.021
    }
  },
  {
    "id": 603,
    "name": "FarCaster 230",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.3,
      "loadMin": 3.0,
      "loadMax": 7.5,
      "lureWeightMin": 14.0,
      "lureWeightMax": 42.0,
      "action": "快",
      "power": "中等",
      "sections": 1.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 7.5,
      "castWeightMin": 0.014,
      "castWeightMax": 0.042
    }
  },
  {
    "id": 604,
    "name": "FarCaster 260",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.6,
      "loadMin": 3.0,
      "loadMax": 8.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 42.0,
      "action": "快",
      "power": "中等",
      "sections": 1.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 8,
      "castWeightMin": 0.014,
      "castWeightMax": 0.042
    }
  },
  {
    "id": 832,
    "name": "GalaxyCast 140",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.4,
      "loadMin": 4.0,
      "loadMax": 14.0,
      "lureWeightMin": 25.0,
      "lureWeightMax": 70.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 5.0
    },
    "hidden": {
      "curveTest": 7.3,
      "progressive": 1,
      "maxCastLength": 45,
      "maxLoad": 14,
      "castWeightMin": 0.025,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 833,
    "name": "GalaxyCast 160",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.6,
      "loadMin": 5.0,
      "loadMax": 15.0,
      "lureWeightMin": 25.0,
      "lureWeightMax": 70.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 7.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 15,
      "castWeightMin": 0.025,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 834,
    "name": "GalaxyCast 180",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.8,
      "loadMin": 6.0,
      "loadMax": 16.0,
      "lureWeightMin": 25.0,
      "lureWeightMax": 70.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 9,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 16,
      "castWeightMin": 0.025,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 896,
    "name": "CosmoCast 160",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.6,
      "loadMin": 6.0,
      "loadMax": 22.0,
      "lureWeightMin": 28.0,
      "lureWeightMax": 85.0,
      "action": "慢",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 11,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 22,
      "castWeightMin": 0.028,
      "castWeightMax": 0.085
    }
  },
  {
    "id": 897,
    "name": "CosmoCast 190",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.9,
      "loadMin": 7.0,
      "loadMax": 23.0,
      "lureWeightMin": 28.0,
      "lureWeightMax": 85.0,
      "action": "慢",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 12,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 23,
      "castWeightMin": 0.028,
      "castWeightMax": 0.085
    }
  },
  {
    "id": 898,
    "name": "CosmoCast 220",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.2,
      "loadMin": 7.0,
      "loadMax": 25.0,
      "lureWeightMin": 28.0,
      "lureWeightMax": 85.0,
      "action": "慢",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 25,
      "castWeightMin": 0.028,
      "castWeightMax": 0.085
    }
  },
  {
    "id": 1212,
    "name": "GalaxyCast 180 SE",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.8,
      "loadMin": 6.0,
      "loadMax": 16.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 70.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 9,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 16,
      "castWeightMin": 0.024,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 1273,
    "name": "BassCaster 200",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.0,
      "loadMin": 3.0,
      "loadMax": 10.0,
      "lureWeightMin": 10.0,
      "lureWeightMax": 40.0,
      "action": "快",
      "power": "重",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 5,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 10,
      "castWeightMin": 0.01,
      "castWeightMax": 0.04
    }
  },
  {
    "id": 1275,
    "name": "BassCaster 240",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.4,
      "loadMin": 4.0,
      "loadMax": 11.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 45.0,
      "action": "快",
      "power": "重",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 5.5,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 11,
      "castWeightMin": 0.014,
      "castWeightMax": 0.045
    }
  },
  {
    "id": 1373,
    "name": "ValueCast 200 SE",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.0,
      "loadMin": 2.0,
      "loadMax": 4.0,
      "lureWeightMin": 7.0,
      "lureWeightMax": 25.0,
      "action": "中快",
      "power": "中软",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 1.9,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 4,
      "castWeightMin": 0.007,
      "castWeightMax": 0.025
    }
  },
  {
    "id": 1413,
    "name": "GalaxyCast™ 160 NE",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 1.6,
      "loadMin": 6.0,
      "loadMax": 20.0,
      "lureWeightMin": 25.0,
      "lureWeightMax": 70.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 7.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 20,
      "castWeightMin": 0.025,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 1414,
    "name": "BassCaster™ 220 NE",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.2,
      "loadMin": 3.5,
      "loadMax": 10.5,
      "lureWeightMin": 10.0,
      "lureWeightMax": 40.0,
      "action": "快",
      "power": "重",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 5.5,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 10.5,
      "castWeightMin": 0.01,
      "castWeightMax": 0.04
    }
  },
  {
    "id": 1476,
    "name": "FarCaster 260 SE",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.6,
      "loadMin": 3.0,
      "loadMax": 8.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 42.0,
      "action": "快",
      "power": "中等",
      "sections": 1.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 8,
      "castWeightMin": 0.014,
      "castWeightMax": 0.042
    }
  },
  {
    "id": 1477,
    "name": "CosmoCast 220 SE",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.2,
      "loadMin": 7.0,
      "loadMax": 25.0,
      "lureWeightMin": 28.0,
      "lureWeightMax": 85.0,
      "action": "慢",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 25,
      "castWeightMin": 0.028,
      "castWeightMax": 0.085
    }
  },
  {
    "id": 1660,
    "name": "AllRound 330",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 3.3,
      "loadMin": 1.5,
      "loadMax": 4.0,
      "action": "中等",
      "power": "中等",
      "sections": 3.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 2,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 4,
      "castWeightMin": 0.02,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 1661,
    "name": "AllRound 360",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 3.6,
      "loadMin": 1.5,
      "loadMax": 4.5,
      "action": "中等",
      "power": "中硬",
      "sections": 3.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 2.25,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 4.5,
      "castWeightMin": 0.03,
      "castWeightMax": 0.09
    }
  },
  {
    "id": 1662,
    "name": "AllRound 390",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 3.9,
      "loadMin": 1.5,
      "loadMax": 5.0,
      "action": "中等",
      "power": "重",
      "sections": 3.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 2.5,
      "progressive": 1,
      "maxCastLength": 120,
      "maxLoad": 5,
      "castWeightMin": 0.04,
      "castWeightMax": 0.12
    }
  },
  {
    "id": 1663,
    "name": "CreekPro 240",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 2.4,
      "loadMin": 1.0,
      "loadMax": 3.0,
      "action": "中快",
      "power": "软",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 2,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 3,
      "castWeightMin": 0.005,
      "castWeightMax": 0.035
    }
  },
  {
    "id": 1664,
    "name": "CreekPro 270",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 2.7,
      "loadMin": 1.0,
      "loadMax": 3.25,
      "action": "中快",
      "power": "软",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 2.15,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 3.25,
      "castWeightMin": 0.01,
      "castWeightMax": 0.04
    }
  },
  {
    "id": 1667,
    "name": "Big Alli 390",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 3.9,
      "loadMin": 3.0,
      "loadMax": 8.0,
      "action": "快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 6,
      "progressive": 1,
      "maxCastLength": 120,
      "maxLoad": 8,
      "castWeightMin": 0.07,
      "castWeightMax": 0.14
    }
  },
  {
    "id": 5220,
    "name": "Big Alli 420 SE",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 4.2,
      "loadMin": 3.0,
      "loadMax": 8.5,
      "action": "快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 6.35,
      "progressive": 1,
      "maxCastLength": 125,
      "maxLoad": 8.5,
      "castWeightMin": 0.08,
      "castWeightMax": 0.15
    }
  },
  {
    "id": 1671,
    "name": "Laker Pro 370",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 3.7,
      "loadMin": 2.0,
      "loadMax": 6.0,
      "action": "中快",
      "power": "中等",
      "sections": 3.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 120,
      "maxLoad": 6,
      "castWeightMin": 0.02,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 1672,
    "name": "Laker Pro 400",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 4.0,
      "loadMin": 2.0,
      "loadMax": 6.5,
      "action": "中快",
      "power": "中硬",
      "sections": 3.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 4.35,
      "progressive": 1,
      "maxCastLength": 125,
      "maxLoad": 6.5,
      "castWeightMin": 0.025,
      "castWeightMax": 0.085
    }
  },
  {
    "id": 1690,
    "name": "Mega Chuber 350",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 3.5,
      "loadMin": 5.0,
      "loadMax": 15.0,
      "castWeightMin": 65.0,
      "castWeightMax": 140.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 7.5,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 15,
      "castWeightMin": 0.065,
      "castWeightMax": 0.14
    }
  },
  {
    "id": 1691,
    "name": "Mega Chuber 375",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 3.75,
      "loadMin": 5.0,
      "loadMax": 16.0,
      "castWeightMin": 70.0,
      "castWeightMax": 155.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 8,
      "progressive": 1,
      "maxCastLength": 120,
      "maxLoad": 16,
      "castWeightMin": 0.07,
      "castWeightMax": 0.155
    }
  },
  {
    "id": 1692,
    "name": "Mega Chuber 400",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 4.0,
      "loadMin": 5.0,
      "loadMax": 17.0,
      "castWeightMin": 75.0,
      "castWeightMax": 175.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 9.5,
      "progressive": 1,
      "maxCastLength": 125,
      "maxLoad": 17,
      "castWeightMin": 0.075,
      "castWeightMax": 0.175
    }
  },
  {
    "id": 4510,
    "name": "Rivertex™ EхСast 300",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 3.0,
      "loadMin": 15.0,
      "loadMax": 30.0,
      "lureWeightMin": 45.0,
      "lureWeightMax": 100.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 15,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 30,
      "castWeightMin": 0.045,
      "castWeightMax": 0.1
    }
  },
  {
    "id": 4490,
    "name": "Rivertex™ EхСast 290",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.9,
      "loadMin": 14.0,
      "loadMax": 28.5,
      "lureWeightMin": 30.0,
      "lureWeightMax": 75.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 28.5,
      "castWeightMin": 0.03,
      "castWeightMax": 0.075
    }
  },
  {
    "id": 4500,
    "name": "Rivertex™ EхСast 280",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.8,
      "loadMin": 12.0,
      "loadMax": 27.0,
      "lureWeightMin": 15.0,
      "lureWeightMax": 50.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 15,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 27,
      "castWeightMin": 0.015,
      "castWeightMax": 0.05
    }
  },
  {
    "id": 4530,
    "name": "Cat Boxer 260",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 2.6,
      "loadMin": 7.0,
      "loadMax": 21.5,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 10.5,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 21.5,
      "castWeightMin": 0.16,
      "castWeightMax": 0.22
    }
  },
  {
    "id": 4520,
    "name": "Cat Boxer 240",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 2.4,
      "loadMin": 6.0,
      "loadMax": 19.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 9.5,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 19,
      "castWeightMin": 0.15,
      "castWeightMax": 0.2
    }
  },
  {
    "id": 4540,
    "name": "Cat Boxer 280",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 2.8,
      "loadMin": 8.0,
      "loadMax": 23.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 11.5,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 23,
      "castWeightMin": 0.18,
      "castWeightMax": 0.24
    }
  },
  {
    "id": 4550,
    "name": "Heavy Chaser 290",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 2.9,
      "loadMin": 9.0,
      "loadMax": 24.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 12.5,
      "progressive": 1,
      "maxCastLength": 85,
      "maxLoad": 24,
      "castWeightMin": 0.16,
      "castWeightMax": 0.23
    }
  },
  {
    "id": 4570,
    "name": "Heavy Chaser 310",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.1,
      "loadMin": 11.0,
      "loadMax": 27.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 14.5,
      "progressive": 1,
      "maxCastLength": 95,
      "maxLoad": 27,
      "castWeightMin": 0.18,
      "castWeightMax": 0.27
    }
  },
  {
    "id": 5200,
    "name": "AllRound 360 SE",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 3.6,
      "loadMin": 1.5,
      "loadMax": 4.5,
      "action": "中等",
      "power": "中硬",
      "sections": 3.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 2.25,
      "progressive": 1,
      "maxCastLength": 115,
      "maxLoad": 4.5,
      "castWeightMin": 0.03,
      "castWeightMax": 0.09
    }
  },
  {
    "id": 5210,
    "name": "Laker Pro 370 SE",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 3.7,
      "loadMin": 2.0,
      "loadMax": 6.0,
      "action": "中快",
      "power": "中等",
      "sections": 3.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 4,
      "progressive": 1,
      "maxCastLength": 120,
      "maxLoad": 6,
      "castWeightMin": 0.02,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 5230,
    "name": "Mega Chuber 375 SE",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 3.75,
      "loadMin": 5.0,
      "loadMax": 16.0,
      "castWeightMin": 70.0,
      "castWeightMax": 155.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 8,
      "progressive": 1,
      "maxCastLength": 120,
      "maxLoad": 16,
      "castWeightMin": 0.07,
      "castWeightMax": 0.155
    }
  },
  {
    "id": 5240,
    "name": "Cat Boxer 260 SE",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 2.6,
      "loadMin": 7.0,
      "loadMax": 21.5,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 10.5,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 21.5,
      "castWeightMin": 0.16,
      "castWeightMax": 0.22
    }
  },
  {
    "id": 5250,
    "name": "Heavy Chaser 300 SE",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.0,
      "loadMin": 10.0,
      "loadMax": 25.5,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 15.5,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 25.5,
      "castWeightMin": 0.17,
      "castWeightMax": 0.25
    }
  },
  {
    "id": 5260,
    "name": "Rivertex™ EхСast 290 SE",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.9,
      "loadMin": 14.0,
      "loadMax": 28.5,
      "lureWeightMin": 30.0,
      "lureWeightMax": 75.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 28.5,
      "castWeightMin": 0.03,
      "castWeightMax": 0.075
    }
  },
  {
    "id": 6560,
    "name": "Carp Ranger 330",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 3.3,
      "loadMin": 6.0,
      "loadMax": 18.5,
      "castWeightMin": 75.0,
      "castWeightMax": 170.0,
      "action": "中慢",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 9.25,
      "progressive": 1,
      "maxCastLength": 130,
      "maxLoad": 18.5,
      "castWeightMin": 0.075,
      "castWeightMax": 0.17
    }
  },
  {
    "id": 6570,
    "name": "Carp Ranger 360",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 3.6,
      "loadMin": 6.0,
      "loadMax": 20.0,
      "castWeightMin": 80.0,
      "castWeightMax": 185.0,
      "action": "中慢",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 10,
      "progressive": 1,
      "maxCastLength": 135,
      "maxLoad": 20,
      "castWeightMin": 0.08,
      "castWeightMax": 0.185
    }
  },
  {
    "id": 6660,
    "name": "Deep Horizon 380",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 3.8,
      "loadMin": 7.0,
      "loadMax": 22.5,
      "castWeightMin": 90.0,
      "castWeightMax": 190.0,
      "action": "中快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 15,
      "progressive": 1,
      "maxCastLength": 160,
      "maxLoad": 22.5,
      "castWeightMin": 0.09,
      "castWeightMax": 0.19
    }
  },
  {
    "id": 6670,
    "name": "Deep Horizon 400",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 4.0,
      "loadMin": 7.0,
      "loadMax": 24.5,
      "castWeightMin": 100.0,
      "castWeightMax": 200.0,
      "action": "中快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 16.35,
      "progressive": 1,
      "maxCastLength": 165,
      "maxLoad": 24.5,
      "castWeightMin": 0.1,
      "castWeightMax": 0.2
    }
  },
  {
    "id": 6720,
    "name": "Power Launcher Spod 375",
    "cls": "SpodRod",
    "subType": 130,
    "attrs": {
      "length": 3.75,
      "loadMin": 8.0,
      "loadMax": 21.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 10.5,
      "progressive": 1,
      "maxCastLength": 155,
      "maxLoad": 21,
      "castWeightMin": 0.11,
      "castWeightMax": 0.24
    }
  },
  {
    "id": 6730,
    "name": "Power Launcher Spod 385",
    "cls": "SpodRod",
    "subType": 130,
    "attrs": {
      "length": 3.85,
      "loadMin": 8.0,
      "loadMax": 22.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 11,
      "progressive": 1,
      "maxCastLength": 160,
      "maxLoad": 22,
      "castWeightMin": 0.125,
      "castWeightMax": 0.285
    }
  },
  {
    "id": 10450,
    "name": "Carp Ranger 360 SE",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 3.6,
      "loadMin": 6.0,
      "loadMax": 20.0,
      "castWeightMin": 80.0,
      "castWeightMax": 185.0,
      "action": "中慢",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 10,
      "progressive": 1,
      "maxCastLength": 135,
      "maxLoad": 20,
      "castWeightMin": 0.08,
      "castWeightMax": 0.185
    }
  },
  {
    "id": 10460,
    "name": "Deep Horizon 400 SE",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 4.0,
      "loadMin": 7.0,
      "loadMax": 24.5,
      "castWeightMin": 100.0,
      "castWeightMax": 200.0,
      "action": "中快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 16.35,
      "progressive": 1,
      "maxCastLength": 165,
      "maxLoad": 24.5,
      "castWeightMin": 0.1,
      "castWeightMax": 0.2
    }
  },
  {
    "id": 10470,
    "name": "Power Launcher Spod 375 SE",
    "cls": "SpodRod",
    "subType": 130,
    "attrs": {
      "length": 3.75,
      "loadMin": 8.0,
      "loadMax": 21.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 10.5,
      "progressive": 1,
      "maxCastLength": 155,
      "maxLoad": 21,
      "castWeightMin": 0.11,
      "castWeightMax": 0.24
    }
  },
  {
    "id": 11210,
    "name": "Bottom Sniper 360",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.6,
      "loadMin": 5.5,
      "loadMax": 16.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 8,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 16,
      "castWeightMin": 0.11,
      "castWeightMax": 0.23
    }
  },
  {
    "id": 11220,
    "name": "Bottom Sniper 330 SE",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.3,
      "loadMin": 5.0,
      "loadMax": 15.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 7.5,
      "progressive": 1,
      "maxCastLength": 105,
      "maxLoad": 15,
      "castWeightMin": 0.1,
      "castWeightMax": 0.21
    }
  },
  {
    "id": 13380,
    "name": "SharpCaster™ 200",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.0,
      "loadMin": 15.0,
      "loadMax": 36.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 70.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 36,
      "castWeightMin": 0.024,
      "castWeightMax": 0.071
    }
  },
  {
    "id": 13390,
    "name": "SharpCaster™ 220",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.2,
      "loadMin": 13.0,
      "loadMax": 30.0,
      "lureWeightMin": 18.0,
      "lureWeightMax": 56.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 12,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 30,
      "castWeightMin": 0.018,
      "castWeightMax": 0.056
    }
  },
  {
    "id": 13480,
    "name": "SharpCaster™ 210 SE",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.1,
      "loadMin": 14.0,
      "loadMax": 33.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 70.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 33,
      "castWeightMin": 0.024,
      "castWeightMax": 0.07
    }
  },
  {
    "id": 15960,
    "name": "La Cazadora™ 280",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 2.8,
      "loadMin": 15.0,
      "loadMax": 29.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 11.0
    },
    "hidden": {
      "curveTest": 15,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 29,
      "castWeightMin": 0.16,
      "castWeightMax": 0.25
    }
  },
  {
    "id": 15970,
    "name": "La Cazadora™ 310",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.1,
      "loadMin": 16.0,
      "loadMax": 31.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 16.5,
      "progressive": 1,
      "maxCastLength": 85,
      "maxLoad": 31,
      "castWeightMin": 0.17,
      "castWeightMax": 0.27
    }
  },
  {
    "id": 15980,
    "name": "La Cazadora™ 340",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.4,
      "loadMin": 17.0,
      "loadMax": 33.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 13.0
    },
    "hidden": {
      "curveTest": 17,
      "progressive": 1,
      "maxCastLength": 90,
      "maxLoad": 33,
      "castWeightMin": 0.18,
      "castWeightMax": 0.29
    }
  },
  {
    "id": 15990,
    "name": "La Cazadora™ 310 SE",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.1,
      "loadMin": 16.0,
      "loadMax": 31.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 12.0
    },
    "hidden": {
      "curveTest": 16.5,
      "progressive": 1,
      "maxCastLength": 85,
      "maxLoad": 31,
      "castWeightMin": 0.17,
      "castWeightMax": 0.27
    }
  },
  {
    "id": 16390,
    "name": "TropiCana™ 230 SE",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.3,
      "loadMin": 16.0,
      "loadMax": 40.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 90.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 40,
      "castWeightMin": 0.024,
      "castWeightMax": 0.09
    }
  },
  {
    "id": 16400,
    "name": "TropiCana™ 230",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.3,
      "loadMin": 16.0,
      "loadMax": 40.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 90.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 40,
      "castWeightMin": 0.024,
      "castWeightMax": 0.09
    }
  },
  {
    "id": 29040,
    "name": "Mokonzi™ 390",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.9,
      "loadMin": 18.0,
      "loadMax": 37.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 125,
      "maxLoad": 37,
      "castWeightMin": 0.17,
      "castWeightMax": 0.28
    }
  },
  {
    "id": 29050,
    "name": "Mokonzi™ 420",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 4.2,
      "loadMin": 17.0,
      "loadMax": 35.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 17,
      "progressive": 1,
      "maxCastLength": 140,
      "maxLoad": 35,
      "castWeightMin": 0.17,
      "castWeightMax": 0.28
    }
  },
  {
    "id": 29060,
    "name": "Mokonzi™ 390 SE",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.9,
      "loadMin": 18.0,
      "loadMax": 37.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 125,
      "maxLoad": 37,
      "castWeightMin": 0.17,
      "castWeightMax": 0.28
    }
  },
  {
    "id": 30484,
    "name": "Club-Series ProTactic™ 220",
    "cls": "Rod",
    "subType": 26,
    "attrs": {
      "length": 2.2,
      "loadMin": 17.0,
      "loadMax": 42.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 100.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 42,
      "castWeightMin": 0.024,
      "castWeightMax": 0.1
    }
  },
  {
    "id": 30488,
    "name": "Club-Series ImpactTitan™ 360",
    "cls": "BottomRod",
    "subType": 28,
    "attrs": {
      "length": 3.6,
      "loadMin": 19.0,
      "loadMax": 39.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 14.0
    },
    "hidden": {
      "curveTest": 19,
      "progressive": 1,
      "maxCastLength": 110,
      "maxLoad": 39,
      "castWeightMin": 0.18,
      "castWeightMax": 0.29
    }
  },
  {
    "id": 30490,
    "name": "Club-Series Infinite Abyss 420",
    "cls": "Rod",
    "subType": 129,
    "attrs": {
      "length": 4.2,
      "loadMin": 7.0,
      "loadMax": 26.5,
      "castWeightMin": 110.0,
      "castWeightMax": 230.0,
      "action": "快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 17.65,
      "progressive": 1,
      "maxCastLength": 170,
      "maxLoad": 26.5,
      "castWeightMin": 0.11,
      "castWeightMax": 0.23
    }
  },
  {
    "id": 30493,
    "name": "Club-Series ProPulse Spod 385",
    "cls": "SpodRod",
    "subType": 130,
    "attrs": {
      "length": 3.85,
      "loadMin": 8.0,
      "loadMax": 22.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 11,
      "progressive": 1,
      "maxCastLength": 160,
      "maxLoad": 22,
      "castWeightMin": 0.125,
      "castWeightMax": 0.285
    }
  },
  {
    "id": 30495,
    "name": "Club-Series ZenMaster™ Pro 450",
    "cls": "FeederRod",
    "subType": 27,
    "attrs": {
      "length": 4.5,
      "loadMin": 3.0,
      "loadMax": 9.0,
      "action": "快",
      "power": "超硬",
      "sections": 3.0,
      "guides": 13.0
    },
    "hidden": {
      "curveTest": 6.75,
      "progressive": 1,
      "maxCastLength": 130,
      "maxLoad": 9,
      "castWeightMin": 0.085,
      "castWeightMax": 0.17
    }
  },
  {
    "id": 31007,
    "name": "Kōdo Tatsu Umi Pro 190",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.9,
      "loadMin": 18.0,
      "loadMax": 55.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 144.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 55,
      "castWeightMin": 0.014,
      "castWeightMax": 0.144
    }
  },
  {
    "id": 31008,
    "name": "Tri-Flex Graphite 170",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.7,
      "loadMin": 21.5,
      "loadMax": 60.0,
      "lureWeightMin": 48.0,
      "lureWeightMax": 166.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 21.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 60,
      "castWeightMin": 0.048,
      "castWeightMax": 0.166
    }
  },
  {
    "id": 31009,
    "name": "MaxFlow X-treme 150",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.5,
      "loadMin": 16.0,
      "loadMax": 73.0,
      "lureWeightMin": 72.0,
      "lureWeightMax": 168.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 26.5,
      "progressive": 1,
      "maxCastLength": 45,
      "maxLoad": 73,
      "castWeightMin": 0.072,
      "castWeightMax": 0.168
    }
  },
  {
    "id": 31010,
    "name": "Ocean Fury 165",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.65,
      "loadMin": 30.0,
      "loadMax": 88.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 168.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 30.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 88,
      "castWeightMin": 0.024,
      "castWeightMax": 0.168
    }
  },
  {
    "id": 31011,
    "name": "ReefRider Max 155",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.55,
      "loadMin": 27.5,
      "loadMax": 74.0,
      "lureWeightMin": 36.0,
      "lureWeightMax": 200.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 27.5,
      "progressive": 1,
      "maxCastLength": 45,
      "maxLoad": 74,
      "castWeightMin": 0.036,
      "castWeightMax": 0.2
    }
  },
  {
    "id": 31014,
    "name": "AquaStrike FJ 160",
    "cls": "Rod",
    "subType": 176,
    "attrs": {
      "length": 1.6,
      "loadMin": 32.0,
      "loadMax": 74.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 32,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 74,
      "castWeightMin": 0.1,
      "castWeightMax": 0.5
    }
  },
  {
    "id": 31019,
    "name": "Kōdo Tatsu Umi 200 Pro",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 2.0,
      "loadMin": 18.0,
      "loadMax": 52.5,
      "lureWeightMin": 14.0,
      "lureWeightMax": 144.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 52.5,
      "castWeightMin": 0.014,
      "castWeightMax": 0.144
    }
  },
  {
    "id": 31020,
    "name": "Kōdo Tatsu Umi 200 Pro SE",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 2.0,
      "loadMin": 18.0,
      "loadMax": 52.5,
      "lureWeightMin": 14.0,
      "lureWeightMax": 144.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 52.5,
      "castWeightMin": 0.014,
      "castWeightMax": 0.144
    }
  },
  {
    "id": 31021,
    "name": "Kōdo Tatsu Umi 210 Pro",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 2.1,
      "loadMin": 18.0,
      "loadMax": 50.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 144.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 18,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 50,
      "castWeightMin": 0.014,
      "castWeightMax": 0.144
    }
  },
  {
    "id": 31023,
    "name": "Tri-Flex Graphite 180 SE",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.8,
      "loadMin": 21.5,
      "loadMax": 58.0,
      "lureWeightMin": 48.0,
      "lureWeightMax": 166.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 21.5,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 58,
      "castWeightMin": 0.048,
      "castWeightMax": 0.166
    }
  },
  {
    "id": 31024,
    "name": "Tri-Flex Graphite 190",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.9,
      "loadMin": 21.5,
      "loadMax": 56.0,
      "lureWeightMin": 48.0,
      "lureWeightMax": 166.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 21.5,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 56,
      "castWeightMin": 0.048,
      "castWeightMax": 0.166
    }
  },
  {
    "id": 31025,
    "name": "MaxFlow X-treme 165",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.65,
      "loadMin": 16.0,
      "loadMax": 70.0,
      "lureWeightMin": 72.0,
      "lureWeightMax": 168.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 26.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 70,
      "castWeightMin": 0.072,
      "castWeightMax": 0.168
    }
  },
  {
    "id": 31026,
    "name": "MaxFlow X-treme 165 SE",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.65,
      "loadMin": 16.0,
      "loadMax": 70.0,
      "lureWeightMin": 72.0,
      "lureWeightMax": 168.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 26.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 70,
      "castWeightMin": 0.072,
      "castWeightMax": 0.168
    }
  },
  {
    "id": 31027,
    "name": "MaxFlow X-treme 180",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.8,
      "loadMin": 16.0,
      "loadMax": 67.0,
      "lureWeightMin": 72.0,
      "lureWeightMax": 168.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 26.5,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 67,
      "castWeightMin": 0.072,
      "castWeightMax": 0.168
    }
  },
  {
    "id": 31028,
    "name": "Ocean Fury 170",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.7,
      "loadMin": 30.0,
      "loadMax": 84.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 168.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 30.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 84,
      "castWeightMin": 0.024,
      "castWeightMax": 0.168
    }
  },
  {
    "id": 31029,
    "name": "Ocean Fury 170 SE",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.7,
      "loadMin": 30.0,
      "loadMax": 84.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 168.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 30.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 84,
      "castWeightMin": 0.024,
      "castWeightMax": 0.168
    }
  },
  {
    "id": 31030,
    "name": "Ocean Fury 175",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.75,
      "loadMin": 30.0,
      "loadMax": 80.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 168.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 30.5,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 80,
      "castWeightMin": 0.024,
      "castWeightMax": 0.168
    }
  },
  {
    "id": 31032,
    "name": "ReefRider 165 Max SE",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.65,
      "loadMin": 27.5,
      "loadMax": 72.5,
      "lureWeightMin": 36.0,
      "lureWeightMax": 200.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 27.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 72.5,
      "castWeightMin": 0.036,
      "castWeightMax": 0.2
    }
  },
  {
    "id": 31033,
    "name": "ReefRider 175 Max",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.75,
      "loadMin": 27.5,
      "loadMax": 69.0,
      "lureWeightMin": 36.0,
      "lureWeightMax": 200.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 27.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 69,
      "castWeightMin": 0.036,
      "castWeightMax": 0.2
    }
  },
  {
    "id": 31034,
    "name": "Ryōshi Kaito HJ 160",
    "cls": "Rod",
    "subType": 176,
    "attrs": {
      "length": 1.6,
      "loadMin": 37.5,
      "loadMax": 88.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 37.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 88,
      "castWeightMin": 0.15,
      "castWeightMax": 0.75
    }
  },
  {
    "id": 31035,
    "name": "Ryōshi Kaito HJ 160 SE",
    "cls": "Rod",
    "subType": 176,
    "attrs": {
      "length": 1.6,
      "loadMin": 37.5,
      "loadMax": 88.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 37.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 88,
      "castWeightMin": 0.15,
      "castWeightMax": 0.75
    }
  },
  {
    "id": 31036,
    "name": "Ryōshi Kaito HJ 165",
    "cls": "Rod",
    "subType": 176,
    "attrs": {
      "length": 1.65,
      "loadMin": 37.5,
      "loadMax": 85.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 37.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 85,
      "castWeightMin": 0.1,
      "castWeightMax": 0.6
    }
  },
  {
    "id": 31037,
    "name": "AquaStrike FJ 170",
    "cls": "Rod",
    "subType": 176,
    "attrs": {
      "length": 1.7,
      "loadMin": 32.0,
      "loadMax": 72.5,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 32,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 72.5,
      "castWeightMin": 0.1,
      "castWeightMax": 0.5
    }
  },
  {
    "id": 31038,
    "name": "AquaStrike FJ 170 SE",
    "cls": "Rod",
    "subType": 176,
    "attrs": {
      "length": 1.7,
      "loadMin": 32.0,
      "loadMax": 72.5,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 32,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 72.5,
      "castWeightMin": 0.1,
      "castWeightMax": 0.5
    }
  },
  {
    "id": 31041,
    "name": "Kōdo Kyatchā 220 SE",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 2.2,
      "loadMin": 25.0,
      "loadMax": 67.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 112.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 25,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 67,
      "castWeightMin": 0.014,
      "castWeightMax": 0.112
    }
  },
  {
    "id": 31042,
    "name": "Kōdo Kyatchā 230",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 2.3,
      "loadMin": 25.0,
      "loadMax": 65.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 112.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 10.0
    },
    "hidden": {
      "curveTest": 25,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 65,
      "castWeightMin": 0.014,
      "castWeightMax": 0.112
    }
  },
  {
    "id": 31091,
    "name": "Torii Dai-Kichi 180",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.8,
      "loadMin": 15.0,
      "loadMax": 47.0,
      "lureWeightMin": 10.0,
      "lureWeightMax": 100.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 15,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 47,
      "castWeightMin": 0.01,
      "castWeightMax": 0.1
    }
  },
  {
    "id": 31094,
    "name": "Torii Dai-Kichi 200",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 2.0,
      "loadMin": 13.0,
      "loadMax": 44.0,
      "lureWeightMin": 10.0,
      "lureWeightMax": 80.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 13,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 44,
      "castWeightMin": 0.01,
      "castWeightMax": 0.08
    }
  },
  {
    "id": 31095,
    "name": "Torii Dai-Kichi 190 SE",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.9,
      "loadMin": 14.0,
      "loadMax": 45.5,
      "lureWeightMin": 10.0,
      "lureWeightMax": 90.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 14,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 45.5,
      "castWeightMin": 0.01,
      "castWeightMax": 0.09
    }
  },
  {
    "id": 31362,
    "name": "Kōdo Kage 160",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.6,
      "loadMin": 55.0,
      "loadMax": 110.0,
      "lureWeightMin": 80.0,
      "lureWeightMax": 475.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 5.0
    },
    "hidden": {
      "curveTest": 50.5,
      "progressive": 1,
      "maxCastLength": 35,
      "maxLoad": 110,
      "castWeightMin": 0.08,
      "castWeightMax": 0.475
    }
  },
  {
    "id": 31363,
    "name": "Kōdo Kage 165",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.65,
      "loadMin": 55.0,
      "loadMax": 105.0,
      "lureWeightMin": 80.0,
      "lureWeightMax": 450.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 5.0
    },
    "hidden": {
      "curveTest": 50.5,
      "progressive": 1,
      "maxCastLength": 40,
      "maxLoad": 105,
      "castWeightMin": 0.08,
      "castWeightMax": 0.45
    }
  },
  {
    "id": 31364,
    "name": "Kōdo Kage 160 SE",
    "cls": "Rod",
    "subType": 174,
    "attrs": {
      "length": 1.6,
      "loadMin": 55.0,
      "loadMax": 110.0,
      "lureWeightMin": 80.0,
      "lureWeightMax": 475.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 5.0
    },
    "hidden": {
      "curveTest": 50.5,
      "progressive": 1,
      "maxCastLength": 40,
      "maxLoad": 110,
      "castWeightMin": 0.08,
      "castWeightMax": 0.475
    }
  },
  {
    "id": 31365,
    "name": "MizuJigu 165",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.65,
      "loadMin": 40.0,
      "loadMax": 95.0,
      "lureWeightMin": 50.0,
      "lureWeightMax": 350.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 40.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 95,
      "castWeightMin": 0.05,
      "castWeightMax": 0.35
    }
  },
  {
    "id": 31366,
    "name": "MizuJigu 170",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.7,
      "loadMin": 40.0,
      "loadMax": 90.0,
      "lureWeightMin": 50.0,
      "lureWeightMax": 350.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 40.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 90,
      "castWeightMin": 0.05,
      "castWeightMax": 0.35
    }
  },
  {
    "id": 31367,
    "name": "MizuJigu 175",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.75,
      "loadMin": 40.0,
      "loadMax": 85.0,
      "lureWeightMin": 50.0,
      "lureWeightMax": 350.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 5.0
    },
    "hidden": {
      "curveTest": 40.5,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 85,
      "castWeightMin": 0.05,
      "castWeightMax": 0.35
    }
  },
  {
    "id": 31368,
    "name": "MizuJigu 170 SE",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.7,
      "loadMin": 40.0,
      "loadMax": 90.0,
      "lureWeightMin": 50.0,
      "lureWeightMax": 350.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 40.5,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 90,
      "castWeightMin": 0.05,
      "castWeightMax": 0.35
    }
  },
  {
    "id": 31370,
    "name": "BreakwaterX 270",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 2.7,
      "loadMin": 30.0,
      "loadMax": 75.0,
      "lureWeightMin": 18.0,
      "lureWeightMax": 154.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 30,
      "progressive": 1,
      "maxCastLength": 95,
      "maxLoad": 75,
      "castWeightMin": 0.018,
      "castWeightMax": 0.154
    }
  },
  {
    "id": 31371,
    "name": "BreakwaterX 280",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 2.8,
      "loadMin": 30.0,
      "loadMax": 70.0,
      "lureWeightMin": 14.0,
      "lureWeightMax": 140.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 30,
      "progressive": 1,
      "maxCastLength": 100,
      "maxLoad": 70,
      "castWeightMin": 0.014,
      "castWeightMax": 0.14
    }
  },
  {
    "id": 31372,
    "name": "BreakwaterX 270 SE",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 2.7,
      "loadMin": 30.0,
      "loadMax": 77.0,
      "lureWeightMin": 18.0,
      "lureWeightMax": 154.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 32,
      "progressive": 1,
      "maxCastLength": 100,
      "maxLoad": 77,
      "castWeightMin": 0.018,
      "castWeightMax": 0.154
    }
  },
  {
    "id": 31374,
    "name": "KarasuTōha 190",
    "cls": "Rod",
    "subType": 168,
    "attrs": {
      "length": 1.9,
      "loadMin": 70.0,
      "loadMax": 100.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 55.5,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 100,
      "castWeightMin": 0.2,
      "castWeightMax": 1.05
    }
  },
  {
    "id": 31375,
    "name": "KarasuTōha 200",
    "cls": "Rod",
    "subType": 168,
    "attrs": {
      "length": 2.0,
      "loadMin": 65.0,
      "loadMax": 93.5,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 55.5,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 93.5,
      "castWeightMin": 0.2,
      "castWeightMax": 1
    }
  },
  {
    "id": 31376,
    "name": "KarasuTōha 190 SE",
    "cls": "Rod",
    "subType": 168,
    "attrs": {
      "length": 1.9,
      "loadMin": 70.0,
      "loadMax": 100.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 55.5,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 100,
      "castWeightMin": 0.2,
      "castWeightMax": 1.05
    }
  },
  {
    "id": 31377,
    "name": "Commander 260",
    "cls": "Rod",
    "subType": 168,
    "attrs": {
      "length": 2.6,
      "loadMin": 55.0,
      "loadMax": 95.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 55.5,
      "progressive": 1,
      "maxCastLength": 120,
      "maxLoad": 95,
      "castWeightMin": 0.05,
      "castWeightMax": 0.5
    }
  },
  {
    "id": 31378,
    "name": "Commander 270",
    "cls": "Rod",
    "subType": 168,
    "attrs": {
      "length": 2.7,
      "loadMin": 55.0,
      "loadMax": 90.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 55.5,
      "progressive": 1,
      "maxCastLength": 125,
      "maxLoad": 90,
      "castWeightMin": 0.05,
      "castWeightMax": 0.45
    }
  },
  {
    "id": 31379,
    "name": "Commander 280",
    "cls": "Rod",
    "subType": 168,
    "attrs": {
      "length": 2.8,
      "loadMin": 55.0,
      "loadMax": 85.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 55.5,
      "progressive": 1,
      "maxCastLength": 130,
      "maxLoad": 85,
      "castWeightMin": 0.05,
      "castWeightMax": 0.4
    }
  },
  {
    "id": 31380,
    "name": "Commander 270 SE",
    "cls": "Rod",
    "subType": 168,
    "attrs": {
      "length": 2.7,
      "loadMin": 55.0,
      "loadMax": 90.0,
      "action": "中等",
      "power": "超硬",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 55.5,
      "progressive": 1,
      "maxCastLength": 125,
      "maxLoad": 90,
      "castWeightMin": 0.05,
      "castWeightMax": 0.45
    }
  },
  {
    "id": 31864,
    "name": "PulseWave™ 165",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 1.65,
      "loadMin": 85.0,
      "loadMax": 150.0,
      "action": "中等",
      "power": "超重",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 35.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 150,
      "castWeightMin": 0.2,
      "castWeightMax": 1.5
    }
  },
  {
    "id": 31865,
    "name": "PulseWave™ 170",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 1.7,
      "loadMin": 80.0,
      "loadMax": 145.0,
      "action": "中等",
      "power": "超重",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 34.5,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 145,
      "castWeightMin": 0.2,
      "castWeightMax": 1.4
    }
  },
  {
    "id": 31866,
    "name": "PulseWave™ 175",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 1.75,
      "loadMin": 75.0,
      "loadMax": 140.0,
      "action": "中等",
      "power": "超重",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 33.5,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 140,
      "castWeightMin": 0.2,
      "castWeightMax": 1.3
    }
  },
  {
    "id": 31867,
    "name": "PulseWave™ 170 SE",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 1.7,
      "loadMin": 80.0,
      "loadMax": 145.0,
      "action": "中等",
      "power": "超重",
      "sections": 2.0,
      "guides": 7.0
    },
    "hidden": {
      "curveTest": 34.5,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 145,
      "castWeightMin": 0.2,
      "castWeightMax": 1.4
    }
  },
  {
    "id": 31868,
    "name": "Chillarc™ 175",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 1.75,
      "loadMin": 65.0,
      "loadMax": 119.0,
      "action": "快",
      "power": "超重",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 27.5,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 119,
      "castWeightMin": 0.15,
      "castWeightMax": 1.25
    }
  },
  {
    "id": 31869,
    "name": "Chillarc™ 180",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 1.8,
      "loadMin": 65.0,
      "loadMax": 112.0,
      "action": "快",
      "power": "超重",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 26.5,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 112,
      "castWeightMin": 0.15,
      "castWeightMax": 1.2
    }
  },
  {
    "id": 31870,
    "name": "Chillarc™ 185",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 1.85,
      "loadMin": 65.0,
      "loadMax": 107.0,
      "action": "快",
      "power": "超重",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 26,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 107,
      "castWeightMin": 0.15,
      "castWeightMax": 1.15
    }
  },
  {
    "id": 31871,
    "name": "Chillarc™ 180 SE",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 1.8,
      "loadMin": 65.0,
      "loadMax": 112.0,
      "action": "快",
      "power": "超重",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 26.5,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 112,
      "castWeightMin": 0.15,
      "castWeightMax": 1.2
    }
  },
  {
    "id": 31872,
    "name": "Sigma F™ 190 NE",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 1.9,
      "loadMin": 35.0,
      "loadMax": 85.0,
      "action": "快",
      "power": "超重",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 25,
      "progressive": 1,
      "maxCastLength": 70,
      "maxLoad": 85,
      "castWeightMin": 0.1,
      "castWeightMax": 0.75
    }
  },
  {
    "id": 31873,
    "name": "Sigma F™ 200 NE",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 2.0,
      "loadMin": 35.0,
      "loadMax": 80.0,
      "action": "快",
      "power": "超重",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 24.5,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 80,
      "castWeightMin": 0.1,
      "castWeightMax": 0.7
    }
  },
  {
    "id": 31874,
    "name": "Sigma F™ 210 NE",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 2.1,
      "loadMin": 35.0,
      "loadMax": 75.0,
      "action": "快",
      "power": "超重",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 24,
      "progressive": 1,
      "maxCastLength": 80,
      "maxLoad": 75,
      "castWeightMin": 0.1,
      "castWeightMax": 0.65
    }
  },
  {
    "id": 31875,
    "name": "Sigma F™ 200 NE SE",
    "cls": "Rod",
    "subType": 197,
    "attrs": {
      "length": 2.0,
      "loadMin": 35.0,
      "loadMax": 80.0,
      "action": "快",
      "power": "超重",
      "sections": 2.0,
      "guides": 9.0
    },
    "hidden": {
      "curveTest": 24.5,
      "progressive": 1,
      "maxCastLength": 75,
      "maxLoad": 80,
      "castWeightMin": 0.1,
      "castWeightMax": 0.7
    }
  },
  {
    "id": 31876,
    "name": "Asgard™ 150",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.5,
      "loadMin": 60.0,
      "loadMax": 130.0,
      "lureWeightMin": 100.0,
      "lureWeightMax": 750.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 25.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 130,
      "castWeightMin": 0.1,
      "castWeightMax": 0.75
    }
  },
  {
    "id": 31877,
    "name": "Asgard™ 155",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.55,
      "loadMin": 60.0,
      "loadMax": 123.0,
      "lureWeightMin": 95.0,
      "lureWeightMax": 725.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 25.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 123,
      "castWeightMin": 0.095,
      "castWeightMax": 0.725
    }
  },
  {
    "id": 31878,
    "name": "Asgard™ 160",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.6,
      "loadMin": 60.0,
      "loadMax": 116.0,
      "lureWeightMin": 75.0,
      "lureWeightMax": 700.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 25.5,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 116,
      "castWeightMin": 0.075,
      "castWeightMax": 0.7
    }
  },
  {
    "id": 31879,
    "name": "Asgard™ 155 SE",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.55,
      "loadMin": 60.0,
      "loadMax": 123.0,
      "lureWeightMin": 95.0,
      "lureWeightMax": 725.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 6.0
    },
    "hidden": {
      "curveTest": 25.5,
      "progressive": 1,
      "maxCastLength": 50,
      "maxLoad": 123,
      "castWeightMin": 0.095,
      "castWeightMax": 0.725
    }
  },
  {
    "id": 31880,
    "name": "Midgard™ 160",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.6,
      "loadMin": 30.0,
      "loadMax": 65.0,
      "lureWeightMin": 24.0,
      "lureWeightMax": 250.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 12,
      "progressive": 1,
      "maxCastLength": 55,
      "maxLoad": 65,
      "castWeightMin": 0.024,
      "castWeightMax": 0.25
    }
  },
  {
    "id": 31881,
    "name": "Midgard™ 170",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.7,
      "loadMin": 30.0,
      "loadMax": 62.0,
      "lureWeightMin": 20.0,
      "lureWeightMax": 220.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 12,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 62,
      "castWeightMin": 0.02,
      "castWeightMax": 0.22
    }
  },
  {
    "id": 31882,
    "name": "Midgard™ 180",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.8,
      "loadMin": 27.0,
      "loadMax": 59.0,
      "lureWeightMin": 15.0,
      "lureWeightMax": 200.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 12,
      "progressive": 1,
      "maxCastLength": 65,
      "maxLoad": 59,
      "castWeightMin": 0.015,
      "castWeightMax": 0.2
    }
  },
  {
    "id": 31883,
    "name": "Midgard™ 170 SE",
    "cls": "Rod",
    "subType": 175,
    "attrs": {
      "length": 1.7,
      "loadMin": 30.0,
      "loadMax": 62.0,
      "lureWeightMin": 20.0,
      "lureWeightMax": 220.0,
      "action": "快",
      "power": "超硬",
      "sections": 2.0,
      "guides": 8.0
    },
    "hidden": {
      "curveTest": 12,
      "progressive": 1,
      "maxCastLength": 60,
      "maxLoad": 62,
      "castWeightMin": 0.02,
      "castWeightMax": 0.22
    }
  },
  {
    "id": 256,
    "name": "MiniSpin 1200",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 1.55,
      "retrieveSpeed": 60.0,
      "lineCapacity": "单丝线0.12/120，编织线0.12/120",
      "bearings": "2+1",
      "weight": 250.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.6,
      "castFriction": 0.9,
      "backlashProb": 0.005,
      "maxLoad": 1.55,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 259,
    "name": "CallistoXS 1000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.3,
      "maxDrag": 2.2,
      "retrieveSpeed": 60.0,
      "lineCapacity": "单丝线0.12/100，编织线0.12/100",
      "bearings": "2+1",
      "weight": 225.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 5.3,
      "speed": 0.6,
      "castFriction": 0.95,
      "backlashProb": 0.005,
      "maxLoad": 2.2,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 261,
    "name": "CallistoXS 1400",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.3,
      "maxDrag": 2.6,
      "retrieveSpeed": 60.0,
      "lineCapacity": "单丝线0.12/120，编织线0.12/120",
      "bearings": "2+1",
      "weight": 275.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 5.3,
      "speed": 0.6,
      "castFriction": 0.95,
      "backlashProb": 0.005,
      "maxLoad": 2.6,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 262,
    "name": "CallistoXSR 1000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.8,
      "maxDrag": 1.45,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.12/100，编织线0.12/100",
      "bearings": "2+1",
      "weight": 225.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.8,
      "speed": 0.7,
      "castFriction": 0.95,
      "backlashProb": 0.005,
      "maxLoad": 1.45,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 263,
    "name": "CallistoXSR 1400",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.8,
      "maxDrag": 2.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.18/75，编织线0.15/95",
      "bearings": "2+1",
      "weight": 275.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.8,
      "speed": 0.7,
      "castFriction": 0.95,
      "backlashProb": 0.005,
      "maxLoad": 2,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 265,
    "name": "EspiraSlim 2500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.4,
      "maxDrag": 2.9,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.25/100，编织线0.2/125",
      "bearings": "12+1",
      "weight": 200.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.4,
      "speed": 0.8,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 2.9,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 358,
    "name": "WinCast 1500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 2.25,
      "retrieveSpeed": 60.0,
      "lineCapacity": "单丝线0.18/80，编织线0.15/100",
      "bearings": "3+1",
      "weight": 300.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.6,
      "castFriction": 0.9,
      "backlashProb": 0.005,
      "maxLoad": 2.25,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 359,
    "name": "WinCast 2500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 2.9,
      "retrieveSpeed": 60.0,
      "lineCapacity": "单丝线0.25/100，编织线0.2/125",
      "bearings": "3+1",
      "weight": 310.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.6,
      "castFriction": 0.9,
      "backlashProb": 0.005,
      "maxLoad": 2.9,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 360,
    "name": "InspireCast 2000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 1.6,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.2/100，编织线0.2/100",
      "bearings": "4",
      "weight": 280.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 0.7,
      "castFriction": 0.9,
      "backlashProb": 0.005,
      "maxLoad": 1.6,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 361,
    "name": "InspireCast 3000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 2.9,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "4",
      "weight": 310.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 0.7,
      "castFriction": 0.9,
      "backlashProb": 0.005,
      "maxLoad": 2.9,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 366,
    "name": "Callisto MG 2500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 3.5,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.25/100，编织线0.2/125",
      "bearings": "4+1",
      "weight": 280.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 0.95,
      "backlashProb": 0.0025,
      "maxLoad": 3.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 367,
    "name": "Callisto MG 3000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 4.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "4+1",
      "weight": 310.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 0.95,
      "backlashProb": 0.0025,
      "maxLoad": 4,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 372,
    "name": "Prima 2000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 4.0,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.2/100，编织线0.2/100",
      "bearings": "14+1",
      "weight": 215.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 0.8,
      "castFriction": 1.05,
      "backlashProb": 0.005,
      "maxLoad": 4,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 373,
    "name": "Prima 2500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 4.0,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.25/100，编织线0.2/125",
      "bearings": "14+1",
      "weight": 215.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 0.8,
      "castFriction": 1.05,
      "backlashProb": 0.005,
      "maxLoad": 4,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 374,
    "name": "Prima 3000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 4.0,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "14+1",
      "weight": 300.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 0.8,
      "castFriction": 1.05,
      "backlashProb": 0.005,
      "maxLoad": 4,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 375,
    "name": "Prima 3500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 4.5,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.3/120，编织线0.23/160",
      "bearings": "14+1",
      "weight": 300.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 0.8,
      "castFriction": 1.05,
      "backlashProb": 0.005,
      "maxLoad": 4.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 376,
    "name": "EspiraML 2000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 5.5,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.2/100，编织线0.2/100",
      "bearings": "7+1",
      "weight": 235.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 5.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 377,
    "name": "EspiraML 2500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 5.5,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.25/100，编织线0.2/125",
      "bearings": "7+1",
      "weight": 225.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 5.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 378,
    "name": "EspiraML 3000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 5.5,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "7+1",
      "weight": 325.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 5.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 379,
    "name": "EspiraML 3500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 6.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/120，编织线0.23/160",
      "bearings": "7+1",
      "weight": 325.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 6,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 380,
    "name": "FatBoySpin 4000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 7.0,
      "retrieveSpeed": 75.0,
      "lineCapacity": "单丝线0.4/100，编织线0.28/135",
      "bearings": "7+1",
      "weight": 340.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.75,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 7,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 381,
    "name": "FatBoySpin 5000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 8.0,
      "retrieveSpeed": 75.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "7+1",
      "weight": 400.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.75,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 8,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 697,
    "name": "LineGlider 5000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 11.0,
      "retrieveSpeed": 75.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "9+1",
      "weight": 430.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.75,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 11,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 698,
    "name": "LineGlider 6000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 12.0,
      "retrieveSpeed": 75.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "9+1",
      "weight": 480.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.75,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 12,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 823,
    "name": "EspiraMLR 2000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 5.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.2/100，编织线0.2/100",
      "bearings": "8+1",
      "weight": 245.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 1.1,
      "backlashProb": 0.0075,
      "maxLoad": 5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 824,
    "name": "EspiraMLR 2500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 5.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.25/100，编织线0.2/125",
      "bearings": "8+1",
      "weight": 250.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 1.1,
      "backlashProb": 0.0075,
      "maxLoad": 5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 827,
    "name": "Exterminator 4500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 7.5,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.4/110，编织线0.28/145",
      "bearings": "8+1",
      "weight": 350.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.8,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 7.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 828,
    "name": "Exterminator 5500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.6,
      "maxDrag": 8.5,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.5/110，编织线0.28/180",
      "bearings": "8+1",
      "weight": 410.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.6,
      "speed": 0.8,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 8.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 905,
    "name": "Hornet Swarm 4000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.0,
      "maxDrag": 9.0,
      "retrieveSpeed": 90.0,
      "lineCapacity": "单丝线0.4/100，编织线0.28/135",
      "bearings": "9+1",
      "weight": 330.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5,
      "speed": 0.9,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 9,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 906,
    "name": "Hornet Swarm 5000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.0,
      "maxDrag": 9.5,
      "retrieveSpeed": 90.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "9+1",
      "weight": 365.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5,
      "speed": 0.9,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 9.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1054,
    "name": "EspiraDoublePunch 4500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.5,
      "maxDrag": 11.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.4/110，编织线0.28/145",
      "bearings": "9+1",
      "weight": 335.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.5,
      "speed": 0.7,
      "castFriction": 1.1,
      "backlashProb": 0.008,
      "maxLoad": 11,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1055,
    "name": "EspiraDoublePunch 5500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.5,
      "maxDrag": 12.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.5/110，编织线0.28/180",
      "bearings": "9+1",
      "weight": 355.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.5,
      "speed": 0.7,
      "castFriction": 1.1,
      "backlashProb": 0.008,
      "maxLoad": 12,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1056,
    "name": "EspiraDoublePunch 6500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.5,
      "maxDrag": 13.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.5/130，编织线0.28/215",
      "bearings": "9+1",
      "weight": 385.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.5,
      "speed": 0.7,
      "castFriction": 1.1,
      "backlashProb": 0.008,
      "maxLoad": 13,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1200,
    "name": "Prima 3500 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 5.0,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.3/120，编织线0.23/160",
      "bearings": "14+1",
      "weight": 300.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 0.8,
      "castFriction": 1.05,
      "backlashProb": 0.005,
      "maxLoad": 5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1202,
    "name": "EspiraDoublePunch 5500 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.5,
      "maxDrag": 12.0,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.5/110，编织线0.28/180",
      "bearings": "9+1",
      "weight": 355.0,
      "dragType": "后",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.5,
      "speed": 0.7,
      "castFriction": 1.1,
      "backlashProb": 0.008,
      "maxLoad": 12,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1332,
    "name": "ThunderSpin® 5000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.4,
      "maxDrag": 17.0,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "12+1",
      "weight": 355.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.4,
      "speed": 0.8,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 17,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1474,
    "name": "ThunderSpin® 5500 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.4,
      "maxDrag": 19.0,
      "retrieveSpeed": 80.0,
      "lineCapacity": "单丝线0.5/110，编织线0.28/180",
      "bearings": "12+1",
      "weight": 375.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.4,
      "speed": 0.8,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 19,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1471,
    "name": "InspireCast 3000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 2.9,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "4",
      "weight": 325.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 0.7,
      "castFriction": 0.9,
      "backlashProb": 0.005,
      "maxLoad": 2.9,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1472,
    "name": "EspiraML 3000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 5.5,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "7+1",
      "weight": 325.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 0.7,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 5.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1473,
    "name": "Hornet Swarm 5000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.0,
      "maxDrag": 9.5,
      "retrieveSpeed": 90.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "9+1",
      "weight": 365.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5,
      "speed": 0.9,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 9.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1675,
    "name": "FeederForcer 4000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.8,
      "maxDrag": 3.85,
      "retrieveSpeed": 75.0,
      "lineCapacity": "单丝线0.4/100，编织线0.28/135",
      "bearings": "4+1",
      "weight": 506.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.8,
      "speed": 0.75,
      "castFriction": 0.95,
      "backlashProb": 0.005,
      "maxLoad": 3.85,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1676,
    "name": "FeederForcer 5000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.8,
      "maxDrag": 4.3,
      "retrieveSpeed": 78.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "4+1",
      "weight": 515.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.8,
      "speed": 0.78,
      "castFriction": 0.95,
      "backlashProb": 0.005,
      "maxLoad": 4.3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1677,
    "name": "FeederForcer 6000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.8,
      "maxDrag": 4.75,
      "retrieveSpeed": 81.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "4+1",
      "weight": 524.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.8,
      "speed": 0.81,
      "castFriction": 0.95,
      "backlashProb": 0.005,
      "maxLoad": 4.76,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1681,
    "name": "Big River 5000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.0,
      "maxDrag": 7.7,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "7+1",
      "weight": 520.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6,
      "speed": 1.1,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 7.7,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1684,
    "name": "Breamer 4000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 5.7,
      "retrieveSpeed": 88.0,
      "lineCapacity": "单丝线0.4/100，编织线0.28/135",
      "bearings": "7+1",
      "weight": 422.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.88,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 5.7,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1686,
    "name": "Breamer 5000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 6.35,
      "retrieveSpeed": 98.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "7+1",
      "weight": 440.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.98,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 6.35,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1688,
    "name": "Mega Tank 7000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 15.4,
      "retrieveSpeed": 108.0,
      "lineCapacity": "单丝线0.6/120，编织线0.3/215",
      "bearings": "11+1",
      "weight": 776.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.08,
      "castFriction": 1.2,
      "backlashProb": 0.01,
      "maxLoad": 15.4,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1689,
    "name": "Mega Tank 8000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 16.3,
      "retrieveSpeed": 116.0,
      "lineCapacity": "单丝线0.7/115，编织线0.32/250",
      "bearings": "11+1",
      "weight": 800.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.16,
      "castFriction": 1.2,
      "backlashProb": 0.01,
      "maxLoad": 16.31,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 4380,
    "name": "Ambusher 9000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.0,
      "maxDrag": 22.5,
      "retrieveSpeed": 90.0,
      "lineCapacity": "单丝线0.5/180，编织线0.28/320",
      "bearings": "11+1",
      "weight": 800.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5,
      "speed": 0.9,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 22.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 4390,
    "name": "Ambusher 9500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.0,
      "maxDrag": 24.0,
      "retrieveSpeed": 90.0,
      "lineCapacity": "单丝线0.5/190，编织线0.28/330",
      "bearings": "11+1",
      "weight": 800.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5,
      "speed": 0.9,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 24,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 5270,
    "name": "CrucianHunter 3500 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.9,
      "maxDrag": 3.25,
      "retrieveSpeed": 70.0,
      "lineCapacity": "单丝线0.3/120，编织线0.23/160",
      "bearings": "5+1",
      "weight": 355.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.9,
      "speed": 0.7,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 3.25,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 5280,
    "name": "FeederForcer 5000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.8,
      "maxDrag": 4.3,
      "retrieveSpeed": 78.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "4+1",
      "weight": 515.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.8,
      "speed": 0.78,
      "castFriction": 0.95,
      "backlashProb": 0.005,
      "maxLoad": 4.3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 5290,
    "name": "Breamer 4500 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 5.9,
      "retrieveSpeed": 93.0,
      "lineCapacity": "单丝线0.4/110，编织线0.28/145",
      "bearings": "7+1",
      "weight": 431.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.93,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 5.9,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 5300,
    "name": "Big River 6000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.0,
      "maxDrag": 8.15,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "7+1",
      "weight": 545.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6,
      "speed": 1.2,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 8.15,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 5310,
    "name": "Mega Tank 7000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 15.4,
      "retrieveSpeed": 108.0,
      "lineCapacity": "单丝线0.6/120，编织线0.3/215",
      "bearings": "11+1",
      "weight": 776.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.08,
      "castFriction": 1.2,
      "backlashProb": 0.01,
      "maxLoad": 15.4,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 5320,
    "name": "Ambusher 9000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.0,
      "maxDrag": 22.5,
      "retrieveSpeed": 90.0,
      "lineCapacity": "单丝线0.5/180，编织线0.28/320",
      "bearings": "11+1",
      "weight": 800.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5,
      "speed": 0.9,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 22.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 6230,
    "name": "Kraken 7000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 18.15,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线0.6/120，编织线0.3/215",
      "bearings": "10+1",
      "weight": 605.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 1,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 18.15,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 10480,
    "name": "Kraken 8000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.7,
      "maxDrag": 19.65,
      "retrieveSpeed": 107.0,
      "lineCapacity": "单丝线0.7/115，编织线0.32/250",
      "bearings": "10+1",
      "weight": 622.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.7,
      "speed": 1.07,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 19.65,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 10490,
    "name": "Leviathan 9000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.3,
      "maxDrag": 24.2,
      "retrieveSpeed": 106.0,
      "lineCapacity": "单丝线0.5/180，编织线0.28/320",
      "bearings": "9+3",
      "weight": 680.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.3,
      "speed": 1.06,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 24.2,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 10500,
    "name": "Griffon Spod 9000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.2,
      "maxDrag": 20.5,
      "retrieveSpeed": 150.0,
      "lineCapacity": "单丝线0.5/180，编织线0.28/320",
      "bearings": "6",
      "weight": 685.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.2,
      "speed": 1.5,
      "castFriction": 1.15,
      "backlashProb": 0.005,
      "maxLoad": 20.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13230,
    "name": "ExcelSpinner™ 6000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 29.5,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "11+1",
      "weight": 420.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 1,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 29.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13240,
    "name": "ExcelSpinner™ 5000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 26.5,
      "retrieveSpeed": 95.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "11+1",
      "weight": 400.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.95,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 26.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13250,
    "name": "ExcelSpinner™ 4000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 24.5,
      "retrieveSpeed": 90.0,
      "lineCapacity": "单丝线0.4/100，编织线0.28/135",
      "bearings": "11+1",
      "weight": 390.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.9,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 24.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13300,
    "name": "Empress™ 5000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 20.0,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "10+1",
      "weight": 520.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.1,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 20,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13430,
    "name": "ExcelSpinner™ 5000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 26.5,
      "retrieveSpeed": 95.0,
      "lineCapacity": "单丝线0.5/100，编织线0.28/170",
      "bearings": "11+1",
      "weight": 400.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.95,
      "castFriction": 1,
      "backlashProb": 0.005,
      "maxLoad": 26.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13440,
    "name": "Empress™ 7000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 25.2,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.6/120，编织线0.3/215",
      "bearings": "10+1",
      "weight": 560.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.2,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 25.2,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 15200,
    "name": "Selva Star 6000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 30.0,
      "retrieveSpeed": 88.0,
      "lineCapacity": "单丝线0.5/120，编织线0.28/205",
      "bearings": "7+1",
      "weight": 622.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.88,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 30,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 15210,
    "name": "Selva Star 7000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 31.65,
      "retrieveSpeed": 88.0,
      "lineCapacity": "单丝线0.6/120，编织线0.3/215",
      "bearings": "7+1",
      "weight": 640.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.88,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 31.65,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 15220,
    "name": "Selva Star 8000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 33.3,
      "retrieveSpeed": 88.0,
      "lineCapacity": "单丝线0.7/115，编织线0.32/250",
      "bearings": "7+1",
      "weight": 680.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.88,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 33.3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 15610,
    "name": "Selva Star 7500 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 32.0,
      "retrieveSpeed": 88.0,
      "lineCapacity": "单丝线0.6/128，编织线0.3/230",
      "bearings": "7+1",
      "weight": 422.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 0.88,
      "castFriction": 1.1,
      "backlashProb": 0.005,
      "maxLoad": 32,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 15920,
    "name": "MatchCatch™ 7000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 28.0,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.6/120，编织线0.3/215",
      "bearings": "10+1",
      "weight": 540.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.1,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 28,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 15930,
    "name": "MatchCatch™ 8000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 29.3,
      "retrieveSpeed": 115.0,
      "lineCapacity": "单丝线0.7/115，编织线0.3/266",
      "bearings": "10+1",
      "weight": 560.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.15,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 29.3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 15950,
    "name": "MatchCatch™ 8000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.1,
      "maxDrag": 29.3,
      "retrieveSpeed": 115.0,
      "lineCapacity": "单丝线0.7/115，编织线0.3/266",
      "bearings": "10+1",
      "weight": 560.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.1,
      "speed": 1.15,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 29.3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 16000,
    "name": "Torbellino™ 9000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.3,
      "maxDrag": 28.5,
      "retrieveSpeed": 105.0,
      "lineCapacity": "单丝线0.5/120，编织线0.3/300",
      "bearings": "9+3",
      "weight": 707.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.3,
      "speed": 1.05,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 28.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 16030,
    "name": "Torbellino™ 10000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.3,
      "maxDrag": 30.3,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.55/180，编织线0.32/310",
      "bearings": "9+3",
      "weight": 714.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.3,
      "speed": 1.1,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 30.3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 28320,
    "name": "L'impulsion™ 12000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.6,
      "maxDrag": 37.0,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.8/123，编织线0.32/343",
      "bearings": "11+3",
      "weight": 740.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.6,
      "speed": 1.2,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 37,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 28330,
    "name": "L'impulsion™ 11000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.6,
      "maxDrag": 35.0,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.8/123，编织线0.32/343",
      "bearings": "11+3",
      "weight": 720.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.6,
      "speed": 1.2,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 35,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 28340,
    "name": "L'impulsion™ 13000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.6,
      "maxDrag": 39.0,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.8/123，编织线0.32/343",
      "bearings": "11+3",
      "weight": 760.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.6,
      "speed": 1.2,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 39,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 28640,
    "name": "GiantSpin™ 9000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 43.0,
      "retrieveSpeed": 115.0,
      "lineCapacity": "单丝线0.5/120，编织线0.3/300",
      "bearings": "12+1",
      "weight": 590.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 1.15,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 43,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 28650,
    "name": "L'impulsion™ 12000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.6,
      "maxDrag": 37.0,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.8/123，编织线0.32/343",
      "bearings": "11+3",
      "weight": 740.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.6,
      "speed": 1.2,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 37,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 29080,
    "name": "Fileur™ 11000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 36.0,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.85/131，编织线0.35/318",
      "bearings": "10+1",
      "weight": 580.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 1.1,
      "castFriction": 1.1,
      "backlashProb": 0.01,
      "maxLoad": 36,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 29090,
    "name": "Fileur™ 12000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 34.0,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.85/141，编织线0.35/342",
      "bearings": "10+1",
      "weight": 590.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 1.1,
      "castFriction": 1.1,
      "backlashProb": 0.01,
      "maxLoad": 34,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 29100,
    "name": "Fileur™ 11000 SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 36.0,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.85/131，编织线0.35/318",
      "bearings": "10+1",
      "weight": 580.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 1.1,
      "castFriction": 1.1,
      "backlashProb": 0.01,
      "maxLoad": 36,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 16020,
    "name": "Torbellino™ 11000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.3,
      "maxDrag": 32.0,
      "retrieveSpeed": 115.0,
      "lineCapacity": "单丝线0.8/123，编织线0.32/343",
      "bearings": "9+3",
      "weight": 719.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.3,
      "speed": 1.15,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 32,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30288,
    "name": "Ultimate Roller 2500S",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.0,
      "maxDrag": 22.5,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线0.25/100，编织线0.2/125",
      "bearings": "12+1",
      "weight": 215.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6,
      "speed": 1,
      "castFriction": 1.05,
      "backlashProb": 0.005,
      "maxLoad": 22.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30290,
    "name": "Ultimate Roller 3500S",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.0,
      "maxDrag": 25.5,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线0.3/120，编织线0.23/160",
      "bearings": "12+1",
      "weight": 235.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6,
      "speed": 1,
      "castFriction": 1.05,
      "backlashProb": 0.005,
      "maxLoad": 25.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30291,
    "name": "Ultimate Roller 3000S SE",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.0,
      "maxDrag": 24.0,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线0.3/100，编织线0.23/135",
      "bearings": "12+1",
      "weight": 225.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6,
      "speed": 1,
      "castFriction": 1.05,
      "backlashProb": 0.005,
      "maxLoad": 24,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30483,
    "name": "Club-Series QuantumSpeed™ 10000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.5,
      "maxDrag": 45.0,
      "retrieveSpeed": 115.0,
      "lineCapacity": "单丝线0.55/180，编织线0.32/310",
      "bearings": "12+1",
      "weight": 610.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.5,
      "speed": 1.15,
      "castFriction": 1,
      "backlashProb": 0.01,
      "maxLoad": 45,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30487,
    "name": "Club-Series FireStorm™ 13000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.6,
      "maxDrag": 39.0,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线0.8/123，编织线0.32/343",
      "bearings": "11+3",
      "weight": 760.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 5.6,
      "speed": 1.2,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 39,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30489,
    "name": "Club-Series HeroThrust™ 10000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 5.2,
      "maxDrag": 38.0,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.85/123，编织线0.35/300",
      "bearings": "10+1",
      "weight": 570.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 5.2,
      "speed": 1.1,
      "castFriction": 1.1,
      "backlashProb": 0.01,
      "maxLoad": 38,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30491,
    "name": "Club-Series Carpzilla 10000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 4.3,
      "maxDrag": 26.2,
      "retrieveSpeed": 110.0,
      "lineCapacity": "单丝线0.55/180，编织线0.32/310",
      "bearings": "9+3",
      "weight": 705.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 4.3,
      "speed": 1.1,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 26.2,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30494,
    "name": "Club-Series HyperSpod Max™ 10000",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.2,
      "maxDrag": 21.5,
      "retrieveSpeed": 155.0,
      "lineCapacity": "单丝线0.55/180，编织线0.32/310",
      "bearings": "6",
      "weight": 710.0,
      "dragType": "前",
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.2,
      "speed": 1.55,
      "castFriction": 1.15,
      "backlashProb": 0.005,
      "maxLoad": 21.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30496,
    "name": "Club-Series ImpulseSwift 6500",
    "cls": "Reel",
    "subType": 30,
    "attrs": {
      "gearRatio": 6.0,
      "maxDrag": 8.6,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线0.5/130，编织线0.28/215",
      "bearings": "7+1",
      "weight": 555.0,
      "dragType": "前",
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6,
      "speed": 1.25,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 8.61,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 257,
    "name": "Fellix 500",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 7.6,
      "maxDrag": 2.8,
      "retrieveSpeed": 50.0,
      "bearings": "5+1",
      "weight": 115.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 7.6,
      "speed": 0.5,
      "castFriction": 0.6,
      "backlashProb": 0.02,
      "maxLoad": 2.8,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 316,
    "name": "LowDex 1000 S",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 3.0,
      "retrieveSpeed": 60.0,
      "bearings": "4+1",
      "weight": 140.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 0.6,
      "castFriction": 0.8,
      "backlashProb": 0.02,
      "maxLoad": 3,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 351,
    "name": "LowDex 1500 P",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.6,
      "maxDrag": 3.5,
      "retrieveSpeed": 50.0,
      "bearings": "4+1",
      "weight": 140.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.6,
      "speed": 0.5,
      "castFriction": 0.8,
      "backlashProb": 0.02,
      "maxLoad": 3.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 354,
    "name": "Attorney 2000 S",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 7.3,
      "maxDrag": 3.5,
      "retrieveSpeed": 80.0,
      "bearings": "6+1",
      "weight": 225.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 7.3,
      "speed": 0.8,
      "castFriction": 0.9,
      "backlashProb": 0.02,
      "maxLoad": 3.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 356,
    "name": "Attorney 2000 P",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.4,
      "maxDrag": 4.0,
      "retrieveSpeed": 70.0,
      "bearings": "5+1",
      "weight": 225.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.4,
      "speed": 0.7,
      "castFriction": 0.9,
      "backlashProb": 0.02,
      "maxLoad": 4,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 382,
    "name": "LowDexMG 1000 S",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 4.0,
      "retrieveSpeed": 65.0,
      "bearings": "9+1",
      "weight": 125.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 0.65,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 4,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 383,
    "name": "LowDexMG 1500 S",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 4.7,
      "retrieveSpeed": 65.0,
      "bearings": "9+1",
      "weight": 125.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 0.65,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 4.7,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 384,
    "name": "LowDexMG 1000 P",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 4.8,
      "retrieveSpeed": 55.0,
      "bearings": "9+1",
      "weight": 125.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.55,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 4.8,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 385,
    "name": "LowDexMG 1500 P",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 5.5,
      "retrieveSpeed": 55.0,
      "bearings": "9+1",
      "weight": 140.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.55,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 5.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 387,
    "name": "Counsellor 3000 S",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 7.2,
      "maxDrag": 9.5,
      "retrieveSpeed": 80.0,
      "bearings": "11+1",
      "weight": 240.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.2,
      "speed": 0.8,
      "castFriction": 0.95,
      "backlashProb": 0.01,
      "maxLoad": 9.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 389,
    "name": "Counsellor 3000 P",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.2,
      "maxDrag": 10.0,
      "retrieveSpeed": 70.0,
      "bearings": "10+1",
      "weight": 240.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.2,
      "speed": 0.7,
      "castFriction": 0.95,
      "backlashProb": 0.01,
      "maxLoad": 10,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 390,
    "name": "Counsellor 3500 P",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.2,
      "maxDrag": 10.5,
      "retrieveSpeed": 75.0,
      "bearings": "10+1",
      "weight": 260.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.2,
      "speed": 0.75,
      "castFriction": 0.95,
      "backlashProb": 0.01,
      "maxLoad": 10.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 398,
    "name": "Helios 2000 S",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 5.8,
      "maxDrag": 7.0,
      "retrieveSpeed": 55.0,
      "bearings": "4+1",
      "weight": 270.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 5.8,
      "speed": 0.55,
      "castFriction": 0.9,
      "backlashProb": 0.02,
      "maxLoad": 7,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 399,
    "name": "Helios 3000 S",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 5.8,
      "maxDrag": 8.5,
      "retrieveSpeed": 55.0,
      "bearings": "4+1",
      "weight": 300.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 5.8,
      "speed": 0.55,
      "castFriction": 0.9,
      "backlashProb": 0.02,
      "maxLoad": 8.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 400,
    "name": "Helios 2000 P",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 4.2,
      "maxDrag": 7.5,
      "retrieveSpeed": 50.0,
      "bearings": "3+1",
      "weight": 255.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.2,
      "speed": 0.5,
      "castFriction": 0.9,
      "backlashProb": 0.02,
      "maxLoad": 7.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 401,
    "name": "Helios 3000 P",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 4.2,
      "maxDrag": 9.0,
      "retrieveSpeed": 50.0,
      "bearings": "3+1",
      "weight": 280.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 4.2,
      "speed": 0.5,
      "castFriction": 0.9,
      "backlashProb": 0.02,
      "maxLoad": 9,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 402,
    "name": "VorteX 4000",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.3,
      "maxDrag": 11.0,
      "retrieveSpeed": 80.0,
      "bearings": "3+1",
      "weight": 280.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.3,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 11,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 403,
    "name": "VorteX 5000",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.3,
      "maxDrag": 12.0,
      "retrieveSpeed": 80.0,
      "bearings": "3+1",
      "weight": 300.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.3,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 12,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 404,
    "name": "VorteX 6000",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.3,
      "maxDrag": 14.0,
      "retrieveSpeed": 80.0,
      "bearings": "3+1",
      "weight": 310.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.3,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 14,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 405,
    "name": "VorteX 7000",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.3,
      "maxDrag": 15.0,
      "retrieveSpeed": 80.0,
      "bearings": "3+1",
      "weight": 325.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.3,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 15,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 902,
    "name": "Cyclone 4500",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 16.0,
      "retrieveSpeed": 80.0,
      "bearings": "5+1",
      "weight": 335.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 16,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 903,
    "name": "Cyclone 5500",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 20.0,
      "retrieveSpeed": 80.0,
      "bearings": "5+1",
      "weight": 350.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 20,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 904,
    "name": "Cyclone 6500",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 22.0,
      "retrieveSpeed": 80.0,
      "bearings": "5+1",
      "weight": 365.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 22,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1207,
    "name": "LowDex 1500 P SE",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.6,
      "maxDrag": 3.5,
      "retrieveSpeed": 50.0,
      "bearings": "4+1",
      "weight": 140.0,
      "dragType": null,
      "dragSections": 6.0
    },
    "hidden": {
      "ratio": 6.6,
      "speed": 0.5,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 3.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1208,
    "name": "VorteX 7000 SE",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.3,
      "maxDrag": 15.0,
      "retrieveSpeed": 80.0,
      "bearings": "3+1",
      "weight": 325.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.3,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 15,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1478,
    "name": "Helios 2000 P SE",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 4.2,
      "maxDrag": 7.5,
      "retrieveSpeed": 50.0,
      "bearings": "3+1",
      "weight": 255.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 4.2,
      "speed": 0.5,
      "castFriction": 0.9,
      "backlashProb": 0.02,
      "maxLoad": 7.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 1479,
    "name": "Cyclone 6500 SE",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 22.0,
      "retrieveSpeed": 80.0,
      "bearings": "5+1",
      "weight": 365.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 22,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 4400,
    "name": "Rivertex™ Tornado 6500",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 26.5,
      "retrieveSpeed": 80.0,
      "bearings": "5+1",
      "weight": 350.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 26.5,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 4410,
    "name": "Rivertex™ Tornado 7000",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 28.0,
      "retrieveSpeed": 80.0,
      "bearings": "5+1",
      "weight": 350.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 28,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 5330,
    "name": "Rivertex™ Tornado 7000 SE",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 28.0,
      "retrieveSpeed": 80.0,
      "bearings": "5+1",
      "weight": 350.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.8,
      "castFriction": 0.85,
      "backlashProb": 0.02,
      "maxLoad": 28,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13320,
    "name": "PowerGrab™ 7000",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 32.0,
      "retrieveSpeed": 95.0,
      "bearings": "7+1",
      "weight": 470.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.95,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 32,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13330,
    "name": "PowerGrab™ 6500",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 29.0,
      "retrieveSpeed": 95.0,
      "bearings": "7+1",
      "weight": 450.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.95,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 29,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 13450,
    "name": "PowerGrab™ 7000 SE",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.5,
      "maxDrag": 32.0,
      "retrieveSpeed": 95.0,
      "bearings": "7+1",
      "weight": 470.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.5,
      "speed": 0.95,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 32,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 16300,
    "name": "Bailarina 7500 SE",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.7,
      "maxDrag": 38.0,
      "retrieveSpeed": 110.0,
      "bearings": "9+1",
      "weight": 560.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.7,
      "speed": 1.1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 38,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 16320,
    "name": "Bailarina 7000",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.7,
      "maxDrag": 36.0,
      "retrieveSpeed": 110.0,
      "bearings": "9+1",
      "weight": 550.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.7,
      "speed": 1.1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 36,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 16330,
    "name": "Bailarina 7500",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.7,
      "maxDrag": 38.0,
      "retrieveSpeed": 110.0,
      "bearings": "9+1",
      "weight": 560.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.7,
      "speed": 1.1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 38,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 30485,
    "name": "Club-Series TurboTwist 8000",
    "cls": "Reel",
    "subType": 32,
    "attrs": {
      "gearRatio": 6.7,
      "maxDrag": 40.0,
      "retrieveSpeed": 110.0,
      "bearings": "9+1",
      "weight": 570.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 6.7,
      "speed": 1.1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 40,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 31017,
    "name": "Tsunami Koiru 14000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 64.0,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线0.9/355、编织线0.4/790",
      "bearings": "12+1",
      "weight": 755.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.25,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 64,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31044,
    "name": "Tsunami Koiru 15000 SE",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 66.0,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线0.95/345、编织线0.41/800",
      "bearings": "12+1",
      "weight": 757.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.25,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 66,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31387,
    "name": "Tengu Kai 18000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 97.5,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线1.00/370、编织线0.42/900",
      "bearings": "11+1",
      "weight": 677.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 97.5,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31388,
    "name": "Tengu Kai 16000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 92.5,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线1.0/330、编织线0.42/800",
      "bearings": "11+1",
      "weight": 677.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 92.5,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31390,
    "name": "Tengu Kai 18000 SE",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 97.5,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线1.00/370、编织线0.42/900",
      "bearings": "11+1",
      "weight": 677.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 1.25,
      "backlashProb": 0.0075,
      "maxLoad": 97.5,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31391,
    "name": "JigokuTen 18000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.9,
      "maxDrag": 94.0,
      "retrieveSpeed": 130.0,
      "lineCapacity": "单丝线1.00/370、编织线0.42/900",
      "bearings": "10+1",
      "weight": 616.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.9,
      "speed": 1.3,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 94,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31392,
    "name": "JigokuTen 16000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.9,
      "maxDrag": 89.0,
      "retrieveSpeed": 130.0,
      "lineCapacity": "单丝线1.0/330、编织线0.42/800",
      "bearings": "10+1",
      "weight": 616.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.9,
      "speed": 1.3,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 89,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31393,
    "name": "JigokuTen 14000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.9,
      "maxDrag": 84.0,
      "retrieveSpeed": 130.0,
      "lineCapacity": "单丝线0.9/355、编织线0.4/790",
      "bearings": "10+1",
      "weight": 616.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.9,
      "speed": 1.3,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 84,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31394,
    "name": "JigokuTen 16000 SE",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.9,
      "maxDrag": 89.0,
      "retrieveSpeed": 130.0,
      "lineCapacity": "单丝线1.0/330、编织线0.42/800",
      "bearings": "10+1",
      "weight": 616.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.9,
      "speed": 1.3,
      "castFriction": 1.25,
      "backlashProb": 0.0075,
      "maxLoad": 89,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31395,
    "name": "BossCast 22000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 94.0,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线1.2/390、编织线0.46/1040",
      "bearings": "10",
      "weight": 605.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 94,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31396,
    "name": "BossCast 20000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 89.0,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线1.2/360、编织线0.46/950",
      "bearings": "10",
      "weight": 605.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 89,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31397,
    "name": "BossCast 18000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 84.0,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线1.00/370、编织线0.42/900",
      "bearings": "10",
      "weight": 605.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 84,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31398,
    "name": "BossCast 20000 SE",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 89.0,
      "retrieveSpeed": 100.0,
      "lineCapacity": "单丝线1.2/360、编织线0.46/950",
      "bearings": "10",
      "weight": 605.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1,
      "castFriction": 1.25,
      "backlashProb": 0.0075,
      "maxLoad": 89,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31401,
    "name": "XCurrent 10000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 73.0,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线0.85/315、编织线0.35/770",
      "bearings": "10+3",
      "weight": 710.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.25,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 73,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 31402,
    "name": "XCurrent 8000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 69.0,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线0.55/320、编织线0.32/560",
      "bearings": "10+3",
      "weight": 710.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.25,
      "castFriction": 1.25,
      "backlashProb": 0.01,
      "maxLoad": 69,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 31403,
    "name": "XCurrent 10000 SE",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 75.0,
      "retrieveSpeed": 125.0,
      "lineCapacity": "单丝线0.85/315、编织线0.35/770",
      "bearings": "10+3",
      "weight": 710.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.25,
      "castFriction": 1.3,
      "backlashProb": 0.01,
      "maxLoad": 75,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 31896,
    "name": "Ragnarök™ 22000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.8,
      "maxDrag": 115.0,
      "retrieveSpeed": 130.0,
      "lineCapacity": "单丝线1.2/390、编织线0.46/1040",
      "bearings": "14",
      "weight": 755.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.8,
      "speed": 1.3,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 115,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31897,
    "name": "Ragnarök™ 24000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.8,
      "maxDrag": 122.0,
      "retrieveSpeed": 130.0,
      "lineCapacity": "单丝线1.3/400、编织线0.51/1019",
      "bearings": "14",
      "weight": 775.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.8,
      "speed": 1.3,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 122,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31898,
    "name": "Ragnarök™ 26000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.8,
      "maxDrag": 129.0,
      "retrieveSpeed": 130.0,
      "lineCapacity": "单丝线1.4/400、编织线0.57/982",
      "bearings": "14",
      "weight": 795.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.8,
      "speed": 1.3,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 129,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31899,
    "name": "Ragnarök™ 24000 SE",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.8,
      "maxDrag": 122.0,
      "retrieveSpeed": 130.0,
      "lineCapacity": "单丝线1.3/400、编织线0.51/1019",
      "bearings": "14",
      "weight": 775.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.8,
      "speed": 1.3,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 122,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31900,
    "name": "Lokasenna™ 20000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 58.0,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线1.2/360、编织线0.46/950",
      "bearings": "13",
      "weight": 505.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 58,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31901,
    "name": "Lokasenna™ 21000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 61.0,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线1.15/400、编织线0.45/1022",
      "bearings": "13",
      "weight": 525.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 61,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31902,
    "name": "Lokasenna™ 22000",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 64.0,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线1.2/390、编织线0.46/950",
      "bearings": "13",
      "weight": 555.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 64,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31904,
    "name": "Lokasenna™ 21000 SE",
    "cls": "Reel",
    "subType": 178,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 61.0,
      "retrieveSpeed": 120.0,
      "lineCapacity": "单丝线1.15/400、编织线0.45/1022",
      "bearings": "13",
      "weight": 525.0,
      "dragType": "前",
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 1.2,
      "backlashProb": 0.0075,
      "maxLoad": 61,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31018,
    "name": "TitanGolda LWR 14000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 55.0,
      "retrieveSpeed": 115.0,
      "bearings": "8+1",
      "weight": 606.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 55,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31047,
    "name": "TitanGolda LWR 16000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 57.0,
      "retrieveSpeed": 115.0,
      "bearings": "8+1",
      "weight": 612.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 57,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31048,
    "name": "TitanGolda LWR 18000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 59.0,
      "retrieveSpeed": 115.0,
      "bearings": "8+1",
      "weight": 616.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 59,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31049,
    "name": "TsuruOcean LP 10000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 43.0,
      "retrieveSpeed": 125.0,
      "bearings": "8+1",
      "weight": 528.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.25,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 43,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 31051,
    "name": "TsuruOcean LP 11000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 44.0,
      "retrieveSpeed": 125.0,
      "bearings": "8+1",
      "weight": 562.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.25,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 44,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 31052,
    "name": "TsuruOcean LP 12000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 45.0,
      "retrieveSpeed": 125.0,
      "bearings": "8+1",
      "weight": 562.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.25,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 45,
      "hasBaitRunner": false,
      "hasBigHandle": false
    }
  },
  {
    "id": 31053,
    "name": "FlowCatch 15000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 61.0,
      "retrieveSpeed": 115.0,
      "bearings": "8+1",
      "weight": 591.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 61,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31054,
    "name": "FlowCatch 17000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.2,
      "maxDrag": 64.0,
      "retrieveSpeed": 110.0,
      "bearings": "8+1",
      "weight": 621.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.2,
      "speed": 1.1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 64,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31055,
    "name": "FlowCatch 17000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.2,
      "maxDrag": 64.0,
      "retrieveSpeed": 110.0,
      "bearings": "8+1",
      "weight": 621.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.2,
      "speed": 1.1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 64,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31056,
    "name": "FlowCatch 19000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.2,
      "maxDrag": 67.0,
      "retrieveSpeed": 110.0,
      "bearings": "8+1",
      "weight": 680.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.2,
      "speed": 1.1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 67,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31057,
    "name": "AtlantisElite 13000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 72.0,
      "retrieveSpeed": 120.0,
      "bearings": "8+1",
      "weight": 680.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 72,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31058,
    "name": "AtlantisElite 15000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 75.0,
      "retrieveSpeed": 120.0,
      "bearings": "8+1",
      "weight": 599.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 75,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31059,
    "name": "AtlantisElite 15000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 75.0,
      "retrieveSpeed": 120.0,
      "bearings": "8+1",
      "weight": 599.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.2,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 75,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31060,
    "name": "AtlantisElite 17000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 78.0,
      "retrieveSpeed": 120.0,
      "bearings": "8+1",
      "weight": 625.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.12,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 78,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31061,
    "name": "MaguroMaster Gold 14000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.3,
      "maxDrag": 66.0,
      "retrieveSpeed": 115.0,
      "bearings": "8+1",
      "weight": 613.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.3,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 66,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31062,
    "name": "MaguroMaster Gold 16000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.3,
      "maxDrag": 69.0,
      "retrieveSpeed": 115.0,
      "bearings": "8+1",
      "weight": 616.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.3,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 69,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31064,
    "name": "MaguroMaster Gold 18000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 72.0,
      "retrieveSpeed": 115.0,
      "bearings": "8+1",
      "weight": 619.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.3,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 72,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31065,
    "name": "MaguroMaster Silver 14000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.3,
      "maxDrag": 60.0,
      "retrieveSpeed": 115.0,
      "bearings": "8+1",
      "weight": 610.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 1.2,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 60,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31066,
    "name": "MaguroMaster Silver 16000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.4,
      "maxDrag": 63.0,
      "retrieveSpeed": 120.0,
      "bearings": "8+1",
      "weight": 613.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.4,
      "speed": 1.2,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 63,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31069,
    "name": "RaidenWheel HeavyDuty 18000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 83.0,
      "retrieveSpeed": 105.0,
      "bearings": "8+1",
      "weight": 665.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1.05,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 83,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31070,
    "name": "RaidenWheel HeavyDuty 20000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 87.0,
      "retrieveSpeed": 100.0,
      "bearings": "8+1",
      "weight": 669.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 87,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31071,
    "name": "RaidenWheel HeavyDuty 20000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 87.0,
      "retrieveSpeed": 100.0,
      "bearings": "8+1",
      "weight": 669.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 87,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31072,
    "name": "RaidenWheel HeavyDuty 22000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 90.0,
      "retrieveSpeed": 100.0,
      "bearings": "8+1",
      "weight": 682.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 90,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31073,
    "name": "AquaTrekker 13000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.6,
      "maxDrag": 48.0,
      "retrieveSpeed": 122.0,
      "bearings": "8+1",
      "weight": 620.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.6,
      "speed": 1.22,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 48,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31074,
    "name": "AquaTrekker 14000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.6,
      "maxDrag": 50.0,
      "retrieveSpeed": 122.0,
      "bearings": "8+1",
      "weight": 580.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.6,
      "speed": 1.22,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 50,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31075,
    "name": "AquaTrekker 14000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.6,
      "maxDrag": 50.0,
      "retrieveSpeed": 120.0,
      "bearings": "8+1",
      "weight": 580.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.6,
      "speed": 1.22,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 50,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31076,
    "name": "AquaTrekker 15000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 52.0,
      "retrieveSpeed": 122.0,
      "bearings": "8+1",
      "weight": 530.0,
      "dragType": null,
      "dragSections": 8.0
    },
    "hidden": {
      "ratio": 7.6,
      "speed": 1.22,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 52,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31383,
    "name": "Jōnin 20000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 108.0,
      "retrieveSpeed": 115.0,
      "bearings": "12+1",
      "weight": 711.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 108,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31384,
    "name": "Jōnin 18000",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 103.0,
      "retrieveSpeed": 115.0,
      "bearings": "12+1",
      "weight": 711.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1.15,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 103,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31385,
    "name": "Jōnin 20000 SE",
    "cls": "Reel",
    "subType": 177,
    "attrs": {
      "gearRatio": 7.0,
      "maxDrag": 108.0,
      "retrieveSpeed": 115.0,
      "bearings": "12+1",
      "weight": 711.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7,
      "speed": 1.15,
      "castFriction": 1,
      "backlashProb": 0.02,
      "maxLoad": 108,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31884,
    "name": "AmperDrive X™ 23000",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 138.0,
      "retrieveSpeed": 135.0,
      "bearings": "10+1",
      "weight": 1250.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.35,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 138,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31885,
    "name": "AmperDrive X™ 24000",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 143.0,
      "retrieveSpeed": 135.0,
      "bearings": "10+1",
      "weight": 1300.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.35,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 143,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31887,
    "name": "AmperDrive X™ 24000 SE",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 143.0,
      "retrieveSpeed": 135.0,
      "bearings": "10+1",
      "weight": 1300.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.35,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 143,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31886,
    "name": "AmperDrive X™25000",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 148.0,
      "retrieveSpeed": 135.0,
      "bearings": "10+1",
      "weight": 1350.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.35,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 148,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31888,
    "name": "Arcspark 2W™ 21000",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 105.0,
      "retrieveSpeed": 125.0,
      "bearings": "12+1",
      "weight": 1120.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.25,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 105,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31889,
    "name": "Arcspark 2W™ 22000",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 110.0,
      "retrieveSpeed": 125.0,
      "bearings": "12+1",
      "weight": 1150.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.25,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 110,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31890,
    "name": "Arcspark 2W™ 23000",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 117.0,
      "retrieveSpeed": 125.0,
      "bearings": "10+1",
      "weight": 1270.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.25,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 117,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31891,
    "name": "Arcspark 2W™ 22000 SE",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.5,
      "maxDrag": 110.0,
      "retrieveSpeed": 125.0,
      "bearings": "12+1",
      "weight": 1150.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.5,
      "speed": 1.25,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 110,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31892,
    "name": "Glacion™ 20000",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 73.0,
      "retrieveSpeed": 145.0,
      "bearings": "14+1",
      "weight": 1025.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.45,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 73,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31893,
    "name": "Glacion™ 21000",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 78.0,
      "retrieveSpeed": 145.0,
      "bearings": "14+1",
      "weight": 1050.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.45,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 78,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31894,
    "name": "Glacion™ 22000",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 83.0,
      "retrieveSpeed": 145.0,
      "bearings": "14+1",
      "weight": 1075.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.45,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 83,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 31895,
    "name": "Glacion™ 21000 SE",
    "cls": "Reel",
    "subType": 198,
    "attrs": {
      "gearRatio": 7.7,
      "maxDrag": 78.0,
      "retrieveSpeed": 145.0,
      "bearings": "14+1",
      "weight": 1050.0,
      "dragType": null,
      "dragSections": 12.0
    },
    "hidden": {
      "ratio": 7.7,
      "speed": 1.45,
      "castFriction": 0.95,
      "backlashProb": 0.02,
      "maxLoad": 78,
      "hasBaitRunner": false,
      "hasBigHandle": true
    }
  },
  {
    "id": 269,
    "name": "单丝线0.12毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 0.9,
      "diameter": 0.12,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.12,
      "toughness": 0,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 0.9
    }
  },
  {
    "id": 270,
    "name": "单丝线0.18毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 1.4,
      "diameter": 0.18,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.18,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 1.4
    }
  },
  {
    "id": 271,
    "name": "单丝线0.2毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 1.8,
      "diameter": 0.2,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 1.8
    }
  },
  {
    "id": 272,
    "name": "单丝线0.23毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 2.7,
      "diameter": 0.23,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 2.7
    }
  },
  {
    "id": 273,
    "name": "单丝线0.25毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 3.6,
      "diameter": 0.25,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.25,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 3.6
    }
  },
  {
    "id": 274,
    "name": "单丝线0.3毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 5.4,
      "diameter": 0.3,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 5.4
    }
  },
  {
    "id": 276,
    "name": "碳素线0.23毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 3.6,
      "diameter": 0.23,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 3.6
    }
  },
  {
    "id": 277,
    "name": "碳素线0.28毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 4.5,
      "diameter": 0.28,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.28,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 4.5
    }
  },
  {
    "id": 279,
    "name": "编织线0.15毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 2.7,
      "diameter": 0.15,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.15,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 2.7
    }
  },
  {
    "id": 278,
    "name": "编织线0.12毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 1.8,
      "diameter": 0.12,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.12,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 1.8
    }
  },
  {
    "id": 280,
    "name": "编织线0.18毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 3.6,
      "diameter": 0.18,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.18,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 3.6
    }
  },
  {
    "id": 414,
    "name": "单丝线0.35毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 7.2,
      "diameter": 0.35,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 7.2
    }
  },
  {
    "id": 419,
    "name": "单丝线0.45毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 11.3
    }
  },
  {
    "id": 420,
    "name": "单丝线0.5毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 14.5,
      "diameter": 0.5,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 14.5
    }
  },
  {
    "id": 421,
    "name": "碳素线0.3毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 5.5,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 5.5
    }
  },
  {
    "id": 422,
    "name": "碳素线0.35毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 6.8,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 6.8
    }
  },
  {
    "id": 423,
    "name": "碳素线0.4毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 9.1,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 9.1
    }
  },
  {
    "id": 424,
    "name": "碳素线0.45毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 11.3
    }
  },
  {
    "id": 425,
    "name": "碳素线0.5毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 12.7,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 12.7
    }
  },
  {
    "id": 426,
    "name": "编织线0.2毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 4.5,
      "diameter": 0.2,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 4.5
    }
  },
  {
    "id": 427,
    "name": "编织线0.23毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 9.1,
      "diameter": 0.23,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 9.1
    }
  },
  {
    "id": 428,
    "name": "编织线0.28毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 13.6,
      "diameter": 0.28,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.28,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 13.6
    }
  },
  {
    "id": 968,
    "name": "编织线0.08毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 1.8,
      "diameter": 0.08,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.08,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 2,
      "maxLoad": 1.8
    }
  },
  {
    "id": 969,
    "name": "编织线0.1毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 2.5,
      "diameter": 0.1,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.1,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 2.5
    }
  },
  {
    "id": 970,
    "name": "编织线0.13毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 3.5,
      "diameter": 0.13,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.13,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 3.5
    }
  },
  {
    "id": 1001,
    "name": "单丝线0.12毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 0.9,
      "diameter": 0.12,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.12,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 0.9
    }
  },
  {
    "id": 1003,
    "name": "单丝线0.18毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 1.4,
      "diameter": 0.18,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.18,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 1.4
    }
  },
  {
    "id": 1004,
    "name": "单丝线0.2毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 1.8,
      "diameter": 0.2,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 1.8
    }
  },
  {
    "id": 1005,
    "name": "单丝线0.23毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 2.7,
      "diameter": 0.23,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 2.7
    }
  },
  {
    "id": 1006,
    "name": "单丝线0.25毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 3.6,
      "diameter": 0.25,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.25,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 3.6
    }
  },
  {
    "id": 1008,
    "name": "单丝线0.3毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 5.4,
      "diameter": 0.3,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 5.4
    }
  },
  {
    "id": 1009,
    "name": "单丝线0.35毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 7.2,
      "diameter": 0.35,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 7.2
    }
  },
  {
    "id": 1010,
    "name": "单丝线0.4毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 9.0,
      "diameter": 0.4,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 9
    }
  },
  {
    "id": 1011,
    "name": "单丝线0.45毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 11.3
    }
  },
  {
    "id": 1013,
    "name": "单丝线0.5毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 14.5,
      "diameter": 0.5,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 14.5
    }
  },
  {
    "id": 1014,
    "name": "编织线0.12毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 1.8,
      "diameter": 0.12,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.12,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 1.8
    }
  },
  {
    "id": 1015,
    "name": "编织线0.15毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 2.7,
      "diameter": 0.15,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.15,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 2.7
    }
  },
  {
    "id": 1017,
    "name": "编织线0.18毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 3.6,
      "diameter": 0.18,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.18,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 3.6
    }
  },
  {
    "id": 1019,
    "name": "编织线0.23毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 9.1,
      "diameter": 0.23,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 9.1
    }
  },
  {
    "id": 1020,
    "name": "编织线0.28毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 13.6,
      "diameter": 0.28,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.28,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 13.6
    }
  },
  {
    "id": 1021,
    "name": "碳素线0.2毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 2.7,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 2.7
    }
  },
  {
    "id": 1022,
    "name": "碳素线0.23毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 3.6,
      "diameter": 0.23,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 3.6
    }
  },
  {
    "id": 1023,
    "name": "碳素线0.28毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 4.5,
      "diameter": 0.28,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.28,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 4.5
    }
  },
  {
    "id": 1024,
    "name": "碳素线0.3毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 5.5,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 5.5
    }
  },
  {
    "id": 1025,
    "name": "碳素线0.35毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 6.8,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 6.8
    }
  },
  {
    "id": 1026,
    "name": "碳素线0.4毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 9.1,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 9.1
    }
  },
  {
    "id": 1028,
    "name": "碳素线0.5毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 12.7,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 12.7
    }
  },
  {
    "id": 1134,
    "name": "单丝线0.12毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 0.9,
      "diameter": 0.12,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.12,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 0.9
    }
  },
  {
    "id": 1136,
    "name": "单丝线0.18毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 1.4,
      "diameter": 0.18,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.18,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 1.4
    }
  },
  {
    "id": 1139,
    "name": "单丝线0.2毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 1.8,
      "diameter": 0.2,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 1.8
    }
  },
  {
    "id": 1141,
    "name": "单丝线0.23毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 2.7,
      "diameter": 0.23,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 2.7
    }
  },
  {
    "id": 1142,
    "name": "单丝线0.23毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 2.7,
      "diameter": 0.23,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 2.7
    }
  },
  {
    "id": 1144,
    "name": "单丝线0.25毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 3.6,
      "diameter": 0.25,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.25,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 3.6
    }
  },
  {
    "id": 1145,
    "name": "单丝线0.3毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 5.4,
      "diameter": 0.3,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.68,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 5.4
    }
  },
  {
    "id": 1149,
    "name": "单丝线0.4毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 9.0,
      "diameter": 0.4,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 9
    }
  },
  {
    "id": 1150,
    "name": "单丝线0.4毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 9.0,
      "diameter": 0.4,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 9
    }
  },
  {
    "id": 1151,
    "name": "单丝线0.45毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 11.3
    }
  },
  {
    "id": 1152,
    "name": "单丝线0.45毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 11.3
    }
  },
  {
    "id": 1153,
    "name": "单丝线0.5毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 14.5,
      "diameter": 0.5,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.2,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 14.5
    }
  },
  {
    "id": 1154,
    "name": "单丝线0.5毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 14.5,
      "diameter": 0.5,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 14.5
    }
  },
  {
    "id": 1155,
    "name": "碳素线0.2毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 2.7,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 2.7
    }
  },
  {
    "id": 1156,
    "name": "碳素线0.2毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 2.7,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 2.7
    }
  },
  {
    "id": 1158,
    "name": "碳素线0.23毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 3.6,
      "diameter": 0.23,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 2,
      "maxLoad": 3.6
    }
  },
  {
    "id": 1160,
    "name": "碳素线0.28毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 4.5,
      "diameter": 0.28,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.28,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 4.5
    }
  },
  {
    "id": 1164,
    "name": "碳素线0.35毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 6.8,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.682,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 1,
      "maxLoad": 6.8
    }
  },
  {
    "id": 1168,
    "name": "碳素线0.45毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": 0,
      "maxLoad": 11.3
    }
  },
  {
    "id": 1169,
    "name": "碳素线0.5毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 12.7,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 12.7
    }
  },
  {
    "id": 1170,
    "name": "碳素线0.5毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 12.7,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 12.7
    }
  },
  {
    "id": 1171,
    "name": "编织线0.12毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 1.8,
      "diameter": 0.12,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.12,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 1.8
    }
  },
  {
    "id": 1174,
    "name": "编织线0.15毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 2.7,
      "diameter": 0.15,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.15,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 2.7
    }
  },
  {
    "id": 1175,
    "name": "米编织线0.18毫",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 3.6,
      "diameter": 0.18,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.18,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 3.6
    }
  },
  {
    "id": 1177,
    "name": "编织线0.2毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 4.5,
      "diameter": 0.2,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 4.5
    }
  },
  {
    "id": 1178,
    "name": "编织线0.2毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 4.5,
      "diameter": 0.2,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.2,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 4.5
    }
  },
  {
    "id": 1179,
    "name": "编织线0.23毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 9.1,
      "diameter": 0.23,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 9.1
    }
  },
  {
    "id": 1180,
    "name": "编织线0.23毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 9.1,
      "diameter": 0.23,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.23,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 9.1
    }
  },
  {
    "id": 1182,
    "name": "编织线0.28毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 13.6,
      "diameter": 0.28,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.28,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 13.6
    }
  },
  {
    "id": 1183,
    "name": "编织线0.08毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 1.8,
      "diameter": 0.08,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.08,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 2,
      "maxLoad": 1.8
    }
  },
  {
    "id": 1184,
    "name": "编织线0.08毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 1.8,
      "diameter": 0.08,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.08,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 2,
      "maxLoad": 1.8
    }
  },
  {
    "id": 1186,
    "name": "编织线0.1毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 2.5,
      "diameter": 0.1,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.1,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 2.5
    }
  },
  {
    "id": 1187,
    "name": "编织线0.1毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 2.5,
      "diameter": 0.1,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.1,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 2.5
    }
  },
  {
    "id": 1188,
    "name": "编织线0.1毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 2.5,
      "diameter": 0.1,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.1,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 2.5
    }
  },
  {
    "id": 1189,
    "name": "编织线0.13毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 3.5,
      "diameter": 0.13,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.13,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 3.5
    }
  },
  {
    "id": 1190,
    "name": "编织线0.13毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 3.5,
      "diameter": 0.13,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.13,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 3.5
    }
  },
  {
    "id": 1191,
    "name": "编织线0.13毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 3.5,
      "diameter": 0.13,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.13,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 3.5
    }
  },
  {
    "id": 1363,
    "name": "碳素线 0.55毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 15.8,
      "diameter": 0.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 15.8
    }
  },
  {
    "id": 1364,
    "name": "碳素线 0.55毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 15.8,
      "diameter": 0.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 15.8
    }
  },
  {
    "id": 1365,
    "name": "碳素线 0.55毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 15.8,
      "diameter": 0.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 15.8
    }
  },
  {
    "id": 1366,
    "name": "碳素线 0.6毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 18.1,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 18.1
    }
  },
  {
    "id": 1367,
    "name": "碳素线 0.6毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 18.1,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 18.1
    }
  },
  {
    "id": 1369,
    "name": "碳素线 0.6毫米",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 18.1,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.686,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 18.1
    }
  },
  {
    "id": 1628,
    "name": "0.22毫米编织线",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 7.7,
      "diameter": 0.22,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.22,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 7.7
    }
  },
  {
    "id": 1629,
    "name": "0.22毫米编织线",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 7.7,
      "diameter": 0.22,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.22,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 7.7
    }
  },
  {
    "id": 1630,
    "name": "0.22毫米编织线",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 7.7,
      "diameter": 0.22,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.22,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 7.7
    }
  },
  {
    "id": 1631,
    "name": "0.22毫米编织线",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 7.7,
      "diameter": 0.22,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.22,
      "toughness": 0.1,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 7.7
    }
  },
  {
    "id": 4750,
    "name": "单丝线0.55毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 17.4,
      "diameter": 0.55,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 17.4
    }
  },
  {
    "id": 4760,
    "name": "单丝线0.55毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 17.4,
      "diameter": 0.55,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 17.4
    }
  },
  {
    "id": 4770,
    "name": "单丝线0.55毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 17.4,
      "diameter": 0.55,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 17.4
    }
  },
  {
    "id": 4790,
    "name": "单丝线0.55毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 17.4,
      "diameter": 0.55,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.2,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 17.4
    }
  },
  {
    "id": 4800,
    "name": "0.30毫米编织线",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 18.7,
      "diameter": 0.3,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 18.7
    }
  },
  {
    "id": 4810,
    "name": "0.30毫米编织线",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 18.7,
      "diameter": 0.3,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 18.7
    }
  },
  {
    "id": 4820,
    "name": "0.30毫米编织线",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 18.7,
      "diameter": 0.3,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 18.7
    }
  },
  {
    "id": 4830,
    "name": "0.30毫米编织线",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 18.7,
      "diameter": 0.3,
      "color": "绿"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 18.7
    }
  },
  {
    "id": 4840,
    "name": "0.65毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 20.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.65,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 20
    }
  },
  {
    "id": 4850,
    "name": "0.65毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 20.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.65,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 20
    }
  },
  {
    "id": 4870,
    "name": "0.65毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 20.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.65,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 20
    }
  },
  {
    "id": 7110,
    "name": "编织线0.17毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 8.65,
      "diameter": 0.17,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.17,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 8.65
    }
  },
  {
    "id": 7120,
    "name": "编织线0.17毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 8.65,
      "diameter": 0.17,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.17,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 8.65
    }
  },
  {
    "id": 7130,
    "name": "编织线0.17毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 8.65,
      "diameter": 0.17,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.17,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 8.65
    }
  },
  {
    "id": 7140,
    "name": "编织线0.17毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 8.65,
      "diameter": 0.17,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.17,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 8.65
    }
  },
  {
    "id": 7150,
    "name": "编织线0.19毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 12.1,
      "diameter": 0.19,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.19,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 12.1
    }
  },
  {
    "id": 7160,
    "name": "编织线0.19毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 12.1,
      "diameter": 0.19,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.19,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 12.1
    }
  },
  {
    "id": 7170,
    "name": "编织线0.19毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 12.1,
      "diameter": 0.19,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.19,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 12.1
    }
  },
  {
    "id": 7180,
    "name": "编织线0.19毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 12.1,
      "diameter": 0.19,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.19,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 12.1
    }
  },
  {
    "id": 7190,
    "name": "编织线0.21毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 15.4,
      "diameter": 0.21,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.21,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 15.4
    }
  },
  {
    "id": 7210,
    "name": "编织线0.21毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 15.4,
      "diameter": 0.21,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.21,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 15.4
    }
  },
  {
    "id": 7220,
    "name": "编织线0.21毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 15.4,
      "diameter": 0.21,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.21,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 15.4
    }
  },
  {
    "id": 7230,
    "name": "编织线0.24毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 20.85,
      "diameter": 0.24,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.24,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 20.85
    }
  },
  {
    "id": 7240,
    "name": "编织线0.24毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 20.85,
      "diameter": 0.24,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.24,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 20.85
    }
  },
  {
    "id": 7260,
    "name": "编织线0.24毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 20.85,
      "diameter": 0.24,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.24,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 20.85
    }
  },
  {
    "id": 7280,
    "name": "编织线0.27毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 24.0,
      "diameter": 0.27,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.27,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 24
    }
  },
  {
    "id": 7290,
    "name": "编织线0.27毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 24.0,
      "diameter": 0.27,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.27,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 24
    }
  },
  {
    "id": 7300,
    "name": "编织线0.27毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 24.0,
      "diameter": 0.27,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.27,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 24
    }
  },
  {
    "id": 7310,
    "name": "编织线0.29毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 25.9,
      "diameter": 0.29,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.29,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 25.9
    }
  },
  {
    "id": 7320,
    "name": "编织线0.29毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 25.9,
      "diameter": 0.29,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.29,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 25.9
    }
  },
  {
    "id": 7340,
    "name": "编织线0.29毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 25.9,
      "diameter": 0.29,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.29,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 25.9
    }
  },
  {
    "id": 7350,
    "name": "编织线0.32毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 30.0,
      "diameter": 0.32,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.32,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 30
    }
  },
  {
    "id": 7360,
    "name": "编织线0.32毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 30.0,
      "diameter": 0.32,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.32,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 30
    }
  },
  {
    "id": 7370,
    "name": "编织线0.32毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 30.0,
      "diameter": 0.32,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.32,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 30
    }
  },
  {
    "id": 7380,
    "name": "编织线0.32毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 30.0,
      "diameter": 0.32,
      "color": "红"
    },
    "hidden": {
      "thickness": 0.32,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 30
    }
  },
  {
    "id": 7390,
    "name": "单丝线0.6毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 19.0,
      "diameter": 0.6,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 19
    }
  },
  {
    "id": 7400,
    "name": "单丝线0.6毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 19.0,
      "diameter": 0.6,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 19
    }
  },
  {
    "id": 7410,
    "name": "单丝线0.6毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 19.0,
      "diameter": 0.6,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 19
    }
  },
  {
    "id": 7420,
    "name": "单丝线0.6毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 19.0,
      "diameter": 0.6,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.683,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 19
    }
  },
  {
    "id": 7430,
    "name": "单丝线0.65毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 23.0,
      "diameter": 0.65,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.65,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 23
    }
  },
  {
    "id": 7440,
    "name": "单丝线0.65毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 23.0,
      "diameter": 0.65,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.65,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 23
    }
  },
  {
    "id": 7460,
    "name": "单丝线0.65毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 23.0,
      "diameter": 0.65,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.65,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 23
    }
  },
  {
    "id": 7470,
    "name": "单丝线0.7毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 27.0,
      "diameter": 0.7,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.7,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 27
    }
  },
  {
    "id": 7480,
    "name": "单丝线0.7毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 27.0,
      "diameter": 0.7,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.7,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 27
    }
  },
  {
    "id": 7500,
    "name": "单丝线0.7毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 27.0,
      "diameter": 0.7,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.7,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 27
    }
  },
  {
    "id": 7510,
    "name": "单丝线0.75毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 29.0,
      "diameter": 0.75,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.75,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 29
    }
  },
  {
    "id": 7520,
    "name": "单丝线0.75毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 29.0,
      "diameter": 0.75,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.75,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 29
    }
  },
  {
    "id": 7530,
    "name": "单丝线0.75毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 29.0,
      "diameter": 0.75,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.75,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 29
    }
  },
  {
    "id": 7540,
    "name": "单丝线0.75毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 29.0,
      "diameter": 0.75,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.75,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 29
    }
  },
  {
    "id": 13510,
    "name": "0.7毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 24.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 24
    }
  },
  {
    "id": 13540,
    "name": "0.7毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 24.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 24
    }
  },
  {
    "id": 13580,
    "name": "0.7毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 24.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 24
    }
  },
  {
    "id": 13590,
    "name": "0.75毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 27.5,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 27.5
    }
  },
  {
    "id": 13600,
    "name": "0.75毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 27.5,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 27.5
    }
  },
  {
    "id": 13620,
    "name": "0.75毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 27.5,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 27.5
    }
  },
  {
    "id": 13630,
    "name": "0.8毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 32
    }
  },
  {
    "id": 13640,
    "name": "0.8毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 32
    }
  },
  {
    "id": 13660,
    "name": "0.8毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 32
    }
  },
  {
    "id": 13670,
    "name": "单丝线 0.8毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 33.2,
      "diameter": 0.8,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 33.2
    }
  },
  {
    "id": 13680,
    "name": "单丝线 0.8毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 33.2,
      "diameter": 0.8,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 33.2
    }
  },
  {
    "id": 13690,
    "name": "单丝线 0.8毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 33.2,
      "diameter": 0.8,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 33.2
    }
  },
  {
    "id": 13700,
    "name": "单丝线 0.8毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 33.2,
      "diameter": 0.8,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 33.2
    }
  },
  {
    "id": 13770,
    "name": "编织线 0.15毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 6.0,
      "diameter": 0.15,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.15,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 6
    }
  },
  {
    "id": 13780,
    "name": "编织线 0.15毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 6.0,
      "diameter": 0.15,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.15,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 6
    }
  },
  {
    "id": 13800,
    "name": "编织线 0.15毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 6.0,
      "diameter": 0.15,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.15,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 1,
      "maxLoad": 6
    }
  },
  {
    "id": 13810,
    "name": "编织线 0.19毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 10.4,
      "diameter": 0.19,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.19,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 10.4
    }
  },
  {
    "id": 13830,
    "name": "编织线0.19毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 10.4,
      "diameter": 0.19,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.19,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 10.4
    }
  },
  {
    "id": 13840,
    "name": "编织线0.19毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 10.4,
      "diameter": 0.19,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.19,
      "toughness": 0.68,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 10.4
    }
  },
  {
    "id": 13850,
    "name": "编织线0.25毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 17.1,
      "diameter": 0.25,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.25,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 17.1
    }
  },
  {
    "id": 13860,
    "name": "编织线0.25毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 17.1,
      "diameter": 0.25,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.25,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 17.1
    }
  },
  {
    "id": 13870,
    "name": "编织线0.25毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 17.1,
      "diameter": 0.25,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.25,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 17.1
    }
  },
  {
    "id": 13880,
    "name": "编织线0.25毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 17.1,
      "diameter": 0.25,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.25,
      "toughness": 0.683,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": 0,
      "maxLoad": 17.1
    }
  },
  {
    "id": 13890,
    "name": "编织线0.3毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 28.0,
      "diameter": 0.3,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 28
    }
  },
  {
    "id": 13900,
    "name": "编织线0.3毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 28.0,
      "diameter": 0.3,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 28
    }
  },
  {
    "id": 13910,
    "name": "编织线0.3毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 28.0,
      "diameter": 0.3,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 28
    }
  },
  {
    "id": 13920,
    "name": "编织线0.3毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 28.0,
      "diameter": 0.3,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 28
    }
  },
  {
    "id": 13930,
    "name": "编织线0.32毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 31.5,
      "diameter": 0.32,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.32,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 31.5
    }
  },
  {
    "id": 13940,
    "name": "编织线0.32毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 31.5,
      "diameter": 0.32,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.32,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 31.5
    }
  },
  {
    "id": 13960,
    "name": "编织线0.32毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 31.5,
      "diameter": 0.32,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.32,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -1,
      "maxLoad": 31.5
    }
  },
  {
    "id": 13970,
    "name": "编织线0.35毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 34.8,
      "diameter": 0.35,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 34.8
    }
  },
  {
    "id": 13980,
    "name": "编织线0.35毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 34.8,
      "diameter": 0.35,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 34.8
    }
  },
  {
    "id": 13990,
    "name": "编织线0.35毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 500.0,
      "testKg": 34.8,
      "diameter": 0.35,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 34.8
    }
  },
  {
    "id": 14000,
    "name": "编织线0.35毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 34.8,
      "diameter": 0.35,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.35,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 34.8
    }
  },
  {
    "id": 27180,
    "name": "编织线0.36毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 40.0,
      "diameter": 0.36,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.36,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 40
    }
  },
  {
    "id": 27190,
    "name": "编织线0.36毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 40.0,
      "diameter": 0.36,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.36,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 40
    }
  },
  {
    "id": 27210,
    "name": "编织线0.36毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 40.0,
      "diameter": 0.36,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.36,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 40
    }
  },
  {
    "id": 27220,
    "name": "0.85毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 36.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 36
    }
  },
  {
    "id": 27230,
    "name": "0.85毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 36.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 36
    }
  },
  {
    "id": 27240,
    "name": "0.85毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 500.0,
      "testKg": 36.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 36
    }
  },
  {
    "id": 27250,
    "name": "0.85毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 36.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 36
    }
  },
  {
    "id": 27260,
    "name": "单丝线0.85毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 38.0,
      "diameter": 0.85,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 27270,
    "name": "单丝线0.85毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 38.0,
      "diameter": 0.85,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 27280,
    "name": "单丝线0.85毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 500.0,
      "testKg": 38.0,
      "diameter": 0.85,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 27290,
    "name": "单丝线0.85毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 38.0,
      "diameter": 0.85,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 28380,
    "name": "编织线0.37毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 150.0,
      "testKg": 44.0,
      "diameter": 0.37,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.37,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 44
    }
  },
  {
    "id": 28390,
    "name": "编织线0.37毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 300.0,
      "testKg": 44.0,
      "diameter": 0.37,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.37,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 44
    }
  },
  {
    "id": 28410,
    "name": "编织线0.37毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1000.0,
      "testKg": 44.0,
      "diameter": 0.37,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 0.37,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 44
    }
  },
  {
    "id": 28420,
    "name": "单丝线0.87毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 150.0,
      "testKg": 41.0,
      "diameter": 0.87,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.87,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 41
    }
  },
  {
    "id": 28430,
    "name": "单丝线0.87毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 300.0,
      "testKg": 41.0,
      "diameter": 0.87,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.87,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 41
    }
  },
  {
    "id": 28450,
    "name": "单丝线0.87毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1000.0,
      "testKg": 41.0,
      "diameter": 0.87,
      "color": "浅绿"
    },
    "hidden": {
      "thickness": 0.87,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 41
    }
  },
  {
    "id": 28460,
    "name": "0.87毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 150.0,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.87,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 28470,
    "name": "0.87毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 300.0,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.87,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 28490,
    "name": "0.87毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1000.0,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.87,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 30527,
    "name": "Club-Series 0.85毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1500.0,
      "testKg": 36.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 36
    }
  },
  {
    "id": 30528,
    "name": "Club-Series 0.87毫米碳氟线",
    "cls": "Line",
    "subType": 38,
    "attrs": {
      "length": 1500.0,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 30529,
    "name": "Club-Series 编织线0.36毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1500.0,
      "testKg": 40.0,
      "diameter": 0.36,
      "color": "紫色"
    },
    "hidden": {
      "thickness": 0.36,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 40
    }
  },
  {
    "id": 30530,
    "name": "Club-Series 编织线0.37毫米",
    "cls": "Line",
    "subType": 37,
    "attrs": {
      "length": 1500.0,
      "testKg": 44.0,
      "diameter": 0.37,
      "color": "紫色"
    },
    "hidden": {
      "thickness": 0.37,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -2,
      "maxLoad": 44
    }
  },
  {
    "id": 30531,
    "name": "Club-Series 单丝线0.85毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1500.0,
      "testKg": 38.0,
      "diameter": 0.85,
      "color": "黄"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 38
    }
  },
  {
    "id": 30532,
    "name": "Club-Series 单丝线0.87毫米",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1500.0,
      "testKg": 41.0,
      "diameter": 0.87,
      "color": "黄"
    },
    "hidden": {
      "thickness": 0.87,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 41
    }
  },
  {
    "id": 30673,
    "name": "OceanPower 单丝线 0.8毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 40.0,
      "diameter": 0.8,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 40
    }
  },
  {
    "id": 30674,
    "name": "OceanPower 单丝线 0.8毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 40.0,
      "diameter": 0.8,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 40
    }
  },
  {
    "id": 30675,
    "name": "OceanPower 单丝线 0.8毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 40.0,
      "diameter": 0.8,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 40
    }
  },
  {
    "id": 30676,
    "name": "OceanPower 单丝线 0.8毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 40.0,
      "diameter": 0.8,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 40
    }
  },
  {
    "id": 30677,
    "name": "OceanPower 单丝线 0.85毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 45.0,
      "diameter": 0.85,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 45
    }
  },
  {
    "id": 30678,
    "name": "OceanPower 单丝线 0.85毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 45.0,
      "diameter": 0.85,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 45
    }
  },
  {
    "id": 30679,
    "name": "OceanPower 单丝线 0.85毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 45.0,
      "diameter": 0.85,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 45
    }
  },
  {
    "id": 30680,
    "name": "OceanPower 单丝线 0.85毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 45.0,
      "diameter": 0.85,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 45
    }
  },
  {
    "id": 30681,
    "name": "OceanPower 单丝线 0.9毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 50.0,
      "diameter": 0.9,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 50
    }
  },
  {
    "id": 30682,
    "name": "OceanPower 单丝线 0.9毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 50.0,
      "diameter": 0.9,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 50
    }
  },
  {
    "id": 30683,
    "name": "OceanPower 单丝线 0.9毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 50.0,
      "diameter": 0.9,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 50
    }
  },
  {
    "id": 30684,
    "name": "OceanPower 单丝线 0.9毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 50.0,
      "diameter": 0.9,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 50
    }
  },
  {
    "id": 30686,
    "name": "OceanPower 单丝线 0.95毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 55.0,
      "diameter": 0.95,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 55
    }
  },
  {
    "id": 30688,
    "name": "OceanPower 单丝线 0.95毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 55.0,
      "diameter": 0.95,
      "color": "橙"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 55
    }
  },
  {
    "id": 30689,
    "name": "OceanPower 单丝线 1.0毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 60.0,
      "diameter": 1.0,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 60
    }
  },
  {
    "id": 30690,
    "name": "OceanPower 单丝线 1.0毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 60.0,
      "diameter": 1.0,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 60
    }
  },
  {
    "id": 30691,
    "name": "OceanPower 单丝线 1.0毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 60.0,
      "diameter": 1.0,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 60
    }
  },
  {
    "id": 30692,
    "name": "OceanPower 单丝线 1.0毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 60.0,
      "diameter": 1.0,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 60
    }
  },
  {
    "id": 30693,
    "name": "OceanPower 单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 65.0,
      "diameter": 1.05,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 65
    }
  },
  {
    "id": 30694,
    "name": "OceanPower 单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 65.0,
      "diameter": 1.05,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 65
    }
  },
  {
    "id": 30696,
    "name": "OceanPower 单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 65.0,
      "diameter": 1.05,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 65
    }
  },
  {
    "id": 30697,
    "name": "OceanPower 单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 70.0,
      "diameter": 1.1,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 70
    }
  },
  {
    "id": 30698,
    "name": "OceanPower 单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 70.0,
      "diameter": 1.1,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 70
    }
  },
  {
    "id": 30700,
    "name": "OceanPower 单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 70.0,
      "diameter": 1.1,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 70
    }
  },
  {
    "id": 30701,
    "name": "OceanPower 单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 75.0,
      "diameter": 1.15,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 75
    }
  },
  {
    "id": 30702,
    "name": "OceanPower 单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 75.0,
      "diameter": 1.15,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 75
    }
  },
  {
    "id": 30703,
    "name": "OceanPower 单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 75.0,
      "diameter": 1.15,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 75
    }
  },
  {
    "id": 30704,
    "name": "OceanPower 单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 75.0,
      "diameter": 1.15,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 75
    }
  },
  {
    "id": 30705,
    "name": "OceanPower 单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 80.0,
      "diameter": 1.2,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 80
    }
  },
  {
    "id": 30706,
    "name": "OceanPower 单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 80.0,
      "diameter": 1.2,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 80
    }
  },
  {
    "id": 30707,
    "name": "OceanPower 单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 80.0,
      "diameter": 1.2,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 80
    }
  },
  {
    "id": 30708,
    "name": "OceanPower 单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 80.0,
      "diameter": 1.2,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 80
    }
  },
  {
    "id": 30709,
    "name": "OceanPower 单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 85.0,
      "diameter": 1.25,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 85
    }
  },
  {
    "id": 30710,
    "name": "OceanPower 单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 85.0,
      "diameter": 1.25,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 85
    }
  },
  {
    "id": 30711,
    "name": "OceanPower 单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 85.0,
      "diameter": 1.25,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 85
    }
  },
  {
    "id": 30713,
    "name": "OceanPower 单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 90.0,
      "diameter": 1.3,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 90
    }
  },
  {
    "id": 30714,
    "name": "OceanPower 单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 90.0,
      "diameter": 1.3,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 90
    }
  },
  {
    "id": 30715,
    "name": "OceanPower 单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 90.0,
      "diameter": 1.3,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 90
    }
  },
  {
    "id": 30716,
    "name": "OceanPower 单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 90.0,
      "diameter": 1.3,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 90
    }
  },
  {
    "id": 30717,
    "name": "ZenLine 编织线0.4毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 40.0,
      "diameter": 0.4,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 40
    }
  },
  {
    "id": 30718,
    "name": "ZenLine 编织线0.4毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 40.0,
      "diameter": 0.4,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 40
    }
  },
  {
    "id": 30719,
    "name": "ZenLine 编织线0.4毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 40.0,
      "diameter": 0.4,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 40
    }
  },
  {
    "id": 30720,
    "name": "ZenLine 编织线0.4毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 40.0,
      "diameter": 0.4,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.4,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 40
    }
  },
  {
    "id": 30722,
    "name": "ZenLine 编织线0.41毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 43.0,
      "diameter": 0.41,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.41,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 43
    }
  },
  {
    "id": 30723,
    "name": "ZenLine 编织线0.41毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 43.0,
      "diameter": 0.41,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.41,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 43
    }
  },
  {
    "id": 30724,
    "name": "ZenLine 编织线0.41毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 43.0,
      "diameter": 0.41,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.41,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 43
    }
  },
  {
    "id": 30725,
    "name": "ZenLine 编织线0.41毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 43.0,
      "diameter": 0.41,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.41,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 43
    }
  },
  {
    "id": 30726,
    "name": "ZenLine 编织线0.42毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 47.0,
      "diameter": 0.42,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.42,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 47
    }
  },
  {
    "id": 30727,
    "name": "ZenLine 编织线0.42毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 47.0,
      "diameter": 0.42,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.42,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 47
    }
  },
  {
    "id": 30728,
    "name": "ZenLine 编织线0.42毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 47.0,
      "diameter": 0.42,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.42,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 47
    }
  },
  {
    "id": 30729,
    "name": "ZenLine 编织线0.42毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 47.0,
      "diameter": 0.42,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.42,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 47
    }
  },
  {
    "id": 30730,
    "name": "ZenLine 编织线0.43毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 53.0,
      "diameter": 0.43,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.43,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 53
    }
  },
  {
    "id": 30731,
    "name": "ZenLine 编织线0.43毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 53.0,
      "diameter": 0.43,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.43,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 53
    }
  },
  {
    "id": 30732,
    "name": "ZenLine 编织线0.43毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 53.0,
      "diameter": 0.43,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.43,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 53
    }
  },
  {
    "id": 30733,
    "name": "ZenLine 编织线0.43毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 53.0,
      "diameter": 0.43,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.43,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 53
    }
  },
  {
    "id": 30734,
    "name": "ZenLine 编织线0.44毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 60.0,
      "diameter": 0.44,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.44,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 60
    }
  },
  {
    "id": 30735,
    "name": "ZenLine 编织线0.44毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 60.0,
      "diameter": 0.44,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.44,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 60
    }
  },
  {
    "id": 30736,
    "name": "ZenLine 编织线0.44毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 60.0,
      "diameter": 0.44,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.44,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 60
    }
  },
  {
    "id": 30737,
    "name": "ZenLine 编织线0.44毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 60.0,
      "diameter": 0.44,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.44,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 60
    }
  },
  {
    "id": 30738,
    "name": "ZenLine 编织线0.45毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 66.0,
      "diameter": 0.45,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 66
    }
  },
  {
    "id": 30739,
    "name": "ZenLine 编织线0.45毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 66.0,
      "diameter": 0.45,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 66
    }
  },
  {
    "id": 30740,
    "name": "ZenLine 编织线0.45毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 66.0,
      "diameter": 0.45,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 66
    }
  },
  {
    "id": 30741,
    "name": "ZenLine 编织线0.45毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 66.0,
      "diameter": 0.45,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 66
    }
  },
  {
    "id": 30842,
    "name": "ZenLine 编织线0.46毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 72.0,
      "diameter": 0.46,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.46,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 72
    }
  },
  {
    "id": 30843,
    "name": "ZenLine 编织线0.46毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 72.0,
      "diameter": 0.46,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.46,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 72
    }
  },
  {
    "id": 30844,
    "name": "ZenLine 编织线0.46毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 72.0,
      "diameter": 0.46,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.46,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 72
    }
  },
  {
    "id": 30845,
    "name": "ZenLine 编织线0.46毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 72.0,
      "diameter": 0.46,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.46,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 72
    }
  },
  {
    "id": 30846,
    "name": "ZenLine 编织线0.47毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 79.0,
      "diameter": 0.47,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.47,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 79
    }
  },
  {
    "id": 30847,
    "name": "ZenLine 编织线0.47毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 79.0,
      "diameter": 0.47,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.47,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 79
    }
  },
  {
    "id": 30849,
    "name": "ZenLine 编织线0.47毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 79.0,
      "diameter": 0.47,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.47,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 79
    }
  },
  {
    "id": 30850,
    "name": "ZenLine 编织线0.48毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 84.0,
      "diameter": 0.48,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.48,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 84
    }
  },
  {
    "id": 30851,
    "name": "ZenLine 编织线0.48毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 84.0,
      "diameter": 0.48,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.48,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 84
    }
  },
  {
    "id": 30852,
    "name": "ZenLine 编织线0.48毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 84.0,
      "diameter": 0.48,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.48,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 84
    }
  },
  {
    "id": 30853,
    "name": "ZenLine 编织线0.48毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 84.0,
      "diameter": 0.48,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.48,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 84
    }
  },
  {
    "id": 30854,
    "name": "ZenLine 编织线0.49毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 90.0,
      "diameter": 0.49,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.49,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 90
    }
  },
  {
    "id": 30855,
    "name": "ZenLine 编织线0.49毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 90.0,
      "diameter": 0.49,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.49,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 90
    }
  },
  {
    "id": 30856,
    "name": "ZenLine 编织线0.49毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 90.0,
      "diameter": 0.49,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.49,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 90
    }
  },
  {
    "id": 30857,
    "name": "ZenLine 编织线0.49毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 90.0,
      "diameter": 0.49,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.49,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 90
    }
  },
  {
    "id": 30858,
    "name": "ZenLine 编织线0.50毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 96.0,
      "diameter": 0.5,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 96
    }
  },
  {
    "id": 30859,
    "name": "ZenLine 编织线0.50毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 96.0,
      "diameter": 0.5,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 96
    }
  },
  {
    "id": 30860,
    "name": "ZenLine 编织线0.50毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 96.0,
      "diameter": 0.5,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 96
    }
  },
  {
    "id": 30861,
    "name": "ZenLine 编织线0.50毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 96.0,
      "diameter": 0.5,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.5,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 96
    }
  },
  {
    "id": 31250,
    "name": "鲶鱼胡子鱼线",
    "cls": "Line",
    "subType": 36,
    "attrs": {
      "length": 1300.0,
      "testKg": 36.0,
      "diameter": null,
      "color": "棕色"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 36
    }
  },
  {
    "id": 31592,
    "name": "Kaigen 碳氟线 0.85毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 250.0,
      "testKg": 55.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 55
    }
  },
  {
    "id": 31593,
    "name": "Kaigen 碳氟线 0.85毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 500.0,
      "testKg": 55.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 55
    }
  },
  {
    "id": 31594,
    "name": "Kaigen 碳氟线 0.85毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 1000.0,
      "testKg": 55.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 55
    }
  },
  {
    "id": 31595,
    "name": "Kaigen 碳氟线 0.85毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 2500.0,
      "testKg": 55.0,
      "diameter": 0.85,
      "color": "透明粉红"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 55
    }
  },
  {
    "id": 31596,
    "name": "Kaigen 碳氟线 0.9毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 250.0,
      "testKg": 60.0,
      "diameter": 0.9,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 60
    }
  },
  {
    "id": 31597,
    "name": "Kaigen 碳氟线 0.9毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 500.0,
      "testKg": 60.0,
      "diameter": 0.9,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 60
    }
  },
  {
    "id": 31599,
    "name": "Kaigen 碳氟线 0.9毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 2500.0,
      "testKg": 60.0,
      "diameter": 0.9,
      "color": "透明粉红"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 60
    }
  },
  {
    "id": 31598,
    "name": "Kaigen 碳氟线 0.9毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 1000.0,
      "testKg": 60.0,
      "diameter": 0.9,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 60
    }
  },
  {
    "id": 31600,
    "name": "Kaigen 碳氟线 0.95毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 250.0,
      "testKg": 65.0,
      "diameter": 0.95,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 65
    }
  },
  {
    "id": 31602,
    "name": "Kaigen 碳氟线 0.95毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 1000.0,
      "testKg": 65.0,
      "diameter": 0.95,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 65
    }
  },
  {
    "id": 31601,
    "name": "Kaigen 碳氟线 0.95毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 500.0,
      "testKg": 65.0,
      "diameter": 0.95,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 65
    }
  },
  {
    "id": 31603,
    "name": "Kaigen 碳氟线 0.95毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 2500.0,
      "testKg": 65.0,
      "diameter": 0.95,
      "color": "透明粉红"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 65
    }
  },
  {
    "id": 31604,
    "name": "Kaigen 碳氟线 1.0毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 250.0,
      "testKg": 75.0,
      "diameter": 1.0,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 75
    }
  },
  {
    "id": 31605,
    "name": "Kaigen 碳氟线 1.0毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 500.0,
      "testKg": 75.0,
      "diameter": 1.0,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 75
    }
  },
  {
    "id": 31607,
    "name": "Kaigen 碳氟线 1.0毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 2500.0,
      "testKg": 75.0,
      "diameter": 1.0,
      "color": "透明粉红"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 75
    }
  },
  {
    "id": 31606,
    "name": "Kaigen 碳氟线 1.0毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 1000.0,
      "testKg": 75.0,
      "diameter": 1.0,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 75
    }
  },
  {
    "id": 31608,
    "name": "Kaigen 碳氟线 1.05毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 250.0,
      "testKg": 85.0,
      "diameter": 1.05,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 85
    }
  },
  {
    "id": 31609,
    "name": "Kaigen 碳氟线 1.05毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 500.0,
      "testKg": 85.0,
      "diameter": 1.05,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 85
    }
  },
  {
    "id": 31610,
    "name": "Kaigen 碳氟线 1.05毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 1000.0,
      "testKg": 85.0,
      "diameter": 1.05,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 85
    }
  },
  {
    "id": 31612,
    "name": "Kaigen 碳氟线 1.1毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 250.0,
      "testKg": 95.0,
      "diameter": 1.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 95
    }
  },
  {
    "id": 31614,
    "name": "Kaigen 碳氟线 1.1毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 1000.0,
      "testKg": 95.0,
      "diameter": 1.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 95
    }
  },
  {
    "id": 31613,
    "name": "Kaigen 碳氟线 1.1毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 500.0,
      "testKg": 95.0,
      "diameter": 1.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 95
    }
  },
  {
    "id": 31615,
    "name": "Kaigen 碳氟线 1.1毫米",
    "cls": "Line",
    "subType": 169,
    "attrs": {
      "length": 2500.0,
      "testKg": 95.0,
      "diameter": 1.1,
      "color": "透明粉红"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.69,
      "extensibility": 0,
      "buoyancy": -0.1,
      "visibility": -1,
      "maxLoad": 95
    }
  },
  {
    "id": 31620,
    "name": "ZenLine 编织线 0.51毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 103.0,
      "diameter": 0.51,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.51,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 103
    }
  },
  {
    "id": 31621,
    "name": "ZenLine 编织线 0.51毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 103.0,
      "diameter": 0.51,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.51,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 103
    }
  },
  {
    "id": 31622,
    "name": "ZenLine 编织线 0.51毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 103.0,
      "diameter": 0.51,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.51,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 103
    }
  },
  {
    "id": 31623,
    "name": "ZenLine 编织线 0.51毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 103.0,
      "diameter": 0.51,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.51,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 103
    }
  },
  {
    "id": 31624,
    "name": "ZenLine 编织线 0.52毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 110.0,
      "diameter": 0.52,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.52,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 110
    }
  },
  {
    "id": 31626,
    "name": "ZenLine 编织线 0.52毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 110.0,
      "diameter": 0.52,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.52,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 110
    }
  },
  {
    "id": 31627,
    "name": "ZenLine 编织线 0.52毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 110.0,
      "diameter": 0.52,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.52,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 110
    }
  },
  {
    "id": 31632,
    "name": "OceanPower 单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 100.0,
      "diameter": 1.35,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 100
    }
  },
  {
    "id": 31635,
    "name": "OceanPower 单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 100.0,
      "diameter": 1.35,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 100
    }
  },
  {
    "id": 31634,
    "name": "OceanPower 单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 100.0,
      "diameter": 1.35,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 100
    }
  },
  {
    "id": 31633,
    "name": "OceanPower 单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 100.0,
      "diameter": 1.35,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 100
    }
  },
  {
    "id": 31636,
    "name": "OceanPower 单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 108.0,
      "diameter": 1.4,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 108
    }
  },
  {
    "id": 31637,
    "name": "OceanPower 单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 108.0,
      "diameter": 1.4,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 108
    }
  },
  {
    "id": 31639,
    "name": "OceanPower 单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 108.0,
      "diameter": 1.4,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 108
    }
  },
  {
    "id": 31640,
    "name": "OceanPower 单丝线 1.45毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 115.0,
      "diameter": 1.45,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.45,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 115
    }
  },
  {
    "id": 31643,
    "name": "OceanPower 单丝线 1.45毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 115.0,
      "diameter": 1.45,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.45,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 115
    }
  },
  {
    "id": 31641,
    "name": "OceanPower 单丝线 1.45毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 115.0,
      "diameter": 1.45,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.45,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 115
    }
  },
  {
    "id": 31642,
    "name": "OceanPower 单丝线 1.45毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 115.0,
      "diameter": 1.45,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.45,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 115
    }
  },
  {
    "id": 31644,
    "name": "OceanPower 单丝线 1.5毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 122.0,
      "diameter": 1.5,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.5,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 122
    }
  },
  {
    "id": 31645,
    "name": "OceanPower 单丝线 1.5毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 122.0,
      "diameter": 1.5,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.5,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 122
    }
  },
  {
    "id": 31646,
    "name": "OceanPower 单丝线 1.5毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 122.0,
      "diameter": 1.5,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.5,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 122
    }
  },
  {
    "id": 31647,
    "name": "OceanPower 单丝线 1.5毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 122.0,
      "diameter": 1.5,
      "color": "橙"
    },
    "hidden": {
      "thickness": 1.5,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -3,
      "maxLoad": 122
    }
  },
  {
    "id": 31648,
    "name": "CrystalPower 单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 80.0,
      "diameter": 1.05,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 80
    }
  },
  {
    "id": 31649,
    "name": "CrystalPower 单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 80.0,
      "diameter": 1.05,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 80
    }
  },
  {
    "id": 31650,
    "name": "CrystalPower 单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 80.0,
      "diameter": 1.05,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 80
    }
  },
  {
    "id": 31651,
    "name": "CrystalPower 单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 80.0,
      "diameter": 1.05,
      "color": "紫"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 80
    }
  },
  {
    "id": 31652,
    "name": "CrystalPower 单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 88.0,
      "diameter": 1.1,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 88
    }
  },
  {
    "id": 31653,
    "name": "CrystalPower 单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 88.0,
      "diameter": 1.1,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 88
    }
  },
  {
    "id": 31655,
    "name": "CrystalPower 单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 88.0,
      "diameter": 1.1,
      "color": "紫"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 88
    }
  },
  {
    "id": 31656,
    "name": "CrystalPower 单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 97.0,
      "diameter": 1.15,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 97
    }
  },
  {
    "id": 31659,
    "name": "CrystalPower 单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 97.0,
      "diameter": 1.15,
      "color": "紫"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 97
    }
  },
  {
    "id": 31657,
    "name": "CrystalPower 单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 97.0,
      "diameter": 1.15,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 97
    }
  },
  {
    "id": 31658,
    "name": "CrystalPower 单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 97.0,
      "diameter": 1.15,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 97
    }
  },
  {
    "id": 31660,
    "name": "CrystalPower 单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 106.0,
      "diameter": 1.2,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 106
    }
  },
  {
    "id": 31662,
    "name": "CrystalPower 单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 106.0,
      "diameter": 1.2,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 106
    }
  },
  {
    "id": 31661,
    "name": "CrystalPower 单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 106.0,
      "diameter": 1.2,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 106
    }
  },
  {
    "id": 31663,
    "name": "CrystalPower 单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 106.0,
      "diameter": 1.2,
      "color": "紫"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 106
    }
  },
  {
    "id": 31664,
    "name": "CrystalPower 单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 117.0,
      "diameter": 1.25,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 117
    }
  },
  {
    "id": 31665,
    "name": "CrystalPower 单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 117.0,
      "diameter": 1.25,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 117
    }
  },
  {
    "id": 31667,
    "name": "CrystalPower 单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 117.0,
      "diameter": 1.25,
      "color": "紫"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 117
    }
  },
  {
    "id": 31668,
    "name": "CrystalPower 单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 124.0,
      "diameter": 1.3,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 124
    }
  },
  {
    "id": 31669,
    "name": "CrystalPower 单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 124.0,
      "diameter": 1.3,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 124
    }
  },
  {
    "id": 31671,
    "name": "CrystalPower 单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 124.0,
      "diameter": 1.3,
      "color": "紫"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 124
    }
  },
  {
    "id": 31914,
    "name": "CrystalPower 单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 132.0,
      "diameter": 1.35,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 132
    }
  },
  {
    "id": 31916,
    "name": "CrystalPower 单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 132.0,
      "diameter": 1.35,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 132
    }
  },
  {
    "id": 31917,
    "name": "CrystalPower 单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 132.0,
      "diameter": 1.35,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 132
    }
  },
  {
    "id": 31918,
    "name": "CrystalPower 单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 132.0,
      "diameter": 1.35,
      "color": "紫"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 132
    }
  },
  {
    "id": 31919,
    "name": "CrystalPower 单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 250.0,
      "testKg": 140.0,
      "diameter": 1.4,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 140
    }
  },
  {
    "id": 31920,
    "name": "CrystalPower 单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 140.0,
      "diameter": 1.4,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 140
    }
  },
  {
    "id": 31921,
    "name": "CrystalPower 单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 140.0,
      "diameter": 1.4,
      "color": "浅蓝"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 140
    }
  },
  {
    "id": 31922,
    "name": "CrystalPower 单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 140.0,
      "diameter": 1.4,
      "color": "紫"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 1,
      "buoyancy": -0.1,
      "visibility": -2,
      "maxLoad": 140
    }
  },
  {
    "id": 31923,
    "name": "ZenLine 编织线 0.53毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 119.0,
      "diameter": 0.53,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.53,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 119
    }
  },
  {
    "id": 31924,
    "name": "ZenLine 编织线 0.53毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 119.0,
      "diameter": 0.53,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.53,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 119
    }
  },
  {
    "id": 31925,
    "name": "ZenLine 编织线 0.53毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 119.0,
      "diameter": 0.53,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.53,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 119
    }
  },
  {
    "id": 31926,
    "name": "ZenLine 编织线 0.53毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 119.0,
      "diameter": 0.53,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.53,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 119
    }
  },
  {
    "id": 31927,
    "name": "ZenLine 编织线 0.54毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 128.0,
      "diameter": 0.54,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.54,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 128
    }
  },
  {
    "id": 31928,
    "name": "ZenLine 编织线 0.54毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 128.0,
      "diameter": 0.54,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.54,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 128
    }
  },
  {
    "id": 31929,
    "name": "ZenLine 编织线 0.54毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 128.0,
      "diameter": 0.54,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.54,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 128
    }
  },
  {
    "id": 31930,
    "name": "ZenLine 编织线 0.54毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 128.0,
      "diameter": 0.54,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.54,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 128
    }
  },
  {
    "id": 31931,
    "name": "ZenLine 编织线 0.55毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 250.0,
      "testKg": 137.0,
      "diameter": 0.55,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 137
    }
  },
  {
    "id": 31932,
    "name": "ZenLine 编织线 0.55毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 137.0,
      "diameter": 0.55,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 137
    }
  },
  {
    "id": 31933,
    "name": "ZenLine 编织线 0.55毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 137.0,
      "diameter": 0.55,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 137
    }
  },
  {
    "id": 31934,
    "name": "ZenLine 编织线 0.55毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 137.0,
      "diameter": 0.55,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.55,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 137
    }
  },
  {
    "id": 31954,
    "name": "发光单丝线 0.8毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 43.0,
      "diameter": 0.8,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 43
    }
  },
  {
    "id": 31955,
    "name": "发光单丝线 0.8毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 43.0,
      "diameter": 0.8,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 43
    }
  },
  {
    "id": 31956,
    "name": "发光单丝线 0.8毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 43.0,
      "diameter": 0.8,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.8,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 43
    }
  },
  {
    "id": 31957,
    "name": "发光单丝线 0.85毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 50.0,
      "diameter": 0.85,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 50
    }
  },
  {
    "id": 31958,
    "name": "发光单丝线 0.85毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 50.0,
      "diameter": 0.85,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 50
    }
  },
  {
    "id": 31959,
    "name": "发光单丝线 0.85毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 50.0,
      "diameter": 0.85,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.85,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 50
    }
  },
  {
    "id": 31960,
    "name": "发光单丝线 0.9毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 57.0,
      "diameter": 0.9,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 57
    }
  },
  {
    "id": 31961,
    "name": "发光单丝线 0.9毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 57.0,
      "diameter": 0.9,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 57
    }
  },
  {
    "id": 31962,
    "name": "发光单丝线 0.9毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 57.0,
      "diameter": 0.9,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.9,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 57
    }
  },
  {
    "id": 31963,
    "name": "发光单丝线 0.95毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 64.0,
      "diameter": 0.95,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 64
    }
  },
  {
    "id": 31964,
    "name": "发光单丝线 0.95毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 64.0,
      "diameter": 0.95,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 64
    }
  },
  {
    "id": 31965,
    "name": "发光单丝线 0.95毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 64.0,
      "diameter": 0.95,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 0.95,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 64
    }
  },
  {
    "id": 31966,
    "name": "发光单丝线 1.0毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 73.0,
      "diameter": 1.0,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 73
    }
  },
  {
    "id": 31967,
    "name": "发光单丝线 1.0毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 73.0,
      "diameter": 1.0,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 73
    }
  },
  {
    "id": 31968,
    "name": "发光单丝线 1.0毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 73.0,
      "diameter": 1.0,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 73
    }
  },
  {
    "id": 31969,
    "name": "发光单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 77.0,
      "diameter": 1.05,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 77
    }
  },
  {
    "id": 31970,
    "name": "发光单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 77.0,
      "diameter": 1.05,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 77
    }
  },
  {
    "id": 31971,
    "name": "发光单丝线 1.05毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 77.0,
      "diameter": 1.05,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.05,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 77
    }
  },
  {
    "id": 31972,
    "name": "发光单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 85.0,
      "diameter": 1.1,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 85
    }
  },
  {
    "id": 31973,
    "name": "发光单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 85.0,
      "diameter": 1.1,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 85
    }
  },
  {
    "id": 31974,
    "name": "发光单丝线 1.1毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 85.0,
      "diameter": 1.1,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.1,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 85
    }
  },
  {
    "id": 31975,
    "name": "发光单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 94.0,
      "diameter": 1.15,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 94
    }
  },
  {
    "id": 31976,
    "name": "发光单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 94.0,
      "diameter": 1.15,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 94
    }
  },
  {
    "id": 31977,
    "name": "发光单丝线 1.15毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 94.0,
      "diameter": 1.15,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.15,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 94
    }
  },
  {
    "id": 31978,
    "name": "发光单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 103.0,
      "diameter": 1.2,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 103
    }
  },
  {
    "id": 31979,
    "name": "发光单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 103.0,
      "diameter": 1.2,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 103
    }
  },
  {
    "id": 31980,
    "name": "发光单丝线 1.2毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 103.0,
      "diameter": 1.2,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.2,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 103
    }
  },
  {
    "id": 31981,
    "name": "发光单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 112.0,
      "diameter": 1.25,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 112
    }
  },
  {
    "id": 31982,
    "name": "发光单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 112.0,
      "diameter": 1.25,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 112
    }
  },
  {
    "id": 31983,
    "name": "发光单丝线 1.25毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 112.0,
      "diameter": 1.25,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.25,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 112
    }
  },
  {
    "id": 31984,
    "name": "发光单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 122.0,
      "diameter": 1.3,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 122
    }
  },
  {
    "id": 31985,
    "name": "发光单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 122.0,
      "diameter": 1.3,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 122
    }
  },
  {
    "id": 31986,
    "name": "发光单丝线 1.3毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 122.0,
      "diameter": 1.3,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.3,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 122
    }
  },
  {
    "id": 31987,
    "name": "发光单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 130.0,
      "diameter": 1.35,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 130
    }
  },
  {
    "id": 31988,
    "name": "发光单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 130.0,
      "diameter": 1.35,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 130
    }
  },
  {
    "id": 31989,
    "name": "发光单丝线 1.35毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 130.0,
      "diameter": 1.35,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.35,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 130
    }
  },
  {
    "id": 31990,
    "name": "发光单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 139.0,
      "diameter": 1.4,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 139
    }
  },
  {
    "id": 31991,
    "name": "发光单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 139.0,
      "diameter": 1.4,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 139
    }
  },
  {
    "id": 31992,
    "name": "发光单丝线 1.4毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 139.0,
      "diameter": 1.4,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.4,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 139
    }
  },
  {
    "id": 32016,
    "name": "发光编织线 0.39毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 54.0,
      "diameter": 0.39,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.39,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 54
    }
  },
  {
    "id": 32017,
    "name": "发光编织线 0.39毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 54.0,
      "diameter": 0.39,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.39,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 54
    }
  },
  {
    "id": 32018,
    "name": "发光编织线 0.39毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 54.0,
      "diameter": 0.39,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.39,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 54
    }
  },
  {
    "id": 32020,
    "name": "发光编织线 0.42毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 61.0,
      "diameter": 0.42,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.42,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 61
    }
  },
  {
    "id": 32021,
    "name": "发光编织线 0.42毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 61.0,
      "diameter": 0.42,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.42,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 61
    }
  },
  {
    "id": 32022,
    "name": "发光编织线 0.42毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 61.0,
      "diameter": 0.42,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.42,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 61
    }
  },
  {
    "id": 32023,
    "name": "发光编织线 0.45毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 70.0,
      "diameter": 0.45,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 70
    }
  },
  {
    "id": 32024,
    "name": "发光编织线 0.45毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 70.0,
      "diameter": 0.45,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 70
    }
  },
  {
    "id": 32025,
    "name": "发光编织线 0.45毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 70.0,
      "diameter": 0.45,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 70
    }
  },
  {
    "id": 32026,
    "name": "发光编织线 0.48毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 81.0,
      "diameter": 0.48,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.48,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 81
    }
  },
  {
    "id": 32027,
    "name": "发光编织线 0.48毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 81.0,
      "diameter": 0.48,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.48,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 81
    }
  },
  {
    "id": 32028,
    "name": "发光编织线 0.48毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 81.0,
      "diameter": 0.48,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.48,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 81
    }
  },
  {
    "id": 32029,
    "name": "发光编织线 0.51毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 90.0,
      "diameter": 0.51,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.51,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 90
    }
  },
  {
    "id": 32030,
    "name": "发光编织线 0.51毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 90.0,
      "diameter": 0.51,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.51,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 90
    }
  },
  {
    "id": 32031,
    "name": "发光编织线 0.51毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 90.0,
      "diameter": 0.51,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.51,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 90
    }
  },
  {
    "id": 32033,
    "name": "发光编织线 0.54毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 100.0,
      "diameter": 0.54,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.54,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 100
    }
  },
  {
    "id": 32034,
    "name": "发光编织线 0.54毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 100.0,
      "diameter": 0.54,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.54,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 100
    }
  },
  {
    "id": 32035,
    "name": "发光编织线 0.54毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 100.0,
      "diameter": 0.54,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.54,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 100
    }
  },
  {
    "id": 32036,
    "name": "发光编织线 0.57毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 109.0,
      "diameter": 0.57,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.57,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 109
    }
  },
  {
    "id": 32037,
    "name": "发光编织线 0.57毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 109.0,
      "diameter": 0.57,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.57,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 109
    }
  },
  {
    "id": 32038,
    "name": "发光编织线 0.57毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 109.0,
      "diameter": 0.57,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.57,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 109
    }
  },
  {
    "id": 32617,
    "name": "发光单丝线 1.45毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 500.0,
      "testKg": 145.0,
      "diameter": 1.45,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 145
    }
  },
  {
    "id": 32618,
    "name": "发光单丝线 1.45毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 1000.0,
      "testKg": 145.0,
      "diameter": 1.45,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 145
    }
  },
  {
    "id": 32619,
    "name": "发光单丝线 1.45毫米",
    "cls": "Line",
    "subType": 180,
    "attrs": {
      "length": 2500.0,
      "testKg": 145.0,
      "diameter": 1.45,
      "color": "葡萄红"
    },
    "hidden": {
      "thickness": 1.45,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 145
    }
  },
  {
    "id": 32620,
    "name": "发光编织线 0.6毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 120.0,
      "diameter": 0.6,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 120
    }
  },
  {
    "id": 32621,
    "name": "发光编织线 0.6毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 120.0,
      "diameter": 0.6,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 120
    }
  },
  {
    "id": 32622,
    "name": "发光编织线 0.6毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 120.0,
      "diameter": 0.6,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.6,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 120
    }
  },
  {
    "id": 32623,
    "name": "发光编织线 0.63毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 133.0,
      "diameter": 0.63,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.63,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 133
    }
  },
  {
    "id": 32624,
    "name": "发光编织线 0.63毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 133.0,
      "diameter": 0.63,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.63,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 133
    }
  },
  {
    "id": 32625,
    "name": "发光编织线 0.63毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 133.0,
      "diameter": 0.63,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.63,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 133
    }
  },
  {
    "id": 32626,
    "name": "发光编织线 0.66毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 500.0,
      "testKg": 147.0,
      "diameter": 0.66,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.66,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 147
    }
  },
  {
    "id": 32627,
    "name": "发光编织线 0.66毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 1000.0,
      "testKg": 147.0,
      "diameter": 0.66,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.66,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 147
    }
  },
  {
    "id": 32628,
    "name": "发光编织线 0.66毫米",
    "cls": "Line",
    "subType": 179,
    "attrs": {
      "length": 2500.0,
      "testKg": 147.0,
      "diameter": 0.66,
      "color": "鲜绿色"
    },
    "hidden": {
      "thickness": 0.66,
      "toughness": 0.687,
      "extensibility": 0,
      "buoyancy": 0.1,
      "visibility": -3,
      "maxLoad": 147
    }
  },
  {
    "id": 3160,
    "name": "单丝线前导线 0.09",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 0.9,
      "diameter": 0.09,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.09,
      "visibility": 3,
      "maxLoad": 0.9,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 4140,
    "name": "单丝线前导线 0.1",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 1.2,
      "diameter": 0.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.1,
      "visibility": 3,
      "maxLoad": 1.2,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 6900,
    "name": "单丝线前导线 0.1",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 1.2,
      "diameter": 0.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.1,
      "visibility": 3,
      "maxLoad": 1.2,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 6910,
    "name": "单丝线前导线 0.12",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 1.85,
      "diameter": 0.12,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.12,
      "visibility": 2,
      "maxLoad": 1.85,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 4150,
    "name": "单丝线前导线 0.12",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 1.85,
      "diameter": 0.12,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.12,
      "visibility": 2,
      "maxLoad": 1.85,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 4160,
    "name": "单丝线前导线 0.14",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 2.5,
      "diameter": 0.14,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.14,
      "visibility": 2,
      "maxLoad": 2.5,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 6920,
    "name": "单丝线前导线 0.14",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 2.5,
      "diameter": 0.14,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.14,
      "visibility": 2,
      "maxLoad": 2.5,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 4170,
    "name": "单丝线前导线 0.16",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 3.15,
      "diameter": 0.16,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.16,
      "visibility": 1,
      "maxLoad": 3.15,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 6940,
    "name": "单丝线前导线 0.18",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 3.8,
      "diameter": 0.18,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.18,
      "visibility": 1,
      "maxLoad": 3.8,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 6950,
    "name": "单丝线前导线 0.2",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 4.4,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": 1,
      "maxLoad": 4.4,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 4190,
    "name": "单丝线前导线 0.2",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 4.4,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": 1,
      "maxLoad": 4.4,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 4200,
    "name": "单丝线前导线 0.22",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 5.0,
      "diameter": 0.22,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.22,
      "visibility": 0,
      "maxLoad": 5,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 4660,
    "name": "单丝线短缰绳 0.35",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 12.5,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -1,
      "maxLoad": 12.5,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 6990,
    "name": "单丝线短缰绳 0.35",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 12.5,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -1,
      "maxLoad": 12.5,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 6970,
    "name": "单丝线前导线 0.25",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 6.5,
      "diameter": 0.25,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.25,
      "visibility": 0,
      "maxLoad": 6.5,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 4640,
    "name": "单丝线前导线 0.25",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 6.5,
      "diameter": 0.25,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.25,
      "visibility": 0,
      "maxLoad": 6.5,
      "flexibility": 1,
      "toughness": 0.683
    }
  },
  {
    "id": 6980,
    "name": "单丝线前导线 0.3",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 9.0,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -1,
      "maxLoad": 9,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 4650,
    "name": "单丝线前导线 0.3",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 9.0,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -1,
      "maxLoad": 9,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 7000,
    "name": "单丝线短缰绳 0.4",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 15.0,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -1,
      "maxLoad": 15,
      "flexibility": 1,
      "toughness": 0.683
    }
  },
  {
    "id": 4670,
    "name": "单丝线短缰绳 0.4",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 15.0,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -1,
      "maxLoad": 15,
      "flexibility": 1,
      "toughness": 0.683
    }
  },
  {
    "id": 7020,
    "name": "单丝线前导线 0.5",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 19.5,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -1,
      "maxLoad": 19.5,
      "flexibility": 1,
      "toughness": 0.683
    }
  },
  {
    "id": 4680,
    "name": "单丝线短缰绳 0.45",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 17.0,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -1,
      "maxLoad": 17,
      "flexibility": 1,
      "toughness": 0.683
    }
  },
  {
    "id": 7010,
    "name": "单丝线短缰绳 0.45",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 17.0,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -1,
      "maxLoad": 17,
      "flexibility": 1,
      "toughness": 0.683
    }
  },
  {
    "id": 5820,
    "name": "单丝线短缰绳 0.09",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 0.5,
      "testKg": 0.9,
      "diameter": 0.09,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.09,
      "visibility": 3,
      "maxLoad": 0.9,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 5830,
    "name": "单丝线短缰绳 0.09",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 1.0,
      "testKg": 0.9,
      "diameter": 0.09,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.09,
      "visibility": 3,
      "maxLoad": 0.9,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 5840,
    "name": "单丝线短缰绳 0.1",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 0.5,
      "testKg": 1.2,
      "diameter": 0.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.1,
      "visibility": 3,
      "maxLoad": 1.2,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 5850,
    "name": "单丝线短缰绳 0.1",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 1.0,
      "testKg": 1.2,
      "diameter": 0.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.1,
      "visibility": 3,
      "maxLoad": 1.2,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 5860,
    "name": "单丝线短缰绳 0.12",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 0.5,
      "testKg": 1.85,
      "diameter": 0.12,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.12,
      "visibility": 2,
      "maxLoad": 1.85,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 5870,
    "name": "单丝线短缰绳 0.12",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 1.0,
      "testKg": 1.85,
      "diameter": 0.12,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.12,
      "visibility": 2,
      "maxLoad": 1.85,
      "flexibility": 1,
      "toughness": 0.68
    }
  },
  {
    "id": 7550,
    "name": "鲤鱼前导线7.7千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 7.7,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 7.7,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 7560,
    "name": "鲤鱼前导线11.35千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 11.35,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 11.35,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 7570,
    "name": "鲤鱼前导线15.9千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 15.9,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 15.9,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 7580,
    "name": "鲤鱼前导线20.4千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 20.4,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -3,
      "maxLoad": 20.4,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 10250,
    "name": "鲤鱼前导线13.6千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 13.6,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 13.6,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 10260,
    "name": "鲤鱼前导线18.15千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 18.15,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 18.15,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 10280,
    "name": "鲤鱼前导线7.7千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 7.7,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 7.7,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 10290,
    "name": "鲤鱼前导线11.35千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 11.35,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 11.35,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 10300,
    "name": "鲤鱼前导线15.9千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 15.9,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 15.9,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 10310,
    "name": "鲤鱼前导线20.4千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 20.4,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -3,
      "maxLoad": 20.4,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 10320,
    "name": "鲤鱼前导线24.9千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 23.6,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -3,
      "maxLoad": 23.6,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 10330,
    "name": "鲤鱼前导线27.2千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 25.4,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -3,
      "maxLoad": 25.4,
      "flexibility": 1,
      "toughness": 0.2
    }
  },
  {
    "id": 10340,
    "name": "鲤鱼前导线13.6千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 13.6,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 13.6,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 10350,
    "name": "鲤鱼前导线18.15千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 18.15,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 18.15,
      "flexibility": 1,
      "toughness": 0.1
    }
  },
  {
    "id": 14045,
    "name": "钛丝前导线0.1",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 3.2,
      "diameter": 0.1,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.1,
      "visibility": -1,
      "maxLoad": 3.2,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14055,
    "name": "钛丝前导线0.12",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 5.0,
      "diameter": 0.12,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.12,
      "visibility": -1,
      "maxLoad": 5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14085,
    "name": "钛丝前导线0.13",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 5.8,
      "diameter": 0.13,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.13,
      "visibility": -1,
      "maxLoad": 5.8,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14095,
    "name": "钛丝前导线0.15",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 6.9,
      "diameter": 0.15,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.15,
      "visibility": -1,
      "maxLoad": 6.9,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14105,
    "name": "钛丝前导线0.15",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 6.9,
      "diameter": 0.15,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.15,
      "visibility": -1,
      "maxLoad": 6.9,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14125,
    "name": "钛丝前导线0.18",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 8.5,
      "diameter": 0.18,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.18,
      "visibility": -1,
      "maxLoad": 8.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14115,
    "name": "钛丝前导线0.18",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 8.5,
      "diameter": 0.18,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.18,
      "visibility": -1,
      "maxLoad": 8.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14145,
    "name": "钛丝前导线0.2",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 10.1,
      "diameter": 0.2,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": -2,
      "maxLoad": 10.1,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14155,
    "name": "钛丝前导线0.22",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 11.8,
      "diameter": 0.22,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.22,
      "visibility": -2,
      "maxLoad": 11.8,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14175,
    "name": "钛丝前导线0.28",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 14.5,
      "diameter": 0.28,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.28,
      "visibility": -2,
      "maxLoad": 14.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14185,
    "name": "钛丝前导线0.28",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 14.5,
      "diameter": 0.28,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.28,
      "visibility": -2,
      "maxLoad": 14.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14195,
    "name": "钛丝前导线0.3",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 18.6,
      "diameter": 0.3,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -3,
      "maxLoad": 18.6,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14205,
    "name": "钛丝前导线0.3",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 18.6,
      "diameter": 0.3,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -3,
      "maxLoad": 18.6,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14215,
    "name": "钛丝前导线0.35",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 25.1,
      "diameter": 0.35,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -3,
      "maxLoad": 25.1,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14235,
    "name": "钛丝前导线0.4",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 31.6,
      "diameter": 0.4,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -3,
      "maxLoad": 31.6,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14245,
    "name": "钛丝前导线0.4",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 31.6,
      "diameter": 0.4,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -3,
      "maxLoad": 31.6,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14255,
    "name": "钛丝前导线0.45",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 37.0,
      "diameter": 0.45,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -3,
      "maxLoad": 37,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14265,
    "name": "钛丝前导线0.45",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 37.0,
      "diameter": 0.45,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -3,
      "maxLoad": 37,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14275,
    "name": "钛丝前导线0.1",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 3.2,
      "diameter": 0.1,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.1,
      "visibility": -1,
      "maxLoad": 3.2,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14285,
    "name": "钛丝前导线0.1",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 3.2,
      "diameter": 0.1,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.1,
      "visibility": 0,
      "maxLoad": 3.2,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14295,
    "name": "钛丝前导线0.12",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 5.0,
      "diameter": 0.12,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.12,
      "visibility": -1,
      "maxLoad": 5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14305,
    "name": "钛丝前导线0.12",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 5.0,
      "diameter": 0.12,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.12,
      "visibility": -1,
      "maxLoad": 5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14325,
    "name": "钛丝前导线0.13",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 5.8,
      "diameter": 0.13,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.13,
      "visibility": -1,
      "maxLoad": 5.8,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14315,
    "name": "钛丝前导线0.13",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 5.8,
      "diameter": 0.13,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.13,
      "visibility": -1,
      "maxLoad": 5.8,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14335,
    "name": "钛丝前导线0.15",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 6.9,
      "diameter": 0.15,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.15,
      "visibility": -1,
      "maxLoad": 6.9,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14345,
    "name": "钛丝前导线0.15",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 6.9,
      "diameter": 0.15,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.15,
      "visibility": -1,
      "maxLoad": 6.9,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14355,
    "name": "钛丝前导线0.18",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 8.5,
      "diameter": 0.18,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.18,
      "visibility": -1,
      "maxLoad": 8.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14365,
    "name": "钛丝前导线0.18",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 8.5,
      "diameter": 0.18,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.18,
      "visibility": -1,
      "maxLoad": 8.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14375,
    "name": "钛丝前导线0.2",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 10.1,
      "diameter": 0.2,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": -2,
      "maxLoad": 10.1,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14385,
    "name": "钛丝前导线0.2",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 10.1,
      "diameter": 0.2,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": -2,
      "maxLoad": 10.1,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14395,
    "name": "钛丝前导线0.22",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 11.8,
      "diameter": 0.22,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.22,
      "visibility": -2,
      "maxLoad": 11.8,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14405,
    "name": "钛丝前导线0.22",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 11.8,
      "diameter": 0.22,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.22,
      "visibility": -2,
      "maxLoad": 11.8,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14415,
    "name": "钛丝前导线0.28",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 14.5,
      "diameter": 0.28,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.28,
      "visibility": -2,
      "maxLoad": 14.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14425,
    "name": "钛丝前导线0.28",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 14.5,
      "diameter": 0.28,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.28,
      "visibility": -2,
      "maxLoad": 14.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14435,
    "name": "钛丝前导线0.3",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 18.6,
      "diameter": 0.3,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -3,
      "maxLoad": 18.6,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14445,
    "name": "钛丝前导线0.3",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 18.6,
      "diameter": 0.3,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -3,
      "maxLoad": 18.6,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14455,
    "name": "钛丝前导线0.35",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 25.1,
      "diameter": 0.35,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -3,
      "maxLoad": 25.1,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14465,
    "name": "钛丝前导线0.35",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 25.1,
      "diameter": 0.35,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -3,
      "maxLoad": 25.1,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14475,
    "name": "钛丝前导线0.4",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 31.6,
      "diameter": 0.4,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -3,
      "maxLoad": 31.6,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14485,
    "name": "钛丝前导线0.4",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 31.6,
      "diameter": 0.4,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -3,
      "maxLoad": 31.6,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14495,
    "name": "钛丝前导线0.45",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 37.0,
      "diameter": 0.45,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -3,
      "maxLoad": 37,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14505,
    "name": "钛丝前导线0.45",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 37.0,
      "diameter": 0.45,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -3,
      "maxLoad": 37,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 14525,
    "name": "碳氟前导线0.2",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 2.7,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": 0,
      "maxLoad": 2.7,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14515,
    "name": "碳氟前导线0.2",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 2.7,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": 0,
      "maxLoad": 2.7,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14535,
    "name": "碳氟前导线0.23",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 3.6,
      "diameter": 0.23,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.23,
      "visibility": 0,
      "maxLoad": 3.6,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14545,
    "name": "碳氟前导线0.23",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 3.6,
      "diameter": 0.23,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.23,
      "visibility": 0,
      "maxLoad": 3.6,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14565,
    "name": "碳氟前导线0.28",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 4.5,
      "diameter": 0.28,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.28,
      "visibility": -1,
      "maxLoad": 4.5,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14555,
    "name": "碳氟前导线0.28",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 4.5,
      "diameter": 0.28,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.28,
      "visibility": -1,
      "maxLoad": 4.5,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14575,
    "name": "碳氟前导线0.3",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 5.5,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -1,
      "maxLoad": 5.5,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14585,
    "name": "碳氟前导线0.3",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 5.5,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -1,
      "maxLoad": 5.5,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14595,
    "name": "碳氟前导线0.35",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 6.8,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -1,
      "maxLoad": 6.8,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14645,
    "name": "碳氟前导线0.4",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 9.1,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -1,
      "maxLoad": 9.1,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14655,
    "name": "碳氟前导线0.45",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -1,
      "maxLoad": 11.3,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14685,
    "name": "碳氟前导线0.5",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 12.7,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -1,
      "maxLoad": 12.7,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14705,
    "name": "碳氟前导线0.54",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 15.2,
      "diameter": 0.54,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.54,
      "visibility": -1,
      "maxLoad": 15.2,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14715,
    "name": "碳氟前导线0.6",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 18.1,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -1,
      "maxLoad": 18.1,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14725,
    "name": "碳氟前导线0.6",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 18.1,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -1,
      "maxLoad": 18.1,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14735,
    "name": "碳氟前导线0.65",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 20.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.65,
      "visibility": -1,
      "maxLoad": 20,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14745,
    "name": "碳氟前导线0.65",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 20.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.65,
      "visibility": -1,
      "maxLoad": 20,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14755,
    "name": "碳氟前导线0.2",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 2.7,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": 0,
      "maxLoad": 2.7,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14765,
    "name": "碳氟前导线0.2",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 2.7,
      "diameter": 0.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.2,
      "visibility": 0,
      "maxLoad": 2.7,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14775,
    "name": "碳氟前导线0.23",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 3.6,
      "diameter": 0.23,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.23,
      "visibility": 0,
      "maxLoad": 3.6,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14785,
    "name": "碳氟前导线0.23",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 3.6,
      "diameter": 0.23,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.23,
      "visibility": 0,
      "maxLoad": 3.6,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14795,
    "name": "碳氟前导线0.28",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 4.5,
      "diameter": 0.28,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.28,
      "visibility": -1,
      "maxLoad": 4.5,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14805,
    "name": "碳氟前导线0.28",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 4.5,
      "diameter": 0.28,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.28,
      "visibility": -1,
      "maxLoad": 4.5,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14815,
    "name": "碳氟前导线0.3",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 5.5,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -1,
      "maxLoad": 5.5,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14825,
    "name": "碳氟前导线0.3",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 5.5,
      "diameter": 0.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.3,
      "visibility": -1,
      "maxLoad": 5.5,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14835,
    "name": "碳氟前导线0.35",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 6.8,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -1,
      "maxLoad": 6.8,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14845,
    "name": "碳氟前导线0.35",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 6.8,
      "diameter": 0.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.35,
      "visibility": -1,
      "maxLoad": 6.8,
      "flexibility": 1,
      "toughness": 0.686
    }
  },
  {
    "id": 14865,
    "name": "碳氟前导线0.4",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 9.1,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -1,
      "maxLoad": 9.1,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14855,
    "name": "碳氟前导线0.4",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 9.1,
      "diameter": 0.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.4,
      "visibility": -1,
      "maxLoad": 9.1,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14875,
    "name": "碳氟前导线0.45",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -1,
      "maxLoad": 11.3,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14885,
    "name": "碳氟前导线 0.45",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 11.3,
      "diameter": 0.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -1,
      "maxLoad": 11.3,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14905,
    "name": "碳氟前导线0.5",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 12.7,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -1,
      "maxLoad": 12.7,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14895,
    "name": "碳氟前导线0.5",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 12.7,
      "diameter": 0.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -1,
      "maxLoad": 12.7,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14915,
    "name": "碳氟前导线0.54",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 15.2,
      "diameter": 0.54,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.54,
      "visibility": -1,
      "maxLoad": 15.2,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14925,
    "name": "碳氟前导线0.54",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 15.2,
      "diameter": 0.54,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.54,
      "visibility": -1,
      "maxLoad": 15.2,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14945,
    "name": "碳氟前导线0.6",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 18.1,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -1,
      "maxLoad": 18.1,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14935,
    "name": "碳氟前导线0.6",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 18.1,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -1,
      "maxLoad": 18.1,
      "flexibility": 1,
      "toughness": 0.69
    }
  },
  {
    "id": 14955,
    "name": "碳氟前导线0.65",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 20.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -1,
      "maxLoad": 20,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14965,
    "name": "碳氟前导线0.65",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 20.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -1,
      "maxLoad": 20,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 13710,
    "name": "单丝线前导线 0.55",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 23.3,
      "diameter": 0.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.55,
      "visibility": -1,
      "maxLoad": 23.3,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 13730,
    "name": "单丝线前导线 0.6",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 27.5,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -2,
      "maxLoad": 27.5,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 13740,
    "name": "单丝线前导线 0.6",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 27.5,
      "diameter": 0.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -2,
      "maxLoad": 27.5,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 13750,
    "name": "单丝线前导线 0.65",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 32.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.65,
      "visibility": -2,
      "maxLoad": 32,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 13760,
    "name": "单丝线前导线 0.65",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 32.0,
      "diameter": 0.65,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.65,
      "visibility": -2,
      "maxLoad": 32,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 14550,
    "name": "碳氟前导线0.7",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 24.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "visibility": -2,
      "maxLoad": 24,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14570,
    "name": "碳氟前导线0.7",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 24.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "visibility": -2,
      "maxLoad": 24,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14560,
    "name": "碳氟前导线0.7",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 24.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "visibility": -2,
      "maxLoad": 24,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14580,
    "name": "碳氟前导线0.7",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 24.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "visibility": -2,
      "maxLoad": 24,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14590,
    "name": "碳氟前导线0.75",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 27.5,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "visibility": -2,
      "maxLoad": 27.5,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14600,
    "name": "碳氟前导线0.75",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 27.5,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "visibility": -2,
      "maxLoad": 27.5,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14610,
    "name": "碳氟前导线0.75",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 27.5,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "visibility": -2,
      "maxLoad": 27.5,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14620,
    "name": "碳氟前导线0.75",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 27.5,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "visibility": -2,
      "maxLoad": 27.5,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14630,
    "name": "碳氟前导线0.8",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 32,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14660,
    "name": "碳氟前导线0.8",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 32,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14640,
    "name": "碳氟前导线0.8",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 32,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 14650,
    "name": "碳氟前导线0.8",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 32,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 16160,
    "name": "单丝线前导线0.62",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 29.75,
      "diameter": 0.62,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.62,
      "visibility": -2,
      "maxLoad": 29.75,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 16250,
    "name": "单丝线前导线0.62",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 29.75,
      "diameter": 0.62,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.62,
      "visibility": -2,
      "maxLoad": 29.75,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 27300,
    "name": "单丝线前导线0.7",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 37.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "visibility": -2,
      "maxLoad": 37,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 27310,
    "name": "单丝线前导线0.7",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 37.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "visibility": -2,
      "maxLoad": 37,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 27320,
    "name": "碳氟前导线0.85",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 36.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "visibility": -2,
      "maxLoad": 36,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 27330,
    "name": "碳氟前导线0.85",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 36.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "visibility": -2,
      "maxLoad": 36,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 27340,
    "name": "碳氟前导线0.85",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 36.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "visibility": -2,
      "maxLoad": 36,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 27370,
    "name": "钛丝前导线0.47",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 39.5,
      "diameter": 0.47,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.47,
      "visibility": -3,
      "maxLoad": 39.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 27390,
    "name": "钛丝前导线0.47",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 39.5,
      "diameter": 0.47,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.47,
      "visibility": -3,
      "maxLoad": 39.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 27380,
    "name": "钛丝前导线0.47",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 39.5,
      "diameter": 0.47,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.47,
      "visibility": -3,
      "maxLoad": 39.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 28510,
    "name": "碳氟前导线0.87",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.87,
      "visibility": -2,
      "maxLoad": 38,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 28520,
    "name": "碳氟前导线0.87",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.25,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.87,
      "visibility": -2,
      "maxLoad": 38,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 28530,
    "name": "碳氟前导线0.87",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.87,
      "visibility": -2,
      "maxLoad": 38,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 28540,
    "name": "钛丝前导线0.48",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 41.5,
      "diameter": 0.48,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 41.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 28550,
    "name": "钛丝前导线0.48",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 41.5,
      "diameter": 0.48,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 41.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 28560,
    "name": "钛丝前导线0.48",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 41.5,
      "diameter": 0.48,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 41.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 28570,
    "name": "钛丝前导线0.48",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 41.5,
      "diameter": 0.48,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 41.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 28580,
    "name": "钛丝前导线0.49",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 43.5,
      "diameter": 0.49,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.49,
      "visibility": -3,
      "maxLoad": 43.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 28590,
    "name": "钛丝前导线0.49",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 43.5,
      "diameter": 0.49,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.49,
      "visibility": -3,
      "maxLoad": 43.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 28600,
    "name": "钛丝前导线0.49",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.25,
      "testKg": 43.5,
      "diameter": 0.49,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.49,
      "visibility": -3,
      "maxLoad": 43.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 28620,
    "name": "单丝线前导线0.75",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 39.0,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "visibility": -2,
      "maxLoad": 39,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 28630,
    "name": "单丝线前导线0.75",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 39.0,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "visibility": -2,
      "maxLoad": 39,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 30533,
    "name": "Club-Series 鲤鱼前导线29.5千克",
    "cls": "Leader",
    "subType": 132,
    "attrs": {
      "length": 0.5,
      "testKg": 29.5,
      "color": "深绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -3,
      "maxLoad": 29.5,
      "flexibility": 1,
      "toughness": 0.2
    }
  },
  {
    "id": 30534,
    "name": "Club-Series 碳氟前导线0.8",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 32.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 32,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30535,
    "name": "Club-Series 碳氟前导线0.87",
    "cls": "Leader",
    "subType": 68,
    "attrs": {
      "length": 0.5,
      "testKg": 38.0,
      "diameter": 0.87,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.87,
      "visibility": -2,
      "maxLoad": 38,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30536,
    "name": "Club-Series 单丝线前导线0.7",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 37.0,
      "diameter": 0.7,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.7,
      "visibility": -2,
      "maxLoad": 37,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 30537,
    "name": "Club-Series 单丝线前导线0.75",
    "cls": "Leader",
    "subType": 67,
    "attrs": {
      "length": 2.0,
      "testKg": 39.0,
      "diameter": 0.75,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.75,
      "visibility": -2,
      "maxLoad": 39,
      "flexibility": 1,
      "toughness": 0.687
    }
  },
  {
    "id": 30538,
    "name": "Club-Series 钛丝前导线0.45",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 37.0,
      "diameter": 0.45,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -3,
      "maxLoad": 37,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 30539,
    "name": "Club-Series 钛丝前导线0.49",
    "cls": "Leader",
    "subType": 148,
    "attrs": {
      "length": 0.5,
      "testKg": 43.5,
      "diameter": 0.49,
      "color": "黑色"
    },
    "hidden": {
      "thickness": 0.49,
      "visibility": -3,
      "maxLoad": 43.5,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 30744,
    "name": "HinomaruClear 碳氟前导线0.9",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 45.0,
      "diameter": 0.9,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.9,
      "visibility": -2,
      "maxLoad": 45,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30745,
    "name": "HinomaruClear 碳氟前导线0.9",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 45.0,
      "diameter": 0.9,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.9,
      "visibility": -2,
      "maxLoad": 45,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30746,
    "name": "HinomaruClear 碳氟前导线0.9",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 45.0,
      "diameter": 0.9,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.9,
      "visibility": -2,
      "maxLoad": 45,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30747,
    "name": "HinomaruClear 碳氟前导线0.95",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 50.0,
      "diameter": 0.95,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.95,
      "visibility": -2,
      "maxLoad": 50,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30748,
    "name": "HinomaruClear 碳氟前导线0.95",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 50.0,
      "diameter": 0.95,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.95,
      "visibility": -2,
      "maxLoad": 50,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30749,
    "name": "HinomaruClear 碳氟前导线0.95",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 50.0,
      "diameter": 0.95,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.95,
      "visibility": -2,
      "maxLoad": 50,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30750,
    "name": "HinomaruClear 碳氟前导线0.95",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 50.0,
      "diameter": 0.95,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.95,
      "visibility": -2,
      "maxLoad": 50,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30752,
    "name": "HinomaruClear 碳氟前导线1.00",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 55.0,
      "diameter": 1.0,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 55,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30754,
    "name": "HinomaruClear 碳氟前导线1.0",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 55.0,
      "diameter": 1.0,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 55,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30755,
    "name": "HinomaruClear 碳氟前导线1.05",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 60.0,
      "diameter": 1.05,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.05,
      "visibility": -2,
      "maxLoad": 60,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30756,
    "name": "HinomaruClear 碳氟前导线1.05",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 60.0,
      "diameter": 1.05,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.05,
      "visibility": -2,
      "maxLoad": 60,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30757,
    "name": "HinomaruClear 碳氟前导线1.05",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 60.0,
      "diameter": 1.05,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.05,
      "visibility": -2,
      "maxLoad": 60,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30758,
    "name": "HinomaruClear 碳氟前导线1.05",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 60.0,
      "diameter": 1.05,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.05,
      "visibility": -2,
      "maxLoad": 60,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30759,
    "name": "HinomaruClear 碳氟前导线1.1",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 65.0,
      "diameter": 1.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.1,
      "visibility": -2,
      "maxLoad": 65,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30760,
    "name": "HinomaruClear 碳氟前导线1.1",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 65.0,
      "diameter": 1.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.1,
      "visibility": -2,
      "maxLoad": 65,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30761,
    "name": "HinomaruClear 碳氟前导线1.1",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 65.0,
      "diameter": 1.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.1,
      "visibility": -2,
      "maxLoad": 65,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30762,
    "name": "HinomaruClear 碳氟前导线1.1",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 65.0,
      "diameter": 1.1,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.1,
      "visibility": -2,
      "maxLoad": 65,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30763,
    "name": "HinomaruClear 碳氟前导线1.15",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 70.0,
      "diameter": 1.15,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.15,
      "visibility": -2,
      "maxLoad": 70,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30764,
    "name": "HinomaruClear 碳氟前导线1.15",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 70.0,
      "diameter": 1.15,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.15,
      "visibility": -2,
      "maxLoad": 70,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30765,
    "name": "HinomaruClear 碳氟前导线1.15",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 70.0,
      "diameter": 1.15,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.15,
      "visibility": -2,
      "maxLoad": 70,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30766,
    "name": "HinomaruClear 碳氟前导线1.15",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 70.0,
      "diameter": 1.15,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.15,
      "visibility": -2,
      "maxLoad": 70,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30767,
    "name": "HinomaruClear 碳氟前导线1.2",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 75.0,
      "diameter": 1.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.2,
      "visibility": -2,
      "maxLoad": 75,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30768,
    "name": "HinomaruClear 碳氟前导线1.2",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 75.0,
      "diameter": 1.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.2,
      "visibility": -2,
      "maxLoad": 75,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30769,
    "name": "HinomaruClear 碳氟前导线1.2",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 75.0,
      "diameter": 1.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.2,
      "visibility": -2,
      "maxLoad": 75,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30770,
    "name": "HinomaruClear 碳氟前导线1.2",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 75.0,
      "diameter": 1.2,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.2,
      "visibility": -2,
      "maxLoad": 75,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30771,
    "name": "HinomaruClear 碳氟前导线1.25",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 80.0,
      "diameter": 1.25,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.25,
      "visibility": -2,
      "maxLoad": 80,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30772,
    "name": "HinomaruClear 碳氟前导线1.25",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 80.0,
      "diameter": 1.25,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.25,
      "visibility": -2,
      "maxLoad": 80,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30773,
    "name": "HinomaruClear 碳氟前导线1.25",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 80.0,
      "diameter": 1.25,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.25,
      "visibility": -2,
      "maxLoad": 80,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30774,
    "name": "HinomaruClear 碳氟前导线1.25",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 80.0,
      "diameter": 1.25,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.25,
      "visibility": -2,
      "maxLoad": 80,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30775,
    "name": "HinomaruClear 碳氟前导线1.3",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 85.0,
      "diameter": 1.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.3,
      "visibility": -2,
      "maxLoad": 85,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30777,
    "name": "HinomaruClear 碳氟前导线1.3",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 85.0,
      "diameter": 1.3,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.3,
      "visibility": -2,
      "maxLoad": 85,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30799,
    "name": "HinomaruClear 碳氟前导线0.8",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 35.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 35,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30800,
    "name": "HinomaruClear 碳氟前导线0.8",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 35.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 35,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30801,
    "name": "HinomaruClear 碳氟前导线0.8",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 35.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 35,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30802,
    "name": "HinomaruClear 碳氟前导线0.8",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 35.0,
      "diameter": 0.8,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.8,
      "visibility": -2,
      "maxLoad": 35,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30803,
    "name": "HinomaruClear 碳氟前导线0.85",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 40.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "visibility": -2,
      "maxLoad": 40,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30804,
    "name": "HinomaruClear 碳氟前导线0.85",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 40.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "visibility": -2,
      "maxLoad": 40,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30805,
    "name": "HinomaruClear 碳氟前导线0.85",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 40.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "visibility": -2,
      "maxLoad": 40,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 30806,
    "name": "HinomaruClear 碳氟前导线0.85",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 40.0,
      "diameter": 0.85,
      "color": "透明"
    },
    "hidden": {
      "thickness": 0.85,
      "visibility": -2,
      "maxLoad": 40,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31673,
    "name": "HinomaruClear 碳氟前导线 1.35",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 90.0,
      "diameter": 1.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.35,
      "visibility": -2,
      "maxLoad": 90,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31674,
    "name": "HinomaruClear 碳氟前导线 1.35",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 90.0,
      "diameter": 1.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.35,
      "visibility": -2,
      "maxLoad": 90,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31675,
    "name": "HinomaruClear 碳氟前导线 1.35",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 90.0,
      "diameter": 1.35,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.35,
      "visibility": -2,
      "maxLoad": 90,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31676,
    "name": "HinomaruClear 碳氟前导线 1.4",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 96.0,
      "diameter": 1.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.4,
      "visibility": -2,
      "maxLoad": 96,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31677,
    "name": "HinomaruClear 碳氟前导线 1.4",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 96.0,
      "diameter": 1.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.4,
      "visibility": -2,
      "maxLoad": 96,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31678,
    "name": "HinomaruClear 碳氟前导线 1.4",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 96.0,
      "diameter": 1.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.4,
      "visibility": -2,
      "maxLoad": 96,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31679,
    "name": "HinomaruClear 碳氟前导线 1.4",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 96.0,
      "diameter": 1.4,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.4,
      "visibility": -2,
      "maxLoad": 96,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31681,
    "name": "HinomaruClear 碳氟前导线 1.45",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 103.0,
      "diameter": 1.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.45,
      "visibility": -2,
      "maxLoad": 103,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31682,
    "name": "HinomaruClear 碳氟前导线 1.45",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 103.0,
      "diameter": 1.45,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.45,
      "visibility": -2,
      "maxLoad": 103,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31684,
    "name": "HinomaruClear 碳氟前导线 1.5",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 109.0,
      "diameter": 1.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.5,
      "visibility": -2,
      "maxLoad": 109,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31685,
    "name": "HinomaruClear 碳氟前导线 1.5",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 109.0,
      "diameter": 1.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.5,
      "visibility": -2,
      "maxLoad": 109,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31686,
    "name": "HinomaruClear 碳氟前导线 1.5",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 109.0,
      "diameter": 1.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.5,
      "visibility": -2,
      "maxLoad": 109,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31687,
    "name": "HinomaruClear 碳氟前导线 1.5",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 109.0,
      "diameter": 1.5,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.5,
      "visibility": -2,
      "maxLoad": 109,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31690,
    "name": "HinomaruClear 碳氟前导线 1.55",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 115.0,
      "diameter": 1.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.55,
      "visibility": -2,
      "maxLoad": 115,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31688,
    "name": "HinomaruClear 碳氟前导线 1.55",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 115.0,
      "diameter": 1.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.55,
      "visibility": -2,
      "maxLoad": 115,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31689,
    "name": "HinomaruClear 碳氟前导线 1.55",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 115.0,
      "diameter": 1.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.55,
      "visibility": -2,
      "maxLoad": 115,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31691,
    "name": "HinomaruClear 碳氟前导线 1.55",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 115.0,
      "diameter": 1.55,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.55,
      "visibility": -2,
      "maxLoad": 115,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31692,
    "name": "HinomaruClear 碳氟前导线 1.6",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 123.0,
      "diameter": 1.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.6,
      "visibility": -2,
      "maxLoad": 123,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31693,
    "name": "HinomaruClear 碳氟前导线 1.6",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 123.0,
      "diameter": 1.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.6,
      "visibility": -2,
      "maxLoad": 123,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31694,
    "name": "HinomaruClear 碳氟前导线 1.6",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 123.0,
      "diameter": 1.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.6,
      "visibility": -2,
      "maxLoad": 123,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31695,
    "name": "HinomaruClear 碳氟前导线 1.6",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 123.0,
      "diameter": 1.6,
      "color": "透明"
    },
    "hidden": {
      "thickness": 1.6,
      "visibility": -2,
      "maxLoad": 123,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 31700,
    "name": "TitanGuard 钛丝前导线 0.48",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 60.0,
      "diameter": 0.48,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 60,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31703,
    "name": "TitanGuard 钛丝前导线 0.48",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 60.0,
      "diameter": 0.48,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 60,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31702,
    "name": "TitanGuard 钛丝前导线 0.48",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 60.0,
      "diameter": 0.48,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 60,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31701,
    "name": "TitanGuard 钛丝前导线 0.48",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 60.0,
      "diameter": 0.48,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 60,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31704,
    "name": "TitanGuard 钛丝前导线 0.49",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 66.0,
      "diameter": 0.49,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.49,
      "visibility": -3,
      "maxLoad": 66,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31705,
    "name": "TitanGuard 钛丝前导线 0.49",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 66.0,
      "diameter": 0.49,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.49,
      "visibility": -3,
      "maxLoad": 66,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31706,
    "name": "TitanGuard 钛丝前导线 0.49",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 66.0,
      "diameter": 0.49,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.49,
      "visibility": -3,
      "maxLoad": 66,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31707,
    "name": "TitanGuard 钛丝前导线 0.49",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 66.0,
      "diameter": 0.49,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.49,
      "visibility": -3,
      "maxLoad": 66,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31710,
    "name": "TitanGuard 钛丝前导线 0.50",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 71.0,
      "diameter": 0.5,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.5,
      "visibility": -3,
      "maxLoad": 71,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31714,
    "name": "TitanGuard 钛丝前导线 0.51",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 77.0,
      "diameter": 0.51,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.51,
      "visibility": -3,
      "maxLoad": 77,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31713,
    "name": "TitanGuard 钛丝前导线 0.51",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 77.0,
      "diameter": 0.51,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.51,
      "visibility": -3,
      "maxLoad": 77,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31712,
    "name": "TitanGuard 钛丝前导线 0.51",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 77.0,
      "diameter": 0.51,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.51,
      "visibility": -3,
      "maxLoad": 77,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31715,
    "name": "TitanGuard 钛丝前导线 0.51",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 77.0,
      "diameter": 0.51,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.51,
      "visibility": -3,
      "maxLoad": 77,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 31716,
    "name": "TitanGuard 钛丝前导线 0.52",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 85.0,
      "diameter": 0.52,
      "color": "蓝"
    },
    "hidden": {
      "thickness": 0.52,
      "visibility": -3,
      "maxLoad": 85,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32055,
    "name": "彩色碳氟前导线 1.0",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 52.0,
      "diameter": 1.0,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 52,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32056,
    "name": "彩色碳氟前导线 1.0",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 52.0,
      "diameter": 1.0,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 52,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32057,
    "name": "彩色碳氟前导线 1.0",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 52.0,
      "diameter": 1.0,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 52,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32058,
    "name": "彩色碳氟前导线 1.0",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 52.0,
      "diameter": 1.0,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1,
      "visibility": -2,
      "maxLoad": 52,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32059,
    "name": "彩色碳氟前导线 1.05",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 57.0,
      "diameter": 1.05,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.05,
      "visibility": -2,
      "maxLoad": 57,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32060,
    "name": "彩色碳氟前导线 1.05",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 57.0,
      "diameter": 1.05,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.05,
      "visibility": -2,
      "maxLoad": 57,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32061,
    "name": "彩色碳氟前导线 1.05",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 57.0,
      "diameter": 1.05,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.05,
      "visibility": -2,
      "maxLoad": 57,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32062,
    "name": "彩色碳氟前导线 1.05",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 57.0,
      "diameter": 1.05,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.05,
      "visibility": -2,
      "maxLoad": 57,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32063,
    "name": "彩色碳氟前导线 1.1",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 62.0,
      "diameter": 1.1,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.1,
      "visibility": -2,
      "maxLoad": 62,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32064,
    "name": "彩色碳氟前导线 1.1",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 62.0,
      "diameter": 1.1,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.1,
      "visibility": -2,
      "maxLoad": 62,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32065,
    "name": "彩色碳氟前导线 1.1",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 62.0,
      "diameter": 1.1,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.1,
      "visibility": -2,
      "maxLoad": 62,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32066,
    "name": "彩色碳氟前导线 1.1",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 62.0,
      "diameter": 1.1,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.1,
      "visibility": -2,
      "maxLoad": 62,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32067,
    "name": "彩色碳氟前导线 1.15",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 68.0,
      "diameter": 1.15,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.15,
      "visibility": -2,
      "maxLoad": 68,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32068,
    "name": "彩色碳氟前导线 1.15",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 68.0,
      "diameter": 1.15,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.15,
      "visibility": -2,
      "maxLoad": 68,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32069,
    "name": "彩色碳氟前导线 1.15",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 68.0,
      "diameter": 1.15,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.15,
      "visibility": -2,
      "maxLoad": 68,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32070,
    "name": "彩色碳氟前导线 1.15",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 68.0,
      "diameter": 1.15,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.15,
      "visibility": -2,
      "maxLoad": 68,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32071,
    "name": "彩色碳氟前导线 1.2",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 74.0,
      "diameter": 1.2,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.2,
      "visibility": -2,
      "maxLoad": 74,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32072,
    "name": "彩色碳氟前导线 1.2",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 74.0,
      "diameter": 1.2,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.2,
      "visibility": -2,
      "maxLoad": 74,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32073,
    "name": "彩色碳氟前导线 1.2",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 74.0,
      "diameter": 1.2,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.2,
      "visibility": -2,
      "maxLoad": 74,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32074,
    "name": "彩色碳氟前导线 1.2",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 74.0,
      "diameter": 1.2,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.2,
      "visibility": -2,
      "maxLoad": 74,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32075,
    "name": "彩色碳氟前导线 1.25",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 82.0,
      "diameter": 1.25,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.25,
      "visibility": -2,
      "maxLoad": 82,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32076,
    "name": "彩色碳氟前导线 1.25",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 82.0,
      "diameter": 1.25,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.25,
      "visibility": -2,
      "maxLoad": 82,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32077,
    "name": "彩色碳氟前导线 1.25",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 82.0,
      "diameter": 1.25,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.25,
      "visibility": -2,
      "maxLoad": 82,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32078,
    "name": "彩色碳氟前导线 1.25",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 82.0,
      "diameter": 1.25,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.25,
      "visibility": -2,
      "maxLoad": 82,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32079,
    "name": "彩色碳氟前导线 1.3",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 88.0,
      "diameter": 1.3,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.3,
      "visibility": -2,
      "maxLoad": 88,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32080,
    "name": "彩色碳氟前导线 1.3",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 88.0,
      "diameter": 1.3,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.3,
      "visibility": -2,
      "maxLoad": 88,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32081,
    "name": "彩色碳氟前导线 1.3",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 88.0,
      "diameter": 1.3,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.3,
      "visibility": -2,
      "maxLoad": 88,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32082,
    "name": "彩色碳氟前导线 1.3",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 88.0,
      "diameter": 1.3,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.3,
      "visibility": -2,
      "maxLoad": 88,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32083,
    "name": "彩色碳氟前导线 1.35",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 94.0,
      "diameter": 1.35,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.35,
      "visibility": -2,
      "maxLoad": 94,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32084,
    "name": "彩色碳氟前导线 1.35",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 94.0,
      "diameter": 1.35,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.35,
      "visibility": -2,
      "maxLoad": 94,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32085,
    "name": "彩色碳氟前导线 1.35",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 94.0,
      "diameter": 1.35,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.35,
      "visibility": -2,
      "maxLoad": 94,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32086,
    "name": "彩色碳氟前导线 1.35",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 94.0,
      "diameter": 1.35,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.35,
      "visibility": -2,
      "maxLoad": 94,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32087,
    "name": "彩色碳氟前导线 1.4",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 100.0,
      "diameter": 1.4,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.4,
      "visibility": -2,
      "maxLoad": 100,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32088,
    "name": "彩色碳氟前导线 1.4",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 100.0,
      "diameter": 1.4,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.4,
      "visibility": -2,
      "maxLoad": 100,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32089,
    "name": "彩色碳氟前导线 1.4",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 100.0,
      "diameter": 1.4,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.4,
      "visibility": -2,
      "maxLoad": 100,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32090,
    "name": "彩色碳氟前导线 1.4",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 100.0,
      "diameter": 1.4,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.4,
      "visibility": -2,
      "maxLoad": 100,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32091,
    "name": "彩色碳氟前导线 1.45",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 106.0,
      "diameter": 1.45,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.45,
      "visibility": -2,
      "maxLoad": 106,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32092,
    "name": "彩色碳氟前导线 1.45",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 106.0,
      "diameter": 1.45,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.45,
      "visibility": -2,
      "maxLoad": 106,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32093,
    "name": "彩色碳氟前导线 1.45",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 106.0,
      "diameter": 1.45,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.45,
      "visibility": -2,
      "maxLoad": 106,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32094,
    "name": "彩色碳氟前导线 1.45",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 106.0,
      "diameter": 1.45,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.45,
      "visibility": -2,
      "maxLoad": 106,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32095,
    "name": "彩色碳氟前导线 1.5",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 112.0,
      "diameter": 1.5,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.5,
      "visibility": -2,
      "maxLoad": 112,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32096,
    "name": "彩色碳氟前导线 1.5",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 112.0,
      "diameter": 1.5,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.5,
      "visibility": -2,
      "maxLoad": 112,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32097,
    "name": "彩色碳氟前导线 1.5",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 112.0,
      "diameter": 1.5,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.5,
      "visibility": -2,
      "maxLoad": 112,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32098,
    "name": "彩色碳氟前导线 1.5",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 112.0,
      "diameter": 1.5,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.5,
      "visibility": -2,
      "maxLoad": 112,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32099,
    "name": "彩色碳氟前导线 1.55",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 118.0,
      "diameter": 1.55,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.55,
      "visibility": -2,
      "maxLoad": 118,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32100,
    "name": "彩色碳氟前导线 1.55",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 118.0,
      "diameter": 1.55,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.55,
      "visibility": -2,
      "maxLoad": 118,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32101,
    "name": "彩色碳氟前导线 1.55",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 118.0,
      "diameter": 1.55,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.55,
      "visibility": -2,
      "maxLoad": 118,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32102,
    "name": "彩色碳氟前导线 1.55",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 118.0,
      "diameter": 1.55,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.55,
      "visibility": -2,
      "maxLoad": 118,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32103,
    "name": "彩色碳氟前导线 1.6",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 124.0,
      "diameter": 1.6,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.6,
      "visibility": -2,
      "maxLoad": 124,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32104,
    "name": "彩色碳氟前导线 1.6",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 124.0,
      "diameter": 1.6,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.6,
      "visibility": -2,
      "maxLoad": 124,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32105,
    "name": "彩色碳氟前导线 1.6",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 124.0,
      "diameter": 1.6,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.6,
      "visibility": -2,
      "maxLoad": 124,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32106,
    "name": "彩色碳氟前导线 1.6",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 124.0,
      "diameter": 1.6,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.6,
      "visibility": -2,
      "maxLoad": 124,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32107,
    "name": "彩色碳氟前导线 1.65",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 130.0,
      "diameter": 1.65,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.65,
      "visibility": -2,
      "maxLoad": 130,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32108,
    "name": "彩色碳氟前导线 1.65",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.0,
      "testKg": 130.0,
      "diameter": 1.65,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.65,
      "visibility": -2,
      "maxLoad": 130,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32109,
    "name": "彩色碳氟前导线 1.65",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 130.0,
      "diameter": 1.65,
      "color": "苔藓绿"
    },
    "hidden": {
      "thickness": 1.65,
      "visibility": -2,
      "maxLoad": 130,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32110,
    "name": "彩色碳氟前导线 1.65",
    "cls": "Leader",
    "subType": 181,
    "attrs": {
      "length": 1.5,
      "testKg": 130.0,
      "diameter": 1.65,
      "color": "深覆盆子红"
    },
    "hidden": {
      "thickness": 1.65,
      "visibility": -2,
      "maxLoad": 130,
      "flexibility": 1,
      "toughness": 0.694
    }
  },
  {
    "id": 32112,
    "name": "Njörinvik™ 钢质前导线 0.42",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 52.0,
      "diameter": 0.42,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.42,
      "visibility": -3,
      "maxLoad": 52,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32113,
    "name": "Njörinvik™ 钢质前导线 0.42",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 52.0,
      "diameter": 0.42,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.42,
      "visibility": -3,
      "maxLoad": 52,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32114,
    "name": "Njörinvik™ 钢质前导线 0.42",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 52.0,
      "diameter": 0.42,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.42,
      "visibility": -3,
      "maxLoad": 52,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32115,
    "name": "Njörinvik™ 钢质前导线 0.42",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 52.0,
      "diameter": 0.42,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.42,
      "visibility": -3,
      "maxLoad": 52,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32116,
    "name": "Njörinvik™ 钢质前导线 0.45",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 63.0,
      "diameter": 0.45,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -3,
      "maxLoad": 63,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32117,
    "name": "Njörinvik™ 钢质前导线 0.45",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 63.0,
      "diameter": 0.45,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -3,
      "maxLoad": 63,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32118,
    "name": "Njörinvik™ 钢质前导线 0.45",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 63.0,
      "diameter": 0.45,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -3,
      "maxLoad": 63,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32119,
    "name": "Njörinvik™ 钢质前导线 0.45",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 63.0,
      "diameter": 0.45,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.45,
      "visibility": -3,
      "maxLoad": 63,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32120,
    "name": "Njörinvik™ 钢质前导线 0.48",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 79.0,
      "diameter": 0.48,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 79,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32121,
    "name": "Njörinvik™ 钢质前导线 0.48",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 79.0,
      "diameter": 0.48,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 79,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32122,
    "name": "Njörinvik™ 钢质前导线 0.48",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 79.0,
      "diameter": 0.48,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 79,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32123,
    "name": "Njörinvik™ 钢质前导线 0.48",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 79.0,
      "diameter": 0.48,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.48,
      "visibility": -3,
      "maxLoad": 79,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32128,
    "name": "Njörinvik™ 钢质前导线 0.54",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 105.0,
      "diameter": 0.54,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.54,
      "visibility": -3,
      "maxLoad": 105,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32129,
    "name": "Njörinvik™ 钢质前导线 0.54",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 105.0,
      "diameter": 0.54,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.54,
      "visibility": -3,
      "maxLoad": 105,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32130,
    "name": "Njörinvik™ 钢质前导线 0.54",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 105.0,
      "diameter": 0.54,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.54,
      "visibility": -3,
      "maxLoad": 105,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32131,
    "name": "Njörinvik™ 钢质前导线 0.54",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 105.0,
      "diameter": 0.54,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.54,
      "visibility": -3,
      "maxLoad": 105,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32132,
    "name": "Njörinvik™ 钢质前导线 0.57",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 119.0,
      "diameter": 0.57,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.57,
      "visibility": -3,
      "maxLoad": 119,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32133,
    "name": "Njörinvik™ 钢质前导线 0.57",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 119.0,
      "diameter": 0.57,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.57,
      "visibility": -3,
      "maxLoad": 119,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32134,
    "name": "Njörinvik™ 钢质前导线 0.57",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 119.0,
      "diameter": 0.57,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.57,
      "visibility": -3,
      "maxLoad": 119,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32135,
    "name": "Njörinvik™ 钢质前导线 0.57",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 119.0,
      "diameter": 0.57,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.57,
      "visibility": -3,
      "maxLoad": 119,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32136,
    "name": "Njörinvik™ 钢质前导线 0.6",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 132.0,
      "diameter": 0.6,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -3,
      "maxLoad": 132,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32137,
    "name": "Njörinvik™ 钢质前导线 0.6",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 132.0,
      "diameter": 0.6,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -3,
      "maxLoad": 132,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32138,
    "name": "Njörinvik™ 钢质前导线 0.6",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 132.0,
      "diameter": 0.6,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -3,
      "maxLoad": 132,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32139,
    "name": "Njörinvik™ 钢质前导线 0.6",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 132.0,
      "diameter": 0.6,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.6,
      "visibility": -3,
      "maxLoad": 132,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32629,
    "name": "Njörinvik™ 钢质前导线 0.51",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 92.0,
      "diameter": 0.51,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.51,
      "visibility": -3,
      "maxLoad": 92,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32630,
    "name": "Njörinvik™ 钢质前导线 0.51",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 0.5,
      "testKg": 92.0,
      "diameter": 0.51,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.51,
      "visibility": -3,
      "maxLoad": 92,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32631,
    "name": "Njörinvik™ 钢质前导线 0.51",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 92.0,
      "diameter": 0.51,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.51,
      "visibility": -3,
      "maxLoad": 92,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 32632,
    "name": "Njörinvik™ 钢质前导线 0.51",
    "cls": "Leader",
    "subType": 170,
    "attrs": {
      "length": 1.0,
      "testKg": 92.0,
      "diameter": 0.51,
      "color": "黑"
    },
    "hidden": {
      "thickness": 0.51,
      "visibility": -3,
      "maxLoad": 92,
      "flexibility": 0.5,
      "toughness": 1
    }
  },
  {
    "id": 231,
    "name": "钩7/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "7/0",
      "sizeRaw": "7/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 25,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 234,
    "name": "无倒刺钩10号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": 10,
      "sizeRaw": "10",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 5,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 497,
    "name": "钩10/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 32,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 868,
    "name": "钩9/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "9/0",
      "sizeRaw": "9/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 30,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 1064,
    "name": "无倒刺钩2号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": 2,
      "sizeRaw": "2",
      "type": "Kirby",
      "color": "银蓝",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 9,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": false
    }
  },
  {
    "id": 6740,
    "name": "鲤鱼钩2号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": 2,
      "sizeRaw": "2",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 9,
      "hookingMult": 1.3,
      "autoStrike": 0,
      "hitchChance": 0.95,
      "hasBarb": true
    }
  },
  {
    "id": 6750,
    "name": "鲤鱼钩1号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": 1,
      "sizeRaw": "1",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 10,
      "hookingMult": 1.3,
      "autoStrike": 0,
      "hitchChance": 0.95,
      "hasBarb": true
    }
  },
  {
    "id": 12325,
    "name": "曲柄钩2号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": 2,
      "sizeRaw": "2",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 9,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 12335,
    "name": "曲柄钩1号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": 1,
      "sizeRaw": "1",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 10,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 12345,
    "name": "曲柄钩1/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "1/0",
      "sizeRaw": "1/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 12,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 12355,
    "name": "曲柄钩2/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "2/0",
      "sizeRaw": "2/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 14,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 12365,
    "name": "曲柄钩4号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": 4,
      "sizeRaw": "4",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 8,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 12415,
    "name": "曲柄钩8/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 28,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 26790,
    "name": "Cap'n Hook 钩11/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "11/0",
      "sizeRaw": "11/0",
      "type": "圆",
      "color": "金色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 34,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 28900,
    "name": "曲柄钩11/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "11/0",
      "sizeRaw": "11/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 34,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 28910,
    "name": "曲柄钩12/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 36,
      "hookingMult": 0.65,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 30540,
    "name": "Club-Series 钩4/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.55,
      "hasBarb": true
    }
  },
  {
    "id": 30541,
    "name": "Club-Series 钩6/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "6/0",
      "sizeRaw": "6/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 22,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.55,
      "hasBarb": true
    }
  },
  {
    "id": 30542,
    "name": "Club-Series 钩8/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 28,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.55,
      "hasBarb": true
    }
  },
  {
    "id": 30543,
    "name": "Club-Series 无倒刺钩2/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "2/0",
      "sizeRaw": "2/0",
      "type": "章鱼",
      "color": "黑镍",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 14,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.55,
      "hasBarb": false
    }
  },
  {
    "id": 30544,
    "name": "Club-Series 无倒刺钩4/0号",
    "cls": "Hook",
    "subType": 41,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0",
      "type": "鲶鱼",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.55,
      "hasBarb": false
    }
  },
  {
    "id": 30545,
    "name": "Club-Series Cap'n Hook 钩10/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 32,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.55,
      "hasBarb": true
    }
  },
  {
    "id": 30546,
    "name": "Club-Series Cap'n Hook 钩12/0号",
    "cls": "Hook",
    "subType": 39,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0",
      "type": "圆",
      "color": "金色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 36,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.55,
      "hasBarb": true
    }
  },
  {
    "id": 30547,
    "name": "Club-Series 鲤鱼钩5/0号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": "5/0",
      "sizeRaw": "5/0",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 20,
      "hookingMult": 1.35,
      "autoStrike": 0,
      "hitchChance": 0.9,
      "hasBarb": true
    }
  },
  {
    "id": 30548,
    "name": "Club-Series 鲤鱼钩7/0号",
    "cls": "Hook",
    "subType": 131,
    "attrs": {
      "size": "7/0",
      "sizeRaw": "7/0",
      "type": "鲤鱼",
      "color": "黑色镀铬",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 25,
      "hookingMult": 1.35,
      "autoStrike": 0,
      "hitchChance": 0.9,
      "hasBarb": true
    }
  },
  {
    "id": 30549,
    "name": "Club-Series 曲柄钩3/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "3/0",
      "sizeRaw": "3/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 16,
      "hookingMult": 0.75,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 30550,
    "name": "Club-Series 曲柄钩5/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "5/0",
      "sizeRaw": "5/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 20,
      "hookingMult": 0.75,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 30551,
    "name": "Club-Series 曲柄钩7/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 25,
      "hookingMult": 0.75,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 30552,
    "name": "Club-Series 曲柄钩9/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "9/0",
      "sizeRaw": "9/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 30,
      "hookingMult": 0.75,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 30553,
    "name": "Club-Series 曲柄钩12/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 36,
      "hookingMult": 0.75,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 30554,
    "name": "Club-Series 曲柄钩14/0号",
    "cls": "OffsetHook",
    "subType": 145,
    "attrs": {
      "size": "14/0",
      "sizeRaw": "14/0",
      "type": "曲柄",
      "color": "红色",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 40,
      "hookingMult": 0.75,
      "autoStrike": 0,
      "hitchChance": 0.1,
      "hasBarb": true
    }
  },
  {
    "id": 30811,
    "name": "Fabulous Point 钩 10/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 32,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30812,
    "name": "Fabulous Point 钩 11/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "11/0",
      "sizeRaw": "11/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 34,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30813,
    "name": "Fabulous Point 钩 12/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 36,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30814,
    "name": "Fabulous Point 钩 13/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "13/0",
      "sizeRaw": "13/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 38,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30816,
    "name": "Fabulous Point 钩 15/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "15/0",
      "sizeRaw": "15/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 45,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30817,
    "name": "Fabulous Point 钩 16/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "16/0",
      "sizeRaw": "16/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 51,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30818,
    "name": "Fabulous Point 钩 17/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "17/0",
      "sizeRaw": "17/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 56,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30820,
    "name": "咸水弯钩 8/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 28,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 30821,
    "name": "咸水弯钩 9/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "9/0",
      "sizeRaw": "9/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 30,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 30823,
    "name": "咸水弯钩 11/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "11/0",
      "sizeRaw": "11/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 34,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 30824,
    "name": "咸水弯钩 12/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 36,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 30825,
    "name": "咸水弯钩 13/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "13/0",
      "sizeRaw": "13/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 38,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 30826,
    "name": "咸水弯钩 14/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "14/0",
      "sizeRaw": "14/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 40,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 30827,
    "name": "咸水弯钩 15/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "15/0",
      "sizeRaw": "15/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 45,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 30828,
    "name": "咸水弯钩 16/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "16/0",
      "sizeRaw": "16/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 51,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 30829,
    "name": "咸水弯钩 17/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "17/0",
      "sizeRaw": "17/0号",
      "type": "圆",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 56,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.68,
      "hasBarb": true
    }
  },
  {
    "id": 31513,
    "name": "拖钓裙钩 9/0号",
    "cls": "Hook",
    "subType": 173,
    "attrs": {
      "size": "9/0",
      "sizeRaw": "9/0号",
      "type": "拖钓裙钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 30,
      "hookingMult": 1.15,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31515,
    "name": "拖钓裙钩 11/0号",
    "cls": "Hook",
    "subType": 173,
    "attrs": {
      "size": "11/0",
      "sizeRaw": "11/0号",
      "type": "拖钓裙钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 34,
      "hookingMult": 1.15,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31568,
    "name": "Kaku Tsuribari 钩 10/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 32,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31570,
    "name": "Kaku Tsuribari 钩 11/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "11/0",
      "sizeRaw": "11/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 34,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31571,
    "name": "Kaku Tsuribari 钩 12/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 36,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31573,
    "name": "Kaku Tsuribari 钩 14/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "14/0",
      "sizeRaw": "14/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 40,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31572,
    "name": "Kaku Tsuribari 钩 13/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "13/0",
      "sizeRaw": "13/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 38,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31574,
    "name": "Kaku Tsuribari 钩 15/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "15/0",
      "sizeRaw": "15/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 45,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31575,
    "name": "Kaku Tsuribari 钩 16/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "16/0",
      "sizeRaw": "16/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 51,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31576,
    "name": "Kaku Tsuribari 钩 17/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "17/0",
      "sizeRaw": "17/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 56,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31578,
    "name": "Kaku Tsuribari 钩 19/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "19/0",
      "sizeRaw": "19/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 68,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31582,
    "name": "活饵拖钓鱼钩 16/0号",
    "cls": "Hook",
    "subType": 185,
    "attrs": {
      "size": "16/0",
      "sizeRaw": "16/0号",
      "type": "J型钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 5,
      "hookSize": 51,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 31849,
    "name": "Kaku Tsuribari 钩 1/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "1/0",
      "sizeRaw": "1/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 12,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31851,
    "name": "Kaku Tsuribari 钩 3/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "3/0",
      "sizeRaw": "3/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 16,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31850,
    "name": "Kaku Tsuribari 钩 2/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "2/0",
      "sizeRaw": "2/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 14,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31852,
    "name": "Kaku Tsuribari 钩 4/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31857,
    "name": "Kaku Tsuribari 钩 9/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "9/0",
      "sizeRaw": "9/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 30,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 31854,
    "name": "Kaku Tsuribari 钩 6/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "6/0",
      "sizeRaw": "6/0号",
      "type": "方钩",
      "color": "黑",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 22,
      "hookingMult": 1.05,
      "autoStrike": 0,
      "hitchChance": 0.75,
      "hasBarb": true
    }
  },
  {
    "id": 32140,
    "name": "Tungsten™ 金钩 1/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "1/0",
      "sizeRaw": "1/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 12,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32141,
    "name": "Tungsten™ 金钩 2/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "2/0",
      "sizeRaw": "2/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 14,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32142,
    "name": "Tungsten™ 金钩 3/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "3/0",
      "sizeRaw": "3/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 16,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32143,
    "name": "Tungsten™ 金钩 4/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "4/0",
      "sizeRaw": "4/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 18,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32144,
    "name": "Tungsten™ 金钩 5/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "5/0",
      "sizeRaw": "5/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 20,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32145,
    "name": "Tungsten™ 金钩 6/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "6/0",
      "sizeRaw": "6/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 22,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32146,
    "name": "Tungsten™ 金钩 7/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "7/0",
      "sizeRaw": "7/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 25,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32147,
    "name": "Tungsten™ 金钩 8/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "8/0",
      "sizeRaw": "8/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 28,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32148,
    "name": "Tungsten™ 金钩 9/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "9/0",
      "sizeRaw": "9/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 30,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32149,
    "name": "Tungsten™ 金钩 10/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "10/0",
      "sizeRaw": "10/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 32,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32150,
    "name": "Tungsten™ 金钩 11/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "11/0",
      "sizeRaw": "11/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 34,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32151,
    "name": "Tungsten™ 金钩 12/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "12/0",
      "sizeRaw": "12/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 36,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32152,
    "name": "Tungsten™ 金钩 13/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "13/0",
      "sizeRaw": "13/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 38,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32153,
    "name": "Tungsten™ 金钩 14/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "14/0",
      "sizeRaw": "14/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 40,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32154,
    "name": "Tungsten™ 金钩 15/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "15/0",
      "sizeRaw": "15/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 45,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32155,
    "name": "Tungsten™ 金钩 16/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "16/0",
      "sizeRaw": "16/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 51,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32156,
    "name": "Tungsten™ 金钩 17/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "17/0",
      "sizeRaw": "17/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 56,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 32157,
    "name": "Tungsten™ 金钩 18/0号",
    "cls": "Hook",
    "subType": 182,
    "attrs": {
      "size": "18/0",
      "sizeRaw": "18/0号",
      "type": "J型钩",
      "color": "金",
      "sharpening": "化学"
    },
    "hidden": {
      "visibility": 1,
      "hookSize": 62,
      "hookingMult": 1,
      "autoStrike": 0,
      "hitchChance": 0.65,
      "hasBarb": true
    }
  },
  {
    "id": 171,
    "name": "纤细浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "13 x 1厘米",
      "shape": "细长",
      "colors": "天然/红/绿",
      "maxFloat": "低",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.85,
      "sinkerMass": 0.002
    }
  },
  {
    "id": 193,
    "name": "球形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10厘米",
      "shape": "球形",
      "colors": "白色和红色",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.3,
      "sinkerMass": 0.017
    }
  },
  {
    "id": 206,
    "name": "运动浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "25 x 2厘米",
      "shape": "动态",
      "colors": "白色和红色",
      "maxFloat": "超低",
      "material": "轻木"
    },
    "hidden": {
      "sensitivity": 1,
      "sinkerMass": 0.001
    }
  },
  {
    "id": 745,
    "name": "椭圆形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "14 x 2厘米",
      "shape": "椭圆",
      "colors": "黑/红/浅绿",
      "maxFloat": "中等",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.6,
      "sinkerMass": 0.003
    }
  },
  {
    "id": 746,
    "name": "纤细浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "13 x 1厘米",
      "shape": "细长",
      "colors": "黑/红/浅绿",
      "maxFloat": "低",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.85,
      "sinkerMass": 0.002
    }
  },
  {
    "id": 750,
    "name": "运动浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "25 x 2厘米",
      "shape": "动态",
      "colors": "黑/蓝",
      "maxFloat": "超低",
      "material": "轻木"
    },
    "hidden": {
      "sensitivity": 1,
      "sinkerMass": 0.001
    }
  },
  {
    "id": 751,
    "name": "球形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10厘米",
      "shape": "球形",
      "colors": "黄/橙",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.3,
      "sinkerMass": 0.017
    }
  },
  {
    "id": 875,
    "name": "橙色/黑色荧光浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10厘米",
      "shape": "球形",
      "colors": "橙与黑",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.3,
      "sinkerMass": 0.017
    }
  },
  {
    "id": 996,
    "name": "梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 7厘米",
      "shape": "梨形",
      "colors": "金/白/绿",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 997,
    "name": "梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 7厘米",
      "shape": "梨形",
      "colors": "绿/金/绿",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 1057,
    "name": "梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 7厘米",
      "shape": "梨形",
      "colors": "红/黄",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 1058,
    "name": "梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 7厘米",
      "shape": "梨形",
      "colors": "红/白/黄",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 1059,
    "name": "梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 7厘米",
      "shape": "梨形",
      "colors": "红/黑/黄",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 1060,
    "name": "梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 7厘米",
      "shape": "梨形",
      "colors": "黄/红",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 1416,
    "name": "荧光梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 6厘米",
      "shape": "梨形",
      "colors": "绿/红/白",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 1419,
    "name": "荧光纤细浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "17 x 1厘米",
      "shape": "细长",
      "colors": "自然/蓝",
      "maxFloat": "低",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.85,
      "sinkerMass": 0.002
    }
  },
  {
    "id": 874,
    "name": "绿色/黄色荧光浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10厘米",
      "shape": "球形",
      "colors": "绿/黄",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.3,
      "sinkerMass": 0.017
    }
  },
  {
    "id": 15020,
    "name": "浮子Waggler硬",
    "cls": "Waggler",
    "subType": 151,
    "attrs": {
      "size": "30 x 2.5厘米",
      "shape": "摇摆器浮子",
      "colors": "红/黑/黄",
      "maxFloat": "高",
      "material": "轻木"
    },
    "hidden": {
      "delaySinking": 1.75,
      "windage": 0
    }
  },
  {
    "id": 30443,
    "name": "Club-Series 荧光梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 6厘米",
      "shape": "梨形",
      "colors": "发光绿/黑",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 30464,
    "name": "Club-Series 浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10厘米",
      "shape": "球形",
      "colors": "黑/蓝",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.3,
      "sinkerMass": 0.017
    }
  },
  {
    "id": 30465,
    "name": "Club-Series 梨形浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "10 x 7厘米",
      "shape": "梨形",
      "colors": "红/黑",
      "maxFloat": "超高",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 0.35,
      "sinkerMass": 0.012
    }
  },
  {
    "id": 30466,
    "name": "Club-Series 运动浮子",
    "cls": "Bobber",
    "subType": 7,
    "attrs": {
      "size": "25 x 2厘米",
      "shape": "动态",
      "colors": "黄/黑",
      "maxFloat": "超低",
      "material": "塑料"
    },
    "hidden": {
      "sensitivity": 1,
      "sinkerMass": 0.001
    }
  },
  {
    "id": 30468,
    "name": "Club-Series 浮子 Waggler",
    "cls": "Waggler",
    "subType": 151,
    "attrs": {
      "size": "40 x 2.5厘米",
      "shape": "摇摆器浮子",
      "colors": "蓝/黑",
      "maxFloat": "超高",
      "material": "轻木"
    },
    "hidden": {
      "delaySinking": 1.75,
      "windage": 0
    }
  },
  {
    "id": 7040,
    "name": "迷彩鲤钓铅坠65克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 65.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 7060,
    "name": "迷彩鲤钓铅坠115克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 115.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 7070,
    "name": "迷彩鲤钓铅坠135克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 135.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 7080,
    "name": "迷彩鲤钓铅坠165克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 165.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12435,
    "name": "子弹形铅坠24克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 24.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12425,
    "name": "子弹形铅坠21克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 21.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12455,
    "name": "子弹形铅坠36克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 36.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12445,
    "name": "子弹形铅坠42克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 42.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12475,
    "name": "子弹形铅坠18克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 18.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12485,
    "name": "子弹形铅坠14克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 14.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12495,
    "name": "子弹形铅坠10克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 10.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12515,
    "name": "子弹形铅坠8克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 8.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12525,
    "name": "子弹形铅坠6克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 6.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12535,
    "name": "子弹形铅坠4克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 4.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12565,
    "name": "水滴形铅坠6克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 6.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12555,
    "name": "水滴形铅坠2克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 2.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12575,
    "name": "水滴形铅坠8克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 8.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12585,
    "name": "水滴形铅坠4克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 4.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12595,
    "name": "水滴形铅坠14克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 14.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12605,
    "name": "水滴形铅坠18克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 18.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12625,
    "name": "水滴形铅坠10克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 10.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12635,
    "name": "水滴形铅坠24克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 24.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12655,
    "name": "水滴形铅坠36克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 36.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12665,
    "name": "水滴形铅坠42克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 42.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12645,
    "name": "水滴形铅坠56克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 56.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 12675,
    "name": "水滴形铅坠28克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 28.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 28940,
    "name": "水滴形铅坠70克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 70.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30458,
    "name": "Club-Series 铅坠75克",
    "cls": "Sinker",
    "subType": 8,
    "attrs": {
      "weight": 75.0,
      "material": "涂层铅",
      "shape": "扁梨"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30461,
    "name": "Club-Series 子弹形铅坠28克",
    "cls": "SpinningSinker",
    "subType": 144,
    "attrs": {
      "weight": 28.0,
      "material": "涂层铅",
      "shape": "子弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30462,
    "name": "Club-Series 水滴形铅坠28克",
    "cls": "DropSinker",
    "subType": 147,
    "attrs": {
      "weight": 28.0,
      "material": "涂层铅",
      "shape": "水滴形"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30779,
    "name": "金字塔形铅坠 450克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 450.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30780,
    "name": "金字塔形铅坠 500克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 500.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30782,
    "name": "金字塔形铅坠 600克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 600.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0,
      "hitchChance": 1
    }
  },
  {
    "id": 30783,
    "name": "金字塔形铅坠 650克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 650.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30784,
    "name": "金字塔形铅坠 700克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 700.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30785,
    "name": "金字塔形铅坠 750克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 750.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30786,
    "name": "炮弹铅坠 150克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 150.0,
      "material": "涂层铅",
      "shape": "炮弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30787,
    "name": "炮弹铅坠 175克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 175.0,
      "material": "涂层铅",
      "shape": "炮弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30789,
    "name": "炮弹铅坠 225克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 225.0,
      "material": "涂层铅",
      "shape": "炮弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30790,
    "name": "炮弹铅坠 250克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 250.0,
      "material": "涂层铅",
      "shape": "炮弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30791,
    "name": "炮弹铅坠 275克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 275.0,
      "material": "涂层铅",
      "shape": "炮弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30792,
    "name": "炮弹铅坠 300克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 300.0,
      "material": "涂层铅",
      "shape": "炮弹"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30793,
    "name": "鲷鱼铅坠 250克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 250.0,
      "material": "涂层铅",
      "shape": "柠檬"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30794,
    "name": "鲷鱼铅坠 300克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 300.0,
      "material": "涂层铅",
      "shape": "柠檬"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30796,
    "name": "鲷鱼铅坠 400克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 400.0,
      "material": "涂层铅",
      "shape": "柠檬"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30797,
    "name": "鲷鱼铅坠 450克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 450.0,
      "material": "涂层铅",
      "shape": "柠檬"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30798,
    "name": "鲷鱼铅坠 500克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 500.0,
      "material": "涂层铅",
      "shape": "柠檬"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 30808,
    "name": "Head Starter 铅坠 75克",
    "cls": "Sinker",
    "subType": 186,
    "attrs": {
      "weight": 75.0,
      "material": "金属/塑料",
      "shape": "鱼头"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31583,
    "name": "金字塔形铅坠 850克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 850.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31584,
    "name": "金字塔形铅坠 1000克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 1000.0,
      "material": "涂层铅",
      "shape": "金字塔"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31588,
    "name": "暴风铅坠 400克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 400.0,
      "material": "涂层黄铜",
      "shape": "金字塔形水滴"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31585,
    "name": "暴风铅坠 100克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 100.0,
      "material": "涂层黄铜",
      "shape": "金字塔形水滴"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31591,
    "name": "暴风铅坠 700克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 700.0,
      "material": "涂层黄铜",
      "shape": "金字塔形水滴"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31589,
    "name": "暴风铅坠 500克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 500.0,
      "material": "涂层黄铜",
      "shape": "金字塔形水滴"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31590,
    "name": "暴风铅坠 600克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 600.0,
      "material": "涂层黄铜",
      "shape": "金字塔形水滴"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31586,
    "name": "暴风铅坠 200克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 200.0,
      "material": "涂层黄铜",
      "shape": "金字塔形水滴"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31587,
    "name": "暴风铅坠 300克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 300.0,
      "material": "涂层黄铜",
      "shape": "金字塔形水滴"
    },
    "hidden": {
      "speed": 0.25,
      "hitchChance": 1
    }
  },
  {
    "id": 31938,
    "name": "Tungsten™ 铅坠 125克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 125.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31939,
    "name": "Tungsten™ 铅坠 125克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 125.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31942,
    "name": "Tungsten™ 铅坠 250克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 250.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31943,
    "name": "Tungsten™ 铅坠 250克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 250.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31944,
    "name": "Tungsten™ 铅坠 375克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 375.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31945,
    "name": "Tungsten™ 铅坠 375克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 375.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31946,
    "name": "Tungsten™ 铅坠 500克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 500.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31947,
    "name": "Tungsten™ 铅坠 500克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 500.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31948,
    "name": "Tungsten™ 铅坠 750克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 750.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31950,
    "name": "Tungsten™ 铅坠 750克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 750.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31951,
    "name": "Tungsten™ 铅坠 1000克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 1000.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 31952,
    "name": "Tungsten™ 铅坠 1000克",
    "cls": "Sinker",
    "subType": 183,
    "attrs": {
      "weight": 1000.0,
      "material": "涂层钨",
      "shape": "桶"
    },
    "hidden": {
      "speed": 0.5,
      "hitchChance": 1
    }
  },
  {
    "id": 3800,
    "name": "无盖饵笼15克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 15.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 3810,
    "name": "无盖饵笼 30克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 30.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 3820,
    "name": "封闭端饵笼 200 克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 200.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 3840,
    "name": "封闭端饵笼160克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 160.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 3860,
    "name": "封闭端饵笼120克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 120.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 5110,
    "name": "封闭端饵笼180克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 180.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 3900,
    "name": "封闭端饵笼20克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 20.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 5010,
    "name": "无盖饵笼30克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 30.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 5140,
    "name": "封闭端饵笼120克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 120.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 3760,
    "name": "无盖饵笼145克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 145.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 5170,
    "name": "无盖饵笼145克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 145.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 3740,
    "name": "无盖饵笼100克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 100.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 5090,
    "name": "无盖饵笼100克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 100.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 3720,
    "name": "无盖饵笼90克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 90.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 5070,
    "name": "无盖饵笼90克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 90.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 3750,
    "name": "无盖饵笼75克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 75.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 5060,
    "name": "无盖饵笼 75克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 75.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 3730,
    "name": "无盖饵笼130克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 130.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 5150,
    "name": "无盖饵笼130克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 130.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 3770,
    "name": "无盖饵笼115克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 115.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 5130,
    "name": "无盖饵笼115克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 115.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 3790,
    "name": "无盖饵笼60克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 60.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 5040,
    "name": "无盖饵笼60克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 60.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 3780,
    "name": "无盖饵笼45克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 45.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 5030,
    "name": "无盖饵笼45克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 45.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 5160,
    "name": "封闭端饵笼140克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 140.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 3850,
    "name": "封闭端饵笼100克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 100.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 3880,
    "name": "封闭端饵笼80克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 80.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 5080,
    "name": "封闭端饵笼80克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 80.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 3890,
    "name": "封闭端饵笼40克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 40.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 5020,
    "name": "封闭端饵笼40克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 40.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 3910,
    "name": "封闭端饵笼60克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 60.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 5050,
    "name": "封闭端饵笼60克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 60.0,
      "material": "塑料，铅",
      "feederType": "封闭端",
      "capacity": "中等"
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 0
    }
  },
  {
    "id": 7620,
    "name": "托饵器50克",
    "cls": "Feeder",
    "subType": 134,
    "attrs": {
      "weight": 50.0,
      "material": null,
      "feederType": "平方法",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.015,
      "dissolveTime": 0
    }
  },
  {
    "id": 7630,
    "name": "托饵器60克",
    "cls": "Feeder",
    "subType": 134,
    "attrs": {
      "weight": 60.0,
      "material": null,
      "feederType": "平方法",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.015,
      "dissolveTime": 0
    }
  },
  {
    "id": 7650,
    "name": "托饵器70克",
    "cls": "Feeder",
    "subType": 134,
    "attrs": {
      "weight": 70.0,
      "material": null,
      "feederType": "平方法",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.025,
      "dissolveTime": 0
    }
  },
  {
    "id": 7660,
    "name": "托饵器80克",
    "cls": "Feeder",
    "subType": 134,
    "attrs": {
      "weight": 80.0,
      "material": null,
      "feederType": "平方法",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.025,
      "dissolveTime": 0
    }
  },
  {
    "id": 7670,
    "name": "托饵器90克",
    "cls": "Feeder",
    "subType": 134,
    "attrs": {
      "weight": 90.0,
      "material": null,
      "feederType": "平方法",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.035,
      "dissolveTime": 0
    }
  },
  {
    "id": 7690,
    "name": "迷你远程打窝器",
    "cls": "SpodFeeder",
    "subType": 136,
    "attrs": {
      "weight": 25.0,
      "material": null,
      "feederType": "远程打窝器",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.065,
      "dissolveTime": 0
    }
  },
  {
    "id": 7710,
    "name": "平均远程打窝器",
    "cls": "SpodFeeder",
    "subType": 136,
    "attrs": {
      "weight": 40.0,
      "material": null,
      "feederType": "远程打窝器",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.09,
      "dissolveTime": 0
    }
  },
  {
    "id": 7720,
    "name": "大远程打窝器",
    "cls": "SpodFeeder",
    "subType": 136,
    "attrs": {
      "weight": 60.0,
      "material": null,
      "feederType": "远程打窝器",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.12,
      "dissolveTime": 0
    }
  },
  {
    "id": 7790,
    "name": "狭窄PVA 水溶网",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶网",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 120
    }
  },
  {
    "id": 7800,
    "name": "平均PVA 水溶网",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶网",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 120
    }
  },
  {
    "id": 7810,
    "name": "宽PVA 水溶网",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶网",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.035,
      "dissolveTime": 120
    }
  },
  {
    "id": 10370,
    "name": "迷你远程打窝器超级",
    "cls": "SpodFeeder",
    "subType": 136,
    "attrs": {
      "weight": 30.0,
      "material": null,
      "feederType": "远程打窝器",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.07,
      "dissolveTime": 0
    }
  },
  {
    "id": 10380,
    "name": "大远程打窝器超级",
    "cls": "SpodFeeder",
    "subType": 136,
    "attrs": {
      "weight": 50.0,
      "material": null,
      "feederType": "远程打窝器",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.15,
      "dissolveTime": 0
    }
  },
  {
    "id": 10390,
    "name": "小PVA 水溶袋金色",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶袋",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.03,
      "dissolveTime": 60
    }
  },
  {
    "id": 10400,
    "name": "平均PVA 水溶袋金色",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶袋",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.045,
      "dissolveTime": 60
    }
  },
  {
    "id": 10410,
    "name": "大PVA 水溶袋金色",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶袋",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.06,
      "dissolveTime": 60
    }
  },
  {
    "id": 10420,
    "name": "狭窄PVA 水溶网金色",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶网",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 120
    }
  },
  {
    "id": 10430,
    "name": "平均PVA 水溶网金色",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶网",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.02,
      "dissolveTime": 120
    }
  },
  {
    "id": 10440,
    "name": "宽PVA 水溶网金色",
    "cls": "PvaFeeder",
    "subType": 135,
    "attrs": {
      "material": "PVA",
      "feederType": "PVA 水溶网",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.035,
      "dissolveTime": 120
    }
  },
  {
    "id": 16150,
    "name": "无盖饵笼160克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 160.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "高"
    },
    "hidden": {
      "capacity": 0.04,
      "dissolveTime": 0
    }
  },
  {
    "id": 30459,
    "name": "Club-Series 无盖饵笼90克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 90.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 30460,
    "name": "Club-Series 封闭端饵笼90克",
    "cls": "Feeder",
    "subType": 133,
    "attrs": {
      "weight": 90.0,
      "material": "塑料，铅",
      "feederType": "网笼",
      "capacity": "低"
    },
    "hidden": {
      "capacity": 0.01,
      "dissolveTime": 0
    }
  },
  {
    "id": 30499,
    "name": "Club-Series 托饵器100克",
    "cls": "Feeder",
    "subType": 134,
    "attrs": {
      "weight": 100.0,
      "material": null,
      "feederType": "平方法",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.035,
      "dissolveTime": 0
    }
  },
  {
    "id": 30501,
    "name": "Club-Series 大远程打窝器",
    "cls": "SpodFeeder",
    "subType": 136,
    "attrs": {
      "weight": 70.0,
      "material": null,
      "feederType": "远程打窝器",
      "capacity": null
    },
    "hidden": {
      "capacity": 0.16,
      "dissolveTime": 0
    }
  },
  {
    "id": 8100,
    "name": "柑橘钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "柑橘",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "黄",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8110,
    "name": "草莓钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "草莓",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8250,
    "name": "巧克力钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "巧克力",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8380,
    "name": "虎坚果钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "虎坚果",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8390,
    "name": "螃蟹钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "螃蟹",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8420,
    "name": "鱼粉钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鱼粉",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "黄",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8490,
    "name": "蠕虫钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "蠕虫",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8510,
    "name": "软体动物钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "软体动物",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "紫",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8530,
    "name": "香辛料钓鱼球18毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "香辛料",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 47
        },
        {
          "id": 44,
          "a": 45
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 47
        },
        {
          "id": 2209,
          "a": 45
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 47
        },
        {
          "id": 2203,
          "a": 45
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 47
        },
        {
          "id": 2206,
          "a": 45
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 47
        },
        {
          "id": 2212,
          "a": 45
        }
      ]
    }
  },
  {
    "id": 8930,
    "name": "香蕉钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "香蕉",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "黄",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 20
        },
        {
          "id": 2214,
          "a": 20
        },
        {
          "id": 2215,
          "a": 20
        }
      ]
    }
  },
  {
    "id": 8940,
    "name": "柑橘钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "柑橘",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "黄",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 20
        },
        {
          "id": 2214,
          "a": 20
        },
        {
          "id": 2215,
          "a": 20
        }
      ]
    }
  },
  {
    "id": 8950,
    "name": "草莓钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "草莓",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 20
        },
        {
          "id": 2214,
          "a": 20
        },
        {
          "id": 2215,
          "a": 20
        }
      ]
    }
  },
  {
    "id": 8960,
    "name": "李子钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "李子",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "紫",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 20
        },
        {
          "id": 2214,
          "a": 20
        },
        {
          "id": 2215,
          "a": 20
        }
      ]
    }
  },
  {
    "id": 8970,
    "name": "巧克力钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "巧克力",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 20
        },
        {
          "id": 2214,
          "a": 20
        },
        {
          "id": 2215,
          "a": 20
        }
      ]
    }
  },
  {
    "id": 8980,
    "name": "虎坚果钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "虎坚果",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 20
        },
        {
          "id": 2214,
          "a": 20
        },
        {
          "id": 2215,
          "a": 20
        }
      ]
    }
  },
  {
    "id": 8990,
    "name": "螃蟹钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "螃蟹",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9000,
    "name": "鱼粉钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鱼粉",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "黄",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9010,
    "name": "磷虾钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "磷虾",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "粉红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9040,
    "name": "香辛料钓鱼球9毫米饲料",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "香辛料",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 1,
      "fishAttract": [
        {
          "id": 41,
          "a": 40
        },
        {
          "id": 42,
          "a": 55
        },
        {
          "id": 43,
          "a": 42
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 55
        },
        {
          "id": 2208,
          "a": 42
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 40
        },
        {
          "id": 2201,
          "a": 55
        },
        {
          "id": 2202,
          "a": 42
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 55
        },
        {
          "id": 2205,
          "a": 42
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 55
        },
        {
          "id": 2211,
          "a": 42
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9050,
    "name": "大蒜颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "大蒜",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "浅褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9060,
    "name": "蜜糖颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "蜜糖",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "橙",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        }
      ]
    }
  },
  {
    "id": 9070,
    "name": "桑颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "桑",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "紫",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        }
      ]
    }
  },
  {
    "id": 9080,
    "name": "菠萝颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "菠萝",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "橙",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        }
      ]
    }
  },
  {
    "id": 9090,
    "name": "油饼颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "油饼",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        }
      ]
    }
  },
  {
    "id": 9100,
    "name": "火麻颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "火麻",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐/绿",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        }
      ]
    }
  },
  {
    "id": 9120,
    "name": "鲑鱼颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鲑鱼",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "橙",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9150,
    "name": "鱼子酱颗粒鱼饵6毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鱼子酱",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "橙",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 50
        },
        {
          "id": 42,
          "a": 50
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 40
        },
        {
          "id": 2207,
          "a": 50
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 40
        },
        {
          "id": 2200,
          "a": 50
        },
        {
          "id": 2201,
          "a": 50
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 40
        },
        {
          "id": 2204,
          "a": 50
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 40
        },
        {
          "id": 2210,
          "a": 50
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 40
        },
        {
          "id": 2401,
          "a": 30
        },
        {
          "id": 2402,
          "a": 30
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9170,
    "name": "大蒜颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "大蒜",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "浅褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        },
        {
          "id": 2600,
          "a": 33
        },
        {
          "id": 2601,
          "a": 33
        },
        {
          "id": 2602,
          "a": 33
        },
        {
          "id": 2603,
          "a": 33
        },
        {
          "id": 2604,
          "a": 33
        },
        {
          "id": 2605,
          "a": 33
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9180,
    "name": "蜜糖颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "蜜糖",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "橙",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        },
        {
          "id": 2600,
          "a": 33
        },
        {
          "id": 2601,
          "a": 33
        },
        {
          "id": 2602,
          "a": 33
        },
        {
          "id": 2603,
          "a": 33
        },
        {
          "id": 2604,
          "a": 33
        },
        {
          "id": 2605,
          "a": 33
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9190,
    "name": "桑颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "桑",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "紫",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        },
        {
          "id": 2600,
          "a": 30
        },
        {
          "id": 2601,
          "a": 30
        },
        {
          "id": 2602,
          "a": 30
        },
        {
          "id": 2603,
          "a": 30
        },
        {
          "id": 2604,
          "a": 30
        },
        {
          "id": 2605,
          "a": 30
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9200,
    "name": "菠萝颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "菠萝",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "橙",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        },
        {
          "id": 2600,
          "a": 30
        },
        {
          "id": 2601,
          "a": 30
        },
        {
          "id": 2602,
          "a": 30
        },
        {
          "id": 2603,
          "a": 30
        },
        {
          "id": 2604,
          "a": 30
        },
        {
          "id": 2605,
          "a": 30
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9210,
    "name": "油饼颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "油饼",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        },
        {
          "id": 2600,
          "a": 33
        },
        {
          "id": 2601,
          "a": 33
        },
        {
          "id": 2602,
          "a": 33
        },
        {
          "id": 2603,
          "a": 33
        },
        {
          "id": 2604,
          "a": 33
        },
        {
          "id": 2605,
          "a": 33
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9220,
    "name": "火麻颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "火麻",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐/绿",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 9,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 31,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        },
        {
          "id": 2600,
          "a": 30
        },
        {
          "id": 2601,
          "a": 30
        },
        {
          "id": 2602,
          "a": 30
        },
        {
          "id": 2603,
          "a": 30
        },
        {
          "id": 2604,
          "a": 30
        },
        {
          "id": 2605,
          "a": 30
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9230,
    "name": "鲽颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鲽",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "黑",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        },
        {
          "id": 2600,
          "a": 30
        },
        {
          "id": 2601,
          "a": 30
        },
        {
          "id": 2602,
          "a": 30
        },
        {
          "id": 2603,
          "a": 30
        },
        {
          "id": 2604,
          "a": 30
        },
        {
          "id": 2605,
          "a": 30
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9240,
    "name": "鲑鱼颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鲑鱼",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "橙",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        },
        {
          "id": 2600,
          "a": 30
        },
        {
          "id": 2601,
          "a": 30
        },
        {
          "id": 2602,
          "a": 30
        },
        {
          "id": 2603,
          "a": 30
        },
        {
          "id": 2604,
          "a": 30
        },
        {
          "id": 2605,
          "a": 30
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9250,
    "name": "金枪鱼颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "金枪鱼",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "紫",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        },
        {
          "id": 2600,
          "a": 30
        },
        {
          "id": 2601,
          "a": 30
        },
        {
          "id": 2602,
          "a": 30
        },
        {
          "id": 2603,
          "a": 30
        },
        {
          "id": 2604,
          "a": 30
        },
        {
          "id": 2605,
          "a": 30
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9270,
    "name": "鱼子酱颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鱼子酱",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "橙",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        },
        {
          "id": 2600,
          "a": 30
        },
        {
          "id": 2601,
          "a": 30
        },
        {
          "id": 2602,
          "a": 30
        },
        {
          "id": 2603,
          "a": 30
        },
        {
          "id": 2604,
          "a": 30
        },
        {
          "id": 2605,
          "a": 30
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9280,
    "name": "红蚯蚓颗粒鱼饵3毫米饲料",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "红蚯蚓",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "红",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 2,
      "fishAttract": [
        {
          "id": 41,
          "a": 55
        },
        {
          "id": 42,
          "a": 45
        },
        {
          "id": 43,
          "a": 40
        },
        {
          "id": 44,
          "a": 37
        },
        {
          "id": 2207,
          "a": 45
        },
        {
          "id": 2208,
          "a": 40
        },
        {
          "id": 2209,
          "a": 37
        },
        {
          "id": 2200,
          "a": 55
        },
        {
          "id": 2201,
          "a": 45
        },
        {
          "id": 2202,
          "a": 40
        },
        {
          "id": 2203,
          "a": 37
        },
        {
          "id": 2204,
          "a": 45
        },
        {
          "id": 2205,
          "a": 40
        },
        {
          "id": 2206,
          "a": 37
        },
        {
          "id": 2210,
          "a": 45
        },
        {
          "id": 2211,
          "a": 40
        },
        {
          "id": 2212,
          "a": 37
        },
        {
          "id": 2401,
          "a": 35
        },
        {
          "id": 2402,
          "a": 32
        },
        {
          "id": 2403,
          "a": 30
        },
        {
          "id": 2213,
          "a": 30
        },
        {
          "id": 2214,
          "a": 30
        },
        {
          "id": 2215,
          "a": 30
        },
        {
          "id": 2600,
          "a": 30
        },
        {
          "id": 2601,
          "a": 30
        },
        {
          "id": 2602,
          "a": 30
        },
        {
          "id": 2603,
          "a": 30
        },
        {
          "id": 2604,
          "a": 30
        },
        {
          "id": 2605,
          "a": 30
        },
        {
          "id": 2222,
          "a": 30
        },
        {
          "id": 2223,
          "a": 30
        },
        {
          "id": 2224,
          "a": 30
        }
      ]
    }
  },
  {
    "id": 9350,
    "name": "大麻种子远程打窝器混合物",
    "cls": "ChumSpodMix",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "大麻种子",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 0.5
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 3,
      "fishAttract": [
        {
          "id": 2401,
          "a": 20
        },
        {
          "id": 2402,
          "a": 20
        },
        {
          "id": 2403,
          "a": 20
        },
        {
          "id": 2600,
          "a": 20
        },
        {
          "id": 2601,
          "a": 20
        },
        {
          "id": 2602,
          "a": 20
        },
        {
          "id": 2603,
          "a": 20
        },
        {
          "id": 2604,
          "a": 20
        },
        {
          "id": 2605,
          "a": 20
        },
        {
          "id": 2222,
          "a": 20
        },
        {
          "id": 2223,
          "a": 20
        },
        {
          "id": 2224,
          "a": 20
        },
        {
          "id": 2503,
          "a": 7
        },
        {
          "id": 2504,
          "a": 7
        },
        {
          "id": 2505,
          "a": 7
        },
        {
          "id": 2506,
          "a": 10
        },
        {
          "id": 2507,
          "a": 10
        },
        {
          "id": 2508,
          "a": 10
        },
        {
          "id": 2500,
          "a": 10
        },
        {
          "id": 2501,
          "a": 10
        },
        {
          "id": 2502,
          "a": 10
        },
        {
          "id": 2509,
          "a": 10
        },
        {
          "id": 2510,
          "a": 5
        },
        {
          "id": 2511,
          "a": 5
        },
        {
          "id": 2300,
          "a": 10
        },
        {
          "id": 2301,
          "a": 10
        },
        {
          "id": 2302,
          "a": 10
        },
        {
          "id": 3014,
          "a": 10
        },
        {
          "id": 3015,
          "a": 10
        },
        {
          "id": 3016,
          "a": 10
        },
        {
          "id": 2100,
          "a": 10
        },
        {
          "id": 2101,
          "a": 10
        },
        {
          "id": 2102,
          "a": 5
        },
        {
          "id": 2103,
          "a": 5
        },
        {
          "id": 41,
          "a": 30
        },
        {
          "id": 42,
          "a": 20
        },
        {
          "id": 43,
          "a": 20
        },
        {
          "id": 44,
          "a": 20
        },
        {
          "id": 2207,
          "a": 20
        },
        {
          "id": 2208,
          "a": 20
        },
        {
          "id": 2209,
          "a": 20
        },
        {
          "id": 2200,
          "a": 30
        },
        {
          "id": 2201,
          "a": 20
        },
        {
          "id": 2202,
          "a": 20
        },
        {
          "id": 2203,
          "a": 20
        },
        {
          "id": 2204,
          "a": 20
        },
        {
          "id": 2205,
          "a": 20
        },
        {
          "id": 2206,
          "a": 20
        },
        {
          "id": 2210,
          "a": 20
        },
        {
          "id": 2211,
          "a": 20
        },
        {
          "id": 2212,
          "a": 20
        },
        {
          "id": 2216,
          "a": 10
        },
        {
          "id": 2217,
          "a": 10
        },
        {
          "id": 2218,
          "a": 10
        },
        {
          "id": 2219,
          "a": 10
        },
        {
          "id": 2220,
          "a": 10
        },
        {
          "id": 2221,
          "a": 10
        },
        {
          "id": 2213,
          "a": 20
        },
        {
          "id": 2214,
          "a": 20
        },
        {
          "id": 2215,
          "a": 20
        },
        {
          "id": 2900,
          "a": 5
        },
        {
          "id": 2901,
          "a": 5
        },
        {
          "id": 2902,
          "a": 5
        },
        {
          "id": 2800,
          "a": 10
        },
        {
          "id": 2801,
          "a": 10
        },
        {
          "id": 2802,
          "a": 10
        },
        {
          "id": 2803,
          "a": 10
        },
        {
          "id": 2804,
          "a": 10
        },
        {
          "id": 2805,
          "a": 10
        },
        {
          "id": 0,
          "a": 10
        },
        {
          "id": 0,
          "a": 10
        },
        {
          "id": 0,
          "a": 10
        },
        {
          "id": 2809,
          "a": 10
        },
        {
          "id": 2810,
          "a": 10
        },
        {
          "id": 2811,
          "a": 10
        },
        {
          "id": 2812,
          "a": 10
        },
        {
          "id": 2404,
          "a": 10
        },
        {
          "id": 2405,
          "a": 10
        },
        {
          "id": 2406,
          "a": 10
        },
        {
          "id": 2407,
          "a": 10
        },
        {
          "id": 2408,
          "a": 10
        },
        {
          "id": 2409,
          "a": 10
        },
        {
          "id": 2410,
          "a": 10
        },
        {
          "id": 2411,
          "a": 10
        },
        {
          "id": 2412,
          "a": 10
        },
        {
          "id": 3000,
          "a": 10
        },
        {
          "id": 3001,
          "a": 10
        },
        {
          "id": 3002,
          "a": 10
        },
        {
          "id": 3003,
          "a": 10
        }
      ]
    }
  },
  {
    "id": 9360,
    "name": "发酵玉米和亚麻远程打窝器混合物",
    "cls": "ChumSpodMix",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "发酵玉米和亚麻",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "黄",
      "weight": 0.5
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 3,
      "fishAttract": [
        {
          "id": 2401,
          "a": 15
        },
        {
          "id": 2402,
          "a": 15
        },
        {
          "id": 2403,
          "a": 15
        },
        {
          "id": 2600,
          "a": 7
        },
        {
          "id": 2601,
          "a": 7
        },
        {
          "id": 2602,
          "a": 7
        },
        {
          "id": 2603,
          "a": 7
        },
        {
          "id": 2604,
          "a": 7
        },
        {
          "id": 2605,
          "a": 7
        },
        {
          "id": 2222,
          "a": 7
        },
        {
          "id": 2223,
          "a": 7
        },
        {
          "id": 2224,
          "a": 7
        },
        {
          "id": 3014,
          "a": 15
        },
        {
          "id": 3015,
          "a": 15
        },
        {
          "id": 3016,
          "a": 15
        },
        {
          "id": 2100,
          "a": 10
        },
        {
          "id": 2101,
          "a": 10
        },
        {
          "id": 2102,
          "a": 5
        },
        {
          "id": 2103,
          "a": 5
        },
        {
          "id": 41,
          "a": 30
        },
        {
          "id": 42,
          "a": 30
        },
        {
          "id": 43,
          "a": 30
        },
        {
          "id": 44,
          "a": 30
        },
        {
          "id": 2207,
          "a": 30
        },
        {
          "id": 2208,
          "a": 30
        },
        {
          "id": 2209,
          "a": 30
        },
        {
          "id": 2200,
          "a": 30
        },
        {
          "id": 2201,
          "a": 30
        },
        {
          "id": 2202,
          "a": 30
        },
        {
          "id": 2203,
          "a": 30
        },
        {
          "id": 2204,
          "a": 30
        },
        {
          "id": 2205,
          "a": 30
        },
        {
          "id": 2206,
          "a": 30
        },
        {
          "id": 2210,
          "a": 30
        },
        {
          "id": 2211,
          "a": 30
        },
        {
          "id": 2212,
          "a": 30
        },
        {
          "id": 2216,
          "a": 10
        },
        {
          "id": 2217,
          "a": 10
        },
        {
          "id": 2218,
          "a": 10
        },
        {
          "id": 2219,
          "a": 10
        },
        {
          "id": 2220,
          "a": 10
        },
        {
          "id": 2221,
          "a": 10
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        },
        {
          "id": 2900,
          "a": 5
        },
        {
          "id": 2901,
          "a": 5
        },
        {
          "id": 2902,
          "a": 5
        }
      ]
    }
  },
  {
    "id": 9370,
    "name": "发酵的鹰嘴豆和油菜籽远程打窝器混合物",
    "cls": "ChumSpodMix",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "发酵的鹰嘴豆和油菜籽",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "橙",
      "weight": 0.5
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 15,
      "tempT3": 25,
      "tempT4": 40,
      "spawnInitPortion": 0,
      "spawnInterval": 20,
      "spawnRepeats": 1,
      "form": 3,
      "fishAttract": [
        {
          "id": 2401,
          "a": 15
        },
        {
          "id": 2402,
          "a": 15
        },
        {
          "id": 2403,
          "a": 15
        },
        {
          "id": 2600,
          "a": 7
        },
        {
          "id": 2601,
          "a": 7
        },
        {
          "id": 2602,
          "a": 7
        },
        {
          "id": 2603,
          "a": 7
        },
        {
          "id": 2604,
          "a": 7
        },
        {
          "id": 2605,
          "a": 7
        },
        {
          "id": 2222,
          "a": 7
        },
        {
          "id": 2223,
          "a": 7
        },
        {
          "id": 2224,
          "a": 7
        },
        {
          "id": 3014,
          "a": 15
        },
        {
          "id": 3015,
          "a": 15
        },
        {
          "id": 3016,
          "a": 15
        },
        {
          "id": 2100,
          "a": 10
        },
        {
          "id": 2101,
          "a": 10
        },
        {
          "id": 2102,
          "a": 5
        },
        {
          "id": 2103,
          "a": 5
        },
        {
          "id": 41,
          "a": 30
        },
        {
          "id": 42,
          "a": 30
        },
        {
          "id": 43,
          "a": 30
        },
        {
          "id": 44,
          "a": 30
        },
        {
          "id": 2207,
          "a": 30
        },
        {
          "id": 2208,
          "a": 30
        },
        {
          "id": 2209,
          "a": 30
        },
        {
          "id": 2200,
          "a": 30
        },
        {
          "id": 2201,
          "a": 30
        },
        {
          "id": 2202,
          "a": 30
        },
        {
          "id": 2203,
          "a": 30
        },
        {
          "id": 2204,
          "a": 30
        },
        {
          "id": 2205,
          "a": 30
        },
        {
          "id": 2206,
          "a": 30
        },
        {
          "id": 2210,
          "a": 30
        },
        {
          "id": 2211,
          "a": 30
        },
        {
          "id": 2212,
          "a": 30
        },
        {
          "id": 2216,
          "a": 10
        },
        {
          "id": 2217,
          "a": 10
        },
        {
          "id": 2218,
          "a": 10
        },
        {
          "id": 2219,
          "a": 10
        },
        {
          "id": 2220,
          "a": 10
        },
        {
          "id": 2221,
          "a": 10
        },
        {
          "id": 2213,
          "a": 25
        },
        {
          "id": 2214,
          "a": 25
        },
        {
          "id": 2215,
          "a": 25
        },
        {
          "id": 2900,
          "a": 5
        },
        {
          "id": 2901,
          "a": 5
        },
        {
          "id": 2902,
          "a": 5
        }
      ]
    }
  },
  {
    "id": 9920,
    "name": "香蕉钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "香蕉",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "黄",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 9930,
    "name": "柑橘钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "柑橘",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "黄",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 9940,
    "name": "草莓钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "草莓",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "红",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 9950,
    "name": "李子钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "李子",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "紫",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 9960,
    "name": "巧克力钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "巧克力",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 9970,
    "name": "虎坚果钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "虎坚果",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 9980,
    "name": "螃蟹钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "螃蟹",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "红",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 9990,
    "name": "鱼粉钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鱼粉",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "黄",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 10000,
    "name": "磷虾钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "磷虾",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "粉红",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 10010,
    "name": "蠕虫钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "蠕虫",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "褐",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 10020,
    "name": "软体动物钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "软体动物",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "紫",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 10030,
    "name": "香辛料钓鱼球18毫米饲料金色",
    "cls": "ChumBoils",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "香辛料",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "红",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 1
    }
  },
  {
    "id": 10040,
    "name": "大蒜颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "大蒜",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "浅褐",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10050,
    "name": "蜜糖颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "蜜糖",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "橙",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10060,
    "name": "桑颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "桑",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "紫",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10070,
    "name": "菠萝颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "菠萝",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "橙",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10080,
    "name": "油饼颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "油饼",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10090,
    "name": "火麻颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "暖",
      "aroma": "火麻",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐/绿",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10100,
    "name": "鲽颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鲽",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "黑",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10110,
    "name": "鲑鱼颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鲑鱼",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "橙",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10120,
    "name": "金枪鱼颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "金枪鱼",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "紫",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10130,
    "name": "虾颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "虾",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "粉红",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10140,
    "name": "鱼子酱颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "鱼子酱",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "橙",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10150,
    "name": "红蚯蚓颗粒鱼饵6毫米饲料金色",
    "cls": "ChumPellets",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "红蚯蚓",
      "granularity": null,
      "nutrition": "特别高",
      "density": null,
      "color": "红",
      "weight": 2.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 2
    }
  },
  {
    "id": 10160,
    "name": "大麻种子远程打窝器混合物金色",
    "cls": "ChumSpodMix",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "大麻种子",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "褐",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 3
    }
  },
  {
    "id": 10170,
    "name": "发酵玉米和亚麻远程打窝器混合物金色",
    "cls": "ChumSpodMix",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "发酵玉米和亚麻",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "黄",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 3
    }
  },
  {
    "id": 10180,
    "name": "发酵的鹰嘴豆和油菜籽远程打窝器混合物金色",
    "cls": "ChumSpodMix",
    "subType": 138,
    "attrs": {
      "fish": "鲤鱼",
      "water": "河流，湖泊，水库",
      "temperature": "四季",
      "aroma": "发酵的鹰嘴豆和油菜籽",
      "granularity": null,
      "nutrition": "高",
      "density": null,
      "color": "橙",
      "weight": 1.0
    },
    "hidden": {
      "effectiveTime": 3600,
      "decayTime": 1200,
      "spawnTime": 1200,
      "usageTime": 72,
      "viscosity": 0,
      "tempT1": 0,
      "tempT2": 0,
      "tempT3": 0,
      "tempT4": 0,
      "spawnInitPortion": 0,
      "spawnInterval": 0,
      "spawnRepeats": 0,
      "form": 3
    }
  }
];
