# Dornbracht — B 组图片台账（当代产品 / 设计系列与 SPA 系统，2005 年至今）

- 整理日期：2026-10-28（UTC+8，深圳）
- 媒体目录：`D:\Documents\ChatGPT\Projects\品牌资产库\BAL_media\ABOUT_DORNBRACHT_media\`
- 通道说明：本台账仅记录 B 组当代产品图；Logo、历史、工厂、空间图与经典系列（Tara / Meta / MEM / Vaia / Madison）由 A 组负责，本文件不登记。
- 合并提示：本文件为 `image_ledger_partB.md`，请勿并入 `image_ledger.md`（由主代理合并）。

---

## 一、通道总结

- **主渠道（成功）**：Dornbracht 官网产品页（`www.dornbracht.com`），图片托管于官方媒体 CDN `media.cdn.dornbracht.com`。
  - 页面可直接用普通 HTTP 抓取（200，约 600KB HTML），无 Cloudflare 人机拦截，无需真实浏览器兜底。
  - **CDN 原图规律（已摸清，供后续品牌复用）**：页面内 `<img>` 路径形如
    `https://media.cdn.dornbracht.com/v/<图片HASH>/<裁剪变换>/fit-in:<宽>x10000/quality:<q>/<原始文件名>.jpg`。
    - 取无变换原图：`/v/<HASH>/<原始文件名>.jpg` 直接返回原始大图（单张可达 6MB、最长边 1.2 万像素），但原图过大、裸下载频繁超时（133MP 触发 Pillow 解压炸弹告警）。
    - **最终采用**：`/v/<HASH>/fit-in:1600x10000/quality:85/<原始文件名>.jpg`，由 CDN 侧直接输出约 1600px 宽 JPEG（40–300KB），下载快且稳定。
  - **型号核对（三级）**：① 官方原始文件名（如 `CL1_Set3_001_148.jpg`、`CYO_Dark-Platinum_01.jpg`、`Dornbracht_Showers_AQUAHALO_all-jets_ROW_01.jpg`）；② 页面归属产品页（bathroom-series / spa-series 目录）；③ 04_contemporary_products.md 研究笔记的系列归属。并对 CYO hero、AQUAHALO all-jets、Lulu chrome_01 三张关键图做了目视复核（分别见 C 形弧嘴金字款、环形吊灯式水幕、宽扁阀体+细杠杆，与官方描述一致）。
  - **跨页推荐图过滤**：各产品页底部会混入其他系列推荐图（`MEM_Chrome_01`、`VAIA_Dark-Platinum_01`、`TARA_Champagne_01`、`MADISON_Durabrass_01`、`*_Alape.jpg` 姊妹品牌水槽等），已按文件名前缀排除，未与 A 组经典系列混采。
- **取后处理**：Python 3.14 + Pillow 逐张 `Image.open().load()` 实测可解码；统一转 RGB、最长边 ≤1600、存 JPEG q85。全部 36 张 >10KB（实测最小 45KB）。
- **去重**：入库前对目录全部既有 `P_*.jpg` 建 dhash（16×16 灰度差分红外线，256bit），新图逐一比对，汉明距离 <14 判重；入库后再对 36 张两两全量比对，**0 重复**（最低距离 ≥14）。
- **入库数量**：B 组共 **36 张**，合计 **5,444,381 字节（约 5.2 MB）**，全部通过验证，0 张入 `_unused`。
- **年份标注说明**：文件名年份取系列首发/设计年（据 04 研究笔记）：Lulu 取 Architonic 标注 2005；CL.1 取 2015（ISH 发布年）；CYO 取 2021；AQUAMOON/Rainmoon 取 2018；AQUAHALO 取 2024；Horizontal Shower 取 2012。**Serenity Sky 官网与研究笔记均未给出发售年**，文件名暂以现行目录年 2024 标注，成文时如需精确年应再核。

### 系列分布（8 个当代系列 / SPA 系统）

