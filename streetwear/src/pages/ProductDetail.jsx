import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Instagram } from 'lucide-react'
import { getProductById, formatPrice } from '../data/products'
import { instagramService } from '../services/instagramService'
import Badge from '../components/ui/Badge'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    if (product) {
      document.title = `${product.nombre} - HUNTERXCAPS`
    }
  }, [product])

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAFA] px-5 text-center">
        <p className="mb-6 text-sm uppercase tracking-editorial text-[#A8A8A8]">
          Producto no encontrado
        </p>
        <Link
          to="/catalogo"
          className="border-b border-[#0A0A0A] pb-0.5 text-[11px] uppercase tracking-editorial text-[#0A0A0A]"
        >
          Volver al catalogo
        </Link>
      </div>
    )
  }

  const { nombre, precio, talla, estado, descripcion, imagenes, tags, categoria } = product
  const isAvailable = estado === 'Disponible'
  const images = imagenes || [product.imagen]

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-20">
      <div className="mx-auto max-w-[1500px] px-4 pb-16 sm:px-5 md:px-8 md:pb-20 lg:px-12">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-editorial text-[#606060] transition-colors hover:text-[#0A0A0A] md:mb-10"
        >
          <ArrowLeft size={13} strokeWidth={1.5} />
          Volver
        </motion.button>

        <div className="grid gap-px border border-[#D8D8D8] bg-[#D8D8D8] lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-[#EFEFEF]"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                src={images[activeImage]}
                alt={nombre}
                className="h-full w-full object-cover object-center grayscale"
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-px bg-[#D8D8D8] border-t border-[#D8D8D8]">
                {images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setActiveImage(i)}
                    className={`aspect-square overflow-hidden bg-[#EFEFEF] transition-opacity ${
                      activeImage === i ? 'opacity-100' : 'opacity-45 hover:opacity-75'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="flex flex-col bg-[#FAFAFA] p-5 md:p-8 lg:p-10"
          >
            <div className="mb-8 flex items-center justify-between gap-4">
              <div className="text-[10px] uppercase tracking-editorial text-[#888888]">
                Product ID {String(product.id).padStart(2, '0')}
              </div>
              <Badge variant={isAvailable ? 'available' : 'sold'}>
                {estado}
              </Badge>
            </div>

            <p className="mb-3 text-[10px] uppercase tracking-editorial text-[#606060]">
              {categoria}
            </p>
            <h1 className="text-4xl font-medium uppercase leading-none text-[#0A0A0A] md:text-6xl">
              {nombre}
            </h1>
            <p className="mt-6 text-2xl font-medium text-[#0A0A0A]">
              {formatPrice(precio)}
            </p>

            <div className="mt-10 border-y border-[#D8D8D8]">
              {[
                ['Talla', talla],
                ['Estado', estado],
                ['Categoria', categoria],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between border-b border-[#D8D8D8] py-4 last:border-b-0">
                  <span className="text-[11px] uppercase tracking-editorial text-[#888888]">{label}</span>
                  <span className="text-sm capitalize text-[#0A0A0A]">{value}</span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm font-light leading-loose text-[#606060]">
              {descripcion}
            </p>

            {tags && tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#D8D8D8] px-3 py-1.5 text-[10px] uppercase tracking-editorial text-[#606060]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-10 space-y-3 lg:mt-auto lg:pt-10">
              {isAvailable ? (
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => instagramService.consultProduct(nombre, id)}
                  className="flex w-full items-center justify-center gap-3 bg-[#0A0A0A] py-4 text-[11px] font-medium uppercase tracking-editorial text-[#FAFAFA] transition-colors hover:bg-[#282828]"
                >
                  <Instagram size={14} strokeWidth={1.5} />
                  Consultar en Instagram
                </motion.button>
              ) : (
                <div className="flex w-full items-center justify-center bg-[#EFEFEF] py-4 text-[11px] font-medium uppercase tracking-editorial text-[#888888]">
                  Producto vendido
                </div>
              )}

              <p className="text-center text-[11px] uppercase tracking-editorial text-[#A8A8A8]">
                Pago, reserva y envio coordinado por DM
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
