import React, { useEffect, useRef, useState } from 'react';

const FAQSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      question: "What types of videos do you edit?",
      answer: "I specialize in a wide range of video content including YouTube videos, social media content (Reels, Shorts, TikTok), brand commercials, corporate videos, wedding/event videos, documentaries, motion graphics, and cinematic edits. Whether it's short-form viral content or long-form storytelling, I can handle it all."
    },
    {
      question: "What's your typical turnaround time?",
      answer: "Turnaround time depends on the project complexity and length. For short-form content (under 2 minutes), I typically deliver within 2-3 days. For longer videos (5-20 minutes), it's usually 5-7 days. For complex projects with heavy motion graphics or color grading, it can take 7-14 days. Rush orders are available for an additional fee."
    },
    {
      question: "What software do you use for editing?",
      answer: "I'm proficient in industry-standard software including Adobe Premiere Pro (primary), After Effects for motion graphics and VFX, DaVinci Resolve for color grading, and Audition for audio editing. I choose the best tool for each specific project to ensure optimal results."
    },
    {
      question: "Do you provide revisions?",
      answer: "Yes! I include up to 3 rounds of revisions in all my packages to ensure you're completely satisfied with the final result. Additional revisions beyond the included amount are available at a reasonable rate. I believe in working closely with clients to achieve their vision."
    },
    {
      question: "What do you need from me to get started?",
      answer: "To begin, I'll need your raw footage (via Google Drive, Dropbox, or WeTransfer), a brief description of your vision/goals, any specific requirements (music preferences, style references, branding guidelines), and your preferred timeline. The more details you provide, the better I can tailor the edit to your needs."
    },
    {
      question: "How do you handle file transfers and delivery?",
      answer: "I accept files through various cloud platforms (Google Drive, Dropbox, WeTransfer, etc.). For delivery, I provide the final video in your preferred format and resolution, along with any additional formats needed for different platforms. All files are delivered through secure cloud links."
    },
    {
      question: "Do you offer package deals or monthly retainers?",
      answer: "Yes! I offer discounted package deals for multiple videos and monthly retainer options for ongoing content creation. As a dedicated monthly editor, you get priority scheduling, consistent style, and significant cost savings. Contact me to discuss custom packages tailored to your needs."
    },
    {
      question: "Can you help with YouTube optimization?",
      answer: "Absolutely! Beyond editing, I can help with YouTube-specific optimization including creating engaging thumbnails, optimizing video length for retention, adding end screens and cards, and ensuring your content follows YouTube best practices for maximum reach and engagement."
    },
    {
      question: "What's your pricing structure?",
      answer: "My pricing varies based on video length, complexity, and turnaround time. Short-form content starts at $50-150, while longer videos range from $200-800+. Complex projects with heavy motion graphics or color grading are quoted individually. I always provide transparent pricing upfront with no hidden fees."
    },
    {
      question: "Do you sign NDAs or confidentiality agreements?",
      answer: "Yes, I'm happy to sign NDAs and confidentiality agreements for sensitive projects. I understand the importance of protecting your content and business information. Professional discretion and client confidentiality are fundamental parts of my service."
    }
  ];

  useEffect(() => {
    const initAnimations = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      gsap.registerPlugin(ScrollTrigger);

      // FAQ items animation
      gsap.fromTo(".faq-item",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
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
    };

    initAnimations();
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Frequently Asked
            </span>
            <br />
            <span className="text-white">Questions</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Got questions? I've got answers. Here are the most common questions about my video editing services.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="faq-item bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 hover:border-white/30"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
              >
                <h3 className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </h3>
                <div className={`flex-shrink-0 w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center transition-transform duration-300 ${
                  openFAQ === index ? 'rotate-45' : ''
                }`}>
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${
                openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-6">
                  <p className="text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-300 text-lg mb-6">
            Still have questions? Let's talk!
          </p>
          <button 
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
          >
            Get in Touch
          </button>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-500/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-500/5 to-transparent rounded-full blur-3xl"></div>
    </section>
  );
};

export default FAQSection;
