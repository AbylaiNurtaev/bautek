import React, { useState, useEffect, useRef } from 'react';
import logoUrl from '../assets/logo.webp';
import product1Url from '../assets/product_1.webp';
import product2Url from '../assets/product_2.webp';

const pdfAssets = import.meta.glob<string>('../assets/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
});
const passportSafetyPdfUrl =
  Object.entries(pdfAssets).find(([path]) => path.includes('Безопасности'))?.[1] ?? '';
const passportTechPdfUrl =
  Object.entries(pdfAssets).find(([path]) => path.includes('ГШ'))?.[1] ?? '';
import {
  Shield,
  Zap,
  Award,
  TrendingUp,
  Users,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Star,
  Check,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Twitter,
  Linkedin,
  Instagram,
  Facebook,
  Clock,
  Package,
  Truck,
  Calculator,
  LayoutGrid,
  ShieldCheck,
  Maximize2,
  Thermometer,
  Layers,
  Droplets,
  PaintBucket,
  Box,
  BrickWall,
  type LucideIcon
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.section-animate').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const productCategoryOrder = ['Клеевые смеси', 'Наливные полы', 'Штукатурки'] as const;

  /** Порядок как в исходном списке — для бегущей строки (с разными иконками) */
  const productMarqueeItems: { label: string; icon: LucideIcon }[] = [
    { label: 'Стандартный клей', icon: LayoutGrid },
    { label: 'Усиленный клей', icon: ShieldCheck },
    { label: 'Клей для больших форматов', icon: Maximize2 },
    { label: 'Клей для теплоизоляции', icon: Thermometer },
    { label: 'Наливной пол цементный', icon: Layers },
    { label: 'Наливной пол гипсовый', icon: Droplets },
    { label: 'Штукатурка гипсовая', icon: PaintBucket },
    { label: 'Клей для газоблока', icon: BrickWall },
    { label: 'Штукатурка цементная', icon: Box }
  ];

  const products = [
    {
      name: 'Стандартный клей',
      category: 'Клеевые смеси' as const,
      description: 'Универсальная клеевая смесь для керамической плитки и кафеля внутри помещений',
      price: 1850,
      weight: '25 кг'
    },
    {
      name: 'Усиленный клей',
      category: 'Клеевые смеси' as const,
      description: 'Повышенная адгезия и гибкость — для напольной плитки и ответственных узлов',
      price: 2350,
      weight: '25 кг'
    },
    {
      name: 'Клей для больших форматов',
      category: 'Клеевые смеси' as const,
      description: 'Для крупноформатной плитки и керамогранита, в том числе на фасады и полы',
      price: 2650,
      weight: '25 кг'
    },
    {
      name: 'Клей для теплоизоляции',
      category: 'Клеевые смеси' as const,
      description: 'Приклеивание и армирующий слой для минеральной ваты, пенополистирола и аналогов',
      price: 1950,
      weight: '25 кг'
    },
    {
      name: 'Клей для газоблока',
      category: 'Клеевые смеси' as const,
      description: 'Тонкошовная кладка ячеистого бетона, экономичный расход и ровные швы',
      price: 1750,
      weight: '25 кг'
    },
    {
      name: 'Наливной пол цементный',
      category: 'Наливные полы' as const,
      description: 'Самовыравнивающаяся смесь на цементной основе, слой от 5 до 50 мм',
      price: 2450,
      weight: '25 кг'
    },
    {
      name: 'Наливной пол гипсовый',
      category: 'Наливные полы' as const,
      description: 'Быстрое выравнивание оснований в сухих помещениях, комфортная укладка',
      price: 2150,
      weight: '25 кг'
    },
    {
      name: 'Штукатурка гипсовая',
      category: 'Штукатурки' as const,
      description: 'Ровные стены и потолки внутри зданий, удобна в ручном нанесении',
      price: 1650,
      weight: '30 кг'
    },
    {
      name: 'Штукатурка цементная',
      category: 'Штукатурки' as const,
      description: 'Фасады и помещения с повышенной влажностью, высокая прочность покрытия',
      price: 1550,
      weight: '25 кг'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Сертифицированное качество',
      description: 'Вся продукция соответствует ГОСТ РК и имеет сертификаты качества. Регулярный контроль на каждом этапе производства'
    },
    {
      icon: Truck,
      title: 'Доставка по Казахстану',
      description: 'Собственная логистика. Доставка в Алматы - 1 день, по регионам РК - 2-4 дня. Бесплатно от 10 000 ₸'
    },
    {
      icon: Award,
      title: 'Техническая поддержка',
      description: 'Консультации технологов по подбору материалов и расчету расхода. Выезд специалиста на объект'
    },
    {
      icon: Calculator,
      title: 'Калькулятор расхода',
      description: 'Точный расчет необходимого количества материала под ваш проект с учетом всех параметров'
    },
    {
      icon: Package,
      title: 'Всегда в наличии',
      description: 'Складские запасы более 500 тонн. Отгрузка в день заказа. Система резервирования товара'
    },
    {
      icon: TrendingUp,
      title: 'Программа лояльности',
      description: 'Накопительные скидки до 15%, бонусы, специальные предложения для постоянных клиентов'
    }
  ];

  const stats = [
    { value: 12, suffix: '+', label: 'Лет на рынке' },
    { value: 3500, suffix: '+', label: 'Постоянных клиентов' },
    { value: 50, suffix: '+', label: 'Регионов доставки' },
    { value: 500, suffix: 'т', label: 'Продукции на складе' }
  ];

  const steps = [
    {
      title: 'Выбор и консультация',
      description: 'Изучите каталог или позвоните нам. Наши специалисты помогут подобрать оптимальное решение и рассчитать количество'
    },
    {
      title: 'Оформление заказа',
      description: 'Оформите заказ онлайн, по телефону или в офисе продаж. Мы примем любую удобную форму оплаты'
    },
    {
      title: 'Доставка и разгрузка',
      description: 'Доставим точно в срок. Возможна разгрузка манипулятором. Предоставим все необходимые документы'
    }
  ];

  const testimonials = [
    {
      name: 'Ержан Калиев',
      role: 'Директор ТОО "СтройМастер"',
      company: 'г. Алматы',
      rating: 5,
      text: 'Сотрудничаем с Bautek более 7 лет. Закупаем материалы для крупных объектов. Качество стабильное, цены адекватные, доставка всегда вовремя. Рекомендуем как надежного партнера!'
    },
    {
      name: 'Гульнара Абдуллаева',
      role: 'Прораб',
      company: 'г. Нур-Султан',
      rating: 5,
      text: 'Делала ремонт в квартире, строители посоветовали Bautek. Заказала плиточный клей и штукатурку. Порадовало качество и то, что привезли на следующий день. Работать с материалом - одно удовольствие!'
    },
    {
      name: 'Азамат Сарсенов',
      role: 'Инженер-строитель',
      company: 'г. Шымкент',
      rating: 5,
      text: 'Строю коттеджный поселок, закупаю большие объемы. Bautek - единственные, кто может обеспечить такие объемы с гарантией качества. Отдельное спасибо техподдержке - всегда на связи!'
    },
    {
      name: 'Владимир Ким',
      role: 'Частный мастер',
      company: 'г. Караганда',
      rating: 5,
      text: 'Работаю с разными материалами уже 15 лет. Bautek - оптимальное соотношение цена-качество. Клей держит отлично, штукатурка ложится ровно. Клиенты довольны!'
    }
  ];

  const pricing = [
    {
      name: 'Розничный',
      price: { monthly: 0, yearly: 0 },
      popular: false,
      description: 'Для частных лиц и разовых покупок',
      features: [
        'Розничные цены', 
        'Самовывоз со склада', 
        'Доставка от 10 000 ₸', 
        'Консультация по телефону',
        'Наличный и безналичный расчет'
      ]
    },
    {
      name: 'Партнерский',
      price: { monthly: 0, yearly: 0 },
      popular: true,
      description: 'Для строительных компаний и бригад',
      features: [
        'Скидка от 5% до 15%', 
        'Бесплатная доставка', 
        'Персональный менеджер', 
        'Приоритетное обслуживание',
        'Отсрочка платежа до 14 дней',
        'Помощь в расчетах',
        'Выезд технолога на объект'
      ]
    },
    {
      name: 'Корпоративный',
      price: { monthly: 0, yearly: 0 },
      popular: false,
      description: 'Для крупных строительных организаций',
      features: [
        'Скидка до 20%', 
        'Индивидуальные условия', 
        'Выделенный менеджер', 
        'Срочная доставка 24/7',
        'Отсрочка платежа до 30 дней',
        'Склад на вашем объекте',
        'Технический специалист',
        'Оптовые поставки от производителя'
      ]
    }
  ];

  const faqs = [
    {
      question: 'Как рассчитать необходимое количество материала?',
      answer: 'На каждой упаковке указан расход на м². Также вы можете воспользоваться нашим онлайн-калькулятором или позвонить нашим специалистам - они помогут рассчитать точное количество с учетом всех параметров вашего проекта.'
    },
    {
      question: 'Какие документы предоставляются при покупке?',
      answer: 'При покупке вы получаете товарную накладную, счет-фактуру (для юр. лиц), сертификаты качества и соответствия ГОСТ РК, паспорт качества на каждую партию товара.'
    },
    {
      question: 'Есть ли гарантия на продукцию?',
      answer: 'Да, мы гарантируем качество всей продукции при соблюдении условий хранения и применения согласно инструкции. Срок годности материалов - 12 месяцев с даты производства.'
    },
    {
      question: 'Как быстро осуществляется доставка?',
      answer: 'По Алматы - доставка в течение 1 рабочего дня, по Алматинской области - 1-2 дня, по другим регионам Казахстана - 2-4 дня. Есть услуга срочной доставки.'
    },
    {
      question: 'Можно ли вернуть товар?',
      answer: 'Да, возврат возможен в течение 14 дней с момента покупки при наличии товарного вида, упаковки и документов. Вскрытые мешки возврату не подлежат.'
    },
    {
      question: 'Какие формы оплаты вы принимаете?',
      answer: 'Мы принимаем наличные, банковские карты, безналичный расчет для юридических лиц, Kaspi перевод. Для постоянных клиентов предоставляем отсрочку платежа.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 overflow-x-hidden">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-20px) rotate(2deg);
          }
          50% {
            transform: translateY(-10px) rotate(-2deg);
          }
          75% {
            transform: translateY(-25px) rotate(1deg);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.1;
            transform: scale(1);
          }
          50% {
            opacity: 0.2;
            transform: scale(1.1);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse 4s ease-in-out infinite;
        }

        .stagger-1 { animation-delay: 0.1s; }
        .stagger-2 { animation-delay: 0.2s; }
        .stagger-3 { animation-delay: 0.3s; }
        .stagger-4 { animation-delay: 0.4s; }
        .stagger-5 { animation-delay: 0.5s; }
        .stagger-6 { animation-delay: 0.6s; }

        .glass-card {
          background: white;
          border: 1px solid #e5e7eb;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .glass-card:hover {
          border-color: #2563eb;
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 20px 40px rgba(37, 99, 235, 0.12);
        }

        .gradient-text {
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 42%, #ca8a04 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        @keyframes products-marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }

        .products-marquee-track {
          display: flex;
          width: max-content;
          animation: products-marquee 55s linear infinite;
          will-change: transform;
        }

        .products-marquee-track:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .products-marquee-track {
            animation: none;
            flex-wrap: wrap;
            justify-content: center;
            width: 100%;
            max-width: 56rem;
            margin-left: auto;
            margin-right: auto;
            row-gap: 0.75rem;
          }
        }

        .gradient-border {
          position: relative;
        }

        .gradient-border::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 2px;
          background: linear-gradient(135deg, #2563eb, #eab308);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }

        .btn-primary {
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #1e40af 100%);
          color: white;
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.35);
        }

        .btn-ghost {
          border: 2px solid #2563eb;
          color: #1d4ed8;
          background: transparent;
          transition: all 0.3s ease;
        }

        .btn-ghost:hover {
          background: #2563eb;
          color: white;
          transform: scale(1.05);
        }

        html {
          scroll-behavior: smooth;
        }

        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
          z-index: 0;
        }

        .blob-1 {
          width: 600px;
          height: 600px;
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          top: -300px;
          right: -200px;
          animation: float 8s ease-in-out infinite;
        }

        .blob-2 {
          width: 500px;
          height: 500px;
          background: linear-gradient(135deg, #facc15, #eab308);
          bottom: -250px;
          left: -150px;
          animation: float 10s ease-in-out infinite reverse;
        }

        .visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        .section-animate {
          opacity: 0;
          transform: translateY(50px);
          transition: all 0.8s ease-out;
        }
      `}</style>

      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm' : 'bg-white/50 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center animate-fadeInUp">
              <img
                src={logoUrl}
                alt="Bautek"
                className="h-9 md:h-11 w-auto object-contain object-left"
              />
            </div>

            <div className="hidden md:flex items-center space-x-8 animate-fadeInUp stagger-1">
              <a href="#features" className="text-gray-700 hover:text-[#2563eb] transition-colors">Преимущества</a>
              <a href="#products" className="text-gray-700 hover:text-[#2563eb] transition-colors">Продукция</a>
              <a href="#pricing" className="text-gray-700 hover:text-[#2563eb] transition-colors">Условия</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#2563eb] transition-colors">Отзывы</a>
              <a href="#contact" className="text-gray-700 hover:text-[#2563eb] transition-colors">Контакты</a>
            </div>

            <div className="hidden md:block animate-fadeInUp stagger-2">
              <a href="#contact" className="btn-primary px-6 py-2.5 rounded-full inline-flex items-center space-x-2">
                <span>Связаться</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-6 space-y-4">
              <a href="#features" onClick={() => setIsMenuOpen(false)} className="block py-2 text-gray-700 hover:text-[#2563eb] transition-colors">Преимущества</a>
              <a href="#products" onClick={() => setIsMenuOpen(false)} className="block py-2 text-gray-700 hover:text-[#2563eb] transition-colors">Продукция</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="block py-2 text-gray-700 hover:text-[#2563eb] transition-colors">Условия</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="block py-2 text-gray-700 hover:text-[#2563eb] transition-colors">Отзывы</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block py-2 text-gray-700 hover:text-[#2563eb] transition-colors">Контакты</a>
              <a href="#contact" className="btn-primary w-full px-6 py-3 rounded-full inline-flex items-center justify-center space-x-2">
                <span>Связаться</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="animate-fadeInUp">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight text-gray-900">
              Надежные строительные<br />
              <span className="gradient-text">смеси от производителя</span><br />
              по всему Казахстану
            </h1>
          </div>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto animate-fadeInUp stagger-1">
            Клеи, штукатурки, наливные полы. Сертифицированное качество, доставка по РК, техническая поддержка 24/7
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp stagger-2">
            <a href="#contact" className="btn-primary px-8 py-4 rounded-full inline-flex items-center space-x-2 text-lg">
              <span>Получить консультацию</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#products" className="btn-ghost px-8 py-4 rounded-full text-lg font-medium">
              Каталог продукции
            </a>
          </div>

          <div className="mt-16 animate-fadeInUp stagger-3">
            <div className="relative rounded-2xl overflow-hidden glass-card p-2">
              <img 
                src="https://images.unsplash.com/photo-1770006649906-57c378addbfb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYXRlcmlhbHMlMjBjb25jcmV0ZSUyMHRleHR1cmV8ZW58MXx8fHwxNzczMzEyMjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Строительные материалы"
                className="w-full h-64 md:h-96 object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection stats={stats} />

      {/* Features Section */}
      <section id="features" className="py-20 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 section-animate" data-animate="features-title">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Почему выбирают <span className="gradient-text">Bautek</span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
              Мы не просто продаем строительные смеси — мы обеспечиваем успех ваших проектов
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 section-animate" data-animate="how-title">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Как это <span className="gradient-text">работает</span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl">
              Простой процесс от заказа до доставки
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <div key={index} className="relative section-animate" data-animate={`step-${index}`}>
                <div className="glass-card p-8 rounded-2xl text-center h-full">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#1d4ed8] to-[#2563eb] flex items-center justify-center text-2xl font-bold text-white">
                    {index + 1}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 text-gray-900">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#2563eb] to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 md:py-24 bg-gradient-to-b from-white via-blue-50/35 to-white overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-12 section-animate" data-animate="products-title">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Сухие <span className="gradient-text">строительные смеси</span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Клеевые составы, наливные полы и штукатурки для профессионального и частного строительства.
              Подберём решение под ваш объект и объём.
            </p>
          </div>
        </div>

        <div className="relative w-screen max-w-[100vw] left-1/2 -translate-x-1/2 mb-12 md:mb-16">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 md:w-32 bg-gradient-to-r from-white via-white/90 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 md:w-32 bg-gradient-to-l from-white via-white/90 to-transparent" />
          <div className="border-y border-blue-200/50 bg-gradient-to-b from-blue-50/90 via-sky-50/50 to-amber-50/30 py-4 md:py-5">
            <div className="overflow-hidden">
              <div className="products-marquee-track">
                <div className="flex items-center gap-3 md:gap-4 pr-3 md:pr-4">
                  {productMarqueeItems.map(({ label, icon: MarqueeIcon }, i) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-2 shrink-0 rounded-2xl border border-blue-100/90 bg-white/95 px-4 py-2.5 md:px-5 md:py-3 text-sm md:text-base font-semibold text-gray-800 shadow-sm ring-1 ring-blue-900/[0.04]"
                    >
                      <MarqueeIcon
                        className={`w-4 h-4 md:w-[1.125rem] md:h-[1.125rem] shrink-0 ${i % 2 === 0 ? 'text-[#2563eb]' : 'text-[#ca8a04]'}`}
                        aria-hidden
                      />
                      {label}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3 md:gap-4 pr-3 md:pr-4" aria-hidden>
                  {productMarqueeItems.map(({ label, icon: MarqueeIcon }, i) => (
                    <span
                      key={`dup-${label}`}
                      className="inline-flex items-center gap-2 shrink-0 rounded-2xl border border-blue-100/90 bg-white/95 px-4 py-2.5 md:px-5 md:py-3 text-sm md:text-base font-semibold text-gray-800 shadow-sm ring-1 ring-blue-900/[0.04]"
                    >
                      <MarqueeIcon
                        className={`w-4 h-4 md:w-[1.125rem] md:h-[1.125rem] shrink-0 ${i % 2 === 0 ? 'text-[#2563eb]' : 'text-[#ca8a04]'}`}
                        aria-hidden
                      />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16 md:mb-20">
            <figure className="group relative overflow-hidden rounded-3xl border border-blue-200/70 bg-slate-200/90 shadow-lg shadow-blue-900/10 ring-1 ring-black/5">
              <div className="relative aspect-[4/3] md:aspect-[5/4] flex items-center justify-center bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 p-4 md:p-6">
                <img
                  src={product1Url}
                  alt="Сухие строительные смеси в мешках"
                  className="relative z-[1] max-h-full w-full object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-slate-900/90 via-slate-900/55 to-transparent px-6 pb-5 pt-16">
                <p className="text-white font-semibold text-lg">Клеевые смеси</p>
                <p className="text-white/85 text-sm mt-1">Плитка, крупный формат, фасады, теплоизоляция, газоблок</p>
              </figcaption>
            </figure>
            <figure className="group relative overflow-hidden rounded-3xl border border-blue-200/70 bg-slate-200/90 shadow-lg shadow-blue-900/10 ring-1 ring-black/5">
              <div className="relative aspect-[4/3] md:aspect-[5/4] flex items-center justify-center bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 p-4 md:p-6">
                <img
                  src={product2Url}
                  alt="Наливные полы и штукатурные смеси"
                  className="relative z-[1] max-h-full w-full object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-slate-900/90 via-slate-900/55 to-transparent px-6 pb-5 pt-16">
                <p className="text-white font-semibold text-lg">Полы и штукатурки</p>
                <p className="text-white/85 text-sm mt-1">Наливные полы на цементе и гипсе, гипсовые и цементные штукатурки</p>
              </figcaption>
            </figure>
          </div>

          <div className="space-y-14 md:space-y-16">
            {productCategoryOrder.map((category) => {
              const items = products.filter((p) => p.category === category);
              return (
                <div key={category}>
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#2563eb]" />
                        <span className="text-sm font-semibold uppercase tracking-wide text-[#2563eb]">Каталог</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{category}</h3>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                    {items.map((product) => {
                      const index = products.indexOf(product);
                      return (
                        <div
                          key={product.name}
                          className="glass-card p-6 rounded-2xl section-animate border border-white/60"
                          data-animate={`product-${index}`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1d4ed8] to-[#2563eb] flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-500/25">
                              <Package className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-right min-w-0">
                              <div className="text-xl font-bold text-[#2563eb] tabular-nums">{product.price} ₸</div>
                              <div className="text-xs text-gray-500 font-medium">{product.weight}</div>
                            </div>
                          </div>
                          <h4 className="font-bold text-lg text-gray-900 mb-2 leading-snug">{product.name}</h4>
                          <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 section-animate" data-animate="testimonials-title">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Отзывы <span className="gradient-text">клиентов</span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl">
              Что говорят о нас наши клиенты из разных регионов Казахстана
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="glass-card p-8 rounded-2xl section-animate" data-animate={`testimonial-${index}`}>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#eab308] text-[#ca8a04]" />
                  ))}
                </div>

                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>

                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1d4ed8] to-[#2563eb] flex items-center justify-center font-bold text-white">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-xs text-gray-500">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 section-animate" data-animate="pricing-title">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Условия <span className="gradient-text">сотрудничества</span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl mb-8">
              Выберите подходящий формат работы с нами
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricing.map((plan, index) => (
              <div
                key={index}
                className={`glass-card p-8 rounded-2xl relative section-animate ${
                  plan.popular ? 'gradient-border scale-105' : ''
                }`}
                data-animate={`pricing-${index}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="btn-primary px-4 py-1 rounded-full text-sm">
                      Популярный
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2 text-gray-900">{plan.name}</h3>
                <p className="text-gray-600 mb-6 text-sm">{plan.description}</p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-[#2563eb] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`w-full inline-block text-center px-6 py-3 rounded-full transition-all ${
                    plan.popular ? 'btn-primary' : 'btn-ghost'
                  }`}
                >
                  Связаться
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 section-animate" data-animate="faq-title">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900">
              Частые <span className="gradient-text">вопросы</span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl">
              Ответы на популярные вопросы о наших продуктах и услугах
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="glass-card rounded-xl overflow-hidden section-animate self-start w-full"
                  data-animate={`faq-${index}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-trigger-${index}`}
                    onClick={() => setOpenFaq((prev) => (prev === index ? null : index))}
                    className="w-full p-6 text-left flex items-center justify-between gap-3 hover:bg-gray-50/80 transition-colors duration-200 ease-out"
                  >
                    <span className="font-semibold pr-2 text-gray-900 leading-snug">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 text-[#2563eb] transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden
                    />
                  </button>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${index}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="px-6 pb-6 pt-0 text-gray-600 text-[15px] leading-relaxed border-t border-gray-100/80">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl section-animate" data-animate="cta">
            <div className="absolute inset-0 bg-gradient-to-r from-[#1d4ed8] to-[#2563eb]"></div>
            
            <div className="relative z-10 px-6 py-16 md:py-20 text-center text-white">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Готовы начать работу?
              </h2>
              <p className="text-lg md:text-xl mb-10 md:mb-12 max-w-2xl mx-auto opacity-90">
                Свяжитесь с нами сегодня и получите профессиональную консультацию по подбору материалов
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
                <div className="flex items-start space-x-3">
                  <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Телефон</div>
                    <div className="opacity-90">+7 (727) 250-50-50</div>
                    <div className="opacity-90">+7 (705) 123-45-67</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Email</div>
                    <div className="opacity-90">info@bautek.kz</div>
                    <div className="opacity-90">sales@bautek.kz</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold mb-1">Адрес</div>
                    <div className="opacity-90">г. Алматы, Ауэзовский р-н</div>
                    <div className="opacity-90">ул. Толе би 302А, офис 101</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="text-sm text-gray-500 space-y-1">
                <p>ТОО "Bautek"</p>
                <p>БИН 220340008764</p>
                <p>ИИК KZ34601A861003239961</p>
                <p>АО "Народный Банк Казахстан"</p>
                <p>БИК HSBKKZKXZ</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-white">Продукция</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#products" className="hover:text-[#2563eb] transition-colors">Клеевые смеси</a></li>
                <li><a href="#products" className="hover:text-[#2563eb] transition-colors">Наливные полы</a></li>
                <li><a href="#products" className="hover:text-[#2563eb] transition-colors">Штукатурки</a></li>
                <li><a href="#products" className="hover:text-[#2563eb] transition-colors">Специальные смеси</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-white">Компания</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-[#2563eb] transition-colors">О нас</a></li>
                <li><a href="#testimonials" className="hover:text-[#2563eb] transition-colors">Отзывы</a></li>
                <li><a href="#pricing" className="hover:text-[#2563eb] transition-colors">Условия</a></li>
                <li><a href="#contact" className="hover:text-[#2563eb] transition-colors">Контакты</a></li>
              </ul>
            </div>
          </div>

          {(passportSafetyPdfUrl || passportTechPdfUrl) && (
            <div className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {passportSafetyPdfUrl ? (
                <a
                  href={passportSafetyPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#2563eb] transition-colors underline-offset-2 hover:underline"
                >
                  Паспорт безопасности
                </a>
              ) : null}
              {passportTechPdfUrl ? (
                <a
                  href={passportTechPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-[#2563eb] transition-colors underline-offset-2 hover:underline"
                >
                  Технический паспорт ГШ
                </a>
              ) : null}
            </div>
          )}

          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2026 Bautek. Все права защищены.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ feature, index }: { feature: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className="glass-card p-8 rounded-2xl section-animate"
      data-animate={`feature-${index}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1d4ed8] to-[#2563eb] flex items-center justify-center mb-6">
        <feature.icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-xl md:text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
      <p className="text-gray-600">{feature.description}</p>
    </div>
  );
}

function StatsSection({ stats }: { stats: any[] }) {
  const [counters, setCounters] = useState(stats.map(() => 0));
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            stats.forEach((stat, index) => {
              const duration = 2000;
              const steps = 60;
              const increment = stat.value / steps;
              let current = 0;
              
              const timer = setInterval(() => {
                current += increment;
                if (current >= stat.value) {
                  setCounters((prev) => {
                    const newCounters = [...prev];
                    newCounters[index] = stat.value;
                    return newCounters;
                  });
                  clearInterval(timer);
                } else {
                  setCounters((prev) => {
                    const newCounters = [...prev];
                    newCounters[index] = Math.floor(current);
                    return newCounters;
                  });
                }
              }, duration / steps);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [hasAnimated, stats]);

  return (
    <section ref={ref} className="py-20 relative bg-gradient-to-b from-white to-blue-50">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-6xl font-bold gradient-text mb-2">
                {counters[index]}
                {stat.suffix}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

