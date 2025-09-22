import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { blogAPI, BlogPost } from '@/lib/api';
import MarkdownContent from '@/components/MarkdownContent';
import RelatedBlogs from '@/components/RelatedBlogs';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

// Generate metadata for each blog post
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  try {
    const response = await blogAPI.getBySlug(params.slug);
    const blog = response.data[0];
    
    if (!blog) {
      return {
        title: 'Blog Not Found | Delight Eco Farms',
        description: 'The requested blog post could not be found.',
      };
    }

    // Determine the best image for social sharing (prefer desktop, fallback to tablet, then mobile)
    const socialImage = blog.desktopCoverImage || blog.tabCoverImage || blog.mobileCoverImage;
    const socialImageUrl = socialImage ? `https://delightserver.onrender.com${socialImage.url}` : '';

    return {
      title: blog.seo.metaTitle,
      description: blog.seo.metaDescription,
      keywords: blog.seo.keywords,
      openGraph: {
        title: blog.seo.metaTitle,
        description: blog.seo.metaDescription,
        type: 'article',
        url: `https://www.delightecofarms.com/blogs/${blog.slug}`,
        images: socialImageUrl ? [
          {
            url: socialImageUrl,
            width: 1200,
            height: 630,
            alt: blog.title,
          },
        ] : [],
        publishedTime: blog.publishedAt,
      },
      twitter: {
        card: 'summary_large_image',
        title: blog.seo.metaTitle,
        description: blog.seo.metaDescription,
        images: socialImageUrl ? [socialImageUrl] : [],
      },
    };
  } catch (error) {
    return {
      title: 'Blog Not Found | Delight Eco Farms',
      description: 'The requested blog post could not be found.',
    };
  }
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  try {
    const slugs = await blogAPI.getAllSlugs();
    return slugs.map((slug) => ({
      slug: slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
    const response = await blogAPI.getBySlug(params.slug);
    const blog = response.data[0];

    if (!blog) {
      notFound();
    }

    // Fetch related blogs
    const relatedResponse = await blogAPI.getRelated(
      params.slug, 
      blog.category?.id, 
      4
    );
    const relatedBlogs = relatedResponse.data;

    return (
      <div className='py-10 pb-20'>
        {/* Hero Section */}
        <section className="bg-cover bg-center bg-no-repeat relative">
          <div className="relative h-80 md:h-64 lg:h-100 w-full overflow-hidden">
            {/* Desktop Image */}
            {blog.desktopCoverImage && (
              <Image
                src={`https://delightserver.onrender.com${blog.desktopCoverImage.url}`}
                alt={blog.title}
                fill
                className="object-cover hidden lg:block"
                priority
                sizes="100vw"
              />
            )}
            
            {/* Tablet Image */}
            {blog.tabCoverImage && (
              <Image
                src={`https://delightserver.onrender.com${blog.tabCoverImage.url}`}
                alt={blog.title}
                fill
                className="object-cover hidden md:block lg:hidden"
                priority
                sizes="100vw"
              />
            )}
            
            {/* Mobile Image */}
            {blog.mobileCoverImage && (
              <Image
                src={`https://delightserver.onrender.com${blog.mobileCoverImage.url}`}
                alt={blog.title}
                fill
                className="object-cover block md:hidden"
                priority
                sizes="100vw"
              />
            )}
            
            {/* Fallback to desktop image if mobile/tablet images are not available */}
            {!blog.mobileCoverImage && !blog.tabCoverImage && blog.desktopCoverImage && (
              <Image
                src={`https://delightserver.onrender.com${blog.desktopCoverImage.url}`}
                alt={blog.title}
                fill
                className="object-cover"
                priority
                sizes="100vw"
              />
            )}
          </div>
        </section>

        {/* Blog Content Section */}
        <section className="mt-12 p-4 md:p-0">
          <div className="new-container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <article className="px-2 md:px-4">
                  <header className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-medium text-gray-900 mb-4">
                      {blog.title}
                    </h1>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                      <div className="flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Posted on {new Date(blog.publishedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      {blog.category && (
                        <div className="flex items-center">
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                            {blog.category.name}
                          </span>
                        </div>
                      )}
                    </div>
                  </header>

                  <MarkdownContent content={blog.content} />

                  {/* Additional Content */}
                  {blog.additionalContent && blog.additionalContent.length > 0 && (
                    <div className="mt-12">
                      {blog.additionalContent.map((content, index) => (
                        <div key={content.id} className="mb-8">
                          {/* Render text blocks as markdown */}
                          {content.TextBlock && content.TextBlock.length > 0 && (
                            <MarkdownContent 
                              content={content.TextBlock.map(block => {
                                if (block.type === 'paragraph') {
                                  return block.children.map(child => child.text).join('') + '\n\n';
                                } else if (block.type === 'heading') {
                                  const level = block.level || 1;
                                  const headingPrefix = '#'.repeat(level);
                                  return `${headingPrefix} ${block.children.map(child => child.text).join('')}\n\n`;
                                }
                                return '';
                              }).join('')}
                              className="mt-6"
                            />
                          )}
                          
                          {/* Render image blocks */}
                          {content.ImageBlock && content.ImageBlock.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                              {content.ImageBlock.map((image) => (
                                <div key={image.id} className="relative h-64 w-full overflow-hidden rounded-lg">
                                  <Image
                                    src={`https://delightserver.onrender.com${image.url}`}
                                    alt={image.alternativeText || blog.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <RelatedBlogs 
                    currentBlog={blog} 
                    relatedBlogs={relatedBlogs} 
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  } catch (error) {
    console.error('Error fetching blog post:', error);
    notFound();
  }
}
