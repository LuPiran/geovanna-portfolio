import { profile } from '../data/content'

export default function About() {
  return (
    <section id="about" className="pb-16 md:pb-24">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="about-portrait reveal-left relative mx-auto w-full max-w-[420px]">
          <div className="overflow-hidden rounded-[2.2rem] bg-white shadow-[0_24px_50px_rgba(11,37,69,0.12)]">
            <img src="/images/geovanna.jpg" alt="Portrait of Geovanna Do Nascimento Rodrigues" className="h-full w-full object-cover" />
          </div>
          <div className="float-soft absolute -right-3 -bottom-4 rounded-3xl bg-gold px-4 py-3 text-teal-deep shadow-lg">
            <p className="font-script text-2xl leading-none">With care,</p>
            <p className="mt-1 text-sm font-medium">Geovanna</p>
          </div>
        </div>

        <div className="reveal-right">
          <p className="font-script text-3xl text-peach-deep">A little about me</p>
          <h2 className="mt-1 font-display text-4xl text-teal md:text-5xl">About Geovanna</h2>
          <p className="mt-5 text-base leading-8 text-muted md:text-lg">{profile.about}</p>
          <div className="stagger-group mt-8 grid gap-4 sm:grid-cols-2">
            <div className="stagger-card rounded-[1.4rem] bg-white p-5 shadow-sm">
              <p className="text-xs tracking-[0.16em] text-peach-deep uppercase">Focus</p>
              <p className="mt-2 font-display text-2xl text-teal">Older adults, dementia & family care</p>
            </div>
            <div className="stagger-card rounded-[1.4rem] bg-white p-5 shadow-sm">
              <p className="text-xs tracking-[0.16em] text-peach-deep uppercase">Approach</p>
              <p className="mt-2 font-display text-2xl text-teal">Dignity, safety, and presence</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-6 text-muted">
            These credentials recognize caregiver, palliative, and dementia education. They support informed, compassionate care and are not a professional license. The Conestoga certificates are for personal learning and do not qualify the recipient to train others.
          </p>
        </div>
      </div>
    </section>
  )
}
