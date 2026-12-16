# Meljac 图片台账（image_ledger · 合并版）

- 合并日期：2026-10-28
- 媒体目录：`D:\Documents\ChatGPT\Projects\品牌资产库\BAL_media\ABOUT_MELJAC_media\`
- 报告内引用相对路径：`../BAL_media/ABOUT_MELJAC_media/<文件名>`
- 本台账由两份采集台账合并而成：Part A（官方素材与品牌标识，官网 / press kit / 新闻稿 PDF 提取）、Part B（第三方媒体 / 奖项 / 项目实景）。

## 库内统计

| 类别 | 数量 |
|---|---|
| Logo（标识，含 1600px 以上墨迹裁切图 + SVG 矢量母版） | 2 |
| H_ 人物/历史（官方 + 第三方） | 4 |
| F_ 工厂工艺 | 6 |
| P_ 产品（13 系列官方切图 + 第三方补充白底/奖项图） | 70 |
| S_ 空间/展厅/酒店/项目实景 | 49 |
| Award_ 奖项标识 | 1 |
| 顶层图片合计（jpg/png） | 132 |
| _unused（不合格/弃用） | 6 |
| 小于 10KB 的入库图片 | 0 |

## 报告引用统计

- 报告 `ABOUT_MELJAC_v1.md` 共引用图片 **65 张**（正文 Logo 1 张 + 配图 64 张），去重后 65 张，**无重复引用、无缺失文件、全部 >10KB**。
- 其余 67 张为备选（含系列轮播备用图、lookbook 项目实景、产品饰面变体、展厅备选等），留存于媒体库供后续版本使用。
- 全部图片经 Python 3.14 + Pillow 12.3 逐张 `Image.open().load()` 解码验证；dhash 8×8 感知哈希全库扫描（阈值 <14 判重），无真重复文件。
- 命名规范：`Logo_Meljac_official_*`（封面图按墨迹包围盒裁白、宽 ≥1600、不插值放大）、`H_` 人物/历史、`F_` 工厂工艺、`S_` 空间/展厅/项目、`Award_` 奖项标识、`P_<系列>_<年份>_<场景>.jpg`（产品图原生 300×400 白底切图 + 1400–3768px 场景/战役图）。
- 检索日期：2026-10-28（UTC+8）。版权备注见各分台账：官方素材版权归 Meljac 所有；第三方素材需标注原摄影/媒体署名。

---

# 第一部分：官方素材与品牌标识（Part A）


- 检索日期：2026-10-28
- 媒体目录：`D:\Documents\ChatGPT\Projects\品牌资产库\BAL_media\ABOUT_MELJAC_media\`
- 本台账范围：品牌 Logo（硬项）、官方产品图（13 系列）、官方 press kit / 新闻稿提取的工厂·人物·历史图。
- 命名前缀：`Logo_`（标识）、`P_<型号>_<年份>_<场景>`（产品）、`F_`（工厂工艺）、`H_`（人物/历史）、`S_`（空间/项目，供与第三方代理 dhash 合并）。
- 验证方法：Python 3.14 + Pillow 12.3 逐张 `Image.open().load()` 解码；型号三级核对＝官方文件名（法文产品名，如 `interrupteur-va-et-vient-laiton-solaris-champagne.png`）＋来源页面＋页面上下文（系列页）。全部图片 >10KB。

---

## 通道总结

| 通道 | 状态 | 说明 |
|---|---|---|
| meljac.com 官网产品/系列页（WordPress） | 成功 | 图片托管于 `www.meljac.com/wp-content/uploads/YYYY/MM/<名>-WxH.ext`；去掉 `-WIDTHxHEIGHT` 尺寸后缀即得原文件；`.webp`/透明 PNG 统一转为白底 JPG（q90–98） |
| 官方 press kit PDF（Dossier-de-presse-General_EN_BD.pdf，24 页） | 成功 | PyMuPDF 提取内嵌图；含 CNC、手工去毛刺、机加工件、饰面色板、管理层肖像 |
| 30 周年新闻稿（CP_30ans.pdf，8 页） | 成功 | 电镀槽液、CAD 设计工位、车间、创始人 B&W 肖像、凡尔赛地板插座、Grand Powers 酒店 |
| A@W Cannelée / Tournaire / 翻新新闻稿 PDF | 已下载 | 产品图已由官网产品页覆盖，未重复提取 |
| 本机 Catalogue-Meljac-2025.pdf | 成功 | Plexiglass 取印刷 p.38–39 跨页（PDF 第 21 页）整页渲染 |
| 第三方媒体（Dezeen/Architonic 等） | 未取 | 由另一取图代理负责，本台账仅官方素材 |

### CDN / 来源规律

- 官网产品白底切图（commande/interrupteur/prise-courant 等）原生即 300×400 PNG，去后缀无更大原图——这是官网唯一分辨率，不插值放大。
- 场景/氛围图（pilote、collection hero、liseuse-scene、bedroom-scene）为 1400×980 / 1400×523 / 1320×750。
- 2025 年 Lalique 战役图与 Studio 大图为 2048–3768px 宽，为官网最高清素材。
- Logo 为官网主题 SVG（`/wp-content/themes/adveris/assets/logo.svg`，viewBox 825.86×184.72），按墨迹包围盒（SVG 本身贴边）加 8px 白边后经 Chrome headless 渲染为 2416×553 PNG；未插值放大。

### 去重结论

- 全库 dhash（8×8，距离阈值 <14 判重）扫描：本代理新增 68 个文件与目录内既有文件（含另一代理的 S_/P_Solaris_MarcNewson_*）之间，未发现真重复；出现的距离 10–13 配对均为不同系列/不同饰面的 300×400 白底切图（如 Classique 铬色 vs 抛光黄铜、Lalique 香槟金 vs 拉丝镍），目视确认为不同图片，全部保留。
- 移入 `_unused`：`P_Limoges_biscuit-blanche.jpg`（重编码后仅 6,799 字节 <10KB，与 emailee-blanche 近似）。

### 缺口清单

1. **Florence Bousquet 肖像**：本代理未取得官方高清版（press kit 仅文字提及她为企业所有者）；如需可再查 Wikimedia / 官网 équipe 页。
2. **André Bousquet 高清棚拍肖像**：仅 press kit 中 B&W 户外像（H_Andre_Bousquet_founders.jpg，638×437），无彩色棚拍。
3. **Plexiglass 独立产品切图**：仅 Catalogue p.38–39 整页渲染（P_Plexiglass_catalogue_p21.jpg，2363×1477），官网无独立 Plexiglass 产品页。
4. **Volumes PYRAMIDE 与 LE"Z" 高清切图**：官网产品切图原生 300×400，大图仅有 meurice 场景图。

---

## 逐图台账

### 一、品牌标识 Logo（验收硬项）

| 文件名 | 内容与型号依据 | 来源 URL | 实测宽高 | 字节 | 版权 |
|---|---|---|---|---|---|
| Logo_Meljac_official_1600_cropped.png | MELJAC 字标（#968d85 主色 + #d4be81 金 + #cdc6c2 浅灰）；墨迹包围盒＝SVG viewBox 贴边，加 8px 白边 | https://www.meljac.com/wp-content/themes/adveris/assets/logo.svg | 2416×553（裁前 2400×537，墨高占比 97.1%） | 32,888 | 官方 SVG 渲染 |
| Logo_Meljac_official.svg | 同一 Logo 矢量母版（viewBox 0 0 825.86 184.72） | 同上 | 矢量 | 2,578 | 官方矢量 |

Logo 裁剪记录：裁前 2400×537（Chrome headless 从 SVG viewBox 1:1 渲染，墨迹贴四周边界）→ 四周补 8px 白边 → 2416×553；墨高占画布 537/553=97.1%（≥90%）；无插值放大。

### 二、工厂工艺 F 组（press kit / 30 周年稿提取）

| 文件名 | 内容与型号依据 | 来源 PDF / 页 | 实测宽高 | 字节 |
|---|---|---|---|---|
| F_electroplating_tank.jpg | 工匠以线串菱形黄铜面板浸入槽液（电镀/抛光工序）；30 周年稿 | CP_30ans.pdf p.4 | 311×466 | 35,861 |
| F_CNC_engraving.jpg | CNC 铣头在黄铜板上雕刻“2019”字样，黄铜切屑 | Dossier-de-presse-General_EN_BD.pdf p.10 | 725×626 | 85,718 |
| F_hand_fettling.jpg | 戴手套手工在台虎钳上锉修黄铜面板（去毛刺） | press kit p.10 | 401×267 | 28,891 |
| F_machining_parts.jpg | 工匠在工作台检视机加工黄铜件（B&W） | press kit p.9 | 1008×672 | 92,737 |
| F_design_CAD.jpg | 设计师在 CAD 屏前用卡尺测量黄铜面板，屏上 3D 模型 | CP_30ans.pdf p.4 | 555×537 | 68,646 |
| F_finishes_panel.jpg | 饰面色卡板（黑底 MELJAC 标签色板排列） | press kit p.14 | 593×395 | 27,585 |

### 三、人物 / 历史 H 组

| 文件名 | 内容与型号依据 | 来源 PDF / 页 | 实测宽高 | 字节 |
|---|---|---|---|---|
| H_Lagarde_CEO_portrait.jpg | Jean-Michel Lagarde（CEO，2015 加入）肖像；press kit p.7 文字载明 | Dossier-de-presse-General_EN_BD.pdf p.7 | 290×402 | 27,599 |
| H_Andre_Bousquet_founders.jpg | André Bousquet（创始人）B&W 户外肖像，背景 Villeneuve-le-Roi 车间 | CP_30ans.pdf p.3 | 638×437 | 47,549 |

### 四、产品 P 组

#### Classique（1995）— 来源 https://www.meljac.com/en/collections/collection-classique/

| 文件名 | 内容依据（官方文件名/页面上下文） | 实测宽高 | 字节 |
|---|---|---|---|
| P_Classique_1995_hero.jpg | commande-eclairage-classique（主灯控，拉丝镍拨杆） | 300×400 | 14,053 |
| P_Classique_1995_chrome.jpg | commande-eclairage-classique-chrome-vif（亮铬饰面） | 300×400 | 10,856 |
| P_Classique_1995_laiton-poli.jpg | commande-eclairage-classique-laiton-poli-verni（抛光黄铜） | 300×400 | 12,564 |
| P_Classique_1995_bedroom-scene.jpg | interrupteur-bouton-poussoir-chambre-laiton-CHP（卧室场景） | 1320×750 | 94,741 |
| P_Classique_1995_inverseur-detail.jpg | interrupteur-inverseur-laiton-classique-ChV（反向开关细节） | 300×400 | 14,245 |

#### Ellipse — 来源 https://www.meljac.com/en/collections/collection-ellipse/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Ellipse_pilote-scene.jpg | pilote-ellipse-3（椭圆系列主视觉场景） | 1400×523 | 128,235 |
| P_Ellipse_levier-hero.jpg | collection_ellipse_levier-JMA（椭圆拨杆） | 300×400 | 14,190 |
| P_Ellipse_prise-courant.jpg | prise-courant-laiton-ellipse-Ebe（椭圆插座） | 300×400 | 16,039 |
| P_Ellipse_bouton-poussoir.jpg | interrupteur-bouton-poussoir-laiton-ellipse-NNM（椭圆按钮） | 300×400 | 10,818 |
| P_Ellipse_gravure-detail.jpg | gravure-macro-3（雕刻微距细节） | 600×327 | 56,000 |

#### Damier — 来源 https://www.meljac.com/en/collections/collection-damier/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Damier_bouton-poussoir.jpg | interrupteur-bouton-poussoir-laiton-damier-CFA（棋盘格按钮） | 300×400 | 10,628 |
| P_Damier_combinaison.jpg | combinaison-mecanisme-laiton-damier-BMC（组合机制） | 300×400 | 13,950 |
| P_Damier_ebene-finish.jpg | damier-finition-ebene（乌木饰面细节，3264×2600） | 3264×2600 | 941,424 |
| P_Damier_scene.jpg | ok-3（Damier 场景） | 1400×980 | 119,884 |

#### Cannelée（2018）— 来源 https://www.meljac.com/en/collections/collection-cannelee/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Cannelee_2018_collection-hero.jpg | produits_collection_cannelee_laiton-1（凹槽黄铜系列主图） | 1400×980 | 420,472 |
| P_Cannelee_2018_prise-courant.jpg | prise-courant-laiton-cannelee-BMC（凹槽插座） | 300×400 | 14,587 |
| P_Cannelee_2018_interrupteur.jpg | interrupteur-inverseur-automatique-laiton-cannelee-BMA（凹槽开关） | 300×400 | 20,281 |
| P_Cannelee_2018_liseuse-scene.jpg | liseuse-meljac-cannele-1（阅读灯场景） | 1400×980 | 145,925 |
| P_Cannelee_2018_pilote.jpg | pilote-cannelee（系列主视觉） | 1400×523 | 88,092 |

#### Solaris（2021）— 来源 https://www.meljac.com/en/collections/solaris-collection/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Solaris_2021_collection-hero.jpg | produits_collection_solaris_laiton-1（Solaris 系列主图） | 1400×980 | 319,038 |
| P_Solaris_2021_champagne.jpg | interrupteur-va-et-vient-laiton-solaris-champagne（香槟金开关） | 300×400 | 10,636 |
| P_Solaris_2021_argent-patine.jpg | bouton-poussoir-interrupteur-laiton-solaris-argent-patine（做旧银按钮） | 300×400 | 17,965 |
| P_Solaris_2021_prise-usb.jpg | prise-courant-usb-solaris（USB 插座） | 300×400 | 11,687 |
| P_Solaris_2021_gravures-detail.jpg | interrupteurs-inverseur-bouton-poussoir-gravures-collection-solaris（雕刻细节） | 1400×523 | 85,594 |

#### Tournaire（2022）— 来源 https://www.meljac.com/en/collections/tournaire/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Tournaire_2022_alchimie-nickel.jpg | interrupteur-laiton-levier-jma-tournaire-alchimie-nickel（炼金术镍） | 300×400 | 26,820 |
| P_Tournaire_2022_engrenages-cuivre.jpg | interrupteur-laiton-levier-jma-tournaire-engrenages-cuivre（齿轮铜） | 300×400 | 57,884 |
| P_Tournaire_2022_alchimie-diamants.jpg | tournaire-alchimie-diamants（钻石饰面场景） | 1440×612 | 213,151 |
| P_Tournaire_2022_interieur.jpg | interrupteur_tournaire_laiton_interieur（室内场景） | 984×693 | 58,813 |

#### Lalique（2025）— 来源 https://www.meljac.com/en/collections/collection-lalique/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Lalique_2025_hero.jpg | Lalique.jpg（2025 联名主视觉，2560×1723） | 2560×1723 | 258,317 |
| P_Lalique_2025_champagne.jpg | interrupteur-va-et-vient-laiton-lalique-champagne（香槟金） | 300×400 | 26,929 |
| P_Lalique_2025_nickel-brosse.jpg | interrupteur-va-et-vient-laiton-lalique-nickel-brosse（拉丝镍） | 300×400 | 26,166 |
| P_Lalique_2025_black.jpg | paulethenrietteLalique_BLACK_2_BD（黑色版战役图，2048×2560） | 2048×2560 | 1,052,933 |
| P_Lalique_2025_or.jpg | paulethenrietteLalique_OR_BD（金色版战役图，1920×2560） | 1920×2560 | 932,406 |

#### Studio — 来源 https://www.meljac.com/en/collections/collection-studio/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Studio_pilote.jpg | pilote-studio（Studio 主视觉） | 1400×523 | 156,944 |
| P_Studio_forest.jpg | Interrupteur-Collection-Studio_Forest-Autumn（Forest 秋，3768×2950） | 3768×2950 | 654,456 |
| P_Studio_lagon.jpg | interrupteur-Collection-Studio-Lagon（Lagon，2819×2100） | 2819×2100 | 373,489 |
| P_Studio_tissage.jpg | Interrupteur-Collection-Studio-Tissage-profil（Tissage 编织） | 2560×1984 | 232,131 |

#### Volumes（重点 PYRAMIDE 金字塔排插 / LE"Z" 桌面控制）— 来源 https://www.meljac.com/en/collections/collection-volumes/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Volumes_pyramide.jpg | multiprise-pyramide-laiton-volumes-BMC（PYRAMIDE 金字塔排插） | 300×400 | 12,497 |
| P_Volumes_multiprise-Z.jpg | multiprise-Z-laiton-volumes-Ch（LE"Z" 桌面控制外壳） | 300×400 | 15,503 |
| P_Volumes_pyramide-meurice.jpg | pyramide-meurice（Meurice 酒店 PYRAMIDE 场景，1900×1267） | 1900×1267 | 260,528 |
| P_Volumes_va-et-vient.jpg | interrupteur-va-et-vient-laiton-volume-NB（Volumes 开关） | 300×400 | 10,628 |
| P_Volumes_pilote.jpg | pilote-volumes-1（Volumes 主视觉） | 1440×713 | 43,608 |

#### Sol（地板插座）— 来源 https://www.meljac.com/en/collections/collection-sol/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Sol_banner.jpg | Category-Floor-Socket-Banner（地板系列 banner） | 1400×980 | 220,844 |
| P_Sol_double-PC.jpg | Double-PC-sol（双联地板插座） | 1400×837 | 254,412 |
| P_Sol_studio-deco.jpg | Studio-deco-PC-sol-1（地板插座装饰场景） | 1400×980 | 475,719 |
| P_Sol_prise-clapet.jpg | prise-courant-sol-clapet-laiton-NB（黄铜翻盖地板插座） | 300×400 | 13,255 |

#### Pierrot — 来源 https://www.meljac.com/en/collections/collection-pierrot/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Pierrot_pilote.jpg | pilote-pierrot（Pierrot 主视觉） | 1440×612 | 121,468 |
| P_Pierrot_vert.jpg | commande-eclairage-pierrot-vert（绿色玻璃，1171×1286） | 1171×1286 | 295,123 |
| P_Pierrot_verre-rouge.jpg | commande-eclairage-ronde-verre-rouge（红色圆形玻璃） | 300×400 | 12,265 |
| P_Pierrot_collection.jpg | Collection-Pierrot（系列场景） | 984×693 | 81,254 |

#### Limoges（利摩日瓷）— 来源 https://www.meljac.com/en/products/limoges/

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Limoges_emailee-blanche.jpg | interrupteur-bouton-poussoir-porcelaine-limoges-emaillee-blanche（白釉瓷） | 300×400 | 10,792 |
| P_Limoges_motifs-bleu.jpg | interrupteur-bouton-poussoir-porcelaine-limoges-motifs-bleu（蓝花纹） | 300×400 | 38,468 |
| P_Limoges_motifs-orange.jpg | interrupteur-bouton-poussoir-porcelaine-limoges-motifs-orange（橙花纹） | 300×400 | 25,025 |
| P_Limoges_va-et-vient-rouge.jpg | interrupteur-va-et-vient-porcelaine-limoges-motif-rouge（红纹开关） | 300×400 | 36,795 |

#### Plexiglass（官方目录 PDF，印刷 p.38–39）— 来源 Catalogue-Meljac-2025.pdf（PDF 第 21 页）

| 文件名 | 内容依据 | 实测宽高 | 字节 |
|---|---|---|---|
| P_Plexiglass_catalogue_p21.jpg | Plexiglass 透明面板跨页：左页黄灰菱格壁纸透明拨杆面板（Plexiglass 标题），右页“Platine transparente / Transparent plate”多饰面细节；整页 150dpi 渲染 | 2363×1477 | 455,606 |

### 五、空间 / 项目 S 组（官方 press 提取，供与第三方代理 dhash 合并）

| 文件名 | 内容依据 | 来源 PDF / 页 | 实测宽高 | 字节 |
|---|---|---|---|---|
| S_Versailles_floor_socket.jpg | 凡尔赛镜厅地板插座（金色地板活门开启） | CP_30ans.pdf p.5 | 478×449 | 36,013 |
| S_GrandPowers_hotel.jpg | Grand Powers 酒店建筑外景 | CP_30ans.pdf p.6 | 569×379 | 36,896 |
| S_pyramide_display.jpg | PYRAMIDE 排插金色展示台（产品/项目） | CP_30ans.pdf p.5 | 586×336 | 85,390 |

---

## _unused 记录

| 文件名 | 移入原因 |
|---|---|
| P_Limoges_biscuit-blanche.jpg | 白底素瓷产品图，q98 重编码后仅 6,799 字节（<10KB）；与 emailee-blanche 视觉近似，舍弃 |

## 版权备注

- 全部图片来自 Meljac 官网（meljac.com）及其官方 press kit / 新闻稿 PDF，版权归 Meljac（Villeneuve-le-Roi，法国）所有；仅限品牌资产库内部研究/报告配图使用，公开发表建议标注 © Meljac。
- 产品切图原生 300×400 为官网唯一分辨率，未插值放大；场景/战役图为官网 1400–3768px 原文件。


---

# 第二部分：第三方媒体 / 奖项 / 项目实景（Part B）


- 检索日期：2026-10-28（UTC+8，深圳）
- 媒体目录：`D:\Documents\ChatGPT\Projects\品牌资产库\BAL_media\ABOUT_MELJAC_media\`
- 命名域：S_* 全部、第三方来源 P_*_alt_*、H_*_alt_*
- 验证方法：Python 3 + Pillow，逐张 `Image.open().load()` 解码，记录宽高与字节；dhash 感知哈希去重（阈值 <14 判重复）
- 版权备注：全部图片仅作品牌资产库内部研究配图使用，公开发表需标注原摄影/媒体署名并获授权

---

## 库内统计

| 类别 | 数量 |
|---|---|
| Award_ 奖项标识 | 1 |
| H_ 历史/人物（第三方来源 _alt） | 2 |
| P_ 产品补充图（第三方来源 _alt） | 15 |
| S_ 空间/展厅/酒店/项目实景 | 46 |
| **本代理入库合计** | **64** |
| _unused（不合格/弃用） | 5 |
| 小于 10KB 的入库图片 | 0 |

---

## 通道总结

| 通道 | 状态 | 说明 |
|---|---|---|
| marc-newson.com | 成功 | Solaris 9 款配色白底产品图（搜索缓存 896px） |
| red-dot.org | 成功 | Solaris 2021 Red Dot 产品图 + 获奖标识 |
| jouffre.com | 成功 | Par Excellence 344 Bowery 纽约联合展厅 10 张内景（webp 转 jpg） |
| bati.zepros.fr | 成功 | 30 周年报道：Le Meurice 床头面板（MA Bulot 摄）、Bousquet/Lagarde 合影、7 张产品拼图 |
| batinfo.com | 成功 | André Bousquet 黑白肖像（讣告配图，222×305 偏低清） |
| meljac.com/lookbook | 成功 | 24 张项目实景（470×600 系列） |
| meljac.com/en/meljac-house | 成功 | 巴黎/里昂/洛杉矶展厅内景 5 张 + 2025 近期项目 4 张 |
| galeriemagazine.com | 失败 | Cloudflare 人机验证拦截，无法过验证 |
| meljac-na.com | 未深入 | 洛杉矶展厅图已从官网 house 页获取 |

---

## 缺口清单（未取到）

1. **凡尔赛宫镜厅金色翻盖地板插座特写** — 30 周年稿提及但未在公开网络找到独立高清图；Meljac 官网 Sol 系列页面有地板插座产品图但属官网代理域
2. **巴黎圣母院 2024 手绘石材配色开关特写** — 官方 press kit 提及项目，但无公开发布的独立媒体配图
3. **Horta 博物馆布鲁塞尔 / 里昂历史法院实景** — 官方目录列为参考项目，但未找到带明确 Meljac 标识的媒体实拍图
4. **Cheval Blanc 圣特罗佩/巴黎、Royal Mansour 马拉喀什、Aman 威尼斯/黑山、Danieli 威尼斯等酒店实景中可见 Meljac 开关的特写** — 酒店官方媒体库未标注 Meljac，设计媒体报道中开关面板太小无法辨识
5. **奢侈品牌门店（Cartier/Chanel/Hermès/LV/Rolex/Van Cleef）含 Meljac 开关的实景** — 未在公开渠道找到带明确产品标识的门店内景
6. **Marc Newson 官网原图（高清 >1200px）** — 当前为搜索缓存 896px 版本，原图需登录或直接从 CDN 获取
7. **André Bousquet 高清彩色肖像** — 仅 batinfo 讣告黑白低清图（222×305）；官网 `Andre_bousquet.jpg` 属官网代理域
8. **IDA / MIAW / Muuus 奖项档案图** — 未在 Red Dot 之外的奖项页面找到独立可下载高清图
9. **Grand Powers 巴黎 "MAKE MY ROOM / DO NOT DISTURB" 门卡面板特写** — 官方目录提及但无公开配图

---

## 逐图台账

### 一、奖项 Award_

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 | 版权备注 |
|---|---|---|---|---|
| Award_RedDot_winner2021_badge.jpg | Red Dot Design Award: Product Design 2021 获奖标识 | https://www.red-dot.org/project/solaris-collection-52554 | 444×260 / 16,593 | Red Dot GmbH 官方标识 |

### 二、历史/人物 H_（第三方来源）

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 | 版权备注 |
|---|---|---|---|---|
| H_AndreBousquet_portrait_bw_alt_01.jpg | André Bousquet 黑白肖像（手托下巴、眼镜），batinfo 讣告配图 | https://batinfo.com/en/actualite/deces-dandre-bousquet-president-fondateur-de-meljac_12155 | 222×305 / 17,944 | batinfo.com / Meljac 官方讣告授权 |
| H_FlorenceBousquet_JeanMichelLagarde_alt_01.jpg | Florence Bousquet（股东）与 Jean-Michel Lagarde（CEO）合影 | https://bati.zepros.fr/actu-industriels/meljac-30-ans-excellence-appareillage-electrique-haut-gamme | 480×273 / 35,451 | Zepros Bâtiment 2025-03-14 |

### 三、产品补充图 P_（第三方来源）

#### Solaris × Marc Newson（白底产品图，来自 marc-newson.com）

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| P_Solaris_MarcNewson_brass_double_toggle_alt_01.jpg | Solaris 拉丝黄铜双拨杆面板（侧视） | https://www.marc-newson.com/solaris-switch-plates/ | 896×650 / 28,152 |
| P_Solaris_MarcNewson_brass_engraved_toggle_alt_02.jpg | Solaris 黄铜拨杆面板刻有 "ENTRY / BEDSIDE" | https://www.marc-newson.com/solaris-switch-plates/ | 896×650 / 20,345 |
| P_Solaris_MarcNewson_brass_3toggle_3push_alt_03.jpg | Solaris 黄铜面板 3 拨杆 + 3 圆形按键（正视） | https://www.marc-newson.com/solaris-switch-plates/ | 597×896 / 29,500 |
| P_Solaris_MarcNewson_chrome_2push_alt_04.jpg | Solaris 铬色面板 2 圆形按键（侧视） | https://www.marc-newson.com/solaris-switch-plates/ | 593×896 / 17,565 |
| P_Solaris_MarcNewson_chrome_2toggle_2push_alt_05.jpg | Solaris 铬色面板 2 拨杆 + 2 按键（侧视） | https://www.marc-newson.com/solaris-switch-plates/ | 559×896 / 19,910 |
| P_Solaris_MarcNewson_copper_4toggle_alt_06.jpg | Solaris 红铜面板 4 拨杆（斜侧视） | https://www.marc-newson.com/solaris-switch-plates/ | 896×597 / 21,290 |
| P_Solaris_MarcNewson_gold_socket_toggle_alt_08.jpg | Solaris 抛光金面板 + 欧标插座 + 拨杆 | https://www.marc-newson.com/solaris-switch-plates/ | 896×597 / 20,024 |
| P_Solaris_RedDot2021_alt_01.jpg | Solaris 产品图（Red Dot 2021 获奖项目页） | https://www.red-dot.org/project/solaris-collection-52554 | 1545×1020 / 92,221 |

#### Zepros 30 周年报道产品拼图

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| P_Meljac_article_products_alt_01.jpg | Meljac 产品组合图 1（Zepros 30 周年稿配图） | https://bati.zepros.fr/actu-industriels/meljac-30-ans-excellence-appareillage-electrique-haut-gamme | 1300×740 / 170,688 |
| P_Meljac_article_products_alt_02.jpg | Meljac 产品组合图 2 | 同上 | 1300×740 / 70,289 |
| P_Meljac_article_products_alt_03.jpg | Meljac 产品组合图 3 | 同上 | 1300×740 / 84,383 |
| P_Meljac_article_products_alt_04.jpg | Meljac 产品组合图 4 | 同上 | 1300×740 / 102,557 |
| P_Meljac_article_products_alt_05.jpg | Meljac 产品组合图 5 | 同上 | 1300×740 / 53,688 |
| P_Meljac_article_products_alt_06.jpg | Meljac 产品组合图 6 | 同上 | 1300×740 / 157,700 |
| P_Meljac_article_products_alt_07.jpg | Meljac 产品组合图 7 | 同上 | 1300×740 / 55,794 |

### 四、空间/展厅/项目 S_

#### 纽约 Par Excellence 联合展厅（344 Bowery，Thomas Pheasant 设计）

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| S_showroom_NY_ParExcellence_livingroom_01.jpg | 客厅主空间（拱形窗、Jouffre 沙发、Ozone 穹顶灯光） | https://www.jouffre.com/en/project/welcome-to-344-bowery | 1920×960 / 245,004 |
| S_showroom_NY_ParExcellence_dining_02.jpg | 餐厅区域（Estremoz 大理石餐桌） | 同上 | 1240×400 / 85,987 |
| S_showroom_NY_ParExcellence_corridor_03.jpg | 走廊/过道空间 | 同上 | 1240×400 / 61,058 |
| S_showroom_NY_ParExcellence_detail_04.jpg | 墙面细节（Atelier de Ricou 肌理漆） | 同上 | 1240×400 / 96,365 |
| S_showroom_NY_ParExcellence_niche_05.jpg | 稻草木皮壁龛（Lison de Caunes），含 Meljac 开关 | 同上 | 620×620 / 67,851 |
| S_showroom_NY_ParExcellence_detail_06.jpg | 空间细节 | 同上 | 620×620 / 73,168 |
| S_showroom_NY_ParExcellence_interior_07.jpg | 室内全景 | 同上 | 620×620 / 85,187 |
| S_showroom_NY_ParExcellence_interior_08.jpg | 室内空间 | 同上 | 620×620 / 77,579 |
| S_showroom_NY_ParExcellence_detail_09.jpg | 细节特写 | 同上 | 620×620 / 70,473 |
| S_showroom_NY_ParExcellence_interior_10.jpg | 室内空间 | 同上 | 620×620 / 75,984 |

#### 巴黎总部展厅（3 rue de la Procession，2022 翻新）

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| S_showroom_Paris_hero.jpg | 巴黎展厅主视觉（2025 house 页 hero） | https://www.meljac.com/en/meljac-house/ | 1600×1200 / 489,658 |
| S_showroom_Paris_collections.jpg | 巴黎展厅产品展示墙 | 同上 | 1600×1200 / 290,827 |
| S_showroom_Paris_interior_2022.jpg | 巴黎展厅内景（2022 翻新后） | 同上 | 800×400 / 64,958 |

#### 洛杉矶 Meljac North America 展厅（2566 1/2 Lake View Ave）

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| S_showroom_LA_MeljacNA.jpg | Meljac North America 洛杉矶预约制展厅 | https://www.meljac.com/en/meljac-house/ | 800×400 / 75,084 |

#### 里昂展厅（5 rue Charles Dullin）

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| S_showroom_Lyon_interior.jpg | 里昂展厅内景 | https://www.meljac.com/en/meljac-house/ | 1440×1080 / 319,216 |

#### 酒店项目实景

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| S_hotel_LeMeurice_bedside_panel_MABulot.jpg | Le Meurice 巴黎酒店床头电气面板（Meljac 定制），MA Bulot 摄 | https://bati.zepros.fr/actu-industriels/meljac-30-ans-excellence-appareillage-electrique-haut-gamme | 1550×882 / 115,986 |

#### Lookbook 项目实景（住宅/酒店/公共空间内 Meljac 开关）

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| S_project_lookbook_01.jpg | 项目实景 01（Meljac lookbook） | https://www.meljac.com/lookbook/ | 470×705 / 41,926 |
| S_project_lookbook_02.jpg | 项目实景 02 | 同上 | 491×600 / 42,774 |
| S_project_lookbook_03.jpg | 项目实景 03 | 同上 | 470×609 / 43,640 |
| S_project_lookbook_04.jpg | 项目实景 04 | 同上 | 470×628 / 81,745 |
| S_project_lookbook_05.jpg | 项目实景 05 | 同上 | 494×600 / 30,776 |
| S_project_lookbook_06.jpg | 项目实景 06 | 同上 | 470×643 / 36,762 |
| S_project_lookbook_07.jpg | 项目实景 07 | 同上 | 470×601 / 27,464 |
| S_project_lookbook_08.jpg | 项目实景 08 | 同上 | 491×620 / 52,925 |
| S_project_lookbook_09.jpg | 项目实景 09 | 同上 | 470×704 / 50,705 |
| S_project_lookbook_10.jpg | 项目实景 10 | 同上 | 488×600 / 60,710 |
| S_project_lookbook_11.jpg | 项目实景 11 | 同上 | 470×604 / 63,148 |
| S_project_lookbook_12.jpg | 项目实景 12 | 同上 | 470×614 / 29,033 |
| S_project_lookbook_13.jpg | 项目实景 13 | 同上 | 475×700 / 29,033 |
| S_project_lookbook_14.jpg | 项目实景 14 | 同上 | 522×700 / 59,106 |
| S_project_lookbook_15.jpg | 项目实景 15 | 同上 | 465×600 / 55,869 |
| S_project_lookbook_16.jpg | 项目实景 16 | 同上 | 465×600 / 69,784 |
| S_project_lookbook_17.jpg | 项目实景 17 | 同上 | 465×600 / 40,055 |
| S_project_lookbook_18.jpg | 项目实景 18 | 同上 | 465×600 / 46,603 |
| S_project_lookbook_19.jpg | 项目实景 19 | 同上 | 465×600 / 49,406 |
| S_project_lookbook_21.jpg | 项目实景 21 | 同上 | 465×600 / 38,167 |
| S_project_lookbook_23.jpg | 项目实景 23 | 同上 | 465×600 / 77,890 |
| S_project_lookbook_24.jpg | 项目实景 24 | 同上 | 465×600 / 80,315 |
| S_project_lookbook_25.jpg | 项目实景 25 | 同上 | 465×600 / 48,570 |
| S_project_lookbook_26.jpg | 项目实景 26 | 同上 | 465×600 / 35,219 |
| S_project_kitchen_MaiaCha.jpg | 厨房项目（Maia Cha 设计） | https://www.meljac.com/lookbook/ | 465×600 / 39,355 |

#### 近期项目（2025 house 页）

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| S_project_recent_FSP_4602.jpg | 2025 近期项目 FSP_4602 | https://www.meljac.com/en/meljac-house/ | 800×400 / 53,454 |
| S_project_recent_SachaHeron.jpg | 2025 近期项目（Sacha Heron 摄） | 同上 | 800×400 / 39,216 |
| S_project_recent_20250313.jpg | 2025 近期项目（3 月） | 同上 | 800×400 / 76,145 |
| S_project_recent_555.jpg | 2025 近期项目 555 | 同上 | 800×400 / 62,685 |

#### 设计工作室/色板

| 文件名 | 内容依据 | 来源 URL | 宽×高 / 字节 |
|---|---|---|---|
| S_design_studio_nuancier.jpg | 设计工作室/内饰设计图与色板样品 | https://www.meljac.com/lookbook/ | 1440×754 / 183,928 |

---

## _unused 记录

| 文件名 | 移入原因 |
|---|---|
| P_Solaris_RedDot2021_alt_02.jpg | 仅 4,953 字节（<10KB），Red Dot 第二张产品图为低清缩略图 |
| P_Solaris_MarcNewson_bronze_3toggle_3push_alt_07.jpg | dhash 距离 2 与 brass_3toggle_3push_alt_03 几乎相同（同图不同配色），保留黄铜版 |
| P_Solaris_MarcNewson_steel_usb_socket_alt_09.jpg | dhash 距离 13 与 copper_4toggle_alt_06 被判重复（白底细产品照相似），保留铜版 |
| S_project_lookbook_20.jpg | 仅 8,258 字节（<10KB） |
| S_project_lookbook_22.jpg | dhash 距离 11 与 P_Meljac_article_products_alt_05 重复（同一图源），保留 Zepros 高清版 |

---

## 统计

- **本代理入库总数：64 张**（Award 1 + H_ 2 + P_ 15 + S_ 46）
- **_unused：5 张**
- 全部图片经 Pillow 逐张 `Image.open().load()` 解码验证，无重复文件（dhash 阈值 <14）
- 全部图片 >10KB
- 检索日期：2026-10-28


---

# _unused 汇总（两分台账合并）

| 文件名 | 移入原因 | 来源台账 |
|---|---|---|
| P_Limoges_biscuit-blanche.jpg | 白底素瓷产品图，q98 重编码后仅 6,799 字节（<10KB）；与 emailee-blanche 视觉近似，舍弃 | Part A |
| P_Solaris_RedDot2021_alt_02.jpg | 仅 4,953 字节（<10KB），Red Dot 第二张产品图为低清缩略图 | Part B |
| P_Solaris_MarcNewson_bronze_3toggle_3push_alt_07.jpg | dhash 距离 2 与 brass_3toggle_3push_alt_03 几乎相同（同图不同配色），保留黄铜版 | Part B |
| P_Solaris_MarcNewson_steel_usb_socket_alt_09.jpg | dhash 距离 13 与 copper_4toggle_alt_06 被判重复（白底细产品照相似），保留铜版 | Part B |
| S_project_lookbook_20.jpg | 仅 8,258 字节（<10KB） | Part B |
| S_project_lookbook_22.jpg | dhash 距离 11 与 P_Meljac_article_products_alt_05 重复（同一图源），保留 Zepros 高清版 | Part B |
