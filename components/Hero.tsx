
import React, { useEffect, useRef } from 'react';
import { DOCTOR_NAME, PHONE_MOBILE } from '../constants';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // @ts-ignore
    const gsap = window.gsap;
    if (!gsap) return;

    const tl = gsap.timeline();
    
    // Text: Fade-in and slide-up
    tl.fromTo(".hero-text-item", 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power4.out" }
    ).fromTo(".hero-main-image",
      { opacity: 0, scale: 0.85 },
      { opacity: 1, scale: 1, duration: 1.4, ease: "expo.out" },
      "-=0.8"
    );
  }, []);

  return (
    <div ref={containerRef} className="relative bg-white overflow-hidden min-h-[90vh] flex items-center pt-20">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 -skew-x-12 translate-x-1/4 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Content Section */}
          <div className="md:w-1/2 text-right order-2 md:order-1">
            <h1 className="hero-text-item text-4xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-6">
              ابتسامة <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">مشرقة</span> <br />
              بلمسة الدكتور طارق
            </h1>
            <p className="hero-text-item text-lg md:text-xl text-slate-500 mb-10 max-w-xl leading-relaxed font-medium">
              نحن لا نصنع ابتسامات فحسب، بل نبني الثقة. تقنيات عالمية بأيادٍ خبيرة في قلب تطوان. نحن هنا لنهتم بكل تفاصيل صحة فمك.
            </p>
            
            <div className="hero-text-item flex flex-col sm:flex-row gap-4 justify-start">
              <a
                href="#appointment"
                className="group bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] transition-all text-center"
              >
                احجز موعدك الآن
              </a>
              <a
                href={`tel:${PHONE_MOBILE}`}
                className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all text-center"
              >
                اتصل بنا
              </a>
            </div>
          </div>
          
          {/* Image Section */}
          <div className="md:w-1/2 order-1 md:order-2">
            <div className="hero-main-image relative group cursor-pointer overflow-hidden rounded-[2.5rem] md:rounded-[4rem] shadow-2xl border-8 border-white bg-slate-100 aspect-[4/5] md:aspect-square">
              <img
                src="https://i.postimg.cc/XqC8ht3c/imgi-1-default.png"
                alt="عيادة الدكتور طارق السعيدي"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              
              {/* Decorative Floating Label */}
              <div className="absolute bottom-6 left-6 bg-white p-6 rounded-3xl shadow-xl z-20 hidden md:block border border-slate-50 animate-bounce">
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <span className="font-black text-slate-800">4.9/5</span>
                </div>
                <div className="text-slate-400 text-xs font-bold mt-1 text-right">ثقة مرضانا</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
