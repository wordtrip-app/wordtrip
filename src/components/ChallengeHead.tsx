// The title of a trail challenge, the same in every trail, in three lines:
//   🕐 Desafio 1                    (challenge icon, grey label)
//   🥇 Presente simples             (medal or 🔒 in the same column, subject in bold)
//      vencido · melhor nota 100%   (small grey detail)
// Goes inside the challenge's <summary>.

export default function ChallengeHead({ icon, label, medal, title, detail }: { icon: string; label: string; medal?: string; title: string; detail?: string }) {
  return (
    <span className="challenge-head">
      <span className="challenge-icon" aria-hidden="true">{icon}</span>
      <span className="challenge-label">{label}</span>
      <span className="challenge-medal" aria-hidden="true">{medal}</span>
      <strong className="challenge-title">{title}</strong>
      {detail && <span className="challenge-detail">{detail}</span>}
    </span>
  )
}
