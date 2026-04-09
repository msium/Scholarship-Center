import SectionTitle from './SectionTitle'

export default function AboutSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        {/* Emblem/Logo */}
        <div className="flex-1 flex justify-center">
          <div className="w-64 h-64 bg-primary rounded-full flex items-center justify-center shadow-2xl">
            <div className="text-center text-white">
              <div className="text-7xl mb-2">🏛️</div>
              <div className="text-lg font-bold">বৃত্তি কেন্দ্র</div>
              <div className="text-xs text-blue-200">Scholarship Center</div>
            </div>
          </div>
        </div>

        {/* Text content */}
        <div className="flex-1">
          <SectionTitle title="আমাদের সম্পর্কে" subtitle="" center={false} />
          <p className="text-gray-600 leading-relaxed mb-4">
            বৃত্তি কেন্দ্র বাংলাদেশের শিক্ষার্থীদের জন্য একটি অগ্রণী ডিজিটাল প্ল্যাটফর্ম। আমরা দেশের প্রতিটি মেধাবী শিক্ষার্থীকে তাদের স্বপ্ন পূরণে সহায়তা করতে প্রতিশ্রুতিবদ্ধ।
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            সরকারি, বেসরকারি, আন্তর্জাতিক সকল ধরনের বৃত্তির তথ্য এক জায়গায় পাওয়া যায়। আবেদন থেকে শুরু করে ফলাফল পর্যন্ত সম্পূর্ণ প্রক্রিয়া অনলাইনে সম্পন্ন করা সম্ভব।
          </p>
          <ul className="space-y-2 mb-6">
            {['স্বচ্ছ ও নিরপেক্ষ প্রক্রিয়া', 'দ্রুত ও সহজ আবেদন', '২৪/৭ সহায়তা সেবা', 'নিরাপদ তথ্য সংরক্ষণ'].map((item) => (
              <li key={item} className="flex items-center gap-2 text-gray-700 text-sm">
                <span className="text-green-500">✔</span> {item}
              </li>
            ))}
          </ul>
          <a href="/scholarships" className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition font-medium">
            আরও জানুন
          </a>
        </div>
      </div>
    </section>
  )
}
