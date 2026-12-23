import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="pb-8">
      <div className="section-shell flex flex-col gap-3 border-t border-teal/10 pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© 2026 {profile.fullName}</p>
        <p>Caregiving Essentials · LEAP Carers · CRADLE+ · Care Partners Education</p>
      </div>
    </footer>
  )
}
