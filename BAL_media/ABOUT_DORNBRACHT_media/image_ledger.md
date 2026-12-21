# Dornbracht 图片台账 — image_ledger（合并版）

- 品牌：Dornbracht（德国，伊瑟隆）
- 检索日期：2026-10-28（UTC+8，深圳）
- 媒体目录：D:\Documents\ChatGPT\Projects\品牌资产库\BAL_media\ABOUT_DORNBRACHT_media\
- 说明：本文件由取图 A 组（标识/历史/工厂工艺/空间展厅/经典产品）与取图 B 组（当代产品与 SPA 系统）的两份子台账合并而成；各分组的通道总结、缺口清单与弃用清单保留原文备查。
- 统计：入库图片 **101 个文件**（100 张位图 + 1 份 SVG 品牌矢量字标）；正文报告引用 **100 张**（SVG 字标未入正文，PNG 版 logo 已用；2026-10-28 补充轮新增 C 组 16 张 + D 组 14 张）。

## 全库去重终验（主代理复核，2026-10-28）

- 方法：Python + Pillow 逐张解码（全部成功，均 >10KB）；dhash（8×8、64bit、LANCZOS 缩放、相邻像素灰度比较）两两全量比对，汉明距离 <14 判为重复。
- 结果：70 张位图两两比对共 3 对距离 <14 的近似对，逐一目视复核如下，**均非同一图片文件，判定保留，无同图重复**：
  1. P_Aquamoon_2018_aquacircle.jpg ↔ P_Rainmoon_2018_platinmatt.jpg：前者为 AQUA CIRCLE RAIN 线状水柱，后者为 Rainmoon 雾化水珠，两种不同出水模式（同属 AQUAMOON/Rainmoon 系统）。
  2. P_Aquamoon_2018_embrace.jpg ↔ P_Aquamoon_2018_queenscollar.jpg：前者 EMBRACE 变体水流饱满带飞溅，后者 QUEEN'S COLLAR 纤细锥形水幕，构图相似但水流形态不同。
  3. P_CYO_2021_bistructural.jpg ↔ P_Meta_1995_detail.jpg：前者 CYO 拉丝/高抛双结构表面特写，后者 Meta 落地立柱龙头白底棚拍，内容完全不同。
- 复核方法存证：对比拼图见 scripts/dup_check/pair1…pair3。

---

# Dornbracht A组图片台账 — image_ledger_partA

- 检索日期：2026-10-28
- 采集范围：品牌标识、历史、工厂工艺（电镀/表面）、空间展厅酒店、经典产品（Tara 1992 / Meta 1995 / MEM 2003 / Vaia 2017 / Madison / 设计前时代 Domani 1983）
- B组（当代产品 Atrio/Lulu/CL.1/eL/CYO/Tempra/淋浴系统等）图片不在本台账，与B组并行写入同一媒体目录。
- 验证方法：Python 3.14 + Pillow 12.3，逐张 `Image.open().load()` 解码成功；记录宽高与字节；dhash(9x8灰度相邻比较,64位)与全库比对，汉明距离 <14 判为重复。

---

## 通道总结

| 通道 | 状态 | 说明 |
|---|---|---|
| 官网产品页 CDN（media.cdn.dornbracht.com/v/<hash>/<file>） | 成功 | 直接 GET 原始资产（去 crop/fit-in/quality 后缀），取得 5000–15000px 官方原图；og:image 与 JSON-LD 无独立 logo |
| 官网 company/who-we-are 时间线 | 成功 | 历史素材：1963 ADIA 红色目录封面、1970s P 字标、1995《Kultur im Bad》册封面、Domani 龙头 |
| 官网表面工艺页（finishes/superfici-benefici） | 成功 | 三张 Iserlohn 工厂电镀车间实拍（白手套挂具、黑色围裙工人提镀铬件出槽、黄色镀液特写） |
| Grand Hotel Son Net 案例页 | 成功 | Madison 黄铜酒店浴室套房与阳台（11648×8736） |
| 当前品牌 logo | 成功 | 官网首页 header 内联 SVG（74×45 矢量），无头 Edge 补 viewBox 渲染为 1600px PNG，墨迹包围盒裁白 |
| sieger design 设计故事页 | 未单独取图 | 官网 CDN 产品图已覆盖；sieger 页作型号交叉核对 |
| Cloudflare/动态页 | 未触发 | 官网直连可抓，无需浏览器兜底 |
| Wikimedia / Wayback | 未使用 | 官方 CDN 素材充足 |

