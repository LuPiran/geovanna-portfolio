import { motion } from 'motion/react'
import { services } from '../data/content'
import { ServiceIcon } from './Icons'

export default function Services() {
  return (
    <section id="services" className="pb-16 md:pb-24">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="services-visual reveal-left relative mx-auto w-full max-w-[420px]">
          <img
            src="/images/geovanna-3d-about.jpg"
            alt="3D illustrated character of Geovanna welcoming visitors"
            className="float-soft w-full rounded-[2rem]"
          />
        </div>

        <div>
          <div className="reveal-right">
            <p className="font-script text-3xl text-peach-deep">How I can help</p>
            <h2 className="mt-1 font-display text-4xl text-teal md:text-5xl">What I Do</h2>
          </div>

          <div className="stagger-group mt-8 grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <motion.article
                key={service.title}
                whileHover={{ y: -5 }}
                className="stagger-card rounded-[1.5rem] bg-white p-5 shadow-[0_12px_30px_rgba(11,37,69,0.06)]"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-teal text-gold-soft">
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="mt-4 font-display text-2xl text-teal">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{service.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
