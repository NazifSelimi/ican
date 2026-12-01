import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { api } from '../lib/api'
import { home, programs as builtInPrograms, site, type BrandColor, type IconName, type NavLink, type OpeningHours, type Program, type ProgramCategory } from './site'
import { initiatives as builtInInitiatives, type Initiative } from './initiatives'

/*
 * LIVE CONTENT — the parts of the website that admins edit in /admin.
 *
 * The site starts with the built-in copy (from the files in src/content),
 * so pages are never empty. Then it asks the API for the latest version and
 * swaps it in. If the API can't be reached, the built-in copy simply stays.
 *
 * Any component can read it with:  const { programs } = useSiteContent()
 */

export interface Faq {
  q: string
  a: string
}

export interface Contact {
  address: string
  mapUrl: string
  email: string
  phone: string
  social: { label: string; href: string }[]
}

interface SiteContent {
  programs: Program[]
  initiatives: Initiative[]
  faq: Faq[]
  contact: Contact
  hours: OpeningHours[]
  nav: NavLink[]
}

// ---- What the API sends (snake_case, straight from the database) ----
interface ApiProgram {
  slug: string
  title: string
  category: ProgramCategory
  color: BrandColor
  icon: IconName
  summary: string
  schedule: string | null
  audience: string | null
  website_label: string | null
  website_url: string | null
  coming_soon: boolean
}

interface ApiInitiative {
  slug: string
  title: string
  by: string | null
  summary: string
  when_label: string | null
  link: string | null
  color: BrandColor
}

interface ApiContent {
  programs: ApiProgram[]
  initiatives: ApiInitiative[]
  faqs: { question: string; answer: string }[]
  contact: Contact | null
  hours: OpeningHours[] | null
}

// ---- Turn API data into the shapes the pages already use ----
function toProgram(p: ApiProgram): Program {
  return {
    id: p.slug,
    title: p.title,
    category: p.category,
    color: p.color,
    icon: p.icon,
    summary: p.summary,
    schedule: p.schedule ?? '',
    audience: p.audience ?? '',
    comingSoon: p.coming_soon,
    website: p.website_url ? { label: p.website_label || p.website_url, href: p.website_url } : undefined,
  }
}

function toInitiative(i: ApiInitiative): Initiative {
  return { slug: i.slug, title: i.title, by: i.by ?? '', summary: i.summary, when: i.when_label ?? '', to: i.link ?? '', color: i.color }
}

/** The menu, with the Initiatives dropdown listing the current initiatives. */
function buildNav(initiatives: Initiative[]): NavLink[] {
  return site.nav.map((link) =>
    link.to === '/initiatives'
      ? {
          ...link,
          children: [
            { label: 'All youth initiatives', to: '/initiatives' },
            ...initiatives.filter((i) => i.to.startsWith('/')).map((i) => ({ label: i.title, to: i.to })),
          ],
        }
      : link,
  )
}

const builtIn: SiteContent = {
  programs: builtInPrograms,
  initiatives: builtInInitiatives,
  faq: home.faq,
  contact: site.contact,
  hours: site.hours,
  nav: buildNav(builtInInitiatives),
}

const SiteContentContext = createContext<SiteContent>(builtIn)

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(builtIn)

  useEffect(() => {
    api<ApiContent>('/content')
      .then((data) => {
        const initiatives = data.initiatives.map(toInitiative)
        setContent({
          programs: data.programs.map(toProgram),
          initiatives,
          faq: data.faqs.map((f) => ({ q: f.question, a: f.answer })),
          contact: data.contact ?? site.contact,
          hours: data.hours ?? site.hours,
          nav: buildNav(initiatives),
        })
      })
      .catch(() => {
        // Keep the built-in content. The site still works, just without the latest edits.
      })
  }, [])

  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components -- a hook belongs next to its provider
export function useSiteContent() {
  return useContext(SiteContentContext)
}
