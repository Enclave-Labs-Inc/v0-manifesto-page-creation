import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import PageHeader from '@/components/home/page-header'
import Reveal from '@/components/home/reveal'
import { Seam } from '@/components/home/frame'
import { SITE } from '@/lib/site'
import Architecture from './architecture'
import { BOOK_DEMO, COMPLIANCE, CONTROLS, DATA_FLOW, DEPLOYMENT, type Verdict } from './security-data'

const SECTIONS = [
  { id: 'data', label: 'What leaves your network' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'controls', label: 'Controls' },
  { id: 'compliance', label: 'Compliance' },
  { id: 'vulnerabilities', label: 'Report a vulnerability' },
]

const WRAP = 'mx-auto max-w-[1240px] px-5 sm:px-10'
const LINK =
  'font-medium text-[#0A0A0A] underline decoration-[#D4D4D4] underline-offset-[3px] transition-[text-decoration-color] duration-150 [@media(hover:hover)]:hover:decoration-[#0A0A0A]'

// A reference document, so section titles sit a step below the home headings: dense, not loud.
function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  intro?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 py-16 sm:py-20">
      <div className={WRAP}>
        <Reveal>
          <p className="inline-flex items-center gap-2.5 font-brand-mono text-[11px] uppercase tracking-[0.22em] text-[#666666]">
            <span aria-hidden className="h-[6px] w-[6px] bg-signal" />
            {eyebrow}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-4 font-brand text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0A0A0A]"
          >
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-[64ch] text-[16px] leading-[1.6] text-[#525252]">{intro}</p>}
        </Reveal>
        <Reveal delay={60}>{children}</Reveal>
      </div>
    </section>
  )
}

function VerdictMark({ verdict }: { verdict: Verdict }) {
  const tbc = verdict === 'To be confirmed'
  return (
    <span
      className={`inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 font-brand-mono text-[11px] uppercase tracking-[0.1em] ${
        tbc ? 'border-dashed border-[#C4C4C4] text-[#737373]' : 'border-[#E5E5E5] bg-[#FAFAFA] text-[#0A0A0A]'
      }`}
    >
      {verdict}
    </span>
  )
}

const TH = 'py-3 pr-6 text-left font-brand-mono text-[11px] font-normal uppercase tracking-[0.14em] text-[#737373]'

