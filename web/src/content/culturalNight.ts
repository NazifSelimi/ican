/*
 * INTERCULTURAL NIGHT — content for the /cultural-night page.
 * An initiative by young people from the Peace Camp, hosted at iCan.
 *
 * Edit the words here; the page (src/pages/CulturalNightPage.tsx) reads from this file.
 */
import type { BrandColor } from './site'

export interface EventActivity {
  tag: string
  title: string
  text: string
  details: string
  color: BrandColor
}

export const culturalNight = {
  title: 'Intercultural Night',
  // ISO date so the code can compare it with "today" (e.g. to hide the banner after the event)
  startsAt: '2026-12-05T18:00:00',
  dateLabel: 'Saturday, 5 December 2026',
  timeLabel: '18:00',
  place: 'iCan, Gostivar',

  intro:
    'An interactive evening for youth to connect, play games, enjoy live music and share traditional dishes from our communities. Zero judgment, just good vibes.',
  dressCode: 'Optional dress code: if you want, wear traditional clothes from your culture!',

  marquee: ['Intercultural Night', '05.12.2026', 'iCan Gostivar', 'Live music', 'Traditional food', 'Kahoot & games'],

  activities: [
    {
      tag: 'Game',
      title: 'Guess the Flag',
      text: 'Test your knowledge with our flag card challenge. Match flags, learn fun facts and team up with new friends.',
      details: 'Fast-paced flag card rounds open to everyone. Jump in anytime during the evening.',
      color: 'lime',
    },
    {
      tag: 'Quiz',
      title: 'Kahoot Quizzes',
      text: 'Grab your phone and jump into live Kahoot trivia on cultures, music, traditions and general fun facts.',
      details: 'Play solo or pair up with someone next to you for friendly competition and bragging rights.',
      color: 'blue',
    },
    {
      tag: 'Games',
      title: 'Board Game Stations',
      text: 'Pull up a chair at our game tables featuring Tablla, Oksan and classic card games all night.',
      details: 'Game stations stay open the whole night so you can relax, play and talk at your own pace.',
      color: 'orange',
    },
    {
      tag: 'Music',
      title: 'Live Band & Traditional Music',
      text: 'A live performance by Rejan & friends, plus traditional music celebrating all of our cultures.',
      details: 'Live instruments, familiar songs and traditional rhythms bringing the whole room together.',
      color: 'yellow',
    },
    {
      tag: 'Food',
      title: 'Traditional Foods',
      text: 'Taste homemade specialties: Fli, Hallvë, Sheqerpare, Mekica, Bakërdan, Keser, Ajvar, Baklava, Turshia and Piperki so urda.',
      details: 'Made and shared by our team and guests. Feel free to bring a traditional dish of your own too!',
      color: 'lime',
    },
    {
      tag: 'Snacks & vibe',
      title: 'Snacks & Culture',
      text: 'Snack on Stobi Flips, Kviki, sunflower seeds, Russian salad and Golden Eagle, surrounded by flags and souvenirs.',
      details: 'Decorated with Macedonian, Albanian and Turkish flags, cultural souvenirs and traditional outfits.',
      color: 'blue',
    },
  ] satisfies EventActivity[],

  cultures: ['Macedonian', 'Albanian', 'Turkish', 'Roma', 'Serbian', 'Bosniak', 'Vlach', 'Other', 'Prefer not to say'],
  attendanceOptions: ['100% coming', 'Maybe / not sure'],

  organisers:
    'Intercultural Night is an initiative by young people from the Peace Camp, part of our work on youth peacebuilding and wellbeing.',
}
