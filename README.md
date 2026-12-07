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

### Engineering Playbook 发布流程

- 私有工程笔记和待审草稿存放在 Blog 仓库之外，例如独立的本地 Markdown 目录或组织允许的私有仓库。Blog 的构建、搜索和部署不读取该目录。
- 人工审阅公开稿和附件，移除客户标识、内部地址、拓扑、日志、凭据和受限资料。需要验证的案例用实验室数据复现。
- 将审阅通过的独立 Markdown 文章放进 `src/content/knowledge/public/`，填写 `title`、`description`、`kind`、`technologies` 和可选的 `vendors`，并设置 `reviewedForPublication: true`。同类技术及厂商请沿用已有拼写。共享技术标签会产生相关文章链接。
- 审阅标记控制知识库页面和搜索索引。整个 Git 仓库及 `public/` 静态目录都应只包含可公开的内容。私有稿不要放进这些路径，即使省略审阅标记。
- 运行 `npm run build`，检查 `dist/knowledge/` 和 `dist/search-index.json` 后，按 Blog 的现有发布流程操作。
