// Assemble betterdsh/client.js from the three captured legacy client factories
// and the BetterDSH shell. No dependencies beyond Node's standard library.
// Usage: node scripts/build-client.mjs   (or with DSH's Electron Node:
//        ELECTRON_RUN_AS_NODE=1 <dsh-node> scripts/build-client.mjs)

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = name => readFileSync(join(root, 'src', 'client', name), 'utf8').trimEnd()

const output = [
  "window.__ModuleLoader__.load({",
  "  id: 'betterdsh',",
  "  factory(require) {",
  "    const React = require('react')",
  "    const h = React.createElement",
  '',
  '    // ===== Captured legacy feature factories =====',
  '    // These are the original client bodies for screenshot inbox, session',
  '    // cleaner and completion announcer. betterdsh/client.js is generated from',
  '    // this source plus src/client/legacy-*.js; edit the sources and rebuild.',
  src('legacy-screenshot.js'),
  '',
  src('legacy-cleaner.js'),
  '',
  src('legacy-completion.js'),
  '',
  '    // ===== BetterDSH shell and control panel =====',
  src('shell.js'),
  '  },',
  '})',
  '',
].join('\n')

const target = join(root, 'client.js')
writeFileSync(target, output, 'utf8')
console.log(`built ${target} (${output.length} chars)`)
