"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Clock, Users, Star } from "lucide-react";

const stats = [
  { icon: Users, value: "12,000+", label: "Patients Treated" },
  { icon: Award, value: "18+", label: "Years Experience" },
  { icon: Star, value: "4.9", label: "Patient Rating" },
  { icon: Clock, value: "Mon–Sun", label: "Available Daily" },
];

export default function Hero() {
  const scrollToAppointment = () => {
    const el = document.querySelector("#appointment");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-[72px] overflow-hidden bg-white"
    >
      {/* Subtle background */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#EAF4FF_0%,#FFFFFF_55%,#F7F9FC_100%)] pointer-events-none" />
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 70% 40%, #0F4C81 0%, transparent 60%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-medical-blue mb-6">
                <span className="w-8 h-px bg-medical-blue inline-block" />
                Care &amp; Cure Clinic
                <span className="w-8 h-px bg-medical-blue inline-block" />
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display text-4xl sm:text-5xl lg:text-[56px] font-600 text-dark-gray leading-[1.1] tracking-tight mb-6"
            >
              Compassionate
              <br />
              <span className="text-medical-blue">Healthcare</span>
              <br />
              You Can Trust
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-mid-gray text-lg leading-relaxed mb-8 max-w-[480px]"
            >
              Expert medical care combining clinical precision with genuine
              compassion. Over 18 years of delivering evidence-based healthcare
              to patients across Tamil Nadu.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3 mb-12"
            >
              <button
                onClick={scrollToAppointment}
                className="inline-flex items-center gap-2 bg-medical-blue text-white px-7 py-3.5 rounded-sm font-medium text-sm tracking-wide transition-all duration-300 hover:bg-medical-blue-dark hover:shadow-card-hover"
              >
                Book Appointment
              </button>
              <a
                href="https://wa.me/919677690323"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm font-medium text-sm tracking-wide transition-all duration-300 text-white"
                style={{ backgroundColor: "#25D366" }}
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.025.504 3.935 1.389 5.612L0 24l6.545-1.367A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.9 0-3.682-.497-5.22-1.367l-.374-.222-3.883.812.826-3.79-.244-.39A9.806 9.806 0 012.182 12C2.182 6.587 6.587 2.182 12 2.182S21.818 6.587 21.818 12 17.413 21.818 12 21.818z" />
                </svg>
                Quick Chat
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-border-gray pt-8"
            >
              {stats.map((stat, i) => (
                <div key={i} className="text-center sm:text-left">
                  <p className="font-display font-600 text-2xl text-dark-gray leading-tight">
                    {stat.value}
                  </p>
                  <p className="text-[12px] text-mid-gray mt-0.5 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Doctor Photo */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Outer decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-medical-blue/20 scale-[1.07]" />
              <div className="absolute inset-0 rounded-full border border-medical-blue/10 scale-[1.14]" />

              {/* Main circular frame */}
              <div
                className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px] lg:w-[440px] lg:h-[440px] rounded-full overflow-hidden"
                style={{
                  boxShadow:
                    "0 0 0 8px rgba(15,76,129,0.08), 0 20px 60px rgba(15,76,129,0.18)",
                }}
              >
                <Image
                  src="/images/doctor.png"
                  alt="Dr. Arjun Krishnamurthy – Senior Consultant Physician"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 768px) 340px, (max-width: 1024px) 400px, 440px"
                />
              </div>

              {/* Doctor name card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-sm shadow-card border border-border-gray px-6 py-4 text-center whitespace-nowrap"
              >
                <p className="font-display font-600 text-dark-gray text-[16px] leading-tight">
                  Dr. Arjun Krishnamurthy
                </p>
                <p className="text-[12px] text-medical-blue font-medium mt-0.5">
                  MBBS, MD, DM (Cardiology)
                </p>
                <p className="text-[11px] text-mid-gray mt-0.5">
                  Senior Consultant Physician
                </p>
              </motion.div>

              {/* Available badge */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute top-6 -right-4 bg-medical-blue text-white rounded-sm px-3 py-2 shadow-card"
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-[11px] font-medium">Available Today</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