| 系列 | 设计方 | 年份(标) | 张数 |
|---|---|---|---|
| CL.1 | sieger design（传播 Meiré und Meiré） | 2015 | 6 |
| Lulu | sieger design | 2005 | 5 |
| CYO | sieger design（创意 Mike Meiré） | 2021 | 6 |
| AQUAMOON | Michael Neumayr | 2018 | 4 |
| AQUAHALO | Michael Neumayr | 2024 | 5 |
| Serenity Sky（雨屏） | sieger design | 2024* | 4 |
| Rainmoon（AQUAMOON 变体） | Michael Neumayr | 2018 | 3 |
| Horizontal Shower | sieger design | 2012 | 3 |
| **合计** | | | **36** |

\* Serenity Sky 年份为现行目录标注，官方未给首发年。

---

## 二、逐图台账

> 来源页均为官网产品页；CDN 对象为 `media.cdn.dornbracht.com/v/<HASH>/fit-in:1600x10000/quality:85/<原始文件名>.jpg`。
> 验证列格式：实测宽×高 / 文件字节数（Pillow `Image.load()` 可解码）。检索日期统一 2026-10-28。版权备注：官方产品宣传图，仅作品牌档案内部研究配图，外部发布需替换或获授权。

### CL.1（sieger design，2015）

| 文件名 | 内容与型号依据 | 来源 URL | 验证(宽×高 / 字节) | 检索日期 | 版权备注 |
|---|---|---|---|---|---|
| P_CL1_2015_hero.jpg | CL.1 系列主视觉横幅；官方文件名 `CL.1-USA.jpg`，来自 CL.1 产品页 | https://www.dornbracht.com/en-us/design-series/bathroom-series/cl-1 | 1222×1599 / 209255 | 2026-10-28 | 官方产品图，内部研究用 |
| P_CL1_2015_platinum.jpg | CL.1 铂金表面整机；官方文件名 `CL.1_Platinum_01.jpg` | 同上 | 1200×1600 / 77726 | 2026-10-28 | 同上 |
| P_CL1_2015_darkplatinum.jpg | CL.1 深铂哑光表面；官方文件名 `CL1_Dark-Platinum-matt_01_V2.jpg` | 同上 | 1600×1172 / 56107 | 2026-10-28 | 同上 |
| P_CL1_2015_set3.jpg | CL.1 产品组图 Set3；官方文件名 `CL1_Set3_001_148.jpg`（6000px 棚拍） | 同上 | 1600×1028 / 209373 | 2026-10-28 | 同上 |
| P_CL1_2015_set5_scene.jpg | CL.1 浴室场景 Set5；官方文件名 `CL1_Set5_003_080.jpg` | 同上 | 1300×1600 / 165085 | 2026-10-28 | 同上 |
| P_CL1_2015_touchfree.jpg | CL.1 TOUCHFREE 免触版本；官方文件名 `Touchfree_07.jpg` | 同上 | 1600×1202 / 191458 | 2026-10-28 | 同上 |

### Lulu（sieger design，2005）

| 文件名 | 内容与型号依据 | 来源 URL | 验证(宽×高 / 字节) | 检索日期 | 版权备注 |
|---|---|---|---|---|---|
| P_Lulu_2005_chrome_01.jpg | Lulu 镀铬面盆龙头整机（宽扁阀体+细杠杆）；官方文件名 `LULU_Chrome_01.jpg` | https://www.dornbracht.com/en-us/design-series/bathroom-series/lulu | 1600×1573 / 46292 | 2026-10-28 | 官方产品图，内部研究用 |
| P_Lulu_2005_chrome_02.jpg | Lulu 镀铬款 02；官方文件名 `LULU_Chrome_02.jpg` | 同上 | 1600×1200 / 63847 | 2026-10-28 | 同上 |
| P_Lulu_2005_chrome_03.jpg | Lulu 镀铬款 03；官方文件名 `LULU_Chrome_03.jpg` | 同上 | 1600×1200 / 93661 | 2026-10-28 | 同上 |
| P_Lulu_2005_bathroom.jpg | Lulu 镀铬浴室实景；官方文件名 `Dornbracht-Lulu-Chrome-Bathroom-Inspiration-15.jpg` | 同上 | 1200×770 / 59575 | 2026-10-28 | 同上 |
| P_Lulu_2005_arnulf_rainer.jpg | Lulu × Arnulf Rainer 艺术联名特别款；官方文件名 `Lulu-Arnulf-Rainer.jpg` | 同上 | 1187×1600 / 82550 | 2026-10-28 | 艺术联名图，外部发布需核实艺术家权利 |

