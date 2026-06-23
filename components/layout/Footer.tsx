import Link from "next/link";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Doctor", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Appointment", href: "#appointment" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Cardiology Consultation",
  "Internal Medicine",
  "Preventive Health Check-ups",
  "Advanced Diagnostics",
  "Chronic Disease Management",
  "Lifestyle & Wellness",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-gray text-white">
      {/* Top Banner */}
      <div className="bg-medical-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="font-display font-600 text-white text-lg">
                Ready to consult Dr. Arjun Krishnamurthy?
              </p>
              <p className="text-white/70 text-sm mt-0.5">
                Book your appointment today — available Mon to Sun.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <a
                href="tel:+919677690323"
                className="flex items-center gap-2 bg-white text-medical-blue px-5 py-2.5 rounded-sm font-medium text-sm hover:bg-soft-blue transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Now
              </a>
              <a
                href="https://wa.me/919677690323"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-sm font-medium text-sm text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#25D366" }}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-medical-blue rounded-sm flex items-center justify-center">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7z"
                    fill="white"
                  />
                </svg>
              </div>
              <div>
                <span className="block font-display font-600 text-white text-[17px] leading-tight">
                  Care &amp; Cure
                </span>
                <span className="block text-[10px] font-medium tracking-[0.14em] uppercase text-white/50 leading-tight">
                  Clinic
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Delivering compassionate, evidence-based healthcare to patients
              across Tamil Nadu since 2006.
            </p>
            <p className="text-[11px] text-white/40 italic">
              &ldquo;Compassionate Care. Advanced Healthcare.&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-medical-blue transition-all duration-200 inline-block" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-white/60 text-sm flex items-start gap-1.5">
                    <span className="w-1 h-1 bg-medical-blue rounded-full inline-block mt-2 flex-shrink-0" />
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-5">
              Contact
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+919677690323"
                className="flex items-start gap-3 group"
              >
                <Phone className="w-4 h-4 text-medical-blue flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm group-hover:text-white transition-colors">
                  +91 96776 90323
                </span>
              </a>
              <a
                href="mailto:chandruponraj06@gmail.com"
                className="flex items-start gap-3 group"
              >
                <Mail className="w-4 h-4 text-medical-blue flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm group-hover:text-white transition-colors break-all">
                  chandruponraj06@gmail.com
                </span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-medical-blue flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">
                  Anna Nagar, Chennai
                  <br />
                  Tamil Nadu – 600 040
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <h5 className="text-[11px] font-semibold uppercase tracking-wider text-white/40 mb-3">
                Follow Us
              </h5>
              <div className="flex gap-2.5">
                {[
                  { label: "Facebook", href: "#" },
                  { label: "Instagram", href: "#" },
                  { label: "LinkedIn", href: "#" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="text-[11px] font-medium text-white/50 hover:text-white border border-white/10 hover:border-white/30 px-3 py-1.5 rounded-sm transition-all duration-200 flex items-center gap-1"
                  >
                    {s.label}
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            &copy; {year} Care &amp; Cure Clinic. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Dr. Arjun Krishnamurthy &mdash; Reg. No: TN-MCI-23541
          </p>
          <div className="flex gap-4">
            {["Privacy Policy", "Terms of Service"].map((t) => (
              <Link
                key={t}
                href="#"
                className="text-white/30 hover:text-white/60 text-xs transition-colors"
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
