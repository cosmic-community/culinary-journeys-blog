import { cosmic } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'
import { Category } from '@/types'

async function getCategories(): Promise<Category[]> {
  try {
    const { objects } = await cosmic.objects
      .find({ type: 'categories' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return objects || []
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Explore Categories
          </h1>
          <p className="text-xl text-gray-600">
            Discover culinary adventures organized by themes and experiences
          </p>
        </div>

        {categories.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No categories found.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export const metadata = {
  title: 'Categories - Culinary Journeys',
  description: 'Explore our collection of food and travel categories, from street food adventures to fine dining experiences.',
}