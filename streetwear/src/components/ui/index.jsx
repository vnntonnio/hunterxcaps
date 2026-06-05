// Container.jsx
export function Container({ children, className = '', size = 'default' }) {
  const sizes = {
    default: 'max-w-screen-xl',
    narrow: 'max-w-screen-lg',
    wide: 'max-w-screen-2xl',
    full: 'max-w-full',
  }

  return (
    <div className={`mx-auto px-5 md:px-8 lg:px-12 ${sizes[size]} ${className}`}>
      {children}
    </div>
  )
}

// SectionTitle.jsx
export function SectionTitle({ label, title, subtitle, align = 'left', className = '' }) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }

  return (
    <div className={`${alignClass[align]} ${className}`}>
      {label && (
        <p className="text-[10px] uppercase tracking-editorial text-[#888888] mb-3">
          {label}
        </p>
      )}
      {title && (
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-display text-[#0A0A0A] leading-tight">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="mt-4 text-sm text-[#888888] font-light max-w-md leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
