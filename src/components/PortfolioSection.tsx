import React, { useEffect, useRef, useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

const PortfolioSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const projects = useQuery(api.portfolio.getProjects, { category: activeFilter });

  const filters = [
    'All',
    'Cinematic Edits',
    'Commercial Ads',
    'Social Media Videos',
    'Motion Graphics',
    'Long-Form Edits'
  ];

  // Fallback projects for demo
  const fallbackProjects = [
    {
      title: "Cinematic Brand Commercial",
      description: "A stunning brand commercial with cinematic transitions and color grading",
      category: "Cinematic Edits",
      tags: ["Premiere Pro", "After Effects", "Color Grading"],
      thumbnailUrl: "",
      videoUrl: "https://www.instagram.com/reel/DReYppJDEW9/?igsh=ZnM2Nm40ejRyMmRs",
      views: 2500000,
      featured: true
    },
    {
      title: "Viral TikTok Series",
      description: "High-retention short-form content that went viral across platforms",
      category: "Social Media Videos",
      tags: ["Premiere Pro", "Motion Graphics", "Sound Design"],
      thumbnailUrl: "",
      videoUrl: "https://www.instagram.com/reel/DRbZwS3k2A-/?igsh=Zm1maXh5aDcxZ3d6",
      views: 5200000,
      featured: true
    },
    {
      title: "Corporate Product Launch",
      description: "Professional product launch video with motion graphics and animations",
      category: "Commercial Ads",
      tags: ["After Effects", "DaVinci Resolve", "Motion Graphics"],
      thumbnailUrl: "",
      videoUrl: "https://www.instagram.com/reel/DRZoA7SjKRU/?igsh=MXN0c2EwaHc3ampqag==",
      views: 1800000,
      featured: true
    },
    {
      title: "YouTube Documentary",
      description: "Long-form documentary-style content with storytelling focus",
      category: "Long-Form Edits",
      tags: ["Premiere Pro", "Color Grading", "Sound Design"],
      thumbnailUrl: "https://www.instagram.com/reel/DRV_LOsDAre/?igsh=MWw0b3pjMnBvYWhzbQ==",
      videoUrl: "https://www.instagram.com/reel/DRV_LOsDAre/?igsh=MWw0b3pjMnBvYWhzbQ==",
      views: 3100000,
      featured: true
    },
    {
      title: "Animated Logo Intro",
      description: "Dynamic logo animation with particle effects and transitions",
      category: "Motion Graphics",
      tags: ["After Effects", "Cinema 4D", "Motion Graphics"],
      thumbnailUrl: "",
      videoUrl: "https://www.instagram.com/reel/DRV_LOsDAre/?igsh=MWw0b3pjMnBvYWhzbQ==",
      views: 950000,
      featured: false
    },
    {
      title: "Wedding Highlight Reel",
      description: "Emotional wedding video with cinematic storytelling",
      category: "Cinematic Edits",
      tags: ["Premiere Pro", "DaVinci Resolve", "Color Grading"],
      thumbnailUrl: "",
      videoUrl: "https://www.instagram.com/reel/DRV_LOsDAre/?igsh=MWw0b3pjMnBvYWhzbQ==",
      views: 750000,
      featured: false
    }
  ];

  const displayProjects = projects && projects.length > 0 ? projects : fallbackProjects;

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      gsap.registerPlugin(ScrollTrigger);

      // Project cards animation
      gsap.fromTo(".project-card",
        { opacity: 0, y: 100, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Hover animations
      const cards = document.querySelectorAll('.project-card');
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
  }, [displayProjects]);

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(0)}K`;
    }
    return views.toString();
  };

  return (
    <section id="portfolio" ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              My Cinematic
            </span>
            <br />
            <span className="text-white">Creations</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Here are some of the videos, edits, and content pieces I've crafted—each one focused on retention, storytelling, and cinematic feel.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProjects.map((project, index) => (
            <div
              key={index}
              className="project-card group bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300 relative"
            >
              {/* Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center overflow-hidden">
                {project.thumbnailUrl ? (
                  <img 
                    src={project.thumbnailUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <div className="text-6xl opacity-50">🎬</div>
                )}
                
                {/* Play button overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* Views badge */}
                {project.views && (
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1 text-sm text-white">
                    👁️ {formatViews(project.views)}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300 border border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105">
                    Watch Video
                  </button>
                  <button className="bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 border border-white/20 hover:border-white/40">
                    View Details
                  </button>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
            </div>
          ))}
        </div>

        {/* Load more button */}
        <div className="text-center mt-12">
          <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 border border-white/20 hover:border-white/40">
            Load More Projects
          </button>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-500/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-500/5 to-transparent rounded-full blur-3xl"></div>
    </section>
  );
};

export default PortfolioSection;
