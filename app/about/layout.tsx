import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Farmland Development Company Bangalore - Delight Eco Farms",
  description: "Leading farmland development company with 10+ years experience in sustainable agriculture & eco-friendly real estate projects near Bangalore."
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
