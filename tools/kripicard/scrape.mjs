#!/usr/bin/env node
/**
 * SAKK · @kripicard image feed scraper
 * ---------------------------------------------------------------------------
 * Opens https://x.com/<handle>/media in the user's real Chrome through the
 * `browse` CLI (OpenCode Browse extension), scrolls until the media grid stops
 * growing, downloads every image from the X CDN at the requested quality, and
 * writes a resume-safe manifest with SHA-256, dimensions and byte size.
 *
 * Why `browse` and not a bare HTTP client: x.com requires the signed-in
 * session already open in the user's browser, and the extension exposes that
 * session without handling passwords or tokens.
 *
 * Usage:
 *   node tools/kripicard/scrape.mjs
 *   node tools/kripicard/scrape.mjs --handle kripicard --size large
 *   node tools/kripicard/scrape.mjs --out /path/to/feed --concurrency 6
 *   node tools/kripicard/scrape.mjs --verify
 *   node tools/kripicard/scrape.mjs --dry-run
 *
 * Options:
 *   --handle <name>       X handle (default: kripicard)
 *   --out <dir>           Feed directory (default: <repo>/kripicard-feed)
 *   --size <size>         X CDN size: orig | large | medium | small (default: large)
 *   --concurrency <n>    Parallel downloads (default: 6)
 *   --max-scrolls <n>    Scroll cap before stopping (default: 60)
 *   --scroll-wait <ms>    Wait after each scroll (default: 1800)
 *   --verify               Verify existing manifest against files (no scraping)
 *   --dry-run              Scrape the list only; download nothing, write nothing
 *   --help                 Show this help
 *
 * Exit codes: 0 ok · 1 download failures or verification failures · 2 usage/env error
 */
import { execFile } from "node:child_process"
import { promisify } from "node:util"
import fs from "node:fs"
import path from "node:path"
import crypto from "node:crypto"
import { fileURLToPath } from "node:url"

const execFileAsync = promisify(execFile)

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, "..", "..")
const BROWSE = process.env.BROWSE_BIN || "browse"
const USER_AGENT =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0 Safari/537.36"

const MANIFEST_NAME = "media.json"

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

function usage() {
  const text = fs.readFileSync(fileURLToPath(import.meta.url), "utf8")
  const m = text.match(/\/\*\*([\s\S]*?)\*\//)
  if (m) console.log(m[1].replace(/^\s*\* ?/gm, "").trim())
}

function parseArgs(argv) {
  const opts = {
    handle: "kripicard",
    out: path.join(REPO_ROOT, "kripicard-feed"),
    size: "large",
    concurrency: 6,
    maxScrolls: 60,
    scrollWait: 2500,
    verify: false,
    dryRun: false,
    help: false,
  }
  const take = (i, name) => {
    if (i + 1 >= argv.length) {
      console.error(`missing value for ${name}`)
      process.exit(2)
    }
    return argv[i + 1]
  }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === "--help" || a === "-h") opts.help = true
    else if (a === "--verify") opts.verify = true
    else if (a === "--dry-run") opts.dryRun = true
    else if (a === "--handle") { opts.handle = take(i, a); i++ }
    else if (a === "--out") { opts.out = path.resolve(take(i, a)); i++ }
    else if (a === "--size") { opts.size = take(i, a); i++ }
    else if (a === "--concurrency") { opts.concurrency = Number(take(i, a)); i++ }
    else if (a === "--max-scrolls") { opts.maxScrolls = Number(take(i, a)); i++ }
    else if (a === "--scroll-wait") { opts.scrollWait = Number(take(i, a)); i++ }
    else { console.error(`unknown option: ${a}`); process.exit(2) }
  }
  if (!["orig", "large", "medium", "small"].includes(opts.size)) {
    console.error(`invalid --size: ${opts.size}`)
    process.exit(2)
  }
  return opts
}

const opts = parseArgs(process.argv.slice(2))
if (opts.help) { usage(); process.exit(0) }

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const log = (...a) => console.log(new Date().toISOString(), ...a)
const warn = (...a) => console.error(new Date().toISOString(), ...a)

function keyOf(item) { return `${item.s}_${item.p}` }

function extFor(format) {
  const f = String(format || "jpg").toLowerCase()
  return f === "jpeg" ? "jpg" : f
}

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex")
}