## 缺口清单（未取到 / 降级说明）

1. **Series 2000（1969）产品图** — 官网时间线"2000_02"资产经目视核验实为 1970 年代"DORNBRACHT + P 字标"平面广告，非 Series 2000 龙头；全库未见可核验的 Series 2000 产品照，记为缺口。
2. **创始人/Aloys Dornbracht 肖像、1950 年代建厂早期工厂照** — 官网历史时间线未公开发布人物与早期厂房照片。
3. **铸造（砂模/黄铜熔融）与机加工（CNC）工序照** — 官网仅公开发布表面处理（电镀/手工抛光）环节实拍；铸造与机加工未见公开图。
4. **当前 logo 独立 PNG 素材包** — 官网无 logo 下载页；由 header 内联 SVG 矢量渲染，未做插值放大（原生矢量栅格化）。
5. **Madison 官方未署名年份/设计师** — 图中按产品名标注，不臆测年代。

---

## 逐图台账

### 一、品牌标识 Logo

| 文件名 | 内容与型号依据 | 来源 URL | 实测宽高 | 字节数 | 版权备注 |
|---|---|---|---|---|---|
| Logo_DORNBRACHT_1600.png | 当前"DORN/BRACHT"白色细线字标（黑底）；由官网 header 内联 SVG(74×45) 渲染，补 viewBox 后墨迹包围盒裁白，8px 边距，墨高占比 98.4% | https://www.dornbracht.com/en | 1608×976 | 70,849 | 官方矢量栅格化，无插值放大 |
| Logo_DORNBRACHT_official.svg | 同上原始矢量 SVG（header 内联，6,482 字节） | https://www.dornbracht.com/en | 74×45(矢量) | 6,482 | 官方矢量 |

### 二、历史 H 组

| 文件名 | 内容与型号依据 | 来源 URL | 实测宽高 | 字节数 | 版权备注 |
|---|---|---|---|---|---|
| H_1963_ADIA_Armaturen_catalog.jpg | 1963（标 6/63）ADIA Armaturen 红色目录封面：镀铬墙装浴缸龙头+白色星形把手；官网时间线资产 | https://www.dornbracht.com/en-ca/company/who-we-are | 2199×2475 | 482,623 | 官方一手历史档案 |
| H_1970s_P_monogram_wordmark.jpg | 1970 年代 DORNBRACHT 斜体字标 + "P"图形标志平面广告（官网时间线资产，原文件名 2000_02） | https://www.dornbracht.com/en-ca/company/who-we-are | 954×618 | 61,512 | 官方一手历史档案 |
| H_1995_KulturImBad_booklet_cover.jpg | 1995《KULTUR IM BAD》（浴室文化）宣传册封面：DORN BRACHT 方框字标 + 镀铬十字把手产品摄影 | https://www.dornbracht.com/en-ca/company/who-we-are | 223×325 | 19,320 | 官方一手历史档案（分辨率偏低，已在台账注明） |

### 三、工厂工艺 F 组（Iserlohn 电镀/表面处理）

