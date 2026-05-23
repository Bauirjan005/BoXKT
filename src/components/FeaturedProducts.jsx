import React from 'react';
import { products } from '../data';
import { ShoppingCart, ArrowRight, Eye, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const FeaturedProducts = () => {
  const { addToCart } = useCart();
  const { lang, t } = useLanguage();
  const featured = products.slice(0, 4);

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-primary"
            >
              <span className="w-12 h-[2px] bg-primary/20"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">{lang === 'RU' ? 'Популярное' : 'Танымал'}</span>
            </motion.div>
            <h2 className="text-4xl lg:text-6xl font-black text-secondary tracking-tighter uppercase leading-none">
              Ең танымал <span className="text-primary italic">{lang === 'RU' ? 'бокстар' : 'бокстар'}</span>
            </h2>
          </div>
          <Link to="/catalog" className="flex items-center gap-3 text-xs font-black text-secondary hover:text-primary transition-all group py-4 px-8 bg-gray-50 rounded-2xl border border-transparent hover:border-primary/20">
            {lang === 'RU' ? 'Барлығын көру' : 'БАРЛЫҒЫН КӨРУ'}
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white rounded-[3.5rem] p-8 border border-gray-100 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-500 group flex flex-col h-full relative"
            >
              <div className="relative aspect-square mb-8 bg-gray-50/50 rounded-[3rem] overflow-hidden">
                {product.tag && (
                  <div className="absolute top-6 left-6 z-10 px-4 py-1.5 bg-primary text-white text-[9px] font-black rounded-full uppercase tracking-widest shadow-lg">
                    {product.tag}
                  </div>
                )}
                <div className="absolute inset-0 bg-secondary/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3 z-10 backdrop-blur-[2px]">
                   <Link to="/catalog" className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-secondary hover:text-primary transition-all scale-75 group-hover:scale-100 shadow-xl"><Eye size={24} /></Link>
                </div>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain p-10 group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              
              <div className="space-y-6 flex-grow flex flex-col">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="font-black text-secondary text-base uppercase tracking-tight line-clamp-2 min-h-[2.5rem]">
                      {lang === 'RU' ? product.name : product.nameKz}
                    </h3>
                    <span className="text-[10px] font-black text-gray-300 uppercase shrink-0">{product.volume}</span>
                  </div>
                </div>
                <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
                  <span className="text-2xl font-black text-secondary">{product.price.toLocaleString()} ₸</span>
                  <button 
                    onClick={() => addToCart(product, 1)}
                    className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-primary/20"
                  >
                    <ShoppingCart size={22} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
