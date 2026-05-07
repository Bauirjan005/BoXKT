import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingCart, Search, Filter, ArrowRight, Heart, ChevronDown, LayoutGrid, List, Minus, Plus, X, Eye, CheckCircle } from 'lucide-react';
import { products } from '../data';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Catalog = () => {
  const { addToCart } = useCart();
  const { lang, t } = useLanguage();
  const location = useLocation();
  
  const [activeCategory, setActiveCategory] = useState('Все товары');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [viewMode, setViewMode] = useState('grid');
  const [quantities, setQuantities] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (q) setSearchQuery(q);

    const pid = params.get('productId');
    if (pid) {
      const product = products.find(p => p.id === parseInt(pid));
      if (product) setSelectedProduct(product);
    }
  }, [location.search]);

  const categories = [
    { ru: 'Все товары', kz: 'Барлық тауарлар' },
    { ru: 'Стиральные порошки', kz: 'Кір жуғыш ұнтақтар' },
    { ru: 'Чистящие порошки', kz: 'Тазартқыш ұнтақтар' },
    { ru: 'Жидкие средства', kz: 'Сұйық өнімдер' },
    { ru: 'Салфетки', kz: 'Майлықтар' }
  ];

  const updateQuantity = (id, delta) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta)
    }));
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const name = lang === 'RU' ? product.name.toLowerCase() : product.nameKz.toLowerCase();
      const matchesSearch = searchQuery === '' || name.includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'Все товары' || product.category === activeCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [activeCategory, priceRange, searchQuery, lang]);

  return (
    <section className="pt-12 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-12">
          <span className="hover:text-primary cursor-pointer transition-colors">{lang === 'RU' ? 'Главная' : 'Басты бет'}</span>
          <ArrowRight size={10} />
          <span className="text-secondary">{lang === 'RU' ? 'Продукция' : 'Өнімдер'}</span>
          {searchQuery && (
            <>
              <ArrowRight size={10} />
              <span className="text-primary italic">"{searchQuery}"</span>
            </>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* SIDEBAR */}
          <aside className="w-full lg:w-64 shrink-0 space-y-12">
            {/* Search within catalog */}
            <div className="relative">
              <input 
                type="text" 
                placeholder={lang === 'RU' ? 'Поиск...' : 'Іздеу...'}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-primary/20 rounded-2xl outline-none text-xs font-bold transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-black text-secondary uppercase tracking-widest">{t('catalog.categories')}</h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat.ru}
                    onClick={() => setActiveCategory(cat.ru)}
                    className={`w-full text-left px-5 py-4 rounded-2xl text-[11px] font-black transition-all uppercase tracking-tight ${
                      activeCategory === cat.ru 
                      ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' 
                      : 'text-gray-400 hover:text-secondary hover:bg-gray-50'
                    }`}
                  >
                    {lang === 'RU' ? cat.ru : cat.kz}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-black text-secondary uppercase tracking-widest">{t('catalog.price')}</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-50 rounded-2xl p-3 text-[10px] font-black text-secondary border border-gray-100">
                    ОТ {priceRange[0]} Т
                  </div>
                  <div className="flex-1 bg-gray-50 rounded-2xl p-3 text-[10px] font-black text-secondary border border-gray-100">
                    ДО {priceRange[1]} Т
                  </div>
                </div>
                <input 
                  type="range" 
                  min="0" max="10000" step="100"
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                />
              </div>
            </div>

            <button 
              onClick={() => { setActiveCategory('Все товары'); setPriceRange([0, 10000]); setSearchQuery(''); }} 
              className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 border-2 border-gray-100 rounded-2xl hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2"
            >
              <X size={14} />
              {t('catalog.reset')}
            </button>
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-grow space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-gray-50/50 p-8 rounded-[3rem] border border-gray-100">
              <div className="space-y-1">
                <h2 className="text-3xl font-black text-secondary uppercase tracking-tight">
                   {activeCategory === 'Все товары' ? (lang === 'RU' ? 'Все товары' : 'Барлық тауарлар') : activeCategory}
                </h2>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t('catalog.found')} {filteredProducts.length} {t('catalog.items')}</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center bg-white rounded-2xl p-1 shadow-sm">
                  <button onClick={() => setViewMode('grid')} className={`p-3 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-secondary'}`}><LayoutGrid size={18} /></button>
                  <button onClick={() => setViewMode('list')} className={`p-3 rounded-xl transition-all ${viewMode === 'list' ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-secondary'}`}><List size={18} /></button>
                </div>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center space-y-6">
                 <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-200"><Search size={48} /></div>
                 <div className="space-y-2">
                    <h3 className="text-xl font-black text-secondary uppercase">{lang === 'RU' ? 'Ничего не найдено' : 'Ештеңе табылмады'}</h3>
                    <p className="text-gray-400 text-sm">{lang === 'RU' ? 'Попробуйте изменить параметры фильтра' : 'Сүзгі параметрлерін өзгертіп көріңіз'}</p>
                 </div>
              </div>
            ) : (
              <div className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map(product => (
                    <motion.div
                      layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                      key={product.id}
                      className="bg-white rounded-[3.5rem] p-8 border border-gray-100 hover:shadow-2xl transition-all group flex flex-col h-full relative"
                    >
                      <div className="relative aspect-square mb-8 bg-gray-50/50 rounded-[3rem] overflow-hidden">
                        {product.tag && (
                          <div className="absolute top-6 left-6 z-10 px-4 py-1.5 bg-primary text-white text-[9px] font-black rounded-full uppercase tracking-widest shadow-lg shadow-primary/20">
                            {product.tag}
                          </div>
                        )}
                        <div className="absolute inset-0 bg-secondary/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3 z-10 backdrop-blur-[2px]">
                          <button onClick={() => setSelectedProduct(product)} className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-secondary hover:text-primary transition-all scale-75 group-hover:scale-100 shadow-xl"><Eye size={24} /></button>
                          <button className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-secondary hover:text-primary transition-all scale-75 group-hover:scale-100 delay-75 shadow-xl"><Heart size={24} /></button>
                        </div>
                        <img src={product.image} alt={product.name} className="w-full h-full object-contain p-10 group-hover:scale-110 transition-transform duration-700" />
                      </div>

                      <div className="space-y-6 flex-grow flex flex-col">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start gap-3">
                             <h3 className="font-black text-secondary text-base lg:text-lg leading-tight uppercase tracking-tight line-clamp-2 min-h-[3rem]">
                               {lang === 'RU' ? product.name : product.nameKz}
                             </h3>
                             <span className="text-[10px] font-black text-primary bg-primary/5 px-2 py-1 rounded-lg uppercase shrink-0">{product.volume}</span>
                          </div>
                          <p className="text-[11px] text-gray-400 font-bold leading-relaxed line-clamp-2">{product.description}</p>
                        </div>

                        <div className="mt-auto pt-8 space-y-8">
                          <div className="text-3xl font-black text-secondary">{product.price.toLocaleString()} ₸</div>
                          <div className="flex items-center gap-4">
                            <div className="flex-grow flex items-center justify-between bg-gray-50 rounded-2xl p-3 px-6 border border-transparent hover:border-gray-200 transition-all">
                              <button onClick={() => updateQuantity(product.id, -1)} className="p-2 text-gray-400 hover:text-primary transition-colors"><Minus size={20} /></button>
                              <span className="text-base font-black text-secondary w-10 text-center">{quantities[product.id] || 1}</span>
                              <button onClick={() => updateQuantity(product.id, 1)} className="p-2 text-gray-400 hover:text-primary transition-colors"><Plus size={20} /></button>
                            </div>
                            <button 
                              onClick={() => addToCart(product, quantities[product.id] || 1)}
                              className="w-16 h-16 bg-primary text-white rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/30 hover:scale-110 active:scale-95 transition-all"
                            >
                              <ShoppingCart size={28} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[300] flex items-center justify-center p-4 lg:p-8">
            <div className="absolute inset-0 bg-secondary/90 backdrop-blur-xl" onClick={() => setSelectedProduct(null)}></div>
            <motion.div initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }} className="relative w-full max-w-5xl bg-white rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
              <button onClick={() => setSelectedProduct(null)} className="absolute top-8 right-8 z-50 w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-lg"><X size={28} /></button>
              
              <div className="w-full md:w-5/12 bg-gray-50 p-12 lg:p-20 flex items-center justify-center relative overflow-hidden shrink-0">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-white/50 rounded-full blur-[100px]"></div>
                 <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-auto object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.2)] animate-float relative z-10" />
              </div>

              <div className="w-full md:w-7/12 p-12 lg:p-20 space-y-10 overflow-y-auto custom-scrollbar">
                 <div className="space-y-6">
                    <div className="flex items-center gap-4">
                       <span className="px-5 py-2 bg-primary/10 text-primary text-[11px] font-black rounded-full uppercase tracking-[0.2em]">{selectedProduct.category}</span>
                       <span className="text-gray-400 font-black text-sm uppercase tracking-widest">{selectedProduct.volume}</span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-black text-secondary uppercase tracking-tighter leading-none">
                       {lang === 'RU' ? selectedProduct.name : selectedProduct.nameKz}
                    </h2>
                    <div className="text-4xl font-black text-primary">{selectedProduct.price.toLocaleString()} ₸</div>
                 </div>

                 <p className="text-gray-500 leading-relaxed text-lg font-medium">{selectedProduct.description}</p>

                 <div className="space-y-6">
                    <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">{lang === 'RU' ? 'Преимущества продукта' : 'Өнімнің артықшылықтары'}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                       {selectedProduct.features?.map((f, i) => (
                         <div key={i} className="flex items-center gap-4 text-xs font-black text-secondary bg-gray-50 p-5 rounded-3xl border border-gray-100 hover:border-primary/20 transition-all">
                            <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm"><CheckCircle size={18} /></div>
                            {f}
                         </div>
                       ))}
                    </div>
                 </div>

                 <div className="flex items-center gap-6 pt-10 sticky bottom-0 bg-white py-4 border-t border-gray-50">
                    <div className="flex items-center justify-between bg-gray-50 rounded-3xl p-5 px-8 border border-gray-100 w-48 shadow-inner">
                      <button onClick={() => updateQuantity(selectedProduct.id, -1)} className="p-2 text-gray-400 hover:text-primary transition-colors"><Minus size={24} /></button>
                      <span className="text-2xl font-black text-secondary w-12 text-center">{quantities[selectedProduct.id] || 1}</span>
                      <button onClick={() => updateQuantity(selectedProduct.id, 1)} className="p-2 text-gray-400 hover:text-primary transition-colors"><Plus size={24} /></button>
                    </div>
                    <button 
                      onClick={() => { addToCart(selectedProduct, quantities[selectedProduct.id] || 1); setSelectedProduct(null); }}
                      className="flex-grow btn-primary py-6 text-sm font-black uppercase tracking-widest shadow-[0_20px_50px_rgba(229,37,84,0.3)] hover:scale-[1.02] active:scale-95"
                    >
                      {t('catalog.addCart')}
                    </button>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Catalog;
