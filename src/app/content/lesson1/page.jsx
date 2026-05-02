import Link from "next/link";

export default function Lesson1() {
  return (
    <div dir="rtl" className="min-h-screen bg-stone-50 p-6 md:p-12 text-right">

      {/* رجوع */}
      <Link href="/content" className="inline-block mb-6 text-blue-700 font-bold">
        ← الرجوع للدروس
      </Link>

      {/* العنوان */}
      <h1 className="text-4xl md:text-5xl font-black text-blue-900 mb-12 text-center">
        العمارة عند المصريين القدماء
      </h1>

      {/* المحتوى */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* هرم سقارة */}
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border">
          <img src="/images/1.jpeg" className="w-full h-80 object-cover" />
          <div className="p-8">
            <h3 className="text-2xl font-black text-blue-900 mb-3">
              هرم سقارة المدرج
            </h3>
            <p className="text-stone-600 text-lg">
              أول بناء حجري ضخم في التاريخ، استخدم فيه المصريون الجرانيت والبازلت بدقة مذهلة.
            </p>
          </div>
        </div>

        {/* المعابد */}
        <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border">
          <img src="/images/2.jpeg" className="w-full h-80 object-cover" />
          <div className="p-8">
            <h3 className="text-2xl font-black text-blue-900 mb-3">
              المعابد والمسلات
            </h3>
            <p className="text-stone-600 text-lg">
              بنى المصريون معابد ضخمة مثل الكرنك، وزينوها بالمسلات لتسجيل أحداثهم التاريخية.
            </p>
          </div>
        </div>

      </div>

      {/* زر التالي */}
      <div className="text-center mt-16">
        <Link href="/content/lesson2" className="bg-green-700 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-600 transition">
          التالي ← الفنون
        </Link>
      </div>

    </div>
  );
}