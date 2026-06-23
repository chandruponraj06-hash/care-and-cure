"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Heart,
  Activity,
  Stethoscope,
  FlaskConical,
  ShieldCheck,
  Microscope,
  Pill,
  Brain,
} from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";

const services = [
  {
    icon: Heart,
    title: "Cardiology Consultation",
    description:
      "Comprehensive assessment and management of heart conditions including CAD, arrhythmias, heart failure, and valvular diseases using state-of-the-art diagnostics.",
  },
  {
    icon: Activity,
    title: "Internal Medicine",
    description:
      "Expert diagnosis and long-term management of complex multi-system disorders including hypertension, diabetes mellitus, thyroid disorders, and gastrointestinal conditions.",
  },
  {
    icon: ShieldCheck,
    title: "Preventive Health Check-ups",
    description:
      "Personalised preventive health screening packages designed to detect early risk factors and guide proactive lifestyle and therapeutic interventions.",
  },
  {
    icon: Microscope,
    title: "Advanced Diagnostics",
    description:
      "On-site ECG, echocardiography, treadmill stress testing, and comprehensive blood work with rapid turnaround to support accurate clinical decisions.",
  },
  {
    icon: Stethoscope,
    title: "Chronic Disease Management",
    description:
      "Structured long-term care programmes for patients with chronic conditions, including regular monitoring, medication optimisation, and lifestyle counselling.",
  },
  {
    icon: FlaskConical,
    title: "Laboratory Services",
    description:
      "In-clinic pathology services including complete blood count, lipid profile, HbA1c, thyroid function, and renal and hepatic panels with same-day results.",
  },
  {
    icon: Brain,
    title: "Lifestyle & Wellness",
    description:
      "Evidence-based lifestyle medicine programmes addressing obesity, metabolic syndrome, stress management, and nutrition to improve overall health outcomes.",
  },
  {
    icon: Pill,
    title: "Medication Management",
    description:
      "Expert pharmacological review, polypharmacy assessment, and personalised medication plans ensuring safety, efficacy, and patient adherence.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <span className="section-label">What We Offer</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-600 text-dark-gray mt-3 mb-4">
            Comprehensive Medical Services
          </h2>
          <p className="section-subtitle mx-auto">
            From preventive screening to specialist cardiology — every service
            at Care &amp; Cure Clinic is delivered with precision,
            evidence-based protocols, and genuine patient care.
          </p>
        </AnimatedSection>

        {/* Services Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="group bg-white border border-border-gray rounded-sm p-6 transition-all duration-300 hover:shadow-card-hover hover:border-medical-blue/20 hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 bg-soft-blue rounded-sm flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-medical-blue">
                  <Icon className="w-5 h-5 text-medical-blue transition-colors duration-300 group-hover:text-white" />
                </div>
                <h3 className="font-display font-600 text-dark-gray text-[16px] leading-snug mb-2.5">
                  {service.title}
                </h3>
                <p className="text-mid-gray text-[13px] leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <AnimatedSection delay={0.2} className="text-center mt-12">
          <div className="inline-flex items-center gap-4 bg-soft-blue border border-medical-blue/15 rounded-sm px-8 py-5">
            <div className="text-left">
              <p className="font-semibold text-dark-gray text-sm">
                Not sure which service is right for you?
              </p>
              <p className="text-mid-gray text-xs mt-0.5">
                Contact us and our team will guide you.
              </p>
            </div>
            <a
              href="https://wa.me/919677690323"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 bg-medical-blue text-white px-5 py-2.5 rounded-sm text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:bg-medical-blue-dark"
            >
              Ask Us
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
