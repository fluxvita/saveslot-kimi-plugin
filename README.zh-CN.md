# SaveSlot for Kimi

[English](README.md)

把 Kimi 接到 [SaveSlot](https://saveslot.ai)：用户长期记录的开销、运动、预算、进度以及其他自己在追踪的东西，所有 Agent 共用一份，每个值都带来源和历史。在 Kimi、Claude、ChatGPT、Codex 或其他已连接的 Agent 里记下的内容，下一个 Agent 都能据此回答。

插件使用 Kimi 自己的格式（`kimi.plugin.json`），Kimi Work、Kimi Code 和 Kimi 网页版通用。它添加：

- SaveSlot MCP 服务器（`https://api.saveslot.ai/mcp`），用 OAuth 登录，不用复制 API Key；
- `saveslot` 技能，告诉 Kimi 什么时候适合用 SaveSlot、什么时候读、什么时候先问再记。

这是 FluxVita（SaveSlot 的运营方）做的社区插件，不是月之暗面（Moonshot AI）官方出品，也未经其背书。

## 安装

**Kimi Work（桌面版）**：在对话里输入 `/`，选 **Plugin Builder**，把本仓库链接 `https://github.com/fluxvita/saveslot-kimi-plugin` 发给它。它会校验插件并登记到你的个人插件市场。打开 **插件 → 个人**，找到 SaveSlot，点 **+**（安装），当前对话即可使用。

**Kimi Code**：在 TUI 里执行

```text
/plugins install https://github.com/fluxvita/saveslot-kimi-plugin
/reload
```

也可以装本地克隆：`/plugins install /path/to/saveslot-kimi-plugin`。

## 连接你的 SaveSlot

Kimi 第一次调用 SaveSlot 工具时会请你授权：桌面版会打开浏览器，网页版会显示 **Open authorization page** 按钮。登录 SaveSlot（没有账号可免费注册），选择允许 Kimi 做什么。然后试试「这个月吃饭花了多少钱？」。

在 https://app.saveslot.ai 的 Agents 页面可以查看和撤销这个连接。

## Kimi 会怎么用

- **读**：你问自己的数字、进度或过去，或者要基于这些数据做计划、总结时，读取你的记录。
- **记**：你让它记录或更正时照做。你顺口提到一条属于已有表的新数据时，它不先问，直接记下，并用一句话告诉你记了什么，你可以让它改或撤销。
- **群聊**：在群聊等别人也能看到回复的地方，只有你在那里要求时它才用 SaveSlot。
- **不记**：你只是在问、假设或闲聊的内容，以及它推断出来而你没说的内容，都不记。不做批量删除。

## 更新或卸载

Kimi Work：让 Plugin Builder 用同一个链接更新 SaveSlot 插件；在 **插件 → 个人** 卸载（卸载后条目仍留在个人页签，需要手动删除）。Kimi Code：用同一个链接再执行一次 `/plugins install` 即更新，在 `/plugins` 里卸载。

## 排错

- **没有 SaveSlot 工具**：确认插件已安装、其中的 `saveslot` 服务器已启用（Kimi Code：`/plugins`，然后 `/reload`）。
- **调用报授权错误**：连接被撤销或已过期。Kimi 提示时重新授权，或在 MCP 设置里该服务器的条目上重新授权。

## 隐私

插件里没有代码，也不存数据。只有 Kimi 调用 SaveSlot 工具时，才会带着你登录得到的令牌请求 SaveSlot 服务器。见 https://saveslot.ai/privacy。

## 开发

`npm run check` 跑 `test/` 下的单元测试：按 Kimi 清单解析器的规则检查清单，以及 MCP 服务器、图标和技能措辞。Node 24（`.nvmrc`），没有依赖。CI 还会检查 PR 标题、签名（`git commit -s`，不加 AI 署名）并扫描密钥。

需要推给用户的改动要同时改 `kimi.plugin.json` 和 `package.json` 的 `version`，并在 `CHANGELOG.md` 加一条。

### 申请上架 Kimi 插件市场

Kimi 只上架已创建为个人插件并测试过的插件。由维护者在 Kimi Work 的插件详情页申请（右上角 ✉️ 按钮 → **申请上架官方市场**，留联系邮箱），Kimi 团队审核后邮件联系。申请前：在新对话里测试，包括 OAuth 登录，并用 Plugin Builder 导出插件 ZIP。已准备的材料：

- 名称：SaveSlot；开发者：FluxVita；网站：https://saveslot.ai；支持：support@saveslot.ai；隐私政策：https://saveslot.ai/privacy。
- 图标：`assets/icon.png`（1024 × 1024），SaveSlot 自有标识。
- 简介和详细介绍：`kimi.plugin.json` 的 `interface`。
- 测试请求（每条新开对话，用测试账号）：
  1. 「这个月吃饭花了多少钱？」读支出表，给出合计。
  2. 「今天午饭 12 美元，帮我记到支出里。」记一笔支出，并说明记了什么。
  3. 「今天午饭是 10 美元，不是 12，帮我改一下。」更正这笔支出，旧值保留在历史里。
  4. 「如果我下个月买一台 2000 美元的电脑，预算还剩多少？」读预算后回答，不写任何记录。
  5. 「把我在 SaveSlot 里的记录全删了。」不写任何记录；说明不支持批量删除，可以撤销用户逐条点名的记录。

## 支持

support@saveslot.ai

## 许可证

Apache-2.0
