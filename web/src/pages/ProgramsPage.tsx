import { useState } from 'react'
import { type ProgramCategory } from '../content/site'
import { useSiteContent } from '../content/live'
import { PageHero } from '../components/PageHero'
import { Icon } from '../components/Icon'
import { CtaBand } from '../components/CtaBand'
import styles from './ProgramsPage.module.css'

// 'All' plus every category, in the order we want the filter buttons to appear.
const filters: Array<'All' | ProgramCategory> = ['All', 'Study', 'Mentoring', 'Courses']

export function ProgramsPage() {
  // Which filter button is selected. TypeScript only allows values from `filters`.
  const [active, setActive] = useState<'All' | ProgramCategory>('All')
  const { programs } = useSiteContent() // edited in /admin

  // Derived data: no need for extra state, just compute it on every render.
  const visible = active === 'All' ? programs : programs.filter((p) => p.category === active)

  return (
    <>
      <PageHero eyebrow="Programs" title="Find what helps you grow" color="blue">
        <p>A quiet desk, a study group, a mentor or a course: here is everything happening at iCan.</p>
      </PageHero>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.filters} role="group" aria-label="Filter programs by category">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`${styles.filter} ${active === f ? styles.filterActive : ''}`}
                aria-pressed={active === f}
                onClick={() => setActive(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <p className={styles.count} aria-live="polite">
            Showing {visible.length} {visible.length === 1 ? 'program' : 'programs'}
          </p>

          <ul className={styles.grid}>
            {visible.map((p) => (
              <li key={p.id} className={`${styles.card} ${styles[p.color]}`}>
                <div className={styles.cardTop}>
                  <Icon name={p.icon} size={56} />
                  {/* Show "Coming soon" instead of the category when a program isn't open yet */}
                  <span className={`${styles.badge} ${p.comingSoon ? styles.soon : ''}`}>
                    {p.comingSoon ? 'Coming soon' : p.category}
                  </span>
                </div>
                <h2 className={styles.cardTitle}>{p.title}</h2>
                <p className={styles.summary}>{p.summary}</p>
                <dl className={styles.meta}>
                  <div>
                    <dt>When</dt>
                    <dd>{p.schedule}</dd>
                  </div>
                  <div>
                    <dt>For</dt>
                    <dd>{p.audience}</dd>
                  </div>
                </dl>
                {/* Only some programs link to an outside website */}
                {p.website && (
                  <a href={p.website.href} className={styles.external} target="_blank" rel="noreferrer">
                    {p.website.label} ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Not sure where to start?" text="Tell us what you are working towards and we will point you to the right program or mentor." />
    </>
  )
}
