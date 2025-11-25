import React, { useEffect, useRef } from 'react';

const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: "Full Video Editing",
      description: "Clean cuts, story-building, sync, transitions, flow enhancement",
      icon: "🎬",
      gradient: "from-cyan-400 to-blue-500",
      price: "Starting at ₹10000"
    },
    {
      title: "Short-Form Content Editing",
      description: "Reels, Shorts, TikTok, high-retention edits, captions, emojis, SFX",
      icon: "📱",
      gradient: "from-purple-400 to-pink-500",
      price: "Starting at ₹2500"
    },
    {
      title: "Long-Form Editing",
      description: "YouTube, podcasts, interviews, gaming, vlogs",
      icon: "🎥",
      gradient: "from-blue-400 to-cyan-500",
      price: "Starting at ₹15000"
    },
    {
      title: "Cinematic Video Editing",
      description: "Film-style transitions, slow-motion, VFX touches, dramatic pacing",
      icon: "🎭",
      gradient: "from-pink-400 to-purple-500",
      price: "Starting at ₹2999"
    },
    {
      title: "Color Correction & Grading",
      description: "LUTs, skin tones, film look, warm/teal tones",
      icon: "🎨",
      gradient: "from-orange-400 to-red-500",
      price: "Starting at ₹15000"
    },
    
    
    {
      title: "Social Media Optimization",
      description: "Aspect ratios, exports, thumbnails, metadata",
      icon: "📊",
      gradient: "from-cyan-400 to-teal-500",
      price: "Starting at ₹9000"
    },
    {
      title: "YouTube Channel Editing Package",
      description: "Editing, thumbnails, SEO, upload-ready content",
      icon: "📺",
      gradient: "from-red-400 to-pink-500",
      price: "Starting at ₹40000"
    },
    {
      title: "Brand / Ad / Promotional Editing",
      description: "Product ads, service promos, corporate videos",
      icon: "🏢",
      gradient: "from-blue-400 to-purple-500",
      price: "Starting at ₹25000"
    },
    {
      title: "Event Video Editing",
      description: "Weddings, travel, corporate events, concerts",
      icon: "🎉",
      gradient: "from-yellow-400 to-orange-500",
      price: "Starting at ₹70000"
    },

    {
      title: "RAW Footage Cleanup",
      description: "Stabilization, grain reduction, lens correction",
      icon: "🔧",
      gradient: "from-gray-400 to-slate-500",
      price: "Starting at ₹6500"
    },
    {
      title: "Dedicated Monthly Editor",
      description: "Unlimited edits, priority delivery, fixed monthly rate",
      icon: "⭐",
      gradient: "from-gold-400 to-yellow-500",
      price: "Starting at ₹25000/month"
    }
  ];

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      gsap.registerPlugin(ScrollTrigger);

      // Stagger animation for service cards
      gsap.fromTo(".service-card",
        { opacity: 0, y: 100, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Hover animations
      const cards = document.querySelectorAll('.service-card');
      cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { 
            scale: 1.05, 
            rotationY: 5,
            duration: 0.3, 
            ease: "power2.out" 
          });
        });
        
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { 
            scale: 1, 
            rotationY: 0,
            duration: 0.3, 
            ease: "power2.out" 
          });
        });
      });
    };

    initAnimations();
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = (service: string) => {
    const message = `Hi Mohammad! I'm interested in your ${service} service. Can you provide more details?`;
    window.open(`https://wa.me/919104216269?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="services" ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Services I Provide
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From cinematic storytelling to viral short-form content, I offer comprehensive video editing services tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 cursor-pointer relative overflow-hidden"
            >
              {/* Icon */}
              <div className={`w-12 h-12 bg-gradient-to-r ${service.gradient} rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Price */}
              <div className="text-sm font-semibold text-cyan-400 mb-4">
                {service.price}
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => openWhatsApp(service.title)}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded-lg text-xs font-medium transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-1"
                >
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                  </svg>
                  WhatsApp
                </button>
                <button
                  onClick={scrollToContact}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 px-3 rounded-lg text-xs font-medium transition-all duration-300 border border-white/20 hover:border-white/40"
                >
                  Quote
                </button>
              </div>

              {/* Hover glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300 pointer-events-none`}></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button 
            onClick={scrollToContact}
            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
          >
            Get Custom Quote
          </button>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-500/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-500/5 to-transparent rounded-full blur-3xl"></div>
    </section>
  );
};

export default ServicesSection;
