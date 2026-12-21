# Dornbracht — D 组图片台账（产品故事补多角度，2026-10-28 补充轮）

- 整理日期：2026-10-28（UTC+8，深圳）
- 媒体目录：`D:\Documents\ChatGPT\Projects\品牌资产库\BAL_media\ABOUT_DORNBRACHT_media\`（平铺根目录）
- 范围：仅官网产品页（design-series/bathroom-series 与 spa-series）的多角度补充；非产品页（历史/工艺/空间/项目/新闻稿）由 A 组负责，本文件不登记。
- 合并提示：本文件为 `image_ledger_partD.md`，请勿并入 `image_ledger.md`（由主代理合并）。

---

## 一、通道总结

- **主渠道（成功）**：Dornbracht 官网产品页，图片 CDN `media.cdn.dornbracht.com`，沿用已破解规律 `/v/<HASH>/fit-in:1600x10000/quality:85/<原始文件名>.jpg`（裸原图过大超时，CDN 变换直出 1600px 最稳）。
- **去重方法**：入库前对目录全部既有位图（A 组原始大图 + B 组 partB 共 70 张）建 dhash（8×8 灰度，64bit），新图逐张比对，汉明距离 <14 判重；另对新图两两比对。
  - 命中 1 张真重复：`P_Meta_1995_black_04.jpg` 与 A 组 `P_Meta_1995_collage_mattblack.jpg` dhash 距离 **0**（同一图），已移入 `_unused\`。
  - 2 张 dhash 距离 <14 但**目视复核为不同对象，予以保留**（阈值误报）：
    - `P_SerenitySky_2024_cm_digital.jpg` vs `P_Aquahalo_2024_diamondrain.jpg`（距离 13）：目视一为**矩形雨屏双扇形出水**，一为**环形水幕中柱**，系不同产品，保留。
    - `P_Aquamoon_2018_tempest.jpg` vs `P_Aquamoon_2018_aquacircle.jpg`（距离 6）：同一 AQUAMOON 穹顶、不同**出水模式**（Tempest 重雨 vs AQUA CIRCLE 漏斗水幕），正是补图目标的"出水模式对比"，保留。
- **验证**：Pillow `Image.open().load()` 逐张可解码；统一 convert RGB、最长边 ≤1600、JPEG q85。14 张全部 >10KB（最小 50KB）。
- **系列 DNA 目视复核**：Tara（十字把手+拱肩）、Meta（圆柱+90°杆）、MEM（有机弧嘴）、CYO C 弧嘴等已抽检关键图，系列可核验。
- **入库数量**：D 组 **14 张**，合计 **1,701,697 字节（约 1.62 MB）**。

### 系列分布

| 系列 | 年份(标) | 新增张数 | 累计该系列(含A/B) |
|---|---|---|---|
| Tara | 1992 | 2（Dark Chrome、Platinum 浴缸组） | 6 |
| Meta | 1995 | 2（Chrome 整机、Peach 粉版本） | 6 |
| MEM | 2003 | 3（Chrome 整机、水晶手柄联名、Champagne 场景） | 6 |
| Vaia | 2017 | 2（Dark Platinum 两款） | 6 |
| Madison | — | 2（Platinum 浴室场景、Durabrass 整机） | 6 |
| Serenity Sky | 2024 | 1（CM 模式数字控制） | 5 |
| Aquamoon | 2018 | 1（Tempest 重雨模式） | 5 |
| Rainmoon | 2018 | 1（Rainmoon_06） | 4 |
| Horizontal Shower | 2012 | 0（命名角度已采尽，见缺口） | 3 |
| **合计** | | **14** | |

---

## 二、逐图台账

> 来源页均为官网产品页；CDN 对象为 `media.cdn.dornbracht.com/v/<HASH>/fit-in:1600x10000/quality:85/<原始文件名>.jpg`。检索日期统一 2026-10-28。

| 文件名 | 内容与型号依据 | 来源 URL | 实测宽×高 / 字节 | 检索日期 | 版权备注 |
|---|---|---|---|---|---|
| P_Tara_1992_darkchrome.jpg | Tara Dark Chrome 表面整机；官方文件名 `TARA_Dark-Chrome_01.jpg` | https://www.dornbracht.com/en-us/design-series/bathroom-series/tara | 1200×1600 / 63621 | 2026-10-28 | 官方产品图，内部研究用 |
| P_Tara_1992_platinum.jpg | Tara 铂金表面浴缸组（十字把手+拱肩出水嘴+手持花洒，暖木橙色浴室）；官方文件名 `TARA_Platinum_03.jpg` | 同上 | 1600×1157 / 207497 | 2026-10-28 | 同上 |
| P_Meta_1995_chrome_01.jpg | Meta 镀铬面盆龙头整机（圆柱+90°杆）；官方文件名 `META_Chrome_01.jpg` | https://www.dornbracht.com/en-us/design-series/bathroom-series/meta | 1200×1600 / 56592 | 2026-10-28 | 同上 |
| P_Meta_1995_peach.jpg | Meta Atelier Peach（Pantone Peach Fuzz 粉橙）彩色版本特写；官方文件名 `META_Peach_2.jpg` | 同上 | 1600×1600 / 50247 | 2026-10-28 | 官方彩色版本图 |
| P_MEM_2003_chrome_03.jpg | MEM 镀铬整机（有机弧嘴）；官方文件名 `MEM_Chrome_03.jpg` | https://www.dornbracht.com/en-us/design-series/bathroom-series/mem | 1234×1600 / 138409 | 2026-10-28 | 官方产品图，内部研究用 |
| P_MEM_2003_crystal_handle.jpg | MEM × Glass Design 水晶/玻璃手柄联名款（弧嘴+刻面水晶手柄）；官方文件名 `MEM_Champagne_07_Kristall.jpg` | 同上 | 1088×1600 / 113579 | 2026-10-28 | 联名特别款图 |
| P_MEM_2003_champagne_04.jpg | MEM Champagne 表面浴室场景；官方文件名 `MEM_Champagne_04.jpg` | 同上 | 1600×985 / 56720 | 2026-10-28 | 官方产品图 |
| P_Vaia_2017_darkplatinum_02.jpg | Vaia Dark Platinum matt 整机 02；官方文件名 `VAIA_Dark-Platinum_02.jpg` | https://www.dornbracht.com/en-us/design-series/bathroom-series/vaia | 1600×1197 / 109014 | 2026-10-28 | 官方产品图，内部研究用 |
| P_Vaia_2017_darkplatinum_04.jpg | Vaia Dark Platinum matt 整机 04；官方文件名 `VAIA_Dark-Platinum_04_V1.jpg` | 同上 | 1600×1233 / 58215 | 2026-10-28 | 同上 |
| P_Madison_platinum_bathroom.jpg | Madison 铂金哑光浴室场景（六边形嘴+瓷片把手）；官方文件名 `Dornbracht-Madison-Platinum-Bathroom-Inspiration-5.jpg` | https://www.dornbracht.com/en-us/design-series/bathroom-series/madison | 1200×771 / 74151 | 2026-10-28 | 官方产品图 |
| P_Madison_durabrass_product.jpg | Madison Durabrass（金）整机；官方文件名 `MADISON_Durabrass_01_V2.jpg` | 同上 | 1600×1232 / 102550 | 2026-10-28 | 官方产品图，内部研究用 |
| P_SerenitySky_2024_cm_digital.jpg | Serenity Sky+ CM（按摩模式）数字控制面板+矩形雨屏双扇形出水；官方文件名 `Dornbracht_Showers_SERENITY-SKY+_CM_02_Digital.jpg` | https://www.dornbracht.com/en-us/design-series/spa-series/serenity-sky | 1600×916 / 335581 | 2026-10-28 | 官方产品图 |
| P_Aquamoon_2018_tempest.jpg | AQUAMOON TEMPEST RAIN 重雨出水模式（穹顶+密集雨滴柱）；官方文件名 `Aquamoon_Rainmoon_Tempest_10.jpg` | https://www.dornbracht.com/en-us/design-series/spa-series/aquamoon | 1181×1600 / 111419 | 2026-10-28 | 官方产品图 |
| P_Rainmoon_2018_06.jpg | Rainmoon 雨林体验 06；官方文件名 `Aquamoon_Rainmoon_06.jpg` | https://www.dornbracht.com/en/design-series/spa-series/rainmoon | 1142×1600 / 224102 | 2026-10-28 | 官方产品图 |

---

## 三、缺口清单（未补 / 待补）

1. **Horizontal Shower 无更多可核验角度**：官网产品页 12 个图片对象中，命名清晰的 `Modell_242`、`Modell_Quer_244`、`CloseUp_121` 三张已在 B 组 partB 采尽；其余 5 个对象均为同通用文件名 `Dornbracht-design-inspiration-shower-experience-shower-Chrome.jpg`（不同 HASH、同名通用淋浴场景图），无法三级核对归属到 Horizontal Shower，按"不凑数、不可核验不入库"原则不取，如需补只能从 ISH 媒体包取型号明确的工程图。
2. **Tara Durabrass（23K 金）表面图 404**：官方文件名 `TARA_Durabrass_01_V1.jpg`（HASH `IMogaOLB`）在 CDN 返回 404（页面已列出但文件下线/失效），改用可下载的 `TARA_Platinum_03` 补足 Tara 第二张；Durabrass 金面 Tara 整机图仍缺。
3. **Vaia 厨房延伸（2023）专用图**：Vaia 产品页未见文件名明确标注 "kitchen" 的产品图，本轮取的是 Dark Platinum 浴室整机；如需 2023 厨房延伸线专属图，应查 Vaia 厨房产品子页（本轮未单独定位到该子页 slug）。
4. **Meta 厨房/面盆变体**：本轮取 Chrome 整机 + Peach 彩色版；Meta.02 / Meta Square 子线未单独取图。
5. **MEM Cyprum 玫瑰金表面**：本轮 Champagne 场景图为香槟色，研究笔记记载的 2014 Cyprum 18K 金铜合金专属特写未单独取到（官网 MEM 页无 "Cyprum" 命名文件）。
6. **Madison 陶瓷/瓷片把手特写**：本轮取铂金场景 + Durabrass 整机，六边形嘴+瓷片把手的近距特写未单独取到。

## 四、弃用清单（_unused）

- `P_Meta_1995_black_04.jpg`（106546 B）：与 A 组 `P_Meta_1995_collage_mattblack.jpg` dhash 距离 0，系同一图重复，移入 `_unused\`。
- 本目录 `_unused\` 内其余文件（`blank_gray_gradient_MEM_leadmaterial.jpg`、`gold_arch_product_HR0515.jpg`、`product_family_lineup_Salone2022asset.jpg`、`UNVERIFIED_*` 等）为 A 组并行轮次的弃用件，非本 D 组产生。
