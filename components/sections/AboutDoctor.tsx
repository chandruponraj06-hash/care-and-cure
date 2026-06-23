"use client";

import Image from "next/image";
import { CheckCircle2, Calendar, Award, ClipboardList } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";

const credentials = [
  { label: "Name", value: "Dr. Arjun Krishnamurthy" },
  { label: "Designation", value: "Senior Consultant Physician & Cardiologist" },
  { label: "Qualifications", value: "MBBS, MD (Internal Medicine), DM (Cardiology)" },
  { label: "Experience", value: "18+ Years of Clinical Practice" },
  { label: "Reg. Number", value: "TN-MCI-23541" },
  { label: "Consultation", value: "Mon – Sat: 9:00 AM – 8:00 PM  |  Sun: 10:00 AM – 2:00 PM" },
];

const expertise = [
  "Cardiovascular Disease Management",
  "Hypertension & Diabetes Care",
  "Preventive Cardiology",
  "Echocardiography & Stress Testing",
  "Chronic Disease Management",
  "Comprehensive Health Check-ups",
];

export default function AboutDoctor() {
  return (
    <section id="about" className="section-padding bg-light-gray">
      <div className="container-custom">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-14">
          <span className="section-label">Meet Your Doctor</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-600 text-dark-gray mt-3 mb-4">
            A Physician You Can Trust
          </h2>
          <p className="section-subtitle mx-auto">
            Board-certified in Internal Medicine and Cardiology, Dr. Arjun
            Krishnamurthy brings world-class expertise to every patient
            consultation.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          {/* Doctor Card */}
          <AnimatedSection delay={0.1} className="lg:col-span-2">
            <div className="bg-white rounded-sm shadow-card border border-border-gray overflow-hidden">
              {/* Card Header */}
              <div className="bg-medical-blue p-6 text-center">
                <div className="relative w-28 h-28 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full border-3 border-white/30" />
                  <div
                    className="w-28 h-28 rounded-full overflow-hidden border-2 border-white"
                    style={{
                      boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
                    }}
                  >
                    <Image
                      src="/images/doctor.png"
                      alt="Dr. Arjun Krishnamurthy"
                      width={112}
                      height={112}
                      className="object-cover object-top w-full h-full"
                    />
                  </div>
                </div>
                <h3 className="font-display font-600 text-white text-xl leading-tight">
                  Dr. Arjun Krishnamurthy
                </h3>
                <p className="text-white/70 text-sm mt-1">
                  MBBS, MD, DM (Cardiology)
                </p>
                <div className="flex justify-center mt-3">
                  <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs font-medium px-3 py-1 rounded-sm">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                    Reg. No: TN-MCI-23541
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="divide-y divide-border-gray">
                {credentials.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 px-5 py-3.5"
                  >
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-mid-gray w-24 flex-shrink-0 mt-0.5">
                      {item.label}
                    </span>
                    <span className="text-sm text-dark-gray font-medium flex-1">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Availability Badge */}
              <div className="bg-soft-blue px-5 py-4 flex items-center gap-3">
                <Calendar className="w-4 h-4 text-medical-blue flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-medical-blue uppercase tracking-wider">
                    Consultation Hours
                  </p>
                  <p className="text-xs text-dark-gray mt-0.5">
                    Mon – Sat: 9 AM – 8 PM &nbsp;|&nbsp; Sun: 10 AM – 2 PM
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Biography */}
          <AnimatedSection delay={0.2} className="lg:col-span-3 space-y-8">
            {/* Bio */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <ClipboardList className="w-5 h-5 text-medical-blue" />
                <h3 className="font-display font-600 text-dark-gray text-xl">
                  Professional Biography
                </h3>
              </div>
              <div className="space-y-4 text-mid-gray leading-relaxed text-[15px]">
                <p>
                  Dr. Arjun Krishnamurthy is a distinguished Senior Consultant
                  Physician and Interventional Cardiologist with over 18 years
                  of dedicated service across leading hospitals and clinics in
                  Tamil Nadu. His academic training at premier institutions and
                  subspecialty fellowship in Cardiology established a strong
                  foundation in evidence-based medicine.
                </p>
                <p>
                  Throughout his career, Dr. Krishnamurthy has diagnosed and
                  managed over 12,000 patients, covering a spectrum from
                  preventive wellness to complex cardiac conditions. He is known
                  for his methodical, patient-centred approach — listening
                  attentively, explaining thoroughly, and partnering with
                  patients throughout their healthcare journey.
                </p>
                <p>
                  A believer in accessible, high-quality healthcare, he
                  established Care &amp; Cure Clinic to bring specialist-level
                  consultation to patients who deserve expert care without
                  compromise.
                </p>
              </div>
            </div>

            {/* Expertise */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-5 h-5 text-medical-blue" />
                <h3 className="font-display font-600 text-dark-gray text-xl">
                  Areas of Expertise
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {expertise.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-white border border-border-gray rounded-sm px-4 py-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-medical-blue flex-shrink-0" />
                    <span className="text-sm text-dark-gray font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Patient-Centred Care */}
            <div className="bg-soft-blue border border-medical-blue/15 rounded-sm p-6">
              <h4 className="font-display font-600 text-dark-gray text-lg mb-2">
                Patient-Centred Care Philosophy
              </h4>
              <p className="text-mid-gray text-sm leading-relaxed">
                Every clinical decision at Care &amp; Cure Clinic is guided by
                respect for the patient&apos;s individual needs, preferences,
                and values. Dr. Krishnamurthy believes that clear communication,
                informed consent, and ongoing education are as vital to recovery
                as the treatment itself.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