function imageDimensions(buf) {
  // PNG
  if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
  }
  // JPEG
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let o = 2
    while (o + 9 < buf.length) {
      if (buf[o] !== 0xff) { o++; continue }
      const marker = buf[o + 1]
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { o += 2; continue }
      const len = buf.readUInt16BE(o + 2)
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: buf.readUInt16BE(o + 5), width: buf.readUInt16BE(o + 7) }
      }
      o += 2 + len
    }
  }
  // WebP
  if (buf.length >= 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const fmt = buf.toString("ascii", 12, 16)
    if (fmt === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) }
    if (fmt === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff }
    if (fmt === "VP8L") {
      const b = buf.readUInt32LE(21)
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 }
    }
  }
  return { width: null, height: null }
}

async function runBrowse(args, { timeout = 180000 } = {}) {
  try {
    const { stdout } = await execFileAsync(BROWSE, args, {
      maxBuffer: 256 * 1024 * 1024,
      timeout,
    })
    const text = String(stdout || "").trim()
    if (!text) return null
    try { return JSON.parse(text) } catch { return text }
  } catch (e) {
    const msg = [e.stderr, e.stdout, e.message].filter(Boolean).join("\n").trim()
    const err = new Error(msg.slice(0, 2000))
    err.code = e.code
    throw err
  }
}

async function evalInTab(tab, expression) {
  const v = await runBrowse(["eval", "--tab", String(tab), expression])
  if (typeof v === "string") {
    try { return JSON.parse(v) } catch { return v }
  }
  return v
}

async function closeTab(tab) {
  try { await runBrowse(["tabs", "close", "--tab", String(tab)]) } catch { /* tab may already be gone */ }
}

// ---------------------------------------------------------------------------
// Browser scraping
// ---------------------------------------------------------------------------

const EXTRACT_MEDIA = `(() => {
  const out = [];
  const seen = new Set();
  document.querySelectorAll('a').forEach((a) => {
    const m = a.href.match(/\\/status\\/(\\d+)\\/photo\\/(\\d+)/);
    const img = a.querySelector('img');
    if (!m || !img) return;
    const src = img.currentSrc || img.src;
    if (!src.includes('pbs.twimg.com/media')) return;
    const key = m[1] + '_' + m[2];
    if (seen.has(key)) return;
    seen.add(key);
    const u = new URL(src);
    out.push({ s: m[1], p: Number(m[2]), u: src.split('?')[0], f: u.searchParams.get('format') || 'jpg' });
  });
  return JSON.stringify(out);
})()`

async function checkBrowse() {
  try {
    const status = await runBrowse(["status", "--json"], { timeout: 30000 })
    return status
  } catch (e) {
    warn("browse is not available:", e.message.split("\n").slice(0, 3).join(" | "))
    warn("Install/open the OpenCode Browse extension in Chrome, then retry.")
    process.exit(2)
  }
}

function mapScraped(list, handle) {
  return list.map((it) => ({
    status_id: String(it.s),
    photo: Number(it.p),
    status_url: `https://x.com/${handle}/status/${it.s}`,
    media_id: String(it.u).split("/").pop(),
    media_url: String(it.u),
    format: it.f || "jpg",
  }))
}

async function openMediaGrid(handle) {
  const url = `https://x.com/${handle}/media`
  const nav = await runBrowse(["navigate", "--keepOpen", url], { timeout: 120000 })
  const tab = nav?.tab ?? nav?.tabId
  if (!tab) throw new Error("browse navigate returned no tab id: " + JSON.stringify(nav).slice(0, 300))

  // Wait for the media grid to appear (X is a SPA; the first paint can be slow).
  const started = Date.now()
  let count = 0
  while (Date.now() - started < 60000) {
    count = await evalInTab(tab, `document.querySelectorAll('a[href*="/photo/"] img').length`)
    if (Number(count) > 0) break
    const body = await evalInTab(tab, `(document.body.innerText || '').slice(0, 300)`)
    if (/Something went wrong|شيء ما حدث/i.test(String(body))) {
      throw new Error("X page reported an error: " + String(body).slice(0, 200))
    }
    await sleep(2000)
  }
  if (!count) throw new Error("media grid did not appear within 60s (is the X session still signed in?)")
  log(`media grid ready: ${count} images visible`)
  return tab
}

