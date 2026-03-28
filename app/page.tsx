import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Padding to account for fixed navbar */}
      <div className="pt-20">
        {/* Hero Section */}
        <section className="px-4 py-20 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Interactive Navigation Menu
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Scroll down to see the navigation menu change colors and styles. Hover over menu items to see interactive effects.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/about"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Learn More
              </Link>
              <Link
                href="/contact"
                className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 py-20 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Features</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Scroll Effects',
                  description: 'Navigation menu changes style when you scroll down the page',
                },
                {
                  title: 'Hover Effects',
                  description: 'Menu items respond with color changes and underline animations on hover',
                },
                {
                  title: 'Fixed Position',
                  description: 'Navigation stays visible at the top of the page on all pages',
                },
              ].map((feature, index) => (
                <div key={index} className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-600 transition">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-700">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Long content to enable scrolling */}
        <section className="px-4 py-20">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">How It Works</h2>
            <div className="space-y-6 text-gray-700">
              {[
                'The navigation menu uses React hooks to detect scroll events on the window. When the user scrolls past 50 pixels, the navbar enters a "scrolled" state and applies different styling.',
                'The menu items track hover state using React state management. When you hover over a menu item, JavaScript updates the state and applies hover styles including color changes and underline animations.',
                'The menu uses a fixed positioning strategy (position: fixed) to keep it visible at the top of the viewport at all times, ensuring consistent navigation across all pages.',
                'CSS transitions provide smooth animations for all color and style changes, creating a polished and professional user experience.',
                'The responsive design ensures the navigation menu works perfectly on mobile devices with adjusted spacing and font sizes.',
                'Multiple pages demonstrate that the fixed navigation is truly visible on all pages of the application. Each page has its own content while sharing the same navigation menu.',
              ].map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
