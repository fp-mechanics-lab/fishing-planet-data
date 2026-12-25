# 数据集说明

所有文件为 UTF-8（CSV 带 BOM，Excel 可直接打开）。字段名保持游戏内部的原名，便于和其他资料对照。`manifest.json` 列出每个数据集的文件清单与生成日期。

## 目录

| 数据集 | 文件 | 记录数 | 核对日期 |
|---|---|---|---|
| `chum/` | `chum.json`、`chum_items.csv`、`chum_attract_long.csv`、`chum_bite_influence_long.csv`、`chum_tables.csv`、`fish_names.csv` | 75 款窝料；32 款有鱼种分表（去重 26 张：盐基 14 + 引诱 10 + 方法饵 2）、6 款添加剂有 WeightMod（6 张） | 2026-12-22 |
| `tackle/` | `tackle.json`、`tackle_items.csv` | 1823 件 / 20 类 | 2026-11 |
| `bait/` | `attr_profiles.json`、`bait_hook_map.json` | 1064 个 profile / 1493 个 variant / 1422 个带 itemId；240 条鱼钩号 | 2026-12 |
| `lures/` | `lure_physics.json` | 361 条物理条目 / 839 个 ItemId / 244 个物理签名 | 2026-11-18 |
| `fish/` | `fish_id_map.json`、`fish_names.json`、`fish_en_cn.json`、`fish_real.json` | 982 / 932 / 306 / 431 | 2026-12 |
| `ponds/` | `maps_meta.json`、`map_fish.json`、`pond_fish.json` | 28 个水域 | 2026-12 |
| `maps/` | `<水域ID>.json` × 28 | 6560 个区划、561 个上岸点 | 2026-12 |

游戏更新可能改变数值，用前请核对日期。

## chum — 窝料

`chum.json`：`meta`（口径与单位）、`items`（75 款，`attrs` 商店属性 + `hidden` 原始字段）、`tables`（去重后的分表，`fish` 列表含 `fish_id` / `fish_code` / `fish_name` / `form` / 分值）、`fish`（涉及的鱼）。

| 字段 | 单位 | 含义 |
|---|---|---|
| `effectiveTime` / `decayTime` / `spawnTime` / `spawnInterval` | s | 生效时长 / 衰减时长 / 激活延迟 / 扩散间隔 |
| `usageTime` | h | 寿命 |
| `viscosity` | — | 黏度（仅 3 款非零） |
| `tempT1`–`tempT4` | °C | 适温区间 |
| `spawnInitPortion` / `spawnRepeats` | — / 次 | 扩散参数 |
| `feederRadius` / `manualRadius` | 游戏单位 | 引诱的饵笼半径 / 手抛半径 |
| `attractMaxEff/Pos/Neg`、`detractMaxEff/Pos/Neg` | % | 吸引 / 驱避浓度曲线 |
| `fishAttract[].a` | 原始整数 | 对该鱼的吸引力分（表内相对，不是百分比） |
| `biteInfluence[].w` | 倍率 | 添加剂对鱼体大小的修正（1.1–1.3） |

读法：

1. `a` 是单品配方参数，不是整袋总量。混合时按同类成分重量加权归一化：Σ(wᵢ·aᵢ) / Σwᵢ。
2. 多款共用同一张表（`table_id` 相同 = 逐条一致）。分表按完整行列表去重（含 0 分行）：正分相同但 0 分行不同的款（如姜饼与经典马马利加）会有不同 `table_id`。
3. 幼 / 普通 / 奖杯 / 特殊是不同 FishId，各占一行；"鱼族最高分"不等于某一条鱼的分。
4. 添加剂没有 `fishAttract`，只有 `biteInfluence.w`；服务端最终公式未验证。
5. 浓度曲线 6 个参数只有原值，插值公式未知。
6. 金色 / 精英版 37 款没有吸引力数据。
7. `fish_id = 0` 表示该行 FishId 未解析，按 `fish_code` 识别。

## tackle — 装备

`tackle_items.csv` 一行一件，列 = `id, name, cls, sub_type` + 全部商店属性（`shop_*`）+ 全部隐藏标量 + `n_fish_attract`。`tackle.json` 为完整结构（含列表字段）。

隐藏属性按类别：竿 / 底竿 / 钓竿 `curveTest, progressive, maxCastLength, maxLoad, castWeightMin, castWeightMax`；渔轮 `ratio, speed, castFriction, backlashProb, maxLoad, hasBigHandle`；线 `thickness, toughness, buoyancy, visibility, maxLoad, extensibility`；前导 `thickness, visibility, maxLoad, flexibility, toughness`；钩 `visibility, hookSize, hookingMult, hitchChance, hasBarb`；坠 `speed, hitchChance`；浮漂 `sensitivity, sinkerMass`；饵笼 `capacity`，PVA 饵笼另有 `dissolveTime`。钓鱼球 / 颗粒饵 / 火箭窝料（`ChumBoils` / `ChumPellets` / `ChumSpodMix`）另带 `form` 与 `fishAttract`。

## bait — 饵料吸引力

`attr_profiles.json`：profile 列表，字段 `name`、`cn`、`cls`（Lure / Bait / JigBait / BoilBait / JigHead / Hook / …）、`subType`、`itemId`、`params`（商店参数文本：颜色 / 长度 / 适合鱼钩）、`variants`（颜色 / 尺寸变体，每个带 `itemId` 与 `top` 列表）。`top[]` 每项 `{i: FishId, c: 鱼代号, a: 吸引力分}`，只列有分的鱼；不在表里即无分记录。

`bait_hook_map.json`：饵料 itemId → 适合鱼钩号（来自商店参数文本）。

## lures — 路亚水下物理

`lure_physics.json` 自带说明：`formula`（浮力 / 下潜 / 悬浮速度的计算式）、`stats`、`coverage`（缺失清单）、`subTypeLabels`、`lures[]`（`id`、`itemIds`、`name`、`subType`、重量、浮力、速度项等）。

## fish — 鱼种映射

`fish_id_map.json` FishId → 中文名；`fish_names.json` 代号 → 中文名；`fish_en_cn.json` 英文名 → 中文名；`fish_real.json` 431 种（`cn` 代号、`id`、`nm` 中文名、`has` 形态）。代号后缀 Y / T / U = 幼 / 奖杯 / 特殊。

## ponds / maps — 水域与地图

`maps_meta.json` 28 个水域（中英名、岸线、鱼区数、传送点数、鱼种数）；`map_fish.json` 与 `pond_fish.json` 是两套口径的水域 → 鱼种列表。

`maps/<水域ID>.json`：`zones[]`（`name, x, z, w, h, type, label, serverId`，类型含 `sp_*` 鱼种点、`shoreline`、`baitfish`、`trail`、`active` / `dist_active`、`water_creature` 等）、`landingSpots[]`、`teleportPoints[]`、`fishingZones[]`、`exitZones[]`、地形参数（`terrainGridRes, terrainOrigin, terrainSize, waterThreshold`）、`fish[]`。**`zones` 是某一时刻的鱼情区快照**（`zoneSource` 标明版本），会随游戏内时间变化，不是固定区域。高度图不含在此处（页面用 `maps/data/*.js`）。

## License

All datasets are released under the MIT License (see `../LICENSE`). Field names are the game's own identifiers; names are the Simplified Chinese localization.
