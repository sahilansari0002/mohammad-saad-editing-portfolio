import React, { useEffect, useRef } from 'react';

const OverviewSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const titles = [
    "Professional Video Editor",
    "Content Creator at HK Agency",
    "Cinematic Editor",
    "Short-Form Editing Specialist",
    "Color Grading Expert",
    "High-Retention Editing Specialist"
  ];

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      gsap.registerPlugin(ScrollTrigger);

      // Rotating titles animation
      let currentIndex = 0;
      const titleElements = titleRef.current?.children;

      if (titleElements) {
        // Hide all titles initially except the first
        gsap.set(Array.from(titleElements).slice(1), { opacity: 0, y: 50 });

        const rotateTitles = () => {
          const current = titleElements[currentIndex];
          const next = titleElements[(currentIndex + 1) % titles.length];

          gsap.timeline()
            .to(current, { opacity: 0, y: -50, duration: 0.5, ease: "power2.in" })
            .fromTo(next, 
              { opacity: 0, y: 50 },
              { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
              "-=0.2"
            );

          currentIndex = (currentIndex + 1) % titles.length;
        };

        // Start rotation
        const interval = setInterval(rotateTitles, 3000);

        // Cleanup
        return () => clearInterval(interval);
      }

      // Section entrance animation
      gsap.fromTo(sectionRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    };

    initAnimations();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="relative h-32 flex items-center justify-center">
            <div ref={titleRef} className="relative">
              {titles.map((title, index) => (
                <h2 
                  key={index}
                  className="absolute inset-0 text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent whitespace-nowrap"
                  style={{ 
                    opacity: index === 0 ? 1 : 0,
                    transform: index === 0 ? 'translateY(0)' : 'translateY(50px)'
                  }}
                >
                  {title}
                </h2>
              ))}
            </div>
          </div>

          {/* Decorative elements */}
          <div className="mt-8 flex justify-center space-x-4">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-100"></div>
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse delay-200"></div>
          </div>
        </div>
      </div>

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default OverviewSection;
