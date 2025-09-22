import { Metadata } from 'next';
import { blogAPI, BlogPost } from '@/lib/api';
import BlogCard from '@/components/BlogCard';

export const metadata: Metadata = {
  title: 'Farmland Investment Blog | Sustainable Farming Tips - Delight Eco Farms',
  description: 'Expert insights on sustainable farming, coffee plantations, farmland investment & eco-friendly living in Sakleshpur, Karnataka.',
  keywords: 'sustainable farming blogs, coffee plantations sakleshpur, farmland investment, eco-friendly living, sakleshpur blogs, western ghats farming',
  openGraph: {
    title: 'Farmland Investment Blog | Sustainable Farming Tips - Delight Eco Farms',
    description: 'Expert insights on sustainable farming, coffee plantations, farmland investment & eco-friendly living in Sakleshpur, Karnataka.',
    type: 'website',
    url: 'https://www.delightecofarms.com/blogs',
    images: [
      {
        url: '/imgs/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Delight Eco Farms Blogs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Farmland Investment Blog | Sustainable Farming Tips - Delight Eco Farms',
    description: 'Expert insights on sustainable farming, coffee plantations, farmland investment & eco-friendly living in Sakleshpur, Karnataka.',
    images: ['/imgs/og.jpg'],
  },
};

export default async function BlogsPage() {
  const response = await blogAPI.getAll(1, 25);
  const blogs: BlogPost[] = response.data;

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-cover lg:bg-center blog-header">
        <div className="text-white text-center px-5 h-[400px] lg:h-[400px] flex flex-col justify-center items-center">
          <h1 
            className="text-4xl lg:text-center lg:text-5xl lg:mx-auto header-text"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            Insights & Inspiration for<br />
            Sustainable Living
          </h1>
        </div>
      </section>

      {/* Blogs Grid Section */}
      <section className="p-5 md:mb-10">
        <div className="new-container mx-auto">
          <div className="text-center header-text-2 font-medium mb-12" data-aos="fade-up" data-aos-duration="500"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {blogs.map((blog, index) => (
              <BlogCard
                key={blog.id} 
                blog={blog} 
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
