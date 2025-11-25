import React, { useEffect, useRef } from 'react';

const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      gsap.registerPlugin(ScrollTrigger);

      // Text animation
      gsap.fromTo(textRef.current, 
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Image animation
      gsap.fromTo(imageRef.current,
        { opacity: 0, x: 100 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Floating animation for the avatar
      gsap.to(".avatar-float", {
        y: -15,
        duration: 3,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      });
    };

    initAnimations();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div ref={textRef} className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                A Glimpse Into My
              </span>
              <br />
              <span className="text-white">Creative Journey</span>
            </h2>

            <div className="prose prose-lg text-gray-300 space-y-4">
              <p className="text-lg leading-relaxed">
                Hi, I'm <span className="text-cyan-400 font-semibold">Mohammad Saad</span> — Professional Video Editor, Visual Storyteller, and Content Creator with 3+ years of experience in transforming raw footage into compelling, high-retention videos that captivate audiences and drive results.
              </p>

              <p className="text-lg leading-relaxed">
                Currently working as a dedicated editor with <span className="text-purple-400 font-semibold">HK Agency</span>, I specialize in creating cinematic edits, short-form content, and long-form storytelling that keeps viewers engaged from the first frame to the last. My editing style focuses on smooth transitions, dynamic pacing, strategic cuts, and visual storytelling that enhances the narrative flow.
              </p>

              <p className="text-lg leading-relaxed">
                Over the years, I've had the privilege of working with content creators, businesses, and agencies to produce videos that have collectively garnered over <span className="text-pink-400 font-semibold">15 million organic views</span> across platforms like YouTube, Instagram Reels, TikTok, and brand campaigns.
              </p>

              <p className="text-lg leading-relaxed">
                My expertise spans across multiple editing software including <span className="text-cyan-400">Adobe Premiere Pro</span>, <span className="text-purple-400">After Effects</span>, and <span className="text-pink-400">DaVinci Resolve</span>, allowing me to deliver professional-grade content that meets the highest industry standards.
              </p>

              <p className="text-lg leading-relaxed">
                Whether it's a cinematic brand commercial, a viral social media video, or a long-form documentary-style piece, I bring creativity, technical precision, and storytelling expertise to every project I touch.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
                <div className="text-2xl font-bold text-cyan-400">3+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
                <div className="text-2xl font-bold text-purple-400">15M+</div>
                <div className="text-sm text-gray-400">Total Views</div>
              </div>
            </div>
          </div>

          {/* 3D Avatar/Visual */}
          <div ref={imageRef} className="relative">
            <div className="avatar-float relative">
              {/* Main avatar container */}
              <div className="relative w-80 h-80 mx-auto">
                {/* Glowing background */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-pink-400/20 rounded-full blur-3xl"></div>
                
                {/* Avatar placeholder */}
                <div className="relative w-full h-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full border border-white/20 backdrop-blur-md flex items-center justify-center">
                  <div className="text-6xl">
                      <img src="/saad.jpg" alt=""  />
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-lg opacity-80 flex items-center justify-center text-2xl animate-pulse">
                  🎥
                </div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-80 flex items-center justify-center text-lg animate-bounce">
                  ✂️
                </div>
                <div className="absolute top-1/2 -right-8 w-10 h-10 bg-gradient-to-r from-pink-400 to-cyan-400 rounded-full opacity-60 flex items-center justify-center text-sm animate-ping">
                  🎨
                </div>
              </div>

              {/* Software icons */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-8 left-8 w-8 h-8 bg-blue-500 rounded opacity-70 flex items-center justify-center text-xs font-bold text-white">
                  PR
                </div>
                <div className="absolute top-8 right-8 w-8 h-8 bg-purple-600 rounded opacity-70 flex items-center justify-center text-xs font-bold text-white">
                  AE
                </div>
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-pink-500 rounded opacity-70 flex items-center justify-center text-xs font-bold text-white">
                  DR
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-500/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-full blur-3xl"></div>
    </section>
  );
};

export default AboutSection;
