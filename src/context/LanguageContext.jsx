import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  RU: {
    nav: {
      home: 'Главная',
      products: 'Продукция',
      about: 'О нас',
      benefits: 'Преимущества',
      reviews: 'Отзывы',
      contacts: 'Контакты'
    },
    hero: {
      badge: 'ЧИСТОТА НОВОГО ПОКОЛЕНИЯ',
      title: 'ЧИСТОТА, КОТОРАЯ',
      titleColor: 'Бережет природу',
      desc: 'Инновационные биоразлагаемые средства для дома. Безопасно для детей, домашних животных и нашей планеты.',
      btn: 'ПЕРЕЙТИ В КАТАЛОГ'
    },
    catalog: {
      title: 'НАША ПРОДУКЦИЯ',
      filterAll: 'Все товары',
      categories: 'Категории',
      filter: 'Фильтр',
      price: 'Цена',
      purpose: 'Назначение',
      show: 'Показать',
      reset: 'Сбросить',
      buy: 'Купить',
      addCart: 'В корзину',
      found: 'Найдено',
      items: 'позиций'
    },
    about: {
      badge: 'Миссия компании',
      title: 'ЗАБОТА О ДОМЕ,',
      titleColor: 'ЗАБОТА О ПРИРОДЕ',
      desc: 'Биоклининг — это инновационные биоразлагаемые формулы, которые справляются с грязью, не нанося вреда вам и окружающей среде.',
      btn: 'ПОДРОБНЕЕ О НАС'
    },
    features: {
      title: 'Почему выбирают Bio-Cleaning?',
      item1: {
        title: '100% Натурально',
        text: 'Создано из биоразлагаемых компонентов. Без хлора и фосфатов.'
      },
      item2: {
        title: 'Безопасность',
        text: 'Гипоаллергенно. Безопасно для детей и чувствительной кожи.'
      },
      item3: {
        title: 'Refill система',
        text: 'Экономия до 40% и забота об экологии через повторное использование.'
      },
      item4: {
        title: 'Эффективность',
        text: 'Удаляет пятна и жир даже в холодной воде без химии.'
      }
    },
    cart: {
      title: 'Ваша корзина',
      empty: 'Ваша корзина пуста',
      total: 'Итого',
      checkout: 'ОФОРМИТЬ ЗАКАЗ'
    },
    contact: {
      title: 'Свяжитесь с нами',
      formTitle: 'Оставьте сообщение',
      name: 'Ваше имя',
      phone: 'Номер телефона',
      question: 'Ваш вопрос',
      send: 'ОТПРАВИТЬ СООБЩЕНИЕ'
    }
  },
  KZ: {
    nav: {
      home: 'Басты бет',
      products: 'Өнімдер',
      about: 'Біз туралы',
      benefits: 'Артықшылықтар',
      reviews: 'Пікірлер',
      contacts: 'Контактілер'
    },
    hero: {
      badge: 'ТАБИҒИ ТАЗАЛЫҚТЫҢ ЖАҢА ҮЛГІСІ',
      title: 'BIO-CLEANING —',
      titleColor: 'ТАБИҒИ ТАЗАЛЫҚ',
      desc: 'Хлорсыз, фосфатсыз және аллергия тудырмайтын заманауи тазалық құралдары. Біз сіздің үйіңізді ғана емес, денсаулығыңызды да қорғаймыз.',
      btn: 'КАТАЛОГҚА ӨТУ'
    },
    catalog: {
      title: 'БІЗДІҢ ӨНІМДЕР',
      filterAll: 'Барлық тауарлар',
      categories: 'Санаттар',
      filter: 'Сүзгі',
      price: 'Бағасы',
      purpose: 'Мақсаты',
      show: 'Көрсету',
      reset: 'Тастау',
      buy: 'Сатып алу',
      addCart: 'Себетке',
      found: 'Табылды',
      items: 'позиция'
    },
    about: {
      badge: 'Компания миссиясы',
      title: 'ҮЙГЕ ҚАМҚОРЛЫҚ,',
      titleColor: 'ТАБИҒАТҚА ҚАМҚОРЛЫҚ',
      desc: 'Табиғи құрам мен ғылыми тиімділікті біріктіре отырып, қауіпсіз әрі нәтижелі тазалық ұсынамыз.',
      btn: 'БІЗ ТУРАЛЫ ТОЛЫҒЫРАҚ'
    },
    features: {
      title: 'Неге Bio-Cleaning таңдайды?',
      item1: {
        title: '100% Табиғи құрам',
        text: 'Өнімдер биоыдырайтын компоненттерден жасалған, құрамында агрессивті химиялық заттар жоқ.'
      },
      item2: {
        title: 'Денсаулыққа қауіпсіз',
        text: 'Теріні құрғатпайды, аллергиясы бар адамдарға, балаларға толық сәйкес келеді.'
      },
      item3: {
        title: 'Refill жүйесі',
        text: 'Пластик қалдығын азайтып, 40%-ға дейін қаржы үнемдейсіз.'
      },
      item4: {
        title: 'Жоғары тиімділік',
        text: 'Табиғи белсенді заттар майды, әк қақтарын және бактерияларды тиімді жояды.'
      }
    },
    cart: {
      title: 'Сіздің себетіңіз',
      empty: 'Себет бос',
      total: 'Жиыны',
      checkout: 'ТАПСЫРЫС БЕРУ'
    },
    contact: {
      title: 'Бізбен байланысыңыз',
      formTitle: 'Хабарлама қалдырыңыз',
      name: 'Сіздің есіміңіз',
      phone: 'Телефон нөмірі',
      question: 'Сіздің сұрағыңыз',
      send: 'ХАБАРЛАМА ЖІБЕРУ'
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('RU');

  const t = (path) => {
    const keys = path.split('.');
    let result = translations[lang];
    for (const key of keys) {
      if (result && result[key]) {
        result = result[key];
      } else {
        return path;
      }
    }
    return result;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
