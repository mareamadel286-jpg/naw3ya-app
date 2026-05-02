// src/app/content/page.jsx
import Link from "next/link";

export default function ContentPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-10 bg-stone-50 p-10 text-center">
      
      <h1 className="text-4xl font-black text-blue-900">
        اختر الدرس
      </h1>

      <div className="flex flex-col md:flex-row gap-6">

        <Link href="/content/lesson1" className="bg-blue-900 text-white px-8 py-4 rounded-2xl text-xl font-bold hover:bg-blue-800 transition">
          🏛️ الدرس الأول: العمارة
        </Link>

        <Link href="/content/lesson2" className="bg-green-700 text-white px-8 py-4 rounded-2xl text-xl font-bold hover:bg-green-600 transition">
          🎨 الدرس الثاني: الفنون
        </Link>

      </div>
    </div>
  );
}