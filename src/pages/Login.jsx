import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50 py-16">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-full bg-green-700 flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                বৃ
              </div>
              <h1 className="text-2xl font-bold text-gray-800">লগইন করুন</h1>
              <p className="text-gray-500 text-sm mt-1">আপনার অ্যাকাউন্টে প্রবেশ করুন</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ইমেইল / ফোন নম্বর
                </label>
                <input
                  type="email"
                  placeholder="আপনার ইমেইল লিখুন"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  পাসওয়ার্ড
                </label>
                <input
                  type="password"
                  placeholder="আপনার পাসওয়ার্ড লিখুন"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-gray-600">
                  <input type="checkbox" className="rounded border-gray-300 text-green-600" />
                  মনে রাখুন
                </label>
                <a href="#" className="text-green-700 hover:underline">পাসওয়ার্ড ভুলে গেছেন?</a>
              </div>
              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                লগইন করুন
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
              অ্যাকাউন্ট নেই?{' '}
              <Link to="/register" className="text-green-700 font-medium hover:underline">
                নিবন্ধন করুন
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
