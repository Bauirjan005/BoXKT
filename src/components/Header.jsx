import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Search, User, MapPin, ChevronDown, Trash2, Plus, Minus, LogOut, Globe, CheckCircle, Camera, Video } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { contactInfo } from '../data';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Актау');
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);
  
  const { cart, totalCount, removeFromCart, addToCart, clearCart } = useCart();
  const { user, logout } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScrollEvent = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScrollEvent);
    return () => window.removeEventListener('scroll', handleScrollEvent);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.products'), href: '/catalog' },
    { name: t('nav.about'), href: '/#about' },
    { name: t('nav.benefits'), href: '/#benefits' },
    { name: t('nav.reviews'), href: '/#reviews' },
    { name: t('nav.contacts'), href: '/#contact' },
  ];

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const scrollToSection = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const id = href.substring(2);
      
      if (location.pathname === '/') {
        handleScroll(id);
      } else {
        navigate('/');
        setTimeout(() => {
          handleScroll(id);
        }, 600);
      }
    }
  };

  const handleLangChange = (newLang) => {
    setLang(newLang);
    setIsLangDropdownOpen(false);
  };

  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    let message = lang === 'RU' 
      ? "Здравствуйте! Я хочу оформить заказ:\n\n" 
      : "Сәлеметсіз бе! Мен тапсырыс бергім келеді:\n\n";
      
    cart.forEach(item => {
      const name = lang === 'RU' ? item.name : item.nameKz;
      message += `- ${name} (${item.quantity} шт/дана) - ${(item.price * item.quantity).toLocaleString()} ₸\n`;
    });
    
    message += `\nИтого/Барлығы: ${totalPrice.toLocaleString()} ₸`;
    
    const whatsappUrl = `https://wa.me/77021957429?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    setIsCartOpen(false);
    clearCart();
  };

  return (
    <>
      <header className={`w-full sticky top-0 z-[100] transition-all duration-500 ${scrolled ? 'glass-header' : 'bg-white border-b border-gray-100'}`}>
        <div className="bg-gray-50/50 border-b border-gray-100 py-2">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <div className="flex items-center gap-6">
              <div className="relative">
                <button onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)} className="flex items-center gap-2 text-[10px] font-black text-gray-400 hover:text-primary transition-colors uppercase tracking-widest">
                  <MapPin size={12} className="text-primary" />
                  {selectedCity}
                  <ChevronDown size={10} />
                </button>
                <AnimatePresence>
                  {isCityDropdownOpen && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-full left-0 mt-2 w-32 bg-white border border-gray-100 shadow-xl rounded-xl z-[110] p-2">
                      {['Актау', 'Алматы', 'Астана'].map(city => (
                        <button key={city} onClick={() => { setSelectedCity(city); setIsCityDropdownOpen(false); }} className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg text-xs font-bold text-gray-600">{city}</button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative">
                <button onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)} className="flex items-center gap-2 text-[10px] font-black text-gray-400 hover:text-primary transition-colors uppercase tracking-widest">
                  <Globe size={12} className="text-primary" />
                  {lang}
                  <ChevronDown size={10} />
                </button>
                <AnimatePresence>
                  {isLangDropdownOpen && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-full left-0 mt-2 w-32 bg-white border border-gray-100 shadow-xl rounded-xl z-[110] p-2">
                      {['RU', 'KZ'].map(l => (
                        <button key={l} onClick={() => handleLangChange(l)} className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg text-xs font-bold text-gray-600">{l === 'RU' ? 'Русский' : 'Қазақша'}</button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center gap-6">
               <div className="hidden lg:flex items-center gap-4 border-r border-gray-200 pr-6 mr-6">
                  <a href={contactInfo.instagram} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors"><Camera size={14} /></a>
                  <a href={contactInfo.tiktok} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors"><Video size={14} /></a>
               </div>
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Бесплатная доставка от 10 000 ₸</p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-4 lg:py-6 flex items-center justify-between">
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex flex-col items-center group">
            <span className="text-3xl lg:text-4xl font-black text-secondary uppercase tracking-[0.1em] italic group-hover:scale-105 group-hover:text-primary transition-all duration-300">QAZYNA</span>
            <span className="text-[7px] font-black text-gray-300 uppercase tracking-[0.4em] mt-1 group-hover:text-primary transition-colors">QAZYNA</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href || (link.href.startsWith('/#') && location.hash === link.href.substring(1));
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`text-[12px] font-black uppercase tracking-widest transition-colors ${
                    isActive ? 'text-primary' : 'text-secondary/80 hover:text-primary'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-4">
            <button onClick={() => setIsSearchOpen(true)} className="p-3 text-secondary hover:text-primary transition-all">
              <Search size={22} />
            </button>
            <button onClick={() => setIsProfileOpen(true)} className="p-3 text-secondary hover:text-primary transition-all">
              <User size={22} />
            </button>
            <button onClick={() => setIsCartOpen(true)} className="relative p-3 text-secondary hover:text-primary transition-all">
              <ShoppingCart size={22} />
              {totalCount > 0 && <span className="absolute top-2 right-1 w-4 h-4 bg-primary text-white text-[9px] font-black rounded-full flex items-center justify-center">{totalCount}</span>}
            </button>
            <button className="lg:hidden p-3 text-secondary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} className="fixed inset-0 z-[200] bg-white flex flex-col p-8 space-y-8 lg:hidden">
            <div className="flex justify-between items-center">
               <span className="text-2xl font-black text-secondary uppercase tracking-[0.1em] italic">QAZYNA</span>
               <button onClick={() => setIsMenuOpen(false)}><X size={32} /></button>
            </div>
            <nav className="flex flex-col gap-6">
              {navLinks.map(link => (
                <Link key={link.name} to={link.href} onClick={(e) => { scrollToSection(e, link.href); setIsMenuOpen(false); }} className="text-2xl font-black uppercase tracking-tighter text-secondary">
                  {link.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[210] flex justify-end">
            <div className="absolute inset-0 bg-secondary/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="relative w-full max-md bg-white h-full shadow-2xl flex flex-col">
              <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-2xl font-black text-secondary uppercase tracking-tight">{t('cart.title')}</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><X size={24} /></button>
              </div>
              <div className="flex-grow overflow-y-auto p-8 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                     <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-200"><ShoppingCart size={48} /></div>
                     <p className="text-sm font-black text-gray-400 uppercase tracking-widest">{t('cart.empty')}</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 bg-gray-50 rounded-2xl overflow-hidden shrink-0"><img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" /></div>
                      <div className="flex-grow">
                        <h4 className="text-sm font-bold text-secondary line-clamp-1">{lang === 'RU' ? item.name : item.nameKz}</h4>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-1">
                            <button onClick={() => removeFromCart(item.id)} className="p-1 hover:text-primary"><Minus size={14} /></button>
                            <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                            <button onClick={() => addToCart(item, 1)} className="p-1 hover:text-primary"><Plus size={14} /></button>
                          </div>
                          <span className="font-black text-secondary text-sm">{(item.price * item.quantity).toLocaleString()} ₸</span>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500"><Trash2 size={18} /></button>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="p-8 bg-gray-50 border-t border-gray-100 space-y-6">
                  <div className="flex justify-between items-center text-secondary">
                    <span className="font-black text-gray-400 text-xs uppercase tracking-widest">{t('cart.total')}</span>
                    <span className="text-3xl font-black">{totalPrice.toLocaleString()} ₸</span>
                  </div>
                  <button onClick={handleCheckout} className="w-full btn-primary py-6 text-sm font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:opacity-90 hover:scale-[1.02] transition-all">
                    {t('cart.checkout')}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
