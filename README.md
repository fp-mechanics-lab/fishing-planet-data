# Fishing Planet 钓鱼助手 · 数据与查询页面

垂钓星球（Fishing Planet）的物品数据与离线查询页面。纯静态、零依赖、不用构建：**clone 后直接双击 `index.html` 就能用**，不需要服务器。

非官方项目，与 Fishing Planet LLC 无关。

## 页面

| 页面 | 功能 |
|---|---|
| `index.html` | 主页：入口 + 数据总览 |
| `maps.html` | 热点地图集：28 个水域的交互式地图（高度图水域、鱼区 / 热点、上岸点、传送点、坐标跳转） |
| `tackle.html` | 物品数据库：1823 件装备与窝料，含隐藏属性、鱼种吸引力、浓度曲线 |
| `baitdb.html` | 饵料数据库：路亚 / 传统饵 / 软饵的隐藏属性与按鱼种的吸引力 |
| `recommender.html` | 饵料推荐器：按目标鱼种或饵料查吸引力匹配与适用鱼钩 |
| `fishbook.html` | 鱼种图鉴：407 个鱼种群的立绘与官方介绍，形态切换、推荐饵吸引力与高分未推荐饵 |
| `tips.html` | 游戏加载提示速查：85 条加载页提示整理（分类、校对译文与原文对照） |

页面用 `<script>` 直接加载 `data/` 下的数据文件，地图数据在 `maps/data/`，所有路径都是相对路径，整个目录可以放在任何位置。

## 数据集（`datasets/`）

给程序使用的整理版：JSON / CSV，附字段说明与读法，见 [`datasets/README.md`](datasets/README.md)。

| 数据集 | 内容 |
|---|---|
| `chum` | 75 款窝料：鱼种吸引力分表（去重 24 张）、6 张添加剂 WeightMod 表、时间 / 温度 / 浓度参数 |
| `tackle` | 1823 件装备：商店属性 + 隐藏属性 |
| `bait` | 1060 个饵料 profile（1466 个 variant）的鱼种吸引力表 + 饵 → 鱼钩号映射 |
| `lures` | 361 条路亚水下物理条目（839 个 ItemId） |
| `fish` | FishId / 代号 / 英文名 ↔ 中文名，含形态 |
| `ponds` | 28 个水域的元数据与水域 → 鱼种映射 |
| `maps` | 28 张地图的区划、传送点、上岸点（不含高度图） |

物品与鱼种名称是游戏的简体中文本地化文本；跨语言请用 ID 对应。各数据集的核对日期见 `datasets/README.md`。

## 使用

不用 git 也行：点页面右上角绿色 **Code** 按钮 → **Download ZIP**，解压后双击 `index.html`。

```bash
git clone https://github.com/fp-mechanics-lab/fishing-planet-data.git
open fishing-planet-data/index.html
```

## 许可

整个仓库（数据与页面代码）以 [MIT](LICENSE) 协议发布：可自由使用、修改、再发布（含商用），保留版权声明与许可声明即可。

发现错误欢迎提 issue。

## English

Unofficial Fishing Planet item data and offline lookup pages. Static HTML/JS, no build step: clone and open `index.html`. Pages: hot-spot maps (28 waters), tackle database (1823 items incl. hidden stats), bait database, bait recommender, fish encyclopedia (illustrated), and loading tips reference. Machine-readable datasets (JSON / CSV) with field notes live in `datasets/` — see `datasets/README.md`. Item and fish names are the game's Simplified Chinese localization; use IDs to map them to other languages. Everything in this repository (data and page code) is released under the MIT License. Not affiliated with Fishing Planet LLC.
