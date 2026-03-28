export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="pt-20">
        <section className="px-4 py-20">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">About This Project</h1>
            
            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Overview</h2>
              <p className="text-gray-700 mb-4">
                This project demonstrates a modern interactive navigation menu built with Next.js, React, CSS, and JavaScript. 
                It showcases best practices for creating responsive, accessible, and engaging user interfaces.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Technologies Used</h2>
              <ul className="space-y-2 text-gray-700">
                <li>✓ <strong>Next.js 16</strong> - React framework for production applications</li>
                <li>✓ <strong>React 19</strong> - JavaScript library for building user interfaces</li>
                <li>✓ <strong>TypeScript</strong> - Type-safe JavaScript</li>
                <li>✓ <strong>CSS3</strong> - Modern styling with transitions and animations</li>
                <li>✓ <strong>Tailwind CSS</strong> - Utility-first CSS framework</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Features Implemented</h2>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold text-lg mb-2">1. Scroll Detection</h3>
                  <p>The navigation bar detects when the user scrolls and applies different styling (background color, shadows) when scrolled.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">2. Hover Effects</h3>
                  <p>Menu items respond to hover events with color changes and animated underlines that smoothly expand.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">3. Fixed Positioning</h3>
                  <p>The navigation menu uses fixed positioning to remain visible at the top of the viewport at all times.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">4. Responsive Design</h3>
                  <p>The menu adapts gracefully to different screen sizes with mobile-optimized styles.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
