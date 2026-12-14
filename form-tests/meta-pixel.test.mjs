import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import test from 'node:test'
import ts from 'typescript'

function install(url, privacy = {}) {
  const window = {}, scripts = []
  const context = vm.createContext({
    window, navigator: privacy, URL, location: new URL(url),
    document: { referrer: '', createElement: () => ({}), head: { appendChild: node => scripts.push(node.src) } }
  })
  function load(file, mocks = {}) {
    const source = fs.readFileSync(new URL('../src/lib/' + file + '.ts', import.meta.url), 'utf8')
    const js = ts.transpileModule(source, { compilerOptions: {
      module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020
    }}).outputText
    const out = {}
    vm.runInContext('(function(exports,require){' + js + '})', context)(out, name => mocks[name])
    return out
  }
  const meta = load('meta-pixel')
  const tracking = load('tracking', { './meta-pixel': meta })
  return { ...meta, ...tracking, window, scripts, context }
}
const home = 'https://targetroofers.com/'
test('one public page view per navigation, company phone only, saved form only, no form data', () => {
  const s = install(home + '?utm_source=meta&utm_content=managers')
  s.trackMeta('PageView')
  s.trackMeta('PageView')
  s.context.location = new URL(home + 'contact?service=free-estimate')
  s.trackMeta('PageView')
  s.trackCallClick('+12395550100')
  s.trackCallClick('+12393325707')
  s.trackLead(undefined)
  s.trackLead('chat-example', { form_id: 'chat' })
  s.trackLead('example', { form_id: 'contact-page', service: 'private-data' })
  s.trackLead('example')
  assert.equal(s.scripts.length, 1)
  assert.equal(s.window.fbq.disablePushState, true)
  const id = '1923438242003103'
  assert.deepEqual(JSON.parse(JSON.stringify(s.window.fbq.queue)), [
    ['set', 'autoConfig', false, id], ['init', id],
    ['trackSingle', id, 'PageView', {}], ['trackSingle', id, 'PageView', {}],
    ['trackSingle', id, 'Contact', { method: 'phone' }], ['trackSingle', id, 'Lead', {}]
  ])
})
test('no Meta SDK on private pages, nonproduction hosts, private queries or browser opt-outs', () => {
  for (const url of ['https://preview.example.org/', 'https://fortmyersprorodeo.com/',
    ...['portal', 'admin/users', 'prospect-intake-form', 'api/chat', 'checkout', 'contact?email=x%40example.org'].map(p => home + p)]) {
    const s = install(url)
    s.trackMeta('PageView')
    s.trackCallClick('+12393325707')
    s.trackLead('example')
    assert.equal(s.scripts.length, 0, url)
  }
  for (const privacy of [{ globalPrivacyControl: true }, { doNotTrack: '1' }]) {
    const s = install(home, privacy)
    s.trackMeta('PageView')
    assert.equal(s.scripts.length, 0)
  }
})
