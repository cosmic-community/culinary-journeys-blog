// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { cosmic } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import { Category, Post } from '@/types'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

async function getCategory(slug: string): Promise<Category | null> {
  try {
    const { object } = await cosmic.objects
      .findOne({ type: 'categories', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return object
  } catch (error) {
    console.error('Error fetching category:', error)
    return null
  }
}

async function getCategoryPosts(categoryId: string): Promise<Post[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ 
        type: 'posts',
        'metadata.category': categoryId,
        'metadata.published': true
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return objects || []
  } catch (error) {
    console.error('Error fetching category posts:', error)
    return []
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = await getCategory(slug)
  
  if (!category) {
    notFound()
  }

  const posts = await getCategoryPosts(category.id)
  const categoryName = category.metadata?.name || category.title

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Category Header */}
        <div className="text-center mb-12">
          {category.metadata?.featured_image && (
            <div className="relative h-64 mb-8 rounded-lg overflow-hidden">
              <img
                src={`${category.metadata.featured_image.imgix_url}?w=1200&h=400&fit=crop&auto=format,compress`}
                alt={categoryName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <div className="text-center text-white">
                  <h1 className="text-4xl font-bold mb-4">
                    {categoryName}
                  </h1>
                  {category.metadata.description && (
                    <p className="text-xl max-w-2xl">
                      {category.metadata.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
          
          {!category.metadata?.featured_image && (
            <>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {categoryName}
              </h1>
              {category.metadata.description && (
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  {category.metadata.description}
                </p>
              )}
            </>
          )}
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900">
                {posts.length} {posts.length === 1 ? 'Article' : 'Articles'} in {categoryName}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No articles yet
            </h3>
            <p className="text-gray-600">
              We're working on adding content to this category. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = await getCategory(slug)
  
  if (!category) {
    return {
      title: 'Category Not Found - Culinary Journeys',
    }
  }

  const categoryName = category.metadata?.name || category.title

  return {
    title: `${categoryName} - Culinary Journeys`,
    description: category.metadata.description || `Explore articles about ${categoryName} and discover amazing culinary experiences.`,
  }
}

export async function generateStaticParams() {
  try {
    const { objects } = await cosmic.objects
      .find({ type: 'categories' })
      .props(['slug'])
    
    return objects?.map((category: Category) => ({
      slug: category.slug,
    })) || []
  } catch (error) {
    console.error('Error generating static params for categories:', error)
    return []
  }
}