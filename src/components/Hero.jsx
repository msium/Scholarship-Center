import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-blue-900" />
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 text-center text-white">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
          বাংলাদেশের সেরা বৃত্তি পোর্টাল
        </div>

        {/* Bengali heading */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
          বাংলাদেশের শিক্ষার্থীদের জন্য
          <br />
          <span className="text-yellow-400">সেরা বৃত্তি সুযোগ</span>
        </h1>

        {/* English subheading */}
        <p className="text-lg md:text-xl text-green-200 mb-4 font-medium">
          Best Scholarship Opportunities for Bangladeshi Students
        </p>

        {/* Bengali subtitle */}
        <p className="text-base md:text-lg text-white/80 mb-8">
          স্বপ্নের শিক্ষা অর্জনে আমরা আপনার পাশে
        </p>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-white/70 text-sm md:text-base mb-10 leading-relaxed">
          সরকারি ও বেসরকারি বৃত্তি, বিদেশে উচ্চশিক্ষার সুযোগ, এবং শিক্ষা সহায়তা কার্যক্রম সম্পর্কে
          সঠিক তথ্য ও গাইডলাইন পেতে আমাদের সাথে থাকুন।
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/scholarships"
            className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-semibold rounded-lg transition-colors shadow-lg shadow-yellow-500/30"
          >
            বৃত্তি খুঁজুন
          </Link>
          <Link
            to="/about"
            className="px-8 py-3 border-2 border-white/50 hover:bg-white/10 text-white font-semibold rounded-lg transition-colors"
          >
            আরো জানুন
          </Link>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '৫০০+', label: 'বৃত্তি তালিকাভুক্ত' },
            { value: '১০,০০০+', label: 'শিক্ষার্থী উপকৃত' },
            { value: '৫০+', label: 'সহযোগী প্রতিষ্ঠান' },
            { value: '১৫+', label: 'দেশের সুযোগ' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="text-2xl md:text-3xl font-bold text-yellow-400">{stat.value}</div>
              <div className="text-white/70 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
