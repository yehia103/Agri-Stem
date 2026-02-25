import { motion } from "motion/react";
import { Layers, Droplets, RefreshCw, Info } from "lucide-react";

const soilTypes = [
  {
    name: "التربة الطينية",
    desc: "تنتشر في الدلتا والوادي، تمتاز بقدرتها العالية على الاحتفاظ بالماء والعناصر الغذائية، وهي الأفضل لزراعة القمح والأرز.",
    image: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "التربة الرملية",
    desc: "توجد في المناطق الصحراوية والمستصلحة، جيدة التهوية لكنها لا تحتفظ بالماء، لذا تحتاج لري بالتنقيط وتسميد مستمر.",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "التربة الصفراء",
    desc: "مزيج بين الرمل والطين، تعتبر من أجود أنواع التربة في مصر لسهولة صرفها ومناسبتها لمعظم أنواع الخضروات والفاكهة.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80"
  }
];

const irrigationMethods = [
  {
    title: "الري بالغمر",
    desc: "الطريقة التقليدية في الوادي، تعتمد على غمر الأرض بالماء. نوصي بتسوية الأرض بالليزر لتقليل الفاقد من المياه.",
    icon: Droplets
  },
  {
    title: "الري بالرش",
    desc: "مناسب للمحاصيل الحقلية في الأراضي الجديدة، يوفر توزيعاً منتظماً للمياه ويقلل من استهلاك الطاقة.",
    icon: Droplets
  },
  {
    title: "الري بالتنقيط",
    desc: "أفضل وسيلة لترشيد المياه، حيث يصل الماء مباشرة لجذور النبات. مثالي لزراعة الخضروات والأشجار.",
    icon: Droplets
  }
];

export const Basics = () => {
  return (
    <section className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-agri-green mb-4">أساسيات الزراعة</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">
            فهم أساسيات الأرض والمياه هو أول خطوة لنجاح محصولك وزيادة ربحك.
          </p>
        </div>

        {/* Soil Types Section */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Layers className="text-agri-green w-6 h-6" />
            <h3 className="text-2xl font-bold text-stone-800">أنواع التربة في مصر</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {soilTypes.map((soil, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100"
              >
                <img src={soil.image} alt={soil.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h4 className="font-bold text-xl mb-3 text-agri-green">{soil.name}</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">{soil.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Irrigation & Rotation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Irrigation Methods */}
          <div className="bg-white p-10 rounded-[40px] shadow-sm border border-stone-100">
            <div className="flex items-center gap-3 mb-8">
              <Droplets className="text-blue-500 w-6 h-6" />
              <h3 className="text-2xl font-bold text-stone-800">أساليب الري الحديثة</h3>
            </div>
            <div className="space-y-8">
              {irrigationMethods.map((method, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex-shrink-0 flex items-center justify-center text-blue-500">
                    <method.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-800 mb-1">{method.title}</h4>
                    <p className="text-stone-500 text-sm leading-relaxed">{method.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Crop Rotation */}
          <div className="gradient-bg p-10 rounded-[40px] text-white flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <RefreshCw className="text-agri-accent w-8 h-8" />
              <h3 className="text-3xl font-bold">أهمية الدورة الزراعية</h3>
            </div>
            <p className="text-stone-200 mb-8 leading-relaxed text-lg">
              الدورة الزراعية هي تبادل زراعة محاصيل مختلفة في نفس الأرض. لا تزرع نفس المحصول مرتين متتاليتين!
            </p>
            <div className="space-y-4">
              {[
                "تحافظ على خصوبة التربة وتمنع إجهادها.",
                "تكسر دورة حياة الآفات والحشرات في الأرض.",
                "تساعد في تنويع مصادر الدخل للمزارع.",
                "تحسن من جودة وكمية الإنتاج النهائي."
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-agri-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-agri-accent rounded-full"></div>
                  </div>
                  <span className="text-stone-100">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-4">
              <Info className="text-agri-accent w-6 h-6 flex-shrink-0" />
              <p className="text-sm italic">نصيحة: استشر المهندس الزراعي لتصميم دورة زراعية تناسب أرضك.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
