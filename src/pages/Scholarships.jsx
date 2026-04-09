import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Scholarships() {
  return (
    <div>
      <Header />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-3xl font-bold text-primary mb-2">বৃত्तি সমূহ</h1>
          <p className="text-gray-500 mb-6">এই পেজটি শীঘ্রই আসছে। ব্যাকএন্ড ইন্টিগ্রেশনের পর সম্পূর্ণ তালিকা পাওয়া যাবে।</p>
          <a href="/" className="inline-block bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition">
            হোমে ফিরুন
          </a>
        </div>
      </main>
      <Footer />
    </div>
  )
}
