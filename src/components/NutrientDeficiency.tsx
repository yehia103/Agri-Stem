import { motion } from "motion/react";
import { AlertCircle, CheckCircle2, Droplets } from "lucide-react";

const deficiencies = [
  {
    element: "النيتروجين (N)",
    symptoms: "اصفرار الأوراق القديمة (السفلية) أولاً، وضعف عام في نمو النبات وقصر الساق.",
    treatment: "إضافة أسمدة نيتروجينية مثل اليوريا أو نترات النشادر، والاهتمام بالتسميد العضوي.",
  },
  {
    element: "الفوسفور (P)",
    symptoms: "تغير لون الأوراق إلى الأخضر الداكن أو الأرجواني، وتأخر في نضج الثمار وضعف الجذور.",
    treatment: "إضافة سوبر فوسفات الكالسيوم أو حمض الفوسفوريك أثناء الري.",
  },
  {
    element: "البوتاسيوم (K)",
    symptoms: "احتراق حواف الأوراق وجفافها، وضعف في جودة الثمار وسهولة كسر السيقان.",
    treatment: "استخدام سلفات البوتاسيوم رشاً أو مع ماء الري، وتحسين صرف التربة.",
  },
  {
    element: "الحديد (Fe)",
    symptoms: "اصفرار الأوراق الحديثة (العلوية) مع بقاء العروق خضراء، يظهر غالباً في الأراضي الكلسية.",
    treatment: "رش الأوراق بالحديد المخلبي (EDDHA) وتجنب الري الزائد.",
  }
];

export const NutrientDeficiency = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-agri-green mb-4">أعراض نقص العناصر الغذائية</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">
            تعلم كيف "تقرأ" لغة النبات وتعرف ما يحتاجه من عناصر قبل فوات الأوان.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {deficiencies.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-stone-50 rounded-[32px] overflow-hidden flex flex-col border border-stone-100 hover:shadow-xl transition-all"
            >
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-agri-accent rounded-lg flex items-center justify-center text-agri-green font-bold">
                    !
                  </div>
                  <h3 className="text-xl font-bold text-agri-green">{item.element}</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-red-500 uppercase mb-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> الأعراض:
                    </p>
                    <p className="text-stone-600 text-sm leading-relaxed">{item.symptoms}</p>
                  </div>
                  
                  <div className="pt-4 border-t border-stone-200">
                    <p className="text-xs font-bold text-green-600 uppercase mb-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> العلاج المقترح:
                    </p>
                    <p className="text-stone-600 text-sm leading-relaxed">{item.treatment}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
