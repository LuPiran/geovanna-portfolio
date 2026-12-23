import { useEffect, useRef } from 'react'
import { learningTopics, skillGroups } from '../data/content'

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="marquee-group" aria-hidden={hidden}>
      {learningTopics.map((topic) => (
        <span key={topic} className="marquee-item">
          <span className="marquee-dot" aria-hidden="true" />
          {topic}
        </span>
      ))}
    </div>
  )
}

function Marquee() {
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const group = track.querySelector('.marquee-group')
    let offset = 0
    let frameId = 0
    let lastTime = performance.now()
    const speed = 70

    const tick = (now) => {
      const delta = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const width = group?.offsetWidth || 0

      if (width > 0) {
        offset = (offset + speed * delta) % width
        track.style.transform = `translate3d(${-offset}px, 0, 0)`
      }

      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
      <div className="marquee reveal mt-10" aria-label="Caregiving, palliative, and dementia learning topics">
      <div className="marquee-track" ref={trackRef}>
        <MarqueeGroup />
        <MarqueeGroup hidden />
        <MarqueeGroup hidden />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="overflow-hidden pb-16 md:pb-24">
      <div className="section-shell">
        <div className="reveal max-w-2xl">
          <p className="font-script text-3xl text-peach-deep">From all four certificates</p>
          <h2 className="mt-1 font-display text-4xl text-teal md:text-5xl">Skills & Competencies</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            These are the knowledge areas and practical competencies from Geovanna&apos;s Caregiving Essentials, LEAP Carers, CRADLE+, and Care Partners Education training.
          </p>
        </div>

        <div className="stagger-group mt-8 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.title} className="stagger-card rounded-[1.6rem] bg-white p-6 shadow-sm">
              <h3 className="font-display text-2xl text-teal">{group.title}</h3>
              <ul className="chip-row mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="skill-chip rounded-full bg-cream px-3 py-2 text-sm text-ink/80">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <Marquee />
    </section>
  )
}
