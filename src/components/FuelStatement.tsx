import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import Fold from './Fold.tsx'
import { db } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { fmt, fuelBonus, fuelLeft } from '../game/shop.ts'
import { FUEL_PERIODS, fuelEntries, fuelStatement, periodRange, type FuelGroup, type FuelPeriod } from '../game/fuelLedger.ts'

// ⛽ Extrato do combustível (Dashboard): what filled and what emptied the tank in a period, like
// a bank statement. Opens on the last 30 days; any range can be picked. The closing balance of
// a period that ends today is the tank shown on the Início.

const dayMonth = (date: string) => `${date.slice(8, 10)}/${date.slice(5, 7)}`
const signed = (n: number) => `${n > 0 ? '+' : '−'}${fmt(Math.abs(n))}`

function Group({ group }: { group: FuelGroup }) {
  const cls = group.total > 0 ? 'fuel-in' : 'fuel-out'
  return (
    <details className="month-group">
      <summary><span className="summary-line"><span>{group.icon} {group.name}</span><span className={cls}>{signed(group.total)}</span></span></summary>
      {[...group.entries].reverse().map((e, i) => (
        <div key={i} className="fuel-entry"><span>{dayMonth(e.date)}{e.label && ` · ${e.label}`}</span><span>{signed(e.amount)}</span></div>
      ))}
    </details>
  )
}

export default function FuelStatement() {
  const [period, setPeriod] = useState<FuelPeriod | 'custom'>('last30')
  const [custom, setCustom] = useState<{ from: string; to: string } | null>(null)
  const data = useLiveQuery(async () => {
    const now = new Date()
    const [days, purchases, attempts, lessons] = await Promise.all([db.days.toArray(), db.purchases.toArray(), db.bossAttempts.toArray(), db.schoolLessons.toArray()])
    return { entries: fuelEntries(days, purchases, attempts, lessons, now), tank: fuelLeft(days, purchases, fuelBonus(days, purchases, attempts, lessons, now)), now }
  })
  if (!data) return null
  const { entries, tank, now } = data
  const today = localDate(now)
  const range = period === 'custom' && custom ? custom : periodRange(period === 'custom' ? 'last30' : period, now, entries)
  const s = fuelStatement(entries, range.from, range.to)
  const pickCustom = () => { setCustom(custom ?? periodRange('last30', now)); setPeriod('custom') }
  const setDate = (key: 'from' | 'to', value: string) => { if (value) setCustom({ ...range, [key]: value }) }

  return (
    <Fold title="⛽ Extrato do combustível" info="Tudo o que encheu e o que gastou o tanque: km do estudo, chefões, aduanas, gabaritos, rival, dias de hotel vencidos e as compras da lojinha. A conta sempre fecha: saldo no início + entradas − saídas = saldo no fim. Um período que termina hoje fecha com o combustível do Início. Pacotes comprados antes de uma baixa de preço aparecem pelo preço de hoje (a diferença voltou ao tanque).">
      <div className="chips fuel-periods">
        {FUEL_PERIODS.map((p) => (
          <button key={p.id} className="chip" aria-pressed={period === p.id} onClick={() => setPeriod(p.id)}>{p.label}</button>
        ))}
        <button className="chip" aria-pressed={period === 'custom'} onClick={pickCustom}>📅 Datas</button>
      </div>
      {period === 'custom' && (
        <div className="fuel-dates">
          <label>De <input type="date" value={range.from} max={range.to} onChange={(e) => setDate('from', e.target.value)} /></label>
          <label>Até <input type="date" value={range.to} min={range.from} max={today} onChange={(e) => setDate('to', e.target.value)} /></label>
        </div>
      )}
      <p className="muted fuel-range">{dayMonth(range.from)}/{range.from.slice(0, 4)} a {dayMonth(range.to)}/{range.to.slice(0, 4)}</p>
      <div className="fuel-ledger">
        <div><span>Saldo no início</span><span>{fmt(s.opening)} ⛽</span></div>
        <div className="fuel-in"><span>+ Entradas</span><span>{fmt(s.income)}</span></div>
        <div className="fuel-out"><span>− Saídas</span><span>{fmt(s.spending)}</span></div>
        <div className="fuel-total"><span>= Saldo no fim</span><span>{fmt(s.closing)} ⛽</span></div>
      </div>
      {range.to >= today && s.closing === tank && <p className="fuel-ok">✔️ Confere com o tanque</p>}
      {s.incomeGroups.length > 0 && <p className="vocab-label">Entradas</p>}
      {s.incomeGroups.map((g) => <Group key={g.kind} group={g} />)}
      {s.spendingGroups.length > 0 && <p className="vocab-label">Saídas</p>}
      {s.spendingGroups.map((g) => <Group key={g.kind} group={g} />)}
      {s.incomeGroups.length + s.spendingGroups.length === 0 && <p className="muted">Nenhum movimento neste período.</p>}
    </Fold>
  )
}
