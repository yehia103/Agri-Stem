import { motion } from "motion/react";
import { Bug, Shield, Search } from "lucide-react";

const commonInsects = [
  {
    name: "دودة ورق القطن",
    scientific: "Spodoptera littoralis",
    crops: "القطن، البرسيم، الخضروات، والذرة",
    danger: "عالية جداً - تلتهم الأوراق بشراهة وتدمر المحصول في وقت قياسي",
  },
  {
    name: "المن (القملة)",
    scientific: "Aphididae",
    crops: "القمح، الفول، الموالح، والبطاطس",
    danger: "متوسطة - تمتص العصارة وتسبب تجعد الأوراق ونقل الفيروسات النباتية",
  },
  {
    name: "ذبابة الفاكهة",
    scientific: "Ceratitis capitata",
    crops: "الخوخ، المانجو، الجوافة، والموالح",
    danger: "عالية - تضع بيضها داخل الثمار مما يؤدي لتعفنها وسقوطها",
  },
  {
    name: "سوسة النخيل الحمراء",
    scientific: "Rhynchophorus ferrugineus",
    crops: "نخيل البلح والزينة",
    danger: "كارثية - تعيش داخل الجذع وتدمر قلب النخلة تماماً قبل ظهور الأعراض",
  },
  {
    name: "العنكبوت الأحمر",
    scientific: "Tetranychus urticae",
    crops: "الفراولة، القطن، الفاصوليا، والقرعيات",
    danger: "عالية - يمتص عصارة الأوراق ويغطيها بخيوط عنكبوتية تمنع التنفس",
  },
  {
    name: "الذبابة البيضاء",
    scientific: "Bemisia tabaci",
    crops: "الطماطم، الخيار، الكوسة، والبطاطس",
    danger: "خطيرة - تنقل أكثر من 100 نوع من الفيروسات وتسبب الندوة العسلية",
  }
];

export const PestGallery = () => {
  return (
    <section className="py-24 bg-stone-900 text-white overflow-hidden relative">
      {/* Animated background elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-24 -right-24 w-64 h-64 border border-white/5 rounded-full"
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold mb-4 flex items-center gap-3">
              <Bug className="text-agri-accent w-10 h-10" />
              دليل الحشرات المنتشرة في مصر
            </h2>
            <p className="text-stone-400">تعرف على أعداء محصولك لتتمكن من حمايته في الوقت المناسب.</p>
          </div>
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-xs flex items-center gap-2">
              <Search className="w-3 h-3 text-agri-accent" />
              اكتشف أكثر من 100 نوع
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {commonInsects.map((insect, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-xl font-bold text-agri-accent">{insect.name}</h4>
                  <div className="px-3 py-1 bg-red-500/80 backdrop-blur-md rounded-full text-[10px] font-bold">
                    {insect.danger.split(' - ')[0]}
                  </div>
                </div>
                <p className="text-[10px] text-stone-500 italic mb-4">{insect.scientific}</p>
                
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Shield className="w-4 h-4 text-agri-green mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] text-stone-400 font-bold uppercase">المحاصيل المستهدفة:</p>
                      <p className="text-xs text-stone-200">{insect.crops}</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/5">
                    <p className="text-[10px] text-stone-400 font-bold uppercase">التأثير والخطورة:</p>
                    <p className="text-xs text-stone-300 leading-relaxed">{insect.danger}</p>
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
