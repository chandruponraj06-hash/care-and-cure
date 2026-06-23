"use client";

import { Mail, Phone, MapPin, Clock } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    lines: ["+91 96776 90323"],
    href: "tel:+919677690323",
  },
  {
    icon: Mail,
    label: "Email",
    lines: ["chandruponraj06@gmail.com"],
    href: "mailto:chandruponraj06@gmail.com",
  },
  {
    icon: MapPin,
    label: "Address",
    lines: ["Care & Cure Clinic", "Anna Nagar, Chennai", "Tamil Nadu – 600 040"],
    href: "https://maps.google.com",
  },
  {
    icon: Clock,
    label: "Hours",
    lines: ["Mon – Sat: 9:00 AM – 8:00 PM", "Sunday: 10:00 AM – 2:00 PM"],
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <span className="section-label">Get In Touch</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-600 text-dark-gray mt-3 mb-4">
            Contact Us
          </h2>
          <p className="section-subtitle mx-auto">
            Reach out to our clinic via phone, email, or visit us in person.
            We are here to answer your questions and schedule your care.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Left: Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {contactDetails.map((item, i) => {
              const Icon = item.icon;
              const content = (
                <div
                  key={i}
                  className="flex gap-4 bg-white border border-border-gray rounded-sm p-5 hover:shadow-card transition-all duration-300 hover:border-medical-blue/20"
                >
                  <div className="w-10 h-10 bg-soft-blue rounded-sm flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4.5 h-4.5 text-medical-blue" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider uppercase text-mid-gray mb-1">
                      {item.label}
                    </p>
                    {item.lines.map((line, j) => (
                      <p
                        key={j}
                        className="text-sm text-dark-gray font-medium leading-snug"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              );

              return item.href ? (
                <AnimatedSection key={i} delay={i * 0.08}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="block"
                  >
                    {content}
                  </a>
                </AnimatedSection>
              ) : (
                <AnimatedSection key={i} delay={i * 0.08}>
                  {content}
                </AnimatedSection>
              );
            })}

            {/* WhatsApp CTA */}
            <AnimatedSection delay={0.35}>
              <a
                href="https://wa.me/919677690323"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 w-full rounded-sm px-5 py-4 transition-all duration-200 hover:opacity-90 text-white"
                style={{ backgroundColor: "#25D366" }}
              >
                <svg
                  className="w-6 h-6 flex-shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.025.504 3.935 1.389 5.612L0 24l6.545-1.367A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.9 0-3.682-.497-5.22-1.367l-.374-.222-3.883.812.826-3.79-.244-.39A9.806 9.806 0 012.182 12C2.182 6.587 6.587 2.182 12 2.182S21.818 6.587 21.818 12 17.413 21.818 12 21.818z" />
                </svg>
                <div>
                  <p className="font-semibold text-sm">Message Us on WhatsApp</p>
                  <p className="text-white/80 text-[12px]">
                    +91 96776 90323 — Quick Replies
                  </p>
                </div>
              </a>
            </AnimatedSection>
          </div>

          {/* Right: Google Map */}
          <AnimatedSection delay={0.1} direction="fade" className="lg:col-span-3">
            <div className="rounded-sm overflow-hidden border border-border-gray shadow-card h-full min-h-[420px]">
              <iframe
                title="Care & Cure Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31080.64143093903!2d80.1996754!3d13.0850088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sAnna%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "420px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
