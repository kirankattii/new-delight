'use client';

import Image from 'next/image';
import Link from 'next/link';
import { BlogPost } from '@/lib/api';

interface RelatedBlogsProps {
  currentBlog: BlogPost;
  relatedBlogs: BlogPost[];
}

export default function RelatedBlogs({ currentBlog, relatedBlogs }: RelatedBlogsProps) {
  if (!relatedBlogs || relatedBlogs.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">
        Related Articles
      </h3>
      
      <div className="space-y-3">
        {relatedBlogs.map((blog) => (
          <Link 
            key={blog.id} 
            href={`/blogs/${blog.slug}`}
            className="block group hover:bg-gray-50 rounded-lg p-2 transition-colors duration-200"
          >
            <div className="flex gap-3">
              <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={`https://delightserver.onrender.com${blog.desktopCoverImage.url}`}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                  sizes="64px"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-app-green-1 transition-colors duration-200">
                  {blog.title}
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(blog.publishedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </p>
                {blog.category && (
                  <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-2">
                    {blog.category.name}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <Link 
          href="/blogs" 
          className="text-app-green-1 hover:text-app-green-2 text-sm font-medium flex items-center gap-1 transition-colors duration-200"
        >
          View all articles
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
