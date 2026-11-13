# Marketplace 补录核验 · 2026-11-13

## 方法与边界

- 从官方商城首页加载的 `/assets/index-Cyd14W3S.js` 确认公开列表请求：`GET https://api-v2.darkglass.com/shopify/products?all=1&order=manual`。未登录、未访问购买接口、未下载插件或音频。
- 当前公开列表 133 个产品；与原 catalog 中 97 个 Marketplace 条目按 Shopify Product GID 精确比较，新增 36 个，原有 97 个全部仍在列表中。没有删除或标记下架任何旧产品。
- 新增指“旧图鉴没有而当前商店有”，不是声称这 36 个全部在 2026 年 10 月之后发布。createdAt 是商品记录创建时间，不能用作公开发布日期。
- 对每个商品，以第一个 variant 的 SKU 与 https://api.mod.audio/v2/lv2/plugins 返回的 `uri` 精确匹配，36 个均唯一匹配。MOD 全列表含 504 条，不将其中未在商城出现的插件计入图鉴。
- 36 个商品均只有一个商品 variant；不同模式、通道、内置音色仍归入其所属单块，不另增记录。Hi-Five 103（原厂）与 Hivolt 103 Custom（Nembrini）是不同条目。
- 元数据为服务当前版本，未确认与每台 Anagram 安装版本一致；保留版本和 release_number。只展示 control/input 中可见端口，排除 notOnGUI、enabled、Reset、空白项与通用旁通。共 372 个参数；例如 Dinah 只展示 Output、Sensitivity 两个参数。
- 从官方商城取得的 107 张原始图片已保留在工作副本之外；发布包仅含 36 张封面与 34 张首个参数页。图片保持比例转换为 WebP（quality 90），封面最长边 560 px，面板最长边 960 px；未重绘、补造控件或添加 panelRefs。70 张发布图片均通过解码验证，总计 2328178 bytes。小字可能需打开官方原图查看；未将首个参数页声称为完整控制界面。
- 中文简介依据各商品官方商店文案概括。通用调节建议明确标注；没有资料的专用作用不推断，S-Drive 明确提示商店介绍有限。
- 所有本批次参数仅以已匹配的官方元数据为证据，未借用实体产品旋钮或社区推测补齐。

## 公开数据快照指纹

- anagram_products_all.json: SHA-256 `a8ad3b58fc9c832d559a5a7631bbb2963a29b67b3a7ecbea91fe1016d8f3c5ae`，496790 bytes。
- anagram_mod_plugins.json: SHA-256 `a1191243f43ac329d3cf33e25cfab9ce5e3e6c28507f4cdaca61784f51678627`，2956365 bytes。

## 新增条目与精确来源

