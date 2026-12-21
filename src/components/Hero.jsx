import { motion } from 'motion/react'
import { profile } from '../data/content'
import { ArrowIcon } from './Icons'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="blob-a pulse-soft pointer-events-none absolute top-24 -right-16 h-28 w-28 rounded-full bg-teal md:top-10 md:h-56 md:w-56 lg:-top-16 lg:-right-10 lg:h-72 lg:w-72" />
      <div className="blob-b float-soft pointer-events-none absolute top-36 right-10 hidden h-8 w-8 rounded-full bg-gold sm:block md:top-40 md:right-24" />
      <div className="blob-c pointer-events-none absolute bottom-10 left-[-40px] h-40 w-40 rounded-full bg-peach/40 blur-2xl" />

      <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="hero-copy max-w-xl">
          <p className="hero-kicker font-display text-2xl text-teal md:text-3xl">Hello, I&apos;m</p>
          <h1 className="hero-name mt-2 font-display text-5xl leading-[0.95] text-teal sm:text-6xl lg:text-7xl">
            {profile.firstName}
            <span className="block">{profile.lastName}</span>
          </h1>
          <p className="hero-role mt-4 font-script text-3xl text-peach-deep md:text-4xl">{profile.role}</p>
          <p className="hero-text mt-5 max-w-md text-base leading-7 text-muted md:text-lg">{profile.intro}</p>

          <div className="hero-actions mt-8 flex flex-wrap gap-3">
            <motion.a
              href="#credentials"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-medium text-cream"
            >
              View Credentials
              <ArrowIcon />
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-peach px-5 py-3 text-sm font-medium text-teal-deep"
            >
              About Me
              <ArrowIcon />
            </motion.a>
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-[460px]">
          <div className="hero-visual-inner relative overflow-hidden rounded-[2.4rem] bg-gold p-3 shadow-[0_30px_60px_rgba(11,37,69,0.18)]">
            <img
              src="/images/geovanna.jpg"
              alt="Portrait of Geovanna Rodrigues"
              className="aspect-[4/5] h-full w-full rounded-[1.9rem] object-cover object-[center_18%]"
            />
          </div>

          <div className="hero-badge absolute -top-4 right-2 md:-right-4">
            <div className="float-soft grid h-28 w-28 place-items-center rounded-full border-[6px] border-cream bg-white text-center shadow-lg">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-teal uppercase">Trained</p>
                <p className="font-display text-lg leading-none text-teal">Carer</p>
                <p className="mt-1 text-[10px] text-muted">Caregiving + LEAP</p>
              </div>
            </div>
          </div>

          <div className="hero-note absolute -bottom-5 left-0 md:-left-6">
            <div className="float-soft-delayed max-w-[230px] rounded-[1.4rem] bg-teal px-4 py-3 text-cream shadow-xl">
              <p className="font-script text-2xl leading-6">Turning care into comfort, dignity, and peace of mind</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
