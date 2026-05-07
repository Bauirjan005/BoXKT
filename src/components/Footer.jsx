import React from 'react';
import { Send, MapPin, Phone, Mail, Clock, Camera, Video, Share2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { contactInfo } from '../data';
import { Link } from 'react-router-dom';

const Footer = () => {
  const { lang, t } = useLanguage();

  const menuItems = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.products'), href: '/catalog' },
    { name: t('nav.about'), href: '/#about' },
    { name: t('nav.benefits'), href: '/#benefits' },
    { name: t('nav.reviews'), href: '/#reviews' },
    { name: t('nav.contacts'), href: '/#contact' },
  ];

  const categories = [
    { name: lang === 'RU' ? 'Стиральные порошки' : 'Кір жуғыш ұнтақтар' },
    { name: lang === 'RU' ? 'Чистящие порошки' : 'Тазартқыш ұнтақтар' },
    { name: lang === 'RU' ? 'Жидкие средства' : 'Сұйық өнімдер' },
    { name: lang === 'RU' ? 'Для посуды' : 'Ыдыс-аяққа арналған' },
    { name: lang === 'RU' ? 'Салфетки' : 'Майлықтар' },
  ];

  return (
    <footer id="footer" className="bg-secondary pt-24 pb-12 text-white font-sans overflow-hidden relative border-t border-white/5">
      {/* Decorative Gradient */}
      <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] -z-0"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info & Socials */}
          <div className="space-y-10">
            <Link to="/" className="inline-block">
              <div className="bg-white p-4 rounded-[2rem] shadow-xl">
                <img src="/images/logo.png" alt="BIOCLEANING" className="h-10 w-auto object-contain" />
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-[300px]">
              {lang === 'RU' 
                ? 'Экологичные средства для дома, созданные природой для вашей чистоты и безопасности. Бережем ваш дом и планету.'
                : 'Сіздің тазалығыңыз бен қауіпсіздігіңіз үшін табиғат жасаған экологиялық таза үй өнімдері. Үйіңізді және планетаңызды қорғаймыз.'}
            </p>
            <div className="space-y-4">
               <a 
                 href={contactInfo.instagram} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="flex items-center gap-4 group bg-white/5 p-3 rounded-2xl hover:bg-primary transition-all duration-500"
               >
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all">
                     <Camera size={18} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest">
                     {lang === 'RU' ? 'Наш Instagram' : 'Біздің Instagram'}
                  </span>
               </a>
               <a 
                 href={contactInfo.tiktok} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="flex items-center gap-4 group bg-white/5 p-3 rounded-2xl hover:bg-secondary transition-all duration-500 border border-transparent hover:border-white/10"
               >
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-secondary transition-all">
                     <Video size={18} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest">
                     {lang === 'RU' ? 'Наш TikTok' : 'Біздің TikTok'}
                  </span>
               </a>
            </div>
          </div>

          {/* Menus */}
          <div className="space-y-8">
            <h4 className="text-lg font-black uppercase tracking-widest text-primary">{lang === 'RU' ? 'Меню' : 'Мәзір'}</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {menuItems.map(item => (
                <li key={item.name}>
                  <Link to={item.href} className="hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-primary group-hover:w-4 transition-all"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-8">
            <h4 className="text-lg font-black uppercase tracking-widest text-primary">{lang === 'RU' ? 'Категории' : 'Санаттар'}</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {categories.map(item => (
                <li key={item.name}>
                  <Link to="/catalog" className="hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-primary group-hover:w-4 transition-all"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="space-y-8">
            <h4 className="text-lg font-black uppercase tracking-widest text-primary">{lang === 'RU' ? 'Контакты' : 'Контактілер'}</h4>
            <ul className="space-y-6 text-sm text-gray-400">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:text-primary transition-colors">
                  <Phone size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">{lang === 'RU' ? 'Телефон' : 'Телефон'}</span>
                  <a href={`tel:${contactInfo.phone}`} className="hover:text-white transition-colors font-bold">{contactInfo.phone}</a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:text-primary transition-colors">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">Email</span>
                  <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors font-bold">{contactInfo.email}</a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:text-primary transition-colors">
                  <MapPin size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">{lang === 'RU' ? 'Адрес' : 'Мекен-жай'}</span>
                  <span className="font-bold">{contactInfo.address}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
            © 2024 BIOCLEANING. {lang === 'RU' ? 'Все права защищены' : 'Барлық құқықтар қорғалған'}.
          </p>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-6">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-5 object-contain brightness-0 invert opacity-100" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8 object-contain brightness-0 invert opacity-100" />
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg shadow-xl shadow-white/5">
                 <span className="text-secondary text-[10px] font-black">Kaspi</span>
                 <span className="bg-red-500 text-white text-[8px] font-black px-1 rounded">QR</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
