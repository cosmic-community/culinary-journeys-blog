export interface Post {
  id: string;
  title: string;
  slug: string;
  created_at: string;
  metadata: {
    excerpt: string;
    featured_image: {
      imgix_url: string;
    };
    author: Author;
    category: Category;
    content: string;
    reading_time: number;
    published: boolean;
  };
}

export interface Author {
  id: string;
  title: string;
  slug: string;
  metadata: {
    bio: string;
    avatar: {
      imgix_url: string;
    };
    name?: string;
    profile_photo?: {
      imgix_url: string;
    };
    instagram?: string;
    website?: string;
  };
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  metadata: {
    description: string;
    color: string;
    name?: string;
    featured_image?: {
      imgix_url: string;
    };
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface EmailTemplateProps {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ConfirmationEmailProps {
  name: string;
}

export interface CosmicResponse<T> {
  objects: T[];
  object: T;
  total: number;
  pages: number;
}