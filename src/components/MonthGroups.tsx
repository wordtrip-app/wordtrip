import type { ReactNode } from 'react'
import { newestFirst } from './newestFirst.ts'

/** Items grouped by month, newest month first and newest item first inside each month. */
function groupByMonth<T>(items: T[], dateOf: (item: T) => Date | undefined): { key: string; label: string; items: T[] }[] {
  const groups = new Map<string, T[]>()
  for (const item of newestFirst(items, dateOf)) {
    const d = dateOf(item)!
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    groups.set(key, [...(groups.get(key) ?? []), item])
  }
  return [...groups].map(([key, list]) => {
    const label = dateOf(list[0])!.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
    return { key, label: label.charAt(0).toUpperCase() + label.slice(1), items: list }
  })
}

/**
 * A folding list split by month (the newest month starts open), so a long collection of
 * postcards or conquests opens a dozen months at most instead of everything at once.
 * `grid`: the class of the box around the items of a month.
 */
export default function MonthGroups<T>({ items, dateOf, render, grid }: { items: T[]; dateOf: (item: T) => Date | undefined; render: (item: T) => ReactNode; grid?: string }) {
  return (
    <div className="month-groups">
      {groupByMonth(items, dateOf).map((g, i) => (
        <details key={g.key} className="month-group" open={i === 0}>
          <summary>{g.label} <span className="muted">({g.items.length})</span></summary>
          {grid ? <div className={grid}>{g.items.map(render)}</div> : g.items.map(render)}
        </details>
      ))}
    </div>
  )
}