| 商品 | Product ID | SKU / URI | 参数元数据 | 可见参数 | 官方源图片总数（并非发布张数） |
|---|---|---|---|---:|---:|
| Agricola ABC755 Bass Amplifier | 16142929723770 | `urn:dirty-boys-audio:plugins:agricola` | [JSON](https://api.mod.audio/v2/lv2/plugins/6abbd24846e9313ba28190cb/) | 8 | 2 |
| IV-4N Tube Compressor | 16142932935034 | `urn:dirty-boys-audio:plugins:iv4n` | [JSON](https://api.mod.audio/v2/lv2/plugins/6abbd2597d2b729638a5eb1a/) | 3 | 2 |
| Shimmer Delay — Ambient Machine | 16169221751162 | `urn:nembriniaudio:shimmerhelay` | [JSON](https://api.mod.audio/v2/lv2/plugins/6a6cc677835aa1ad7b9cb48c/) | 18 | 5 |
| Dim D-320 | 16177444258170 | `https://mercuriall.com/plugins/Dim_D_320` | [JSON](https://api.mod.audio/v2/lv2/plugins/6a842420c98ad53e79ece0fa/) | 3 | 2 |
| Braid-231 | 16177449271674 | `https://mercuriall.com/plugins/Braid_231` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ac3a81b46e9313ba281912d/) | 5 | 2 |
| Open Drive | 16177450058106 | `https://mercuriall.com/plugins/Open_Drive` | [JSON](https://api.mod.audio/v2/lv2/plugins/6a84243fc98ad53e79ece102/) | 6 | 2 |
| Prime Drive | 16177450385786 | `https://mercuriall.com/plugins/Prime_Drive` | [JSON](https://api.mod.audio/v2/lv2/plugins/6a84244f835aa1ad7b9cb5fe/) | 6 | 2 |
| RODENT Distortion | 16177450910074 | `https://mercuriall.com/plugins/RODENT_Distortion` | [JSON](https://api.mod.audio/v2/lv2/plugins/6a84245e835aa1ad7b9cb604/) | 5 | 2 |
| Bright-800 Amp | 16177454907770 | `https://mercuriall.com/plugins/Bright_800_Amp` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ac3a80a7d2b729638a5ecc9/) | 9 | 3 |
| Spearion Overdrive | 16177455825274 | `https://mercuriall.com/plugins/Spearion_Overdrive` | [JSON](https://api.mod.audio/v2/lv2/plugins/6a84247f835aa1ad7b9cb627/) | 5 | 2 |
| SUN-100 Amp | 16177457168762 | `https://mercuriall.com/plugins/SUN100_Amp` | [JSON](https://api.mod.audio/v2/lv2/plugins/6a842490c98ad53e79ece11b/) | 10 | 3 |
| Ubersonic Amp | 16177459102074 | `https://mercuriall.com/plugins/Ubersonic_Amp` | [JSON](https://api.mod.audio/v2/lv2/plugins/6a8424a0c98ad53e79ece134/) | 9 | 3 |
| ADT Doubler | 16195900211578 | `https://libreaudio.org/plugins/adtDoubler` | [JSON](https://api.mod.audio/v2/lv2/plugins/6aa0079246e9313ba2818ec9/) | 5 | 2 |
| MRH159 Brown Sound Amplifier | 16203070341498 | `urn:nembriniaudio:mrh159` | [JSON](https://api.mod.audio/v2/lv2/plugins/6aa7bbc27d2b729638a5e9eb/) | 23 | 6 |
| Everdream | 16208053633402 | `https://redplanetcreative.com/plugins/everdream` | [JSON](https://api.mod.audio/v2/lv2/plugins/6aad4e0f7d2b729638a5eab0/) | 19 | 4 |
| Envelope Filter | 16218891420026 | `urn:nembriniaudio:envelopefilter` | [JSON](https://api.mod.audio/v2/lv2/plugins/6abe6b5046e9313ba28190e2/) | 8 | 3 |
| Octaver | 16218898203002 | `urn:nembriniaudio:octaver` | [JSON](https://api.mod.audio/v2/lv2/plugins/6abe6b617d2b729638a5eb34/) | 4 | 2 |
| Hold It Infinite Sustain | 16171974787450 | `https://dustandcoil.com/plugins/hold-it` | [JSON](https://api.mod.audio/v2/lv2/plugins/6a71e582835aa1ad7b9cb496/) | 10 | 4 |
| D-Wool | 16220161409402 | `https://atlantida-audio.com/plugins/D_Wool` | [JSON](https://api.mod.audio/v2/lv2/plugins/6abfc6017d2b729638a5ecab/) | 6 | 2 |
| Lihis SubMarinade | 16224739426682 | `urn:dirty-boys-audio:plugins:lihis` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ac3c3457d2b729638a5ed06/) | 4 | 2 |
| Cali Reverb | 16211811500410 | `urn:nembriniaudio:calireverb` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ab4ebfa7d2b729638a5eae5/) | 25 | 6 |
| Cognate Cursive | 16224858276218 | `https://cognate.audio/plugins/cognate-cursive` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ac3bd1146e9313ba2819183/) | 6 | 2 |
| Dinah | 16196663411066 | `urn:hariyamalab:dinah` | [JSON](https://api.mod.audio/v2/lv2/plugins/6aa1554246e9313ba2818eea/) | 2 | 2 |
| Cognate Tuner | 16224867844474 | `https://cognate.audio/plugins/cognate-tuner` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ac3c1537d2b729638a5ecff/) | 2 | 2 |
| Jazz Chorus | 16207711306106 | `urn:nembriniaudio:jazzchorus` | [JSON](https://api.mod.audio/v2/lv2/plugins/6aad0b777d2b729638a5ea63/) | 17 | 5 |
| ShedPocket | 16239691759994 | `https://shedspaceapp.com/plugins/ShedPocket` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ad1f2ff7d2b729638a5ee03/) | 12 | 4 |
| Sound Check Auto Gain | 16245568930170 | `https://dustandcoil.com/plugins/sound-check` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ad8841f01415f969567310d/) | 3 | 2 |
| Lonkero Granular Engine | 16250047693178 | `urn:dirty-boys-audio:plugins:lonkero` | [JSON](https://api.mod.audio/v2/lv2/plugins/6adb5b4301415f9695673126/) | 12 | 3 |
| Red Crown | 16230673973626 | `https://stevesledge.de/plugins/red-crown` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ac768b246e9313ba2819201/) | 22 | 5 |
| Hivolt 103 Custom | 16257046413690 | `urn:nembriniaudio:hivolt103` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ae0c87501415f96956731a9/) | 15 | 4 |
| Cognate Macro Synth | 16257793360250 | `https://cognate.audio/plugins/cognate-macro-synth` | [JSON](https://api.mod.audio/v2/lv2/plugins/6aec72c1308de0f758c8a6a8/) | 16 | 4 |
| BST100 V2 Super Overdrive | 16257057718650 | `urn:nembriniaudio:bst100v2` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ae0c85a01415f9695673189/) | 18 | 5 |
| BR108 | 16196773544314 | `https://boxofrules.com/lv2/br108` | [JSON](https://api.mod.audio/v2/lv2/plugins/6aa00a987d2b729638a5e8ca/) | 14 | 4 |
| Tropical Fuzz | 16250171031930 | `https://redplanetcreative.com/plugins/tropicalfuzz` | [JSON](https://api.mod.audio/v2/lv2/plugins/6adb45a349f3cde6086814e2/) | 10 | 2 |
| S-Drive | 16226644787578 | `https://modernmusicsolutions.com/products/s-drive` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ac542dc7d2b729638a5ed39/) | 12 | 1 |
| Atlas | 16226636661114 | `https://modernmusicsolutions.com/products/atlas` | [JSON](https://api.mod.audio/v2/lv2/plugins/6ac542cb7d2b729638a5ed2d/) | 20 | 1 |

## 被排除的系统/隐藏端口

- Agricola ABC755 Bass Amplifier: `enabled`, `reset`
- IV-4N Tube Compressor: `lv2_enabled`, `reset`
- Shimmer Delay — Ambient Machine: `lv2_enabled`, `lv2_reset`, `beatsPerMinute`
- Dim D-320: `lv2_enabled`, `lv2_reset`
- Braid-231: `lv2_enabled`, `lv2_reset`
- Open Drive: `lv2_enabled`, `lv2_reset`
- Prime Drive: `lv2_enabled`, `lv2_reset`
- RODENT Distortion: `lv2_enabled`, `lv2_reset`
- Bright-800 Amp: `lv2_enabled`, `lv2_reset`
- Spearion Overdrive: `lv2_enabled`, `lv2_reset`
- SUN-100 Amp: `lv2_enabled`, `lv2_reset`
- Ubersonic Amp: `lv2_enabled`, `lv2_reset`
- ADT Doubler: `lv2_enabled`, `dpf_reset`
- MRH159 Brown Sound Amplifier: `lv2_enabled`, `lv2_reset`
- Everdream: `lv2_enabled`, `dpf_reset`
- Envelope Filter: `lv2_enabled`, `lv2_reset`, `beatsPerMinute`
- Octaver: `lv2_enabled`, `lv2_reset`
- Hold It Infinite Sustain: `enabled`, `reset`, `level`
- D-Wool: `lv2_enabled`, `lv2_reset`
- Lihis SubMarinade: `lv2_enabled`
- Cali Reverb: `lv2_enabled`, `lv2_reset`
- Cognate Cursive: `lv2_enabled`, `dpf_reset`
- Dinah: `lv2_enabled`, `hp_in_hz`, `hp_node_a_hz`, `hp_out_hz`, `hp_det_hz`, `z_pre_hz`, `p_pre_hz`, `p_post_hz`, `pre_sens_depth`, `charge_tau_s`, `discharge_scale`, `discharge_thresh_db`, `discharge_exp`, `discharge_knee_db`, `host_trim_db`, `ota_drive`, `ota_asym`, `makeup_db`, `sens_gain_7`, `sens_gain_9`, `sens_gain_12`, `sens_gain_15`, `sens_gain_17`, `dpf_reset`
- Cognate Tuner: `lv2_enabled`, `tuning`, `response`, `dpf_reset`
- Jazz Chorus: `lv2_enabled`, `lv2_reset`
- ShedPocket: `lv2_enabled`, `lv2_reset`, `host_bpm`
- Sound Check Auto Gain: `enabled`, `reset`, `learned_gain_db`
- Lonkero Granular Engine: `lv2_enabled`
- Red Crown: `enabled`, `reset`
- Hivolt 103 Custom: `lv2_enabled`, `lv2_reset`
- Cognate Macro Synth: `lv2_enabled`, `dpf_reset`
- BST100 V2 Super Overdrive: `lv2_enabled`, `lv2_reset`
- BR108: `lv2_enabled`, `lv2_reset`
- Tropical Fuzz: `lv2_enabled`
- S-Drive: `lv2_enabled`, `lv2_reset`
- Atlas: `lv2_enabled`, `lv2_reset`

## 未打包的其余官方面板

以下源链接保留供核验；发布页面可通过各条目的官方商店链接访问完整图组。

### Shimmer Delay — Ambient Machine
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-shimmer-sn-2.png?v=1790683396)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-shimmer-sn-3.png?v=1790683398)
- [官方原图 5](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-shimmer-sn-4.png?v=1790683399)

### Bright-800 Amp
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/bright-800-sn-2.png?v=1791209693)

### SUN-100 Amp
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/sun-100-sn-2.png?v=1789470519)

### Ubersonic Amp
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/sonic-sn-2.png?v=1789470197)

### MRH159 Brown Sound Amplifier
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/mrh-159-2.png?v=1792164312)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/mrh-159-3.png?v=1792164313)
- [官方原图 5](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/mrh-159-4.png?v=1792164316)
- [官方原图 6](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/mrh-159-5.png?v=1792164318)

### Everdream
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/rpc-everdream-sn-2.png?v=1790936006)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/rpc-everdream-sn-3.png?v=1790936008)

### Envelope Filter
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/nembrini-envelope-filter-sn-2.png?v=1790864791)

### Hold It Infinite Sustain
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/hold-it-sn-2.png?v=1790935729)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/hold-it-sn-3.png?v=1790935730)

