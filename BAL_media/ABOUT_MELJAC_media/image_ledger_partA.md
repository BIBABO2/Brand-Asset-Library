# Meljac 图片台账 — image_ledger_partA（官方素材与品牌标识）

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
