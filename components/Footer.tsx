
import React from 'react';
import { DOCTOR_NAME, PHONE_MOBILE, PHONE_FIX, INSTAGRAM_URL, MAPS_LINK } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="text-right">
            <div className="flex items-center justify-end mb-6">
              <span className="text-blue-400 font-bold text-3xl ml-2">🦷</span>
              <span className="font-bold text-2xl">{DOCTOR_NAME}</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              عيادة متخصصة في طب وتجميل الأسنان، نسعى دائماً لتقديم أفضل الخدمات الطبية بأعلى معايير الجودة والمهنية.
            </p>
          </div>

          <div className="text-right">
            <h4 className="text-lg font-bold mb-6 pb-2 border-b-2 border-blue-600 inline-block">روابط سريعة</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#accueil" className="hover:text-white transition-colors">الرئيسية</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">خدماتنا</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">من نحن</a></li>
              <li><a href="#appointment" className="hover:text-white transition-colors">احجز موعداً</a></li>
            </ul>
          </div>

          <div className="text-right">
            <h4 className="text-lg font-bold mb-6 pb-2 border-b-2 border-blue-600 inline-block">تواصل معنا</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li className="flex items-center justify-end space-x-reverse space-x-3">
                <span className="dir-ltr">{PHONE_MOBILE}</span>
                <span className="text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </span>
              </li>
              <li className="flex items-center justify-end space-x-reverse space-x-3">
                <span className="dir-ltr">{PHONE_FIX}</span>
                <span className="text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
              </li>
              <li className="flex items-center justify-end space-x-reverse space-x-3">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">انستغرام العيادة</a>
                <span className="text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </span>
              </li>
              <li className="flex items-center justify-end space-x-reverse space-x-3">
                <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white">موقعنا على الخريطة</a>
                <span className="text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
              </li>
            </ul>
          </div>

          <div className="text-right">
            <h4 className="text-lg font-bold mb-6 pb-2 border-b-2 border-blue-600 inline-block">خبراتنا</h4>
            <p className="text-slate-400 leading-relaxed mb-4">
              نفتخر بكوننا مرجعاً في تجميل وزراعة الأسنان، مع ضمان المتابعة الدقيقة لكل مريض.
            </p>
            <div className="flex justify-end gap-3">
              <div className="bg-slate-800 p-3 rounded-lg hover:bg-slate-700 cursor-pointer text-blue-400">✨</div>
              <div className="bg-slate-800 p-3 rounded-lg hover:bg-slate-700 cursor-pointer text-blue-400">🛡️</div>
              <div className="bg-slate-800 p-3 rounded-lg hover:bg-slate-700 cursor-pointer text-blue-400">✅</div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>جميع الحقوق محفوظة &copy; {new Date().getFullYear()} - {DOCTOR_NAME}</p>
          <p className="mt-2">تم التطوير بكل ❤️ لصحة أسنانكم</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