### CYO（sieger design，2021）

| 文件名 | 内容与型号依据 | 来源 URL | 验证(宽×高 / 字节) | 检索日期 | 版权备注 |
|---|---|---|---|---|---|
| P_CYO_2021_hero.jpg | CYO 主视觉（金字 C 弧嘴+大理石台面，画面含 "Dornbracht CYO"）；官方文件名 `CYO-USA.jpg` | https://www.dornbracht.com/en-us/design-series/bathroom-series/cyo | 1222×1599 / 248767 | 2026-10-28 | 官方产品图，内部研究用 |
| P_CYO_2021_darkplatinum_01.jpg | CYO 深铂哑光整机；官方文件名 `CYO_Dark-Platinum_01.jpg` | 同上 | 1228×1600 / 91157 | 2026-10-28 | 同上 |
| P_CYO_2021_durabrass.jpg | CYO Durabrass（23K 金）款；官方文件名 `CYO_Durabrass_01_V1.jpg` | 同上 | 1600×1233 / 78606 | 2026-10-28 | 同上 |
| P_CYO_2021_bistructural.jpg | CYO Bi-Structural 双结构表面（拉丝/高抛拼面）特写；官方文件名 `38_Durabrass-brushed_Durabrass.jpg` | 同上 | 1600×1600 / 157543 | 2026-10-28 | 同上 |
| P_CYO_2021_metropolitan.jpg | CYO "The Metropolitan" 浴室建筑概念（Mike Meiré）；官方文件名 `CYO_Architecture_Metropolitan_03_V1.jpg` | 同上 | 1143×1600 / 215413 | 2026-10-28 | 官方浴室概念图 |
| P_CYO_2021_oasis.jpg | CYO "The Oasis" 浴室建筑概念；官方文件名 `CYO_Architecture_Oasis_09.jpg` | 同上 | 1600×900 / 161198 | 2026-10-28 | 官方浴室概念图 |

### AQUAMOON（Michael Neumayr，2018）

| 文件名 | 内容与型号依据 | 来源 URL | 验证(宽×高 / 字节) | 检索日期 | 版权备注 |
|---|---|---|---|---|---|
| P_Aquamoon_2018_hero.jpg | AQUAMOON 雨林穹顶主视觉；官方文件名 `Aquamoon_05.jpg` | https://www.dornbracht.com/en-us/design-series/spa-series/aquamoon | 1600×1199 / 229862 | 2026-10-28 | 官方产品图，内部研究用 |
| P_Aquamoon_2018_aquacircle.jpg | AQUA CIRCLE RAIN 漏斗水型；官方文件名 `Aquamoon_Rainmoon_Aquacircle_09.jpg` | 同上 | 1179×1600 / 102281 | 2026-10-28 | 同上 |
| P_Aquamoon_2018_queenscollar.jpg | QUEEN'S COLLAR 水光结合模式；官方文件名 `Aquamoon_Queens_Collar_11.jpg` | 同上 | 1179×1600 / 73714 | 2026-10-28 | 同上 |
| P_Aquamoon_2018_embrace.jpg | AQUAMOON EMBRACE 变体；官方文件名 `Aquamoon_Embrace_12.jpg` | 同上 | 1179×1600 / 94477 | 2026-10-28 | 同上 |

### AQUAHALO（Michael Neumayr，2024）

