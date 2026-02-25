import { Sprout, Facebook, Twitter, Instagram, Youtube, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-agri-green rounded-xl flex items-center justify-center">
                <Sprout className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">Agri Stem</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              منصة Agri Stem الرائدة تهدف إلى تمكين المزارع المصري من خلال التكنولوجيا والإرشاد الزراعي الحديث.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">روابط سريعة</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li><a href="#" className="hover:text-agri-accent transition-colors">الرئيسية</a></li>
              <li><a href="#" className="hover:text-agri-accent transition-colors">إرشادات المحاصيل</a></li>
              <li><a href="#" className="hover:text-agri-accent transition-colors">مكافحة الآفات</a></li>
              <li><a href="#" className="hover:text-agri-accent transition-colors">اتصل بنا</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">تواصل معنا</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-agri-accent" />
                <a href="mailto:agristem.eg@gmail.com" className="hover:text-agri-accent transition-colors">agristem.eg@gmail.com</a>
              </li>
              <li>القاهرة، جمهورية مصر العربية</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">تابعنا</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-agri-green transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-agri-green transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-agri-green transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-agri-green transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-stone-500 text-xs">
          <p>© {new Date().getFullYear()} جميع الحقوق محفوظة لمنصة Agri Stem. صنع بكل فخر في مصر.</p>
        </div>
      </div>
    </footer>
  );
};
