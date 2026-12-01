/*
 * SITE CONTENT — all the words on the website live here.
 *
 * Want to change a heading, add a program or fix the opening hours?
 * Edit this file only; the pages read from it automatically.
 *
 * TODO(iCan team): replace everything marked "PLACEHOLDER" with real details.
 */

import { initiatives } from './initiatives'

// ---------- Types ----------
// TypeScript "types" describe the shape of our data. If you forget a field
// or misspell one, the editor will underline it in red before you even run the site.

export type BrandColor = 'lime' | 'orange' | 'navy' | 'blue' | 'yellow'

export type IconName =
  | 'online-learning'
  | 'team'
  | 'idea'
  | 'mindset'
  | 'community'
  | 'partnership'
  | 'video-lesson'
  | 'email'
  | 'global'
  | 'chat'
  | 'join'
  | 'lightbulb'
  | 'secure'
  | 'network'

export interface NavLink {
  label: string
  to: string
  children?: NavLink[] // optional sub-menu (shown as a dropdown)
}

export interface Feature {
  icon: IconName
  title: string
  text: string
  badge?: string // optional small label, e.g. "Coming soon"
}

export type ProgramCategory = 'Study' | 'Mentoring' | 'Courses'

export interface Program {
  id: string
  title: string
  category: ProgramCategory
  color: BrandColor
  icon: IconName
  summary: string
  schedule: string
  audience: string
  website?: { label: string; href: string } // optional link to an outside site
  comingSoon?: boolean // the "?" means this field is optional
}

export interface Partner {
  name: string
  short: string
  text: string
  href: string
  instagram: string
  facebook: string
}

export interface OpeningHours {
  days: string
  hours: string
}

// ---------- Content ----------

export const site = {
  name: 'iCan',
  tagline: 'A youth resource center in Gostivar. A place to study, learn and grow.',

  nav: [
    { label: 'Home', to: '/' },
    { label: 'Programs', to: '/programs' },
    {
      label: 'Initiatives',
      to: '/initiatives',
      // The dropdown lists every initiative from src/content/initiatives.ts
      children: [
        { label: 'All youth initiatives', to: '/initiatives' },
        ...initiatives.map((i) => ({ label: i.title, to: i.to })),
      ],
    },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ] satisfies NavLink[],

  // Contact details. Leave email or phone as '' and they are simply not shown.
  contact: {
    address: 'JNA b.b., Gostivar 1230',
    mapUrl: 'https://share.google/bqw7NxhKJBFc1J1SG',
    email: '', // TODO(iCan team): add the public email address
    phone: '', // TODO(iCan team): add the public phone number
    social: [
      { label: 'Instagram', href: 'https://www.instagram.com/ican.yrc/' },
      { label: 'Facebook', href: 'https://www.facebook.com/ican.yrc' },
    ],
  },

  // Opening hours (same as on Google Maps)
  hours: [
    { days: 'Monday – Friday', hours: '08:00 – 00:00' },
    { days: 'Saturday – Sunday', hours: 'Closed' },
  ] satisfies OpeningHours[],
}

