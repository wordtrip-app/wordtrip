import { useState, type FormEvent, type ReactNode } from 'react'
import BlankAnswerPopup from './BlankAnswerPopup.tsx'

/**
 * For the answer forms of tests and exercises: "Responder" pressed with a field still empty asks
 * before the blank counts as wrong (docs/02). Going back puts the cursor in the empty field.
 * `popup` goes inside the form.
 */
export function useBlankGuard(text = 'Você não escreveu nada. Se continuar, a pergunta conta como errada.'): {
  guard: (e: FormEvent<HTMLFormElement>, submit: () => void) => void
  popup: ReactNode
} {
  const [asked, setAsked] = useState<{ submit: () => void; input: HTMLInputElement } | null>(null)
  return {
    guard: (e, submit) => {
      e.preventDefault()
      const input = [...e.currentTarget.querySelectorAll('input')].find((i) => !i.value.trim())
      if (input) setAsked({ submit, input })
      else submit()
    },
    popup: asked && (
      <BlankAnswerPopup title="Pergunta não respondida" backLabel="Voltar à pergunta" text={text} confirmLabel="Continuar sem responder"
        onConfirm={() => { setAsked(null); asked.submit() }}
        onBack={() => { setAsked(null); asked.input.focus() }} />
    ),
  }
}
