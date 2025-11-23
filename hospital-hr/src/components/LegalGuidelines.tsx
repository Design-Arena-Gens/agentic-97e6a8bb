const items = [
  {
    title: "قانون علاقات العمل رقم 12 لسنة 2010",
    points: [
      "المادة 14 تؤكد ضرورة الالتزام بضوابط التعيين والترقية وفق المؤهلات",
      "المادة 25 تنظم العقود الدائمة وتشترط تثبيت العامل بعد فترة الاختبار القانونية",
      "المادة 37 تحدد مدد العقود المحددة وتلزم بتوثيقها من وزارة العمل",
      "المادة 43 توضح ضوابط ساعات العمل الجزئي وعدم تجاوز النسبة المحددة",
    ],
  },
  {
    title: "قرار وزير الصحة رقم 133 لسنة 2019",
    points: [
      "يعتمد الهيكل التنظيمي للمستشفيات العامة ويتضمن 7 إدارات رئيسية",
      "يشترط وجود إدارة موارد بشرية مسؤولة عن ملفات العاملين والوصف الوظيفي",
      "يلزم بوحدة للتدريب والتطوير المستمر لموظفي التمريض والفنيين",
      "يوجه بتوفير نظام واضح للمناوبات بما يضمن تغطية 24 ساعة في الأقسام الحرجة",
    ],
  },
];

export function LegalGuidelines() {
  return (
    <section className="grid gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
      <header className="flex items-center justify-between">
        <h2 className="text-base font-semibold">الموجهات القانونية الرئيسية</h2>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-emerald-700">
          مرجع تشريعي
        </span>
      </header>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="rounded-lg border border-emerald-100 bg-white p-3 shadow-sm">
            <h3 className="text-sm font-semibold text-emerald-800">{item.title}</h3>
            <ul className="mt-2 list-disc pr-5 text-xs leading-5">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
