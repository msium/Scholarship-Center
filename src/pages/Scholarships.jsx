import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Scholarships() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">সকল বৃত্তি</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">
            এই পেজটি শীঘ্রই আসছে। বৃত্তির সম্পূর্ণ তালিকা এবং অনুসন্ধান সুবিধা শীঘ্রই যোগ করা হবে।
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8 text-left max-w-lg mx-auto">
            <h3 className="font-semibold text-yellow-800 mb-2">শীঘ্রই আসছে</h3>
            <ul className="text-yellow-700 text-sm space-y-1 list-disc list-inside">
              <li>উন্নত অনুসন্ধান ও ফিল্টার সুবিধা</li>
              <li>বৃত্তির বিস্তারিত তথ্য</li>
              <li>অনলাইন আবেদন প্রক্রিয়া</li>
              <li>আবেদন ট্র্যাকিং সিস্টেম</li>
            </ul>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors"
          >
            হোমে ফিরে যান
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
