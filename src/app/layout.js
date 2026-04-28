
// src/app/layout.js
import "./globals.css";
import Link from 'next/link';

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <nav className="bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
          <Link href="/" className="text-2xl font-black text-blue-600">نـوعـيـة</Link>
          <div className="flex gap-6 font-medium text-gray-600">
            <Link href="/" className="hover:text-blue-600">الرئيسية</Link>
            <Link href="/content" className="hover:text-blue-600">الدرس</Link>
            <Link href="/exam" className="hover:text-blue-600">الاختبار</Link>
            <Link href="/about" className="hover:text-blue-600">عن المنصة</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}