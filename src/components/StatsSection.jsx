import SectionTitle from './SectionTitle'

const stats = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    value: '১০,০০০+',
    label: 'শিক্ষার্থী উপকৃত',
    sub: 'সারা বাংলাদেশ থেকে',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    value: '৫০০+',
    label: 'বৃত্তি কার্যক্রম',
    sub: 'দেশে ও বিদেশে',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    value: '৫০+',
    label: 'অংশীদার প্রতিষ্ঠান',
    sub: 'বিশ্ববিদ্যালয় ও সংস্থা',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
]

export default function StatsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          title="আমাদের সাফল্য"
          subtitle="সংখ্যায় আমাদের অর্জন"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className={`${s.bg} ${s.color} rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4`}>
                {s.icon}
              </div>
              <div className={`text-4xl font-bold ${s.color} mb-1`}>{s.value}</div>
              <div className="text-gray-800 font-semibold text-lg mb-1">{s.label}</div>
              <div className="text-gray-400 text-sm">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
