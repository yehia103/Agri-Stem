import { motion } from "motion/react";
import { Sprout, Bug, Phone, Mail, MapPin, ChevronLeft } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/agriculture/1920/1080"
          alt="Egyptian Farm"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-agri-accent text-agri-green font-bold text-sm mb-6">
              مستقبلك الأخضر يبدأ من هنا
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Agri Stem: <br />
              <span className="text-agri-accent">شريكك في كل شبر أرض</span>
            </h1>
            <p className="text-xl text-stone-200 mb-10 leading-relaxed">
              نحن هنا لندعم المزارع المصري بأحدث الأساليب العلمية، طرق مكافحة الآفات، وإرشادات الخبراء لضمان أفضل إنتاجية لمحصولك.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-agri-green text-white rounded-2xl font-bold text-lg shadow-lg flex items-center gap-2"
              >
                ابدأ رحلتك الآن
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold text-lg"
              >
                تعرف على خدماتنا
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements Animation */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 hidden lg:block"
      >
        <div className="p-6 glass-card rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 bg-agri-green/20 rounded-2xl flex items-center justify-center">
            <Sprout className="text-agri-green w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-stone-500 font-bold">المحاصيل المدعومة</p>
            <p className="text-lg font-bold text-agri-green">+50 نوع</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
