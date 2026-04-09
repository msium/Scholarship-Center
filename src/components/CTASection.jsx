import { Link } from 'react-router-dom'

export default function CTASection() {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-16 text-white text-center">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">আজই আবেদন করুন</h2>
        <p className="text-blue-100 mb-8 text-lg">
          আপনার স্বপ্নের বৃত্তি পেতে এখনই নিবন্ধন করুন এবং হাজারো সুযোগের দরজা খুলুন।
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/login"
            className="bg-accent hover:bg-yellow-500 text-white font-bold px-10 py-3 rounded-lg transition shadow-lg text-lg"
          >
            নিবন্ধন করুন
          </Link>
          <Link
            to="/scholarships"
            className="border-2 border-white text-white hover:bg-white hover:text-primary font-bold px-10 py-3 rounded-lg transition text-lg"
          >
            বৃত্তি দেখুন
          </Link>
        </div>
      </div>
    </section>
  )
}
