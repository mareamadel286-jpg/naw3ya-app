// src/app/exam/page.jsx
"use client";
import { useState } from 'react';

export default function ExamPage() {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [trueFalseAnswers, setTrueFalseAnswers] = useState({});
  const [completionAnswers, setCompletionAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  // 1. أسئلة الاختيار من متعدد
  const mcqQuestions = [
    { id: 'm1', q: "من أنواع الفنون في الحضارة الفرعونية:", options: ["الرسم فقط", "النحت والرسم والعمارة", "الزراعة فقط", "التجارة"], ans: "النحت والرسم والعمارة" },
    { id: 'm2', q: "كان المصري القديم يرسم على:", options: ["الورق فقط", "جدران المعابد والمقابر", "الرمال", "المعادن فقط"], ans: "جدران المعابد والمقابر" },
    { id: 'm3', q: "من أمثلة النحت في الحضارة الفرعونية:", options: ["الأهرامات", "تمثال أبو الهول", "البرديات", "الكتب"], ans: "تمثال أبو الهول" },
    { id: 'm4', q: "استخدم المصري القديم البردي في:", options: ["البناء", "الكتابة والرسم", "الطعام", "الزينة فقط"], ans: "الكتابة والرسم" },
    { id: 'm5', q: "من مميزات الفن الفرعوني:", options: ["العشوائية", "الدقة والتنظيم", "عدم الاهتمام بالتفاصيل", "قلة الألوان"], ans: "الدقة والتنظيم" },
  ];

  // 2. أسئلة صح وخطأ
  const tfQuestions = [
    { id: 't1', q: "اهتم المصري القديم بالفنون لتزيين المعابد والمقابر.", ans: true },
    { id: 't2', q: "لم يستخدم المصري القديم الألوان في الرسم.", ans: false },
    { id: 't3', q: "التماثيل كانت من أشكال الفن عند الفراعنة.", ans: true },
    { id: 't4', q: "الفن الفرعوني كان يعبر عن الحياة اليومية والدينية.", ans: true },
    { id: 't5', q: "لم يهتم المصري القديم بالنحت.", ans: false },
  ];

  const handleSubmit = () => {
    let totalScore = 0;
    mcqQuestions.forEach(q => { if (selectedAnswers[q.id] === q.ans) totalScore++; });
    tfQuestions.forEach(q => { if (trueFalseAnswers[q.id] === q.ans) totalScore++; });
    
    setScore(totalScore);
    setShowResult(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans text-right">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black text-blue-900 mb-8 border-b-4 border-blue-600 pb-2 inline-block">اختبار شامل: فنون وعمارة الفراعنة</h1>

        {showResult && (
          <div className="mb-10 p-8 bg-blue-600 text-white rounded-3xl shadow-2xl animate-in fade-in zoom-in duration-500">
            <h2 className="text-3xl font-bold">رائع! نتيجتك في الأسئلة الموضوعية: {score} من {mcqQuestions.length + tfQuestions.length}</h2>
            <p className="mt-2 text-blue-100">بانتظار مراجعة المعلم للأسئلة المقالية وأسئلة الإكمال.</p>
            <button onClick={() => window.location.reload()} className="mt-4 bg-white text-blue-600 px-6 py-2 rounded-full font-bold">إعادة المحاولة</button>
          </div>
        )}

        {/* أولاً: الاختيار من متعدد */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 bg-blue-100 p-3 rounded-lg inline-block">أولاً: اختر الإجابة الصحيحة</h2>
          <div className="space-y-6">
            {mcqQuestions.map((q) => (
              <div key={q.id} className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-lg font-bold mb-4">{q.q}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: opt })}
                      className={`p-4 rounded-xl border text-right transition-all ${selectedAnswers[q.id] === opt ? "bg-blue-600 text-white border-blue-600 shadow-md" : "bg-gray-50 hover:bg-gray-100 border-gray-200"}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ثانياً: صح أم خطأ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 bg-emerald-100 p-3 rounded-lg inline-block">ثانياً: ضع علامة (✔) أو (✘)</h2>
          <div className="space-y-4">
            {tfQuestions.map((q) => (
              <div key={q.id} className="bg-white p-5 rounded-2xl flex items-center justify-between shadow-sm">
                <p className="text-lg font-medium">{q.q}</p>
                <div className="flex gap-4">
                  <button onClick={() => setTrueFalseAnswers({ ...trueFalseAnswers, [q.id]: true })} className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${trueFalseAnswers[q.id] === true ? "bg-emerald-500 border-emerald-500 text-white" : "border-gray-200"}`}>✔</button>
                  <button onClick={() => setTrueFalseAnswers({ ...trueFalseAnswers, [q.id]: false })} className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${trueFalseAnswers[q.id] === false ? "bg-red-500 border-red-500 text-white" : "border-gray-200"}`}>✘</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ثالثاً: أكمل العبارات */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 bg-amber-100 p-3 rounded-lg inline-block">ثالثاً: أكمل العبارات التالية</h2>
          <div className="bg-white p-8 rounded-2xl space-y-6 shadow-sm">
            {[
              "من أنواع الفنون الفرعونية __________ و__________.",
              "كان المصري القديم ينحت التماثيل من __________.",
              "استخدم المصري القديم __________ في الكتابة والرسم.",
              "كانت الرسوم على الجدران تعبر عن __________.",
              "من أشهر التماثيل الفرعونية تمثال __________."
            ].map((text, i) => (
              <div key={i} className="flex flex-col gap-2">
                <p className="text-lg">{text}</p>
                <input type="text" className="border-b-2 border-gray-200 focus:border-blue-600 outline-none p-2 w-full md:w-1/2" placeholder="اكتب الإجابة هنا..." />
              </div>
            ))}
          </div>
        </section>

        {/* رابعاً: أسئلة التفكير */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 bg-purple-100 p-3 rounded-lg inline-block">رابعاً: أسئلة تفكير (مقالي)</h2>
          <div className="space-y-6">
            {[
              "لماذا رسم المصري القديم على جدران المقابر؟",
              "كيف ساعدت الفنون في معرفة حياة المصري القديم؟",
              "ما أهمية النحت عند الفراعنة؟",
              "لماذا تميز الفن الفرعوني بالدقة؟",
              "اذكر نوعين من الفنون الفرعونية ووضح فائدتهما."
            ].map((q, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-lg font-bold mb-3">{q}</p>
                <textarea className="w-full border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-purple-200 outline-none h-32" placeholder="اكتب شرحك بالتفصيل..."></textarea>
              </div>
            ))}
          </div>
        </section>

        <button 
          onClick={handleSubmit}
          className="w-full bg-blue-900 text-white py-5 rounded-3xl font-black text-xl hover:bg-blue-800 transition-all shadow-xl active:scale-95 mb-20"
        >
          إرسال الإجابات النهائية للمراجعة
        </button>
      </div>
    </div>
  );
}