async function scrapeMediaList(handle, expectedMin = 0) {
  const url = `https://x.com/${handle}/media`
  log(`opening ${url} in Chrome via browse`)
  let tab
  try {
    tab = await openMediaGrid(handle)

    // Accumulate across rounds: X can recycle cards out of the DOM while
    // scrolling, so the list at the bottom is not necessarily the full list.
    const byKey = new Map()
    let lastCount = -1
    let stable = 0
    let reloads = 0
    for (let round = 0; round <= opts.maxScrolls; round++) {
      await evalInTab(tab, `window.scrollTo(0, document.documentElement.scrollHeight); document.documentElement.scrollHeight`)
      await sleep(opts.scrollWait)
      const raw = await evalInTab(tab, EXTRACT_MEDIA)
      if (Array.isArray(raw)) {
        for (const it of raw) {
          const k = `${it.s}_${it.p}`
          if (!byKey.has(k)) byKey.set(k, it)
        }
      }
      const total = byKey.size
      if (total === lastCount) stable++
      else stable = 0
      lastCount = total
      log(`scroll ${round + 1}/${opts.maxScrolls + 1}: unique=${total} visible=${Array.isArray(raw) ? raw.length : 0} stable=${stable} expectedMin=${expectedMin}`)
      if (stable >= 3) {
        // If X's lazy loader paused before reaching the previously known
        // count, give it one more chance after a reload instead of shrinking
        // the feed.
        if (total < expectedMin && reloads < 2) {
          reloads++
          log(`media grid stalled at ${total} < ${expectedMin} — reloading (${reloads}/2)`)
          await runBrowse(["navigate", "--tab", String(tab), url], { timeout: 120000 })
          await sleep(4000)
          stable = 0
          continue
        }
        break
      }
    }
    const items = [...byKey.values()]
    if (!items.length) throw new Error("no media items extracted")
    return mapScraped(items, handle)
  } finally {
    if (tab) await closeTab(tab)
  }
}

// ---------------------------------------------------------------------------
// Downloads
// ---------------------------------------------------------------------------

