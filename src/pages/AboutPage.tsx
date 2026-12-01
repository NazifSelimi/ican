import { about } from '../content/site'
import { PageHero } from '../components/PageHero'
import { SectionHeading } from '../components/SectionHeading'
import { BrandPhoto } from '../components/BrandPhoto'
import { CtaBand } from '../components/CtaBand'
import productivity from '../assets/illustrations/productivity.svg'
import laptopPhoto from '../assets/photos/student-laptop.jpg'
import styles from './AboutPage.module.css'

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About iCan" title={about.title} color="lime">
        <p>{about.intro}</p>
      </PageHero>

      <section className={styles.section}>
        <div className={`container ${styles.split}`}>
          <div>
            <SectionHeading eyebrow="Why we exist" title={about.mission.title}>
              <p>{about.mission.text}</p>
            </SectionHeading>
          </div>
          <img src={productivity} alt="Illustration of a person surrounded by learning and planning tools" className={styles.illustration} />
        </div>
      </section>

      <section className={`${styles.section} ${styles.navy}`}>
        <div className="container">
          <SectionHeading eyebrow="What we stand for" title="Our values" tone="light" align="center" />
          <ul className={styles.values}>
            {about.values.map((v) => (
              <li key={v.title} className={`${styles.value} ${styles[v.color]}`}>
                <span className={styles.diamond} aria-hidden="true" />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          {/* Brandbook p.16: photos may use a brand-colour filter. Focus is bottom-right, so logo goes top-left. */}
          <BrandPhoto
            src={laptopPhoto}
            alt="A student working on a laptop on a sofa"
            tint="blue"
            logoCorner="top-left"
            className={styles.wide}
          />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
