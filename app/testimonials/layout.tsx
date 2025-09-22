import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Reviews | Farmland Investment Testimonials - Delight Eco Farms",
  description: "Real customer reviews & testimonials from satisfied farmland investors. Success stories from our Delight Eco Farms clients.",
  openGraph: {
    title: "Customer Reviews | Farmland Investment Testimonials - Delight Eco Farms",
    description: "Real customer reviews & testimonials from satisfied farmland investors. Success stories from our Delight Eco Farms clients.",
    images: ["/testimonials-bg.png"],
  },
};

export default function TestimonialsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}