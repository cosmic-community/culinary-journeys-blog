import { getPosts, getCategories } from '@/lib/cosmic'
import { Post, Category } from '@/types'
import PostCard from '@/components/PostCard'
import CategoryCard from '@/components/CategoryCard'
import HeroSection from '@/components/HeroSection'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getPosts(),
    getCategories()
  ])

  const featuredPost = posts[0]
  const recentPosts = posts.slice(1, 4)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {featuredPost && <HeroSection post={featuredPost} />}

      <div className="container mx-auto px-4 py-16">
        {/* Categories Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore Food Cultures
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover culinary adventures from around the world, from street food gems to fine dining experiences
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* Recent Posts Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Latest Stories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Fresh perspectives on food, travel, and the stories that connect them
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}