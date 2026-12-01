import { Route, Routes } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout'
import { HomePage } from './pages/HomePage'
import { ProgramsPage } from './pages/ProgramsPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { InitiativesPage } from './pages/InitiativesPage'
import { CulturalNightPage } from './pages/cultural-night/CulturalNightPage'

/*
 * ROUTES — which page shows for which URL.
 *
 * To add a page:
 *   1. create src/pages/MyPage.tsx
 *   2. add a <Route path="/my-page" element={<MyPage />} /> below
 *   3. (optional) add it to `nav` in src/content/site.ts so it shows in the menu
 *
 * The attendance feature will be added here later, e.g. path="/attendance".
 */
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="programs" element={<ProgramsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="initiatives" element={<InitiativesPage />} />
        <Route path="cultural-night" element={<CulturalNightPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
