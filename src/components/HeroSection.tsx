import React, { useEffect, useRef } from 'react';
import saadImg from "../assets/saad.jpg";


const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      gsap.registerPlugin(ScrollTrigger);

      // Hero entrance animation
      const tl = gsap.timeline({ delay: 0.5 });
      
      // Image animation first
      tl.fromTo(imageRef.current, 
        { scale: 0, opacity: 0, rotation: -10 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: "back.out(1.7)" }
      )
      // Title animation
      .fromTo(titleRef.current, 
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
        "-=0.6"
      )
      // Subtitle animation
      .fromTo(subtitleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      )
      // Buttons animation
      .fromTo(buttonsRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      );

      // Floating animation for profile image
      gsap.to(".profile-float", {
        y: -15,
        duration: 3,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      });

      // Floating animation for decorative elements
      gsap.to(".floating-element", {
        y: -20,
        duration: 2,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.2
      });

      // Parallax effect
      gsap.to(heroRef.current, {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    };

    initAnimations();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/919104216269?text=Hi%20Mohammad!%20I%27m%20interested%20in%20your%20video%20editing%20services.', '_blank');
  };

  return (
    <section id="hero" ref={heroRef} className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-10">
      {/* Enhanced background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="floating-element absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-cyan-400/30 to-blue-500/30 rounded-full blur-2xl animate-pulse"></div>
        <div className="floating-element absolute top-40 right-20 w-40 h-40 bg-gradient-to-r from-purple-400/30 to-pink-500/30 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="floating-element absolute bottom-40 left-20 w-28 h-28 bg-gradient-to-r from-blue-400/30 to-cyan-500/30 rounded-full blur-2xl animate-pulse delay-2000"></div>
        <div className="floating-element absolute bottom-20 right-40 w-36 h-36 bg-gradient-to-r from-pink-400/30 to-purple-500/30 rounded-full blur-2xl animate-pulse delay-500"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm text-gray-300">Available for Projects</span>
            </div>

            {/* Main Title */}
            <h1 
              ref={titleRef}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
               <br></br> Transform Raw Footage
              </span>
              <br />
              <span className="text-white">
                into Viral Content
              </span>
            </h1>

            {/* Subtitle */}
            <div 
              ref={subtitleRef}
              className="mb-8 space-y-4"
            >
              <p className="text-xl md:text-2xl text-gray-300 font-medium">
                Hi, I'm <span className="text-cyan-400 font-bold">Mohammad Saad</span>
              </p>
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl">
                Professional Video Editor with <span className="text-purple-400 font-semibold">3+ years</span> of experience. 
                Currently working with <span className="text-cyan-400 font-semibold">HK Agency</span>.
                <br />
                My edits have generated <span className="text-pink-400 font-bold">15M+ organic views</span> across all platforms.
              </p>
            </div>

            {/* Enhanced CTA Buttons */}
            <div 
              ref={buttonsRef}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <button 
                onClick={() => scrollToSection('#contact')}
                className="group relative bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25 flex items-center gap-3 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <svg className="w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                <span className="relative z-10">Book Your Editing Slot</span>
              </button>
              
              <button 
                onClick={openWhatsApp}
                className="group relative bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 border border-white/20 hover:border-white/40 flex items-center gap-3 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <svg className="w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                </svg>
                <span className="relative z-10">WhatsApp Me</span>
              </button>
            </div>

            {/* Stats Row */}
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-cyan-400">3+</div>
                <div className="text-sm text-gray-400">Years Exp.</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-purple-400">15M+</div>
                <div className="text-sm text-gray-400">Total Views</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-bold text-pink-400">150+</div>
                <div className="text-sm text-gray-400">Projects</div>
              </div>
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="relative order-1 lg:order-2">
            <div ref={imageRef} className="profile-float relative">
              {/* Main profile container - Reduced size to prevent overlap */}
              <div className="relative w-72 h-72 lg:w-80 lg:h-80 mx-auto">
                {/* Glowing background rings */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/30 via-purple-400/30 to-pink-400/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute inset-4 bg-gradient-to-r from-purple-400/20 via-pink-400/20 to-cyan-400/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
                
                {/* Profile image container */}
                <div className="relative w-full h-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full border-2 border-white/20 backdrop-blur-md overflow-hidden">
                  {/* Placeholder for your photo - replace with actual image */}
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-6xl lg:text-8xl">
                    👨‍💻
                  </div>
                  
                  {/* Uncomment and use this when you have your photo */}
                   <img 
                    src={saadImg} 
                    alt="Mohammad Saad - Professional Video Editor"
                    className="w-full h-full object-cover"
                  /> 
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                </div>

                {/* Floating skill badges - Adjusted positions */}
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl p-2 shadow-lg animate-bounce">
                  <div className="text-white text-xs font-bold">PR</div>
                </div>
                <div className="absolute top-1/4 -left-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl p-2 shadow-lg animate-bounce delay-500">
                  <div className="text-white text-xs font-bold">AE</div>
                </div>
                <div className="absolute -bottom-2 left-1/4 bg-gradient-to-r from-pink-400 to-red-500 rounded-xl p-2 shadow-lg animate-bounce delay-1000">
                  <div className="text-white text-xs font-bold">DR</div>
                </div>
                <div className="absolute top-1/2 -right-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full p-2 shadow-lg animate-pulse">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </div>

                {/* Orbiting elements */}
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                  <div className="absolute top-0 left-1/2 w-2 h-2 bg-cyan-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-purple-400 rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
                  <div className="absolute left-0 top-1/2 w-2 h-2 bg-pink-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute right-0 top-1/2 w-2 h-2 bg-yellow-400 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
                </div>
              </div>

              {/* Achievement badges */}
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
                <div className="bg-white/10 backdrop-blur-md rounded-full px-3 py-1 border border-white/20">
                  <div className="text-xs text-cyan-400 font-semibold">HK Agency</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-full px-3 py-1 border border-white/20">
                  <div className="text-xs text-purple-400 font-semibold">15M+ Views</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-1 h-20 bg-gradient-to-b from-cyan-400 to-transparent opacity-30"></div>
      <div className="absolute bottom-1/4 right-10 w-1 h-20 bg-gradient-to-t from-purple-400 to-transparent opacity-30"></div>
    </section>
  );
};

export default HeroSection;
