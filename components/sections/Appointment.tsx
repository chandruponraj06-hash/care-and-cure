"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  message: "",
};

const services = [
  "Cardiology Consultation",
  "Internal Medicine",
  "Preventive Health Check-up",
  "Advanced Diagnostics",
  "Chronic Disease Management",
  "Laboratory Services",
  "Lifestyle & Wellness",
  "Medication Management",
  "Other",
];

export default function Appointment() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Dr. Arjun Krishnamurthy,\n\nI would like to book an appointment at Care & Cure Clinic.\n\nName: ${form.name || "[Your Name]"}\nPhone: ${form.phone || "[Your Phone]"}\nService: ${form.service || "[Service Required]"}\nPreferred Date: ${form.date || "[Preferred Date]"}\n\nKindly confirm the appointment at your earliest convenience.\n\nThank you.`
  );

  return (
    <section id="appointment" className="section-padding bg-light-gray">
      <div className="container-custom">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Left: Info */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <span className="section-label">Book a Visit</span>
              <h2 className="font-display text-3xl md:text-4xl font-600 text-dark-gray mt-3 mb-4">
                Schedule Your Consultation
              </h2>
              <p className="text-mid-gray text-[15px] leading-relaxed mb-8">
                Book an appointment with Dr. Arjun Krishnamurthy online or via
                WhatsApp. Our team will confirm your slot within a few hours.
              </p>

              {/* Consultation Hours */}
              <div className="bg-white border border-border-gray rounded-sm p-5 mb-5">
                <h4 className="font-semibold text-dark-gray text-sm mb-4 flex items-center gap-2">
                  <span className="w-1 h-4 bg-medical-blue rounded-full inline-block" />
                  Consultation Hours
                </h4>
                <div className="space-y-2.5 text-sm">
                  {[
                    { days: "Monday – Friday", time: "9:00 AM – 8:00 PM" },
                    { days: "Saturday", time: "9:00 AM – 6:00 PM" },
                    { days: "Sunday", time: "10:00 AM – 2:00 PM" },
                  ].map((slot, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center py-2 border-b border-border-gray last:border-0"
                    >
                      <span className="text-mid-gray">{slot.days}</span>
                      <span className="font-medium text-dark-gray text-[13px]">
                        {slot.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp Quick Booking */}
              <a
                href={`https://wa.me/919677690323?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 w-full rounded-sm px-5 py-4 transition-all duration-200 hover:opacity-90 text-white"
                style={{ backgroundColor: "#25D366" }}
              >
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.025.504 3.935 1.389 5.612L0 24l6.545-1.367A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.9 0-3.682-.497-5.22-1.367l-.374-.222-3.883.812.826-3.79-.244-.39A9.806 9.806 0 012.182 12C2.182 6.587 6.587 2.182 12 2.182S21.818 6.587 21.818 12 17.413 21.818 12 21.818z" />
                </svg>
                <div>
                  <p className="font-semibold text-sm">Quick Booking via WhatsApp</p>
                  <p className="text-white/80 text-[12px]">
                    Instant confirmation — no waiting
                  </p>
                </div>
              </a>
            </AnimatedSection>
          </div>

          {/* Right: Form */}
          <AnimatedSection delay={0.15} className="lg:col-span-3">
            <div className="bg-white border border-border-gray rounded-sm shadow-card p-6 md:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <CheckCircle2 className="w-14 h-14 text-medical-blue mb-5" />
                  <h3 className="font-display font-600 text-dark-gray text-2xl mb-2">
                    Appointment Request Received
                  </h3>
                  <p className="text-mid-gray text-[15px] max-w-md">
                    Thank you. Our team will contact you within a few hours to
                    confirm your appointment. You can also reach us on WhatsApp
                    for faster confirmation.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm(initialForm);
                    }}
                    className="mt-6 text-medical-blue text-sm font-medium underline underline-offset-2"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-display font-600 text-dark-gray text-xl mb-6">
                    Book an Appointment
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12px] font-semibold text-dark-gray uppercase tracking-wider mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className="w-full border border-border-gray rounded-sm px-4 py-2.5 text-sm text-dark-gray placeholder:text-mid-gray/60 focus:outline-none focus:border-medical-blue focus:ring-1 focus:ring-medical-blue/20 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold text-dark-gray uppercase tracking-wider mb-1.5">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          required
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full border border-border-gray rounded-sm px-4 py-2.5 text-sm text-dark-gray placeholder:text-mid-gray/60 focus:outline-none focus:border-medical-blue focus:ring-1 focus:ring-medical-blue/20 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold text-dark-gray uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full border border-border-gray rounded-sm px-4 py-2.5 text-sm text-dark-gray placeholder:text-mid-gray/60 focus:outline-none focus:border-medical-blue focus:ring-1 focus:ring-medical-blue/20 transition-colors"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12px] font-semibold text-dark-gray uppercase tracking-wider mb-1.5">
                          Service Required
                        </label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full border border-border-gray rounded-sm px-4 py-2.5 text-sm text-dark-gray focus:outline-none focus:border-medical-blue focus:ring-1 focus:ring-medical-blue/20 transition-colors bg-white"
                        >
                          <option value="">Select a service</option>
                          {services.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold text-dark-gray uppercase tracking-wider mb-1.5">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full border border-border-gray rounded-sm px-4 py-2.5 text-sm text-dark-gray focus:outline-none focus:border-medical-blue focus:ring-1 focus:ring-medical-blue/20 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold text-dark-gray uppercase tracking-wider mb-1.5">
                        Message / Symptoms
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Briefly describe your symptoms or the reason for your visit..."
                        className="w-full border border-border-gray rounded-sm px-4 py-2.5 text-sm text-dark-gray placeholder:text-mid-gray/60 focus:outline-none focus:border-medical-blue focus:ring-1 focus:ring-medical-blue/20 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-medical-blue text-white rounded-sm py-3.5 font-medium text-sm tracking-wide transition-all duration-200 hover:bg-medical-blue-dark disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <svg
                            className="animate-spin w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Book Appointment
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-mid-gray text-center">
                      Your information is kept strictly confidential and will
                      only be used for appointment purposes.
                    </p>
                  </form>
                </>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
