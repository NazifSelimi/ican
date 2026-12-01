import { useState, type ChangeEvent, type FormEvent } from 'react'
import { culturalNight } from '../../content/culturalNight'
import { api, ApiError, fieldError } from '../../lib/api'
import styles from './CulturalNight.module.css'

/*
 * FREE TICKET: a form on the left, a live preview of the pass on the right.
 *
 * Sign-ups are saved on the iCan server (POST /api/v1/tickets), so organisers
 * see them in the admin, and the guest gets their ticket by email.
 * Signing up again with the same email updates the ticket and keeps its number.
 *
 * The browser also remembers the ticket (localStorage), so the guest still sees
 * it when they come back to this page.
 */
const STORAGE_KEY = 'ican-cultural-night-ticket'

interface Draft {
  name: string
  email: string
  phone: string
  culture: string
  attendance: string
}

interface SavedTicket extends Draft {
  code: string // e.g. "IN-4821", given by the server
}

type Status = { text: string; tone: 'info' | 'success' | 'error' }

const emptyDraft: Draft = {
  name: '',
  email: '',
  phone: '',
  culture: culturalNight.cultures[0],
  attendance: culturalNight.attendanceOptions[0],
}

// Read a previously saved ticket. try/catch because stored data could be missing or broken.
function loadTicket(): SavedTicket | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const ticket = raw ? (JSON.parse(raw) as Partial<SavedTicket>) : null
    // Tickets saved by the old version had no email or server code: ignore them.
    return ticket?.code && ticket.email ? (ticket as SavedTicket) : null
  } catch {
    return null
  }
}

export function TicketSection() {
  // The function passed to useState runs only once, on the first render.
  const [saved, setSaved] = useState<SavedTicket | null>(() => loadTicket())
  const [draft, setDraft] = useState<Draft>(() => saved ?? emptyDraft)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const [status, setStatus] = useState<Status>(
    saved
      ? { text: 'Your ticket is loaded. Show it at the door!', tone: 'success' }
      : { text: 'Fill in the form to claim your pass', tone: 'info' },
  )
  const [copied, setCopied] = useState(false)

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setDraft({ ...draft, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    setError(null)
    setStatus({ text: 'Saving your ticket…', tone: 'info' })

    const form = {
      name: draft.name.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      culture: draft.culture,
      attendance: draft.attendance,
    }

    try {
      const result = await api<{ code: string; updated: boolean }>('/tickets', {
        method: 'POST',
        body: { event: 'cultural-night', ...form },
      })
      const ticket: SavedTicket = { ...form, code: result.code }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ticket))
      setSaved(ticket)
      setStatus({
        text: result.updated ? 'Ticket updated! We emailed you the details.' : 'You’re in! We emailed your ticket to you.',
        tone: 'success',
      })
    } catch (err) {
      setError(err)
      const text =
        err instanceof ApiError && err.status === 429
          ? 'Too many tries. Please wait a minute and try again.'
          : err instanceof ApiError && err.status === 422
            ? 'Please check the form.'
            : 'We could not save your ticket. Please try again.'
      setStatus({ text, tone: 'error' })
    } finally {
      setSending(false)
    }
  }

  async function copyId() {
    if (!saved) return
    try {
      await navigator.clipboard.writeText('#' + saved.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked (e.g. on http). Nothing else to do — the ID is visible anyway.
    }
  }

  const emailError = fieldError(error, 'email')
  const nameError = fieldError(error, 'name')

  return (
    <section className={styles.section} id="ticket">
      <h2 className={styles.sectionTitle}>Get your ticket</h2>
      <p className={styles.sectionSubtitle}>Entry is 100% free. Fill in your details and we’ll email you your pass.</p>

      <div className={styles.ticketGrid}>
        <form className={styles.ticketForm} onSubmit={handleSubmit}>
          <label htmlFor="cn-name">Your name or nickname</label>
          <input id="cn-name" name="name" value={draft.name} onChange={handleChange} placeholder="e.g. Alex" autoComplete="name" required aria-invalid={!!nameError} />
          {nameError && <p className={styles.fieldError}>{nameError}</p>}

          <label htmlFor="cn-email">Email (we send your ticket here)</label>
          <input id="cn-email" name="email" type="email" value={draft.email} onChange={handleChange} placeholder="e.g. alex@gmail.com" autoComplete="email" required aria-invalid={!!emailError} />
          {emailError && <p className={styles.fieldError}>{emailError}</p>}

          <label htmlFor="cn-phone">Phone number (optional)</label>
          <input id="cn-phone" name="phone" type="tel" value={draft.phone} onChange={handleChange} placeholder="e.g. +389 70 123 456" autoComplete="tel" />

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

          <button type="submit" className={styles.primaryBtn} disabled={sending}>
            {sending ? 'Saving…' : saved ? 'Update my ticket' : 'Claim my ticket'}
          </button>
        </form>

        {/* The preview reads from `draft`, so it updates live as you type */}
        <div className={styles.ticket} aria-live="polite">
          <div className={styles.shimmer} aria-hidden="true" />
          <div className={styles.ticketTop}>
            <span className={styles.ticketBadge}>Free entry pass</span>
            <span className={styles.ticketId}>#{saved?.code ?? 'IN-0000'}</span>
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
              <dt>Email</dt>
              <dd>{draft.email.trim() || '—'}</dd>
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
