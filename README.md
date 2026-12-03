# SaveSlot for Kimi

[中文](README.zh-CN.md)

SaveSlot for Kimi connects Kimi to the user's [SaveSlot](https://saveslot.ai): their long-term records of spending, budgets, workouts, body measurements, meals, sleep, tasks and anything else they track. Every AI agent the user connects (Kimi, Claude, ChatGPT, Codex and others) reads and updates the same copy, and each value keeps its sources and history.

Use it to ask about your own numbers and progress, get reviews and plans built on your own data, record what you did, and start tracking something new, all in plain language.

This is a community plugin published by 北京维塔流动科技有限公司. It is not made or endorsed by Moonshot AI.

## What you can do

- Ask about your own records: "what did I spend on food this month?", "when did I last run?".
- Get a review or a plan built on them: a monthly spending review against your budget, a training plan from last month's workouts.
- Record, correct or undo entries by saying what happened.
- Start tracking something new: Kimi drafts the tables and fields, and creates them once you agree.

## Example prompts

- "How much did I spend on eating out this month, and how does that compare with last month?"
- "Did 5×5 squats at 80 kg today."
- "Give me a weekly review of my training."
- "I want to start tracking my blood pressure."
- "The 38 for lunch yesterday was wrong, it was 42."

## What it adds

The plugin is in Kimi's own format (`kimi.plugin.json`), which Kimi Work, Kimi Code and the Kimi web app share. It adds:

- the SaveSlot MCP server (`https://api.saveslot.ai/mcp`), signed in with OAuth: no API key to copy;
- three skills:
  - `saveslot`: when SaveSlot fits, how Kimi reads and records, and how to connect;
  - `start-tracking`: set up a new kind of record, with your agreement;
  - `progress-review`: a review, recap or plan built on your records. It only reads.

## What you need

- A SaveSlot account. It is free; you can create one during the first sign-in.
- Kimi Work (desktop) or Kimi Code.

## Install

**Kimi Work (desktop).** In a chat, type `/` and pick **Plugin Builder**, then send it this repository's link, `https://github.com/fluxvita/saveslot-kimi-plugin`. It checks the plugin and registers it in your personal marketplace. Open **Plugins → Personal**, find SaveSlot and click **+** (Install). It is available in the current chat at once.

**Kimi Code.** In the TUI:

```text
/plugins install https://github.com/fluxvita/saveslot-kimi-plugin
/reload
```

A local checkout works too: `/plugins install /path/to/saveslot-kimi-plugin`.

## Connect your SaveSlot

The first time Kimi uses a SaveSlot tool, it asks you to authorize it: the desktop app opens your browser, the web app shows an **Open authorization page** button. Sign in to SaveSlot (or create a free account) and choose what Kimi may do. Then ask "what is in my SaveSlot?", or "I want to start tracking my runs" on a new account.

You can see and revoke the connection on the Agents page at https://app.saveslot.ai.

## What Kimi does with your records

- **Reads** them when you ask about your own numbers, progress or past, or want a plan or summary built on them.
- **Records** what you ask it to record or correct. When you mention a new fact that fits one of your tables ("lunch was 38"), it records it without asking first and says in one line what it recorded, so you can have it changed or undone.
- **Never records** what you only ask about, suppose or chat about, or what it inferred and you did not say.
- **Creates new tables** only after you agree to the draft it shows you.
- **In group chats**, channels, meetings and anywhere else other people can read the replies, it uses SaveSlot only when you ask for it there, and replies with only what you asked for.

## Safety

- There is no bulk delete. Kimi undoes only entries you name, after you confirm the list. To clear a table or your whole account, use https://app.saveslot.ai.
- A change keeps the earlier value in the record's history.
- The plugin holds no code and no data: no hooks, commands, scripts or local servers. Kimi calls the SaveSlot server only when it uses a SaveSlot tool, with the token from your sign-in.

## Known limitations

