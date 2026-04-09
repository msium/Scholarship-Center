import SectionTitle from './SectionTitle'

const reasons = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'দ্রুত অনুসন্ধান',
    desc: 'মাত্র কয়েক সেকেন্ডে হাজারো বৃত্তির মধ্য থেকে আপনার উপযুক্ত বৃত্তি খুঁজে নিন।',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: 'নিরাপদ ও বিশ্বস্ত',
    desc: 'আমাদের প্ল্যাটফর্ম সম্পূর্ণ নিরাপদ। আপনার তথ্য সুরক্ষিত থাকে।',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    title: 'সময়মতো বিজ্ঞপ্তি',
    desc: 'নতুন বৃত্তির সুযোগ এবং আবেদনের শেষ তারিখের আগে সময়মতো জানান পাবেন।',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'বিনামূল্যে সহায়তা',
    desc: 'আমাদের সকল সেবা সম্পূর্ণ বিনামূল্যে। কোনো লুকানো চার্জ নেই।',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          title="কেন আমাদের বেছে নেবেন?"
          subtitle="আমরা কেন আলাদা"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow text-center">
              <div className={`${r.bg} ${r.color} rounded-xl w-16 h-16 flex items-center justify-center mx-auto mb-4`}>
                {r.icon}
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{r.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
