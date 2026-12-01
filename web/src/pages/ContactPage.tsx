import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { useSiteContent } from '../content/live'
import { api } from '../lib/api'
import { PageHero } from '../components/PageHero'
import { Button } from '../components/Button'
import styles from './ContactPage.module.css'

// The shape of our form data. Using a type means TypeScript catches typos like `form.emial`.
interface ContactForm {
  name: string
  email: string
  topic: string
  message: string
}

type FormErrors = Partial<Record<keyof ContactForm, string>>

const emptyForm: ContactForm = { name: '', email: '', topic: 'General question', message: '' }

// A plain function (not a component) that checks the form and returns any errors.
function validate(form: ContactForm): FormErrors {
  const errors: FormErrors = {}
  if (!form.name.trim()) errors.name = 'Please tell us your name.'
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Please enter a valid email address.'
  if (form.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.'
  return errors
}

export function ContactPage() {
  const [form, setForm] = useState<ContactForm>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState<string | null>(null)
  const { contact, hours } = useSiteContent() // edited in /admin

  // One change handler for every field: it uses the input's `name` to know which field to update.
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault() // stop the browser from reloading the page
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    // Send it to the API; it shows up in Admin → Messages.
    setSending(true)
    setSendError(null)
    try {
      await api('/contact', { method: 'POST', body: form })
      setSent(true)
      setForm(emptyForm)
    } catch (err) {
      setSendError((err as Error).message)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Come say hi" color="orange">
        <p>Questions about programs, volunteering or partnerships? Send us a message or just drop by.</p>
      </PageHero>

      <section className={styles.section}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.formCard}>
            {sent ? (
              <div className={styles.success} role="status">
                <h2>Thank you!</h2>
                <p>Your message is on its way. We usually reply within one working day.</p>
                <Button variant="secondary" onClick={() => setSent(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className={styles.formTitle}>Send us a message</h2>

                <div className={styles.row}>
                  <Field label="Your name" error={errors.name} id="name">
                    <input id="name" name="name" value={form.name} onChange={handleChange} autoComplete="name" aria-invalid={!!errors.name} />
                  </Field>
                  <Field label="Email" error={errors.email} id="email">
                    <input id="email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" aria-invalid={!!errors.email} />
                  </Field>
                </div>

                <Field label="Topic" id="topic">
                  <select id="topic" name="topic" value={form.topic} onChange={handleChange}>
                    <option>General question</option>
                    <option>Study groups & peer mentoring</option>
                    <option>Volunteering / mentoring</option>
                    <option>Partnerships</option>
                  </select>
                </Field>

                <Field label="Message" error={errors.message} id="message">
                  <textarea id="message" name="message" rows={6} value={form.message} onChange={handleChange} aria-invalid={!!errors.message} />
                </Field>

                {sendError && (
                  <p className={styles.sendError} role="alert">
                    {sendError}
                  </p>
                )}
                <Button type="submit" disabled={sending}>
                  {sending ? 'Sending…' : 'Send message'}
                </Button>
              </form>
            )}
          </div>

          <aside className={styles.info}>
            <div className={styles.infoBlock}>
              <h2>Visit</h2>
              <p>
                {contact.address}
                <br />
                <a href={contact.mapUrl} target="_blank" rel="noreferrer">
                  Open in Google Maps ↗
                </a>
              </p>
            </div>
            <div className={styles.infoBlock}>
              <h2>Reach us</h2>
              <p>
                {contact.email && (
                  <>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    <br />
                  </>
                )}
                {contact.phone && (
                  <>
                    <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
                    <br />
                  </>
                )}
                {/* Social links are always shown, so this block is never empty */}
                {contact.social.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && ' · '}
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            </div>
            <div className={styles.infoBlock}>
              <h2>Opening hours</h2>
              <dl className={styles.hours}>
                {hours.map((h) => (
                  <div key={h.days}>
                    <dt>{h.days}</dt>
                    <dd>{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

/*
 * A small helper component used only on this page: a label + input + error message.
 * `children` is whatever we put between <Field> and </Field> (the input itself).
 */
function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: ReactNode }) {
  return (
    <div className={`${styles.field} ${error ? styles.hasError : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className={styles.error}>{error}</p>}
    </div>
  )
}
