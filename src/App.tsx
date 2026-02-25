/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Basics } from "./components/Basics";
import { Guidance } from "./components/Guidance";
import { NutrientDeficiency } from "./components/NutrientDeficiency";
import { PestGallery } from "./components/PestGallery";
import { AgriCalculator } from "./components/AgriCalculator";
import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";
import { motion } from "motion/react";
import { Sprout } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Floating Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              rotate: 0,
              opacity: 0.1
            }}
            animate={{ 
              y: [null, "-100%"],
              rotate: 360,
              x: [null, (Math.random() - 0.5) * 20 + "%"]
            }}
            transition={{ 
              duration: 20 + Math.random() * 20, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 20
            }}
            className="absolute text-agri-green/20"
          >
            <Sprout size={24 + Math.random() * 40} />
          </motion.div>
        ))}
      </div>

      <Navbar />
      <main className="flex-grow relative z-10">
        <Hero />
        <Basics />
        <NutrientDeficiency />
        <PestGallery />
        <AgriCalculator />
        <Guidance />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
