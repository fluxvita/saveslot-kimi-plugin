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
const skills = Object.fromEntries(await Promise.all((await readdir(new URL('skills/', root))).map(async (name) => [name, await read(`skills/${name}/SKILL.md`)])))
const skill = skills.saveslot

// The publishing schema (https://statics.kimi.ai/catalog/schemas/kimi.plugin.schema.json) is stricter
// than the parser: a lower-case name.
// Kimi is a service in mainland China: the plugin is published by the Chinese company.
const PUBLISHER = '北京维塔流动科技有限公司'

const NAME = /^[a-z0-9][a-z0-9_-]{0,63}$/
const KNOWN = ['$schema', 'dependencies', 'name', 'version', 'description', 'keywords', 'homepage', 'license', 'author', 'skills', 'agents', 'commands', 'systemPrompt', 'systemPromptPath', 'sessionStart', 'skillInstructions', 'mcpServers', 'hooks', 'interface']
const HTTP_FIELDS = ['transport', 'url', 'headers', 'auth', 'bearerTokenEnvVar', 'enabled', 'deferred', 'startupTimeoutMs', 'toolTimeoutMs', 'enabledTools', 'disabledTools']

test('the manifest is named saveslot, licensed Apache-2.0, and has only fields Kimi reads', () => {
  assert.match(manifest.name, NAME)
  assert.equal(manifest.name, 'saveslot')
  assert.equal(manifest.license, 'Apache-2.0')
  assert.equal(manifest.author, `${PUBLISHER} <support@saveslot.ai>`)
  assert.equal(manifest.$schema, 'https://statics.kimi.ai/catalog/schemas/kimi.plugin.schema.json')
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
  assert.equal(ui.developerName, PUBLISHER)
  assert.match(ui.mcpOverrides.saveslot.iconUrl, /^https:\/\/saveslot\.ai\//)
})

// What the publishing schema marks as required or bounded: a public iconUrl, defaultLocale with a
// complete translation in ./locales/, at least one try prompt (60 characters, no trailing
// punctuation, no slash command), a 20-character tagline and a 500-character description.
const listingTexts = (texts, where) => {
  assert.ok([...texts.shortDescription].length <= 20, `${where}: shortDescription is ${[...texts.shortDescription].length} characters`)
  assert.doesNotMatch(texts.shortDescription, /[.,;:!?。，；：！？]$/, where)
  assert.ok([...texts.longDescription].length <= 500, `${where}: longDescription is too long`)
  assert.ok(texts.tryPrompts.length >= 1, where)
  for (const prompt of texts.tryPrompts) {
    assert.ok([...prompt].length <= 60, `${where}: "${prompt}" is over 60 characters`)
    assert.doesNotMatch(prompt, /[.,;:!?。，；：！？]$|^\//, `${where}: "${prompt}"`)
  }
}

test('the listing has what Kimi requires for publishing', () => {
  const ui = manifest.interface
  assert.equal(ui.iconUrl, 'https://saveslot.ai/icon-512.png')
  assert.equal(ui.defaultLocale, 'en-US')
  assert.equal(ui.locales, './locales/')
  assert.equal(ui.category, 'PRODUCTIVITY')
  for (const color of Object.values(ui.brandColor)) assert.match(color, /^#[0-9a-fA-F]{6}$/)
  listingTexts(ui, 'en-US')
})

test('locales/zh-CN.json translates every listing text, try prompt and override', async () => {
  const ui = manifest.interface
  const zh = await json('locales/zh-CN.json')
  for (const key of ['displayName', 'shortDescription', 'longDescription', 'developerName', 'tryPrompts', 'mcpOverrides', 'skillOverrides']) assert.ok(zh[key], `zh-CN lacks ${key}`)
  listingTexts(zh, 'zh-CN')
  assert.equal(zh.tryPrompts.length, ui.tryPrompts.length)
  assert.deepEqual(Object.keys(zh.mcpOverrides), Object.keys(manifest.mcpServers))
  assert.deepEqual(Object.keys(ui.mcpOverrides), Object.keys(manifest.mcpServers))
  assert.deepEqual(Object.keys(zh.skillOverrides).sort(), Object.keys(skills).sort())
  assert.deepEqual(Object.keys(ui.skillOverrides).sort(), Object.keys(skills).sort())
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

test('the skills are saveslot, start-tracking and progress-review, each named after its folder with a one-line description', () => {
  assert.deepEqual(Object.keys(skills).sort(), ['progress-review', 'saveslot', 'start-tracking'])
  for (const [name, text] of Object.entries(skills)) {
    assert.match(text, new RegExp(`^---\\nname: ${name}\\ndescription: .+\\n---\\n`), name)
  }
})

test('start-tracking creates a slot only after the user agrees and records what they gave without asking again; progress-review only reads', () => {
  assert.match(skills['start-tracking'], /Create it only after the user agrees/)
  assert.match(skills['start-tracking'], /record them once the slot exists, and say in one line what you recorded/)
  assert.doesNotMatch(skills['start-tracking'], /whether to record them/)
  assert.match(skills['progress-review'], /It only reads: nothing is recorded or changed/)
  assert.doesNotMatch(skills['progress-review'], /saveslot_(write|schema_draft|resolve)/)
  assert.match(skills['progress-review'], /report the numbers it returns rather than adding rows up yourself/i)
  assert.match(skills['progress-review'], /saveslot_today\(\)/)
  assert.match(skill, /The `progress-review` skill has the steps/)
  assert.match(skill, /The `start-tracking` skill has the steps/)
})

test('the skills describe when to use SaveSlot; they do not press the agent or steer from other tools', () => {
  for (const [name, text] of Object.entries(skills)) {
    for (const phrase of ['always', 'must', 'prefer', 'before you answer', 'instead of', 'never use']) {
      assert.doesNotMatch(text, new RegExp(`\\b${phrase}\\b`, 'i'), `${name} says "${phrase}"`)
    }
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

test('both READMEs give the directory details: publisher, the three skills, example prompts, privacy, terms and support', async () => {
  for (const path of ['README.md', 'README.zh-CN.md']) {
    const readme = await read(path)
    assert.ok(readme.includes(PUBLISHER), path)
    assert.doesNotMatch(readme, /[Ff]luxvita\s+[Cc]orp/, path)
    assert.doesNotMatch(readme, /FluxVita/, path)
    for (const name of ['saveslot', 'start-tracking', 'progress-review']) assert.match(readme, new RegExp('`' + name + '`'), `${path}: ${name}`)
    for (const url of ['https://saveslot.ai/privacy', 'https://saveslot.ai/terms', 'support@saveslot.ai']) assert.ok(readme.includes(url), `${path}: ${url}`)
    for (const url of ['https://saveslot.ai/cn/privacy/', 'https://saveslot.ai/cn/terms/']) assert.ok(readme.includes(url), `${path}: ${url}`)
    assert.doesNotMatch(readme, /先问再记|offer to record/, path)
  }
})

test('the skill records nothing about a child under 14 (cloud#170)', () => {
  assert.match(skills.saveslot, /Nothing about a child under 14 is recorded either/)
})
