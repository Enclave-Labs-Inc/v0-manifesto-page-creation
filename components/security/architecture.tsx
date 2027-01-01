import type { ReactNode } from 'react'

// A plain HTML data-flow figure: boxes and hairline arrows, monochrome except for the perimeter,
// which is the one thing this page is about. Stacks top-to-bottom on small screens.

function Box({ label, sub, muted = false }: { label: string; sub: string; muted?: boolean }) {
  return (
    <div
      className={`rounded-[10px] border bg-white px-4 py-3 ${
        muted ? 'border-dashed border-[#D4D4D4] bg-[#FAFAFA]' : 'border-[#E5E5E5]'
      }`}
    >
      <p className={`text-[14px] font-medium tracking-[-0.01em] ${muted ? 'text-[#737373]' : 'text-[#0A0A0A]'}`}>
        {label}
      </p>
      <p className="mt-0.5 font-brand-mono text-[11px] uppercase tracking-[0.08em] text-[#737373]">{sub}</p>
    </div>
  )
}

// Points down on small screens, right on large ones.
function Arrow({ label, blocked = false }: { label?: string; blocked?: boolean }) {
  return (
    <div aria-hidden className="flex flex-col items-center justify-center gap-1 py-2 lg:px-1 lg:py-0">
      <svg viewBox="0 0 40 12" className="h-3 w-10 rotate-90 lg:rotate-0" fill="none">
        <path
          d="M2 6 H36"
          stroke={blocked ? '#D4D4D4' : '#0A0A0A'}
          strokeWidth="1.25"
          strokeDasharray={blocked ? '3 3' : undefined}
        />
        {blocked ? (
          <path d="M15 1 l8 10 M23 1 l-8 10" stroke="#0A0A0A" strokeWidth="1.5" />
        ) : (
          <path d="M31 2 L37 6 L31 10" stroke="#0A0A0A" strokeWidth="1.25" />
        )}
      </svg>
      {label && <span className="font-brand-mono text-[10.5px] uppercase tracking-[0.1em] text-[#737373]">{label}</span>}
    </div>
  )
}

function Lane({ children }: { children: ReactNode }) {
  return <div className="flex flex-col justify-center">{children}</div>
}

export default function Architecture() {
  return (
    <figure className="mt-10">
      <div className="grid items-stretch rounded-[16px] border border-[#E5E5E5] bg-white p-5 sm:p-8 lg:grid-cols-[minmax(0,180px)_auto_minmax(0,1fr)_auto_minmax(0,160px)]">
        <Lane>
          <Box label="Your applications" sub="Chat · APIs · tools" />
        </Lane>
        <Arrow label="Call" />

        {/* The perimeter: the only red on the figure. */}
        <div className="relative rounded-[14px] border border-dashed border-signal p-4 pt-9 sm:p-5 sm:pt-10">
          <p className="absolute left-4 top-3 font-brand-mono text-[11px] uppercase tracking-[0.14em] text-[#525252] sm:left-5">
            Your VPC or data center <span className="text-[#A1A1A1]">· customer GPUs</span>
          </p>
          <Box label="Enclave gateway" sub="OpenAI-compatible · Phase 1" />
          <div aria-hidden className="mx-auto h-5 w-px bg-[#0A0A0A]" />
          <ul className="grid gap-2 sm:grid-cols-2">
            <li>
              <Box label="GPU inference" sub="Qwen3 · gpt-oss · DeepSeek" />
            </li>
            <li>
              <Box label="KMS" sub="Your keys" />
            </li>
            <li>
              <Box label="Postgres" sub="Audit log · state" />
            </li>
            <li>
              <Box label="Retrieval and Ontos" sub="Tools, not the product" />
            </li>
          </ul>
        </div>

        <Arrow label="No path in" blocked />
        <Lane>
          <Box label="Enclave Labs" sub="No access" muted />
        </Lane>
      </div>
      <figcaption className="mt-4 max-w-[70ch] text-[14px] leading-[1.6] text-[#737373]">
        Applications call the Enclave gateway inside the customer VPC or data center. Inference runs on GPUs the
        customer owns. Retrieval and Ontos are tools. Enclave Labs sits outside the perimeter, with no access and kept
        out of the key policy.
      </figcaption>
    </figure>
  )
}
