import Link from 'next/link'
import { Post } from '@/types'
import { Calendar, User, ArrowRight } from 'lucide-react'

interface HeroSectionProps {
  post: Post
}

export default function HeroSection({ post }: HeroSectionProps) {
  const publishedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  const categoryName = post.metadata.category?.metadata?.name || post.metadata.category?.title
  const authorName = post.metadata.author?.metadata?.name || post.metadata.author?.title

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      {post.metadata.featured_image && (
        <div className="absolute inset-0">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=1920&h=1080&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        {/* Category */}
        {post.metadata.category && categoryName && (
          <Link 
            href={`/categories/${post.metadata.category.slug}`}
            className="inline-block text-sm font-medium text-primary-300 hover:text-primary-200 mb-4 uppercase tracking-wide"
          >
            {categoryName}
          </Link>
        )}

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Excerpt */}
        {post.metadata.excerpt && (
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-2xl mx-auto">
            {post.metadata.excerpt}
          </p>
        )}

        {/* Meta Information */}
        <div className="flex items-center justify-center gap-6 text-sm text-gray-300 mb-8">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.created_at}>{publishedDate}</time>
          </div>
          
          {post.metadata.author && authorName && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{authorName}</span>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <Link 
          href={`/posts/${post.slug}`}
          className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300"
        >
          Read Full Story
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}