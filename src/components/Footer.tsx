import { Link } from 'react-router-dom'
import { site } from '../content/site'
import { Logo } from './Logo'
import styles from './Footer.module.css'

// Worked out once when the site loads, not on every render.
const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Thin stripe of all five brand colours */}
      <div className={styles.stripe} aria-hidden="true">
        <span /> <span /> <span /> <span /> <span />
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          {/* White logo because the footer background is dark (brandbook p.7) */}
          <Logo variant="white" height={40} />
          <p>{site.tagline}</p>
        </div>

        <div>
          <h2 className={styles.heading}>Explore</h2>
          <ul className={styles.list}>
            {site.nav.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.heading}>Opening hours</h2>
          <ul className={styles.list}>
            {site.hours.map((h) => (
              <li key={h.days}>
                <span className={styles.days}>{h.days}</span> {h.hours}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.heading}>Contact</h2>
          <ul className={styles.list}>
            <li>
              <a href={site.contact.mapUrl} target="_blank" rel="noreferrer">
                {site.contact.address}
              </a>
            </li>
            {/* Email and phone only show once they are filled in, in site.ts */}
            {site.contact.email && (
              <li>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
            )}
            {site.contact.phone && (
              <li>
                <a href={`tel:${site.contact.phone.replace(/\s/g, '')}`}>{site.contact.phone}</a>
              </li>
            )}
          </ul>
          <ul className={styles.social}>
            {site.contact.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
