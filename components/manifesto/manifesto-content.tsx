import Opening from './sections/opening'
import Problem from './sections/problem'
import Beliefs from './sections/beliefs'
import Building from './sections/building'
import Shipping from './sections/shipping'
import Join from './sections/join'
import Signature from './sections/signature'
import ManifestoRail from './sections/rail'

/**
 * The manifesto reads as a letter from the founder, not a second home page: one reading column
 * (~64ch) left-aligned on the 1240 grid, sections marked I–V by numeral and hairline, evidence in
 * footnotes, and a signature at the end. No product visuals, no bands, nothing that loops. On lg+
 * a sticky rail in the right margin lists the sections and marks the one being read.
 */
export default function ManifestoContent() {
  return (
    <article className="relative mx-auto max-w-[1240px] px-5 pb-28 pt-[132px] sm:px-10 sm:pb-36 sm:pt-[156px]">
      <Opening />
      <div className="lg:grid lg:grid-cols-[minmax(0,680px)_1fr] lg:gap-x-16">
        <div className="max-w-[680px]">
          <Problem />
          <Beliefs />
          <Building />
          <Shipping />
          <Join />
          <Signature />
        </div>
        <ManifestoRail />
      </div>
    </article>
  )
}
