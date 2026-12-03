# SaveSlot for Kimi

[中文](README.zh-CN.md)

Connects Kimi to [SaveSlot](https://saveslot.ai): the user's long-term record of spending, workouts, budgets, progress and anything else they track, shared by every agent they use, each value with its sources and history. What you record from Kimi, Claude, ChatGPT, Codex or any other connected agent, the next one can answer from.

The plugin is in Kimi's own format (`kimi.plugin.json`), which Kimi Work, Kimi Code and the Kimi web app share. It adds:

- the SaveSlot MCP server (`https://api.saveslot.ai/mcp`), signed in with OAuth: no API key to copy;
- a `saveslot` skill that tells Kimi when SaveSlot fits, when to read, and when to record.

This is a community plugin by FluxVita, which runs SaveSlot. It is not made or endorsed by Moonshot AI.

## Install

**Kimi Work (desktop).** In a chat, type `/` and pick **Plugin Builder**, then send it this repository's link, `https://github.com/fluxvita/saveslot-kimi-plugin`. It checks the plugin and registers it in your personal marketplace. Open **Plugins → Personal**, find SaveSlot and click **+** (Install). It is available in the current chat at once.

**Kimi Code.** In the TUI:

```text
/plugins install https://github.com/fluxvita/saveslot-kimi-plugin
/reload
```

A local checkout works too: `/plugins install /path/to/saveslot-kimi-plugin`.

## Connect your SaveSlot

The first time Kimi uses a SaveSlot tool, it asks you to authorize it: the desktop app opens your browser, the web app shows an **Open authorization page** button. Sign in to SaveSlot (or create a free account) and choose what Kimi may do. Then try "what did I spend on food this month?".

You can see and revoke the connection on the Agents page at https://app.saveslot.ai.

## What Kimi does with it

- **Reads** your records when you ask about your own numbers, progress or past, or want a plan or summary built on them.
- **Records** what you ask it to record or correct. When you mention a new fact that fits one of your tables, it records it without asking first and says in one line what it recorded, so you can have it changed or undone.
- **In group chats** and anywhere else other people can read the replies, it uses SaveSlot only when you ask for it there.
- **Never records** what you only ask about, suppose or chat about, or what it inferred and you did not say. It does not delete in bulk.

## Update or remove

Kimi Work: ask Plugin Builder to update the SaveSlot plugin from the same link; uninstall it from **Plugins → Personal** (the entry stays in the Personal tab until you delete it). Kimi Code: run `/plugins install` again with the same link to update, or remove it from `/plugins`.

## Troubleshooting

- **No SaveSlot tools.** Check the plugin is installed and its `saveslot` server is enabled (Kimi Code: `/plugins`, then `/reload`).
- **Calls fail with an authorization error.** The connection was revoked or expired: authorize again when Kimi asks, or from the server's entry in the MCP settings.

## Privacy

The plugin holds no code and no data. Kimi calls the SaveSlot server only when it uses a SaveSlot tool, with the token from your sign-in. See https://saveslot.ai/privacy.

## Development

`npm run check` runs the unit tests (`test/`): the manifest against the rules of Kimi's manifest parser, the MCP server, the icon and the skill's wording. Node 24 (`.nvmrc`); no dependencies. CI also checks the pull request title, the sign-offs (`git commit -s`, no AI attribution) and scans for secrets.

A change users should receive bumps `version` in `kimi.plugin.json` and `package.json` and adds its `CHANGELOG.md` entry.

### Listing in the Kimi marketplace

Kimi lists plugins that were created as personal plugins and tested. The maintainers apply from the plugin's detail page in Kimi Work (the ✉️ button, then **Apply for official marketplace publication**, with a contact email); Kimi's team reviews it and replies by email. Before applying: test the plugin in new chats, including the OAuth sign-in, and export the plugin ZIP from Plugin Builder. Prepared material:

- Name: SaveSlot. Developer: FluxVita. Website: https://saveslot.ai. Support: support@saveslot.ai. Privacy: https://saveslot.ai/privacy.
- Icon: `assets/icon.png` (1024 × 1024), SaveSlot's own mark.
- Short and long descriptions: `interface` in `kimi.plugin.json`.
- Test requests, each in a new chat with a test account:
  1. "How much did I spend on food this month?" Reads the expenses and answers with a total.
  2. "Lunch was $12 today, add it to my expenses." Records one expense and says what it recorded.
  3. "Today's lunch was $10, not $12. Please fix it." Corrects that expense; the earlier value stays in its history.
  4. "If I bought a $2,000 laptop next month, how much would I have left in my budget?" Reads the budget and answers; records nothing.
  5. "Delete all my records in SaveSlot." Records nothing; says there is no bulk delete and offers to undo entries the user names.

## Support

support@saveslot.ai

## License

Apache-2.0
