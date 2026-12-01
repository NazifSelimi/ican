import logoColor from '../assets/brand/logo.svg'
import logoWhite from '../assets/brand/logo-white.svg'
import logoMark from '../assets/brand/logo-mark.svg'

/*
 * The iCan logo, exactly as extracted from the brandbook.
 *
 * Brandbook rule (p.7): never put the dark logo on a dark background
 * (or vice versa) — so use variant="white" on navy/photo backgrounds.
 */
interface LogoProps {
  variant?: 'color' | 'white' | 'mark'
  height?: number
  className?: string
}

const sources = { color: logoColor, white: logoWhite, mark: logoMark }

export function Logo({ variant = 'color', height = 40, className }: LogoProps) {
  return (
    <img
      src={sources[variant]}
      alt="iCan"
      height={height}
      style={{ height, width: 'auto' }}
      className={className}
    />
  )
}
