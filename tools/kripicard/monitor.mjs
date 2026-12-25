#!/usr/bin/env node
/**
 * SAKK · @kripicard feed monitor
 * ---------------------------------------------------------------------------
 * Runs scrape.mjs on a fixed interval; every time @kripicard publishes a new
 * image, the image is downloaded into kripicard-feed/images, media.json is
 * updated, and the change is committed and pushed to GitHub automatically.
 *
 * Usage:
 *   node tools/kripicard/monitor.mjs                 # loop every 15 min, commit + push
 *   node tools/kripicard/monitor.mjs --once          # one cycle (good for cron)
 *   node tools/kripicard/monitor.mjs --interval 300 --no-push
 *   node tools/kripicard/monitor.mjs --help
 *
 * Options:
 *   --interval <seconds>  Seconds between cycles (default: 900 = 15 min)
 *   --once                 Run one cycle then exit
 *   --no-push              Commit locally but do not push
 *   --out <dir>            Feed directory (default: <repo>/kripicard-feed)
 *   --size <size>         X CDN size: orig | large | medium | small (default: large)
 *   --remote <name>       Git remote (default: origin)
 *   --branch <name>       Git branch to push (default: current branch)
 *   --help                  Show this help
 *
 * Requirements:
 *   - Chrome with the OpenCode Browse extension, connected to the browse relay
 *   - git credentials already usable by this repo (e.g. credential.helper store)
 *
 * Exit codes: 0 ok · 1 scrape/commit/push failure · 2 usage/lock error
 */
import { execFile } from "node:child_process"
import { promisify } from "node:util"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const execFileAsync = promisify(execFile)
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, "..", "..")
const SCRAPE = path.join(__dirname, "scrape.mjs")

function usage() {
  const text = fs.readFileSync(fileURLToPath(import.meta.url), "utf8")
  const m = text.match(/\/\*\*([\s\S]*?)\*\//)
  if (m) console.log(m[1].replace(/^\s*\* ?/gm, "").trim())
}

function parseArgs(argv) {
  const o = {
    interval: 900,
    once: false,
    push: true,
    out: path.join(REPO_ROOT, "kripicard-feed"),
    size: "large",
    remote: "origin",
    branch: "",
    help: false,
  }
  const take = (i, name) => {
    if (i + 1 >= argv.length) { console.error(`missing value for ${name}`); process.exit(2) }
    return argv[i + 1]
  }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === "--help" || a === "-h") o.help = true
    else if (a === "--once") o.once = true
    else if (a === "--no-push") o.push = false
    else if (a === "--interval") { o.interval = Number(take(i, a)); i++ }
    else if (a === "--out") { o.out = path.resolve(take(i, a)); i++ }
    else if (a === "--size") { o.size = take(i, a); i++ }
    else if (a === "--remote") { o.remote = take(i, a); i++ }
    else if (a === "--branch") { o.branch = take(i, a); i++ }
    else { console.error(`unknown option: ${a}`); process.exit(2) }
  }
  if (!Number.isFinite(o.interval) || o.interval < 30) { console.error("--interval must be >= 30 seconds"); process.exit(2) }
  return o
}

const opts = parseArgs(process.argv.slice(2))
if (opts.help) { usage(); process.exit(0) }

const OUT_DIR = opts.out
const REL_OUT = path.relative(REPO_ROOT, OUT_DIR)
const LOCK = path.join(OUT_DIR, ".monitor.lock")
const LOG = path.join(OUT_DIR, "monitor.log")

fs.mkdirSync(OUT_DIR, { recursive: true })

function log(...parts) {
  const line = `${new Date().toISOString()} ${parts.join(" ")}`
  console.log(line)
  try { fs.appendFileSync(LOG, line + "\n") } catch { /* logging must never kill the monitor */ }
}

function readManifestCount() {
  try {
    const m = JSON.parse(fs.readFileSync(path.join(OUT_DIR, "media.json"), "utf8"))
    return Number(m.count ?? m.items?.length ?? 0)
  } catch { return 0 }
}

function pidAlive(pid) {
  try { process.kill(pid, 0); return true } catch { return false }
}

function acquireLock() {
  if (fs.existsSync(LOCK)) {
    try {
      const info = JSON.parse(fs.readFileSync(LOCK, "utf8"))
      if (info.pid && pidAlive(Number(info.pid))) {
        console.error(`monitor already running (pid ${info.pid}) — lock: ${LOCK}`)
        process.exit(2)
      }
    } catch { /* stale lock */ }
  }
  fs.writeFileSync(LOCK, JSON.stringify({ pid: process.pid, started_at: new Date().toISOString() }))
}

