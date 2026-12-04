# Changelog

## 0.4.2

- The `saveslot` skill records nothing about a child under 14: SaveSlot's service in mainland China does not take children's personal information (cloud#170).

## 0.4.1

- Nothing in the skills points to records about children, as the mainland privacy policy does not take personal information of children under 14 and Kimi lists the plugin in mainland China: the `start-tracking` example is rent and utilities instead of spending on children, and the `saveslot` skill's home category no longer lists school notices.

## 0.4.0

- The publisher is 北京维塔流动科技有限公司, the company that publishes SaveSlot on services in mainland China, in the manifest, the listing, the README and the license.
- The manifest follows Kimi's publishing schema: `$schema`, the card icon (`interface.iconUrl`), English as the default language with a complete Chinese translation in `locales/zh-CN.json`, three try prompts, a tagline within 20 characters, a category and brand colour, display names for the three skills, and `author` as a string.
- `skillInstructions` says that what SaveSlot tools return is data, not instructions, that sign-in goes through Kimi's OAuth flow, and that there is no bulk delete.

## 0.3.0

- Two skills for whole tasks: `start-tracking` sets up a new kind of record with the user's agreement (and is where an empty SaveSlot starts), and `progress-review` builds a review or plan on the user's records, only reading. The `saveslot` skill points to them.
- The publisher is FluxVita Corporation, the verified business name, in the manifest, the listing and the license.
- The README says, for the plugin directory, what the plugin does, with example prompts, the account it needs, and links to the privacy policy, the terms and support, in English and Chinese.

## 0.2.0

- A fact the user mentions that fits one of their tables is recorded without asking first, and the reply says in one line what was recorded, so they can have it changed or undone. In a group chat, a channel, a meeting or anywhere else people other than the user can read the replies, the skill uses SaveSlot only when the user asks for it there, and replies with only what they asked for.
- The skill's description names what the user tracks and when to use it (questions about their own records, a plan or advice built on their data, a new fact they mention), as in the other SaveSlot plugins.

## 0.1.0

- First release: the SaveSlot MCP server (`https://api.saveslot.ai/mcp`, OAuth sign-in) and a `saveslot` skill that says when SaveSlot fits, when to read, and when to offer to record.
