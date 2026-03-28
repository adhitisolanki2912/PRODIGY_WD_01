export default function Services() {
  const services = [
    {
      title: 'Navigation Menu Design',
      description: 'Custom-built interactive navigation menus with scroll and hover effects',
    },
    {
      title: 'Frontend Development',
      description: 'Modern responsive web applications using React and Next.js',
    },
    {
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces with smooth animations',
    },
    {
      title: 'Web Performance',
      description: 'Optimized websites for speed, accessibility, and user experience',
    },
    {
      title: 'Mobile Responsive',
      description: 'Fully responsive designs that work on all devices and screen sizes',
    },
    {
      title: 'Interactive Effects',
      description: 'Engaging animations and transitions that enhance user interaction',
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="pt-20">
        <section className="px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Services</h1>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h2>
                  <p className="text-gray-700">{service.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-12 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="mb-6">Contact us today to discuss your project needs and how we can help.</p>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Contact Us
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
