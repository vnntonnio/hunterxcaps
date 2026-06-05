export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-[#EFEFEF] text-[#404040]',
    available: 'bg-[#0A0A0A] text-[#FAFAFA]',
    sold: 'bg-[#E0E0E0] text-[#888888]',
    reserved: 'bg-[#404040] text-[#FAFAFA]',
    new: 'bg-[#0A0A0A] text-[#FAFAFA]',
  }

  return (
    <span
      className={`
        inline-block px-2.5 py-1 text-[10px] font-medium uppercase tracking-editorial
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  )
}
