import { useState, type FormEvent } from 'react'
import { contact, site, socials } from '../data/portfolio'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type FormState = {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const initialForm: FormState = {
  name: '',
  email: '',
  message: '',
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (form.message.trim().length < 12) {
    errors.message = 'Please write a message of at least 12 characters.'
  }
  return errors
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`)
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="scroll-mt-28 border-t-2 border-[#1b2430] px-5 py-14 md:px-10 dark:border-[#d7dee6]">
      <Reveal>
        <SectionHeading title={contact.title} eyebrow={contact.eyebrow} description={contact.body} />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <aside className="border-2 border-[#1b2430] p-5 dark:border-[#d7dee6]">
            <div className="space-y-4">
              <a href={`mailto:${site.email}`} className="block">
                <span className="block text-sm text-muted dark:text-[#b7c0c9]">Email</span>
                <span className="font-semibold">{site.email}</span>
              </a>
              <a href={site.phoneHref} className="block">
                <span className="block text-sm text-muted dark:text-[#b7c0c9]">Phone</span>
                <span className="font-semibold">{site.phone}</span>
              </a>
              <p>
                <span className="block text-sm text-muted dark:text-[#b7c0c9]">Location</span>
                <span className="font-semibold">{site.location}</span>
              </p>
              <p>
                <span className="block text-sm text-muted dark:text-[#b7c0c9]">Availability</span>
                <span className="font-semibold">{site.availability}</span>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="chip font-semibold transition-colors hover:border-accent hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </aside>
        </Reveal>

        <Reveal delay={0.06}>
          <form onSubmit={onSubmit} noValidate className="border-2 border-[#1b2430] p-5 dark:border-[#d7dee6]">
            <div className="grid gap-4">
              <label className="grid gap-2 text-sm font-medium" htmlFor="contact-name">
                Name
                <input
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="field"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name ? (
                  <span id="contact-name-error" className="text-sm text-accent">
                    {errors.name}
                  </span>
                ) : null}
              </label>
              <label className="grid gap-2 text-sm font-medium" htmlFor="contact-email">
                Email
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="field"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email ? (
                  <span id="contact-email-error" className="text-sm text-accent">
                    {errors.email}
                  </span>
                ) : null}
              </label>
              <label className="grid gap-2 text-sm font-medium" htmlFor="contact-message">
                Message
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                  className="field resize-y"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message ? (
                  <span id="contact-message-error" className="text-sm text-accent">
                    {errors.message}
                  </span>
                ) : null}
              </label>
            </div>
            <button type="submit" className="btn-primary mt-5">
              Send message
            </button>
            {submitted ? (
              <p className="mt-4 text-sm text-accent" role="status">
                Your email app should open with the message ready to send.
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
