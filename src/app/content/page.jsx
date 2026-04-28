// src/app/content/page.jsx
import React from 'react';

export default function ContentPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-stone-50 p-6 md:p-12 font-sans text-right">
      <div className="max-w-6xl mx-auto">
        
        {/* العنوان الرئيسي */}
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-blue-900 mb-4 drop-shadow-sm">
            العمارة والفنون في بلدنا
          </h1>
          <div className="h-1.5 w-32 text-blue-900 mx-auto rounded-full"></div>
        </header>

        {/* --- أولاً: قسم العمارة --- */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <span className="bg-blue-900 text-white px-4 py-1 rounded-lg font-bold">1</span>
            <h2 className="text-3xl font-bold text-blue-900">العمارة عند المصريين القدماء</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* كرت هرم سقارة */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-blue-900/5 border border-stone-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img src="/images/1.jpeg" alt="هرم سقارة المدرج" className="w-full h-80 object-cover border-b-4 border-amber-500" />
              <div className="p-8">
                <h3 className="text-2xl font-black text-blue-900 mb-3">هرم سقارة المدرج</h3>
                <p className="text-stone-600 text-lg leading-relaxed">يعد أول بناء حجري ضخم في التاريخ. برع المصريون في تشييده باستخدام الجرانيت والبازلت.</p>
              </div>
            </div>

            {/* كرت المعابد */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-blue-900/5 border border-stone-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img src="/images/2.jpeg" alt="الأعمدة والمعابد" className="w-full h-80 object-cover border-b-4 border-amber-500" />
              <div className="p-8">
                <h3 className="text-2xl font-black text-blue-900 mb-3">المعابد والمسلات</h3>
                <p className="text-stone-600 text-lg leading-relaxed">بنى المصريون معابد ضخمة مثل الكرنك، وزينوها بمسلات حجرية لتسجيل أحداثهم التاريخية.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- ثانياً: قسم الفنون --- */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <span className="bg-blue-900 text-white px-4 py-1 rounded-lg font-bold">2</span>
            <h2 className="text-3xl font-bold text-blue-900">إبداع الفنون الفرعونية</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* كرت النحت - أضفنا الـ Hover هنا */}
            <div className="bg-white p-6 rounded-[2.5rem] shadow-lg border-b-8 border-blue-900 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img src="/images/3.jpeg" alt="أبو الهول" className="w-full h-56 object-cover rounded-[2rem] mb-6 shadow-md" />
              <h3 className="text-2xl font-bold text-blue-900 mb-3">فن النحت</h3>
              <p className="text-stone-600 leading-relaxed">تمثال أبو الهول يشهد على القوة والبراعة الفنية الفائقة في تحويل الصخر لتحفة فنية.</p>
            </div>

            {/* كرت الرسم - أضفنا الـ Hover هنا */}
            <div className="bg-white p-6 rounded-[2.5rem] shadow-lg border-b-8 border-blue-900 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img src="/images/5.jpeg" alt="الرسم الفرعوني" className="w-full h-56 object-cover rounded-[2rem] mb-6 shadow-md" />
              <h3 className="text-2xl font-bold text-blue-900 mb-3">الرسم والنقش</h3>
              <p className="text-stone-600 leading-relaxed">استخدم الفنان المصري الألوان الطبيعية للنقش على جدران المعابد والمقابر بدقة متناهية.</p>
            </div>

            {/* كرت الموسيقى - أضفنا الـ Hover هنا */}
            <div className="bg-white p-6 rounded-[2.5rem] shadow-lg border-b-8 border-blue-900 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img src="/images/6.jpeg" alt="آلة الهارب" className="w-full h-56 object-cover rounded-[2rem] mb-6 shadow-md" />
              <h3 className="text-2xl font-bold text-blue-900 mb-3">الموسيقى</h3>
              <p className="text-stone-600 leading-relaxed">ابتكر المصريون آلة "اله هارب" الوترية، ودمجوا الموسيقى في طقوسهم واحتفالاتهم.</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}