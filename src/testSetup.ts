import { vi } from 'vitest'

// The app loads the course before its screens (main.tsx). A test imports what it needs directly, so
// the course is loaded the first time something asks for it, in the language that the test chose.
vi.mock('./content/course.ts', async (importOriginal) => {
  const original = await importOriginal<typeof import('./content/course.ts')>()
  await original.loadCourse()
  return original
})
