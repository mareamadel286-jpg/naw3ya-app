// src/app/about/page.jsx
export default function AboutPage() {
return (
    <div dir="rtl" className="min-h-screen bg-white p-8 md:p-16">
    <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">عن تطبيق "نوعية"</h1>
        <div className="prose prose-lg text-gray-600 leading-relaxed">
        <p className="mb-4">
            هذا التطبيق هو مشروع تعليمي يهدف إلى تبسيط محتوى المناهج الدراسية حول الحضارة المصرية القديمة، مع التركيز على الجوانب الفنية والمعمارية.
        </p>
        <h2 className="text-2xl font-bold text-blue-800 mt-8 mb-4">أهدافنا:</h2>
        <ul className="list-disc list-inside space-y-2">
            <li>تعزيز الهوية الوطنية من خلال التعريف ببراعة الأجداد.</li>
            <li>توفير أدوات تعليمية تفاعلية حديثة للطلاب.</li>
            <li>تسليط الضوء على تأثير الفن المصري على الحضارات العالمية.</li>
        </ul>
        </div>
    </div>
    </div>
);
}