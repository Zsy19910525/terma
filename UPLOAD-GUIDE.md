# 实拍照片上传指南 · TERMA

本文件说明怎样把您后期拍摄好的商品照片放进当前网站。当前版本是**静态设计稿**，没有后台管理面板；上传 = 把图片文件放进指定文件夹 + 在数据文件中打开开关。不需要改任何 HTML 页面。

---

## 一、准备照片

每一款商品请准备 **9 张**：

| 编号 | 建议内容 |
|---|---|
| `01.webp` | 正面全貌，同时作为列表封面 |
| `02.webp` | 左侧 45° |
| `03.webp` | 右侧 45° |
| `04.webp` | 侧面 / 轮廓 |
| `05.webp` | 背面、扣头或收尾细节 |
| `06.webp` | 主石 / 材质微距 |
| `07.webp` | 工艺细节（錾刻、编绳、织纹、镶嵌） |
| `08.webp` | 佩戴或使用场景 |
| `09.webp` | 礼盒包装 / 整体氛围图 |

统一规格建议：

- **比例 4:5 竖图**，至少 **1000 × 1250 px**；同一商品九张保持相同比例。
- 导出为 **WebP**，sRGB，单张建议 80–88 质量、约 150–400 KB。
- 文件名必须是小写两位数字：`01.webp`、`02.webp` …… `09.webp`。
- 所有商品保持相近的灯光、背景与调色，系列感会更强。

> 如果原始照片是 JPG/PNG，可用 Photopea、Photoshop、Squoosh 或任何转换工具批量转成 WebP 并按 01–09 重命名。

---

## 二、放到哪个文件夹

路径规则：

```
assets/images/products/<商品ID>/01.webp … 09.webp
```

20 款商品的 ID、文件夹与状态见下表；也可以直接打开 [`UPLOAD-CHECKLIST.csv`](UPLOAD-CHECKLIST.csv) 用 Excel 跟踪进度。

| 类目 | 商品ID | 商品名称 | 当前状态 | 目标文件夹 |
|---|---|---|---|---|
| 纯手工项链 | `necklace-01` | 神山之眼 · 绿松石天珠项链 | 概念渲染演示 | `assets/images/products/necklace-01/` |
| 纯手工项链 | `necklace-02` | 月蚀 · 琥珀银链 | 待上传 | `assets/images/products/necklace-02/` |
| 纯手工项链 | `necklace-03` | 静湖 · 珊瑚松石短链 | 待上传 | `assets/images/products/necklace-03/` |
| 纯手工项链 | `necklace-04` | 星轨 · 老银珠长链 | 待上传 | `assets/images/products/necklace-04/` |
| 纯手工项链 | `necklace-05` | 莲眠 · 鎏金嘎乌盒吊坠 | 待上传 | `assets/images/products/necklace-05/` |
| 纯手工手链 | `bracelet-01` | 羊湖涟漪 · 三色编绳银珠手链 | 概念渲染演示 | `assets/images/products/bracelet-01/` |
| 纯手工手链 | `bracelet-02` | 护佑 · 金刚结红绳手链 | 待上传 | `assets/images/products/bracelet-02/` |
| 纯手工手链 | `bracelet-03` | 晨露 · 绿松石银珠手链 | 待上传 | `assets/images/products/bracelet-03/` |
| 纯手工手链 | `bracelet-04` | 山息 · 古银转运珠手链 | 待上传 | `assets/images/products/bracelet-04/` |
| 纯手工手链 | `bracelet-05` | 静语 · 珊瑚蜜蜡手串 | 待上传 | `assets/images/products/bracelet-05/` |
| 纯手工氆氇 | `pulu-01` | 落日牧场 · 手织氆氇披肩 | 概念渲染演示 | `assets/images/products/pulu-01/` |
| 纯手工氆氇 | `pulu-02` | 雪线 · 本色羊毛氆氇围巾 | 待上传 | `assets/images/products/pulu-02/` |
| 纯手工氆氇 | `pulu-03` | 经幡 · 彩条手织氆氇披肩 | 待上传 | `assets/images/products/pulu-03/` |
| 纯手工氆氇 | `pulu-04` | 赭石 · 植物染氆氇桌旗 | 待上传 | `assets/images/products/pulu-04/` |
| 纯手工氆氇 | `pulu-05` | 夜航 · 靛蓝几何纹氆氇毯 | 待上传 | `assets/images/products/pulu-05/` |
| 手工小工艺品 | `craft-01` | 吉祥转经 · 手工錾刻鎏金转经筒 | 概念渲染演示 | `assets/images/products/craft-01/` |
| 手工小工艺品 | `craft-02` | 酥油灯 · 手工黄铜灯盏 | 待上传 | `assets/images/products/craft-02/` |
| 手工小工艺品 | `craft-03` | 莲开 · 手工鎏金莲花香插 | 待上传 | `assets/images/products/craft-03/` |
| 手工小工艺品 | `craft-04` | 镇风 · 手工藏银风铃 | 待上传 | `assets/images/products/craft-04/` |
| 手工小工艺品 | `craft-05` | 坛城 · 手绘微型唐卡摆件 | 待上传 | `assets/images/products/craft-05/` |

