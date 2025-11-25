import React, { useEffect, useRef } from 'react';

const ResultsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const stats = [
    {
      number: "3+",
      label: "Years Experience",
      icon: "🏆",
      gradient: "from-cyan-400 to-blue-500"
    },
    {
      number: "150+",
      label: "Projects Delivered",
      icon: "🎬",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      number: "15M+",
      label: "Total Client Views",
      icon: "👁️",
      gradient: "from-pink-400 to-red-500"
    },
    {
      number: "95%+",
      label: "Client Satisfaction",
      icon: "⭐",
      gradient: "from-yellow-400 to-orange-500"
    },
    {
      number: "HK Agency",
      label: "Current Editor At",
      icon: "🏢",
      gradient: "from-green-400 to-emerald-500"
    }
  ];

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      gsap.registerPlugin(ScrollTrigger);

      // Counter animation
      const counters = document.querySelectorAll('.counter-number');
      counters.forEach((counter) => {
        const target = counter.textContent;
        if (target && target.match(/\d+/)) {
          const number = parseInt(target.match(/\d+/)?.[0] || '0');
          const suffix = target.replace(/\d+/, '');
          
          gsap.fromTo(counter, 
            { textContent: 0 },
            {
              textContent: number,
              duration: 2,
              ease: "power2.out",
              snap: { textContent: 1 },
              onUpdate: function() {
                const current = Math.ceil(this.targets()[0].textContent);
                counter.textContent = current + suffix;
              },
              scrollTrigger: {
                trigger: statsRef.current,
                start: "top 80%",
                toggleActions: "play none none none"
              }
            }
          );
        }
      });

      // Stats cards animation
      gsap.fromTo(".stat-card",
        { opacity: 0, y: 100, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Floating animation
      gsap.to(".stat-card", {
        y: -10,
        duration: 2,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.3
      });
    };

    initAnimations();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Results That Speak
            </span>
            <br />
            <span className="text-white">for Themselves</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Numbers don't lie. Here's the impact of my video editing work across various platforms and projects.
          </p>
        </div>

        {/* Stats Grid */}
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card group bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 text-center relative overflow-hidden"
            >
              {/* Background glow */}
              <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.gradient} rounded-full flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>

              {/* Number */}
              <div className={`counter-number text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                {stat.number}
              </div>

              {/* Label */}
              <div className="text-gray-300 font-medium">
                {stat.label}
              </div>

              {/* Neon border effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`}></div>
            </div>
          ))}
        </div>

        {/* Additional achievements */}
        <div className="mt-16 text-center">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Trusted by Content Creators Worldwide
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              From viral YouTube videos to brand campaigns that convert, my editing has helped creators and businesses achieve their goals. 
              Currently serving as the dedicated editor for HK Agency, delivering consistent, high-quality content that drives engagement and growth.
            </p>
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-full blur-3xl transform -translate-y-1/2"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-l from-purple-500/10 to-transparent rounded-full blur-3xl transform -translate-y-1/2"></div>
    </section>
  );
};

export default ResultsSection;