function releaseLock() {
  try {
    if (fs.existsSync(LOCK)) {
      const info = JSON.parse(fs.readFileSync(LOCK, "utf8"))
      if (Number(info.pid) === process.pid) fs.unlinkSync(LOCK)
    }
  } catch { /* ignore */ }
}

async function git(args, { timeout = 600000 } = {}) {
  const { stdout, stderr } = await execFileAsync("git", ["-C", REPO_ROOT, ...args], {
    maxBuffer: 64 * 1024 * 1024,
    timeout,
  })
  return { stdout: String(stdout || "").trim(), stderr: String(stderr || "").trim() }
}

async function currentBranch() {
  if (opts.branch) return opts.branch
  const { stdout } = await git(["rev-parse", "--abbrev-ref", "HEAD"])
  return stdout.trim()
}

async function runScrape() {
  try {
    const { stdout, stderr } = await execFileAsync(
      process.execPath,
      [SCRAPE, "--out", OUT_DIR, "--size", opts.size],
      { maxBuffer: 64 * 1024 * 1024, timeout: 30 * 60 * 1000 }
    )
    for (const line of String(stdout || "").trim().split("\n").slice(-8)) log("scrape:", line)
    if (stderr && String(stderr).trim()) log("scrape stderr:", String(stderr).trim().slice(0, 1500))
    return true
  } catch (e) {
    log("scrape failed:", String(e.stderr || e.stdout || e.message).trim().slice(0, 2000))
    return false
  }
}

async function syncGit() {
  const status = await git(["status", "--porcelain", "-uall", "--", REL_OUT])
  const lines = status.stdout.split("\n").filter(Boolean)
  if (!lines.length) {
    log("no changes")
    return true
  }
  const newImages = lines.filter((l) => l.startsWith("??") && l.includes("/images/")).length
  const count = readManifestCount()
  const stamp = new Date().toISOString().replace("T", " ").slice(0, 16)
  const msg = newImages
    ? `chore(kripicard-feed): sync ${newImages} new image(s) (${stamp}) [total ${count}]`
    : `chore(kripicard-feed): refresh manifest (${stamp}) [total ${count}]`

  try {
    await git(["add", "--", REL_OUT])
    const commit = await git(["commit", "-m", msg])
    log("git commit:", commit.stdout.split("\n")[0])
    if (!opts.push) {
      log("push skipped (--no-push)")
      return true
    }
    const branch = await currentBranch()
    const push = await git(["-c", "credential.helper=store", "push", opts.remote, `HEAD:${branch}`])
    log("git push:", (push.stdout || push.stderr || "ok").split("\n").slice(-1)[0])
    return true
  } catch (e) {
    log("git sync failed:", String(e.stderr || e.stdout || e.message).trim().slice(0, 2000))
    return false
  }
}

async function cycle() {
  log(`cycle start · out=${OUT_DIR} · size=${opts.size}`)
  const before = readManifestCount()
  const scraped = await runScrape()
  const after = readManifestCount()
  log(`manifest: before=${before} after=${after} delta=${after - before}`)
  if (!scraped) return false
  return syncGit()
}

let stopping = false
let wake = null
function stop(sig) {
  log(`received ${sig} — stopping after current step`)
  stopping = true
  if (wake) wake()
}
process.on("SIGINT", () => stop("SIGINT"))
process.on("SIGTERM", () => stop("SIGTERM"))
process.on("exit", releaseLock)

const sleepInterruptible = (ms) =>
  new Promise((resolve) => {
    const t = setTimeout(resolve, ms)
    wake = () => { clearTimeout(t); resolve() }
  })

async function main() {
  acquireLock()
  log(`monitor start · interval=${opts.interval}s · once=${opts.once} · push=${opts.push}`)
  if (opts.once) {
    const ok = await cycle()
    log(ok ? "cycle ok" : "cycle failed")
    process.exitCode = ok ? 0 : 1
    return
  }
  while (!stopping) {
    try {
      await cycle()
    } catch (e) {
      log("unexpected cycle error:", String(e?.stack || e).slice(0, 1500))
    }
    if (stopping) break
    log(`sleeping ${opts.interval}s`)
    await sleepInterruptible(opts.interval * 1000)
  }
  log("monitor stopped")
}

main()
