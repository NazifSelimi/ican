import type { ReactNode } from 'react'
import type { BrandColor } from '../content/site'
import styles from './PageHero.module.css'

/*
 * The banner at the top of inner pages (About, Programs, Contact).
 * The diagonal band on the right is a simplified version of the
 * brandbook cover shape, in whichever brand colour you pass.
 */
interface PageHeroProps {
  eyebrow: string
  title: string
  children?: ReactNode
  color?: BrandColor
}

export function PageHero({ eyebrow, title, children, color = 'lime' }: PageHeroProps) {
  return (
    <section className={`${styles.hero} ${styles[color]}`}>
      <div className={styles.bands} aria-hidden="true">
        <span />
        <span />
      </div>
      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        {children && <div className={styles.text}>{children}</div>}
      </div>
    </section>
  )
}