async function fetchImage(url, attempts = 3) {
  let lastErr
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": USER_AGENT, Accept: "image/avif,image/webp,image/png,image/jpeg,*/*" },
        signal: AbortSignal.timeout(45000),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const ct = res.headers.get("content-type") || ""
      if (!ct.startsWith("image/")) throw new Error(`unexpected content-type: ${ct}`)
      const buf = Buffer.from(await res.arrayBuffer())
      if (buf.length < 1024) throw new Error(`too small (${buf.length} bytes)`)
      return buf
    } catch (e) {
      lastErr = e
      if (i < attempts) await sleep(1000 * i * i)
    }
  }
  throw lastErr
}

async function mapPool(list, limit, fn) {
  const results = new Array(list.length)
  let next = 0
  const workers = Array.from({ length: Math.max(1, Math.min(limit, list.length)) }, async () => {
    while (true) {
      const i = next++
      if (i >= list.length) return
      results[i] = await fn(list[i], i)
    }
  })
  await Promise.all(workers)
  return results
}

function loadManifest(outDir) {
  const p = path.join(outDir, MANIFEST_NAME)
  if (!fs.existsSync(p)) return null
  try { return JSON.parse(fs.readFileSync(p, "utf8")) } catch { return null }
}

function countImageFiles(outDir) {
  try {
    return fs.readdirSync(path.join(outDir, "images")).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).length
  } catch { return 0 }
}

function writeManifest(outDir, manifest) {
  fs.mkdirSync(outDir, { recursive: true })
  const p = path.join(outDir, MANIFEST_NAME)
  const tmp = p + ".tmp"
  fs.writeFileSync(tmp, JSON.stringify(manifest, null, 1) + "\n", "utf8")
  fs.renameSync(tmp, p)
}

async function syncDownloads(mediaList, prevManifest) {
  const outDir = opts.out
  const imagesDir = path.join(outDir, "images")
  fs.mkdirSync(imagesDir, { recursive: true })

  const prevByKey = new Map()
  for (const it of prevManifest?.items || []) prevByKey.set(keyOf({ s: it.status_id, p: it.photo }), it)

  let downloaded = 0, cached = 0
  const failures = []

  const results = await mapPool(mediaList, opts.concurrency, async (item) => {
    const filename = `${item.status_id}_${item.photo}.${extFor(item.format)}`
    const localRel = `images/${filename}`
    const dest = path.join(outDir, localRel)
    const prev = prevByKey.get(keyOf({ s: item.status_id, p: item.photo }))

    let buf = null
    let fromCache = false
    if (fs.existsSync(dest) && fs.statSync(dest).size > 1024) {
      buf = fs.readFileSync(dest)
      fromCache = true
    } else {
      const url = `${item.media_url}?format=${item.format}&name=${opts.size}`
      try {
        buf = await fetchImage(url)
        const tmp = dest + ".tmp"
        fs.writeFileSync(tmp, buf)
        fs.renameSync(tmp, dest)
      } catch (e) {
        const msg = `${item.status_id}_${item.photo}: ${e?.message || e}`
        failures.push(msg)
        warn("download failed:", msg)
        return null
      }
    }

    if (fromCache) cached++
    else downloaded++
    if ((downloaded + cached) % 25 === 0) log(`progress: ${downloaded + cached}/${mediaList.length}`)

    const dims = imageDimensions(buf)
    return {
      status_id: item.status_id,
      photo: item.photo,
      status_url: item.status_url,
      media_id: item.media_id,
      media_url: item.media_url,
      local: localRel,
      format: item.format,
      size: opts.size,
      bytes: buf.length,
      width: dims.width,
      height: dims.height,
      sha256: sha256(buf),
      downloaded_at: fromCache && prev?.downloaded_at ? prev.downloaded_at : new Date().toISOString(),
    }
  })

  const items = results.filter(Boolean)
  return { items, downloaded, cached, failures }
}

async function verify() {
  const manifest = loadManifest(opts.out)
  if (!manifest) { console.error(`no manifest at ${path.join(opts.out, MANIFEST_NAME)}`); process.exit(1) }
  let ok = 0
  const problems = []
  for (const it of manifest.items || []) {
    const p = path.join(opts.out, it.local)
    if (!fs.existsSync(p)) { problems.push(`${it.local}: missing`); continue }
    const buf = fs.readFileSync(p)
    if (buf.length !== it.bytes) problems.push(`${it.local}: bytes ${buf.length} != ${it.bytes}`)
    else if (sha256(buf) !== it.sha256) problems.push(`${it.local}: sha256 mismatch`)
    else if (it.width && imageDimensions(buf).width !== it.width) problems.push(`${it.local}: width mismatch`)
    else ok++
  }
  const files = fs.existsSync(path.join(opts.out, "images")) ? fs.readdirSync(path.join(opts.out, "images")).filter((f) => !f.endsWith(".tmp")).length : 0
  console.log(JSON.stringify({ manifest: path.join(opts.out, MANIFEST_NAME), items: (manifest.items || []).length, verified: ok, files, problems: problems.slice(0, 20), problemCount: problems.length }, null, 1))
  if (problems.length || ok !== (manifest.items || []).length) process.exit(1)
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  if (opts.verify) { await verify(); return }

  await checkBrowse()
  const prevManifest = loadManifest(opts.out)
  const prevItems = prevManifest?.items || []
  const expectedMin = Math.max(prevItems.length, countImageFiles(opts.out))
  log(`known: manifest=${prevItems.length} files=${countImageFiles(opts.out)} expectedMin=${expectedMin}`)
  const scrapedList = await scrapeMediaList(opts.handle, expectedMin)
  // Never shrink the feed: keep every previously known item that this scroll
  // did not reach (X's grid can pause its lazy loading early).
  const scrapedKeys = new Set(scrapedList.map((it) => keyOf({ s: it.status_id, p: it.photo })))
  const keptItems = prevItems
    .filter((it) => !scrapedKeys.has(keyOf({ s: it.status_id, p: it.photo })))
    .map((it) => ({
      status_id: it.status_id,
      photo: it.photo,
      status_url: it.status_url,
      media_id: it.media_id,
      media_url: it.media_url,
      format: it.format,
    }))
  const mediaList = scrapedList.concat(keptItems)
  log(`media found: ${scrapedList.length} scraped + ${keptItems.length} kept from previous manifest = ${mediaList.length} (handle=@${opts.handle})`)

  if (opts.dryRun) {
    console.log(JSON.stringify(mediaList.slice(0, 5), null, 1))
    log("dry run: nothing downloaded or written")
    return
  }

  const { items, downloaded, cached, failures } = await syncDownloads(mediaList, prevManifest)

  // Keep the manifest byte-stable when nothing changed, so the monitor only
  // commits and pushes when a new image actually appears.
  const sameItems = Boolean(prevManifest) && JSON.stringify(prevManifest.items || []) === JSON.stringify(items)
  const manifest = {
    source: {
      platform: "x",
      handle: opts.handle,
      profile_url: `https://x.com/${opts.handle}`,
      media_url: `https://x.com/${opts.handle}/media`,
      scraped_at: sameItems ? prevManifest.source?.scraped_at : new Date().toISOString(),
      size: opts.size,
      scraped_by: "tools/kripicard/scrape.mjs",
    },
    count: items.length,
    items,
  }
  writeManifest(opts.out, manifest)

  log(`done: found=${mediaList.length} downloaded=${downloaded} cached=${cached} failed=${failures.length}`)
  log(`manifest: ${path.join(opts.out, MANIFEST_NAME)}`)
  if (failures.length) {
    warn(`failures (${failures.length}):`)
    for (const f of failures.slice(0, 20)) warn("  " + f)
    process.exitCode = 1
  }
}

main().catch((e) => {
  warn("fatal:", e?.message || e)
  process.exit(e?.code === 2 ? 2 : 1)
})
