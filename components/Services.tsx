"use client";

import React from 'react';
import { Sparkles, Star, Zap, Award, Crown, Heart } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Crown,
      title: "Property Showcase Carousel",
      description: "Immerse yourself in stunning full-width hero presentations featuring our most exclusive properties. Each listing comes alive with cinematic visuals and seamless navigation.",
      features: ["Full-width hero displays", "Cinematic transitions", "Premium property highlights", "Responsive design"],
      color: "from-amber-500 to-yellow-600",
      bgAccent: "bg-amber-50",
      iconBg: "bg-gradient-to-br from-amber-400 to-yellow-500",
      borderColor: "border-amber-200",
      hoverShadow: "hover:shadow-amber-200/50"
    },
    {
      icon: Sparkles,
      title: "Advanced Search Filters",
      description: "Discover your dream property with precision. Our intelligent filtering system lets you refine by location, price range, bedrooms, and property type effortlessly.",
      features: ["Smart location mapping", "Dynamic price sliders", "Bedroom configurations", "Property type sorting"],
      color: "from-purple-500 to-indigo-600",
      bgAccent: "bg-purple-50",
      iconBg: "bg-gradient-to-br from-purple-400 to-indigo-500",
      borderColor: "border-purple-200",
      hoverShadow: "hover:shadow-purple-200/50"
    },
    {
      icon: Zap,
      title: "Virtual Tour Integration",
      description: "Step inside properties from anywhere in the world. Experience interactive 360° galleries, immersive walkthroughs, and detailed room explorations at your fingertips.",
      features: ["360° virtual tours", "Interactive galleries", "Room-by-room exploration", "HD quality viewing"],
      color: "from-emerald-500 to-teal-600",
      bgAccent: "bg-emerald-50",
      iconBg: "bg-gradient-to-br from-emerald-400 to-teal-500",
      borderColor: "border-emerald-200",
      hoverShadow: "hover:shadow-emerald-200/50"
    },
    {
      icon: Heart,
      title: "Agent Profiles & Expertise",
      description: "Connect with our curated team of luxury real estate specialists. Access detailed profiles, expertise areas, and direct contact channels for personalized service.",
      features: ["Expert credentials", "Specialty areas", "Direct messaging", "Client testimonials"],
      color: "from-rose-500 to-pink-600",
      bgAccent: "bg-rose-50",
      iconBg: "bg-gradient-to-br from-rose-400 to-pink-500",
      borderColor: "border-rose-200",
      hoverShadow: "hover:shadow-rose-200/50"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-100/30 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-purple-100/30 to-transparent rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-amber-100 to-purple-100 rounded-full">
            <Star className="w-5 h-5 text-amber-600" />
            <span className="text-sm font-semibold text-slate-700 tracking-wide uppercase">Premium Services</span>
            <Star className="w-5 h-5 text-purple-600" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Elevate Your
            <span className="bg-gradient-to-r from-amber-600 via-purple-600 to-rose-600 bg-clip-text text-transparent"> Luxury Experience</span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover unparalleled services designed exclusively for discerning clients seeking exceptional properties and extraordinary service.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className={`group bg-white rounded-2xl shadow-xl ${service.hoverShadow} hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 ${service.borderColor} hover:scale-[1.02] transform`}
              >
                {/* Card Header with Icon */}
                <div className={`${service.bgAccent} p-8 relative`}>
                  <div className="flex items-start gap-4">
                    <div className={`${service.iconBg} p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-slate-900 group-hover:to-slate-600 transition-all duration-300">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Decorative Corner */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-bl-full`}></div>
                </div>

                {/* Card Body */}
                <div className="p-8">
                  <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 group/item">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} group-hover/item:scale-150 transition-transform duration-300`}></div>
                        <span className="text-slate-700 font-medium group-hover/item:text-slate-900 transition-colors duration-300">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button className={`mt-8 w-full bg-gradient-to-r ${service.color} text-white font-semibold py-4 px-6 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn`}>
                    <span>Explore Feature</span>
                    <Award className="w-5 h-5 group-hover/btn:rotate-12 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-4 left-4">
              <Sparkles className="w-12 h-12 text-amber-400 animate-pulse" />
            </div>
            <div className="absolute bottom-4 right-4">
              <Crown className="w-16 h-16 text-purple-400 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Star className="w-20 h-20 text-rose-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>

          <div className="relative z-10 text-center">
            <h3 className="text-4xl font-bold text-white mb-4">
              Ready to Find Your Dream Estate?
            </h3>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Let our expert team guide you through an extraordinary journey to your perfect luxury property.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group">
                <span>Schedule Consultation</span>
                <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              </button>
              <button className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold py-4 px-8 rounded-xl border-2 border-white/30 hover:border-white/50 transition-all duration-300 flex items-center gap-2">
                <span>View All Properties</span>
                <Star className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "500+", label: "Luxury Properties", icon: Crown, color: "from-amber-500 to-yellow-600" },
            { number: "98%", label: "Client Satisfaction", icon: Heart, color: "from-rose-500 to-pink-600" },
            { number: "50+", label: "Expert Agents", icon: Award, color: "from-purple-500 to-indigo-600" },
            { number: "24/7", label: "Concierge Service", icon: Sparkles, color: "from-emerald-500 to-teal-600" }
          ].map((stat, index) => {
            const StatIcon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 text-center group hover:scale-105 transform">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} mb-3 group-hover:rotate-12 transition-transform duration-300`}>
                  <StatIcon className="w-6 h-6 text-white" />
                </div>
                <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                  {stat.number}
                </div>
                <div className="text-sm text-slate-600 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;