| 文件名 | 内容与型号依据 | 来源 URL | 验证(宽×高 / 字节) | 检索日期 | 版权备注 |
|---|---|---|---|---|---|
| P_Aquahalo_2024_alljets.jpg | AQUAHALO 环形吊灯式淋浴全水型场景（环形水幕落下）；官方文件名 `Dornbracht_Showers_AQUAHALO_all-jets_ROW_01.jpg` | https://www.dornbracht.com/en-us/design-series/spa-series/aquahalo | 1600×1098 / 210184 | 2026-10-28 | 官方产品图，内部研究用 |
| P_Aquahalo_2024_raindrop_closeup.jpg | Dornbracht Raindrop 柔雨出水特写；官方文件名 `Dornbracht_Showers_AQUAHALO_TR_Close-Up_01.jpg` | 同上 | 1200×1600 / 223671 | 2026-10-28 | 同上 |
| P_Aquahalo_2024_diamondrain.jpg | DIAMOND RAIN 钻石雨（中央光水同喷）；官方文件名 `Dornbracht_Showers_AQUAHALO_DR_02_Digital.jpg` | 同上 | 1600×916 / 45283 | 2026-10-28 | 同上 |
| P_Aquahalo_2024_mood.jpg | AQUAHALO 氛围场景；官方文件名 `Dornbracht_Showers_AQUAHALO_Mood_06.jpg` | 同上 | 1200×1600 / 139700 | 2026-10-28 | 同上 |
| P_Aquahalo_2024_acr_model.jpg | AQUAHALO 模型结构（ACR 视角）；官方文件名 `Dornbracht_Showers_AQUAHALO_ACR_Model_05.jpg` | 同上 | 1600×1200 / 194853 | 2026-10-28 | 同上 |

### Serenity Sky（sieger design，现行目录 2024*）

| 文件名 | 内容与型号依据 | 来源 URL | 验证(宽×高 / 字节) | 检索日期 | 版权备注 |
|---|---|---|---|---|---|
| P_SerenitySky_2024_front.jpg | Serenity Sky+ 雨屏正面数字控制；官方文件名 `Dornbracht_Showers_SERENITY-SKY+_FR_02_Digital.jpg` | https://www.dornbracht.com/en-us/design-series/spa-series/serenity-sky | 1600×916 / 199744 | 2026-10-28 | 官方产品图，内部研究用 |
| P_SerenitySky_2024_closeup.jpg | Serenity Sky+ 肩颈按摩（PR）出水特写；官方文件名 `Dornbracht_Showers_SERENITY-SKY+_PR_FR_Close-Up_01.jpg` | 同上 | 1200×1600 / 304358 | 2026-10-28 | 同上 |
| P_SerenitySky_2024_pr_model.jpg | Serenity Sky+ PR 模型结构；官方文件名 `Dornbracht_Showers_SERENITY-SKY+_PR_FR_Model_03.jpg` | 同上 | 1600×1200 / 109117 | 2026-10-28 | 同上 |
| P_SerenitySky_2024_vertical.jpg | Serenity Sky 立式/垂直淋浴应用；官方文件名 `Dornbracht_Showers_SERENITY-SKY_VERTICAL-SHOWER_ROW_01.jpg` | 同上 | 1600×1075 / 272599 | 2026-10-28 | 同上 |

### Rainmoon（AQUAMOON 变体，Michael Neumayr，2018）

| 文件名 | 内容与型号依据 | 来源 URL | 验证(宽×高 / 字节) | 检索日期 | 版权备注 |
|---|---|---|---|---|---|
| P_Rainmoon_2018_04.jpg | Rainmoon 雨林体验 04；官方文件名 `Aquamoon_Rainmoon_04.jpg` | https://www.dornbracht.com/en/design-series/spa-series/rainmoon | 1600×1199 / 267333 | 2026-10-28 | 官方产品图，内部研究用 |
| P_Rainmoon_2018_08.jpg | Rainmoon 雨林体验 08；官方文件名 `Aquamoon_Rainmoon_08.jpg` | 同上 | 1600×1199 / 160725 | 2026-10-28 | 同上 |
| P_Rainmoon_2018_platinmatt.jpg | Rainmoon 铂金哑光淋浴体验；官方文件名 `Dornbracht-design-design-shower-experience-shower-platin-matt.jpg` | 同上 | 1181×1600 / 111419 | 2026-10-28 | 同上 |

### Horizontal Shower（sieger design，2012）

