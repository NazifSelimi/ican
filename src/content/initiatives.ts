/*
 * YOUTH INITIATIVES — projects that young people run at iCan.
 *
 * To add a new initiative:
 *   1. add an object to the `initiatives` list below
 *   2. if it has its own page, create it and add a <Route> in src/App.tsx
 * It then shows up on /initiatives and in the "Initiatives" menu automatically.
 */
import type { BrandColor } from './site'
import { culturalNight } from './culturalNight'

export interface Initiative {
  slug: string
  title: string
  by: string // who runs it
  summary: string
  when: string
  to: string // the page with all the details
  color: BrandColor
}

export const initiatives: Initiative[] = [
  {
    slug: 'cultural-night',
    title: culturalNight.title,
    by: 'Youth from the Peace Camp',
    summary:
      'An evening of games, live music, quizzes and traditional food, where young people from every community meet and share their cultures.',
    when: `${culturalNight.dateLabel} · ${culturalNight.timeLabel}`,
    to: '/cultural-night',
    color: 'blue',
  },
]

export const initiativesPage = {
  eyebrow: 'Youth initiatives',
  title: 'Ideas by young people, brought to life at iCan',
  intro:
    'iCan is more than a place to study. Young people use our space to organise events and projects for their community, and we help them make it happen.',
  comingSoon: {
    title: 'More initiatives on the way',
    text: 'The next youth-led project is being planned right now. Check back soon.',
  },
  cta: {
    title: 'Got an idea for your community?',
    text: 'Bring it to iCan. We can help with space, planning and getting the word out.',
  },
}
