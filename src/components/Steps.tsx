/** ‹ anterior · 2 de 9 · próximo ›, under a picture of a collection open big (moving is in swipe.ts). */
export function Steps({ index, total, move, next = 'próximo' }: { index: number; total: number; move: (step: number) => void; next?: string }) {
  if (total < 2) return null
  return (
    <div className="album-steps">
      <button type="button" className="link-button" onClick={() => move(-1)}>‹ anterior</button>
      <span>{index + 1} de {total}</span>
      <button type="button" className="link-button" onClick={() => move(1)}>{next} ›</button>
    </div>
  )
}
