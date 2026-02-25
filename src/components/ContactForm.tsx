import React, { useState } from "react";
import { motion } from "motion/react";
import { Camera, Send, MessageCircle, User, Phone } from "lucide-react";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    message: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-agri-green/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-agri-accent/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto glass-card rounded-[40px] overflow-hidden flex flex-col lg:flex-row">
          
          {/* Info Side */}
          <div className="lg:w-2/5 gradient-bg p-12 text-white">
            <h2 className="text-3xl font-bold mb-6">صور محصولك واستشرنا</h2>
            <p className="text-stone-300 mb-10 leading-relaxed">
              هل لاحظت شيئاً غريباً على أوراق الشجر؟ أو تريد التأكد من سلامة المحصول؟ 
              صور المشكلة وارسلها لنا، وسيقوم خبراؤنا بالرد عليك عبر الواتساب أو الإيميل.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-stone-400">تواصل سريع</p>
                  <p className="font-bold">عبر الواتساب</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                  <Camera className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-stone-400">ارسل الصور</p>
                  <p className="font-bold">تشخيص دقيق</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/10">
              <p className="text-sm text-stone-400 mb-2">نحن متاحون يومياً من 8 صباحاً حتى 8 مساءً</p>
              <p className="text-sm text-agri-accent font-bold">agristem.eg@gmail.com</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-12 bg-white">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <Send className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-2">تم الإرسال بنجاح!</h3>
                <p className="text-stone-500">
                  شكراً لك يا حاج {formData.name}. تم إرسال استشارتك بنجاح إلى فريقنا على البريد: 
                  <span className="block font-bold text-agri-green mt-2">agristem.eg@gmail.com</span>
                  سنتواصل معك عبر الواتساب أو الإيميل في أقرب وقت.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 flex items-center gap-2">
                      <User className="w-4 h-4 text-agri-green" />
                      الاسم بالكامل
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="مثال: محمد أحمد علي"
                      className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-agri-green focus:border-transparent outline-none transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-agri-green" />
                      رقم الواتساب
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="01xxxxxxxxx"
                      className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-agri-green focus:border-transparent outline-none transition-all"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">وصف المشكلة أو المحصول</label>
                  <textarea
                    rows={4}
                    placeholder="اكتب هنا أي تفاصيل تريد إخبارنا بها..."
                    className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-agri-green focus:border-transparent outline-none transition-all resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700">ارفق صورة المحصول</label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      id="crop-image"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                    />
                    <label
                      htmlFor="crop-image"
                      className="w-full flex items-center justify-center gap-3 px-5 py-8 border-2 border-dashed border-stone-200 rounded-2xl cursor-pointer hover:bg-stone-50 hover:border-agri-green transition-all"
                    >
                      <Camera className="w-6 h-6 text-stone-400" />
                      <span className="text-stone-500">
                        {file ? file.name : "اضغط هنا لاختيار صورة أو التقاطها بالكاميرا"}
                      </span>
                    </label>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-agri-green text-white rounded-2xl font-bold text-lg shadow-xl shadow-agri-green/20 flex items-center justify-center gap-3"
                >
                  ارسال الطلب الآن
                  <Send className="w-5 h-5" />
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
