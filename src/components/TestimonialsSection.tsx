import React, { useEffect, useRef } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const testimonials = useQuery(api.portfolio.getTestimonials);

  // Fallback testimonials for demo
  const fallbackTestimonials = [
    {
      clientName: "Sahil Ansari",
      rating: 5,
      testimonial: "Mohammad transformed our raw footage into a cinematic masterpiece. The attention to detail and storytelling ability is exceptional. Our video got 2M+ views!",
      projectType: "Brand Commercial"
    },
    {
      clientName: "Sohel Shaikh",
      rating: 5,
      testimonial: "Working with Mohammad was a game-changer for our YouTube channel. His editing style increased our retention rate by 40% and subscriber growth by 300%.",
      projectType: "YouTube Content"
    },
    {
      clientName: "Harsh",
      rating: 5,
      testimonial: "The short-form content Mohammad created for our social media went viral across all platforms. His understanding of what makes content engaging is unmatched.",
      projectType: "Social Media"
    },
    {
      clientName: "Tanishka",
      rating: 5,
      testimonial: "Professional, creative, and delivers on time every single time. Mohammad's color grading and motion graphics elevated our corporate videos to the next level.",
      projectType: "Corporate Video"
    },
    {
      clientName: "Sk Kashif",
      rating: 5,
      testimonial: "The wedding video Mohammad edited brought tears to our eyes. He captured every emotion perfectly and created a story we'll treasure forever.",
      projectType: "Wedding Video"
    },
    {
      clientName: "SK Zikar",
      rating: 5,
      testimonial: "Mohammad's editing turned our product launch video into a compelling story that drove significant sales. The ROI was incredible!",
      projectType: "Product Launch"
    }
  ];

  const displayTestimonials = testimonials && testimonials.length > 0 ? testimonials : fallbackTestimonials;

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      gsap.registerPlugin(ScrollTrigger);

      // Testimonial cards animation
      gsap.fromTo(".testimonial-card",
        { opacity: 0, y: 100, rotationY: 45 },
        {
          opacity: 1,
          y: 0,
          rotationY: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Hover animations
      const cards = document.querySelectorAll('.testimonial-card');
      cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { 
            scale: 1.05, 
            rotationY: -5,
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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-xl ${i < rating ? 'text-yellow-400' : 'text-gray-600'}`}
      >
        ⭐
      </span>
    ));
  };

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              What Clients Say
            </span>
            <br />
            <span className="text-white">About My Work</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take my word for it. Here's what clients have to say about their experience working with me.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card group bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 relative overflow-hidden"
            >
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Stars */}
              <div className="flex mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Testimonial text */}
              <blockquote className="text-gray-300 text-lg leading-relaxed mb-6 relative z-10">
                "{testimonial.testimonial}"
              </blockquote>

              {/* Client info */}
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <div className="font-semibold text-white text-lg">
                    {testimonial.clientName}
                  </div>
                  {testimonial.projectType && (
                    <div className="text-sm text-cyan-400">
                      {testimonial.projectType}
                    </div>
                  )}
                </div>
                
                {/* Quote icon */}
                <div className="text-4xl text-purple-400/30 group-hover:text-purple-400/50 transition-colors duration-300">
                  "
                </div>
              </div>

              {/* Neon border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-10"></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-300 text-lg mb-6">
            Ready to join these satisfied clients?
          </p>
          <button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25">
            Start Your Project Today
          </button>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-500/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-full blur-3xl"></div>
    </section>
  );
};

export default TestimonialsSection;
