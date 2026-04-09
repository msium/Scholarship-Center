import SectionTitle from './SectionTitle'

const news = [
  {
    id: 1,
    date: '০৫ এপ্রিল, २०२५',
    category: 'সরকারি বৃত্তি',
    title: 'প্রধানমন্ত্রীর শিক্ষা সহায়তা বৃত্তি २०२५-२० আবেদন শুরু',
    desc: 'প্রাথমিক থেকে স্নাতক পর্যন্ত সকল শিক্ষার্থীরা এই বৃত্তির জন্য আবেদন করতে পারবেন। আবেদনের শেষ তারিখ ३० এপ্রিল २०२५।',
    featured: true,
  },
  {
    id: 2,
    date: '०३ এপ্রিল, २०२५',
    category: 'আন্তর্জাতিক বৃত্তি',
    title: 'জাপান সরকারের মনবুকাগাকুশো বৃত্তি আবেদন চলছে',
    desc: 'স্নাতক ও স্নাতকোত্তর পর্যায়ের জন্য।',
    featured: false,
  },
  {
    id: 3,
    date: '०१ এপ্রिल, २०२५',
    category: 'বেসরকারি বৃত্তি',
    title: 'ব্র্যাক বিশ্ববিদ্যালয় বৃত্তি কর্মসূচি ঘোষণা',
    desc: 'মেধা ও আর্থিক অবস্থার ভিত্তিতে নির্বাচন।',
    featured: false,
  },
]

export default function NewsSection() {
  const featured = news.find((n) => n.featured)
  const others = news.filter((n) => !n.featured)

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle title="সর্বশেষ সংবাদ" subtitle="বৃত্তি সংক্রান্ত সর্বশেষ আপডেট" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured */}
          <div className="lg:col-span-2 bg-gradient-to-br from-primary to-secondary text-white rounded-xl overflow-hidden shadow-lg">
            <div className="p-8">
              <span className="bg-accent text-white text-xs px-2 py-1 rounded-full">{featured.category}</span>
              <p className="text-blue-200 text-xs mt-3 mb-2">{featured.date}</p>
              <h3 className="text-xl font-bold mb-3">{featured.title}</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-4">{featured.desc}</p>
              <a href="#" className="inline-block bg-white text-primary font-semibold px-4 py-2 rounded-lg text-sm hover:bg-gray-100 transition">
                বিস্তারিত পড়ুন →
              </a>
            </div>
          </div>

          {/* Others */}
          <div className="flex flex-col gap-4">
            {others.map((item) => (
              <div key={item.id} className="bg-gray-50 rounded-xl p-4 shadow-sm hover:shadow-md transition border-l-4 border-primary">
                <span className="bg-primary text-white text-xs px-2 py-0.5 rounded-full">{item.category}</span>
                <p className="text-gray-400 text-xs mt-2 mb-1">{item.date}</p>
                <h4 className="font-bold text-gray-800 text-sm mb-1">{item.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                <a href="#" className="text-primary text-xs font-semibold mt-2 inline-block hover:underline">বিস্তারিত →</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
