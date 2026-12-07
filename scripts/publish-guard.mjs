#!/usr/bin/env node
// Publish guard: help text must not go live before the app change it describes.
//
// aift-help deploys help.aifinance.team from `main`. A PR into `main` that
// carries a commit with `[PRD: <slug>]` whose aift-web change is still only on
// aift-web `staging` would publish docs for a screen customers cannot see yet.
// That happened on 2026-11-16: help PR #574 was cut from help staging, merged
// into main, and carried the docs for partner-second-role-notice while the
// aift-web change (f215bcda) stayed on web staging for three weeks.
//
// For every slug in the help commits base..head (merges excluded), this looks
// up aift-web:
//   - no web commits with that slug          -> pass (help-only slugs, help-*)
//   - every web commit is on web main        -> pass ("on main")
//   - web commits on staging, none on main   -> FAIL ("staging only")
//   - some on main, some still staging-only  -> warning ("partial")
// A web commit counts as on main when it is an ancestor of main, or when a
// commit on main carries the same slug and the same subject (a squash or a
// cherry-pick has a different sha; a trailing "(#123)" is ignored), or when a
// main commit with the slug quotes that subject or that sha (first 8 chars) in
// its body (a squash, or a hand port that names the staging shas it carries).
//
// Overrides (an urgent fix may need to publish ahead):
//   - PR label `publish-ahead`                       -> every slug skipped, warning
//   - PR body line `Publish-ahead: <slug> because <reason>` -> that slug skipped, warning
//
// Two ways to read aift-web:
//   local: --web ../aift-web            git against a local checkout (fetch first)
//   api:   --web api:AIFT-app/aift-web  GitHub REST with AIFT_WEB_TOKEN (or GH_TOKEN)
// In api mode a missing or rejected token is a warning, never a failure: the
// guard must not block publishing on infrastructure.
//
// Usage:
//   node scripts/publish-guard.mjs --base origin/main --head HEAD --web ../aift-web
//   node scripts/publish-guard.mjs --base <sha> --head <sha> --web api:AIFT-app/aift-web \
//     [--labels publish-ahead,foo] [--body-file pr-body.md]
// Env fallbacks: PUBLISH_GUARD_PR_BODY, PUBLISH_GUARD_PR_LABELS (comma list or
// JSON array), GITHUB_STEP_SUMMARY (summary is appended there when set).
//
// Exit: 0 pass or warnings only, 1 at least one slug fails, 2 usage error.
// Dependency-free so it runs on the bare runner node (fetch needs node >= 18).
//
// PRD: help-drift-guards-v2

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const SLUG_RE = /\[PRD:\s*([A-Za-z0-9_-]+)\s*\]/g;
const OVERRIDE_LABEL = 'publish-ahead';
const IN_ACTIONS = process.env.GITHUB_ACTIONS === 'true';

// ---------- args ----------
function parseArgs(argv) {
  const a = { base: 'origin/main', head: 'HEAD', web: null, webMain: 'origin/main', webStaging: 'origin/staging', repo: '.', labels: null, bodyFile: null };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const v = () => {
      const x = argv[++i];
      if (x === undefined) usage(`${k} needs a value`);
      return x;
    };
    if (k === '--base') a.base = v();
    else if (k === '--head') a.head = v();
    else if (k === '--web') a.web = v();
    else if (k === '--web-main') a.webMain = v();
    else if (k === '--web-staging') a.webStaging = v();
    else if (k === '--repo') a.repo = v();
    else if (k === '--labels') a.labels = v();
    else if (k === '--body-file') a.bodyFile = v();
    else if (k === '-h' || k === '--help') usage(null);
    else usage(`unknown argument ${k}`);
  }
  if (!a.web) usage('--web is required (a local aift-web path, or api:AIFT-app/aift-web)');
  return a;
}
function usage(msg) {
  if (msg) console.error(`publish-guard: ${msg}`);
  console.error('usage: node scripts/publish-guard.mjs --base <ref> --head <ref> --web <path | api:owner/repo> [--web-main ref] [--web-staging ref] [--labels a,b] [--body-file f]');
  process.exit(msg ? 2 : 0);
}

