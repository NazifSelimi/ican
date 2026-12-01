import type { BrandColor } from '../content/site'
import { Logo } from './Logo'
import styles from './BrandPhoto.module.css'

/*
 * A photo with the brand's colour filter (brandbook p.16: "Gradient filters
 * can be used on the photographs… only the brand colour palette").
 *
 * Optionally shows the white logo in a corner. Brandbook p.6–8: put the logo
 * in the corner OPPOSITE the focus of the image, with breathing space around it.
 */
interface BrandPhotoProps {
  src: string
  alt: string
  tint?: BrandColor | 'none'
  logoCorner?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  className?: string
}

export function BrandPhoto({ src, alt, tint = 'none', logoCorner, className = '' }: BrandPhotoProps) {
  return (
    <figure className={`${styles.photo} ${styles[tint]} ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
      {logoCorner && (
        <div className={`${styles.logo} ${styles[logoCorner]}`}>
          <Logo variant="white" height={28} />
        </div>
      )}
    </figure>
  )
}
