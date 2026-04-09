import { Link } from 'react-router-dom'
import SectionTitle from './SectionTitle'

const scholarships = [
  { id: 1, name: 'প্রধানমন্ত্রী বৃত্তি', org: 'বাংলাদেশ সরকার', level: 'স্নাতক', deadline: '३० এপ্রিল २०२५', type: 'সরকারি', amount: '८,००० টাকা/মাস' },
  { id: 2, name: 'জাপান MEXT বৃত্তি', org: 'জাপান সরকার', level: 'स्नातकोत्तर', deadline: '१५ মে २०२५', type: 'আন্তর্জাতিক', amount: 'সম্পূর্ণ অর্থায়িত' },
  { id: 3, name: 'ব্র্যাক বৃত্তি', org: 'ব্র্যাক বিশ্ববিদ্যালয়', level: 'স্नাতक', deadline: '२० মে २०२५', type: 'বেসরকারি', amount: 'টিউশন ফি মওকুফ' },
  { id: 4, name: 'ঢাকা বিশ্ববিদ্যালয় বৃত্তি', org: 'ঢাকা বিশ্ববিদ্যালয়', level: 'স্नातक', deadline: '१० মে २०२५', type: 'বিশ্ববিদ্যালয়', amount: '५,००० টাকা/মাস' },
  { id: 5, name: 'কমনওয়েলথ বৃত্তি', org: 'UK Government', level: 'পিএইচডি', deadline: '३१ মার्च २०२५', type: 'আন্তর্জাতিক', amount: 'সম্পূর্ণ অর্থায়িত' },
  { id: 6, name: 'বিজ্ঞান অলিম্পিয়াড বৃত্তি', org: 'বিজ্ঞান ও প্রযুক্তি মন্ত্রণালয়', level: 'উচ্চ মাধ্যমিক', deadline: '२५ एপ्रिल २०२५', type: 'সরকারি', amount: '३,००० টাকা/মাস' },
]

const typeColors = {
  'সরকারি': 'bg-green-100 text-green-700',
  'আন্তর্জাতিক': 'bg-blue-100 text-blue-700',
  'বেসরকারি': 'bg-purple-100 text-purple-700',
  'বিশ্ববিদ্যালয়': 'bg-orange-100 text-orange-700',
}

export default function ScholarshipGrid() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle title="সক্রিয় বৃত্তি সমূহ" subtitle="এখনই আবেদন করুন" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {scholarships.map((s) => (
            <div key={s.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-5 border border-gray-100">
              <div className="flex justify-between items-start mb-3">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${typeColors[s.type] || 'bg-gray-100 text-gray-600'}`}>
                  {s.type}
                </span>
                <span className="text-xs text-red-500 font-medium">⏰ {s.deadline}</span>
              </div>
              <h3 className="font-bold text-primary text-base mb-1">{s.name}</h3>
              <p className="text-gray-500 text-sm mb-1">🏢 {s.org}</p>
              <p className="text-gray-500 text-sm mb-2">🎓 {s.level}</p>
              <div className="bg-accent bg-opacity-10 text-accent text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4">
                💰 {s.amount}
              </div>
              <div className="flex gap-2">
                <Link
                  to="/scholarships"
                  className="flex-1 bg-primary text-white text-center text-sm py-2 rounded-lg hover:bg-secondary transition font-medium"
                >
                  আবেদন করুন
                </Link>
                <Link
                  to="/scholarships"
                  className="flex-1 border border-primary text-primary text-center text-sm py-2 rounded-lg hover:bg-primary hover:text-white transition font-medium"
                >
                  বিস্তারিত
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link
            to="/scholarships"
            className="inline-block bg-primary text-white px-10 py-3 rounded-lg hover:bg-secondary transition font-semibold shadow-md"
          >
            আরও বৃত্তি দেখুন →
          </Link>
        </div>
      </div>
    </section>
  )
}
