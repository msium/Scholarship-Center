import { Link } from 'react-router-dom'
import SectionTitle from './SectionTitle'

const scholarships = [
  {
    id: 1,
    title: 'প্রধানমন্ত্রীর শিক্ষা সহায়তা ট্রাস্ট বৃত্তি',
    org: 'প্রধানমন্ত্রীর কার্যালয়',
    type: 'সরকারি',
    amount: '৫,০০০ - ১৫,০০০ টাকা/মাস',
    deadline: '৩০ এপ্রিল, ২০২৫',
    level: ['এসএসসি', 'এইচএসসি', 'স্নাতক'],
    color: 'bg-green-600',
    badgeColor: 'bg-green-100 text-green-800',
  },
  {
    id: 2,
    title: 'বাংলাদেশ সরকারের জাতীয় বৃত্তি',
    org: 'শিক্ষা মন্ত্রণালয়',
    type: 'সরকারি',
    amount: '৩,০০০ - ১০,০০০ টাকা/মাস',
    deadline: '১৫ মে, ২০২৫',
    level: ['স্নাতক', 'স্নাতকোত্তর'],
    color: 'bg-blue-600',
    badgeColor: 'bg-blue-100 text-blue-800',
  },
  {
    id: 3,
    title: 'ব্র্যাক মেধা বৃত্তি কার্যক্রম',
    org: 'ব্র্যাক',
    type: 'বেসরকারি',
    amount: '৮,০০০ টাকা/মাস',
    deadline: '৩১ মে, ২০২৫',
    level: ['এইচএসসি', 'স্নাতক'],
    color: 'bg-orange-500',
    badgeColor: 'bg-orange-100 text-orange-800',
  },
  {
    id: 4,
    title: 'জাপান সরকার মনবুকাগাকুশো বৃত্তি',
    org: 'জাপান এম্বাসি',
    type: 'আন্তর্জাতিক',
    amount: 'সম্পূর্ণ বিনামূল্যে',
    deadline: '২০ জুন, ২০২৫',
    level: ['স্নাতক', 'স্নাতকোত্তর', 'পিএইচডি'],
    color: 'bg-red-600',
    badgeColor: 'bg-red-100 text-red-800',
  },
  {
    id: 5,
    title: 'কমনওয়েলথ স্কলারশিপ প্রোগ্রাম',
    org: 'কমনওয়েলথ স্কলারশিপ কমিশন',
    type: 'আন্তর্জাতিক',
    amount: 'সম্পূর্ণ বিনামূল্যে',
    deadline: '৩০ জুন, ২০২৫',
    level: ['স্নাতকোত্তর', 'পিএইচডি'],
    color: 'bg-purple-600',
    badgeColor: 'bg-purple-100 text-purple-800',
  },
  {
    id: 6,
    title: 'গ্রামীণ ব্যাংক উচ্চশিক্ষা ঋণ বৃত্তি',
    org: 'গ্রামীণ ব্যাংক',
    type: 'বেসরকারি',
    amount: '৬,০০০ টাকা/মাস',
    deadline: '১০ মে, ২০২৫',
    level: ['স্নাতক'],
    color: 'bg-teal-600',
    badgeColor: 'bg-teal-100 text-teal-800',
  },
]

function ScholarshipCard({ s }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 flex flex-col">
      {/* Top bar */}
      <div className={`${s.color} h-2`} />
      <div className="p-5 flex flex-col flex-1">
        {/* Badge */}
        <div className="flex items-center justify-between mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${s.badgeColor}`}>{s.type}</span>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            শেষ: {s.deadline}
          </span>
        </div>

        <h3 className="font-bold text-gray-800 text-sm mb-1 leading-snug flex-1">{s.title}</h3>
        <p className="text-gray-400 text-xs mb-3">{s.org}</p>

        {/* Amount */}
        <div className="flex items-center gap-1.5 text-green-700 font-semibold text-sm mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {s.amount}
        </div>

        {/* Level tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {s.level.map((l) => (
            <span key={l} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{l}</span>
          ))}
        </div>

        <Link
          to="/scholarships"
          className="mt-auto block text-center py-2 border border-green-600 text-green-700 text-sm font-medium rounded-lg hover:bg-green-700 hover:text-white transition-colors"
        >
          বিস্তারিত দেখুন
        </Link>
      </div>
    </div>
  )
}

export default function ScholarshipGrid() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-end justify-between mb-10 gap-4">
          <SectionTitle
            title="সকল বৃত্তি"
            subtitle="আপনার উপযুক্ত বৃত্তি খুঁজুন"
            center={false}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map((s) => (
            <ScholarshipCard key={s.id} s={s} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/scholarships"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors shadow-sm"
          >
            আরো বৃত্তি দেখুন
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
