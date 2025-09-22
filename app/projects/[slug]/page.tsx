import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import SwiperWrapper from "@/components/SwiperWrapper";
import ProjectContact from "@/components/project-page/ProjectContact";
import HeroIntroSection from "@/components/project-page/HeroIntroSection";
import { projectAPI, convertProjectContentToMarkdown, getImageUrl } from "@/lib/api";

// Helper function to generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

// Generate static params for all projects
export async function generateStaticParams() {
  try {
    const response = await projectAPI.getAll(1, 100);
    return response.data.map((project) => ({
      slug: generateSlug(project.title),
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// Generate metadata for each project
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  try {
    const response = await projectAPI.getAll(1, 100);
    const project = response.data.find(p => generateSlug(p.title) === params.slug);
    
    if (!project) {
      return {
        title: 'Project Not Found',
        description: 'The requested project could not be found.',
      };
    }

    return {
      title: project.seo?.metaTitle || project.title,
      description: project.seo?.metaDescription || project.description,
      keywords: project.seo?.keywords || project.title,
      openGraph: {
        title: project.seo?.metaTitle || project.title,
        description: project.seo?.metaDescription || project.description,
        images: [
          {
            url: getImageUrl(project.seo?.metaImage?.url || project.desktopCoverImg?.url),
            width: 1200,
            height: 630,
            alt: project.title,
          },
        ],
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
    };
  }
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  try {
    const response = await projectAPI.getAll(1, 100);
    const project = response.data.find(p => generateSlug(p.title) === params.slug);
    
    if (!project) {
      notFound();
    }

    // Convert project content to markdown format
    const markdownContent = convertProjectContentToMarkdown(project.projectContent);
    
    // Get images for swiper
    const swiperImages = project.imgSlider?.imagesSlides?.map(slide => getImageUrl(slide.url)) || [];

    // Get cover image
    const coverImage = getImageUrl(
      project.desktopCoverImg?.url || 
      project.tabCoverImg?.url || 
      project.mobileCoverImg?.url
    );

    // Extract YouTube video ID from embed code
    const youtubeEmbed = project.youtubVideos?.youtubeLink;
    const youtubeMatch = youtubeEmbed?.match(/src="https:\/\/www\.youtube\.com\/embed\/([^"]+)"/);
    const youtubeVideoId = youtubeMatch ? youtubeMatch[1] : null;

    return (
      <main>
        <HeroIntroSection
          backgroundImage={coverImage}
          title={project.title}
          subtitle={project.description}
          description={markdownContent}
          heroHeight="h-[500px] lg:h-[500px]"
          showTitle={false}
          highlightColor="bg-yellow-300"
        />

        {/* Swiper Section */}
        {swiperImages.length > 0 && (
          <section className="py-14 md:px-24 md:p-16">
            <div className="container mx-auto">
              <SwiperWrapper images={swiperImages} />
            </div>
          </section>
        )}

        {/* Everything you need, and more - Video + Canvas + Activities */}
        <section className="bg-slate-50 px-5 py-12 md:p-20 md:py-16">
          <div className="container mx-auto text-center mb-8">
            <h2 className="text-2xl font-medium mb-2">Everything you need, and more</h2>
            <p className="mb-8 text-4xl/snug text-app-green-1 header-text">
              For a lifestyle that is as comfortable, as it is serene
            </p>
          </div>

          <div className="new-container mx-auto">
            {/* Embedded Video */}
            {youtubeVideoId && (
              <div className="aspect-video mb-8">
                <iframe
                  className="w-full h-full rounded-lg"
                  src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                  title={project.youtubVideos?.title || project.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            )}

            {/* Why Canvas */}
            {project.canvasStyle && (
              <>
                <h2 className="mb-4 text-3xl text-center md:text-start">
                  {project.canvasStyle.title}
                </h2>
                <p className="text-base/7 text-gray-600 text-center md:text-start mb-12 mx-auto">
                  {project.canvasStyle.description}
                </p>

                {/* Visit Us Section */}
                <h2 className="mb-6 text-3xl text-center md:text-start">
                  {project.canvasStyle.visitUs}
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-4 mb-16">
                  {project.canvasStyle.visitSteps.map((step) => (
                    <div key={step.id} className="bg-white p-6 rounded-lg shadow-md">
                      <h3 className="text-xl font-medium">{step.title}</h3>
                      {step.description && (
                        <p className="text-gray-600 mt-2">{step.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Project Highlights / Activities */}
            <h2 className="mb-6 text-3xl text-center">{project.canvasStyle?.projectHighlights?.projectHighlights}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">

              {/* Use canvas style activities if available, otherwise fall back to regular activities */}
              {project.canvasStyle?.projectHighlights?.activities ? (
                project.canvasStyle.projectHighlights.activities.map((activity, idx) => (
                  <>
                  <div key={activity.id || idx} className="flex gap-4 items-center">
                    <Image
                      src={getImageUrl(activity.image?.url)}
                      alt={activity.title}
                      width={65}
                      height={65}
                      className="object-contain"
                    />
                    <span className="flex-1 line-clamp-2">{activity.title}</span>
                  </div>
              </>

                ))
              ) : project.activities && project.activities.length > 0 ? (
                project.activities.map((activity, idx) => (
                  <div key={activity.id || idx} className="flex gap-4 items-center">
                    <Image
                      src={getImageUrl(activity.image?.url)}
                      alt={activity.title}
                      width={65}
                      height={65}
                      className="object-contain"
                    />
                    <span className="flex-1 line-clamp-2">{activity.title}</span>
                  </div>
                ))
              ) : null}
            </div>
               {/* Bellevuee Style Section */}
        {project.bellevueeStyle && (
          <section className="">
            <div className="container mx-auto">
              <div className="mb-10 text-center max-w-3xl mx-auto">
                <h3 className="text-3xl font-medium mb-4">
                  {project.bellevueeStyle.title}
                </h3>
                <p className="text-base/7 text-gray-500">
                  {project.bellevueeStyle.description}
                </p>
              </div>

              {/* Amenities Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4 md:px-0 mx-auto">
                {project.bellevueeStyle.activities.map((activity, idx) => (
                 <div key={activity.id || idx} className="flex gap-4 items-center">
                 <Image
                   src={getImageUrl(activity.image?.url)}
                   alt={activity.title}
                   width={65}
                   height={65}
                   className="object-contain"
                 />
                 <span className="flex-1 line-clamp-2">{activity.title}</span>
               </div>
                ))}
              </div>
            </div>
          </section>
        )}

          </div>
        </section>

     
        {/* Master Plan */}
        {project.masterPlan && (
          <section className="section-padding bg-white">
            <div className="new-container mx-auto flex flex-col lg:flex-row gap-6">
              <div className="lg:w-1/2 relative h-[300px] lg:h-[400px]">
                <Image
                  src={getImageUrl(project.masterPlan.planeMap?.url) || '/projects/ayana/ayana-master-plan.jpg'}
                  alt={`${project.title} master plan`}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              <div className="flex-1 lg:mt-20">
                <h2 className="text-3xl mb-4 header-text">
                  {project.masterPlan.title}
                </h2>
                <p className="text-base/7 text-gray-500 mb-4">
                  {project.masterPlan.description}
                </p>
                {project.masterPlan.fileUpload && (
                  <a
                    href={project.masterPlan.fileUpload.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-app-green-1 text-white px-4 py-2 text-sm rounded hover:bg-app-green-2 transition-colors inline-flex items-center justify-center"
                  >
                    Download Brochure
                  </a>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Contact */}
        <ProjectContact />
      </main>
    );
  } catch (error) {
    console.error('Error fetching project:', error);
    notFound();
  }
}