export default function SecurityContent() {
  return (
    <>
      <section className="relative">
        <div className={`${WRAP} pb-14 pt-[112px] sm:pb-16 sm:pt-[128px]`}>
          <PageHeader
            eyebrow="Security"
            title="Your data stays in your account."
            body="A reference for security reviewers: what leaves your network, where Enclave runs, the controls it relies on, and how to report a vulnerability."
          >
            <nav aria-label="On this page">
              <ol className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-[#525252]">
                {SECTIONS.map((s, i) => (
                  <li key={s.id} className="inline-flex items-center gap-2">
                    <span className="font-brand-mono text-[11px] tabular-nums text-[#A1A1A1]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <a href={`#${s.id}`} className={LINK}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </PageHeader>
        </div>
      </section>

      <Seam />

      <Section
        id="data"
        eyebrow="01 · Data"
        title="What leaves your network"
        intro="Enclave runs inside your environment. This is each kind of data it touches, and whether it leaves."
      >
        <div className="mt-8 rounded-[16px] border border-[#E5E5E5] bg-white px-5 sm:px-7">
          <table className="w-full border-collapse text-[14.5px]">
            <caption className="sr-only">Whether each kind of data leaves your environment</caption>
            <thead>
              <tr className="border-b border-[#E5E5E5]">
                <th scope="col" className={`${TH} w-[30%]`}>
                  Data type
                </th>
                <th scope="col" className={TH}>
                  Leaves your environment?
                </th>
              </tr>
            </thead>
            <tbody>
              {DATA_FLOW.map((row) => (
                <tr key={row.data} className="border-b border-[#EFEFEF] align-top last:border-b-0">
                  <th scope="row" className="py-4 pr-6 text-left font-medium text-[#0A0A0A]">
                    {row.data}
                  </th>
                  <td className="py-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
                      <VerdictMark verdict={row.verdict} />
                      <p className="leading-[1.55] text-[#525252] sm:pt-[2px]">{row.detail}</p>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Seam />

      <Section
        id="architecture"
        eyebrow="02 · Architecture"
        title="Everything runs inside your perimeter"
        intro="One deployable in your cloud account, next to the storage, keys, database and model you already run. Enclave Labs has no path in."
      >
        <Architecture />
      </Section>

      <Seam />

      <Section id="controls" eyebrow="03 · Controls" title="Controls">
        <dl className="mt-8 border-t border-[#E5E5E5]">
          {CONTROLS.map((c) => (
            <div key={c.term} className="grid gap-2 border-b border-[#E5E5E5] py-6 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10">
              <dt className="text-[15px] font-medium tracking-[-0.01em] text-[#0A0A0A]">{c.term}</dt>
              <dd>
                <ul className="space-y-1.5 text-[15px] leading-[1.6] text-[#525252]">
                  {c.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                  {c.tbc && <li className="text-[14px] italic text-[#737373]">{c.tbc}</li>}
                </ul>
              </dd>
            </div>
          ))}

          <div className="grid gap-2 border-b border-[#E5E5E5] py-6 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10">
            <dt className="text-[15px] font-medium tracking-[-0.01em] text-[#0A0A0A]">Deployment options</dt>
            <dd>
              <ol className="divide-y divide-[#EFEFEF] rounded-[12px] border border-[#E5E5E5] bg-white">
                {DEPLOYMENT.map((d) => (
                  <li key={d.status} className="grid gap-1 px-4 py-3.5 sm:grid-cols-[140px_160px_minmax(0,1fr)] sm:gap-4">
                    <span className="font-brand-mono text-[11px] uppercase leading-[22px] tracking-[0.14em] text-[#737373]">
                      {d.status}
                    </span>
                    <span className="text-[14.5px] font-medium leading-[22px] text-[#0A0A0A]">{d.where}</span>
                    <span className="text-[14.5px] leading-[1.55] text-[#525252]">{d.note}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#737373]">
                Today Enclave deploys into your own AWS account. Air-gapped is what Enclave is building toward, not
                something it ships today.
              </p>
            </dd>
          </div>

          <div className="grid gap-2 border-b border-[#E5E5E5] py-6 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10">
            <dt className="text-[15px] font-medium tracking-[-0.01em] text-[#0A0A0A]">Published evidence</dt>
            <dd className="text-[15px] leading-[1.6] text-[#525252]">
              Benchmarks are published in the open, including the bugs found and the claims retired. See{' '}
              <Link href="/releases" className={LINK}>
                Releases
              </Link>
              .
            </dd>
          </div>
        </dl>
      </Section>

      <Seam />

      <Section
        id="compliance"
        eyebrow="04 · Compliance"
        title="Compliance"
        intro="For the current status of any framework below, contact us and we’ll answer directly."
      >
        {/* TODO(founder): replace with real status */}
        <div className="mt-8 max-w-[640px] rounded-[16px] border border-[#E5E5E5] bg-white px-5 sm:px-7">
          <table className="w-full border-collapse text-[14.5px]">
            <caption className="sr-only">Compliance frameworks and status</caption>
            <thead>
              <tr className="border-b border-[#E5E5E5]">
                <th scope="col" className={TH}>
                  Framework
                </th>
                <th scope="col" className={`${TH} pr-0 text-right`}>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPLIANCE.map((name) => (
                <tr key={name} className="border-b border-[#EFEFEF] last:border-b-0">
                  <th scope="row" className="py-3.5 pr-6 text-left font-medium text-[#0A0A0A]">
                    {name}
                  </th>
                  <td className="py-3.5 text-right">
                    <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(`${name} status`)}`} className={`${LINK} text-[#525252]`}>
                      Contact us
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Seam />

      <Section
        id="vulnerabilities"
        eyebrow="05 · Disclosure"
        title="Report a vulnerability"
        intro="If you think you’ve found a security issue in Enclave or Ontos, email us with what you found and the steps to reproduce it."
      >
        <dl className="mt-8 grid max-w-[640px] gap-px overflow-hidden rounded-[16px] border border-[#E5E5E5] bg-[#E5E5E5] sm:grid-cols-[180px_minmax(0,1fr)]">
          <dt className="bg-[#FAFAFA] px-5 py-4 font-brand-mono text-[11px] uppercase leading-[22px] tracking-[0.14em] text-[#737373]">
            Email
          </dt>
          <dd className="bg-white px-5 py-4 text-[15px] leading-[22px]">
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Security report')}`} className={LINK}>
              {SITE.email}
            </a>
          </dd>
          <dt className="bg-[#FAFAFA] px-5 py-4 font-brand-mono text-[11px] uppercase leading-[22px] tracking-[0.14em] text-[#737373]">
            security.txt
          </dt>
          <dd className="bg-white px-5 py-4 text-[15px] leading-[1.55] text-[#525252]">
            The same contact is published at{' '}
            <a href="/.well-known/security.txt" className="signal-link font-brand-mono text-[13px] text-[#0A0A0A]">/.well-known/security.txt</a>.
          </dd>
        </dl>
      </Section>

      <Seam />

      {/* Next step: the same calm panel as the demo page, one primary action. */}
      <section className="py-16 sm:py-20">
        <div className={WRAP}>
          <Reveal>
            <div className="grid items-center gap-8 rounded-[16px] border border-[#E5E5E5] bg-white p-8 sm:p-10 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="font-brand text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[#0A0A0A]">
                  Bring your security questions.
                </h2>
                <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.6] text-[#525252]">
                  A 30-minute call to walk through Enclave against your sources, your permissions and your deployment
                  constraints.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={BOOK_DEMO}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-[15px] font-medium text-white shadow-[0_1px_0_rgb(255_255_255/0.12)_inset,0_10px_30px_-10px_rgb(0_0_0/0.45)] transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] [@media(hover:hover)]:hover:bg-[#262626]"
                >
                  Talk to us
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </a>
                <Link
                  href="/demo"
                  className="group inline-flex h-12 items-center gap-1.5 text-[15px] font-medium text-[#525252] transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] [@media(hover:hover)]:hover:text-[#0A0A0A]"
                >
                  Watch the demo
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
