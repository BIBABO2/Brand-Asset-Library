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
