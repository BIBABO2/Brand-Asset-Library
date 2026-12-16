# Meljac 图片台账 Part B — 第三方媒体/奖项/空间/项目图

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