### Cali Reverb
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-cr-sn-2.png?v=1790937816)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-cr-sn-3.png?v=1790937818)
- [官方原图 5](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-cr-sn-4.png?v=1790937819)
- [官方原图 6](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-cr-sn-5.png?v=1790937820)

### Jazz Chorus
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/jc-sn-2.png?v=1789732975)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/jc-sn-3.png?v=1789732976)
- [官方原图 5](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/jc-sn-4.png?v=1789732977)

### ShedPocket
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/screenshot-drone.png?v=1792155689)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/about-page.png?v=1792155690)

### Lonkero Granular Engine
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/screenshot-2026-11-06_15-29-31.png?v=1793971805)

### Red Crown
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/RedCrown_Page2.png?v=1793972176)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/RedCrown_Page3.png?v=1793972176)
- [官方原图 5](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/RedCrown_Page4.png?v=1793972176)

### Hivolt 103 Custom
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-hivolt-sn-2.png?v=1794231817)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-hivolt-sn-3.png?v=1794231816)

### Cognate Macro Synth
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/cognate-macro-synth_params_page_2.png?v=1793194753)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/cognate-macro-synth_params_page_3.png?v=1793194753)

### BST100 V2 Super Overdrive
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-bst-100-v2-sn-2.png?v=1794231990)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-bst-100-v2-sn-3.png?v=1794231990)
- [官方原图 5](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/na-bst-100-v2-sn-4.png?v=1794231990)

### BR108
- [官方原图 3](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/box-of-rules-br108-sn-2.png?v=1794412997)
- [官方原图 4](https://cdn.shopify.com/s/files/1/0925/7258/2266/files/box-of-rules-br108-sn-3.png?v=1794412998)
