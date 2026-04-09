import SectionTitle from './SectionTitle'

const newsItems = [
  {
    id: 1,
    category: 'সরকারি বৃত্তি',
    date: '১০ এপ্রিল, ২০২৫',
    title: 'প্রধানমন্ত্রীর শিক্ষা সহায়তা ট্রাস্টের নতুন বৃত্তির আবেদন শুরু',
    desc: 'এই বছর মোট ২০,০০০ শিক্ষার্থীকে বৃত্তি প্রদান করা হবে। আবেদনের শেষ তারিখ ৩০ এপ্রিল, ২০২৫।',
    featured: true,
    color: 'bg-green-100 text-green-800',
  },
  {
    id: 2,
    category: 'আন্তর্জাতিক বৃত্তি',
    date: '০৮ এপ্রিল, ২০২৫',
    title: 'জাপান সরকারের মনবুকাগাকুশো বৃত্তির আবেদন প্রক্রিয়া শুরু',
    desc: 'জাপানে উচ্চশিক্ষার সুযোগ পেতে আগ্রহীদের জন্য বিশেষ সুযোগ।',
    featured: false,
    color: 'bg-blue-100 text-blue-800',
  },
  {
    id: 3,
    category: 'বিশ্ববিদ্যালয় বৃত্তি',
    date: '০৫ এপ্রিল, ২০২৫',
    title: 'ঢাকা বিশ্ববিদ্যালয়ের মেধা বৃত্তির ফলাফল প্রকাশিত হয়েছে',
    desc: 'এই বছর ৫০০ জন শিক্ষার্থী মেধা বৃত্তি পেয়েছেন।',
    featured: false,
    color: 'bg-purple-100 text-purple-800',
  },
  {
    id: 4,
    category: 'গবেষণা বৃত্তি',
    date: '০২ এপ্রিল, ২০২৫',
    title: 'বাংলাদেশ বিজ্ঞান ও শিল্প গবেষণা পরিষদের গবেষণা বৃত্তি আহ্বান',
    desc: 'বিজ্ঞান ও প্রযুক্তি বিষয়ক গবেষণার জন্য বিশেষ বৃত্তি প্রদান করা হবে।',
    featured: false,
    color: 'bg-orange-100 text-orange-800',
  },
]

export default function NewsPreview() {
  const featured = newsItems.find((n) => n.featured)
  const others = newsItems.filter((n) => !n.featured)

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between mb-10 gap-4">
          <SectionTitle
            title="সাম্প্রতিক সংবাদ"
            subtitle="বৃত্তি সংক্রান্ত সর্বশেষ খবর"
            center={false}
          />
          <a href="#" className="text-green-700 text-sm font-medium hover:underline flex items-center gap-1">
            সব দেখুন
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Featured large card */}
          {featured && (
            <div className="lg:col-span-3 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="h-48 bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center relative">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <div className="absolute top-4 left-4">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${featured.color}`}>
                    {featured.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 text-white/70 text-xs">{featured.date}</div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-gray-800 text-lg mb-2 leading-snug">{featured.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{featured.desc}</p>
                <a href="#" className="text-green-700 text-sm font-medium hover:underline">বিস্তারিত পড়ুন →</a>
              </div>
            </div>
          )}

          {/* Other news cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {others.map((item) => (
              <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${item.color}`}>{item.category}</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 text-sm leading-snug line-clamp-2 mb-1">{item.title}</h4>
                  <div className="text-gray-400 text-xs">{item.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
