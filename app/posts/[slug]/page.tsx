// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getPost, getPosts } from '@/lib/cosmic'
import { Post } from '@/types'
import ReactMarkdown from 'react-markdown'
import { Calendar, User, Tag } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} | Culinary Journeys Blog`,
    description: post.metadata.excerpt || `Read ${post.title} on Culinary Journeys Blog`,
    openGraph: {
      title: post.title,
      description: post.metadata.excerpt || `Read ${post.title} on Culinary Journeys Blog`,
      images: post.metadata.featured_image ? [post.metadata.featured_image.imgix_url] : [],
    },
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const publishedDate = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  const authorName = post.metadata.author?.metadata?.name || post.metadata.author?.title
  const categoryName = post.metadata.category?.metadata?.name || post.metadata.category?.title

  return (
    <article className="min-h-screen bg-white">
      {/* Hero Image */}
      {post.metadata.featured_image && (
        <div className="relative h-96 md:h-[500px] overflow-hidden">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=1200&h=500&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30" />
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Post Header */}
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>
            
            {post.metadata.excerpt && (
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {post.metadata.excerpt}
              </p>
            )}

            {/* Post Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={post.created_at}>{publishedDate}</time>
              </div>
              
              {post.metadata.author && authorName && (
                <Link 
                  href={`/authors/${post.metadata.author.slug}`}
                  className="flex items-center gap-2 hover:text-primary-600 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>{authorName}</span>
                </Link>
              )}
              
              {post.metadata.category && categoryName && (
                <Link 
                  href={`/categories/${post.metadata.category.slug}`}
                  className="flex items-center gap-2 hover:text-primary-600 transition-colors"
                >
                  <Tag className="w-4 h-4" />
                  <span>{categoryName}</span>
                </Link>
              )}
            </div>

            {/* Author Card */}
            {post.metadata.author && (
              <div className="flex items-center gap-4 p-6 bg-gray-50 rounded-lg mb-8">
                {(post.metadata.author.metadata?.profile_photo || post.metadata.author.metadata?.avatar) && (
                  <img
                    src={`${(post.metadata.author.metadata.profile_photo || post.metadata.author.metadata.avatar).imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                    alt={authorName || 'Author'}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                )}
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {authorName}
                  </h3>
                  {post.metadata.author.metadata?.bio && (
                    <p className="text-sm text-gray-600 mt-1">
                      {post.metadata.author.metadata.bio}
                    </p>
                  )}
                  <div className="flex gap-4 mt-2 text-sm">
                    {post.metadata.author.metadata?.instagram && (
                      <a
                        href={`https://instagram.com/${post.metadata.author.metadata.instagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        @{post.metadata.author.metadata.instagram}
                      </a>
                    )}
                    {post.metadata.author.metadata?.website && (
                      <a
                        href={post.metadata.author.metadata.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        Website
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </header>

          {/* Post Content */}
          <div className="prose-custom">
            <ReactMarkdown>{post.metadata.content || ''}</ReactMarkdown>
          </div>
        </div>
      </div>
    </article>
  )
}