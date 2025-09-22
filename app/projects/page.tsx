import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { Metadata } from "next";
import { projectAPI, Project, getImageUrl } from "@/lib/api";

// ✅ SEO Metadata
export const metadata: Metadata = {
  title: "Farm Plots for Sale Near Bangalore | Managed Farmland Projects - Delight Eco Farms",
  description:
    "Managed farmlands for sale in Bangalore. Buy organic farm plots, coffee estates & gated farmland projects. Sustainable living with Delight Eco Farms.",
  openGraph: {
    title: "Farm Plots for Sale Near Bangalore | Managed Farmland Projects - Delight Eco Farms",
    description:
      "Managed farmlands for sale in Bangalore. Buy organic farm plots, coffee estates & gated farmland projects. Sustainable living with Delight Eco Farms.",
    images: ["/projects/ayana.jpg"],
  },
};

// Helper function to generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export default async function ProjectsSection() {
  const response = await projectAPI.getAll(1, 25);
  const projects: Project[] = response.data;
  return (
    <>
      {/* Header Section */}
      <section
        className="relative projects-header bg-cover bg-center"
        aria-labelledby="projects-heading"
      >
        <div className="text-white text-center px-5 h-[500px] lg:h-[400px] flex flex-col justify-center items-center">
          <h1
            id="projects-heading"
            className="text-4xl z-12 lg:text-5xl lg:mx-auto header-text lg:mt-20"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <span className="block mb-2 lg:mt-2">Explore our</span>
            Farmland Projects
          </h1>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/10 to-black/10 z-10"></div>

      </section>

      <section className="py-8 pb-0 md:py-16 md:pb-6 bg-gray-50">
        <div className="new-container mx-auto text-center">
          <h2
            className="text-3xl  lg:text-4xl font-medium text-app-green-1 mb-4"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            Featured Managed Farmland Projects
          </h2>
          <p
            className="text-lg lg:text-xl text-gray-600"
            data-aos="fade-up"
            data-aos-duration="500"
            data-aos-delay="100"
          >
            Explore our flagship communities near Bengaluru

          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="md:p-4 py-12 md:mt-10 mb-16 ">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const slug = generateSlug(project.title);
              const coverImage = getImageUrl(
                project.desktopCoverImg?.url || 
                project.tabCoverImg?.url || 
                project.mobileCoverImg?.url
              );
              const imageAlt = project.desktopCoverImg?.alternativeText || `${project.title} - Farmland project`;
              
              return (
                <article
                  key={project.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col"
                  data-aos="fade-up"
                  data-aos-delay={(index + 1) * 30}
                  itemScope
                  itemType="https://schema.org/Place"
                >
                  <div className="relative">
                    <Image
                      src={coverImage}
                      alt={imageAlt}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                      loading="lazy"
                      itemProp="image"
                    />
                  </div>
                  <div className="p-5 flex flex-col items-start justify-start flex-grow">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2" itemProp="name">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2" itemProp="address">
                      {project.description}
                    </p>
                    <p className="text-gray-700 mb-4 leading-relaxed" itemProp="description">
                      {project.projectContent?.[0]?.children?.map(child => child.text).join('').substring(0, 150)}...
                    </p>
                    <Link
                      href={`/projects/${slug}`}
                      className="flex item-start  border border-app-green-1/20 justify-start bg-amber-50 text-gray-800 px-6 py-2 rounded-lg font-medium hover:bg-amber-100 transition-colors duration-200 mt-auto"
                      itemProp="url"
                    >
                      View Project
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* JSON-LD Structured Data for SEO */}
      <Script id="projects-structured-data" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: projects.map((project, i) => {
            const slug = generateSlug(project.title);
            const coverImage = getImageUrl(
              project.desktopCoverImg?.url || 
              project.tabCoverImg?.url || 
              project.mobileCoverImg?.url
            );
            
            return {
              "@type": "Place",
              position: i + 1,
              name: project.title,
              address: project.description,
              url: `/projects/${slug}`,
              image: coverImage,
              description: project.projectContent?.[0]?.children?.map(child => child.text).join('').substring(0, 150) + '...',
            };
          }),
        })}
      </Script>
    </>
  );
}
