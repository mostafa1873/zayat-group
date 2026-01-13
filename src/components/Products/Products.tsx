import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import productsData from '../../data/products.json';
import { FaSnowflake, FaLeaf, FaWater } from 'react-icons/fa';
import { Helmet } from 'react-helmet-async';

export default function Products() {
    const [filter, setFilter] = useState('all');
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const lang = i18n.language;

    const allProducts = productsData.products;

    const filteredProducts = filter === 'all'
        ? allProducts
        : allProducts.filter(p =>
            p.category === filter ||
            (Array.isArray(p.status) ? p.status.includes(filter) : p.status === filter)
        );

    const getProductContent = (product: any) => {
        if (lang === 'ar') return { name: product.name_ar, desc: product.description_ar, btn: "التفاصيل الكاملة" };
        if (lang === 'it') return { name: product.name_it, desc: product.description_it, btn: "Specifiche complete" };
        return { name: product.name_en, desc: product.description_en, btn: "Full Specifications" };
    };

    // ترجمة الفلاتر
    const filterLabels: any = {
        ar: { all: 'الكل', vegetable: 'خضروات', fruit: 'فواكه', iqf: 'مجمد IQF', fresh: 'طازج' },
        en: { all: 'All', vegetable: 'Vegetables', fruit: 'Fruits', iqf: 'IQF', fresh: 'Fresh' },
        it: { all: 'Tutti', vegetable: 'Verdure', fruit: 'Frutta', iqf: 'IQF', fresh: 'Fresco' }
    };

    return (
        <div className="pt-32 pb-20 bg-[#fcfcfc]" dir={isRtl ? 'rtl' : 'ltr'}>

            <Helmet>
                <title>{t('products.seo_title')}</title>
                <meta name="description" content={t('products.seo_description')} />
                <meta property="og:title" content={t('products.seo_title')} />
                <meta property="og:description" content={t('products.seo_description')} />
                <link rel="canonical" href="https://zayatexport.com/products" />
            </Helmet>

            <div className="max-w-7xl mx-auto px-6">

                {/* --- العنوان والفلاتر الزجاجية --- */}
                <div className="text-center mb-20">
                    <h2 className="text-5xl lg:text-8xl font-black text-gray-900 mb-8 tracking-tighter uppercase">
                        {isRtl ? 'منتجاتنا' : lang === 'it' ? 'I Nostri' : 'Our'}{" "}
                        <span className="text-agri-green font-outline-2">
                            {isRtl ? 'الزراعية' : 'Produce'}
                        </span>
                    </h2>

                    <div className="flex flex-wrap justify-center gap-3">
                        {['all', 'vegetable', 'fruit', 'iqf', 'fresh'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 border
                                ${filter === f
                                        ? 'bg-gray-900 text-white border-gray-900 shadow-xl scale-105'
                                        : 'bg-white/60 text-gray-400 border-white/80 backdrop-blur-md hover:bg-white'}`}
                            >
                                {/* ترجمة الفلتر هنا */}
                                {filterLabels[lang]?.[f] || f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* --- شبكة المنتجات --- */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {filteredProducts.map((product) => {
                        const content = getProductContent(product);

                        const getImageUrl = (path: string) => {
                            return path.replace('..', '');
                        };

                        return (
                            <div key={product.id} className="group flex flex-col">

                                {/* حاوية الصورة الاحترافية */}
                                <div className="relative aspect-square rounded-[3.5rem] overflow-hidden bg-[#fff] border border-white shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-3">

                                    <div className="absolute inset-0 p-10 flex items-center justify-center">
                                        <img
                                            src={getImageUrl(product.image)}
                                            alt={content.name}
                                            className="max-w-full max-h-full object-contain transition-transform duration-1000 group-hover:scale-110"
                                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/500x600?text=Image+Not+Found'; }}
                                        />
                                    </div>

                                    <div className={`absolute top-8 ${isRtl ? 'right-8' : 'left-8'} flex flex-col gap-3`}>
                                        {Array.isArray(product.status) ? product.status.map(s => (
                                            <StatusBadge key={s} status={s} lang={lang} />
                                        )) : <StatusBadge status={product.status} lang={lang} />}
                                    </div>

                                    {/* النص عند الهوفر يتبع اللغة الحالية الآن */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10 pointer-events-none">
                                        <p className="text-white text-[10px] font-black uppercase tracking-[0.3em] translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                            {content.name}
                                        </p>
                                    </div>
                                </div>

                                {/* تفاصيل المنتج */}
                                <div className={`mt-8 px-2 flex flex-col flex-grow ${isRtl ? 'text-right' : 'text-left'}`}>
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="w-full">
                                            <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-tight italic">
                                                {content.name}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="text-gray-400 text-sm mb-8 line-clamp-2 font-medium tracking-tight leading-relaxed">
                                        {content.desc}
                                    </p>

                                    <button
                                        onClick={() => navigate(`/productsdetails/${product.id}`)}
                                        className="mt-auto w-full py-5 bg-green-700 text-white rounded-[1.5rem] font-black text-[16px] uppercase tracking-[0.3em] hover:bg-agri-green active:scale-95 transition-all duration-500 shadow-lg shadow-green-100 hover:shadow-green-200 cursor-pointer"
                                    >
                                        {content.btn}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function StatusBadge({ status, lang }: { status: string; lang: string }) {
    const labels: any = {
        ar: { iqf: 'مجمد', fresh: 'طازج', in_brine: 'محلول', fruit: 'فاكهة', vegetable: 'خضروات' },
        it: { iqf: 'IQF', fresh: 'Fresco', in_brine: 'Salamoia', fruit: 'Frutta', vegetable: 'Verdura' },
        en: { iqf: 'IQF', fresh: 'Fresh', in_brine: 'Brine', fruit: 'Fruit', vegetable: 'Vegetable' }
    };

    const icons: any = {
        iqf: <FaSnowflake size={12} />,
        fresh: <FaLeaf size={12} />,
        in_brine: <FaWater size={12} />,
        fruit: <FaLeaf size={12} />,
        vegetable: <FaLeaf size={12} />
    };

    return (
        <span className="bg-white/90 backdrop-blur-xl p-3 rounded-2xl shadow-lg text-gray-900 border border-white flex items-center justify-center gap-2 min-w-[45px]">
            {icons[status] || <FaLeaf size={12} />}
            <span className="text-[9px] font-black uppercase tracking-tighter">
                {labels[lang]?.[status] || status}
            </span>
        </span>
    );
}