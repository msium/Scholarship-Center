import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">বৃ</div>
            <div>
              <div className="text-white font-bold">বৃত্তি কেন্দ্র</div>
              <div className="text-gray-400 text-xs">Scholarship Center</div>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            বাংলাদেশের মেধাবী শিক্ষার্থীদের জন্য বৃত্তির তথ্য ও আবেদনের একমাত্র নির্ভরযোগ্য প্ল্যাটফর্ম।
          </p>
          <div className="flex gap-3">
            {['f', 't', 'in', 'yt'].map((icon) => (
              <a key={icon} href="#" className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs hover:bg-secondary transition">
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-4">দ্রুত লিঙ্ক</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: 'হোম', to: '/' },
              { label: 'বৃত্তি সমূহ', to: '/scholarships' },
              { label: 'আবেদন করুন', to: '/scholarships' },
              { label: 'ফলাফল', to: '/scholarships' },
              { label: 'লগইন', to: '/login' },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="hover:text-white hover:translate-x-1 inline-block transition">
                  → {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold mb-4">যোগাযোগ</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <span>📍</span>
              <span>বৃত্তি কেন্দ্র, ঢাকা-১२०७, বাংলাদেশ</span>
            </li>
            <li className="flex gap-2">
              <span>📞</span>
              <span>+880 1700-000000</span>
            </li>
            <li className="flex gap-2">
              <span>✉️</span>
              <span>info@scholarshipcenter.com.bd</span>
            </li>
            <li className="flex gap-2">
              <span>🕒</span>
              <span>শনি - বৃহঃ: সকাল ৯টা - রাত ৬টা</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-bold mb-4">নিউজলেটার</h4>
          <p className="text-sm text-gray-400 mb-3">সর্বশেষ বৃত্তির তথ্য সরাসরি আপনার ইমেইলে পান।</p>
          <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="আপনার ইমেইল দিন"
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="bg-accent hover:bg-yellow-500 text-white font-semibold px-4 py-2 rounded-lg text-sm transition"
            >
              সদস্য হন
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © २०२५ বৃত্তি কেন্দ্র। সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  )
}
