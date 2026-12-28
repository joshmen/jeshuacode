import type { Metadata } from "next";
import DentalLanding from "@/components/dental-office/landing";
import { dentalUrl } from "@/lib/dental-office";

const title = "Dental Office | Software para consultorios dentales";
const description =
  "Agenda, expediente, odontograma, presupuestos, pagos y recetas para consultorios dentales. En desarrollo, acceso anticipado.";

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(dentalUrl()),
    title,
    description,
    keywords: ["software dental", "agenda dental", "odontograma", "expediente dental"],
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      type: "website",
      url: "/",
      siteName: "Dental Office",
      locale: "es_MX",
      images: [{ url: "/images/dental-office/og.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function DentalOfficePage() {
  return <DentalLanding />;
}
