import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-[#0A0A0A] text-[#FAFAFA] hover:bg-[#282828] border border-[#0A0A0A]',
  secondary: 'bg-transparent text-[#0A0A0A] border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAFAFA]',
  ghost: 'bg-transparent text-[#0A0A0A] hover:bg-[#EFEFEF] border border-transparent',
  white: 'bg-[#FAFAFA] text-[#0A0A0A] hover:bg-[#E0E0E0] border border-[#FAFAFA]',
  'white-outline': 'bg-transparent text-[#FAFAFA] border border-[#FAFAFA] hover:bg-[#FAFAFA] hover:text-[#0A0A0A]',
}

const sizes = {
  sm: 'px-4 py-2 text-xs tracking-editorial',
  md: 'px-6 py-3 text-xs tracking-editorial',
  lg: 'px-8 py-4 text-sm tracking-editorial',
  xl: 'px-12 py-5 text-sm tracking-editorial',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.97 }}
      className={`
        inline-flex items-center justify-center gap-2
        font-sans font-medium uppercase
        transition-all duration-300 ease-out
        disabled:opacity-40 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  )
}
