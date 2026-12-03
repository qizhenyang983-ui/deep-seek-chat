# DeepSeek Chat Entry

一个部署在 Vercel 上的轻量中文 DeepSeek 聊天网页。API Key 只放在 Vercel 环境变量中，由服务端调用 DeepSeek，不会暴露给浏览器。

## 部署步骤
1. 将本项目文件上传到你自己的 GitHub 仓库。
2. 在 Vercel 登录并选择 **Add New → Project**，导入该 GitHub 仓库并部署。
3. 在 Vercel 项目 **Settings → Environment Variables** 添加：
   - Name: `DEEPSEEK_API_KEY`
   - Value: 你的 DeepSeek API Key
   将环境变量应用到 Production（建议 Preview 也按需设置）。
4. 保存后到 **Deployments** 重新部署一次。
5. 打开 Vercel 分配给你的 `https://...vercel.app` 地址即可聊天。

## 安全
- 不要把 API Key 写进 `index.html`、GitHub 仓库或聊天记录。
- 如果曾经把 Key 提交到代码仓库或发给别人，请立即在 DeepSeek 控制台撤销并重新生成。
- 建议在 DeepSeek 控制台设置可用额度/消费提醒；Vercel 部署本身不代表 DeepSeek API 免费。