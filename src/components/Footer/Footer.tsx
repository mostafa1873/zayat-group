import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
    const { t, i18n } = useTranslation();
    const isRtl = i18n.language === 'ar';
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: <FaFacebookF />, link: 'https://facebook.com/zayat', color: 'hover:bg-[#1877F2]' },
        { icon: <FaInstagram />, link: 'https://instagram.com/zayat', color: 'hover:bg-[#E4405F]' },
        { icon: <FaLinkedinIn />, link: 'https://linkedin.com/company/zayat', color: 'hover:bg-[#0A66C2]' },
        { icon: <FaWhatsapp />, link: 'https://wa.me/201000000000', color: 'hover:bg-[#25D366]' },
    ];

    // مصفوفة الروابط لتسهيل الترجمة
    const navItems = [
        { name: t('footer.links.0'), path: '/' },
        { name: t('footer.links.1'), path: '/aboutus' },
        { name: t('footer.links.2'), path: '/ourproducts' },
        { name: t('footer.links.3'), path: '/contact' },
    ];

    return (
        <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-100" dir={isRtl ? 'rtl' : 'ltr'}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Main Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                    {/* Column 1: Brand */}
                    <div className={`flex flex-col items-center sm:items-start space-y-6 text-center ${isRtl ? 'sm:text-right' : 'sm:text-left'}`}>
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-agri-green rounded-full flex items-center justify-center shadow-lg shadow-green-900/10">
                                <span className="text-white font-black text-xl">Z</span>
                            </div>
                            <span className="text-2xl font-black text-gray-900 tracking-tighter uppercase">ZAYAT</span>
                        </div>
                        <p className={`text-gray-500 leading-relaxed font-medium max-w-xs ${isRtl ? 'font-arabic' : ''}`}>
                            {t('footer.description')}
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-500 shadow-sm transition-all duration-300 hover:text-white hover:border-transparent hover:-translate-y-1 ${social.color}`}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className={`text-center ${isRtl ? 'sm:text-right' : 'sm:text-left'}`}>
                        <h4 className="text-gray-900 font-bold mb-6 text-lg">{t('footer.quick_links')}</h4>
                        <ul className="space-y-4">
                            {navItems.map((item) => (
                                <li key={item.name}>
                                    <NavLink
                                        to={item.path}
                                        className="text-gray-500 hover:text-agri-green transition-colors font-semibold block"
                                    >
                                        {item.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Key Exports */}
                    <div className={`text-center ${isRtl ? 'sm:text-right' : 'sm:text-left'}`}>
                        <h4 className="text-gray-900 font-bold mb-6 text-lg">{t('footer.key_exports')}</h4>
                        <ul className="space-y-4 text-gray-500 font-semibold">
                            {(t('footer.exports', { returnObjects: true }) as string[]).map(product => (
                                <li key={product} className="hover:text-agri-green cursor-pointer transition-colors">
                                    {product}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Card */}
                    <div className={`bg-white p-6 sm:p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center sm:items-start text-center ${isRtl ? 'sm:text-right' : 'sm:text-left'}`}>
                        <h4 className="text-gray-900 font-bold mb-6 text-lg">{t('footer.contact_us')}</h4>
                        <div className="space-y-6 w-full">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-gray-400 uppercase font-black tracking-[0.2em] mb-1">Email</span>
                                <a href="mailto:info@zayatexport.com" className="text-gray-700 font-bold hover:text-agri-green transition-colors">
                                    info@zayatexport.com
                                </a>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] text-gray-400 uppercase font-black tracking-[0.2em] mb-1">Location</span>
                                <span className={`text-gray-700 font-bold ${isRtl ? 'font-arabic' : ''}`}>
                                    {t('footer.info.address')}
                                </span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className={`pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6`}>
                    <p className="text-gray-400 text-xs font-bold text-center md:text-left uppercase tracking-tight">
                        © {currentYear} ZAYAT EXPORT. {t('footer.rights')}
                    </p>
                    <div className="flex gap-6 sm:gap-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        <span className="hover:text-agri-green cursor-pointer transition-colors">Privacy Policy</span>
                        <span className="hover:text-agri-green cursor-pointer transition-colors">Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}