# 佛山 PVC 电线电缆料厂家官网

本站为「佛山市三水湘发顺塑料有限公司」官方网站，位于广东佛山三水区，是 PVC 电线电缆料生产厂家。

## 技术栈

- [Astro](https://astro.build/) - 静态站点生成
- 部署：Cloudflare Pages（构建命令 `npm run build`，输出目录 `dist`）

## 本地开发

```bash
npm install
npm run dev      # 本地预览，默认 http://localhost:4321
npm run build    # 静态构建，输出到 dist/
npm run preview  # 预览构建结果
```

## 目录结构

```
src/
  layouts/      # 全局布局（含站点级 Organization 与面包屑结构化数据）
  components/   # 公共组件（Header / Footer / SectionTitle / ProductCard / ProductDetail）
  pages/        # 路由页面（英文根路径和 /zh-cn/ 中文版）
  styles/       # 全局样式（设计系统：色彩 / 字号 / 阴影 / 动效）
public/
  images/       # 现场实拍（核实后发布）与现有示意主图
  llms.txt      # AI / LLM 站点结构化说明（中文）
  en/llms.txt   # AI / LLM 站点结构化说明（英文）
  robots.txt    # 搜索引擎 + AI 爬虫指引
  sitemap.xml   # 由 src/pages/sitemap.xml.ts 生成的双语站点地图
```

## 首页和动效

- 首屏使用深蓝色背景和橙色操作按钮。三维 PVC 颗粒为动画示意，应用区和生产区沿用产品与车间实拍。
- `public/images/pvc-flow.mp4` 和 `pvc-mobile.mp4` 是 8 秒无声循环视频，`pvc-flow.webp` 是静态封面。启用减少动态效果或可检测的省流模式时，访客可以手动播放。
- `src/lib/site-motion.js` 统一处理滚动、指针跟随和图片查看。触摸屏不启用鼠标跟随。

## 产品展示图与实拍

首页色卡每 1.5 秒切换一次，循环与暂停逻辑见 `src/lib/color-rail.js`。每组的三张关联图及中英文名称在 `src/data/galleryApplications.ts` 中维护。只有颜色资料的胶粒标为 `colorOnly`，关联图仅作配色参考。请根据实际配方资料确认应用，不能从颜色推断绝缘、耐温等性能。连线下方始终展示标明来源的 AI 示意图，补充图片保存在 `public/images/products/examples/`。

首页在应用领域下方默认展开 9 种胶粒色卡，产品中心保留 12 张制品特写。两处均可切换至原始实拍。展示图保存在 `public/images/products/studio/`，每张有 480 和 1254 像素两种宽度。另有四类缺少对应实拍的产品，仅提供 AI 示意图。对应关系在 `src/data/productMedia.ts` 中维护。外观、颜色和适用性以实际样品及试料结果为准。

车间与厂区的 AI 优化图在 `public/images/factory/`，可切换至 `public/images/` 下的原始 JPG 核对设备与标牌。图片切换和查看大图使用 `MediaSwitcher.astro` 和 `src/lib/product-viewer.js`。

## 选材客服

`src/lib/support-classifier.mjs` 使用中英文标注例句和 TF-IDF 余弦相似度做最近邻意图分类。补充例句后无需外部训练服务。产品、问答和来源链接维护在 `src/lib/material-guide.mjs`，每次更改后运行 `node --test tests/material-support.test.mjs`。

已匹配的问题在浏览器本地回答，聊天内容只保留在当前页面。点击询价时仅传递产品标识，由访客自行发送询价。价格、交期、检测报告及特殊合规用途需要人工确认。

线上遇到未匹配的常规问题时，客户端会将处理过邮箱及长号码的提问发给同源 `/api/material-guide`。可选的 Cloudflare Pages 推理需要服务端变量 `XFS_AI_ENABLED=true`、`XFS_AI_MODEL`，以及 `AI` 和 `GUIDE_RATE_LIMIT` 绑定。模型只能从公开条目中选择最多两项。未配置、超时、限流或输出无效时保留本地答复。Astro 本地静态预览不调用云端推理。

## AI GEO / SEO 优化

本站采用便于访客阅读、搜索引擎抓取与引用的基础结构。可收录和可引用不保证排名或 AI 推荐：

- **结构化数据 (JSON-LD)**：与可见内容一致的企业、产品类别、文章、问答、流程和面包屑信息
- **双语摘要**：`llms.txt` 与 `en/llms.txt` 帮助定位页面，不作为排名保证
- **hreflang**：中英页面通过 `<link rel="alternate" hreflang>` 互相指向
- **canonical**：每页有独立 canonical URL
- **Open Graph + Twitter Card**：完整社交分享元数据
- **BreadcrumbList**：次级页面有面包屑导航与对应 JSON-LD
- **语义化 HTML**：使用 `<article>` / `<section>` / `<nav>` / `<details>` 等语义标签
- **可访问性 (a11y)**：`aria-label` / `aria-current` / `prefers-reduced-motion` / 焦点态

实拍、报告和匿名案例的接入流程见 [CONTENT-INTAKE.md](CONTENT-INTAKE.md)。

## 联系方式

- 电话：+86 134 5085 3338
- 微信：L13450853338
- WhatsApp：+86 17751261024
- 邮箱：aszzc@dotmail.com
- 地址：广东省佛山市三水区裕曦工业园 A 栋 1 楼
- 业务时间：周一至周六 8:00 - 18:00
