import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const read = path => readFileSync(path, 'utf8').replaceAll('\r\n','\n')
const lock = JSON.parse(read('package-lock.json'))
const runtime = Object.entries(lock.packages)
  .filter(([path, info]) => path && !info.dev)
  .map(([path]) => path.slice('node_modules/'.length))
assert.deepEqual(runtime.sort(), ['react', 'react-dom', 'scheduler'], 'Review the runtime license inventory')

// Include core tool notices for any build helpers emitted by the bundler.
const sections = [...runtime, 'rolldown', 'vite'].map(name => {
  const dir = 'node_modules/' + name
  const pkg = JSON.parse(read(dir + '/package.json'))
  assert.equal(pkg.license, 'MIT')
  const license = name === 'vite'
    ? read(dir + '/LICENSE.md').split('# Licenses of bundled dependencies')[0]
    : read(dir + '/LICENSE')
  assert.ok(license.includes('Permission is hereby granted'))
  return name + ' ' + pkg.version + '\n\n' + license.trim()
})
const text = sections.join('\n\n----------------------------------------------------\n\n') + '\n'
if (!process.argv.includes('--write')) {
  assert.equal(read('public/notices.txt'), text)
  assert.equal(read('dist/notices.txt'), text)
} else {
  writeFileSync('public/notices.txt', text)
}
