"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Award, Star, Stethoscope } from "lucide-react";

const stats = [
  { icon: Users, value: "12,000+", label: "Patients Treated", sub: "Across Tamil Nadu" },
  { icon: Award, value: "18+", label: "Years Experience", sub: "Clinical Excellence" },
  { icon: Star, value: "4.9 / 5", label: "Patient Rating", sub: "800+ Reviews" },
  { icon: Stethoscope, value: "8", label: "Specialties", sub: "Comprehensive Care" },
];

export default function StatsBanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-medical-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/15">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-center px-4 lg:px-8"
              >
                <div className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <p className="font-display font-600 text-white text-3xl lg:text-4xl leading-none mb-1">
                  {s.value}
                </p>
                <p className="text-white text-sm font-medium mt-1">{s.label}</p>
                <p className="text-white/50 text-[12px] mt-0.5">{s.sub}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
