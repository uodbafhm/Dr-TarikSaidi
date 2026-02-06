
import React, { useEffect } from 'react';
import { SERVICES, PHONE_MOBILE } from '../constants';

const Services: React.FC = () => {
  useEffect(() => {
    // @ts-ignore
    const gsap = window.gsap;
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger;
    
    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      // Animation for the section header
      gsap.fromTo(".services-header", 
        { opacity: 0, y: -20 },
        {
          scrollTrigger: {
            trigger: "#services",
            start: "top 90%",
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out"
        }
      );

      // Animation for the service cards with scale and fade
      gsap.fromTo(".service-card", 
        { 
          opacity: 0, 
          y: 60, 
          scale: 0.9,
          transformOrigin: "center bottom"
        },
        {
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 85%",
            toggleActions: "play none none none"
          },
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: {
            amount: 0.6,
            ease: "power2.inOut"
          },
          ease: "back.out(1.4)",
          clearProps: "transform,opacity"
        }
      );
    }
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="services-header text-center mb-12 md:mb-20">
        <div className="inline-block px-4 py-1.5 bg-blue-50 rounded-full mb-4">
          <h2 className="text-blue-600 font-black text-xs md:text-sm tracking-widest uppercase">خدماتنا المتميزة</h2>
        </div>
        <p className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">العناية المتكاملة لأسنانكم</p>
        <div className="w-16 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
      </div>

      <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {SERVICES.map((service) => {
          // Generate direct WhatsApp link with pre-filled message
          const whatsappMsg = encodeURIComponent(`السلام عليكم دكتور طارق، أريد حجز موعد بخصوص ${service.title}`);
          const whatsappUrl = `https://wa.me/212${PHONE_MOBILE.substring(1)}?text=${whatsappMsg}`;

          return (
            <div
              key={service.id}
              className="service-card group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-500 border border-slate-100 flex flex-col h-full"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                <div className="absolute top-4 right-4 bg-white/95 p-3 rounded-2xl shadow-lg text-2xl transform group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow text-right">
                <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed mb-6 flex-grow text-sm md:text-base font-medium">
                  {service.description}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 font-bold text-base hover:gap-3 transition-all group/link"
                >
                  <span className="relative">
                    احجز موعد الآن
                    <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover/link:w-full"></span>
                  </span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 rotate-180 transform transition-transform group-hover/link:-translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
