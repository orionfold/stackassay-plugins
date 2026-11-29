#!/usr/bin/env node
/**
 * Prints Stack Assay's public claims ledger and Signal reads as numbered references a claim sheet may cite.
 * It makes two plain GET requests to stackassay.com/data/ (public files, CC BY 4.0) and sends nothing else: no key,
 * no cookie, nothing about your repo. Copies are kept for six hours in your own cache folder
 * (~/.cache/stackassay-plugin, or under XDG_CACHE_HOME).
 *
 *   node ledger.mjs           the references, as text
 *   node ledger.mjs --json    the same, as JSON
 */
import { lstatSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const BASE = 'https://stackassay.com/data'
const TTL_MS = 6 * 3600_000
/** A cache folder only this user can write: never the shared temp folder, where another account could plant a file. */
const cache = join(process.env.XDG_CACHE_HOME || join(homedir(), '.cache'), 'stackassay-plugin')

/** True when the cache folder is a real folder of ours that nobody else can write. Creates it when missing. */
function cacheUsable() {
  try {
    mkdirSync(cache, { recursive: true, mode: 0o700 })
    const st = lstatSync(cache)
    if (!st.isDirectory()) return false
    if (typeof process.getuid === 'function' && (st.uid !== process.getuid() || (st.mode & 0o022) !== 0)) return false
    return true
  } catch {
    return false
  }
}

/** A cached copy when it is a plain file (not a link) and fresh; otherwise nothing. */
function readCached(file) {
  try {
    const st = lstatSync(file)
    if (!st.isFile() || Date.now() - st.mtimeMs >= TTL_MS) return undefined
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    return undefined
  }
}

async function get(name) {
  const usable = cacheUsable()
  const file = join(cache, name)
  if (usable) {
    const hit = readCached(file)
    if (hit !== undefined) return hit
  }
  let res
  try {
    res = await fetch(`${BASE}/${name}`, { headers: { accept: 'application/json' }, redirect: 'error', signal: AbortSignal.timeout(10_000) })
  } catch (e) {
    throw new Error(`could not reach stackassay.com for ${name}: ${e.message}`)
  }
  if (!res.ok) throw new Error(`stackassay.com answered HTTP ${res.status} for ${name}`)
  const data = await res.json()
  if (usable) {
    try {
      const tmp = join(cache, `${name}.${process.pid}.tmp`)
      writeFileSync(tmp, JSON.stringify(data), { mode: 0o600, flag: 'wx' })
      renameSync(tmp, file)
    } catch {}
  }
  return data
}

try {
  const [ledger, signals] = await Promise.all([get('claims.json'), get('signals.json')])
  const refs = []
  for (const c of ledger.claims ?? [])
    refs.push({ id: `ledger-${c.id}`, kind: 'ledger', verdict: c.verdict, tracks: c.tracks ?? [], text: `Claim: ${c.text} Verdict: ${c.verdict}. ${c.ourEvidence ?? 'No recorded run yet.'}${c.experiment ? ` (${c.experiment})` : ''}`, url: 'https://stackassay.com/findings/#claims' })
  for (const s of signals.signals ?? [])
    for (const c of s.claims ?? [])
      refs.push({ id: `read-${s.id}-${c.id}`, kind: 'read', verdict: c.verdict, tracks: c.tracks ?? [], text: `From the lab's read of ${s.title}. Claim: ${c.text} Verdict: ${c.verdict}. ${c.ourEvidence} The lab's call: ${c.route}. ${c.why}`, url: `${s.url ?? `https://stackassay.com/signal/${s.id}/`}#${c.route}` })
  if (process.argv.includes('--json')) console.log(JSON.stringify({ updated: ledger.updated, license: ledger.license, refs }, null, 1))
  else {
    console.log(`# Stack Assay claims ledger and Signal reads, updated ${ledger.updated} (${ledger.license ?? 'CC BY 4.0'})`)
    console.log(`# ${refs.length} references. A verdict of supported, mixed or contradicted may only cite one of these.\n`)
    for (const r of refs) console.log(`[${r.id}] (${r.tracks.join(', ')}) ${r.text}\n  ${r.url}\n`)
  }
} catch (e) {
  console.error(`ledger: ${e.message}`)
  process.exit(1)
}
