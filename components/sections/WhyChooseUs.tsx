"use client";

import Image from "next/image";
import {
  Wifi,
  ShieldCheck,
  Clock,
  HeartPulse,
  UserCheck,
  BadgeCheck,
} from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";

const reasons = [
  {
    icon: UserCheck,
    title: "Experienced Specialists",
    desc: "Board-certified physicians with subspecialty training and over 18 years of clinical excellence.",
  },
  {
    icon: HeartPulse,
    title: "Modern Equipment",
    desc: "Latest diagnostic technology including echo, stress testing, and on-site laboratory for rapid results.",
  },
  {
    icon: BadgeCheck,
    title: "Personalised Care",
    desc: "Every treatment plan is tailored to the patient's unique medical history, lifestyle, and goals.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted by Patients",
    desc: "Over 12,000 patients have placed their trust in Care & Cure Clinic across Tamil Nadu.",
  },
  {
    icon: Clock,
    title: "Timely Appointments",
    desc: "Respect for your time — minimal wait times, smooth scheduling, and prompt consultations.",
  },
  {
    icon: Wifi,
    title: "Affordable Treatment",
    desc: "World-class healthcare at transparent, accessible pricing with flexible consultation options.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-light-gray">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left: Clinic Image */}
          <AnimatedSection direction="fade" className="relative">
            <div className="relative rounded-sm overflow-hidden shadow-card-hover aspect-[4/3]">
              <Image
                src="/images/clinic.png"
                alt="Care & Cure Clinic – Modern Medical Facility"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-5 left-5 right-5">
                <div className="bg-white/95 backdrop-blur-sm rounded-sm shadow-card px-5 py-4 flex items-center gap-4 border border-border-gray">
                  <div className="w-10 h-10 bg-medical-blue rounded-sm flex items-center justify-center flex-shrink-0">
                    <HeartPulse className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark-gray text-sm leading-tight">
                      Care &amp; Cure Clinic
                    </p>
                    <p className="text-mid-gray text-xs mt-0.5">
                      Compassionate Care. Advanced Healthcare.
                    </p>
                  </div>
                  <div className="ml-auto flex-shrink-0 bg-soft-blue px-3 py-1.5 rounded-sm">
                    <p className="text-medical-blue text-xs font-semibold">
                      Est. 2006
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="absolute -top-5 -right-5 bg-medical-blue text-white rounded-sm shadow-card px-5 py-4 hidden lg:block">
              <p className="font-display text-3xl font-600 leading-tight">
                4.9
              </p>
              <div className="flex gap-0.5 my-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-3 h-3 text-yellow-300"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-white/70 text-[11px]">
                Average Rating
              </p>
            </div>
          </AnimatedSection>

          {/* Right: Reasons */}
          <div>
            <AnimatedSection delay={0.1}>
              <span className="section-label">Why Choose Us</span>
              <h2 className="font-display text-3xl md:text-4xl font-600 text-dark-gray mt-3 mb-4">
                The Care &amp; Cure Difference
              </h2>
              <p className="section-subtitle mb-10">
                We combine clinical expertise with a warmly human approach —
                because outstanding healthcare is both science and care.
              </p>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 gap-4">
              {reasons.map((r, i) => {
                const Icon = r.icon;
                return (
                  <AnimatedSection key={i} delay={0.1 + i * 0.05}>
                    <div className="flex gap-4 bg-white rounded-sm border border-border-gray p-5 hover:shadow-card transition-all duration-300 hover:border-medical-blue/20 h-full">
                      <div className="w-9 h-9 bg-soft-blue rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-medical-blue" />
                      </div>
                      <div>
                        <p className="font-semibold text-dark-gray text-sm leading-tight mb-1">
                          {r.title}
                        </p>
                        <p className="text-mid-gray text-[13px] leading-relaxed">
                          {r.desc}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
