import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Farmland Investment Enquiry - Delight Eco Farms",
  description: "Contact Delight Eco Farms for farmland investment enquiries, project details & site visits. Managed farmland projects near Bangalore.",
  openGraph: {
    title: "Contact Us | Farmland Investment Enquiry - Delight Eco Farms",
    description: "Contact Delight Eco Farms for farmland investment enquiries, project details & site visits. Managed farmland projects near Bangalore.",
    images: ["/contact-img.jpg"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}