// ---------- helpers ----------
function git(cwd, args) {
  return execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
}
const FS = '\x1f';
const RS = '\x1e';
function gitCommits(cwd, args) {
  const out = git(cwd, ['log', '--no-merges', `--format=%H${FS}%cI${FS}%s${FS}%b${RS}`, ...args]);
  return out
    .split(RS)
    .map((r) => r.replace(/^\n/, ''))
    .filter((r) => r.trim())
    .map((r) => {
      const [sha, date, subject, body = ''] = r.split(FS);
      return { sha, date, subject, body };
    });
}
function slugsOf(message) {
  return [...new Set([...message.matchAll(SLUG_RE)].map((m) => m[1]))];
}
function normSubject(s) {
  return s.replace(/(\s*\(#\d+\))+\s*$/, '').trim();
}
function short(sha) {
  return sha.slice(0, 8);
}
function hasSlug(c, slug) {
  return slugsOf(`${c.subject}\n${c.body}`).includes(slug);
}

// ---------- overrides ----------
function readOverrides(args) {
  let labelsRaw = args.labels ?? process.env.PUBLISH_GUARD_PR_LABELS ?? '';
  let labels = [];
  try {
    const parsed = JSON.parse(labelsRaw);
    if (Array.isArray(parsed)) labels = parsed.map((x) => (typeof x === 'string' ? x : x?.name)).filter(Boolean);
  } catch {
    labels = labelsRaw.split(',').map((s) => s.trim()).filter(Boolean);
  }
  const body = args.bodyFile ? fs.readFileSync(args.bodyFile, 'utf8') : (process.env.PUBLISH_GUARD_PR_BODY ?? '');
  const perSlug = new Map();
  const malformed = [];
  for (const line of body.split(/\r?\n/)) {
    const m = line.match(/^\s*[-*]?\s*Publish-ahead:\s*([A-Za-z0-9_-]+)\s*(.*)$/i);
    if (!m) continue;
    const reason = m[2].match(/^because\s+(\S.*)$/i);
    if (reason) perSlug.set(m[1], reason[1].trim());
    else malformed.push(line.trim());
  }
  return { all: labels.includes(OVERRIDE_LABEL), perSlug, malformed };
}

// ---------- aift-web readers ----------
// Both readers expose:
//   describe()                    -> string, which refs were read
//   stagingOnly()                 -> commits on web staging not reachable from web main
//   mainWithSlug(slug, sinceIso)  -> commits on web main carrying [PRD: slug]
//                                    (api mode: null when sinceIso is null,
//                                    i.e. the slug has no staging-only commits)
class LocalWeb {
  constructor(path, mainRef, stagingRef) {
    this.path = path;
    this.mainRef = mainRef;
    this.stagingRef = stagingRef;
  }
  async describe() {
    const m = git(this.path, ['rev-parse', '--short=8', this.mainRef]).trim();
    const s = git(this.path, ['rev-parse', '--short=8', this.stagingRef]).trim();
    return `local ${this.path}: ${this.mainRef} @ ${m}, ${this.stagingRef} @ ${s} (fetch first; nothing is fetched here)`;
  }
  async stagingOnly() {
    return gitCommits(this.path, [`${this.mainRef}..${this.stagingRef}`]);
  }
  async mainWithSlug(slug) {
    return gitCommits(this.path, ['-F', `--grep=[PRD: ${slug}]`, this.mainRef]).filter((c) => hasSlug(c, slug));
  }
}

class ApiWeb {
  constructor(repo, token) {
    this.repo = repo;
    this.token = token;
    this.mainCache = null;
    this.mainCacheSince = null;
  }
  async get(path) {
    const res = await fetch(`https://api.github.com/${path}`, {
      headers: { Authorization: `Bearer ${this.token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'aift-help-publish-guard' },
    });
    if (!res.ok) {
      const e = new Error(`GET ${path}: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
      e.status = res.status;
      throw e;
    }
    return res.json();
  }
  static toCommit(c) {
    const msg = c.commit.message;
    const nl = msg.indexOf('\n');
    return {
      sha: c.sha,
      date: c.commit.committer?.date ?? c.commit.author?.date ?? '',
      subject: nl < 0 ? msg : msg.slice(0, nl),
      body: nl < 0 ? '' : msg.slice(nl + 1),
      merge: (c.parents?.length ?? 0) > 1,
    };
  }
  async describe() {
    const [m, s] = await Promise.all([this.get(`repos/${this.repo}/branches/main`), this.get(`repos/${this.repo}/branches/staging`)]);
    return `GitHub ${this.repo}: main @ ${short(m.commit.sha)}, staging @ ${short(s.commit.sha)}`;
  }
  async stagingOnly() {
    const out = [];
    for (let page = 1; page <= 100; page++) {
      const r = await this.get(`repos/${this.repo}/compare/main...staging?per_page=100&page=${page}`);
      const batch = r.commits ?? [];
      out.push(...batch.map(ApiWeb.toCommit));
      if (batch.length < 100 || out.length >= r.total_commits) break;
    }
    return out.filter((c) => !c.merge);
  }
  // Main commits since a date, listed once and cached. A promote lands on main
  // after its staging commit exists, so the window from the oldest relevant
  // staging commit (minus a margin) covers the matching squash/cherry-pick.
  async mainSince(sinceIso) {
    if (this.mainCache && this.mainCacheSince <= sinceIso) return this.mainCache;
    const out = [];
    for (let page = 1; page <= 100; page++) {
      const batch = await this.get(`repos/${this.repo}/commits?sha=main&since=${encodeURIComponent(sinceIso)}&per_page=100&page=${page}`);
      out.push(...batch.map(ApiWeb.toCommit));
      if (batch.length < 100) break;
    }
    this.mainCache = out.filter((c) => !c.merge);
    this.mainCacheSince = sinceIso;
    return this.mainCache;
  }
  async mainWithSlug(slug, sinceIso) {
    // No staging-only commit with this slug: it passes whatever main holds,
    // so spend no search call (search allows 30 requests a minute).
    if (!sinceIso) return null;
    const found = new Map();
    if (sinceIso) for (const c of await this.mainSince(sinceIso)) if (hasSlug(c, slug)) found.set(c.sha, c);
    if (found.size === 0) {
      // Older main commits (a slug promoted before its latest staging
      // commit): commit search covers the default branch, main.
      try {
        const q = encodeURIComponent(`repo:${this.repo} "PRD: ${slug}"`);
        const r = await this.get(`search/commits?q=${q}&per_page=100`);
        for (const it of r.items ?? []) {
          const c = ApiWeb.toCommit(it);
          if (!c.merge && hasSlug(c, slug)) found.set(c.sha, c);
        }
      } catch (e) {
        console.log(`note: commit search for ${slug} failed (${e.message}); relying on the main window`);
      }
    }
    return [...found.values()];
  }
}

// ---------- classification ----------
function promotedBy(stagingCommit, mainCommits) {
  const subj = normSubject(stagingCommit.subject);
  const sha8 = stagingCommit.sha.slice(0, 8);
  return mainCommits.find(
    (m) => normSubject(m.subject) === subj || (subj.length > 20 && m.body.includes(subj)) || m.body.includes(sha8),
  );
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const overrides = readOverrides(args);

  // Help commits of the PR. A squash-merged PR still carries its own commits
  // with their own trailers here.
  const helpCommits = gitCommits(args.repo, [`${args.base}..${args.head}`]);
  const bySlug = new Map();
  const noSlug = [];
  for (const c of helpCommits) {
    const slugs = slugsOf(`${c.subject}\n${c.body}`);
    if (slugs.length === 0) noSlug.push(c);
    for (const s of slugs) {
      if (!bySlug.has(s)) bySlug.set(s, []);
      bySlug.get(s).push(c);
    }
  }

  const lines = [];
  const say = (s = '') => {
    lines.push(s);
  };
  const results = [];
  let infraWarning = null;

  let web;
  if (args.web.startsWith('api:')) {
    const token = process.env.AIFT_WEB_TOKEN || process.env.GH_TOKEN || '';
    if (!token) infraWarning = 'no aift-web read token (AIFT_WEB_TOKEN is empty, e.g. the secret is not set or the PR comes from a fork); publish guard skipped';
    else web = new ApiWeb(args.web.slice(4), token);
  } else {
    web = new LocalWeb(args.web, args.webMain, args.webStaging);
  }

  let source = '';
  if (web && bySlug.size > 0) {
    try {
      source = await web.describe();
      const stagingOnly = await web.stagingOnly();
      for (const [slug, hc] of [...bySlug.entries()].sort()) {
        const stg = stagingOnly.filter((c) => hasSlug(c, slug));
        let since = null;
        if (stg.length) {
          const oldest = Math.min(...stg.map((c) => Date.parse(c.date) || Date.now()));
          since = new Date(oldest - 7 * 86400e3).toISOString();
        }
        const found = await web.mainWithSlug(slug, since);
        const onMain = found ?? [];
        const unpromoted = stg.filter((c) => !promotedBy(c, onMain));
        let status;
        if (found === null) status = 'nothing staging-only';
        else if (stg.length === 0 && onMain.length === 0) status = 'no web commits';
        else if (unpromoted.length === 0) status = 'on main';
        else if (unpromoted.length === stg.length && onMain.length === 0) status = 'staging only';
        else status = 'partial';
        let verdict = status === 'staging only' ? 'fail' : status === 'partial' ? 'warn' : 'pass';
        let override = null;
        if (verdict !== 'pass') {
          if (overrides.perSlug.has(slug)) override = `Publish-ahead: ${overrides.perSlug.get(slug)}`;
          else if (overrides.all) override = `label ${OVERRIDE_LABEL}`;
          if (override) verdict = 'warn';
        }
        results.push({ slug, helpCommits: hc, status, verdict, override, onMain, unpromoted, staged: stg });
      }
    } catch (e) {
      infraWarning = `could not read aift-web (${e.message}); publish guard skipped`;
      results.length = 0;
    }
  }

  // ---------- report ----------
  say('## Publish guard (help text vs aift-web main)');
  say();
  say(`Help commits ${args.base}..${args.head}: ${helpCommits.length} (merges excluded), ${bySlug.size} PRD slug(s).`);
  if (source) say(`aift-web read from ${source}.`);
  say();
  if (infraWarning) {
    say(`> Warning: ${infraWarning}.`);
    say();
  }
  if (results.length) {
    say('| Slug | aift-web | Verdict | Help commits |');
    say('|---|---|---|---|');
    for (const r of results) {
      const v = r.verdict === 'fail' ? 'FAIL' : r.verdict === 'warn' ? `warning${r.override ? ` (override: ${r.override})` : ''}` : 'pass';
      say(`| \`${r.slug}\` | ${r.status} | ${v} | ${r.helpCommits.map((c) => short(c.sha)).join(', ')} |`);
    }
    say();
    for (const r of results.filter((x) => x.verdict !== 'pass')) {
      say(`### \`${r.slug}\`: ${r.status}${r.override ? ` (override: ${r.override})` : ''}`);
      say();
      say('aift-web commits not on main:');
      for (const c of r.unpromoted) say(`- \`${short(c.sha)}\` ${c.subject} (staging only)`);
      if (r.onMain.length) {
        say();
        say('aift-web commits on main:');
        for (const c of r.onMain) say(`- \`${short(c.sha)}\` ${c.subject}`);
      }
      say();
      say('Help commits:');
      for (const c of r.helpCommits) say(`- \`${short(c.sha)}\` ${c.subject}`);
      say();
    }
  }
  if (noSlug.length) {
    say(`${noSlug.length} help commit(s) carry no \`[PRD: <slug>]\`, so the guard cannot check them:`);
    for (const c of noSlug) say(`- \`${short(c.sha)}\` ${c.subject}`);
    say();
  }
  for (const m of overrides.malformed) say(`Ignored override line (needs \`Publish-ahead: <slug> because <reason>\`): \`${m}\``);
  const fails = results.filter((r) => r.verdict === 'fail');
  const warns = results.filter((r) => r.verdict === 'warn');
  if (fails.length) {
    say();
    say(`**${fails.length} slug(s) would publish help for an app change that is not on aift-web main.** Promote the aift-web change first (aift-ops/scripts/promote.sh), take the commits out of this PR, or, for an urgent fix, add a line \`Publish-ahead: <slug> because <reason>\` to the PR body.`);
  }

  const text = lines.join('\n');
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n');
  if (IN_ACTIONS) {
    if (infraWarning) console.log(`::warning title=publish-guard::${infraWarning}`);
    for (const r of warns) console.log(`::warning title=publish-guard ${r.slug}::${r.status}${r.override ? `, override: ${r.override}` : ''}; aift-web not on main: ${r.unpromoted.map((c) => short(c.sha)).join(', ')}`);
    for (const r of fails) console.log(`::error title=publish-guard ${r.slug}::aift-web change is on staging only (${r.unpromoted.map((c) => `${short(c.sha)} ${c.subject}`).join('; ')}); help commits ${r.helpCommits.map((c) => short(c.sha)).join(', ')} would go live first`);
  }
  process.exit(fails.length ? 1 : 0);
}

main().catch((e) => {
  console.error(`publish-guard: ${e.stack || e.message}`);
  process.exit(2);
});