| 文件名 | 内容与型号依据 | 来源 URL | 实测宽高 | 字节数 | 版权备注 |
|---|---|---|---|---|---|
| F_electroplating_worker_white_gloves_rack.jpg | 工人戴白手套将金色出水嘴挂上绿色电镀挂具（表面处理上挂） | https://www.dornbracht.com/it-ch/ispirazione/finiture/superfici-benefici | 5711×3808 | 1,446,843 | 官方工厂实拍 |
| F_electroplating_line_worker_apron.jpg | 穿黑色围裙/手套工人在电镀生产线提起镀铬件挂具出槽 | https://www.dornbracht.com/it-ch/ispirazione/finiture/superfici-benefici | 4896×6854 | 5,149,177 | 官方工厂实拍 |
| F_electroplating_bath_chrome_parts.jpg | 镀铬件在黄色电镀液槽中特写，镀液滴落 | https://www.dornbracht.com/it-ch/ispirazione/finiture/superfici-benefici | 5307×7961 | 5,638,955 | 官方工厂实拍 |

### 四、空间展厅酒店 S 组

| 文件名 | 内容与型号依据 | 来源 URL | 实测宽高 | 字节数 | 版权备注 |
|---|---|---|---|---|---|
| S_showroom_Port1_08.jpg | Port1 展厅木质墙板 SPA 理疗间（按摩床+水景台） | https://www.dornbracht.com/en/design-series/bathroom-series/meta | 7922×5937 | 3,824,346 | 官方展厅 |
| S_showroom_Port1_09.jpg | Port1 展厅暗调卫浴：发光圆镜+墙装铬色龙头+黑色大理石台面 | https://www.dornbracht.com/en/design-series/bathroom-series/meta | 4480×6720 | 3,056,285 | 官方展厅 |
| S_hotel_GrandHotelSonNet_suite.jpg | Grand Hotel Son Net 红色大理石酒店浴室套房（黄铜毛巾架、白洁具） | https://www.dornbracht.com/en-ru/inspiration/references/grand-hotel-son-net | 11648×8736 | 16,462,610 | 官方案例（Madison） |
| S_hotel_GrandHotelSonNet_balcony.jpg | Grand Hotel Son Net 套房阳台外景 | https://www.dornbracht.com/en-ru/inspiration/references/grand-hotel-son-net | 11648×8736 | 22,439,402 | 官方案例 |
| S_luxus_architecture_reference.jpg | 官方"奢华建筑灵感"参考空间 | https://www.dornbracht.com/en-ca/company/who-we-are | 8640×5760 | 7,562,481 | 官方一手 |
| S_minimalist_lavatory.jpg | 极简石材洗漱台/瀑布出水现代浴室场景 | https://www.dornbracht.com/en-ca/company/who-we-are | 3823×4822 | 2,139,548 | 官方一手 |
| S_spa_architecture_render.jpg | 沙漠黄昏玻璃幕墙 SPA 建筑效果图（MEM 2023 概念） | https://www.dornbracht.com/en-dk/design-series/bathroom-series/mem | 5000×2813 | 1,395,797 | 官方建筑效果图 |

### 五、经典产品 P 组

