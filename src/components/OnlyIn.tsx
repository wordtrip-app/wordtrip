import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LanguageCode } from '../content/types.ts'
import { COURSE, LANGUAGE } from '../language.ts'

/**
 * A page whose content exists only in some courses for now (the Autoescola trails, the shop…): in
 * the others it says so, instead of teaching words of another language in the middle of the trip.
 */
export default function OnlyIn({ courses, title, children }: { courses: LanguageCode[]; title: string; children: ReactNode }) {
  if (courses.includes(LANGUAGE)) return <>{children}</>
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
