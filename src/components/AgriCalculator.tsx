import { useState } from "react";
import { motion } from "motion/react";
import { Calculator, Shovel, Droplets, Info } from "lucide-react";

export const AgriCalculator = () => {
  const [area, setArea] = useState<number>(1);
  const [crop, setCrop] = useState<string>("wheat");

  const recommendations: Record<string, { urea: number, phosphate: number, potash: number }> = {
    wheat: { urea: 100, phosphate: 50, potash: 25 },
    maize: { urea: 120, phosphate: 60, potash: 30 },
    cotton: { urea: 80, phosphate: 40, potash: 50 },
    vegetables: { urea: 60, phosphate: 30, potash: 20 },
  };

  const currentRec = recommendations[crop];

  return (
    <section className="py-24 bg-agri-green/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-agri-green mb-4">حاسبة الأسمدة الذكية</h2>
            <p className="text-stone-500">ادخل مساحة أرضك ونوع المحصول للحصول على تقدير للكميات المطلوبة.</p>
          </div>

          <div className="bg-white rounded-[40px] shadow-2xl border border-stone-100 overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 p-10 bg-stone-50 border-l border-stone-100">
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-stone-700 flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-agri-green" />
                    مساحة الأرض (بالفدان)
                  </label>
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={area}
                    onChange={(e) => setArea(parseFloat(e.target.value) || 0)}
                    className="w-full px-6 py-4 bg-white border border-stone-200 rounded-2xl focus:ring-2 focus:ring-agri-green outline-none transition-all font-bold text-lg"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-stone-700">نوع المحصول</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: "wheat", label: "قمح" },
                      { id: "maize", label: "ذرة" },
                      { id: "cotton", label: "قطن" },
                      { id: "vegetables", label: "خضروات" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setCrop(item.id)}
                        className={`py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                          crop === item.id
                            ? "bg-agri-green text-white shadow-lg shadow-agri-green/20"
                            : "bg-white text-stone-600 border border-stone-200 hover:border-agri-green"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-1/2 p-10 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-stone-800 mb-8 flex items-center gap-2">
                <Info className="w-5 h-5 text-agri-accent" />
                الاحتياجات التقديرية للفدان:
              </h3>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                      <Shovel className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-stone-700">يوريا (46% ن)</span>
                  </div>
                  <span className="text-2xl font-black text-agri-green">
                    {(currentRec.urea * area).toFixed(1)} <span className="text-sm font-normal text-stone-400">كجم</span>
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                      <Shovel className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-stone-700">سوبر فوسفات</span>
                  </div>
                  <span className="text-2xl font-black text-agri-green">
                    {(currentRec.phosphate * area).toFixed(1)} <span className="text-sm font-normal text-stone-400">كجم</span>
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                      <Droplets className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-stone-700">سلفات بوتاسيوم</span>
                  </div>
                  <span className="text-2xl font-black text-agri-green">
                    {(currentRec.potash * area).toFixed(1)} <span className="text-sm font-normal text-stone-400">كجم</span>
                  </span>
                </div>
              </div>

              <p className="mt-8 text-xs text-stone-400 italic leading-relaxed">
                * هذه الكميات استرشادية فقط. يفضل دائماً إجراء تحليل للتربة واستشارة المهندس الزراعي المختص قبل التسميد الفعلي.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
