import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { COURSE, isSpanish } from '../language.ts'

/**
 * A page whose content exists only in English for now (the Autoescola trails, the shop…): in the
 * other courses it says so, instead of teaching English words in the middle of the Spanish trip.
 */
export default function EnglishOnly({ title, children }: { title: string; children: ReactNode }) {
  if (!isSpanish) return <>{children}</>
  return (
    <section className="screen">
      <h1 className="page-title">{title}</h1>
      <div className="card">
        <h2>🚧 Em preparo</h2>
        <p>Esta parte ainda não existe no curso de {COURSE.name}. Ela chega depois das primeiras cidades, com a mesma cara e conteúdo novo.</p>
        <Link className="button" to="/">Voltar ao início</Link>
      </div>
    </section>
  )
}
