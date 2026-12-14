# 词架 · PromptShelf

一个可以离线使用的单文件提示词管理器。在本机分类、查找和复制常用提示词。初次打开时提供写作、编程、图像、办公和学习等 6 条示例，可自行修改或删除。

**[下载项目 ZIP](https://github.com/shiwenxi/PromptShelf/archive/refs/heads/main.zip)** · [反馈问题](https://github.com/shiwenxi/PromptShelf/issues)

## 开始使用

1. 下载并解压 ZIP。把整个文件夹放在固定位置，用 Safari、Chrome 或 Edge 打开 index.html。无需安装依赖、登录或配置 API。
2. 点击“新建提示词”，填写标题与正文。在分类框里选择已有分类或直接输入新名称，留空则归入“未分类”。
3. 按 / 聚焦搜索框。空格分隔的关键词需要同时匹配，可以跨标题、正文和分类。星标用于收藏。
4. 点击“复制”，粘贴到聊天窗口后按需替换方括号里的内容。点击卡片标题可查看全文和编辑。此工具不调用 AI，也不会自动发送提示词。
5. 切换浏览器、移动或改名文件、清除浏览数据之前，点击“导出备份”。窄屏下备份按钮在卡片列表底部。

## 数据与隐私

- 数据保存在当前浏览器的 localStorage。直接打开本地文件时，各浏览器对存储的支持可能不同。请保持相同的文件路径和浏览器配置，避免使用无痕模式。出现存储警告时，请在关闭前导出。
- JSON 备份是明文文件。不要存放密码、密钥或敏感个人信息，也不要把个人备份提交到 GitHub。
- 导入会先校验文件，确认后再合并。标题、分类和正文完全相同的条目会跳过，保留本机星标和复制次数。编号相同但内容有变化的记录会作为新条目加入。
- 删除前有确认提示，删除后只能从之前导出的备份找回。新分类随条目创建，移走最后一条后会从列表消失。
- 仅支持本工具导出的版本 1 JSON。单次导入上限 30 MB，最多 10000 条，实际可保存容量由浏览器决定。

## 反馈与贡献

欢迎提交 Issue 或 Pull Request。报告问题时请附上浏览器版本、复现步骤、预期结果和实际结果。请用虚构示例替换私人提示词，不要上传真实备份。

## Development

PromptShelf is an offline, single-file prompt library with a Simplified Chinese interface. Open index.html directly in a modern browser. No dependencies, API calls or build step are required. Keep the file location stable and export a JSON backup before switching profiles or moving the app. Backups are unencrypted.

Run the search and backup tests with Node.js 22 or newer using `node --test test.mjs`. For a browser smoke test, create a prompt, filter by its category, copy it, reload, then export a backup and import it again. The duplicate should be skipped.
