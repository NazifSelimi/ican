import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import styles from './Button.module.css'

/*
 * One button component, three looks:
 *  - primary:   navy, for the main action on a page
 *  - accent:    yellow, for the main action on dark/coloured backgrounds
 *  - secondary: outlined, for less important actions
 *
 * Pass `to` for an internal page link, `href` for an external link,
 * or neither to get a normal <button>.
 */
type Variant = 'primary' | 'accent' | 'secondary'

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  to?: string
  href?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

export function Button({ children, variant = 'primary', to, href, type = 'button', disabled, onClick }: ButtonProps) {
  const className = `${styles.button} ${styles[variant]}`

  if (to) {
    return (
      <Link to={to} className={className} onClick={onClick}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
