'use client'

import Reveal, { SectionHeading } from './reveal'
import { useInView } from './use-in-view'

// Status labels are deliberately literal. A security buyer will check them.
const STEPS = [
  {
    status: 'In build',
    title: 'Phase 1: Inference gateway',
    body: 'An OpenAI-compatible gateway in front of models on customer GPUs. Each call writes a tamper-evident audit record. Validation on partner sandboxes comes later.',
    detail: 'Phase 1 · in build',
  },
  {
    status: 'Planned',
    title: 'Phase 2: Permissions and ACL',
    body: 'Identity, model and tool authorization, and document ACLs on retrieval. Nothing in this phase is available yet.',
    detail: 'Phase 2 · planned',
  },
  {
    status: 'Planned',
    title: 'Phase 3: Production and multimodal',
    body: 'Production packaging, air-gapped install, and multimodal document reading on customer GPUs. Nothing in this phase is available yet.',
    detail: 'Phase 3 · planned',
  },
]

export default function DeploymentPath() {
  const [ref, inView] = useInView<HTMLDivElement>()

  return (
    <section id="roadmap" className="relative overflow-hidden bg-white py-28 text-[#0A0A0A] sm:py-36">
      <div aria-hidden className="home-grid-light pointer-events-none absolute inset-0" />
      <div className="relative z-[2] mx-auto max-w-[1240px] px-5 sm:px-10">
        <SectionHeading
          eyebrow="Roadmap"
          title="Three phases. Honest status."
          muted="Only Phase 1 is in build."
          body="Phase 1 is the inference gateway. Phase 2 and Phase 3 are planned. Nothing beyond Phase 1 is described as available."
        />

        <div ref={ref} className="relative mt-16">
          {/* Track: filled through what is in build, then a dashed road ahead. */}
          <div aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-[#E5E5E5] md:block" />
          <div
            aria-hidden
            className="absolute left-0 top-[7px] hidden h-px w-[17%] origin-left bg-[#0A0A0A] transition-transform duration-[1400ms] ease-[cubic-bezier(0.77,0,0.175,1)] md:block"
            style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)' }}
          />

          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative">
                {/* The column that is in build carries a 1px red rule, echoing its live node. */}
                {i === 0 && <span aria-hidden className="absolute inset-x-0 -top-5 h-px bg-signal" />}
                <Reveal delay={i * 80}>
                  <span
                    aria-hidden
                    className={`relative flex h-[15px] w-[15px] items-center justify-center rounded-full border bg-white ${
                      i === 0 ? 'border-signal' : 'border-[#D4D4D4]'
                    }`}
                  >
                    {/* The step that is in build is the live one: the only red mark in this section. */}
                    {i === 0 && <span className="signal-dot" />}
                  </span>
                  <p
                    className={`mt-6 font-brand-mono text-[11px] uppercase tracking-[0.18em] ${
                      i === 0 ? 'text-[#0A0A0A]' : 'text-[#737373]'
                    }`}
                  >
                    {step.status}
                  </p>
                  <h3 className="mt-3 font-brand text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium tracking-[-0.025em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[40ch] text-[15px] leading-[1.65] text-[#525252]">{step.body}</p>
                  <p className="mt-5 inline-flex rounded-full border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-1 font-brand-mono text-[11px] uppercase tracking-[0.12em] text-[#525252]">
                    {step.detail}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
