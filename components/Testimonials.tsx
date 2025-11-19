import React from 'react';
import Image from 'next/image';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah & Michael Chen",
      role: "First-Time Homebuyers",
      image: "https://i.pravatar.cc/150?img=45",
      text: "We had almost given up on finding our dream home in this competitive market. Then we met the Luxe Estate team, and everything changed. They didn't just show us houses—they listened to our story, understood our growing family's needs, and found us a hidden gem we never would have discovered on our own. The day we got the keys, we both cried tears of joy. Our daughter took her first steps in the living room of this beautiful home.",
      rating: 5,
      property: "Victorian Home in Pacific Heights",
      highlight: "Made our impossible dream possible"
    },
    {
      id: 2,
      name: "James Rodriguez",
      role: "Luxury Property Investor",
      image: "https://i.pravatar.cc/150?img=12",
      text: "I've worked with countless real estate agencies across three continents, but Luxe Estate Properties stands in a league of their own. Their market insight is impeccable, their negotiation skills saved me over $200K, and their attention to detail is extraordinary. What impressed me most? They called me a year after closing just to check in. That's not business—that's genuine care. I've since purchased two more properties through them.",
      rating: 5,
      property: "Penthouse Portfolio, Downtown",
      highlight: "Unmatched expertise & genuine care"
    },
    {
      id: 3,
      name: "Emily Thompson",
      role: "Downsizing Retiree",
      image: "https://i.pravatar.cc/150?img=26",
      text: "Selling the home where I raised my three children for 35 years was the hardest decision of my life. The Luxe Estate team treated every room, every memory with such respect and tenderness. They helped me transition to a beautiful condo by the bay, handling every detail while I navigated my emotions. On moving day, they brought champagne and tissues—they knew I'd need both. They didn't just sell my house; they helped me embrace my next chapter.",
      rating: 5,
      property: "Waterfront Condo, Marina District",
      highlight: "Compassion meets professionalism"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Stories That Move Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every property has a story. Every client becomes family. 
            Here's what finding home really means.
          </p>
          <div className="flex items-center justify-center gap-1 mt-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className="w-8 h-8 text-yellow-400 fill-current"
                viewBox="0 0 20 20"
              >
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-2">5.0 stars from 200+ happy clients</p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col relative overflow-hidden"
            >
              {/* Decorative Quote Mark */}
              <div className="absolute top-0 right-0 text-blue-100 text-9xl font-serif leading-none -mt-4 -mr-4 opacity-50">
                "
              </div>

              {/* Rating Stars */}
              <div className="flex gap-1 mb-4 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Highlight Badge */}
              <div className="inline-block mb-4">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {testimonial.highlight}
                </span>
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-gray-700 leading-relaxed mb-6 flex-grow relative z-10 italic">
                "{testimonial.text}"
              </blockquote>

              {/* Property Info */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3 mb-6">
                <p className="text-sm font-semibold text-blue-900 flex items-center gap-2">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  {testimonial.property}
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                <div className="relative">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-blue-100"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>

              {/* Decorative Corner Element */}
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-blue-600 to-transparent opacity-5 rounded-tl-full"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 max-w-4xl mx-auto border-t-4 border-blue-600">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Write Your Own Success Story?
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Join hundreds of satisfied clients who found their perfect property with Luxe Estate Properties
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Schedule a Consultation
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-900 font-semibold px-8 py-4 rounded-lg border-2 border-gray-300 hover:border-blue-600 transition-all duration-300">
                View Properties
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-6 flex items-center justify-center gap-2">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              No obligation • Free market analysis • Trusted by 200+ clients
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;