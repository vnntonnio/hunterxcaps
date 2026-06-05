import { motion } from 'framer-motion'
import { products } from '../../data/products'

export default function BrandStory() {
  const image = products[3]?.imagen || products[0]?.imagen

  return (
    <section className="bg-[#0A0A0A] text-[#FAFAFA]">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 lg:grid-cols-12">
        <div className="px-4 py-16 sm:px-5 md:px-8 md:py-24 lg:col-span-7 lg:px-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-[10px] uppercase tracking-editorial text-[#888888]"
          >
            A little about us
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="max-w-3xl text-4xl font-medium uppercase leading-[0.95] text-[#FAFAFA] md:text-6xl lg:text-7xl"
          >
            Caps picked with an archivist eye.
          </motion.h2>

          <div className="mt-10 grid max-w-3xl gap-8 md:grid-cols-2">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="text-sm font-light leading-loose text-[#A8A8A8]"
            >
              HUNTERXCAPS exists for people who look at shape first: crown, brim,
              texture, fade and the small marks that make a cap feel found rather
              than manufactured.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="text-sm font-light leading-loose text-[#A8A8A8]"
            >
              Drops are small, availability moves through Instagram, and every item
              is treated like a personal pick instead of endless stock.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-12 grid grid-cols-3 gap-px bg-[#282828] border border-[#282828]"
          >
            {[
              { num: '01', label: 'Curated units' },
              { num: 'SCL', label: 'Based in Chile' },
              { num: 'DM', label: 'Reserve direct' },
            ].map(({ num, label }) => (
              <div key={label} className="bg-[#0A0A0A] p-4">
                <p className="text-2xl font-light text-[#FAFAFA]">{num}</p>
                <p className="mt-2 text-[10px] uppercase tracking-editorial text-[#606060]">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="min-h-[420px] lg:col-span-5"
        >
          <img
            src={image}
            alt="HUNTERXCAPS archive selection"
            className="h-full min-h-[420px] w-full object-cover grayscale"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  )
}
