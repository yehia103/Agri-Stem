import { motion } from "motion/react";
import { BookOpen, Droplets, Sun, Wind } from "lucide-react";

const tips = [
  {
    title: "إدارة الري الذكي",
    description: "تعلم كيف توفر في المياه مع الحفاظ على رطوبة التربة المثالية لكل نوع محصول.",
    icon: Droplets,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "تجهيز التربة",
    description: "خطوات عملية لتحليل التربة وإضافة المخصبات الطبيعية قبل موسم الزراعة.",
    icon: BookOpen,
    color: "bg-amber-100 text-amber-600"
  },
  {
    title: "مواعيد الزراعة",
    description: "جدول زمني دقيق لأفضل أوقات زراعة المحاصيل الصيفية والشتوية في مصر.",
    icon: Sun,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "الحماية من الطقس",
    description: "كيفية حماية الصوبات والمحاصيل المكشوفة من موجات الحر أو الصقيع المفاجئة.",
    icon: Wind,
    color: "bg-slate-100 text-slate-600"
  }
];

export const Guidance = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-agri-green mb-4">إرشادات زراعية شاملة</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">
            نقدم لك خلاصة تجارب الخبراء والمهندسين الزراعيين لمساعدتك في كل خطوة من البذرة حتى الحصاد.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tips.map((tip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl border border-stone-100 hover:border-agri-green/20 hover:shadow-2xl transition-all group"
            >
              <div className={`w-14 h-14 ${tip.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <tip.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-800">{tip.title}</h3>
              <p className="text-stone-500 leading-relaxed text-sm">
                {tip.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
