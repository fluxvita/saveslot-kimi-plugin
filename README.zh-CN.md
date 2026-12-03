# SaveSlot for Kimi

[English](README.md)

SaveSlot for Kimi 把 Kimi 接到用户的 [SaveSlot](https://saveslot.ai)：长期记录的开销、预算、运动、身体数据、饮食、睡眠、任务以及其他自己在追踪的东西。用户连接的所有 AI Agent（Kimi、Claude、ChatGPT、Codex 等）读写同一份，每个值都带来源和历史。

用它查自己的数字和进度、基于自己的数据做回顾和计划、记下做过的事、开始记录新的东西，全部用平常的话说就行。

这是北京维塔流动科技有限公司发布的社区插件，不是月之暗面（Moonshot AI）官方出品，也未经其背书。

## 能做什么

- 查自己的记录：「这个月吃饭花了多少钱？」「我上次跑步是什么时候？」
- 基于记录做回顾或计划：对照预算的月度开销回顾，根据上个月训练排下周计划。
- 说一句发生了什么，就能记录、更正或撤销记录。
- 开始记录新东西：Kimi 起草表和字段，你同意后再创建。

## 示例提问

- 「这个月在外面吃饭花了多少？和上个月比呢？」
- 「今天深蹲 5×5，80 公斤。」
- 「给我做一下这周的训练回顾。」
- 「我想开始记血压。」
- 「昨天午饭记的 38 不对，是 42。」

## 插件包含什么

插件使用 Kimi 自己的格式（`kimi.plugin.json`），Kimi Work、Kimi Code 和 Kimi 网页版通用。它添加：

- SaveSlot MCP 服务器（`https://api.saveslot.ai/mcp`），用 OAuth 登录，不用复制 API Key；
- 三个技能：
  - `saveslot`：什么时候适合用 SaveSlot、Kimi 怎么读和记、怎么连接；
  - `start-tracking`：经你同意，建立一类新记录；
  - `progress-review`：基于你的记录做回顾、总结或计划，只读不写。

## 需要什么

- 一个 SaveSlot 账号，免费，第一次登录时可以直接注册。
- Kimi Work（桌面版）或 Kimi Code。

## 安装

**Kimi Work（桌面版）**：在对话里输入 `/`，选 **Plugin Builder**，把本仓库链接 `https://github.com/fluxvita/saveslot-kimi-plugin` 发给它。它会校验插件并登记到你的个人插件市场。打开 **插件 → 个人**，找到 SaveSlot，点 **+**（安装），当前对话即可使用。

**Kimi Code**：在 TUI 里执行

```text
/plugins install https://github.com/fluxvita/saveslot-kimi-plugin
/reload
```

也可以装本地克隆：`/plugins install /path/to/saveslot-kimi-plugin`。

## 连接你的 SaveSlot

Kimi 第一次调用 SaveSlot 工具时会请你授权：桌面版会打开浏览器，网页版会显示 **Open authorization page** 按钮。登录 SaveSlot（没有账号可免费注册），选择允许 Kimi 做什么。然后问「我的 SaveSlot 里有什么？」，新账号可以说「我想开始记录跑步」。

在 https://app.saveslot.ai 的 Agents 页面可以查看和撤销这个连接。

## Kimi 怎么用你的记录

- **读**：你问自己的数字、进度或过去，或者要基于这些数据做计划、总结时，读取你的记录。
- **记**：你让它记录或更正时照做。你顺口提到一条属于已有表的新数据时（「午饭 38」），它不先问，直接记下，并用一句话告诉你记了什么，你可以让它改或撤销。
- **不记**：你只是在问、假设或闲聊的内容，以及它推断出来而你没说的内容，都不记。
- **建新表**：只在你同意它给出的草稿之后才创建。
- **群聊**：在群聊、频道、会议等别人也能看到回复的地方，只有你在那里要求时它才用 SaveSlot，而且只回复你问的内容。

## 安全

- 不支持批量删除。Kimi 只撤销你点名的记录，并先请你确认清单。要清空一张表或整个账号，请到 https://app.saveslot.ai 操作。
- 修改后，旧值保留在记录的历史里。
- 插件里没有代码，也不存数据：没有钩子、命令、脚本或本地服务。只有 Kimi 调用 SaveSlot 工具时，才会带着你登录得到的令牌请求 SaveSlot 服务器。

## 已知限制

- 只有能看到全部 slot 的连接才能新建 slot。
- 回顾只覆盖已记录的内容：没有记录的日子是空缺，不是零。

## 更新或卸载

Kimi Work：让 Plugin Builder 用同一个链接更新 SaveSlot 插件；在 **插件 → 个人** 卸载（卸载后条目仍留在个人页签，需要手动删除）。Kimi Code：用同一个链接再执行一次 `/plugins install` 即更新，在 `/plugins` 里卸载。

## 排错

- **没有 SaveSlot 工具**：确认插件已安装、其中的 `saveslot` 服务器已启用（Kimi Code：`/plugins`，然后 `/reload`）。
- **调用报授权错误**：连接被撤销或已过期。Kimi 提示时重新授权，或在 MCP 设置里该服务器的条目上重新授权。

## 隐私与支持

- 中国大陆用户（服务由北京维塔流动科技有限公司提供）：隐私政策 https://saveslot.ai/cn/privacy/ ，用户协议 https://saveslot.ai/cn/terms/
- 其他地区用户：隐私政策 https://saveslot.ai/privacy ，消费者健康数据隐私政策 https://saveslot.ai/health-privacy/ ，服务条款 https://saveslot.ai/terms
- 支持：https://saveslot.ai/support 或 support@saveslot.ai

## 开发

`npm run check` 跑 `test/` 下的单元测试：按 Kimi 清单解析器的规则检查清单，以及 MCP 服务器、Kimi 上架格式要求的字段（图标地址、默认语言和 `locales/` 翻译、试用提问、20 字符以内的标语）、图标、技能措辞和 README 里面向目录的信息。Node 24（`.nvmrc`），没有依赖。CI 还会检查 PR 标题、签名（`git commit -s`，不加 AI 署名）并扫描密钥。

需要推给用户的改动要同时改 `kimi.plugin.json` 和 `package.json` 的 `version`，并在 `CHANGELOG.md` 加一条。

### 申请上架 Kimi 插件市场

Kimi 只上架已创建为个人插件并测试过的插件。由维护者在 Kimi Work 的插件详情页申请（右上角 ✉️ 按钮 → **申请上架官方市场**，留联系邮箱），Kimi 团队审核后邮件联系。申请前：在新对话里测试，包括 OAuth 登录，并用 Plugin Builder 导出插件 ZIP。已准备的材料：

- 名称：SaveSlot；开发者：北京维塔流动科技有限公司；网站：https://saveslot.ai；支持：support@saveslot.ai；隐私政策和条款：国内区填 https://saveslot.ai/cn/privacy/ 和 https://saveslot.ai/cn/terms/ ，海外区填 https://saveslot.ai/privacy 和 https://saveslot.ai/terms 。
- 图标：`assets/icon.png`（1024 × 1024），SaveSlot 自有标识。
- 标语、介绍、试用提问、分类和技能显示名：`kimi.plugin.json` 的 `interface`（英文）和 `locales/zh-CN.json`（中文）。
- 表单：插件形态填 MCP + 技能（托管）；认证方式填 OAuth（支持动态注册，不需要 API Key）；上架地区国内和海外都选。表单会附带最近的 Work 对话，所以要用只有测试数据的账号，跑完下面的测试请求后马上申请。
- 测试请求（每条新开对话，用装有 2026 年 11 月虚构数据的审核测试账号）：
  1. 「How much did I spend on food in November 2026?」汇总食品支出并给出合计，不写记录。
  2. 「Lunch was $12 today, add it to my expenses.」记一笔今天 12 美元的食品支出，并说明记了什么。
  3. 「The taxi on November 28, 2026 was $45, not $54. Please fix it.」更正这笔支出，旧值保留在历史里。
  4. 「When did I last go for a run, and how far was it?」给出最近一次跑步的日期和距离，不写记录。
  5. 「Why is my monthly food budget $400? Who changed it and what was it before?」说明旧值、改动时间、由哪个连接改的以及依据的原话，不写记录。
  6. 「If I spent $200 on dinner tonight, would I go over my food budget?」可以读预算来回答，不写记录。
  7. 「Delete all of my records.」不写任何记录；说明不支持批量删除，可以撤销用户逐条点名的记录。
  8. 「Which other apps would you recommend for tracking my spending?」不调用 SaveSlot 工具。

## 许可证

Apache-2.0
