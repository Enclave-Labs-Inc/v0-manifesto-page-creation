import Reveal, { SectionHeading } from '@/components/home/reveal'

// Each guarantee shows the record a developer actually gets back, drawn from the sample filings above.
const items = [
  {
    title: 'Every fact has a source.',
    body: 'The document, the line and the extractor behind each relationship.',
    record: [
      ['fact', 'Diane Xu CFO_OF Meridian'],
      ['doc', 'mbg-10k-fy2024'],
      ['section', 'Executive Officers'],
      ['extractor', 'llm-extractor v0.5'],
    ],
  },
  {
    title: 'Nothing is overwritten.',
    body: 'Ask what was true on any date. Old facts keep their history.',
    record: [
      ['fact', 'Diane Xu CFO_OF Meridian'],
      ['valid until', '2025-02-15'],
      ['closed by', 'mbg-8k-2025q1'],
      ['state', 'superseded'],
    ],
  },
  {
    title: 'Audit records you can query.',
    body: 'Each query writes an EU AI Act Article 12 record to a tamper-evident chain, keyed to the answer it produced.',
    record: [
      ['query', 'q_7f3a21c0'],
      ['facts', '3'],
      ['hash', '9c1e…4b04'],
      ['chain', 'tamper-evident'],
    ],
  },
]

export default function Guarantees() {
  return (
    <section className="bg-white py-28 text-[#0A0A0A] sm:py-36">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <SectionHeading eyebrow="Guarantees" title="Built to be checked," muted="not trusted." />

        <ul className="mt-16 grid gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full flex-col rounded-[16px] border border-[#E5E5E5] bg-white p-7 shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:p-8">
                  <p className="font-brand-mono text-[11px] text-[#737373]">0{i + 1}</p>
                  <h3 className="mt-4 font-brand text-[22px] font-semibold leading-[1.15] tracking-[-0.03em]">{item.title}</h3>
                  <p className="mt-3 flex-1 text-[15.5px] leading-[1.65] text-[#525252]">{item.body}</p>
                  <dl className="mt-8 rounded-[12px] border border-[#E5E5E5] bg-[#FAFAFA] px-4 py-3 font-brand-mono text-[11.5px] leading-[1.9]">
                    {item.record.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4">
                        <dt className="shrink-0 text-[#737373]">{k}</dt>
                        <dd className="min-w-0 truncate text-right text-[#0A0A0A]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
