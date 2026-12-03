// The plugin as Kimi reads it (kimi.plugin.json and skills/), checked against the rules of Kimi's
// own manifest parser: the name pattern, `./` paths inside the plugin, the MCP server schema
// (an HTTP entry: `url`, optional `auth: "oauth"`), and the fields it ignores.

import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { test } from 'node:test'

const root = new URL('../', import.meta.url)
const read = (path) => readFile(new URL(path, root), 'utf8')
const json = async (path) => JSON.parse(await read(path))

const manifest = await json('kimi.plugin.json')
const pkg = await json('package.json')
const skill = await read('skills/saveslot/SKILL.md')

const NAME = /^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*(?:@[A-Za-z0-9_-]+)?$/
const KNOWN = ['name', 'version', 'description', 'keywords', 'homepage', 'license', 'author', 'skills', 'agents', 'commands', 'systemPrompt', 'systemPromptPath', 'sessionStart', 'skillInstructions', 'mcpServers', 'hooks', 'interface']
const HTTP_FIELDS = ['transport', 'url', 'headers', 'auth', 'bearerTokenEnvVar', 'enabled', 'deferred', 'startupTimeoutMs', 'toolTimeoutMs', 'enabledTools', 'disabledTools']

test('the manifest is named saveslot, licensed Apache-2.0, and has only fields Kimi reads', () => {
  assert.match(manifest.name, NAME)
  assert.equal(manifest.name, 'saveslot')
  assert.equal(manifest.license, 'Apache-2.0')
  assert.equal(manifest.author.name, 'FluxVita')
  for (const key of Object.keys(manifest)) assert.ok(KNOWN.includes(key), `Kimi ignores "${key}"`)
})

test('there is no second manifest for kimi.plugin.json to shadow', async () => {
  await assert.rejects(stat(new URL('.kimi-plugin/plugin.json', root)))
})

test('the skills path is a ./ path to a directory inside the plugin', async () => {
  assert.equal(manifest.skills, './skills/')
  assert.ok((await stat(new URL(manifest.skills, root))).isDirectory())
})

test('the MCP server is the hosted SaveSlot over HTTP with OAuth, no credential in the file', () => {
  assert.deepEqual(manifest.mcpServers, { saveslot: { url: 'https://api.saveslot.ai/mcp', auth: 'oauth' } })
  for (const key of Object.keys(manifest.mcpServers.saveslot)) assert.ok(HTTP_FIELDS.includes(key), key)
})

test('the listing text and icon are set', () => {
  const ui = manifest.interface
  assert.equal(ui.displayName, 'SaveSlot')
  assert.equal(ui.developerName, 'FluxVita')
  assert.ok(ui.shortDescription.length <= 80, `shortDescription is ${ui.shortDescription.length} characters`)
  assert.match(ui.mcpOverrides.saveslot.iconUrl, /^https:\/\/saveslot\.ai\//)
})

test('one version in the manifest, package.json and CHANGELOG.md', async () => {
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/)
  assert.equal(pkg.version, manifest.version)
  assert.equal(/^## (\S+)/m.exec(await read('CHANGELOG.md'))?.[1], manifest.version)
})

test('the icon is a square PNG', async () => {
  const icon = await readFile(new URL('assets/icon.png', root))
  assert.equal(icon.subarray(1, 4).toString(), 'PNG')
  assert.equal(icon.readUInt32BE(16), icon.readUInt32BE(20))
})

test('the skill is named saveslot, with a one-line description', () => {
  assert.match(skill, /^---\nname: saveslot\ndescription: .+\n---\n/)
})

test('the skill describes when to use SaveSlot; it does not press the agent or steer from other tools', () => {
  for (const phrase of ['always', 'must', 'prefer', 'before you answer', 'instead of', 'never use']) {
    assert.doesNotMatch(skill, new RegExp(`\\b${phrase}\\b`, 'i'), `the skill says "${phrase}"`)
  }
})

test('the skill records a fact the user mentions without asking first, says what it recorded, and stays out of shared conversations unless asked', () => {
  assert.match(skill, /record it without asking first, and end your reply with one short line saying what you recorded/)
  assert.doesNotMatch(skill, /offer to record/)
  assert.match(skill, /use SaveSlot only when the user asks for it there/)
  assert.match(skill, /only asking, supposing or chatting/)
  assert.match(skill, /nothing they did not say/)
})

test('the skill revokes only named records, writes nothing for a bulk delete, and hides internal IDs', () => {
  assert.match(skill, /Revoke only records the user names one by one, after they confirm the list/)
  assert.match(skill, /do not call `saveslot_write`, not even for part of it/)
  assert.match(skill, /Leave out internal identifiers/)
})

test('no .DS_Store and no file over 256 KiB', async () => {
  const walk = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      if (['.git', 'node_modules'].includes(e.name)) continue
      const path = new URL(e.name + (e.isDirectory() ? '/' : ''), dir)
      assert.notEqual(e.name, '.DS_Store', path.pathname)
      if (e.isDirectory()) await walk(path)
      else assert.ok((await stat(path)).size <= 256 * 1024, path.pathname)
    }
  }
  await walk(root)
})

test('the skill keeps the rules the cross-platform runs showed are needed', () => {
  // Each line answers a failure seen in a host run: no offer to clear records one by one, no
  // internal identifiers in replies, case-exact filters checked, totals from SQL, dates from the
  // server, and the answer in the reply rather than only in the reasoning.
  assert.match(skill, /Do not offer to revoke them one by one or in batches either/)
  assert.match(skill, /record IDs such as `r_…`, write numbers such as `#12`, `ver`, `sv`/)
  assert.match(skill, /Text values match exactly, case included/)
  assert.match(skill, /report the number it returns rather than adding rows up yourself/)
  assert.match(skill, /saveslot_today\(\)/)
  assert.match(skill, /Give the answer in your reply itself/)
  assert.match(skill, /in progress notes as well as in the answer/)
  assert.match(skill, /the write numbers in the history are not part of that answer/)
})
