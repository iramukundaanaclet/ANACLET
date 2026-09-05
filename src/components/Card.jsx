export default function Card({ children, className = '', as: Tag = 'div', ...props }) {
  return (
    <Tag
      className={`rounded-2xl border border-white/10 bg-navy-800/70 p-6 shadow-lg shadow-black/20 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
