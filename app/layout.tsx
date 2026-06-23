import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Care & Cure Clinic | Dr. Arjun Krishnamurthy – Senior Physician",
  description:
    "Care & Cure Clinic offers expert consultation in internal medicine, cardiology, and preventive healthcare in Tamil Nadu. Dr. Arjun Krishnamurthy – 18+ years of compassionate, evidence-based care.",
  keywords: [
    "Care and Cure Clinic",
    "best doctor Tamil Nadu",
    "physician consultation",
    "cardiology Chennai",
    "internal medicine clinic",
    "preventive health checkup",
    "general medicine",
    "Dr Arjun Krishnamurthy",
    "medical clinic Tamil Nadu",
    "healthcare clinic",
  ],
  authors: [{ name: "Care & Cure Clinic" }],
  creator: "Care & Cure Clinic",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://careandcureclinic.in",
    siteName: "Care & Cure Clinic",
    title: "Care & Cure Clinic | Compassionate Care. Advanced Healthcare.",
    description:
      "Expert medical consultation with Dr. Arjun Krishnamurthy. 18+ years of excellence in internal medicine and cardiology in Tamil Nadu.",
    images: [{ url: "/images/clinic.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Care & Cure Clinic",
    description: "Compassionate Care. Advanced Healthcare.",
    images: ["/images/clinic.png"],
  },
  alternates: {
    canonical: "https://careandcureclinic.in",
  },
};

// Structured data (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Care & Cure Clinic",
  description: "Expert medical care with compassion and advanced diagnostics.",
  url: "https://careandcureclinic.in",
  telephone: "+919677690323",
  email: "chandruponraj06@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  medicalSpecialty: ["Internal Medicine", "Cardiology", "General Medicine"],
  openingHours: ["Mo-Sa 09:00-20:00", "Su 10:00-14:00"],
  hasMap: "https://maps.google.com",
  founder: {
    "@type": "Physician",
    name: "Dr. Arjun Krishnamurthy",
    medicalSpecialty: "Internal Medicine",
    honorificSuffix: "MBBS, MD, DM",
    yearsOfExperience: 18,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0F4C81" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
