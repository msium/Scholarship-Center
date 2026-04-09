import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section
      className="relative bg-gradient-to-br from-primary via-secondary to-blue-800 text-white"
      style={{ minHeight: '520px' }}
    >
      {/* Overlay pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-block bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
            ২০२५-२०२६ শিক্ষাবর্ষ
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-3">
            বৃত্তি কেন্দ্র
          </h1>
          <h2 className="text-xl md:text-2xl font-medium mb-4 text-blue-100">
            Scholarship Center Bangladesh
          </h2>
          <p className="text-blue-100 text-base md:text-lg mb-8 max-w-lg">
            বাংলাদেশের মেধাবী শিক্ষার্থীদের জন্য বৃত্তি সংক্রান্ত তথ্য, আবেদন প্রক্রিয়া এবং ফলাফল জানার একমাত্র নির্ভরযোগ্য প্ল্যাটফর্ম।
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/scholarships"
              className="bg-accent hover:bg-yellow-500 text-white font-semibold px-8 py-3 rounded-lg transition shadow-lg"
            >
              বৃত্তির জন্য আবেদন করুন
            </Link>
            <Link
              to="/scholarships"
              className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-3 rounded-lg transition"
            >
              আরও জানুন
            </Link>
          </div>
        </div>

        {/* Hero image placeholder */}
        <div className="flex-1 flex justify-center">
          <div className="w-80 h-64 bg-white bg-opacity-10 rounded-2xl flex items-center justify-center border-2 border-white border-opacity-30">
            <div className="text-center text-white opacity-70">
              <div className="text-8xl mb-2">🎓</div>
              <div className="text-sm">বৃত্তি কেন্দ্র</div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 0V60H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
