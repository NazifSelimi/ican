import { culturalNight } from '../../content/culturalNight'
import { ActivityCard } from './ActivityCard'
import { TicketSection } from './TicketSection'
import proPeaceLogo from '../../assets/partners/propeace.png'
import oyaLogo from '../../assets/partners/oya.png'
import styles from './CulturalNight.module.css'

/*
 * /cultural-night — the Intercultural Night event page.
 * Originally a standalone HTML page made by youth from the Peace Camp,
 * rebuilt here as React components in iCan's brand colours.
 */
export function CulturalNightPage() {
  const { marquee } = culturalNight
  // Repeat the marquee text twice so the scrolling loop has no gap.
  const marqueeText = marquee.join(' • ') + ' • '

  return (
    <div className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.gridOverlay} aria-hidden="true" />

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      {/* ---------- HERO ---------- */}
      <section className={styles.hero}>
        <p className={styles.tag}>
          <time dateTime={culturalNight.startsAt}>{culturalNight.dateLabel}</time> • {culturalNight.timeLabel} • {culturalNight.place}
        </p>
        <h1 className={styles.title}>
          Intercultural <span>Night.</span>
        </h1>
        <p className={styles.intro}>{culturalNight.intro}</p>
        <p className={styles.dressCode}>{culturalNight.dressCode}</p>
        <div className={styles.heroActions}>
          <a href="#ticket" className={styles.primaryBtn}>
            Get your free ticket
          </a>
          <a href="#activities" className={styles.ghostBtn}>
            See what’s on
          </a>
        </div>
      </section>

      {/* ---------- ACTIVITIES ---------- */}
      <section className={styles.section} id="activities">
        <h2 className={styles.sectionTitle}>What’s happening that night</h2>
        <p className={styles.sectionSubtitle}>Games, live music, quizzes and traditional food & snacks waiting for you. Tap “More info” for details.</p>
        <ul className={styles.cards}>
          {culturalNight.activities.map((activity, i) => (
            <ActivityCard key={activity.title} activity={activity} number={i + 1} />
          ))}
        </ul>
      </section>

      <TicketSection />

      {/* ---------- ORGANISERS & SUPPORTERS ---------- */}
      <section className={styles.section}>
        <div className={styles.supporters}>
          <p className={styles.supportersText}>{culturalNight.organisers}</p>
          <p className={styles.supportedBy}>Supported by</p>
          <div className={styles.logos}>
            <img src={proPeaceLogo} alt="ProPeace" />
            <img src={oyaLogo} alt="Organized Youth Association (OYA)" />
          </div>
        </div>
      </section>
    </div>
  )
}
