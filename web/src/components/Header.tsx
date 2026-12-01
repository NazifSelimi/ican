import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { type NavLink as NavItem } from '../content/site'
import { useSiteContent } from '../content/live'
import { Logo } from './Logo'
import { Button } from './Button'
import styles from './Header.module.css'

const linkClass = ({ isActive }: { isActive: boolean }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)

export function Header() {
  // useState: a value React remembers between renders. Changing it re-draws the header.
  const { nav } = useSiteContent() // the menu, with the latest initiatives in its dropdown
  const [menuOpen, setMenuOpen] = useState(false)
  // Which dropdown is open (by its URL), or null when none is.
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  // Close everything when a link is clicked (handled right in the click event — no effect needed).
  const closeMenu = () => {
    setMenuOpen(false)
    setOpenDropdown(null)
  }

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
            {nav.map((link) =>
              link.children ? (
                <Dropdown
                  key={link.to}
                  item={link}
                  open={openDropdown === link.to}
                  onToggle={() => setOpenDropdown(openDropdown === link.to ? null : link.to)}
                  onClose={() => setOpenDropdown(null)}
                  onNavigate={closeMenu}
                />
              ) : (
                <li key={link.to}>
                  {/* NavLink knows if it points to the current page, so we can highlight it */}
                  <NavLink to={link.to} end={link.to === '/'} onClick={closeMenu} className={linkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
          <Button to="/contact" variant="primary" onClick={closeMenu}>
            Visit us
          </Button>
        </nav>
      </div>
    </header>
  )
}

/*
 * A menu item with a sub-menu.
 * On desktop it opens on hover or by clicking the arrow; on mobile the sub-links
 * are simply listed underneath, indented.
 */
interface DropdownProps {
  item: NavItem
  open: boolean
  onToggle: () => void
  onClose: () => void
  onNavigate: () => void
}

function Dropdown({ item, open, onToggle, onClose, onNavigate }: DropdownProps) {
  const { pathname } = useLocation()
  const children = item.children ?? []
  // Highlight "Initiatives" when you are on it or on any page inside it.
  const isActive = children.some((c) => pathname === c.to)
  const menuId = `submenu-${item.to.replace(/\W/g, '')}`

  return (
    <li
      className={`${styles.dropdown} ${open ? styles.dropdownOpen : ''}`}
      // Escape closes the dropdown, like a native menu
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      // Close it when keyboard focus leaves the whole dropdown
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onClose()
      }}
    >
      <div className={styles.dropdownTop}>
        <Link to={item.to} onClick={onNavigate} className={isActive ? `${styles.link} ${styles.active}` : styles.link}>
          {item.label}
        </Link>
        <button
          type="button"
          className={styles.caret}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={onToggle}
        >
          <span className={styles.chevron} aria-hidden="true" />
          <span className="visually-hidden">Show {item.label} menu</span>
        </button>
      </div>
      <ul id={menuId} className={styles.submenu}>
        {children.map((child) => (
          <li key={child.to + child.label}>
            <NavLink to={child.to} end onClick={onNavigate} className={styles.subLink}>
              {child.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  )
}
