export const products = [
  {
    id: 1,
    name: "Хан Орда Premium Box",
    nameKz: "Хан Орда Premium Box",
    volume: "Premium",
    price: 65000,
    category: "Премиум",
    image: "/images/image.png",
    description: "Хандық дәуірдің салтанаты мен айбынын бейнелейтін эксклюзивті премиум жиынтық.",
    features: ["Эксклюзив", "Жоғары сапа"],
    tag: "ХИТ"
  },
  {
    id: 2,
    name: "Сақ Мұрасы / Алтын Адам Box",
    nameKz: "Сақ Мұрасы / Алтын Адам Box",
    volume: "Lux",
    price: 60000,
    category: "Премиум",
    image: "/images/image_copy_3.png",
    description: "Сақ сарбаздарының ерлігі мен Алтын Адамның терең тарихын арқау еткен люкс бокс.",
    features: ["Люкс", "Тарих"]
  },
  {
    id: 3,
    name: "Бабалар Аманаты / Намыс Box",
    nameKz: "Бабалар Аманаты / Намыс Box",
    volume: "Exclusive",
    price: 55000,
    category: "Ұлттық мұра",
    image: "/images/image_copy.png",
    description: "Алаш зиялыларының рухы мен ұлттық намысты дәріптейтін бірегей сыйлық жиынтығы.",
    features: ["Бірегей", "Сыйлық"],
    tag: "НОВИНКА"
  },
  {
    id: 4,
    name: "Жібек Жолы / Саяхат Box",
    nameKz: "Жібек Жолы / Саяхат Box",
    volume: "Travel",
    price: 45000,
    category: "Саяхат",
    image: "/images/image_copy_2.png",
    description: "Ұлы Жібек жолының керуен мәдениеті мен саяхат рухын сипаттайтын стильді жиынтық.",
    features: ["Стильді", "Керуен"]
  },
  {
    id: 5,
    name: "Алаш Тағылымы / Ұлттық Парасат Box",
    nameKz: "Алаш Тағылымы / Ұлттық Парасат Box",
    volume: "Classic",
    price: 35000,
    category: "Ұлттық мұра",
    image: "/images/image_copy_4.png",
    description: "Ұлттық парасат пен зиялылық белгісі, табиғи ағаштан жасалған эксклюзивті жиынтық.",
    features: ["Табиғи ағаш", "Зиялылық"],
    tag: "ХИТ"
  },
  {
    id: 6,
    name: "Алашың Асыл Мұрасы / Жанға Жылу Box",
    nameKz: "Алашың Асыл Мұрасы / Жанға Жылу Box",
    volume: "Classic",
    price: 25000,
    category: "Сыйлық",
    image: "/images/image_copy_5.png",
    description: "Жанға жылу сыйлайтын, терең тарих пен заманауи стиль тоғысқан сыйлық боксы.",
    features: ["Заманауи", "Тарих"]
  }
];

export const team = [
  { name: "Суймухамедова Ұлданай", role: "Әкімші", bio: "Управление процессами и координация работы команды." },
  { name: "Рысбай Асылай", role: "Продюссер", bio: "Визуальная стратегия и развитие бренда QAZYNA." },
  { name: "Оразбек Аяна", role: "Кәсіпкер", bio: "Бизнес-аналитика и развитие партнерских отношений." },
  { name: "Ахметали Саида", role: "Интегратор", bio: "Внедрение инновационных технологий в производство." },
  { name: "Ахмет Қарашаш", role: "Кәсіпкер", bio: "Операционное управление и клиентский сервис." }
];

export const testimonials = [
  {
    text: "Керемет сыйлық бокстары! Ішіндегі әрбір деталь ұлттық рухпен жасалған. Ата-анама өте қатты ұнады.",
    author: "Айгерім",
    role: "Алматы қ.",
    stars: 5
  },
  {
    text: "Сапасы өте жоғары. Сыйлыққа алған адам да дән риза болды. Дизайны ерекше көзге түседі.",
    author: "Динара",
    role: "Астана қ.",
    stars: 5
  },
  {
    text: "Тез жеткізді, қораптың ішіндегі сыйлықтар нағыз тарихи мұра. Баршаңызға кеңес беремін!",
    author: "Әсел",
    role: "Клиент",
    stars: 5
  }
];

export const contactInfo = {
  phone: "+7 702 195 7429",
  email: "sales@qazyna.kz",
  address: "г. Актау, 32 мкр, здание Есенов Университет",
  hours: "Пн-Пт: 09:00 – 18:00",
  tiktok: "https://www.tiktok.com/@qazyna.shop?_r=1&_t=ZS-96bn8wG4ZxV",
  instagram: "https://www.instagram.com/qazyna_brend_?igsh=MWsyaTM5anA3MzFqcA=="
};

export const categories = [
  { title: "ПРЕМИУМ БОКСЫ", titleKz: "ПРЕМИУМ БОКСТАР", subtitle: "Хан Орда, Сақ Мұрасы", image: "/images/image.png", color: "bg-blue-50" },
  { title: "ҰЛТТЫҚ МҰРА", titleKz: "ҰЛТТЫҚ МҰРА", subtitle: "Бабалар Аманаты, Алаш Тағылымы", image: "/images/image_copy.png", color: "bg-pink-50" },
  { title: "САЯХАТ", titleKz: "САЯХАТ", subtitle: "Жібек Жолы", image: "/images/image_copy_2.png", color: "bg-blue-50" },
  { title: "СЫЙЛЫҚТАР", titleKz: "СЫЙЛЫҚТАР", subtitle: "Алашың Асыл Мұрасы", image: "/images/image_copy_5.png", color: "bg-pink-50" }
];
