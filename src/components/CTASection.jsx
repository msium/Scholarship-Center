import { Link } from 'react-router-dom'

export default function CTASection() {
  return (
    <section className="py-16 bg-gradient-to-r from-green-800 to-green-900 text-white">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          আজই শুরু করুন আপনার বৃত্তির যাত্রা
        </h2>
        <p className="text-green-200 text-sm md:text-base mb-8 max-w-2xl mx-auto leading-relaxed">
          বিনামূল্যে নিবন্ধন করুন এবং হাজারো বৃত্তির সুযোগ আনলক করুন।
          আমাদের বিশেষজ্ঞ দল আপনাকে সফলতার পথে গাইড করতে প্রস্তুত।
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/register"
            className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg transition-colors shadow-lg"
          >
            বিনামূল্যে নিবন্ধন করুন
          </Link>
          <Link
            to="/scholarships"
            className="px-8 py-3 border-2 border-white/50 hover:bg-white/10 text-white font-semibold rounded-lg transition-colors"
          >
            বৃত্তি দেখুন
          </Link>
        </div>

        {/* Features row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '✓', text: 'বিনামূল্যে' },
            { icon: '✓', text: 'নিরাপদ' },
            { icon: '✓', text: 'বিশ্বস্ত' },
            { icon: '✓', text: '২৪/৭ সহায়তা' },
          ].map((item) => (
            <div key={item.text} className="flex items-center justify-center gap-2 text-green-300 text-sm">
              <span className="font-bold text-yellow-400">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
