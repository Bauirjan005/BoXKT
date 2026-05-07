import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ShieldCheck } from 'lucide-react';
import { contactInfo } from '../data';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const Contact = () => {
  const { lang, t } = useLanguage();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] -z-10"></div>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-full mb-6 text-[10px] font-black uppercase tracking-[0.2em]"
          >
            <ShieldCheck size={14} className="text-primary" />
            Мы всегда на связи
          </motion.div>
          <h2 className="text-4xl lg:text-6xl font-black text-secondary uppercase tracking-tighter">
            {t('contact.title')}
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
          {/* Left Column: Info Cards */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-secondary uppercase">Контактная информация</h3>
              <p className="text-gray-500 text-lg leading-relaxed">
                {lang === 'RU' 
                  ? 'Свяжитесь с нами для консультации или оформления оптового заказа. Мы работаем ежедневно.'
                  : 'Кеңес алу немесе көтерме тапсырыс беру үшін бізге хабарласыңыз. Біз күн сайын жұмыс істейміз.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Phone size={24} />, label: lang === 'RU' ? "Телефон" : "Телефон", value: contactInfo.phone, link: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
                { icon: <Mail size={24} />, label: "Email", value: contactInfo.email, link: `mailto:${contactInfo.email}` },
                { icon: <MapPin size={24} />, label: lang === 'RU' ? "Адрес" : "Мекен-жай", value: contactInfo.address },
                { icon: <Clock size={24} />, label: lang === 'RU' ? "Режим работы" : "Жұмыс режимі", value: contactInfo.hours },
              ].map((item, i) => (
                <div key={i} className="group p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 hover:border-primary/20 hover:bg-white hover:shadow-2xl transition-all duration-500">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm mb-6 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{item.label}</h4>
                  {item.link ? (
                    <a href={item.link} className="text-sm font-black text-secondary hover:text-primary transition-colors block">{item.value}</a>
                  ) : (
                    <span className="text-sm font-black text-secondary block leading-snug">{item.value}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Premium Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 lg:p-14 rounded-[4rem] shadow-2xl border border-gray-50 relative overflow-hidden"
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-10 animate-scale-up">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary shadow-inner">
                  <CheckCircle size={56} />
                </div>
                <div className="space-y-3">
                  <h3 className="text-3xl font-black text-secondary uppercase tracking-tight">Отправлено!</h3>
                  <p className="text-gray-400 font-medium">
                    {lang === 'RU' 
                      ? 'Спасибо! Мы перезвоним вам в ближайшее время.' 
                      : 'Рахмет! Біз сізге жақын арада хабарласамыз.'}
                  </p>
                </div>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="btn-primary px-10 py-4 text-xs font-black uppercase tracking-widest"
                >
                  ОТПРАВИТЬ ЕЩЕ РАЗ
                </button>
              </div>
            ) : (
              <>
                <div className="mb-10">
                  <h3 className="text-2xl font-black text-secondary uppercase mb-2">{t('contact.formTitle')}</h3>
                  <p className="text-sm text-gray-400 font-medium">Заполните форму, и мы ответим на все вопросы.</p>
                </div>
                
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">{t('contact.name')}</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Алексей" 
                      className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl focus:ring-4 focus:ring-primary/10 transition-all outline-none text-sm font-bold"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">{t('contact.phone')}</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+7 700 000 00 00" 
                      className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl focus:ring-4 focus:ring-primary/10 transition-all outline-none text-sm font-bold"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">{t('contact.question')}</label>
                    <textarea 
                      required
                      rows="4" 
                      placeholder="..." 
                      className="w-full px-8 py-5 bg-gray-50 border-none rounded-3xl focus:ring-4 focus:ring-primary/10 transition-all outline-none text-sm font-bold resize-none"
                    ></textarea>
                  </div>

                  <button className="w-full btn-primary py-6 text-sm font-black uppercase tracking-widest shadow-2xl shadow-primary/20 group">
                    {t('contact.send')}
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
