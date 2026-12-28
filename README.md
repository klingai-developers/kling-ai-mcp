# Kling AI MCP · 可灵 MCP 接入指南

**[Browse setup guides by client](https://klingai-developers.github.io/kling-ai-mcp/channels/)** · **[按客户端查找使用教程](https://klingai-developers.github.io/kling-ai-mcp/channels/zh.html)** · [Resource index](https://klingai-developers.github.io/kling-ai-mcp/channels/resources/) · [目录与开源项目](https://klingai-developers.github.io/kling-ai-mcp/channels/resources/zh.html)

[English setup guide](https://klingai-developers.github.io/kling-ai-mcp/) · [中文接入指南](https://klingai-developers.github.io/kling-ai-mcp/zh.html) · [连接排查](https://klingai-developers.github.io/kling-ai-mcp/troubleshooting-zh.html)

**[Check your URL and get a configuration](https://klingai-developers.github.io/kling-ai-mcp/connect.html)** · **[检查地址并获取客户端配置](https://klingai-developers.github.io/kling-ai-mcp/connect-zh.html)**

Choose your region and client to get setup commands or download JSON for Antigravity and VS Code. The URL check runs locally. Verify OAuth in your client.

选择账号区域和客户端，获取接入命令，或下载 Antigravity 和 VS Code 的 JSON 配置。工具只在本机检查公开地址。请勿粘贴密码、密钥或登录链接。授权后在客户端验证工具调用。

Kling AI MCP connects an AI assistant to Kling AI over the Model Context Protocol. Use the remote plugin server to generate images and videos, check available models and retrieve tasks. This repository contains setup guides and configuration examples. Kling AI hosts the servers.

可灵 MCP 让 AI 助手通过远程服务调用可灵的图像、视频生成和任务查询能力。请按平时登录可灵的网站选择插件服务地址。中英文界面都可选择两个区域，账号、任务和灵感值各自独立。

| Account / 登录网站 | Plugin server URL / 插件服务地址 | Official resources / 官方入口 |
| --- | --- | --- |
| Global · `kling.ai` | `https://kling.ai/mcp/plugin` | [Kling AI MCP](https://kling.ai/app/mcp) · [Guide](https://kling.ai/app/mcp/guide) · [Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.klingai-dev%2Fkling-ai/versions/latest) |
| 中国区 · `klingai.com` | `https://klingai.com/mcp/plugin` | [可灵 MCP](https://klingai.com/app/mcp) · [使用指南](https://klingai.com/app/mcp/guide) · [注册信息](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.klingai-dev%2Fkling-ai-cn/versions/latest) |

## Find the plugin in the MCP Registry · 在目录中找到可灵

Search the [MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=klingai-dev&version=latest) for `klingai-dev`. Match the full name to the account. Use the HTTPS URL in the table above when your client asks for a server address.

在 MCP Registry 中搜索 `klingai-dev`，按登录网站选择完整注册名。此处的注册名用于查找插件。本指南由 GitHub 组织 `klingai-developers` 维护。客户端要求填写服务地址时，请复制上表中带 `/mcp/plugin` 的完整地址。

- Global · `kling.ai` · `io.github.klingai-dev/kling-ai`
- 中国区 · `klingai.com` · `io.github.klingai-dev/kling-ai-cn`

## Connect and verify

1. Match your account to the sign-in website above. Add **one** remote **Streamable HTTP** server with the full plugin URL. Skip manual setup if your client plugin already added it.
2. Select **OAuth**, review the requested access, and sign in on the matching Kling website. No API key is needed in chat.
3. Start a new chat and use the read-only prompt below. Check for a successful tool call such as `who_am_i` returning a model. Creating media uses credits.

> Check my Kling AI connection and list one available video model. Do not upload files or generate anything.

## 连接并验证

1. 在客户端添加远程 **Streamable HTTP** 服务，粘贴上表中对应账号的完整地址，保留 `/mcp/plugin`。已安装并启用同区插件时可跳过手动添加。
2. 选择 **OAuth**，在对应的可灵网站确认权限并登录。无需在对话中粘贴密钥。
3. 新建对话发送下面的指令，展开工具调用记录，确认 `who_am_i` 等可灵工具实际返回可用模型。生成作品会消耗灵感值。

> 请用可灵 AI 只读检查连接，并列出一个可用的视频模型。不要上传文件，也不要生成作品。

## Client guides · 客户端配置

| Client | English | 中文 |
| --- | --- | --- |
| Slack (Slackbot MCP) | [Add to Slack](https://kling.ai/auth/slack/install) · [Walkthrough](https://klingai-developers.github.io/kling-ai-mcp/slack/walkthrough/) | [一键安装](https://kling.ai/auth/slack/install) · [图文教程](https://klingai-developers.github.io/kling-ai-mcp/slack/walkthrough/zh.html) |
| Claude Code | [HTTP command or plugin](https://klingai-developers.github.io/kling-ai-mcp/claude-code.html) | [添加服务或安装插件](https://klingai-developers.github.io/kling-ai-mcp/claude-code-zh.html) |
| Antigravity | [Install the plugin or edit mcp_config.json](https://klingai-developers.github.io/kling-ai-mcp/antigravity.html) | [安装插件或合并配置](https://klingai-developers.github.io/kling-ai-mcp/antigravity-zh.html) |
| Codex | [Add and authorize in the CLI](https://klingai-developers.github.io/kling-ai-mcp/codex.html) | [终端添加与登录](https://klingai-developers.github.io/kling-ai-mcp/codex-zh.html) |
| ChatGPT | [Custom MCP on the web](https://klingai-developers.github.io/kling-ai-mcp/chatgpt.html) | [网页端自定义 MCP](https://klingai-developers.github.io/kling-ai-mcp/chatgpt-zh.html) |
| VS Code | [Install for GitHub Copilot](https://klingai-developers.github.io/kling-ai-mcp/vscode.html) | [目录安装与手动配置](https://klingai-developers.github.io/kling-ai-mcp/vscode-zh.html) |
| Dify · 中国区 | [Text-to-video workflow](dify/README.md#english-setup) | [使用教程](dify/README.md) · [下载模板和教程（ZIP）](https://github.com/klingai-developers/kling-ai-mcp/raw/refs/heads/main/dify/kling-dify-text-to-video.zip) |

**Antigravity** · [Global](antigravity-global.json) · [中国区](antigravity-cn.json) · [Google MCP configuration](https://antigravity.google/docs/mcp/)

**VS Code JSON** · [Global](vscode-global.json) · [中国区](vscode-cn.json)

If your file already has MCP servers, merge only the `kling-ai` entry. 已有配置时请保留其他服务。

## Common questions · 常见问题

**Why does the URL return 401?** An unauthenticated browser may show 401. Start OAuth from the MCP client. If the tool still fails after sign-in, check the region, account and workspace permissions. [Troubleshooting guide](https://klingai-developers.github.io/kling-ai-mcp/troubleshooting.html)

**为什么浏览器打开地址显示 401？** 插件地址用于客户端连接，匿名访问时可能返回 401。请在客户端发起 OAuth。若授权后仍无法调用工具，查看[授权、账号与任务排查](https://klingai-developers.github.io/kling-ai-mcp/troubleshooting-zh.html)。

**What can I try next?** [Plan a product shot from one image](https://klingai-developers.github.io/kling-ai-mcp/image-to-video.html) · [把一张商品图变成短视频](https://klingai-developers.github.io/kling-ai-mcp/image-to-video-zh.html)

[豆包授权后怎么确认可灵连接成功？](https://klingai-developers.github.io/kling-ai-mcp/doubao-zh.html) · [Verify Kling AI in Doubao](https://klingai-developers.github.io/kling-ai-mcp/doubao.html)

### Configuration sources

[Claude Code Global](https://github.com/klingai-tech/claude-plugin) · [Claude Code 中国区](https://github.com/klingai-tech/claude-plugin-cn) · [Antigravity Global](https://github.com/klingai-dev/antigravity-plugin) · [Antigravity 中国区](https://github.com/klingai-dev/antigravity-plugin/tree/cn) · [ChatGPT and Codex Global](https://github.com/klingai-dev/chatgpt-plugin) · [ChatGPT 与 Codex 中国区](https://github.com/klingai-dev/chatgpt-plugin/tree/cn)

The [Kling AI icon](https://github.com/klingai-tech/claude-plugin/blob/main/assets/kling-logo.png) comes from the Kling AI Claude plugin. This static guide does not handle authentication or store credentials.
