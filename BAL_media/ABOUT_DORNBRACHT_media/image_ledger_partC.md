# Dornbracht C组图片台账 — image_ledger_partC

- 检索日期：2026-10-28
- 采集范围：背景章节「非产品页」素材——03历史、09工艺/表面、10体验项目(案例/展厅)、12战略展会文化
- 与A组(经典产品/logo/历史/工厂)、B组(当代产品页)范围互斥；本批不碰 design-series 产品页
- 处理规范：全部 Pillow `Image.open().load()` 解码、>10KB、Palette 先 convert('RGB')、统一 RGB 最长边≤1600 JPEG q85
- 去重：dhash(9×8 灰度相邻比较,64位) 与目录现存全部位图两两比对，汉明距离<14 判重
- 文件命名：C_<章号>_<内容slug>.jpg

---

## 通道总结

| 通道 | 状态 | 说明 |
|---|---|---|
| 官网公司时间页 who-we-are | 成功 | Tara Classic 出水画面、ReCrafted 纹身工人工厂肖像、Salone 2022 展位访客照 |
| 官网表面工艺页 superfici-benefici | 成功 | ReCrafted 手工组装特写、香槟金/抛光金属拉丝细节 |
| 官网新闻稿 light-gold-finish 2024 | 成功 | 拉丝浅金(Brushed Light Gold) LISSE / META 浴室两张 |
| 官网米兰设计周2026 recap | 成功 | MDW2026 户外品牌派对人群照（_5 与 _1 同图，去重保留 _1） |
| 官网米兰展厅 lp/showroom-milan | 成功 | Dornbracht×JUNG 饰面墙、Dornbracht Kitchen 酒吧活动 |
| 官网 references 案例栏目 | 成功 | 阿尔卑斯雪夜木屋、Refugium Lunz 山间酒店、Ostendian 套房、Laeiszhalle 音乐厅、Sofitel Metropole 河内 |
| 时间页"1977 Logo"图 | 超时未取 | CDN 连接超时；品牌名1977年视觉记缺口 |
| meireundmeire Salone2022 / SPIRIT of Water PDF / ReCrafted 专题页 | 未单独抓 | 官方站已覆盖展位与工艺素材；记为可选项 |

## 缺口清单

1. **1977 年改用 Dornbracht 品牌名的视觉证据图**（CDN 超时未取得）。
2. **手工抛光/手工拉丝刷纹工序特写**——仅取得拉丝成品特写与组装特写，未取得工人手持抛光轮/拉丝机作业照。
3. **Series 2000(1969) 产品照**——同 A 组缺口，时间线无可用产品照。
4. **yachts/santosha、loft-zurich 等具名案例**——references 栏目仅取得通用案例(木屋/酒店/音乐厅)，未命中这两个具体 slug 页面。
5. **the SPIRIT of WATER Vol.2 杂志版面、Salone 2022 meireundmeire 第三方照**——未单独下载（官方已覆盖，记可选项）。

---

## 逐图台账

### 03 历史

| 文件名 | 内容与依据 | 来源 URL | 实测宽高 | 字节 | 版权 |
|---|---|---|---|---|---|
| C_03_tara_classic_chrome_water.jpg | Tara(1992 谱系)铬色高弧龙头出水，现代灰白浴室（时间线资产 taraClassicV1） | https://www.dornbracht.com/en-ca/company/who-we-are | 1295×1600 | 317,859 | 官方一手 |
| C_03_recrafted_worker_factory_portrait.jpg | ReCrafted 工厂肖像：纹身+翘胡工人戴白手套持铬色龙头站于 DORNBRACHT 料箱间（SmartWater 影片剧照，2020 年代转型） | https://www.dornbracht.com/en-ca/company/who-we-are | 1067×1600 | 202,026 | 官方工厂实拍 |

### 09 工艺 / 表面

| 文件名 | 内容与依据 | 来源 URL | 实测宽高 | 字节 | 版权 |
|---|---|---|---|---|---|
| C_09_craft_hand_assembly_faucet.jpg | 工人戴灰白手套在夹具上手工组装铬色龙头，工作台散落管件/扳手（ReCrafted 手工工序） | https://www.dornbracht.com/it-ch/ispirazione/finiture/superfici-benefici | 1600×1067 | 208,546 | 官方工厂实拍 |
| C_09_finish_brushed_lightgold_bathroom.jpg | 拉丝浅金(Brushed Light Gold)龙头，浅橡木+石灰华浴室、圆镜 | https://www.dornbracht.com/en-us/company/press/2024/dornbracht-presents-the-new-light-gold-finish | 1600×900 | 126,340 | 官方新闻稿 |
| C_09_finish_brushed_lightgold_meta_bathroom.jpg | 拉丝浅金 META 单柄龙头，台上盆+灰蓝墙+竖纹玻璃吊灯 | 同上 light-gold 新闻稿 | 1600×900 | 86,266 | 官方新闻稿 |
| C_09_finish_champagne_brushed_spouts.jpg | 香槟金(Champagne)双弧出水嘴拉丝表面特写 | https://www.dornbracht.com/it-ch/ispirazione/finiture/superfici-benefici | 1200×1600 | 100,801 | 官方一手 |
| C_09_finish_durabrass_brushed_detail.jpg | Durabrass 深调抛光/拉丝金属拱管材质特写 | 同上表面工艺页 | 1200×1600 | 125,419 | 官方一手 |

