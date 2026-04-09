export default function SectionTitle({ title, subtitle, center = true }) {
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{title}</h2>
      {subtitle && <p className="text-gray-500 text-sm md:text-base">{subtitle}</p>}
      <div className={`mt-3 h-1 w-16 bg-green-600 rounded ${center ? 'mx-auto' : ''}`} />
    </div>
  )
}
