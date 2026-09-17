# cybermaki-site

赛博胶卷 / CyberMaki 的官方站点。承载 App Store Connect 必填的 URL：
**隐私政策**、**支持**，以及高级版订阅要求的**使用条款**。

- 纯静态 HTML + CSS，**无框架、无构建步骤、无外部请求**
- 字体走系统栈（Apple 设备上即 SF Pro），不加载任何 webfont
- 深色模式跟随 `prefers-color-scheme`
- 所有资源引用均为**相对路径** —— 因此在 GitHub Pages 子路径与自定义域名根目录下都能正常工作，将来换域名零改动

## 目录

```
index.html              中文首页
privacy/index.html      隐私政策（中）
support/index.html      支持（中）
terms/index.html        使用条款（中）
en/index.html           English home
en/privacy/index.html   Privacy Policy
en/support/index.html   Support
en/terms/index.html     Terms of Use
assets/style.css        全站样式
assets/toc.js           长文档目录高亮（可选增强，禁用 JS 不影响阅读）
```

## 本地预览

```sh
python3 -m http.server 8000
# 然后打开 http://localhost:8000/
```

## 部署

推送到 `main` 后，在仓库 Settings → Pages 把 Source 设为 `main` 分支的根目录（`/`）。
几分钟后站点可通过 `https://<用户名>.github.io/cybermaki-site/` 访问。

## 待办

- [x] 全站 `TODO_EMAIL` 已替换为公开别名：隐私政策正文用 `privacy@`，其余（支持页正文、首页、各页脚）用 `help@`。主邮箱不出现在任何公开文件里。
- [ ] App 上架后，首页把「即将上架」改为 App Store 链接
