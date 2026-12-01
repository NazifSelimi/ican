import { useState } from 'react'
import type { EventActivity } from '../../content/culturalNight'
import styles from './CulturalNight.module.css'

/*
 * One activity card. Each card remembers on its own whether its details are open,
 * because every <ActivityCard> gets its own copy of the `open` state.
 */
interface ActivityCardProps {
  activity: EventActivity
  number: number
}

export function ActivityCard({ activity, number }: ActivityCardProps) {
  const [open, setOpen] = useState(false)
  const detailsId = `activity-${number}-details`

  return (
    <li className={`${styles.card} ${styles[activity.color]}`}>
      <div>
        <div className={styles.cardHeader}>
          <span className={styles.cardNumber}>{String(number).padStart(2, '0')}</span>
          <span className={styles.cardTag}>{activity.tag}</span>
        </div>
        <h3>{activity.title}</h3>
        <p>{activity.text}</p>
        {open && (
          <p id={detailsId} className={styles.cardDetails}>
            {activity.details}
          </p>
        )}
      </div>
      <button
        type="button"
        className={styles.detailsBtn}
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen(!open)}
      >
        {open ? 'Hide info' : 'More info'}
      </button>
    </li>
  )
}
