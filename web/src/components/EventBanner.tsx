import { Link, useLocation } from 'react-router-dom'
import { culturalNight } from '../content/culturalNight'
import styles from './EventBanner.module.css'

/*
 * A slim bar above the header that announces the next event.
 * It hides itself on the event page and after the event day has passed,
 * so nobody has to remember to remove it.
 */
const eventDay = new Date(culturalNight.startsAt)
const hideAfter = new Date(eventDay.getFullYear(), eventDay.getMonth(), eventDay.getDate() + 1) // midnight after the event
// Checked once when the site loads (outside the component, so rendering stays predictable).
const eventIsOver = Date.now() >= hideAfter.getTime()

export function EventBanner() {
  const { pathname } = useLocation()

  if (eventIsOver || pathname === '/cultural-night') return null

  return (
    <div className={styles.banner}>
      <p>
        <strong>{culturalNight.title}</strong>
        <span className={styles.meta}>
          {culturalNight.dateLabel} · {culturalNight.timeLabel} · free entry
        </span>
        <Link to="/cultural-night">Get your ticket →</Link>
      </p>
    </div>
  )
}
