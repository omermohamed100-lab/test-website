import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="flex-grow bg-slate-50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl font-extrabold text-brand-900 mb-8">About Us</h1>
        <div className="glass-panel p-8 rounded-2xl">
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            The Egyptian Society of Osteopathic Medicine (EGSOM) is the leading professional body for osteopaths in Egypt. We are committed to the advancement of osteopathic healthcare, maintaining high standards of clinical practice, and supporting the ongoing professional development of our members.
          </p>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            Our mission is to integrate osteopathic principles into the wider healthcare system in Egypt, ensuring that patients have access to safe, effective, and holistic care.
          </p>
          <div className="mt-8">
            <Link href="/" className="text-brand-600 hover:text-brand-800 font-medium inline-flex items-center gap-2 transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
