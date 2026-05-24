import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight, Award, Gem, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register } = useAuth();
  const { lang } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      login({ name: formData.email.split('@')[0], email: formData.email });
    } else {
      register(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] -z-0"></div>
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-blue-400/5 rounded-full blur-[120px] -z-0"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-5xl bg-white rounded-[4rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row relative z-10 border border-gray-100"
      >
        
        {/* Left Side: Brand Info */}
        <div className="w-full lg:w-1/2 bg-secondary p-12 lg:p-20 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent"></div>
          
          <div className="relative z-10 space-y-12">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl inline-block border border-white/10">
               <span className="text-3xl font-black text-secondary uppercase tracking-[0.1em] italic">QAZYNA</span>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-black leading-none uppercase tracking-tighter">
                {lang === 'RU' ? 'Добро пожаловать в' : 'Қош келдіңіз'} <br />
                <span className="text-primary italic">QAZYNA</span>
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed max-w-md font-medium">
                Қазақ халқының бай тарихы мен мұрасын паш ететін, жоғары талғаммен жасалған сыйлықтар. Әрбір бұйым — өткен күнге деген құрмет пен ұрпақтар сабақтастығының белгісі.
              </p>
            </div>

            <div className="space-y-8 pt-4">
              {[
                { icon: <Award />, text: lang === 'RU' ? "100% Отандық өнім" : "100% Отандық өнім" },
                { icon: <ShieldCheck />, text: lang === 'RU' ? "Эксклюзивный дизайн" : "Эксклюзивті дизайн" },
                { icon: <Sparkles />, text: lang === 'RU' ? "Премиум качество" : "Премиум сапа" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5 text-base font-black uppercase tracking-tight">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-primary shadow-xl border border-white/5">
                    {item.icon}
                  </div>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 pt-12">
            <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.3em]">© 2024 QAZYNA • Ұлттық мұра</p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center bg-white">
          <div className="max-w-sm mx-auto w-full space-y-10">
            <div className="space-y-3">
              <h2 className="text-4xl font-black text-secondary tracking-tight">
                {isLogin ? (lang === 'RU' ? 'Вход' : 'Кіру') : (lang === 'RU' ? 'Регистрация' : 'Тіркелу')}
              </h2>
              <p className="text-gray-400 font-medium">
                {isLogin 
                  ? (lang === 'RU' ? 'Войдите, чтобы отслеживать заказы' : 'Тапсырыстарды қадағалау үшін жүйеге кіріңіз') 
                  : (lang === 'RU' ? 'Создайте аккаунт для бонусов' : 'Бонустар алу үшін тіркеліңіз')}
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">{lang === 'RU' ? 'Ваше имя' : 'Сіздің есіміңіз'}</label>
                    <div className="relative group">
                      <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                      <input 
                        required
                        type="text" 
                        placeholder="..."
                        className="w-full pl-16 pr-8 py-5 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary/20 outline-none transition-all font-bold text-secondary"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Email</label>
                <div className="relative group">
                  <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                  <input 
                    required
                    type="email" 
                    placeholder="example@mail.com"
                    className="w-full pl-16 pr-8 py-5 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary/20 outline-none transition-all font-bold text-secondary"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">{lang === 'RU' ? 'Пароль' : 'Құпия сөз'}</label>
                <div className="relative group">
                  <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                  <input 
                    required
                    type="password" 
                    placeholder="••••••••"
                    className="w-full pl-16 pr-8 py-5 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary/20 outline-none transition-all font-bold text-secondary"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              <button className="w-full btn-primary py-6 text-sm font-black uppercase tracking-widest shadow-[0_20px_50px_rgba(229,37,84,0.3)] group hover:scale-[1.02] active:scale-95 transition-all">
                {isLogin ? (lang === 'RU' ? 'ВОЙТИ' : 'КІРУ') : (lang === 'RU' ? 'ЗАРЕГИСТРИРОВАТЬСЯ' : 'ТІРКЕЛУ')}
                <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </form>

            <div className="pt-10 text-center border-t border-gray-50">
              <p className="text-sm text-gray-400 font-bold uppercase tracking-tight">
                {isLogin ? (lang === 'RU' ? 'Нет аккаунта?' : 'Тіркелмегенсіз бе?') : (lang === 'RU' ? 'Уже есть аккаунт?' : 'Тіркелгенсіз бе?')}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="ml-3 text-primary font-black hover:underline underline-offset-4"
                >
                  {isLogin ? (lang === 'RU' ? 'Регистрация' : 'Тіркелу') : (lang === 'RU' ? 'Вход' : 'Кіру')}
                </button>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
