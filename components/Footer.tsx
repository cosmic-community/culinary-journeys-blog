export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Culinary Journeys</h3>
            <p className="text-gray-400 leading-relaxed">
              Discover authentic food experiences and culinary adventures from passionate writers 
              exploring the world's most delicious destinations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/categories/street-food" className="hover:text-white transition-colors">
                  Street Food
                </a>
              </li>
              <li>
                <a href="/categories/fine-dining" className="hover:text-white transition-colors">
                  Fine Dining
                </a>
              </li>
              <li>
                <a href="/categories/food-culture" className="hover:text-white transition-colors">
                  Food Culture
                </a>
              </li>
              <li>
                <a href="/categories/local-markets" className="hover:text-white transition-colors">
                  Local Markets
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-lg font-semibold mb-4">About</h4>
            <p className="text-gray-400 leading-relaxed">
              Built with Next.js and powered by Cosmic, bringing you the best in food travel storytelling.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Culinary Journeys Blog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}