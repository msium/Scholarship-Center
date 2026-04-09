import SectionTitle from './SectionTitle'

const stats = [
  { icon: '🎓', value: '৫০,০০০+', label: 'মোট শিক্ষার্থী' },
  { icon: '📚', value: '৫০০+', label: 'বৃত্তি প্রকার' },
  { icon: '🏆', value: '১০,০০০+', label: 'সফল আবেদন' },
]

export default function StatsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle title="আমাদের সাফল্য" subtitle="বৃত্তি কেন্দ্রের পরিসংখ্যান" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-gradient-to-br from-primary to-secondary text-white rounded-xl p-8 text-center shadow-lg"
            >
              <div className="text-5xl mb-3">{s.icon}</div>
              <div className="text-4xl font-bold mb-1">{s.value}</div>
              <div className="text-blue-100 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
