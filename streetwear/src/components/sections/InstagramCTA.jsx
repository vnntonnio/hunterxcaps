import { motion } from 'framer-motion'
import { ArrowUpRight, Instagram, MapPin, PackageCheck, ShieldCheck } from 'lucide-react'
import { instagramService } from '../../services/instagramService'

const policies = [
  {
    icon: PackageCheck,
    title: 'Drops pequenos',
    text: 'Cada producto publicado corresponde a unidades limitadas o piezas unicas.',
  },
  {
    icon: ShieldCheck,
    title: 'Reserva por DM',
    text: 'Consulta disponibilidad, fotos extra y coordina pago directamente por Instagram.',
  },
  {
    icon: MapPin,
    title: 'Santiago, Chile',
    text: 'Despachos y entregas coordinadas caso a caso segun comuna o region.',
  },
]

export default function InstagramCTA() {
  return (
    <section className="bg-[#FAFAFA] py-14 md:py-20">
      <div className="mx-auto px-4 sm:px-5 md:px-8 lg:px-12 max-w-[1500px]">
        <div className="grid gap-px border border-[#D8D8D8] bg-[#D8D8D8] md:grid-cols-3">
          {policies.map(({ icon: Icon, title, text }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="bg-[#FAFAFA] p-6 md:p-8"
            >
              <Icon size={20} strokeWidth={1.4} className="mb-8 text-[#0A0A0A]" />
              <p className="text-[10px] uppercase tracking-editorial text-[#888888]">
                0{index + 1}
              </p>
              <h3 className="mt-3 text-xl font-light text-[#0A0A0A]">{title}</h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#606060]">
                {text}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 flex flex-col items-start justify-between gap-8 border-t border-[#0A0A0A] pt-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[10px] uppercase tracking-editorial text-[#606060]">
              Contact
            </p>
            <h2 className="mt-3 text-4xl font-medium uppercase leading-none text-[#0A0A0A] md:text-6xl">
              Buy through Instagram.
            </h2>
            <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-[#606060]">
              Send a DM with the product name or ID. We answer availability, condition
              and delivery options before reserving.
            </p>
          </div>

          <button
            onClick={instagramService.openProfile}
            className="inline-flex w-full items-center justify-between gap-4 bg-[#0A0A0A] px-5 py-4 text-[11px] font-medium uppercase tracking-editorial text-[#FAFAFA] transition-colors hover:bg-[#282828] md:w-auto md:min-w-64"
          >
            <span className="inline-flex items-center gap-3">
              <Instagram size={14} strokeWidth={1.5} />
              {instagramService.getHandle()}
            </span>
            <ArrowUpRight size={14} strokeWidth={1.7} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
