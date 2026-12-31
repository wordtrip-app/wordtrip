import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useNewLook } from '../release.ts'

/** A screen that comes out with the release (release.ts); until then, back to Ajustes. */
export default function NewLookOnly({ children }: { children: ReactNode }) {
  return useNewLook() ? <>{children}</> : <Navigate to="/ajustes" replace />
}