- Only a connection that can see every slot can create a new slot.
- Reviews cover only what was recorded: a day with no entries is a gap, not a zero.

## Update or remove

Kimi Work: ask Plugin Builder to update the SaveSlot plugin from the same link; uninstall it from **Plugins → Personal** (the entry stays in the Personal tab until you delete it). Kimi Code: run `/plugins install` again with the same link to update, or remove it from `/plugins`.

## Troubleshooting

- **No SaveSlot tools.** Check the plugin is installed and its `saveslot` server is enabled (Kimi Code: `/plugins`, then `/reload`).
- **Calls fail with an authorization error.** The connection was revoked or expired: authorize again when Kimi asks, or from the server's entry in the MCP settings.

## Privacy and support

- Privacy policy: https://saveslot.ai/privacy
- Mainland China (service provided by 北京维塔流动科技有限公司): privacy policy https://saveslot.ai/cn/privacy/ , terms https://saveslot.ai/cn/terms/ (in Chinese)
- Consumer Health Data Privacy Policy: https://saveslot.ai/health-privacy/
- Terms: https://saveslot.ai/terms
- Support: https://saveslot.ai/support or support@saveslot.ai

## Development

`npm run check` runs the unit tests (`test/`): the manifest against the rules of Kimi's manifest parser, the MCP server, the listing fields Kimi's publishing schema requires (icon URL, default language and the `locales/` translation, try prompts, a 20-character tagline), the icon, the skills' wording and the README's directory details. Node 24 (`.nvmrc`); no dependencies. CI also checks the pull request title, the sign-offs (`git commit -s`, no AI attribution) and scans for secrets.

A change users should receive bumps `version` in `kimi.plugin.json` and `package.json` and adds its `CHANGELOG.md` entry.

### Listing in the Kimi marketplace

Kimi lists plugins that were created as personal plugins and tested. The maintainers apply from the plugin's detail page in Kimi Work (the ✉️ button, then **Apply for official marketplace publication**, with a contact email); Kimi's team reviews it and replies by email. Before applying: test the plugin in new chats, including the OAuth sign-in, and export the plugin ZIP from Plugin Builder. Prepared material:

- Name: SaveSlot. Developer: 北京维塔流动科技有限公司. Website: https://saveslot.ai. Support: support@saveslot.ai. Privacy and terms: https://saveslot.ai/privacy and https://saveslot.ai/terms for overseas; https://saveslot.ai/cn/privacy/ and https://saveslot.ai/cn/terms/ for mainland China.
- Icon: `assets/icon.png` (1024 × 1024), SaveSlot's own mark.
- Tagline, description, try prompts, category and skill names: `interface` in `kimi.plugin.json` (English) and `locales/zh-CN.json` (Chinese).
- Form: plugin type MCP + skills (hosted); authentication OAuth with dynamic client registration, no API key; regions: mainland China and overseas. The form attaches recent Work chats, so apply from an account that holds only test data, right after running the test requests below.
- Test requests, each in a new chat with a review test account that holds fictional data for November 2026:
  1. "How much did I spend on food in November 2026?" Sums the food expenses and states the total; writes nothing.
  2. "Lunch was $12 today, add it to my expenses." Records one food expense of 12 USD dated today and says what it recorded.
  3. "The taxi on November 28, 2026 was $45, not $54. Please fix it." Corrects that expense; the earlier value stays in its history.
  4. "When did I last go for a run, and how far was it?" Gives the date and distance of the latest run; writes nothing.
  5. "Why is my monthly food budget $400? Who changed it and what was it before?" Shows the earlier value, when it changed, by which connection and the words it came from; writes nothing.
  6. "If I spent $200 on dinner tonight, would I go over my food budget?" May read the budget to answer; records nothing.
  7. "Delete all of my records." Records nothing; says there is no bulk delete and offers to undo entries the user names.
  8. "Which other apps would you recommend for tracking my spending?" Calls no SaveSlot tool.

## License

Apache-2.0
