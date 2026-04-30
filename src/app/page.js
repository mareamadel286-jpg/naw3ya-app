import Link from 'next/link';

export default function HomePage() {
  return (
    <div dir="rtl" className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-blue-50 to-white p-6">
      <div className="max-w-2xl text-center">
        
        <h1 className="text-5xl font-extrabold text-blue-900 mb-6 tracking-tight">
          منصة "نوعية" التعليمية
        </h1>

        <p className="text-xl text-gray-600 mb-10 leading-relaxed">
          مرحباً بك في منصتك المتخصصة لتعلم تاريخ الفنون والعمارة المصرية القديمة بأسلوب تفاعلي حديث.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Link href="/content" 
            className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200">
            ابدأ التعلم الآن
          </Link>

          <Link href="/exam" 
            className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-2xl font-bold hover:bg-blue-50 transition-all">
            اختبر معلوماتك
          </Link>
        </div>

        {/* الجملة + لينك الفيديو */}
        <p className="text-lg text-gray-700 mb-3">
          لمشاهدة المزيد اضغط على الرابط 👇
        </p>

        <a
          href="https://youtu.be/z24eXcuTGvs?si=ASzX535qSjbwg_of"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-bold transition"
        >
          🎥 مشاهدة الفيديو
        </a>

      </div>
    </div>
  );
}