import Link from 'next/link'
import { Category } from '@/types'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const categoryName = category.metadata?.name || category.title

  return (
    <Link href={`/categories/${category.slug}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
        {/* Featured Image */}
        {category.metadata?.featured_image && (
          <div className="aspect-video overflow-hidden">
            <img
              src={`${category.metadata.featured_image.imgix_url}?w=400&h=300&fit=crop&auto=format,compress`}
              alt={categoryName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
            {categoryName}
          </h3>
          
          {category.metadata.description && (
            <p className="text-gray-600 leading-relaxed">
              {category.metadata.description}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}