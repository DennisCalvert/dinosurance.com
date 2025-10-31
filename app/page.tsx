export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-green-700">🦖 Dinosurance</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-green-600 transition-colors">Home</a>
              <a href="#coverage" className="text-gray-700 hover:text-green-600 transition-colors">Coverage</a>
              <a href="#why-us" className="text-gray-700 hover:text-green-600 transition-colors">Why Us</a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors">Contact</a>
            </div>
            <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors">
              Get Quote
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center">
          <h2 className="text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6">
            Prehistoric Protection for Modern Living
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Don&apos;t let dinosaurs wreak havoc on your life. Get comprehensive insurance coverage 
            for your home, car, and body against all dinosaur-related damages.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg">
              Get Started Today
            </button>
            <button className="bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-50 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Coverage Types */}
      <section id="coverage" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Dinosaur Coverage
            </h3>
            <p className="text-xl text-gray-600">
              Protecting what matters most in the Mesozoic age
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Home Insurance */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🏠</div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Home Protection</h4>
              <p className="text-gray-700 mb-6">
                Protect your property from T-Rex attacks, Brachiosaurus trampling, 
                and Pterodactyl roof damage. Full structural coverage included.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Structural damage coverage</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Garden restoration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Fence replacement</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>24/7 emergency response</span>
                </li>
              </ul>
              <button className="w-full bg-green-600 text-white py-3 rounded-full font-semibold hover:bg-green-700 transition-colors">
                Learn More
              </button>
            </div>

            {/* Car Insurance */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🚗</div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Vehicle Protection</h4>
              <p className="text-gray-700 mb-6">
                Keep your car safe from Velociraptor scratches, Stegosaurus collisions, 
                and Triceratops charges. Comprehensive auto coverage.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Full collision coverage</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Scratch and dent repair</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Rental car assistance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Towing services</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
                Learn More
              </button>
            </div>

            {/* Bodily Insurance */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">❤️</div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Bodily Protection</h4>
              <p className="text-gray-700 mb-6">
                Coverage for injuries from Raptor bites, Ankylosaur tail swipes, 
                and Dilophosaurus venom. Your health is our priority.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Medical expenses coverage</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Rehabilitation support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Lost income protection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-600 mr-2">✓</span>
                  <span>Specialist consultations</span>
                </li>
              </ul>
              <button className="w-full bg-purple-600 text-white py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-20 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Dinosurance?
            </h3>
            <p className="text-xl text-gray-600">
              We&apos;re the leading experts in dinosaur-related insurance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ⚡
              </div>
              <h4 className="text-xl font-bold mb-2">Fast Claims</h4>
              <p className="text-gray-600">
                Process claims in under 24 hours for urgent dinosaur incidents
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🛡️
              </div>
              <h4 className="text-xl font-bold mb-2">Full Coverage</h4>
              <p className="text-gray-600">
                All dinosaur species covered, from herbivores to apex predators
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                💰
              </div>
              <h4 className="text-xl font-bold mb-2">Affordable Rates</h4>
              <p className="text-gray-600">
                Competitive pricing without compromising on protection quality
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                📞
              </div>
              <h4 className="text-xl font-bold mb-2">24/7 Support</h4>
              <p className="text-gray-600">
                Round-the-clock emergency assistance when dinosaurs strike
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-green-100">Protected Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">$100M+</div>
              <div className="text-green-100">Claims Paid</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.8%</div>
              <div className="text-green-100">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-green-100">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Protect Yourself from Dinosaurs?
          </h3>
          <p className="text-xl text-gray-600 mb-8">
            Get a free quote today and join thousands of protected customers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-4 rounded-full border-2 border-gray-300 focus:border-green-600 focus:outline-none text-lg"
            />
            <button className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-colors">
              Get Free Quote
            </button>
          </div>
          <p className="text-sm text-gray-500">
            No credit card required. Instant coverage estimates.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-2xl font-bold mb-4">🦖 Dinosurance</h4>
              <p className="text-gray-400">
                Protecting you from prehistoric perils since the Mesozoic era.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-4">Products</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Home Insurance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Car Insurance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bodily Insurance</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">Company</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">Support</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Dinosurance. All rights reserved. Stay safe from dinosaurs!</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
