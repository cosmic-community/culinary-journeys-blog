import Link from 'next/link'
import { Post } from '@/types'
import { Calendar, User } from 'lucide-react'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const publishedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })

  const categoryName = post.metadata.category?.metadata?.name || post.metadata.category?.title
  const authorName = post.metadata.author?.metadata?.name || post.metadata.author?.title

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Featured Image */}
      {post.metadata.featured_image && (
        <Link href={`/posts/${post.slug}`}>
          <div className="aspect-video overflow-hidden">
            <img
              src={`${post.metadata.featured_image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
              alt={post.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>
      )}

      <div className="p-6">
        {/* Category */}
        {post.metadata.category && categoryName && (
          <Link 
            href={`/categories/${post.metadata.category.slug}`}
            className="inline-block text-sm font-medium text-primary-600 hover:text-primary-700 mb-2"
          >
            {categoryName}
          </Link>
        )}

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
          <Link 
            href={`/posts/${post.slug}`}
            className="hover:text-primary-600 transition-colors"
          >
            {post.title}
          </Link>
        </h3>

        {/* Excerpt */}
        {post.metadata.excerpt && (
          <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
            {post.metadata.excerpt}
          </p>
        )}

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.created_at}>{publishedDate}</time>
            </div>
            
            {post.metadata.author && authorName && (
              <Link 
                href={`/authors/${post.metadata.author.slug}`}
                className="flex items-center gap-1 hover:text-primary-600 transition-colors"
              >
                <User className="w-4 h-4" />
                <span>{authorName}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}