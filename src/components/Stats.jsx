import { profile, stats } from '../data/content'

export default function Stats() {
  return (
    <section className="pb-16 md:pb-24">
      <div className="section-shell">
        <div className="reveal-scale overflow-hidden rounded-[2rem] bg-gold px-6 py-8 md:px-10 md:py-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="font-display text-2xl leading-snug text-teal-deep md:text-3xl">“{profile.quote}”</p>
              <p className="mt-4 text-sm font-medium text-teal">Geovanna Do Nascimento Rodrigues</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="stat-number font-display text-4xl text-teal md:text-5xl" data-value={stat.value} data-suffix={stat.suffix}>
                    {stat.value}{stat.suffix}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-teal-deep/80 md:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
