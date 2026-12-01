import { home } from '../content/site'
import { useSiteContent } from '../content/live'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { SectionHeading } from '../components/SectionHeading'
import { BrandPhoto } from '../components/BrandPhoto'
import { CtaBand } from '../components/CtaBand'
import classroom from '../assets/illustrations/classroom.svg'
import studentsPhoto from '../assets/photos/students-together.jpg'
import oyaLogo from '../assets/partners/oya.png'
import cyemLogo from '../assets/partners/cyem.jpg'
import styles from './HomePage.module.css'

// Logos for the partners listed in home.network (matched by their short name).
const partnerLogos: Record<string, string> = { OYA: oyaLogo, CYEM: cyemLogo }

export function HomePage() {
  const { hero, intro, features, groups, network, steps, quote } = home
  const { faq } = useSiteContent() // edited in /admin

  return (
    <>
      {/* ---------- HERO: recreates the brandbook cover ---------- */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>{hero.eyebrow}</p>
            <h1 className={styles.heroTitle}>{hero.title}</h1>
            <p className={styles.heroText}>{hero.text}</p>
            <div className={styles.heroActions}>
              <Button to={hero.primaryCta.to}>{hero.primaryCta.label}</Button>
              <Button to={hero.secondaryCta.to} variant="secondary">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- INTRO ---------- */}
      <section className={styles.section}>
        <div className={`container ${styles.split}`}>
          <img src={classroom} alt="Illustration of students studying together at a table" className={styles.illustration} />
          <div>
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title}>
              <p>{intro.text}</p>
            </SectionHeading>
            <ul className={styles.checklist}>
              {intro.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- WHAT WE OFFER ---------- */}
      <section className={`${styles.section} ${styles.soft}`}>
        <div className="container">
          <SectionHeading eyebrow="What we offer" title="Everything you need to keep moving forward" align="center">
            <p>Whether you need a quiet desk for an afternoon or a study buddy for the whole semester, there is a place for you here.</p>
          </SectionHeading>

          <ul className={styles.features}>
            {features.map((f) => (
              <li key={f.title} className={styles.feature}>
                {/* && means: only render the badge if this feature has one */}
                {f.badge && <span className={styles.badge}>{f.badge}</span>}
                <Icon name={f.icon} size={64} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- WHO STUDIES HERE ---------- */}
      <section className={styles.section}>
        <div className="container">
          <SectionHeading eyebrow={groups.eyebrow} title={groups.title} align="center">
            <p>{groups.text}</p>
          </SectionHeading>
          <ul className={styles.tags}>
            {groups.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- OUR NETWORK (partner youth organisations) ---------- */}
      <section className={styles.networkWrap}>
        <div className="container">
          <SectionHeading eyebrow={network.eyebrow} title={network.title} align="center">
            <p>{network.text}</p>
          </SectionHeading>
          <ul className={styles.network}>
            {network.partners.map((p) => (
              <li key={p.short} className={styles.networkCard}>
                <div className={styles.networkLogo}>
                  <img src={partnerLogos[p.short]} alt={`${p.name} (${p.short}) logo`} />
                </div>
                <h3>
                  {p.name} <span>({p.short})</span>
                </h3>
                <p>{p.text}</p>
                <ul className={styles.networkLinks} aria-label={`${p.short} online`}>
                  <li>
                    <a href={p.href} target="_blank" rel="noreferrer">
                      {new URL(p.href).hostname} ↗
                    </a>
                  </li>
                  <li>
                    <a href={p.instagram} target="_blank" rel="noreferrer">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href={p.facebook} target="_blank" rel="noreferrer">
                      Facebook
                    </a>
                  </li>
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className={styles.section}>
        <div className="container">
          <SectionHeading eyebrow="How it works" title="Your first visit in three steps" />
          <ol className={styles.steps}>
            {steps.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  <span>{i + 1}</span>
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- PHOTO + QUOTE ---------- */}
      <section className={styles.section}>
        <div className={`container ${styles.photoQuote}`}>
          {/* focus is on the left of this photo, so the logo goes top-right (brandbook p.6) */}
          <BrandPhoto
            src={studentsPhoto}
            alt="A group of students laughing while studying together"
            logoCorner="top-right"
            className={styles.photo}
          />
          <blockquote className={styles.quote}>
            <p>“{quote.text}”</p>
            <footer>— {quote.author}</footer>
          </blockquote>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className={`${styles.section} ${styles.soft}`}>
        <div className={`container ${styles.faqWrap}`}>
          <SectionHeading eyebrow="Questions" title="Good to know">
            <p>Can’t find your answer? Send us a message — we reply quickly.</p>
          </SectionHeading>
          {/* <details> gives us an accessible open/close panel with zero JavaScript */}
          <div className={styles.faq}>
            {faq.map((item) => (
              <details key={item.q} className={styles.faqItem}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
