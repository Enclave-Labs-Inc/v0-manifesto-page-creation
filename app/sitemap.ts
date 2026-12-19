import { execFileSync } from 'node:child_process'
import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { guides } from '@/components/guides/guides-data'
import { releases } from '@/components/releases/releases-data'

// The page file's last commit date. Builds without git history (e.g. a tarball deploy) get no
// lastModified rather than a made-up one.
function lastCommitDate(file: string): Date | undefined {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return out ? new Date(out) : undefined
  } catch {
    return undefined
  }
}

const STATIC_ROUTES: { path: string; file: string; priority: number }[] = [
  { path: '/', file: 'app/page.tsx', priority: 1 },
  { path: '/ontos', file: 'app/ontos/page.tsx', priority: 0.9 },
  { path: '/demo', file: 'app/demo/page.tsx', priority: 0.8 },
  { path: '/manifesto', file: 'app/manifesto/page.tsx', priority: 0.8 },
  { path: '/waitlist', file: 'app/waitlist/page.tsx', priority: 0.7 },
  { path: '/releases', file: 'app/releases/page.tsx', priority: 0.7 },
  { path: '/security', file: 'components/security/security-data.ts', priority: 0.8 },
  { path: '/guides', file: 'components/guides/guides-data.ts', priority: 0.7 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, file, priority }) => {
    const lastModified = lastCommitDate(file)
    return {
      url: path === '/' ? SITE.url : `${SITE.url}${path}`,
      ...(lastModified && { lastModified }),
      priority,
    }
  })

  const releasePages: MetadataRoute.Sitemap = releases.map((release) => ({
    url: `${SITE.url}/releases/${release.slug}`,
    lastModified: new Date(release.isoDate),
    priority: 0.6,
  }))

  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${SITE.url}/guides/${guide.slug}`,
    lastModified: new Date(guide.isoDate),
    priority: 0.7,
  }))

  return [...pages, ...releasePages, ...guidePages]
}