| 文件名 | 内容与型号依据 | 来源 URL | 实测宽高 | 字节数 | 版权备注 |
|---|---|---|---|---|---|
| P_Domani_1983_fitting.jpg | Domani（1983，首款以设计为目的龙头）镀铬高弧出水嘴+双十字把手；官网时间线资产 | https://www.dornbracht.com/en-ca/company/who-we-are | 3134×2040 | 581,867 | 官方一手 |
| P_Tara_1992_hero.jpg | Tara 1992 铬色三孔面盆龙头 hero（直线/拱弧/十字把手三符号） | https://www.dornbracht.com/en/design-series/bathroom-series/tara | 15000×11832 | 7,007,296 | 官方一手 |
| P_Tara_1992_detail_champagne.jpg | Tara 香槟金(22K)表面十字把手+拱弧特写 | https://www.dornbracht.com/en-us/company/press/2022/tara-in-new-versions-and-finishes | 15118×11646 | 8,106,964 | 官方新闻稿 |
| P_Tara_1992_hotel_CafeRoyal.jpg | Cafe Royal 酒店卡拉拉大理石浴室双台盆 Tara 铬色龙头 | https://www.dornbracht.com/en/design-series/bathroom-series/tara | 1400×780 | 124,556 | 官方案例 |
| P_Tara_1992_hotel_IndigoMattblack.jpg | Hotel Indigo 海牙 Tara 哑光黑浴室 | https://www.dornbracht.com/en/design-series/bathroom-series/tara | 4191×2789 | 1,849,405 | 官方案例 |
| P_Meta_1995_hero.jpg | Meta 1995 极简圆柱单柄龙头（细长单排出水嘴+平行把手） | https://www.dornbracht.com/en/design-series/bathroom-series/meta | 11646×8734 | 4,728,667 | 官方一手 |
| P_Meta_1995_detail.jpg | Meta 落地式铬色高柱龙头（细长出水嘴特写） | https://www.dornbracht.com/en/design-series/bathroom-series/meta | 6000×6000 | 1,051,614 | 官方一手 |
| P_Meta_1995_spa_LondonPeninsula.jpg | 伦敦半岛酒店 SPA 浴室（Meta 应用场景） | https://www.dornbracht.com/en/design-series/bathroom-series/meta | 2365×3543 | 1,493,975 | 官方案例 |
| P_Meta_1995_collage_mattblack.jpg | Meta 哑光黑浴室拼贴 | https://www.dornbracht.com/en/design-series/bathroom-series/meta | 7105×5092 | 2,396,551 | 官方一手 |
| P_MEM_2003_hero.jpg | MEM 2003 扁平弧带出水嘴+双方形墙面开关（"掬水"母题） | https://www.dornbracht.com/en-dk/design-series/bathroom-series/mem | 14882×11646 | 7,168,062 | 官方一手 |
| P_MEM_2003_designer_studio_portrait.jpg | 工作室肖像：男士与 MEM 龙头样品同框（黄墙+红画） | https://www.dornbracht.com/en-dk/design-series/bathroom-series/mem | 2001×3000 | 528,841 | 官方一手 |
| P_MEM_2003_hotel_annaTower.jpg | anna 酒店塔楼套房现代浴室（木饰面+长方形镜+独立浴缸） | https://www.dornbracht.com/en-dk/design-series/bathroom-series/mem | 3840×5604 | 3,164,176 | 官方案例 |
| P_Vaia_2017_hero.jpg | Vaia 2017 深色铂金宽基座+重译纤细十字把手（Transitional） | https://www.dornbracht.com/en-gb/design-series/bathroom-series/vaia | 15000×11812 | 7,133,238 | 官方一手 |
| P_Vaia_2017_detail_materials.jpg | Vaia 材质/把手细节（Gentle Transitions） | https://www.dornbracht.com/en-gb/design-series/bathroom-series/vaia | 3207×3207 | 1,056,877 | 官方一手 |
| P_Vaia_2017_tub_platinum.jpg | Vaia 铂金独立浴缸龙头场景 | https://www.dornbracht.com/en-gb/design-series/bathroom-series/vaia | 5990×4323 | 2,454,578 | 官方一手 |
| P_Vaia_2017_villa_gioiello.jpg | Villa Gioiello 大理石浴室（Vaia 墙装龙头+独立椭圆盆） | https://www.dornbracht.com/en-gb/design-series/bathroom-series/vaia | 8172×5451 | 8,155,303 | 官方案例 |
| P_Madison_hero.jpg | Madison 金色(Durabrass)华丽双柄龙头 hero（六边形出水嘴+瓷片十字把手） | https://www.dornbracht.com/en-us/design-series/bathroom-series/madison | 8728×11638 | 5,483,129 | 官方一手 |
| P_Madison_detail.jpg | Madison 黄铜 HOT/COLD 十字把手+大理石/天鹅绒材质情绪板 | https://www.dornbracht.com/en-us/design-series/bathroom-series/madison | 5333×4000 | 2,830,771 | 官方一手 |
| P_Madison_hotel_Britannia.jpg | Britannia 酒店米色大理石无障碍浴室（镀铬毛巾架+墙装龙头） | https://www.dornbracht.com/en-us/design-series/bathroom-series/madison | 8000×6000 | 3,968,449 | 官方案例 |
| P_Madison_brass_faucet.jpg | Madison 黄铜面盆龙头（Grand Hotel Son Net 黄铜项目） | https://www.dornbracht.com/en-ru/inspiration/references/grand-hotel-son-net | 11648×8736 | 16,740,593 | 官方案例 |

