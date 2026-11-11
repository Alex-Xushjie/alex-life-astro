# Alex's Life

Alex XU 的个人博客，记录网络工程、潜水，以及数字世界与深蓝之间的探索。

- 网站：https://safetystop.top
- GitHub：https://github.com/Alex-Xushjie
- 仓库：https://github.com/Alex-Xushjie/alex-life-astro

## 技术栈

- Astro 6
- Tailwind CSS v4
- Markdown / MDX
- Shiki、KaTeX、Mermaid
- RSS、SEO、PWA
- 可选的 Waline 评论与友链功能

## 本地开发

需要 Node.js 18 或更高版本。

```bash
git clone https://github.com/Alex-Xushjie/alex-life-astro.git
cd alex-life-astro
npm install
npm run dev
```

访问 <http://localhost:4321>。

## 构建

```bash
npm run build
npm run preview
```

静态构建产物位于 `dist/`。

## 站点配置

主要配置位于 `src/consts.ts`：

```typescript
export const SITE_TITLE = "Alex's Life";
export const SITE_DESCRIPTION = 'Bridging the digital world, exploring the deep blue.';
export const SITE_AUTHOR = 'Alex XU';
export const SITE_URL = 'https://safetystop.top';
export const SITE_AVATAR = '/images/avatar.png';
export const SITE_COVER = '/images/background.jpg';
```

博客文章位于 `src/content/blog/`，个人介绍位于 `src/pages/about.astro`，友链数据位于 `public/links.json`。

## 友情链接

在 `public/links.json` 的 `friends` 数组中添加分组。普通友链用 `id_name: "cf-links"`，特别推荐用 `id_name: "special-links"`。每组的 `link_list` 填写条目，每条包含 `name`（名称）、`link`（网站网址）、`avatar`（头像网址）、`intro`（简介）。修改后重新构建部署。

可在 Cloudflare 的构建环境变量中设置 `FRIEND_CIRCLE_SERVER`，值为独立部署的 friend-circle-lite 服务根地址。构建时读取该服务的 `/all.json` 来生成最新文章和活动统计；文章随重新构建更新。博客自身的 `/all.json` 由 Astro 生成，服务缺失或不可用时仍会输出 JSON，Friends 页面仍会展示本地友链。

## 部署

运行 `npm run build` 后，可将 `dist/` 部署到 Cloudflare Pages、Vercel 或其他静态网站托管平台。

## 作者

Alex XU
