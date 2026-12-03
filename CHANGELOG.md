# Changelog

## 0.3.0

- Two skills for whole tasks: `start-tracking` sets up a new kind of record with the user's agreement (and is where an empty SaveSlot starts), and `progress-review` builds a review or plan on the user's records, only reading. The `saveslot` skill points to them.
- The publisher is Fluxvita Corporation, the verified business name, in the manifest, the listing and the license.
- The README says, for the plugin directory, what the plugin does, with example prompts, the account it needs, and links to the privacy policy, the terms and support, in English and Chinese.

## 0.2.0

- A fact the user mentions that fits one of their tables is recorded without asking first, and the reply says in one line what was recorded, so they can have it changed or undone. In a group chat, a channel, a meeting or anywhere else people other than the user can read the replies, the skill uses SaveSlot only when the user asks for it there, and replies with only what they asked for.
- The skill's description names what the user tracks and when to use it (questions about their own records, a plan or advice built on their data, a new fact they mention), as in the other SaveSlot plugins.

## 0.1.0

- First release: the SaveSlot MCP server (`https://api.saveslot.ai/mcp`, OAuth sign-in) and a `saveslot` skill that says when SaveSlot fits, when to read, and when to offer to record.