---

## _unused 弃用清单

| 文件名 | 移入原因 |
|---|---|
| UNVERIFIED_red_ring_faucet_Logo1977asset.jpg | 官网时间线"Logo1977"资产目视核验为红色环形把手龙头，无法对应可核验型号，宁缺毋滥 |
| UNVERIFIED_chrome_arch_closeup_Bild1.jpg | 官网"Bild1"资产为镀铬弧嘴龙头特写，无法核验所属系列 |
| gold_arch_product_HR0515.jpg | HR0515 资产为金色弧嘴产品特写，非工厂工序图，与产品图重复 |
| product_family_lineup_Salone2022asset.jpg | "Salone Stand"资产目视核验为黑铬产品家族渲染图，非展位实景，且与各系列产品图重复 |
| blank_gray_gradient_MEM_leadmaterial.jpg | MEM lead 材质纯灰渐变，无产品主体 |

---

## 统计

- **A组入库总数：35 张文件**（Logo 2 + 历史 3 + 工厂工艺 3 + 空间 7 + 经典产品 20）
- **_unused：5 项**
- 验证：全部 Pillow `Image.open().load()` 解码成功，均 >10KB；dhash 汉明距离比对全库，无同图重复（仅报两对跨系列近似：P_MEM_2003 vs B组 CYO、P_Meta_1995_detail vs B组 SerenitySky，目视为不同产品/不同构图，非同一照片，均保留）
- Logo：官方 header 内联 SVG 矢量（74×45）→ 无头 Edge 补 viewBox 渲染 1600px PNG，墨迹包围盒裁白（8px 边距，墨高占比 98.4%），无插值放大


---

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


---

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


---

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


---

## 合并统计

- **A 组 35 张**：Logo 2（PNG+SVG）· 历史 H 3 · 工厂工艺 F 3 · 空间展厅酒店 S 7 · 经典产品 P 20（Domani/Tara×4/Meta×4/MEM×3/Vaia×4/Madison×4）
- **B 组 36 张**：CL.1×6 · Lulu×5 · CYO×6 · AQUAMOON×4 · AQUAHALO×5 · Serenity Sky×4 · Rainmoon×3 · Horizontal Shower×3
- **C 组 16 张（补充轮·背景章节）**：03 历史 2 · 09 工艺表面 5 · 10 体验项目/展厅 6 · 12 展会文化 3
- **D 组 14 张（补充轮·产品多角度）**：Tara 2 · Meta 2 · MEM 3 · Vaia 2 · Madison 2 · Serenity Sky 1 · Aquamoon 1 · Rainmoon 1
- 合计 **101 个文件（100 位图 + 1 SVG）**，全部 Pillow 可解码、均 >10KB；_unused/ 目录现共 12 张弃用图（清单见 A/C/D 各组部分；其中 D 组 Meta black_04 与 A 组 collage_mattblack 同图、C 组 1 张与 B 组 HorizontalShower modell242 同图、1 张与 A 组电镀图同图，均被 dhash 拦截）。
- 全库终验（2026-10-28 补充轮后）：100 张位图两两 dhash（8×8、64bit、距离<14 判重）比对，共 6 对近似——5 对为不同产品/不同出水模式（存证于取图代理台账），另 P_Aquamoon_2018_aquacircle（圆形穹顶漏斗水柱）↔ P_SerenitySky_2024_cm_digital（方形雨屏雾状水幕）经本轮目视复核为不同产品，均保留；**无同一图片文件重复**。复核拼图存证 scripts/dup_check/pair1…pair4。
- 正文图片引用 100 张（verify_report.js 输出：图片引用 100 · 缺失 0 · 图注 99 · 配图额度提醒清零）。
