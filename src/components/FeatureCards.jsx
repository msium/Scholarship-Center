import SectionTitle from './SectionTitle'

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: 'বৃত্তি অনুসন্ধান',
    desc: 'সরকারি ও বেসরকারি সকল বৃত্তির তথ্য এক জায়গায় পাবেন। সহজেই অনুসন্ধান করুন এবং আবেদন করুন।',
    color: 'bg-green-50 text-green-700',
    border: 'border-green-100',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: 'আবেদন ট্র্যাকিং',
    desc: 'আপনার বৃত্তির আবেদনের অগ্রগতি সহজেই ট্র্যাক করুন। প্রতিটি ধাপে আপডেট পান।',
    color: 'bg-blue-50 text-blue-700',
    border: 'border-blue-100',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'বিশেষজ্ঞ পরামর্শ',
    desc: 'অভিজ্ঞ শিক্ষা পরামর্শদাতাদের সাথে কথা বলুন। বৃত্তি আবেদনে সর্বোত্তম সহায়তা পান।',
    color: 'bg-yellow-50 text-yellow-700',
    border: 'border-yellow-100',
  },
]

export default function FeatureCards() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          title="আমাদের সেবাসমূহ"
          subtitle="আমরা আপনাকে সেরা বৃত্তি খুঁজে পেতে সাহায্য করি"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div key={f.title} className={`rounded-2xl border ${f.border} p-8 flex flex-col items-start gap-4 hover:shadow-lg transition-shadow`}>
              <div className={`${f.color} rounded-xl p-3`}>{f.icon}</div>
              <h3 className="text-lg font-bold text-gray-800">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
