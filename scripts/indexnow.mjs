#!/usr/bin/env node
/**
 * IndexNow: tell Bing, Yandex, Seznam, Naver and the other IndexNow engines which URLs changed.
 * (Google does not use IndexNow; it reads the sitemap.)
 *
 * Usage, only after a production deploy is live:
 *   node scripts/indexnow.mjs              # submit every URL in the live sitemap
 *   node scripts/indexnow.mjs --dry-run    # print the payload, send nothing
 *   node scripts/indexnow.mjs https://www.getenclave.ai/releases/some-new-release   # submit just these
 *
 * The key file public/<KEY>.txt must already be served at KEY_LOCATION, or the engines reject
 * the submission. SITEMAP_URL can point the script at another sitemap (for example a preview),
 * but every submitted URL must still be on HOST.
 */

const HOST = 'www.getenclave.ai'
const KEY = '8186ccebd13446a9c277afcdb921e2ed'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const SITEMAP_URL = process.env.SITEMAP_URL ?? `https://${HOST}/sitemap.xml`
const ENDPOINT = 'https://api.indexnow.org/IndexNow'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const explicitUrls = args.filter((arg) => !arg.startsWith('--'))

async function sitemapUrls() {
  const res = await fetch(SITEMAP_URL)
  if (!res.ok) throw new Error(`Fetching ${SITEMAP_URL} failed: ${res.status}`)
  const xml = await res.text()
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1])
}

const urls = explicitUrls.length ? explicitUrls : await sitemapUrls()
const offHost = urls.filter((url) => new URL(url).host !== HOST)
if (offHost.length) {
  console.error(`Refusing: these URLs are not on ${HOST}:\n${offHost.join('\n')}`)
  process.exit(1)
}
if (!urls.length) {
  console.error('No URLs to submit.')
  process.exit(1)
}

const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }

if (dryRun) {
  console.log(JSON.stringify(payload, null, 2))
  process.exit(0)
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
})
// 200 and 202 both mean accepted; 403 means the key file wasn't found at KEY_LOCATION.
console.log(`IndexNow ${res.status} ${res.statusText} for ${urls.length} URL(s)`)
if (!res.ok) {
  console.error(await res.text())
  process.exit(1)
}
