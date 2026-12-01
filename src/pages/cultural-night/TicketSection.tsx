import { useState, type ChangeEvent, type FormEvent } from 'react'
import { culturalNight } from '../../content/culturalNight'
import styles from './CulturalNight.module.css'

/*
 * FREE TICKET: a form on the left, a live preview of the pass on the right.
 *
 * Right now the ticket is only saved in the visitor's own browser (localStorage),
 * so the organisers do NOT receive a list of registrations.
 * To collect them, set TICKET_ENDPOINT to a URL that accepts a JSON POST
 * (for example a Google Apps Script that writes to a Google Sheet).
 */
const TICKET_ENDPOINT: string | null = null

const STORAGE_KEY = 'ican-cultural-night-ticket'

interface Ticket {
  id: string
  name: string
  phone: string
  culture: string
  attendance: string
}

type Draft = Omit<Ticket, 'id'> // a Ticket without the id: what the form edits

type Status = { text: string; tone: 'info' | 'success' | 'error' }

const emptyDraft: Draft = {
  name: '',
  phone: '',
  culture: culturalNight.cultures[0],
  attendance: culturalNight.attendanceOptions[0],
}

// Read a previously saved ticket. try/catch because stored data could be missing or broken.
function loadTicket(): Ticket | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Ticket) : null
  } catch {
    return null
  }
}

function newTicketId() {
  return '#IN-' + Math.floor(1000 + Math.random() * 9000)
}

export function TicketSection() {
  // The function passed to useState runs only once, on the first render.
  const [saved, setSaved] = useState<Ticket | null>(() => loadTicket())
  const [draft, setDraft] = useState<Draft>(() => saved ?? emptyDraft)
  const [status, setStatus] = useState<Status>(
    saved
      ? { text: 'Your saved ticket is loaded. Show it at the door!', tone: 'success' }
      : { text: 'Fill in the form to claim your pass', tone: 'info' },
  )
  const [copied, setCopied] = useState(false)

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setDraft({ ...draft, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // Keep the same ticket ID if someone edits and re-saves their ticket.
    const ticket: Ticket = {
      id: saved?.id ?? newTicketId(),
      name: draft.name.trim(),
      phone: draft.phone.trim(),
      culture: draft.culture,
      attendance: draft.attendance,
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(ticket))
    setSaved(ticket)

    if (!TICKET_ENDPOINT) {
      setStatus({ text: 'Ticket saved on this device. Show it at the door!', tone: 'success' })
      return
    }

    setStatus({ text: 'Saving your ticket…', tone: 'info' })
    try {
      const res = await fetch(TICKET_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticket),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus({ text: 'Ticket saved! Show this at the door.', tone: 'success' })
    } catch {
      setStatus({ text: 'Saved on this device, but we could not reach the server.', tone: 'error' })
    }
  }

  async function copyId() {
    if (!saved) return
    try {
      await navigator.clipboard.writeText(saved.id)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked (e.g. on http). Nothing else to do — the ID is visible anyway.
    }
  }

  return (
    <section className={styles.section} id="ticket">
      <h2 className={styles.sectionTitle}>Get your ticket</h2>
      <p className={styles.sectionSubtitle}>Entry is 100% free. Fill in your details to claim your pass.</p>

      <div className={styles.ticketGrid}>
        <form className={styles.ticketForm} onSubmit={handleSubmit}>
          <label htmlFor="cn-name">Your name or nickname</label>
          <input id="cn-name" name="name" value={draft.name} onChange={handleChange} placeholder="e.g. Alex" autoComplete="name" required />

          <label htmlFor="cn-phone">Phone number (SMS / WhatsApp)</label>
          <input id="cn-phone" name="phone" type="tel" value={draft.phone} onChange={handleChange} placeholder="e.g. +389 70 123 456" autoComplete="tel" required />

          <label htmlFor="cn-culture">Which culture will you represent?</label>
          <select id="cn-culture" name="culture" value={draft.culture} onChange={handleChange}>
            {culturalNight.cultures.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <label htmlFor="cn-attendance">Are you coming?</label>
          <select id="cn-attendance" name="attendance" value={draft.attendance} onChange={handleChange}>
            {culturalNight.attendanceOptions.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>

          <button type="submit" className={styles.primaryBtn}>
            {saved ? 'Update my ticket' : 'Claim my ticket'}
          </button>
        </form>

        {/* The preview reads from `draft`, so it updates live as you type */}
        <div className={styles.ticket} aria-live="polite">
          <div className={styles.shimmer} aria-hidden="true" />
          <div className={styles.ticketTop}>
            <span className={styles.ticketBadge}>Free entry pass</span>
            <span className={styles.ticketId}>{saved?.id ?? '#IN-0000'}</span>
          </div>
          <h3>{culturalNight.title}</h3>
          <p className={styles.ticketInfo}>
            {culturalNight.dateLabel} • {culturalNight.timeLabel} • {culturalNight.place}
          </p>

          <dl className={styles.ticketDetails}>
            <div>
              <dt>Name</dt>
              <dd>{draft.name.trim() || 'Your name'}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{draft.phone.trim() || '—'}</dd>
            </div>
            <div>
              <dt>Culture</dt>
              <dd>{draft.culture}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{draft.attendance}</dd>
            </div>
          </dl>

          <div className={styles.ticketDivider} aria-hidden="true" />

          <div className={styles.ticketBottom}>
            <span className={styles[status.tone]}>{status.text}</span>
            <button type="button" className={styles.copyBtn} onClick={copyId} disabled={!saved}>
              {copied ? 'Copied!' : 'Copy ID'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
