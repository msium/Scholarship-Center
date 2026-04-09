import SectionTitle from './SectionTitle'

const reasons = [
  { icon: '🔒', title: 'নিরাপদ', desc: 'আপনার তথ্য সম্পূর্ণ নিরাপদ ও গোপনীয়' },
  { icon: '⚡', title: 'দ্রুত সেবা', desc: 'তাৎক্ষণিক আবেদন ও ফলাফল প্রদান' },
  { icon: '🌐', title: 'সর্বত্র গ্রহণযোগ্য', desc: 'দেশে ও বিদেশে সকল বৃত্তির তথ্য' },
  { icon: '💬', title: '২৪/৭ সহায়তা', desc: 'যেকোনো সময় আমাদের সাথে যোগাযোগ করুন' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">কেন আমাদের বেছে নেবেন?</h2>
          <p className="text-blue-200 text-sm">বৃত্তি কেন্দ্রের বিশেষত্ব</p>
          <div className="mt-3 h-1 w-16 bg-accent rounded mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="bg-white bg-opacity-10 rounded-xl p-6 text-center hover:bg-opacity-20 transition border border-white border-opacity-20"
            >
              <div className="text-4xl mb-3">{r.icon}</div>
              <h3 className="font-bold text-lg mb-2">{r.title}</h3>
              <p className="text-blue-200 text-sm">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
