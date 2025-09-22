'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BlogPost } from '@/lib/api';

interface BlogCardProps {
  blog: BlogPost;
  delay?: number;
}

export default function BlogCard({ blog, delay = 0 }: BlogCardProps) {
  return (
    <div 
      className="bg-white rounded-lg border border-gray-200 overflow-hidden" 
      data-aos="fade-up" 
      data-aos-delay={delay}
    >
      <div className="relative w-full h-48">
        {/* Desktop Image */}
        {blog.desktopCoverImage && (
          <Image
            src={`https://delightserver.onrender.com${blog.desktopCoverImage.url}`}
            alt={blog.title}
            fill
            className="object-cover hidden lg:block"
            sizes="(max-width: 1200px) 50vw, 33vw"
          />
        )}
        
        {/* Tablet Image */}
        {blog.tabCoverImage && (
          <Image
            src={`https://delightserver.onrender.com${blog.tabCoverImage.url}`}
            alt={blog.title}
            fill
            className="object-cover hidden md:block lg:hidden"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        )}
        
        {/* Mobile Image */}
        {blog.mobileCoverImage && (
          <Image
            src={`https://delightserver.onrender.com${blog.mobileCoverImage.url}`}
            alt={blog.title}
            fill
            className="object-cover block md:hidden"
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
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
      </div>
      <div className="p-5">
        <h2 className="text-xl font-medium mb-2 line-clamp-2 h-22">
          {blog.title}
        </h2>
        <p className="text-gray-600 mb-4 line-clamp-3 h-20">
          {blog.description.length > 100 
            ? `${blog.description.substring(0, 110)}...` 
            : blog.description
          }
        </p>
        <Link 
          href={`/blogs/${blog.slug}`} 
          className="text-app-green-1 hover:text-app-green-2 transition-colors duration-200 flex items-center gap-1"
        >
          Continue reading
          <svg 
            className="w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