### 情况 A：`necklace-01`、`bracelet-01`、`pulu-01`、`craft-01`

这四个文件夹已经有 9 张概念渲染图。直接用同名实拍文件覆盖 `01.webp … 09.webp` 即可，`gallery` 已经是 `true`。

如果此时还没有真实 3D 模型，请在 [`assets/js/content.js`](assets/js/content.js) 把这四款的 `model3d: true` 临时改成 `false`，避免 3D 标签仍显示概念模型；等真实模型接入后再改回 `true`。

### 情况 B：其余 16 款

1. 在 `assets/images/products/` 中新建对应 ID 的文件夹，例如 `necklace-02`。
2. 放入 `01.webp … 09.webp` 九张照片。
3. 打开 [`assets/js/content.js`](assets/js/content.js)，搜索商品 ID，例如 `"id": "necklace-02"`。
4. 找到同一条商品的 `gallery` 字段：

```js
{
  "id": "necklace-02",
  ...
  "gallery": false,   // ← 上传好 9 张后改成 true
  "model3d": false
}
```

改成：

```js
  "gallery": true,
```

5. 保存文件并刷新浏览器（建议 Ctrl + F5 强制刷新）。

此时：

- 全系列页 / 类目页 / 首页精选中的占位图会自动换成 `01.webp`；
- 商品卡徽标会从「实拍待上传」变成「九帧实拍 · 3D 制作中」；
- 商品详情页九帧画廊自动出现实拍图；
- 购物袋里的缩略图自动换成实拍封面。

---

## 三、什么时候会有 3D

- `model3d` 控制 3D 标签页。
- 为 `false` 时，3D 标签显示设计好的「3D 模型待接入」占位。
- 接入真实 3D 后，把模型加入 [`src/viewer/models.js`](src/viewer/models.js) 和 [`src/viewer/main.js`](src/viewer/main.js)，再将该商品 `model3d` 改为 `true`，并运行 `npm install && npm run build:viewer`。
- 当 `gallery: true` 且 `model3d: true` 时，徽标会显示「九帧影像 · 3D 鉴赏」。

---

## 四、上传后怎么检查

1. 打开 `collection.html`：对应商品应显示真实封面，不再显示占位图案。
2. 打开该商品详情页 `products/<ID>.html`：点击九张缩略图，图片应依次切换。
3. 加入购物袋：抽屉里的缩略图应为真实封面。
4. 切换语言：商品名称与描述仍来自 `content.js`，图片不受语言影响。

也可以在项目根目录使用 Node 运行检查脚本：

```bash
node tools/check-uploads.cjs
```

它会列出 20 款商品各自的 `gallery / model3d` 状态、文件夹中已有的 WebP 数量，并提示缺少哪些编号。

---

## 五、目前尚未提供网页后台上传

当前版本是纯静态设计稿，**不能在浏览器里点「上传」按钮自动写入网站**。上面「放文件夹 + 改 gallery」是最直接的交付方式。

如果正式运营需要像电商后台一样登录、选图、上传、改价格，建议下一阶段接入 CMS（如 Sanity、Strapi、Directus）或自建管理后台；本版的数据结构和图片命名已经按可迁移方式设计。