### 10 体验项目（案例 / 展厅）

| 文件名 | 内容与依据 | 来源 URL | 实测宽高 | 字节 | 版权 |
|---|---|---|---|---|---|
| C_10_showroom_dornbracht_jung_finish_wall.jpg | 米兰展厅 Dornbracht×JUNG 饰面墙：深色大理石+陶土柜，屏幕展示饰面菱形色板，台面摆放样品砖 | https://www.dornbracht.com/en-us/lp/showroom-milan | 1600×1280 | 219,777 | 官方展厅 |
| C_10_ref_alpine_snow_chalet.jpg | 雪夜阿尔卑斯木屋别墅暖灯外景（references 案例，原文件名 LHM-9 MAX，实为山间木屋非游艇） | https://www.dornbracht.com/en/inspiration/references | 1600×1198 | 349,065 | 官方案例 |
| C_10_ref_refugium_lunz_alpine_hotel.jpg | Refugium Lunz 奥地利山间酒店：红顶白楼+露台泳池+教堂尖顶 | 同上 references | 1600×1200 | 547,269 | 官方案例 |
| C_10_ref_ostendian_suite.jpg | The Ostendian Suite 陶土橙/红绒床头酒店套房 | 同上 references | 1600×1067 | 285,237 | 官方案例 |
| C_10_ref_laeiszhalle_concert_hall.jpg | 汉堡 Laeiszhalle 音乐厅红砖历史建筑外景（文化场所案例） | 同上 references | 1600×1067 | 429,846 | 官方案例 |
| C_10_ref_sofitel_metropole_hanoi.jpg | Sofitel Legend Metropole 河内殖民式酒店泳池全景（白楼/棕榈/绿顶） | 同上 references | 1600×1235 | 445,967 | 官方案例 |

### 12 战略展会文化

| 文件名 | 内容与依据 | 来源 URL | 实测宽高 | 字节 | 版权 |
|---|---|---|---|---|---|
| C_12_milan_design_week_2026_event.jpg | 2026 米兰设计周 Dornbracht 户外品牌派对：人群、红墙"What inspires your vision?"、金绿竖格栅 | https://www.dornbracht.com/en-cn/company/press/2026/recap-milan-design-week-2026 | 1600×1067 | 301,183 | 官方新闻稿 |
| C_12_salone_2022_booth_tara.jpg | Salone 2022 展位：访客洽谈、屏幕"of uncompromising quality"、TARA 展示台金色龙头 | https://www.dornbracht.com/en-ca/company/who-we-are | 1600×1067 | 207,361 | 官方一手 |
| C_12_showroom_kitchen_event_bar.jpg | Dornbracht Kitchen"YOUR SPACE OF LIFE"活动吧台：调酒师调 Spritz、宾客 | https://www.dornbracht.com/en-us/lp/showroom-milan | 1600×1067 | 192,197 | 官方展厅 |

---

## _unused 弃用清单

| 文件名 | 移入原因 |
|---|---|
| UNUSED_C_archlabel_but_Tara_product_shot.jpg | 文件名标"tara-architecture"，目视实为 Tara 铬色产品棚拍（粉黄渐变背景），非建筑空间，且产品图归 B 组 |
| UNUSED_C_showroomlabel_but_fashion_product_campaign.jpg | 文件名标"Atelier ZEUS showroom"，目视实为模特持金色天鹅颈龙头的时尚产品大片，非展厅空间 |
| UNUSED_C_dup_Agroup_electroplating_bath.jpg | ReCrafted_33 与 A 组 F_electroplating_bath_chrome_parts 电镀液特写同图 |
| UNUSED_C_dup_MDW26_1_crowd.jpg | MDW26_5 与 MDW26_1 同一人群派对照 |
| UNUSED_C_LifeSpa_unreadable.jpg | LifeSpa_28 三次 Pillow/读取失败，弃用 |
| UNUSED_C_spa_stone_treatment_dup_Bgroup_horizontalShower.jpg | 石质水疗治疗室与 B 组 P_HorizontalShower_2012_modell242 完全相同(dhash dist 0)，去重 |

---

## 统计

- **C组入库：16 张**（03历史 2 ｜ 09工艺表面 5 ｜ 10体验项目/展厅 6 ｜ 12展会文化 3）
- **总字节：4,145,159（约 4.0 MB）**（已统一压缩至最长边≤1600 q85）
- **_unused：6 项**
- 验证：全部 Pillow 解码成功、>10KB、RGB；dhash 全库两两比对，拦截 1 张与 B 组完全相同的石质水疗间(dist 0)、1 张与 A 组电镀同图、1 张 MDW26 自重复，均已剔除；最终入库 16 张无重复
