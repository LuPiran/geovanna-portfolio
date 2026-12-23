import { useState } from 'react'
import { motion } from 'motion/react'
import { contact, profile } from '../data/content'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const message = String(form.get('message') || '').trim()

    if (contact.email) {
      const subject = encodeURIComponent(`Care inquiry from ${name}`)
      const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    }

    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <section id="contact" className="pb-10">
      <div className="section-shell">
        <div className="reveal-scale overflow-hidden rounded-[2rem] bg-teal-deep px-6 py-10 text-cream md:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-script text-3xl text-gold-soft">Let&apos;s talk</p>
              <h2 className="mt-1 font-display text-4xl md:text-5xl">
                Care that feels
                <span className="block font-script text-5xl text-peach">human and kind</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-cream/75">
                If you would like to talk about caregiving support, dementia care, family care, or palliative companionship, send a message and Geovanna will follow up.
              </p>
              <div className="mt-8 space-y-2 text-sm text-cream/80">
                <p>{profile.fullName}</p>
                <p>{profile.role}</p>
                {contact.email ? <p>{contact.email}</p> : <p>Available for care conversations</p>}
                {contact.phone ? <p>{contact.phone}</p> : null}
                {contact.location ? <p>{contact.location}</p> : null}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[1.6rem] bg-white/6 p-5 md:p-6">
              <div className="grid gap-4">
                <label className="block text-sm">
                  Name
                  <input
                    required
                    name="name"
                    className="mt-2 w-full rounded-2xl border border-cream/10 bg-cream px-4 py-3 text-ink outline-none"
                  />
                </label>
                <label className="block text-sm">
                  Email
                  <input
                    required
                    type="email"
                    name="email"
                    className="mt-2 w-full rounded-2xl border border-cream/10 bg-cream px-4 py-3 text-ink outline-none"
                  />
                </label>
                <label className="block text-sm">
                  Message
                  <textarea
                    required
                    name="message"
                    rows="4"
                    className="mt-2 w-full resize-none rounded-2xl border border-cream/10 bg-cream px-4 py-3 text-ink outline-none"
                  />
                </label>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="rounded-full bg-peach px-5 py-3 text-sm font-semibold text-teal-deep"
                >
                  Send message
                </motion.button>
                {sent ? (
                  <p className="text-sm text-gold-soft">
                    {contact.email
                      ? 'Your email app should open with the message ready to send.'
                      : 'Thank you for reaching out. Your message has been noted.'}
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
