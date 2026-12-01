import { Button } from './Button'
import { Logo } from './Logo'
import styles from './CtaBand.module.css'

/* The navy "come visit us" block shown near the bottom of pages. */
interface CtaBandProps {
  title?: string
  text?: string
}

export function CtaBand({
  title = 'Ready to say “I can”?',
  text = 'Drop by during opening hours, or send us a message and we will help you find the right program.',
}: CtaBandProps) {
  return (
    <section className={styles.wrap}>
      <div className={`container ${styles.band}`}>
        <Logo variant="mark" height={88} className={styles.mark} />
        <div className={styles.copy}>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className={styles.actions}>
          <Button to="/contact" variant="accent">
            Get in touch
          </Button>
          <Button to="/programs" variant="secondary">
            See programs
          </Button>
        </div>
      </div>
    </section>
  )
}
