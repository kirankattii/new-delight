import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | Farmland Development Jobs Bangalore - Delight Eco Farms",
  description: "Join Delight Eco Farms! Career opportunities in farmland development, sustainable agriculture & real estate. Build your future in Bangalore.",
  openGraph: {
    title: "Careers | Farmland Development Jobs Bangalore - Delight Eco Farms",
    description: "Join Delight Eco Farms! Career opportunities in farmland development, sustainable agriculture & real estate. Build your future in Bangalore.",
    images: ["/careers-img.jpg"],
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}