import { Link } from 'react-router-dom'
import { initiativesPage } from '../content/initiatives'
import { useSiteContent } from '../content/live'
import { PageHero } from '../components/PageHero'
import { CtaBand } from '../components/CtaBand'
import styles from './InitiativesPage.module.css'

/*
 * /initiatives — every youth-led project at iCan, one card each.
 * The list is edited in /admin (src/content/initiatives.ts is the built-in copy).
 */
export function InitiativesPage() {
  const { comingSoon, cta } = initiativesPage
  const { initiatives } = useSiteContent()

  return (
    <>
      <PageHero eyebrow={initiativesPage.eyebrow} title={initiativesPage.title} color="orange">
        <p>{initiativesPage.intro}</p>
      </PageHero>

      <section className={`container ${styles.section}`}>
        <ul className={styles.grid}>
          {initiatives.map((item) => (
            <li key={item.slug} className={`${styles.card} ${styles[item.color]}`}>
              {item.when && <p className={styles.when}>{item.when}</p>}
              <h2>{item.title}</h2>
              {item.by && <p className={styles.by}>By {item.by}</p>}
              <p className={styles.summary}>{item.summary}</p>
              {/* A page on this site uses <Link>; an outside website opens in a new tab */}
              {item.to.startsWith('/') ? (
                <Link to={item.to} className={styles.more}>
                  See the details →
                </Link>
              ) : item.to ? (
                <a href={item.to} className={styles.more} target="_blank" rel="noreferrer">
                  See the details ↗
                </a>
              ) : null}
            </li>
          ))}

          {/* A placeholder card, so the page looks intentional while there is only one initiative */}
          <li className={`${styles.card} ${styles.placeholder}`}>
            <p className={styles.when}>Coming soon</p>
            <h2>{comingSoon.title}</h2>
            <p className={styles.summary}>{comingSoon.text}</p>
          </li>
        </ul>
      </section>

      <CtaBand title={cta.title} text={cta.text} />
    </>
  )
}
