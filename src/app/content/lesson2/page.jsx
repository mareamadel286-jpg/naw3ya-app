import Link from "next/link";

export default function Lesson2() {
  return (
    <div dir="rtl" className="min-h-screen bg-stone-50 p-6 md:p-12 text-right">

      {/* رجوع */}
      <Link href="/content" className="inline-block mb-6 text-blue-700 font-bold">
        ← الرجوع للدروس
      </Link>

      {/* العنوان */}
      <h1 className="text-4xl md:text-5xl font-black text-blue-900 mb-12 text-center">
        إبداع الفنون الفرعونية
      </h1>

      {/* الكروت */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* النحت */}
        <div className="bg-white p-6 rounded-[2rem] shadow-lg border-b-8 border-blue-900">
          <img src="/images/3.jpeg" className="w-full h-56 object-cover rounded-xl mb-4" />
          <h3 className="text-xl font-bold text-blue-900 mb-2">فن النحت</h3>
          <p className="text-stone-600">
            تمثال أبو الهول يوضح براعة المصريين في تحويل الصخر إلى فن عظيم.
          </p>
        </div>

        {/* الرسم */}
        <div className="bg-white p-6 rounded-[2rem] shadow-lg border-b-8 border-blue-900">
          <img src="/images/5.jpeg" className="w-full h-56 object-cover rounded-xl mb-4" />
          <h3 className="text-xl font-bold text-blue-900 mb-2">الرسم والنقش</h3>
          <p className="text-stone-600">
            استخدم المصريون الألوان الطبيعية للنقش على جدران المعابد والمقابر.
          </p>
        </div>

        {/* الموسيقى */}
        <div className="bg-white p-6 rounded-[2rem] shadow-lg border-b-8 border-blue-900">
          <img src="/images/6.jpeg" className="w-full h-56 object-cover rounded-xl mb-4" />
          <h3 className="text-xl font-bold text-blue-900 mb-2">الموسيقى</h3>
          <p className="text-stone-600">
            اخترع المصريون آلة الهارب ودمجوا الموسيقى في حياتهم وطقوسهم.
          </p>
        </div>

      </div>

      {/* الفيديو */}
      <div className="mt-16 text-center bg-blue-50 p-8 rounded-2xl border">
        <p className="text-xl font-bold text-blue-900 mb-4">
          شاهد فيديو توضيحي 👇
        </p>

        <a
          href="https://youtu.be/z24eXcuTGvs?si=ASzX535qSjbwg_of"
          target="_blank"
          className="bg-red-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-red-700 transition"
        >
          🎥 مشاهدة الفيديو
        </a>
      </div>

      {/* زر السابق */}
      <div className="text-center mt-10">
        <Link href="/content/lesson1" className="text-blue-700 font-bold">
          ← الرجوع للعمارة
        </Link>
      </div>

    </div>
  );
}