| 文件名 | 内容与型号依据 | 来源 URL | 验证(宽×高 / 字节) | 检索日期 | 版权备注 |
|---|---|---|---|---|---|
| P_HorizontalShower_2012_modell242.jpg | Horizontal Shower 躺卧水疗床 Modell 242；官方文件名 `Modell_242_V11_CMYK_V1.jpg` | https://www.dornbracht.com/en/design-series/spa-series/horizontal-shower | 1029×1600 / 165114 | 2026-10-28 | 官方产品图，内部研究用 |
| P_HorizontalShower_2012_quer244.jpg | Horizontal Shower 横置 Modell Quer 244；官方文件名 `Modell_Quer_244_V12_CMYK_V1.jpg` | 同上 | 1600×1028 / 174919 | 2026-10-28 | 同上 |
| P_HorizontalShower_2012_closeup.jpg | Horizontal Shower 喷嘴/结构特写；官方文件名 `CloseUp__121_V2_CMYK.jpg` | 同上 | 1600×1028 / 157415 | 2026-10-28 | 同上 |

---

## 三、缺口清单（未采 / 待补）

1. **eUnit / Water Zones / Tara Ultra 电子触控线（任务原候选 "eL"）**：官网现行目录下 `bathroom-series/eunit`、`spa-series/eunit-shower`、`bathroom-series/tara-ultra`、`spa-series/water-zones` 四个候选 slug 均返回 **404**，现行官网无独立产品页。研究笔记中的 eUnit 图来自第三方规划文档 PDF（`img.moebelplus.de`）与经销商页，非官网原图、型号校验弱，本轮未采。**建议**：如需电子触控故事配图，后续从 Dornbracht newsroom 新闻稿附件或 ISH 媒体包取 eUnit 60×60mm 显示屏面板官方图；或标注"资料有限、尚待考证"。
2. **候选名单中经核实不存在的系列（如实记录，不取图）**：
   - **Atrio**：不存在于 Dornbracht 产品线，"Atrio" 为 GROHE 高仪系列。
   - **Tempra**：官网/ Sieger Design 项目库/ Architonic 均无记录，判定误传。
   - **David**：同上，无 Dornbracht "David" 系列。
   - **Anno**：同上，无 Dornbracht "Anno" 系列。
   - **"eL" 作为系列名**：不存在；电子技术线官方名为 eUnit / Water Zones / ATT。
   - **"Tempra / David / Anno / Atrio" 建议报告正文不出现**。
3. **Serenity Sky 首发年份**：官网产品页与研究笔记均未给出，文件名暂标 2024（现行目录年），成文引用前建议再核官网新闻稿。
4. **CL.1 的 40 束水柱洗手动态特写**：本轮取到的是整机/场景/Touchfree 静态图，未取到"40 soft individual jets 洗手"的水流动态特写；官网 Set 组图中无更明确的手部出水特写，如需可补 ISH 2015 新闻稿配图。
5. **CYO 大理石嵌件手柄特写**：本轮取到双结构表面与整机，未单独取到 Nero Marquina / Carrara 大理石嵌件手柄特写（官网 CYO 页 `CYO_Estate_*` 为参考项目实景，未纳入，避免与"产品讲解"混用）。
6. **RainSky（旧称）**：现行官网已无此名，研究笔记建议以 AQUAMOON/AQUAHALO 替代，本轮未取 RainSky 历史图。
7. **各系列完整物料号（SKU）**：官网产品页仅给系列名与表面名，完整 8 位物料号需查产品 TDS PDF，本轮未逐枚标注。

## 四、弃用清单（_unused）

- 本轮 **0 张**移入 `_unused\`。所有 36 张均通过 Pillow 解码、>10KB、三级型号核对与 dhash 去重。
- 抓取过程中识别但**未下载**的跨系列推荐图（仅记录，非本目录文件）：`MEM_Chrome_01_V1.jpg`、`VAIA_Dark-Platinum_01_V1.jpg`、`TARA_Champagne_01_V1.jpg`、`MADISON_Durabrass_01_V2.jpg`、`AB.KE400/EB.ME500/SB.SR650/WP.Folio7_*_Alape.jpg`（姊妹品牌 Alape 水槽）、`170314-Dornbracht-ISH-03-PRINT.jpg`（展会照）、各页通用 `image.jpg` 与编号表面色板缩略图（`00_polished-chrome`、`06_platinum-matt`、`99_dark-platinum-matt` 等，跨页通用、系列归属模糊）。
