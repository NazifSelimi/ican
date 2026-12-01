import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { site } from '../content/site'
import { Logo } from './Logo'
import { Button } from './Button'
import styles from './Header.module.css'

export function Header() {
  // useState: a value React remembers between renders. Changing it re-draws the header.
  const [menuOpen, setMenuOpen] = useState(false)

  // Close the mobile menu when a link is clicked (handled right in the click event — no effect needed).
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} aria-label="iCan home" onClick={closeMenu}>
          <Logo height={36} />
        </Link>

        <button
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={styles.burger} aria-hidden="true" />
          <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>

        <nav id="main-nav" className={`${styles.nav} ${menuOpen ? styles.open : ''}`} aria-label="Main">
          <ul>
            {site.nav.map((link) => (
              <li key={link.to}>
                {/* NavLink knows if it points to the current page, so we can highlight it */}
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button to="/contact" variant="primary" onClick={closeMenu}>
            Visit us
          </Button>
        </nav>
      </div>
    </header>
  )
}
