// Centralized API helper for Strapi backend
const API_BASE_URL = 'https://delightserver.onrender.com/api';
const MEDIA_BASE_URL = 'https://delightserver.onrender.com';

// Helper function to get full image URL
export function getImageUrl(url: string | undefined): string {
  if (!url) return '/projects/ayana.jpg';
  if (url.startsWith('http')) return url;
  if (url.startsWith('/')) return `${MEDIA_BASE_URL}${url}`;
  return `${MEDIA_BASE_URL}/${url}`;
}

// Types for API responses (Strapi v5 format)
export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiEntity {
  id: number;
  documentId: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface BlogCategory {
  id: number;
  documentId: string;
  name: string;
}

export interface BlogTag {
  id: number;
  documentId: string;
  name: string;
}

export interface StrapiImage {
  id: number;
  documentId: string;
  url: string;
  alternativeText?: string;
}

export interface BlogSEO {
  id: number;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  metaImage: StrapiImage;
}

export interface BlogPost extends StrapiEntity {
  title: string;
  slug: string;
  description: string;
  content: string;
  category: BlogCategory;
  categories: BlogCategory[];
  tags: BlogTag[];
  desktopCoverImage: StrapiImage;
  tabCoverImage: StrapiImage;
  mobileCoverImage?: StrapiImage;
  seo: BlogSEO;
  additionalContent: Array<{
    id: number;
    TextBlock: Array<{
      type: string;
      children: Array<{
        type: string;
        text: string;
      }>;
      level?: number;
    }>;
    ImageBlock: StrapiImage[];
  }>;
}

export interface ProjectContent {
  type: string;
  children: Array<{
    type: string;
    text: string;
    bold?: boolean;
  }>;
}

export interface ProjectImage {
  id: number;
  documentId: string;
  url: string;
  alternativeText?: string;
}

export interface ProjectSlider {
  id: number;
  imagesSlides: ProjectImage[];
}

export interface ProjectSEO {
  id: number;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  metaImage: ProjectImage;
}

export interface ProjectYoutubeVideo {
  id: number;
  name: string;
  title: string;
  youtubeLink: string;
}

export interface ProjectMasterPlan {
  id: number;
  title: string;
  description: string;
  fileUpload: ProjectImage;
  planeMap: ProjectImage;
}

export interface ProjectActivity {
  id: number;
  title: string;
  image: ProjectImage;
}

export interface ProjectVisitStep {
  id: number;
  title: string;
  description: string | null;
}

export interface ProjectHighlights {
  id: number;
  projectHighlights: string;
  activities: ProjectActivity[];
}

export interface ProjectCanvasStyle {
  id: number;
  title: string;
  description: string;
  visitUs: string;
  visitSteps: ProjectVisitStep[];
  projectHighlights: ProjectHighlights;
}

export interface ProjectBellevueeStyle {
  id: number;
  title: string;
  description: string;
  activities: ProjectActivity[];
}

export interface Project extends StrapiEntity {
  title: string;
  description: string;
  projectContent: ProjectContent[];
  desktopCoverImg: ProjectImage;
  tabCoverImg: ProjectImage;
  mobileCoverImg: ProjectImage;
  imgSlider: ProjectSlider;
  seo: ProjectSEO;
  youtubVideos: ProjectYoutubeVideo;
  masterPlan: ProjectMasterPlan;
  projectSteps: unknown[];
  activities: ProjectActivity[];
  canvasStyle?: ProjectCanvasStyle;
  bellevueeStyle?: ProjectBellevueeStyle;
}

// Generic fetch function with error handling
async function fetchFromAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      // Cache disabled for immediate updates
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch from ${url}:`, error);
    throw error;
  }
}

// Blog API functions
export const blogAPI = {
  // Get all blog posts with pagination
  async getAll(page = 1, pageSize = 10): Promise<StrapiResponse<BlogPost[]>> {
    return fetchFromAPI<StrapiResponse<BlogPost[]>>(
      `/blogs?pagination[page]=${page}&pagination[pageSize]=${pageSize}&sort=publishedAt:desc`
    );
  },

  // Get a single blog post by slug
  async getBySlug(slug: string): Promise<StrapiResponse<BlogPost[]>> {
    return fetchFromAPI<StrapiResponse<BlogPost[]>>(
      `/blogs?filters[slug][$eq]=${slug}`
    );
  },

  // Get blog posts by category
  async getByCategory(category: string, page = 1, pageSize = 10): Promise<StrapiResponse<BlogPost[]>> {
    return fetchFromAPI<StrapiResponse<BlogPost[]>>(
      `/blogs?filters[category][name][$eq]=${category}&pagination[page]=${page}&pagination[pageSize]=${pageSize}&sort=publishedAt:desc`
    );
  },

  // Get recent blog posts
  async getRecent(limit = 5): Promise<StrapiResponse<BlogPost[]>> {
    return fetchFromAPI<StrapiResponse<BlogPost[]>>(
      `/blogs?pagination[pageSize]=${limit}&sort=publishedAt:desc`
    );
  },

  // Get all blog slugs for static generation
  async getAllSlugs(): Promise<string[]> {
    const response = await fetchFromAPI<StrapiResponse<BlogPost[]>>(
      '/blogs?fields[0]=slug&pagination[pageSize]=100'
    );
    return response.data.map(blog => blog.slug);
  },

  // Get related blog posts based on category and excluding current blog
  async getRelated(currentBlogSlug: string, currentCategoryId?: number, limit = 4): Promise<StrapiResponse<BlogPost[]>> {
    let filters = `filters[slug][$ne]=${currentBlogSlug}`;
    
    if (currentCategoryId) {
      filters += `&filters[category][id][$eq]=${currentCategoryId}`;
    }
    
    return fetchFromAPI<StrapiResponse<BlogPost[]>>(
      `/blogs?${filters}&pagination[pageSize]=${limit}&sort=publishedAt:desc`
    );
  },
};

// Project API functions
export const projectAPI = {
  // Get all projects
  async getAll(page = 1, pageSize = 25): Promise<StrapiResponse<Project[]>> {
    return fetchFromAPI<StrapiResponse<Project[]>>(
      `/projects?pagination[page]=${page}&pagination[pageSize]=${pageSize}&sort=publishedAt:desc&populate=*`
    );
  },

  // Get a single project by title (since there's no slug in the API response)
  async getByTitle(title: string): Promise<StrapiResponse<Project[]>> {
    return fetchFromAPI<StrapiResponse<Project[]>>(
      `/projects?filters[title][$eq]=${encodeURIComponent(title)}&populate=*`
    );
  },

  // Get a single project by ID
  async getById(id: number): Promise<StrapiResponse<Project[]>> {
    return fetchFromAPI<StrapiResponse<Project[]>>(
      `/projects?filters[id][$eq]=${id}&populate=*`
    );
  },

  // Get all project titles for static generation
  async getAllTitles(): Promise<string[]> {
    const response = await fetchFromAPI<StrapiResponse<Project[]>>(
      '/projects?fields[0]=title&pagination[pageSize]=100'
    );
    return response.data.map(project => project.title);
  },
};

// Contact API functions
export const contactAPI = {
  // Submit contact form
  async submitContact(data: {
    name: string;
    email: string;
    phone: string;
    message: string;
    project?: string;
  }): Promise<unknown> {
    return fetchFromAPI('/contacts', {
      method: 'POST',
      body: JSON.stringify({ data }),
    });
  },
};

// Career API functions
export const careerAPI = {
  // Submit career application
  async submitApplication(data: {
    name: string;
    email: string;
    phone: string;
    position: string;
    experience: string;
    resume: string;
    coverLetter?: string;
  }): Promise<unknown> {
    return fetchFromAPI('/careers', {
      method: 'POST',
      body: JSON.stringify({ data }),
    });
  },
};

// Utility function to convert project content to markdown
export function convertProjectContentToMarkdown(content: ProjectContent[]): string[] {
  return content
    .filter(block => block.type === 'paragraph' && block.children.length > 0)
    .map(block => {
      return block.children
        .map(child => {
          if (child.bold) {
            return `**${child.text}**`;
          }
          return child.text;
        })
        .join('');
    })
    .filter(text => text.trim() !== '');
}

// Export all APIs
const api = {
  blog: blogAPI,
  project: projectAPI,
  contact: contactAPI,
  career: careerAPI,
};

export default api;
