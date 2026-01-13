import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async'; // إضافة المكتبة

export default function Home() {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';

    return (
        <div className="overflow-hidden">
            {/* --- الجزء الجديد للـ SEO --- */}
            <Helmet>
                <title>{t('home.seo_title')}</title>
                <meta name="description" content={t('home.seo_description')} />
                <meta property="og:title" content={t('home.seo_title')} />
                <meta property="og:description" content={t('home.seo_description')} />
                <meta property="og:type" content="website" />
                <link rel="canonical" href="https://zayatexport.com/" />
            </Helmet>

            {/* 1. Hero Section */}
            <section className="relative min-h-screen lg:min-h-[90vh] flex items-center pt-24 lg:pt-32 pb-16">
                {/* الخلفية: بتتحرك مع اتجاه اللغة */}
                <div className={`absolute top-0 ${isRtl ? 'left-0' : 'right-0'} w-72 h-72 lg:w-[500px] lg:h-[500px] bg-agri-green/5 rounded-full blur-3xl -z-10 animate-pulse`} />
                <div className={`absolute bottom-0 ${isRtl ? 'right-0' : 'left-0'} w-48 h-48 lg:w-[300px] lg:h-[300px] bg-agri-orange/5 rounded-full blur-3xl -z-10`} />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
                    <div className={`flex flex-col lg:flex-row ${isRtl ? 'lg:flex-row-reverse' : ''} gap-12 lg:gap-16 items-center justify-between`}>

                        {/* النص: في العربي هيكون على اليمين وفي الإنجليزي على الشمال */}
                        <div className={`flex-1 flex flex-col items-center ${isRtl ? 'lg:items-start text-center lg:text-right' : 'lg:items-start text-center lg:text-left'} space-y-6 lg:space-y-8 w-full`}>

                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 leading-[1.1] lg:leading-[1.05] tracking-tight mb-4">
                                {t('home.hero_title1')} <br className="hidden lg:block" />
                                <span className="text-agri-green inline-block mt-2 lg:mt-0">{t('home.hero_title2')}</span> <br />
                                <span className="inline-block mt-2 lg:mt-0">{t('home.hero_title3')}</span>
                            </h1>

                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-agri-green/10 text-agri-green rounded-full">
                                <span className="text-[10px] lg:text-xs font-black uppercase tracking-widest">{t('home.global_partner')}</span>
                            </div>

                            <p className="text-lg lg:text-xl text-gray-500 font-medium max-w-lg leading-relaxed">
                                {t('home.hero_desc')}
                            </p>

                            {/* صورة الموبايل: تظهر فقط في الشاشات الصغيرة */}
                            <div className="relative w-full lg:hidden my-4 px-4">
                                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
                                    <img src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=2070&auto=format&fit=crop" alt="Fresh Produce" className="w-full h-[300px] object-cover" />
                                </div>
                                <div className={`absolute -bottom-4 ${isRtl ? '-right-2 rotate-[-12deg]' : '-left-2 rotate-12'} w-20 h-20 bg-agri-orange rounded-[2rem] -z-10 opacity-50`} />
                            </div>

                            {/* الأزرار */}
                            <div className={`flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto`}>
                                <Link to="/products" className="w-full sm:w-auto bg-gray-900 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-agri-green transition-all shadow-xl active:scale-95 text-center">
                                    {t('home.btn_products')}
                                </Link>
                                <Link to="/contact" className="group flex items-center gap-3 px-6 py-4 font-bold text-gray-900 hover:text-agri-green transition-colors">
                                    {t('home.btn_contact')}
                                    <span className={`transition-transform ${isRtl ? 'group-hover:-translate-x-2 rotate-180' : 'group-hover:translate-x-2'}`}>→</span>
                                </Link>
                            </div>
                        </div>

                        {/* صورة الديسكتوب: في العربي هتكون على الشمال وفي الإنجليزي على اليمين */}
                        <div className="hidden lg:block relative flex-1">
                            <div className={`relative z-10 rounded-[4rem] overflow-hidden shadow-2xl transform ${isRtl ? '-rotate-2' : 'rotate-2'}`}>
                                <img src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=2070&auto=format&fit=crop" alt="Fresh Produce" className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-[2s]" />
                            </div>
                            {/* الديكور البرتقالي خلف الصورة بيعكس مكانه حسب اللغة */}
                            <div className={`absolute -bottom-10 ${isRtl ? '-right-10 rotate-[-12deg]' : '-left-10 rotate-12'} w-40 h-40 bg-agri-orange rounded-[3rem] -z-10`} />
                        </div>

                    </div>
                </div>
            </section>

            {/* 2. Stats Section */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 p-8 lg:p-12 bg-gray-50 rounded-[3rem] lg:rounded-[4rem] border border-gray-100">
                        {[
                            { label: t('home.stats.tons'), value: '25k+' },
                            { label: t('home.stats.markets'), value: '18+' },
                            { label: t('home.stats.certs'), value: '12+' },
                            { label: t('home.stats.exp'), value: '15+' }
                        ].map((stat) => (
                            <div key={stat.label} className="text-center space-y-1">
                                <div className="text-2xl lg:text-4xl font-black text-agri-green">{stat.value}</div>
                                <div className="text-[10px] lg:text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Featured Products */}
            <section className="py-16 lg:py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className={`flex flex-col md:flex-row justify-between items-center ${isRtl ? 'md:items-start text-center md:text-right' : 'md:items-end text-center md:text-left'} mb-12 gap-6`}>
                        <div className="space-y-3">
                            <h2 className="text-4xl lg:text-6xl font-black text-gray-900 tracking-tighter">
                                {t('home.harvest.title1')} <br /> <span className="text-agri-green">{t('home.harvest.title2')}</span>
                            </h2>
                            <p className="text-gray-500 font-medium italic text-sm lg:text-base">{t('home.harvest.desc')}</p>
                        </div>
                        <Link to="/products" className="text-agri-green font-bold border-b-2 border-agri-green pb-1 hover:text-agri-orange hover:border-agri-orange transition-all">
                            {t('home.harvest.view_all')}
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {[
                            { name: t('home.products.onion'), img: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?q=80&w=1887&auto=format&fit=crop', category: t('home.products.veg') },
                            { name: t('home.products.orange'), img: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?q=80&w=1887&auto=format&fit=crop', category: t('home.products.fruit') },
                            { name: t('home.products.strawberry'), img: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=2070&auto=format&fit=crop', category: t('home.products.berry') }
                        ].map((item, index) => (
                            <div key={index} className="group relative rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden bg-gray-100 h-[400px] lg:h-[450px]">
                                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
                                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 lg:p-10 ${isRtl ? 'items-start text-right' : 'items-start text-left'}`}>
                                    <span className="text-agri-orange text-[10px] font-black uppercase tracking-[0.3em] mb-2">{item.category}</span>
                                    <h3 className="text-white text-2xl lg:text-3xl font-bold">{item.name}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Why Us */}
            <section className="py-16 lg:py-24 bg-stone-50 rounded-[3rem] lg:rounded-[5rem] mx-4 lg:mx-8">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                    <h2 className="text-3xl lg:text-5xl font-black text-gray-900 mb-12 lg:mb-20">
                        {t('home.why.title1')} <br className="lg:hidden" /> <span className="text-agri-green">{t('home.why.title2')}</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
                        {[
                            { title: t('home.why.standards'), desc: t('home.why.standards_d'), icon: '🛡️' },
                            { title: t('home.why.direct'), desc: t('home.why.direct_d'), icon: '🚜' },
                            { title: t('home.why.logistics'), desc: t('home.why.logistics_d'), icon: '🚢' }
                        ].map((feat, i) => (
                            <div key={i} className="space-y-4 lg:space-y-6 group">
                                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white rounded-2xl lg:rounded-[2rem] shadow-lg flex items-center justify-center text-3xl lg:text-4xl mx-auto group-hover:-translate-y-2 transition-transform duration-500">
                                    {feat.icon}
                                </div>
                                <h4 className="text-xl lg:text-2xl font-bold text-gray-900">{feat.title}</h4>
                                <h3 className="sr-only">{feat.title}</h3> {/* تحسين SEO للقارئات الآلية */}
                                <p className="text-gray-500 text-sm lg:text-base font-medium leading-relaxed">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. CTA */}
            <section className="py-20 lg:py-32 px-4">
                <div className="max-w-5xl mx-auto bg-agri-green rounded-[3rem] lg:rounded-[4rem] p-8 lg:p-20 text-center relative overflow-hidden shadow-2xl shadow-green-900/40">
                    <div className={`absolute top-0 ${isRtl ? 'left-0' : 'right-0'} p-10 opacity-10 hidden lg:block`}>
                        <div className="w-40 h-40 border-8 border-white rounded-full"></div>
                    </div>

                    <div className="relative z-10">
                        <h2 className="text-3xl lg:text-6xl font-black text-white mb-6 lg:mb-8 tracking-tighter">
                            {t('home.cta.title')}
                        </h2>
                        <p className="text-green-100 text-base lg:text-lg mb-8 lg:mb-12 max-w-xl mx-auto font-medium">
                            {t('home.cta.desc')}
                        </p>
                        <Link to="/contact" className="inline-block w-full sm:w-auto bg-white text-agri-green px-10 lg:px-12 py-4 lg:py-5 rounded-full font-black text-lg hover:bg-agri-orange hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl">
                            {t('home.cta.btn')}
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}