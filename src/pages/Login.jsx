import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Login() {
  return (
    <div>
      <Header />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">বৃ</div>
            <h2 className="text-2xl font-bold text-primary">লগইন করুন</h2>
            <p className="text-gray-500 text-sm mt-1">বৃত্তি কেন্দ্রে স্বাগতম</p>
          </div>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ইমেইল / মোবাইল</label>
              <input
                type="text"
                placeholder="আপনার ইমেইল বা মোবাইল নম্বর"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">পাসওয়ার্ড</label>
              <input
                type="password"
                placeholder="পাসওয়ার্ড দিন"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="rounded" /> আমাকে মনে রাখুন
              </label>
              <a href="#" className="text-primary hover:underline">পাসওয়ার্ড ভুলে গেছেন?</a>
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-secondary transition text-sm"
            >
              লগইন
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            অ্যাকাউন্ট নেই?{' '}
            <Link to="/register" className="text-primary font-semibold hover:underline">রেজিস্ট্রেশন করুন</Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
