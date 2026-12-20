import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useDevMode } from '../dev.ts'

/** A screen still being built: open only in developer mode; otherwise back to Ajustes. */
export default function DevOnly({ children }: { children: ReactNode }) {
  return useDevMode() ? <>{children}</> : <Navigate to="/ajustes" replace />
}
