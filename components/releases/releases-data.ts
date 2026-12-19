export type ReleaseMeta = {
  slug: string
  version: string
  date: string
  /** ISO 8601 publish date for structured data and Open Graph; `date` is the display form. */
  isoDate: string
  title: string
  subtitle: string
  description: string
  /** Search-result description, 150–160 characters, key number first. */
  metaDescription: string
  /** The one figure the release is about, from its report. Shown in the releases log. */
  keyNumber?: string
  tags: string[]
}

export const releases: ReleaseMeta[] = [
  {
    slug: 'sovereign-search-at-scale',
    version: 'v0.0.1',
    date: '27 May 2026',
    isoDate: '2026-05-27',
    title: 'Search that stays in your environment',
    subtitle: 'A detailed benchmark report',
    description:
      'Our first public benchmark of the retrieval engine that runs in your environment: tested on a 1M-chunk synthetic corpus and real AWS S3. ~13 KB read per query at scale, sub-millisecond warm latency, competitive recall on FiQA, plus the cache bug we caught and the permission claim we tested and retired.',
    metaDescription:
      '~13 KB read per query at 1M chunks, 0.96 ms warm p50 and 0.497 Recall@20 on FiQA: the first public benchmark of Enclave’s retrieval engine in your environment.',
    keyNumber: '~13 KB / query',
    tags: ['Benchmark', 'Retrieval engine'],
  },
]

export function getRelease(slug: string): ReleaseMeta | undefined {
  return releases.find((release) => release.slug === slug)
}
