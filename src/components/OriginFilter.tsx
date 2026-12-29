import { useState } from 'react'
import { groupOf, ORIGIN_GROUPS, type OriginTag } from '../study/customRound.ts'
import { byOrigin, originLabel, shopShelves, toggled } from '../study/originLabels.ts'

/**
 * The buttons of the origin filter (🔁 Revisões and the 🎧 Ditado's free practice). The shop starts
 * with its shelves only: the packs stay folded inside the chosen ones, so new packs never make the
 * screen longer.
 */
export default function OriginFilter({ origins, picked, disabled, count, onChange }: {
  /** The origins with cards already seen. */
  origins: OriginTag[]
  picked: OriginTag[]
  disabled: boolean
  /** Cards that pass with only this origin and the other filters. */
  count: (tag: OriginTag) => number
  onChange: (picked: OriginTag[]) => void
}) {
  const [open, setOpen] = useState<string | null>(null)
  const isOn = (tag: OriginTag) => !disabled && picked.includes(tag)
  const without = (tags: OriginTag[]) => picked.filter((t) => !tags.includes(t))
  /** Everything chosen → nothing; anything less → everything. */
  const all = (tags: OriginTag[]) => onChange(tags.every((t) => picked.includes(t)) ? without(tags) : [...without(tags), ...tags])
  const chip = (tag: OriginTag, off = false) => (
    <button key={tag} type="button" className={`chip${off ? ' chip-out' : ''}`} disabled={disabled} aria-pressed={isOn(tag)} onClick={() => onChange(toggled(picked, tag))}>
      {originLabel(tag)} <small className="muted">{count(tag)}</small>
    </button>
  )
  const others = ORIGIN_GROUPS.filter((g) => g !== 'shop').flatMap((g) => origins.filter((o) => groupOf(o) === g).sort(byOrigin))
  const shelves = shopShelves(origins)
  const shop = shelves.flatMap((s) => s.tags)
  const chosen = (tags: OriginTag[]) => tags.filter(isOn).length
  const unfolded = disabled ? [] : shelves.filter((s) => chosen(s.tags) > 0 || open === s.shelf)

  return (
    <>
      {others.length > 0 && <div className="chips">{others.map((o) => chip(o))}</div>}
      {shop.length > 0 && (
        <div className="shop-filter">
          <div className="row-between">
            <strong>🏪 Lojinha</strong>
            <button type="button" className="chip" disabled={disabled} aria-pressed={chosen(shop) === shop.length} onClick={() => all(shop)}>Todos{chosen(shop) === shop.length && ' ✓'}</button>
          </div>
          <div className="chips">
            {shelves.map((s) => {
              const n = chosen(s.tags)
              const full = n === s.tags.length
              return (
                <button key={s.shelf} type="button" className={`chip${n && !full ? ' chip-part' : ''}`} disabled={disabled} aria-pressed={full} onClick={() => all(s.tags)}>
                  {s.icon} {s.name}{full ? ' ✓' : n ? ` ${n}/${s.tags.length}` : ''}
                </button>
              )
            })}
          </div>
          {!unfolded.length && <p className="muted small-note">Toque numa prateleira para escolher todos os pacotes dela. Depois dá para tirar os que não quiser.</p>}
          {unfolded.map((s) => (
            <div key={s.shelf} className="shelf-fold">
              <button type="button" className="shelf-fold-title" aria-expanded={open === s.shelf} onClick={() => setOpen(open === s.shelf ? null : s.shelf)}>
                <strong>{s.icon} {s.name}</strong>
                <span className="muted">{chosen(s.tags)} de {s.tags.length} {open === s.shelf ? '▴' : '▾'}</span>
              </button>
              {open === s.shelf && (
                <>
                  <div className="chips">{s.tags.map((t) => chip(t, chosen(s.tags) > 0 && !isOn(t)))}</div>
                  {chosen(s.tags) > 0 && <button type="button" className="link-button small-note" onClick={() => onChange(without(s.tags))}>Tirar todos desta prateleira</button>}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  )
}
