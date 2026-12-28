# 逆变器安装手册

**[打开 SE 3–6KHB-D1 / LV-ECO-II 交互式安装指南](https://maxsahong-arch.github.io/inverter-manuals/)**

[线上版本的源文件](https://github.com/maxsahong-arch/inverter-manuals/blob/gh-pages/index.html) · [发布记录](https://github.com/maxsahong-arch/inverter-manuals/actions) · [Pages 设置](https://github.com/maxsahong-arch/inverter-manuals/settings/pages)

## 更新现有手册

GitHub Pages 从 **`gh-pages` 分支根目录**发布。`main` 保存最初的手册副本和本说明。仅修改 `main` 不会更新网站。

1. 打开 [gh-pages 上传页面](https://github.com/maxsahong-arch/inverter-manuals/upload/gh-pages)，确认目标分支为 `gh-pages`。
2. 上传新版 `index.html`，保持原路径。提交说明写明机型、版本号和修改内容。只上传适合公开的文件。
3. 在 [Actions](https://github.com/maxsahong-arch/inverter-manuals/actions) 查看对应的 **pages build and deployment**。部署成功后刷新线上页面，检查语言切换、端口示意和 LCD 模拟器。当前手册使用外部 Tailwind CSS 和 Google Fonts。
4. 如需恢复旧版，在 [首页历史](https://github.com/maxsahong-arch/inverter-manuals/commits/gh-pages/index.html) 中取回原文件，作为一次新提交上传。

## 新增其他型号

在 `gh-pages` 中为每个新型号建立独立目录，例如 `models/se-8k/index.html` 对应站点根地址下的 `models/se-8k/`。同一型号的图片和样式放在该目录内，使用相对路径引用。将新链接补充到本说明。

现有根地址保留给 SE 3–6KHB-D1 / LV-ECO-II。已用于二维码或售后资料的地址应保留，避免更改账号名、仓库名或页面路径。
