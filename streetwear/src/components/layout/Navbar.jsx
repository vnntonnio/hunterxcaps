import { Link } from 'react-router-dom'
import { Instagram } from 'lucide-react'
import { instagramService } from '../../services/instagramService'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5E5] bg-[#FAFAFA]/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link to="/" className="text-sm font-medium uppercase tracking-[0.24em] text-[#0A0A0A]">
          HunterXCaps
        </Link>

        <div className="flex items-center gap-5 text-[11px] uppercase tracking-[0.18em] text-[#606060]">
          <a href="/#catalogo" className="hover:text-[#0A0A0A]">Catalogo</a>
          <a href="/#contacto" className="hover:text-[#0A0A0A]">Contacto</a>
          <button
            onClick={instagramService.openProfile}
            className="inline-flex items-center gap-1.5 hover:text-[#0A0A0A]"
          >
            <Instagram size={13} strokeWidth={1.6} />
            IG
          </button>
        </div>
      </nav>
    </header>
  )
}
