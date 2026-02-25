import { Sprout, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-agri-green rounded-xl flex items-center justify-center shadow-lg shadow-agri-green/20 overflow-hidden">
            <img 
              src="https://ais-pre-bspl5qnqndqss2c3n35scn-326657828199.europe-west2.run.app/favicon.ico" 
              alt="Agri Stem Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to Icon if image fails
                e.currentTarget.style.display = 'none';
              }}
            />
            <Sprout className="text-white w-6 h-6" />
          </div>
          <span className={`text-2xl font-bold tracking-tight ${isScrolled ? "text-agri-green" : "text-white"}`}>
            Agri Stem
          </span>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-8 font-bold text-sm ${isScrolled ? "text-stone-600" : "text-stone-200"}`}>
          <a href="#" className="hover:text-agri-accent transition-colors">الرئيسية</a>
          <a href="#" className="hover:text-agri-accent transition-colors">الإرشادات</a>
          <a href="#" className="hover:text-agri-accent transition-colors">مكافحة الآفات</a>
          <a href="#" className="hover:text-agri-accent transition-colors">عن المنصة</a>
          <button className="px-6 py-2 bg-agri-green text-white rounded-xl hover:bg-agri-green/90 transition-all">
            تواصل معنا
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-stone-900" : "text-white"} /> : <Menu className={isScrolled ? "text-stone-900" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-stone-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4 font-bold text-stone-600">
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>الرئيسية</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>الإرشادات</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>مكافحة الآفات</a>
              <a href="#" onClick={() => setIsMobileMenuOpen(false)}>عن المنصة</a>
              <button className="w-full py-3 bg-agri-green text-white rounded-xl">
                تواصل معنا
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
