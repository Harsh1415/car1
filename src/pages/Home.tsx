import { Link } from 'react-router-dom';

// Sample car data
const featuredCars = [
  {
    id: 1,
    name: 'BMW 5 Series',
    price: '$45,900',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    year: '2022',
    mileage: '18,500 mi',
    fuel: 'Petrol',
    transmission: 'Automatic',
  },
  {
    id: 2,
    name: 'Mercedes-Benz C-Class',
    price: '$42,500',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
    year: '2021',
    mileage: '22,000 mi',
    fuel: 'Diesel',
    transmission: 'Automatic',
  },
  {
    id: 3,
    name: 'Audi A6',
    price: '$48,200',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    year: '2023',
    mileage: '8,200 mi',
    fuel: 'Hybrid',
    transmission: 'Automatic',
  },
];

const testimonials = [
  {
    name: 'Michael Thompson',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    text: 'AutoElite made buying my dream car an absolute breeze. Their consultants understood exactly what I needed and found the perfect match within my budget.',
  },
  {
    name: 'Sarah Johnson',
    role: 'Marketing Director',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    text: 'The loan process was incredibly smooth. I got approved within 24 hours and drove away in my new car the same week. Highly recommended!',
  },
  {
    name: 'David Chen',
    role: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    text: 'Transparent pricing, no hidden fees, and exceptional customer service. AutoElite is the gold standard for car consultancy.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0a1628] via-[#0f2744] to-[#0a1628] text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-center lg:text-left relative z-10">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Find Your Perfect Car with{' '}
                <span className="text-[#d4af37]">Expert Guidance</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300">
                Consultancy, Pre-Owned Cars, and Easy Car Loans
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/cars"
                  className="px-8 py-4 bg-[#d4af37] text-[#0a1628] font-semibold rounded-lg hover:bg-[#c9a432] transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Browse Cars
                </Link>
                <Link
                  to="/car-loan"
                  className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[#0a1628] transition-all duration-300"
                >
                  Apply for Loan
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-[#d4af37] rounded-full blur-3xl opacity-20 scale-75"></div>
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80"
                alt="Luxury Car"
                className="relative z-10 rounded-2xl shadow-2xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-4">
              Featured <span className="text-[#d4af37]">Pre-Owned Cars</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore our handpicked selection of premium pre-owned vehicles, all inspected and certified for quality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-56 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-[#d4af37] text-[#0a1628] px-3 py-1 rounded-full text-sm font-semibold">
                    {car.year}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0a1628] mb-2">{car.name}</h3>
                  <p className="text-2xl font-bold text-[#d4af37] mb-4">{car.price}</p>
                  <div className="grid grid-cols-3 gap-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {car.mileage}
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {car.fuel}
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {car.transmission}
                    </div>
                  </div>
                  <Link
                    to={`/cars/${car.id}`}
                    className="block w-full text-center py-3 bg-[#0a1628] text-white font-semibold rounded-lg hover:bg-[#152238] transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#0a1628] text-[#0a1628] font-semibold rounded-lg hover:bg-[#0a1628] hover:text-white transition-all duration-300"
            >
              View All Cars
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-4">
              Why Choose <span className="text-[#d4af37]">AutoElite</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We're committed to making your car buying experience exceptional from start to finish.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-[#d4af37]">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#0a1628] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a1628] mb-4">Trusted Experts</h3>
              <p className="text-gray-600">
                Our team of certified consultants brings decades of automotive expertise to guide your every decision.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-[#d4af37]">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#0a1628] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a1628] mb-4">Best Deals</h3>
              <p className="text-gray-600">
                Competitive pricing with transparent costs. No hidden fees, just honest deals that save you money.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-[#d4af37]">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#0a1628] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0a1628] mb-4">Hassle-Free Process</h3>
              <p className="text-gray-600">
                From browsing to financing to ownership, we streamline every step for a smooth, stress-free experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-[#0a1628] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It <span className="text-[#d4af37]">Works</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Getting your dream car is easier than ever with our simple 3-step process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connection Line (hidden on mobile) */}
            <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-[#d4af37] opacity-30"></div>

            <div className="text-center relative">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-[#d4af37] to-[#c9a432] rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-14 h-14 text-[#0a1628]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-2 w-8 h-8 bg-white text-[#0a1628] rounded-full flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Browse</h3>
              <p className="text-gray-400">
                Explore our curated collection of pre-owned vehicles and find the one that matches your style and budget.
              </p>
            </div>

            <div className="text-center relative">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-[#d4af37] to-[#c9a432] rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-14 h-14 text-[#0a1628]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-2 w-8 h-8 bg-white text-[#0a1628] rounded-full flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Consult</h3>
              <p className="text-gray-400">
                Speak with our expert consultants who will answer your questions and help you make the right choice.
              </p>
            </div>

            <div className="text-center relative">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-[#d4af37] to-[#c9a432] rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-14 h-14 text-[#0a1628]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-2 w-8 h-8 bg-white text-[#0a1628] rounded-full flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Buy</h3>
              <p className="text-gray-400">
                Complete your purchase with our hassle-free financing options and drive away in your new car.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-4">
              What Our <span className="text-[#d4af37]">Clients Say</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers have to say.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#d4af37]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-[#0a1628]">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0a1628] to-[#152238] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Find Your <span className="text-[#d4af37]">Dream Car</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Our expert consultants are here to help you every step of the way. Get in touch today and let's make it happen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-4 bg-[#d4af37] text-[#0a1628] font-semibold rounded-lg hover:bg-[#c9a432] transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get in Touch
            </Link>
            <Link
              to="/consultancy"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[#0a1628] transition-all duration-300"
            >
              Learn About Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
