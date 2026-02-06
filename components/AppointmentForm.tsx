
import React, { useState, useEffect } from 'react';
import { SERVICES, PHONE_MOBILE } from '../constants';

const AppointmentForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: ''
  });

  useEffect(() => {
    // @ts-ignore
    const gsap = window.gsap;
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    gsap.from(".appointment-card", {
      scrollTrigger: {
        trigger: ".appointment-section",
        start: "top 70%",
      },
      opacity: 0,
      scale: 0.95,
      y: 50,
      duration: 1,
      ease: "power2.out"
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `السلام عليكم دكتور طارق، أريد حجز موعد:
- الاسم الكامل: ${formData.name}
- الهاتف: ${formData.phone}
- البريد: ${formData.email}
- الخدمة: ${formData.service}
- التاريخ: ${formData.date}
- الوقت: ${formData.time}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/212${PHONE_MOBILE.substring(1)}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="appointment-section max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="appointment-card bg-white rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col md:flex-row border border-slate-100">
        <div className="md:w-5/12 bg-gradient-to-br from-blue-600 to-blue-800 p-12 text-white text-right flex flex-col justify-center">
          <h2 className="text-4xl font-black mb-8 leading-tight">جاهز لابتسامتك الجديدة؟</h2>
          <p className="text-blue-100 mb-10 text-xl leading-relaxed font-medium">
             نحن بانتظارك. املأ البيانات وسيقوم فريقنا بالتنسيق معك فوراً عبر الواتساب.
          </p>
          <div className="space-y-8">
            <div className="flex items-center space-x-reverse space-x-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                 </svg>
              </div>
              <div className="text-right">
                <p className="text-blue-200 text-sm font-bold">اتصال مباشر</p>
                <p className="text-2xl font-black tabular-nums">{PHONE_MOBILE}</p>
              </div>
            </div>
            <div className="flex items-center space-x-reverse space-x-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                 </svg>
              </div>
              <div className="text-right">
                <p className="text-blue-200 text-sm font-bold">رد سريع</p>
                <p className="text-2xl font-black">واتساب متاح</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="md:w-7/12 p-8 md:p-16">
          <form onSubmit={handleSubmit} className="space-y-8 text-right">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="group">
                <label className="block text-sm font-black text-slate-700 mb-3 group-focus-within:text-blue-600 transition-colors">الاسم الكامل</label>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all text-right font-bold"
                  placeholder="محمد أحمد"
                />
              </div>
              <div className="group">
                <label className="block text-sm font-black text-slate-700 mb-3 group-focus-within:text-blue-600 transition-colors">رقم الهاتف</label>
                <input
                  required
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all text-right font-bold"
                  placeholder="0612345678"
                />
              </div>
            </div>

            <div className="group">
              <label className="block text-sm font-black text-slate-700 mb-3 group-focus-within:text-blue-600 transition-colors">الخدمة المطلوبة</label>
              <select
                required
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all text-right font-bold appearance-none"
              >
                <option value="">اختر الخدمة</option>
                {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                <option value="استشارة عامة">استشارة عامة</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="group">
                <label className="block text-sm font-black text-slate-700 mb-3 group-focus-within:text-blue-600 transition-colors">التاريخ</label>
                <input
                  required
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all text-right font-bold"
                />
              </div>
              <div className="group">
                <label className="block text-sm font-black text-slate-700 mb-3 group-focus-within:text-blue-600 transition-colors">الوقت</label>
                <input
                  required
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all text-right font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-4"
            >
              <span>إرسال الطلب عبر الواتساب</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 16 16">
                 <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AppointmentForm;
