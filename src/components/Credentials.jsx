import { useState } from 'react'
import { motion } from 'motion/react'
import { credentials } from '../data/content'
import { ArrowIcon } from './Icons'

export default function Credentials() {
  const [active, setActive] = useState(credentials[0].id)
  const selected = credentials.find((item) => item.id === active) ?? credentials[0]

  return (
    <section id="credentials" className="pb-16 md:pb-24">
      <div className="section-shell">
        <div className="reveal-scale overflow-hidden rounded-[2rem] bg-teal px-5 py-8 text-cream md:px-8 md:py-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-script text-3xl text-gold-soft">Learning that supports real care</p>
              <h2 className="mt-1 font-display text-4xl md:text-5xl">Credentials</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {credentials.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(item.id)}
                  className={`rounded-full px-3 py-2 text-xs transition sm:px-4 sm:text-sm ${
                    active === item.id ? 'bg-peach text-teal-deep' : 'border border-cream/20 text-cream hover:bg-white/10'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          <div className="stagger-group mt-8 grid gap-5 lg:grid-cols-2">
            {credentials.map((item) => (
              <motion.article
                key={item.id}
                whileHover={{ y: -6 }}
                className={`stagger-card rounded-[1.6rem] p-5 md:p-6 ${
                  item.id === selected.id ? 'bg-cream text-ink' : 'bg-teal-deep/70 text-cream'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-xs tracking-[0.16em] uppercase ${item.id === selected.id ? 'text-peach-deep' : 'text-gold-soft'}`}>
                      {item.type}
                    </p>
                    <h3 className="mt-2 font-display text-3xl">{item.title}</h3>
                    <p className={`mt-2 text-sm ${item.id === selected.id ? 'text-muted' : 'text-cream/75'}`}>{item.issuer}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-peach text-teal-deep">
                    <ArrowIcon />
                  </span>
                </div>
                <p className={`mt-4 text-sm leading-6 ${item.id === selected.id ? 'text-ink/80' : 'text-cream/80'}`}>{item.summary}</p>
                <p className={`mt-4 text-xs ${item.id === selected.id ? 'text-muted' : 'text-cream/60'}`}>{item.date}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-6 rounded-[1.6rem] bg-white/8 p-5 md:p-6">
            <h3 className="font-display text-2xl text-gold-soft">What this credential covers</h3>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {selected.outcomes.map((outcome) => (
                <li key={outcome} className="rounded-2xl bg-white/8 px-4 py-3 text-sm leading-6 text-cream/90">
                  {outcome}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {selected.skills.map((skill) => (
                <span key={skill} className="rounded-full border border-cream/15 px-3 py-1 text-xs text-cream/85">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
