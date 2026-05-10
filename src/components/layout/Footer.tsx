import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white border-t border-brand-900 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="EGSOM Logo" className="w-10 h-10 object-contain bg-white rounded-full p-0.5" />
              <span className="font-bold text-xl">EGSOM</span>
            </Link>
            <p className="text-brand-200 text-sm max-w-md">
              The Egyptian Osteopathic Association is dedicated to promoting excellence in osteopathic education, practice, and research across Egypt and the Middle East.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-brand-200 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="/courses" className="text-brand-200 hover:text-white text-sm transition-colors">Courses & Training</Link></li>
              <li><Link href="/find-osteopath" className="text-brand-200 hover:text-white text-sm transition-colors">Find an Osteopath</Link></li>
              <li><Link href="/gallery" className="text-brand-200 hover:text-white text-sm transition-colors">Initiatives Gallery</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-400 mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-brand-200">
              <li>Cairo, Egypt</li>
              <li>no-reply@example.com</li>
              <li>+20 123 456 7890</li>
            </ul>
            <div className="mt-4">
              <Link href="/admin/login" className="text-brand-400 hover:text-white text-xs transition-colors">Admin Login</Link>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-brand-900 flex flex-col md:flex-row justify-between items-center">
          <p className="text-brand-400 text-sm">
            &copy; {new Date().getFullYear()} Egyptian Osteopathic Association. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
