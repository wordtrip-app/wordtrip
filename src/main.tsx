import './index.css'
import { loadCourse } from './content/course.ts'
import { applyTheme, getTheme } from './theme.ts'

// The app in two steps: first the content of the language in use, then the screens, which read it as
// soon as they are imported. If either fails, index.html offers to refresh the app.
applyTheme(getTheme())
void loadCourse().then(() => import('./start.tsx'))