export const home = {
  hero: {
    eyebrow: 'Youth resource center',
    title: 'Every big goal starts with two words: I can.',
    text: 'iCan is a youth resource center in Gostivar: an open, friendly space where students and young people come to study, get support and build the skills they need for what comes next.',
    primaryCta: { label: 'Explore programs', to: '/programs' },
    secondaryCta: { label: 'Plan a visit', to: '/contact' },
  },

  intro: {
    eyebrow: 'Why iCan',
    title: 'Studying is better together',
    text: 'Some days you need total quiet. Other days you need someone to explain it one more time. At iCan you get both: a calm place to focus, friends at the next desk, and people who have been exactly where you are.',
    points: [
      'Free study space with Wi-Fi, open to everyone',
      'Bring your classmates, or meet new ones here',
      'Help when you get stuck, from students who have been there',
    ],
  },

  features: [
    {
      icon: 'online-learning',
      title: 'Study space',
      text: 'A calm, bright room with desks, Wi-Fi and power. Come for an hour or stay all day.',
    },
    {
      icon: 'community',
      title: 'Study with your people',
      text: 'Revise with friends, form a group before exams, or just enjoy not studying alone.',
    },
    {
      icon: 'team',
      title: 'Peer-to-peer mentoring',
      text: 'Students helping students. Sign up to get mentored, or to mentor someone in a subject you know well.',
      badge: 'Coming soon',
    },
    {
      icon: 'global',
      title: 'Youth initiatives',
      text: 'Events organised by young people, like the Intercultural Night. Got an idea for your community? Bring it to us.',
    },
  ] satisfies Feature[],

  // Groups who already study at iCan. Shown as tags on the home page.
  groups: {
    eyebrow: 'Who studies here',
    title: 'Every field has a seat at iCan',
    text: 'On any given day you will find architecture students working on projects, computer science students debugging side by side and medical students quizzing each other before exams. Whatever you study, you will feel at home.',
    tags: [
      'Architecture students',
      'Computer science students',
      'Medical students',
      'High-school students',
      'And many more',
    ],
  },

  // Youth organisations iCan works with. Shown on the home page with their logos.
  network: {
    eyebrow: 'Our network',
    title: 'Part of Gostivar’s youth community',
    text: 'iCan works hand in hand with local youth organisations, so young people who walk in can also find projects, volunteering and new friends.',
    partners: [
      {
        name: 'Organized Youth Association',
        short: 'OYA',
        text: 'Encourages youth participation, activism and volunteering, from the environment and digitalisation to health and youth rights.',
        href: 'https://oya.com.mk',
        instagram: 'https://www.instagram.com/oyaagv/',
        facebook: 'https://www.facebook.com/OrganizedYouthAssociation',
      },
      {
        name: 'Center for Youth Education and Mediation',
        short: 'CYEM',
        text: 'Works on youth education, civic engagement and the environment, with research and projects in Gostivar.',
        href: 'https://cyem.org',
        instagram: 'https://www.instagram.com/cyem_macedonia/',
        facebook: 'https://www.facebook.com/cyem.macedonia',
      },
    ] satisfies Partner[],
  },

  steps: [
    {
      title: 'Come by',
      text: 'Walk in during opening hours. No appointment needed for the study space.',
    },
    {
      title: 'Check in at the desk',
      text: 'Say hi and sign in so we know who is here. (Digital check-in is coming soon.)',
    },
    {
      title: 'Learn your way',
      text: 'Study on your own, team up with friends, or find someone from your field to revise with.',
    },
  ],

  quote: {
    text: 'Two small words can change what you believe about yourself.',
    author: 'The iCan team',
  },

  faq: [
    {
      q: 'Who can come to iCan?',
      a: 'Anyone who wants a good place to learn. University students from every faculty, high-school students and lifelong learners all study here.',
    },
    {
      q: 'Does it cost anything?',
      a: 'No, using the study space is free.',
    },
    {
      q: 'Can I come with my friends or study group?',
      a: 'Of course! Plenty of groups study here together. Just be considerate of people who need quiet.',
    },
    {
      q: 'How does peer-to-peer mentoring work?',
      a: 'It is coming soon. Students will be able to register as a mentor in subjects they are good at, or ask for a mentor in subjects they find hard. Follow us to hear when sign-ups open.',
    },
  ],
}

export const programs: Program[] = [
  {
    id: 'open-study',
    title: 'Open Study Space',
    category: 'Study',
    color: 'blue',
    icon: 'online-learning',
    summary: 'Drop in, find a desk and get focused work done in a quiet, friendly room. Free for everyone.',
    schedule: 'Every day during opening hours',
    audience: 'Everyone',
  },
  {
    id: 'study-groups',
    title: 'Study Groups',
    category: 'Study',
    color: 'lime',
    icon: 'community',
    summary: 'Architecture, computer science, medicine and more. Bring your group or find people from your field to revise with.',
    schedule: 'Whenever you like',
    audience: 'Students from every faculty',
  },
  {
    id: 'peer-mentoring',
    title: 'Peer-to-peer Mentoring',
    category: 'Mentoring',
    color: 'orange',
    icon: 'team',
    summary: 'Register to mentor others in a subject you are strong in, or get matched with a mentor for one you find hard.',
    schedule: 'Sign-ups opening soon',
    audience: 'Students who want to help or be helped',
    comingSoon: true,
  },
  {
    id: 'digital-school',
    title: 'Digital School Courses',
    category: 'Courses',
    color: 'yellow',
    icon: 'video-lesson',
    summary: 'Technology and programming courses for children and teenagers, run by Digital School in the iCan space.',
    schedule: 'See Digital School for schedules',
    audience: 'Kids & teens',
    website: { label: 'Visit digitalschool.com.mk', href: 'https://digitalschool.com.mk' },
  },
]

export const about = {
  title: 'We believe everyone can.',
  intro:
    'iCan is a youth resource center in Gostivar. It started with a simple idea: when young people have a good place to learn and someone who believes in them, they achieve far more than they expect.',
  mission: {
    title: 'Our mission',
    text: 'To give students and young people a welcoming space, practical support and a community that helps them reach their goals — whatever those goals are.',
  },
  values: [
    { title: 'Open to all', text: 'Everyone is welcome, whatever their background or level.', color: 'blue' },
    { title: 'Learning by doing', text: 'We focus on practical skills you can use right away.', color: 'lime' },
    { title: 'Support, not pressure', text: 'We help you move forward at your own pace.', color: 'yellow' },
    { title: 'Stronger together', text: 'A community that shares knowledge grows faster.', color: 'orange' },
  ] satisfies { title: string; text: string; color: BrandColor }[],
}
