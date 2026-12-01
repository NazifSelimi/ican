import type { ReactNode } from 'react'
import styles from './SectionHeading.module.css'

/*
 * The small label + big title + intro text combo used at the top of most sections.
 * Keeping it in one component makes every section look consistent.
 */
interface SectionHeadingProps {
  eyebrow?: string
  title: string
  children?: ReactNode // optional intro paragraph
  align?: 'left' | 'center'
  tone?: 'dark' | 'light' // light = for use on navy/coloured backgrounds
}

export function SectionHeading({ eyebrow, title, children, align = 'left', tone = 'dark' }: SectionHeadingProps) {
  return (
    <div className={`${styles.heading} ${styles[align]} ${styles[tone]}`}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={styles.title}>{title}</h2>
      {children && <div className={styles.intro}>{children}</div>}
    </div>
  )
}
