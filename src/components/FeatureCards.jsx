import SectionTitle from './SectionTitle'

const features = [
  {
    icon: '📋',
    title: 'বৃত্তির তথ্য',
    desc: 'দেশ-বিদেশের সকল বৃত্তির আপডেট তথ্য এক জায়গায় পাবেন। সরকারি ও বেসরকারি সকল বৃত্তির তালিকা।',
  },
  {
    icon: '✏️',
    title: 'অনলাইন আবেদন',
    desc: 'সহজেই অনলাইনে বৃত্তির জন্য আবেদন করুন। ঘরে বসেই সম্পন্ন করুন সম্পূর্ণ আবেদন প্রক্রিয়া।',
  },
  {
    icon: '📊',
    title: 'ফলাফল যাচাই',
    desc: 'বৃত্তির ফলাফল দ্রুত ও সহজে যাচাই করুন। রোল নম্বর দিয়ে তাৎক্ষণিক ফলাফল জানুন।',
  },
]

export default function FeatureCards() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle title="আমাদের সেবাসমূহ" subtitle="বৃত্তি কেন্দ্রের মাধ্যমে যা পাবেন" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition hover:-translate-y-1 border-t-4 border-primary"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold text-primary mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
