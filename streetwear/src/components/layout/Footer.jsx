import { instagramService } from '../../services/instagramService'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#E5E5E5] bg-[#FAFAFA]">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-center text-[11px] uppercase tracking-[0.18em] text-[#888888] md:flex-row md:items-center md:justify-between md:px-6 md:text-left">
        <p>© {year} HunterXCaps</p>
        <button onClick={instagramService.openProfile} className="hover:text-[#0A0A0A]">
          {instagramService.getHandle()}
        </button>
      </div>
    </footer>
  )
}
