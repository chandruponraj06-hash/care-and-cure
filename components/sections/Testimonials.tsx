"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";

const testimonials = [
  {
    name: "Rajesh Venkataraman",
    role: "Software Engineer, Chennai",
    rating: 5,
    text: "Dr. Krishnamurthy diagnosed my cardiac condition with exceptional clarity when two other doctors had missed it. His attention to detail and the thoroughness of his examination gave me immense confidence. I am grateful for his expertise.",
    condition: "Cardiac Arrhythmia Management",
  },
  {
    name: "Priya Sundaram",
    role: "Teacher, Coimbatore",
    rating: 5,
    text: "Managing my Type 2 diabetes has been far more effective under Dr. Krishnamurthy's care. He explained my condition patiently, provided a structured care plan, and his lifestyle guidance has made a real difference to my daily life.",
    condition: "Diabetes & Hypertension",
  },
  {
    name: "Suresh Babu",
    role: "Business Owner, Madurai",
    rating: 5,
    text: "I was referred here for a second opinion on a cardiovascular issue. The doctor's depth of knowledge, calm demeanor, and honest communication made an otherwise stressful situation manageable. Excellent clinic with professional staff.",
    condition: "Coronary Artery Disease",
  },
  {
    name: "Meenakshi Rajan",
    role: "Homemaker, Trichy",
    rating: 5,
    text: "The clinic is immaculate, modern, and very well organised. Dr. Krishnamurthy spent nearly 40 minutes explaining my mother's condition and treatment options. This level of dedication is rare and deeply appreciated.",
    condition: "Elderly Care Consultation",
  },
  {
    name: "Karthik Annamalai",
    role: "IT Professional, Tirupur",
    rating: 5,
    text: "My preventive health check-up here was the most comprehensive I have ever had. The lab results were ready the same day and the doctor walked me through each parameter in detail. Highly professional and worth every rupee.",
    condition: "Preventive Health Screening",
  },
  {
    name: "Lakshmi Nair",
    role: "Retired Civil Servant, Salem",
    rating: 5,
    text: "After years of being treated for 'stress', Dr. Krishnamurthy correctly identified my thyroid disorder and put me on the right treatment. Within three months, my quality of life has transformed completely. I cannot thank him enough.",
    condition: "Thyroid Disorder Management",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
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

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <span className="section-label">Patient Testimonials</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-600 text-dark-gray mt-3 mb-4">
            Trusted by Thousands
          </h2>
          <p className="section-subtitle mx-auto">
            The measure of our care is the trust our patients place in us.
            Here are a few of their stories.
          </p>

          {/* Rating summary */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-amber-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-display font-600 text-dark-gray text-xl">
              4.9 / 5
            </span>
            <span className="text-mid-gray text-sm">
              from 800+ verified reviews
            </span>
          </div>
        </AnimatedSection>

        {/* Testimonial Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-white border border-border-gray rounded-sm p-6 flex flex-col gap-4 hover:shadow-card transition-all duration-300 hover:border-medical-blue/20"
            >
              {/* Quote icon */}
              <Quote className="w-7 h-7 text-medical-blue/20 flex-shrink-0" />

              {/* Rating */}
              <div className="flex gap-0.5">
                {[...Array(t.rating)].map((_, j) => (
                  <svg
                    key={j}
                    className="w-3.5 h-3.5 text-amber-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial text */}
              <p className="text-dark-gray/80 text-[13.5px] leading-relaxed flex-1 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Condition tag */}
              <span className="inline-flex self-start text-[11px] font-medium text-medical-blue bg-soft-blue px-2.5 py-1 rounded-sm">
                {t.condition}
              </span>

              {/* Patient info */}
              <div className="flex items-center gap-3 pt-3 border-t border-border-gray">
                <div
                  className="w-8 h-8 rounded-full bg-medical-blue/10 flex items-center justify-center flex-shrink-0"
                >
                  <span className="text-medical-blue text-xs font-bold">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-dark-gray font-semibold text-sm leading-tight">
                    {t.name}
                  </p>
                  <p className="text-mid-gray text-[11px]">{t.role}</p>
                </div>
                <div className="ml-auto">
                  <span className="text-[10px] font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-sm">
                    Verified
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
