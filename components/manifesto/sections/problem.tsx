import { SECTIONS, problem } from '../data'
import { LetterSection, prose } from './letter'

export default function Problem() {
  return (
    <LetterSection {...SECTIONS.problem}>
      <div className={`space-y-6 ${prose}`}>
        {problem.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </LetterSection>
  )
}
