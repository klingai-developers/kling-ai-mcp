# 可灵 AI × Dify 文生视频工作流

https://github.com/user-attachments/assets/38829175-a62e-4fb4-bc8f-e342ba49ac21

[下载模板和教程（ZIP）](https://github.com/klingai-developers/kling-ai-mcp/raw/refs/heads/main/dify/kling-dify-text-to-video.zip) · [只下载工作流（YML）](https://github.com/klingai-developers/kling-ai-mcp/raw/refs/heads/main/dify/kling-text-to-video-auto.yml) · [English setup](#english-setup)

用可灵中国区账号完成一次授权，之后在 Dify 里输入画面描述，点击一次「开始运行」，就能在结果中拿到 MP4。工作流自动提交生成任务、查询进度并取回视频。无需另起轮询脚本。

这份模板适用于在 [klingai.com](https://klingai.com/) 登录的用户。需要有权添加 MCP 服务、安装插件和导入工作流的 Dify 工作区。生成会消耗所连接账号的灵感值。多人共用前，请确认工作区访问权限和额度。

## 首次使用

1. **连接可灵**。进入 Dify 的「集成 → 工具 → MCP」，添加 HTTP 服务。把服务地址填为 `https://klingai.com/mcp/plugin`，服务标识符填为 `kling-cn`。在浏览器里用可灵中国区账号授权。返回 Dify 后，确认能看到 `text_to_video` 和 `query_tasks` 两个工具。
2. **导入模板**。解压 ZIP，在「工作室」选择「导入 DSL 文件」，选中 `kling-text-to-video-auto.yml`。若已单独下载 YML，可直接导入。按提示安装 [Just Wait 0.0.2](https://marketplace.dify.ai/plugin/agimaster/justwait) 和 [JSON Process 0.0.17](https://marketplace.dify.ai/plugin/langgenius/json_process)。
3. **生成第一条视频**。打开「可灵 · 一键文生视频」，点「测试运行」。把下面的示例粘贴进「视频提示词」，再点一次「开始运行」。
4. **查看结果**。完成后，从 `video` 输出中点开 MP4 卡片播放或下载。请及时保存视频。

> 一只毛茸茸的小熊猫沿着落满金黄银杏叶的树干，稳稳地向镜头走来，在镜头前停下，微微歪头。秋日逆光勾勒红棕色毛发，身后是虚化的青绿山林，几片银杏叶缓缓飘落。平视近景，镜头平稳后移，真实自然纪录片质感，一镜到底，无字幕。

## 模板如何运行

模板在自托管 Dify 1.21.0 上验证，DSL 版本为 0.7.0。默认使用可灵 2.6，输出一条 5 秒、1280 × 720、16∶9 的无声视频。生成节点位于循环外，每轮等待 10 秒再查询同一任务，最多 60 轮。生成完成后自动取回 MP4。

上面的小熊猫示例实测提交 1 次、自动查询 12 次，用时约 2 分 08 秒。实际耗时和灵感值消耗以每次任务为准。

## 常见问题

- **找不到工具**。核对服务标识符 `kling-cn`。检查「提交一次生成」和「查询同一任务」是否绑定到已授权的可灵中国区 MCP。可参考[连接排查指南](https://klingai-developers.github.io/kling-ai-mcp/troubleshooting-zh.html)。
- **超时或连接中断**。先在可灵账号中查看任务，或在 Dify 运行历史中查看「提取任务编号」的结果。重新运行会提交新任务，可能再次扣费。
- **生成成功但取回文件失败**。请管理员确认 Dify 能访问可灵服务和视频下载域名，检查 HTTP 请求节点的二进制响应上限 `HTTP_REQUEST_NODE_MAX_BINARY_SIZE`。测试环境设为 64 MiB。
- **历史记录的预览链接过期**。先刷新并重新打开这次运行。部分 Dify 版本会保留旧链接，可从可灵账号的原任务取回视频。导入工作流不会修改 Dify 服务端。

## English setup

This workflow uses the China region of Kling AI. It requires a [klingai.com](https://klingai.com/) account and a Dify workspace with permission to add MCP tools and install plugins. Generation uses the connected account’s credits.

1. Add the Streamable HTTP server `https://klingai.com/mcp/plugin` under MCP tools. Set its identifier to `kling-cn`, complete OAuth, and check that both `text_to_video` and `query_tasks` are available.
2. [Download the workflow](https://github.com/klingai-developers/kling-ai-mcp/raw/refs/heads/main/dify/kling-text-to-video-auto.yml). In Dify Studio, import the YML as a DSL file. Install Just Wait and JSON Process when prompted.
3. Open Test Run, enter a single video prompt and start the workflow once. It polls the same task every 10 seconds for up to 60 rounds and returns the MP4 in `video`. Save it promptly. If the run times out, check the existing task before starting another paid generation.
