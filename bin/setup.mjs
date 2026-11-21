#!/usr/bin/env node
// 把预设自带的 skills 与 document-reviewer agent 投放到 DSH 主目录。
//
// 预设本身由本包的 dsh.bundle.patch 在 `dsh plugin add` 时注册；
// 这个脚本只负责两件事：复制 skills、复制 agent，然后提示重启。
import { cpSync, existsSync, mkdirSync, copyFileSync, lstatSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'

const pkgRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh')
const skillsSrc = join(pkgRoot, 'assets', 'skills')
const agentSrc = join(pkgRoot, 'assets', 'agents', 'document-reviewer.md')
const skillsDest = join(dshHome, 'spec-driven-delivery', 'skills')
const agentsDest = join(dshHome, 'agents')

if (!existsSync(skillsSrc)) {
  console.error(`missing skills assets: ${skillsSrc}`)
  process.exit(1)
}

mkdirSync(skillsDest, { recursive: true })
cpSync(skillsSrc, skillsDest, { recursive: true, force: true })
console.log(`dsh home     : ${dshHome}`)
console.log(`skills copied: ${skillsDest}`)

// agents 目录可能被用户统一管理（例如 junction 到自己的 agent 仓库）。
// 这种情况下不要写进去，避免污染那个仓库；只提示确认。
const agentAbsent = !existsSync(agentSrc)
if (agentAbsent) {
  console.log('agent asset missing in package, skipped')
} else {
  const agentsIsLink = (() => {
    try { return lstatSync(agentsDest).isSymbolicLink() } catch { return false }
  })()
  if (agentsIsLink) {
    console.log(`agents dir is a link (${agentsDest}) — skipped copying document-reviewer.md;`)
    console.log('make sure that directory already contains document-reviewer.md.')
  } else {
    mkdirSync(agentsDest, { recursive: true })
    copyFileSync(agentSrc, join(agentsDest, 'document-reviewer.md'))
    console.log(`agent copied : ${join(agentsDest, 'document-reviewer.md')}`)
  }
}

console.log('')
console.log('Next: restart DSH, then pick the 「规格驱动交付」 mode in a new session.')
console.log('If the preset does not show up, confirm the profile bundles list contains this package:')
console.log('  dsh plugin --profile <profile> add @ianwusb/dsh-spec-driven-delivery@latest')
