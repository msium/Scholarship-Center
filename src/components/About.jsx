import SectionTitle from './SectionTitle'

export default function About() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Emblem / Logo */}
          <div className="flex justify-center">
            <div className="relative w-72 h-72">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-8 border-green-100" />
              <div className="absolute inset-4 rounded-full border-4 border-green-200" />
              {/* Inner content */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-green-700 to-green-900 flex flex-col items-center justify-center text-white shadow-2xl">
                {/* Torch icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-2 text-yellow-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <div className="font-bold text-lg text-center leading-tight px-4">বৃত্তি কেন্দ্র</div>
                <div className="text-xs text-green-200 mt-1">Scholarship Center</div>
                <div className="text-xs text-yellow-300 mt-2 tracking-wider">বাংলাদেশ</div>
              </div>
              {/* Decorative dots */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <div
                  key={deg}
                  className="absolute w-3 h-3 rounded-full bg-green-400"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${deg}deg) translateY(-140px) translate(-50%, -50%)`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Text content */}
          <div>
            <SectionTitle title="আমাদের সম্পর্কে" subtitle="বৃত্তি কেন্দ্রের পরিচয়" center={false} />
            <p className="text-gray-600 leading-relaxed mb-4">
              বৃত্তি কেন্দ্র বাংলাদেশের শিক্ষার্থীদের জন্য একটি অগ্রণী অনলাইন প্ল্যাটফর্ম। আমরা দেশের মেধাবী ও অসচ্ছল শিক্ষার্থীদের বৃত্তি সুযোগ খুঁজে পেতে এবং সফলভাবে আবেদন করতে সাহায্য করি।
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              সরকারি বৃত্তি, বেসরকারি সংস্থার বৃত্তি, বিদেশে উচ্চশিক্ষার সুযোগ সহ সব ধরনের শিক্ষা সহায়তার তথ্য আমাদের কাছে পাওয়া যায়। আমাদের বিশেষজ্ঞ দল সার্বক্ষণিক আপনাকে সহায়তা করতে প্রস্তুত।
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { icon: '🎯', text: 'লক্ষ্যভিত্তিক পরামর্শ' },
                { icon: '✅', text: 'বিশ্বস্ত তথ্যভান্ডার' },
                { icon: '🌐', text: 'আন্তর্জাতিক সুযোগ' },
                { icon: '📞', text: '২৪/৭ সহায়তা' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-gray-700 text-sm">
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <a
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors"
            >
              আরো পড়ুন
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
