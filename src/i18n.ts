import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            nav: {
                home: "Home",
                about: "About Us",
                products: "Products",
                contact: "Contact",
                menu_title: "ZAYAT MENU",
                select_lang: "Select Language",
                footer_tag: "Premium Export"
            },
            whatsapp: {
                sub: "Direct Inquiry",
                main: "Chat on WhatsApp",
                support: "Zayat Support"
            },
            home: {
                seo_title: "Zayat Export | Premium Egyptian Agricultural Products",
                seo_description: "Leading Egyptian exporter of fresh produce. We provide high-quality onions, oranges, and strawberries to global markets with international standards.",
                hero_title1: "Freshness",
                hero_title2: "From Egypt",
                hero_title3: "To The World.",
                global_partner: "Global Export Partner",
                hero_desc: "ZAYAT Export delivers premium agricultural products with a commitment to quality.",
                btn_products: "Explore Products",
                btn_contact: "Contact Us",
                stats: { tons: "Exported Tons", markets: "Global Markets", certs: "Quality Certs", exp: "Years Exp." },
                harvest: { title1: "Our Seasonal", title2: "Harvest", desc: "Hand-picked quality from Egyptian farms.", view_all: "View All Products" },
                products: { onion: "Red Onions", orange: "Valencia Orange", strawberry: "Fresh Strawberries", veg: "Vegetables", fruit: "Fruits", berry: "Berries" },
                why: { title1: "Why Partners Trust", title2: "ZAYAT", standards: "Global Standards", standards_d: "We strictly follow Global G.A.P and international regulations.", direct: "Direct From Farms", direct_d: "Eliminating middlemen to ensure the best price and freshness.", logistics: "Fast Logistics", logistics_d: "Temperature-controlled shipping to preserve maximum quality." },
                cta: { title: "Ready to start a global partnership?", desc: "Request a customized quote for your market needs today.", btn: "Send Inquiry Now" }
            },
            about: {
                hero: {
                    seo_title: "About Us | Zayat Export Story & Values",
                    seo_description: "Discover Zayat Export's journey in bringing premium Egyptian produce to the world. Our commitment to quality, sustainability, and global standards.",
                    badge: "Our Story",
                    title1: "Roots in",
                    title2: "Egyptian Soil",
                    desc1: "Al-Zayyat Export is more than just a company; it is a bridge connecting Egypt’s rich agricultural heritage with the global market's demand for premium quality.",
                    desc2: "Founded on principles of integrity and excellence, we specialize in sourcing the finest fruits and vegetables directly from our local farms."
                },
                stats: { tons: "Tons Exported", markets: "Global Markets", farms: "Partner Farms", exp: "Years of Experience" },
                values: {
                    title: "Our Values",
                    desc: "What makes Al-Zayyat the preferred partner for international importers.",
                    v1_title: "Pure Quality",
                    v1_desc: "Rigorous testing from soil to shipment to ensure 100% pesticide-free products.",
                    v2_title: "Fair Trade",
                    v2_desc: "Empowering local farmers with fair pricing and sustainable agricultural training."
                },
                process: {
                    title: "How We Work",
                    desc: "From the rich Nile Delta to international ports, we control every detail.",
                    s1_title: "Sourcing",
                    s1_desc: "Selecting high-tier farms that follow strictly organic standards.",
                    s2_title: "Processing",
                    s2_desc: "Precise sorting and cooling using the latest technologies.",
                    s3_title: "Logistics",
                    s3_desc: "Fast and secure shipping to ensure maximum freshness."
                },
                certs: {
                    title1: "Certified",
                    title2: "Excellence",
                    desc: "Ensuring safety and quality in every shipment through international certifications."
                },
                cta: {
                    title: "Ready to export the best of Egypt?",
                    btn1: "Start Partnership",
                    btn2: "Company Profile (PDF)"
                }
            },
            products: {
                seo_title: "Our Products | High-Quality Egyptian Fruits & Vegetables",
                seo_description: "Explore our range of fresh and IQF frozen Egyptian produce. Premium onions, oranges, strawberries, and pomegranates exported worldwide.",
            },
            contact: {
                badge: "Contact Us",
                title_grow: "Let's Grow",
                title_together: "Together.",
                subtitle: "Ready for premium Egyptian exports? Reach out and we'll get back to you within 24 hours.",
                seo_title: "Contact Us | Zayat Export - Premium Produce",
                seo_description: "Get in touch with Zayat Export for the finest Egyptian onions, oranges, and fresh fruits exported globally.",
                form: {
                    name_label: "Full Name",
                    name_placeholder: "Your Name",
                    email_label: "Email",
                    email_placeholder: "email@company.com",
                    msg_label: "Message",
                    msg_placeholder: "How can we help you?",
                    send_btn: "Send Message"
                },
                info: {
                    phone: "Phone",
                    email: "Email",
                    whatsapp: "WHATSAPP DIRECT",
                    address: "Alexandria Desert Road, Giza, Egypt."
                }
            },
            footer: {
                description: "Leaders in exporting the finest Egyptian crops. Quality, freshness, and global reach.",
                quick_links: "Quick Links",
                key_exports: "Key Exports",
                contact_us: "Contact Us",
                links: ["Home", "About Us", "Our Products", "Contact Us"],
                exports: ["Fresh Onions", "Valencia Oranges", "Strawberries", "Potatoes"],
                rights: "All rights reserved."
            }
        }
    },
    ar: {
        translation: {
            nav: {
                home: "الرئيسية",
                about: "من نحن",
                products: "منتجاتنا",
                contact: "اتصل بنا",
                menu_title: "قائمة الزيات",
                select_lang: "اختر اللغة",
                footer_tag: "تصدير فاخر"
            },
            whatsapp: {
                sub: "استفسار مباشر",
                main: "تواصل عبر واتساب",
                support: "دعم الزيات"
            },
            home: {
                seo_title: "شركة الزيات للتصدير | أجود المحاصيل الزراعية المصرية",
                seo_description: "المصدر الرائد للمحاصيل الزراعية المصرية الطازجة. نقدم بصل وبرتقال وفراولة بجودة عالية للأسواق العالمية وفق المعايير الدولية.",
                hero_title1: "نضارة",
                hero_title2: "من مصر",
                hero_title3: "إلى العالم.",
                global_partner: "شريك التصدير العالمي",
                hero_desc: "تقدم شركة الزيات للتصدير منتجات زراعية فاخرة مع التزام تام بأعلى معايير الجودة.",
                btn_products: "اكتشف منتجاتنا",
                btn_contact: "اتصل بنا",
                stats: { tons: "طن مُصدر", markets: "سوق عالمي", certs: "شهادة جودة", exp: "سنوات خبرة" },
                harvest: { title1: "حصادنا", title2: "الموسمي", desc: "جودة مختارة بعناية من المزارع المصرية.", view_all: "عرض كل المنتجات" },
                products: { onion: "بصل أحمر", orange: "برتقال فالنسيا", strawberry: "فراولة طازجة", veg: "خضروات", fruit: "فواكه", berry: "توتيات" },
                why: { title1: "لماذا يثق الشركاء في", title2: "الزيات؟", standards: "معايير عالمية", standards_d: "نتبع بدقة معايير Global G.A.P واللوائح الدولية.", direct: "من المزارع مباشرة", direct_d: "إلغاء الوسطاء لضمان أفضل سعر وأقصى نضارة.", logistics: "خدمات لوجستية", logistics_d: "شحن مبرد للحفاظ على جودة المنتجات العالية." },
                cta: { title: "هل أنت جاهز لبدء شراكة عالمية؟", desc: "اطلب عرض سعر مخصص لاحتياجات سوقك اليوم.", btn: "أرسل استفسارك الآن" }
            },
            about: {
                hero: {
                    seo_title: "من نحن | شركة الزيات للتصدير الزراعي",
                    seo_description: "تعرف على رحلة شركة الزيات في تصدير أفضل المحاصيل المصرية للعالم. نلتزم بأعلى معايير الجودة والاستدامة في الزراعة والتوريد.",
                    badge: "قصتنا",
                    title1: "جذورنا في",
                    title2: "الأرض المصرية",
                    desc1: "شركة الزيات للتصدير ليست مجرد شركة؛ بل هي جسر يربط بين التراث الزراعي الغني لمصر ومتطلبات السوق العالمية للجودة الفائقة.",
                    desc2: "تأسست شركتنا على مبادئ النزاهة والتميز، ونحن متخصصون في توريد أجود أنواع الفاكهة والخضروات مباشرة من مزارعنا المحلية."
                },
                stats: { tons: "طن مُصدر", markets: "سوق عالمي", farms: "مزرعة شريكة", exp: "سنوات خبرة" },
                values: {
                    title: "قيمنا",
                    desc: "ما يجعل الزيات الشريك المفضل للمستوردين العالميين.",
                    v1_title: "جودة نقية",
                    v1_desc: "اختبارات صارمة من التربة إلى الشحن لضمان منتجات خالية من المبيدات بنسبة 100%.",
                    v2_title: "تجارة عادلة",
                    v2_desc: "تمكين المزارعين المحليين بأسعار عادلة وتدريبات زراعية مستدامة."
                },
                process: {
                    title: "كيف نعمل",
                    desc: "من دلتا النيل الغنية إلى الموانئ الدولية، نتحكم في كل التفاصيل.",
                    s1_title: "التوريد",
                    s1_desc: "اختيار المزارع رفيعة المستوى التي تتبع المعايير العضوية فقط.",
                    s2_title: "المعالجة",
                    s2_desc: "فرز وتبريد دقيق باستخدام أحدث التقنيات.",
                    s3_title: "الخدمات اللوجستية",
                    s3_desc: "شحن سريع وآمن لضمان أقصى درجات النضارة."
                },
                certs: {
                    title1: "امتياز",
                    title2: "مُعتمد",
                    desc: "ضمان السلامة والجودة في كل شحنة عبر الشهادات الدولية."
                },
                cta: {
                    title: "جاهز لتصدير أفضل ما في مصر؟",
                    btn1: "ابدأ الشراكة",
                    btn2: "الملف التعريفي (PDF)"
                }
            },
            products: {
                seo_title: "منتجاتنا | تصدير الخضروات والفواكه المصرية عالية الجودة",
                seo_description: "تصفح قائمة منتجاتنا من المحاصيل المصرية الطازجة والمجمدة. نوفر أفضل أنواع البصل، البرتقال، الفراولة، والرمان المطابق للمواصفات الأوروبية.",
            },
            contact: {
                badge: "تواصل معنا",
                title_grow: "لنبني مستقبلاً",
                title_together: "زراعياً معاً.",
                subtitle: "هل أنت مستعد لأجود الصادرات المصرية؟ تواصل معنا وسنقوم بالرد عليك في غضون 24 ساعة.",
                seo_title: "اتصل بنا | شركة الزيات للتصدير الزراعي",
                seo_description: "تواصل مع شركة الزيات لتصدير أجود المحاصيل الزراعية المصرية من بصل وبرتقال وفواكه إلى جميع أنحاء العالم.",
                form: {
                    name_label: "الاسم الكامل",
                    name_placeholder: "اسمك الكريم",
                    email_label: "البريد الإلكتروني",
                    email_placeholder: "email@company.com",
                    msg_label: "رسالتك",
                    msg_placeholder: "كيف يمكننا مساعدتك؟",
                    send_btn: "إرسال الرسالة"
                },
                info: {
                    phone: "الهاتف",
                    email: "الإيميل",
                    whatsapp: "تواصل عبر واتساب",
                    address: "طريق الإسكندرية الصحراوي، الجيزة، مصر."
                }
            },
            footer: {
                description: "رائدون في تصدير الأجود من المحاصيل المصرية. جودة، نضارة، وانتشار عالمي.",
                quick_links: "روابط سريعة",
                key_exports: "أهم الصادرات",
                contact_us: "تواصل معنا",
                links: ["الرئيسية", "عن الشركة", "منتجاتنا", "اتصل بنا"],
                exports: ["البصل الطازج", "برتقال فالنسيا", "الفراولة", "البطاطس"],
                rights: "جميع الحقوق محفوظة."
            }
        }
    },
    it: {
        translation: {
            nav: {
                home: "Home",
                about: "Chi Siamo",
                products: "Prodotti",
                contact: "Contatti",
                menu_title: "MENU ZAYAT",
                select_lang: "Seleziona Lingua",
                footer_tag: "Esportazione Premium"
            },
            whatsapp: {
                sub: "Richiesta Diretta",
                main: "Chatta su WhatsApp",
                support: "Supporto Zayat"
            },
            home: {
                seo_title: "Zayat Export | Prodotti Agricoli Egiziani di Qualità",
                seo_description: "Leader nell'esportazione di prodotti freschi egiziani. Forniamo cipolle, arance e fragole di alta qualità ai mercati globali.",
                hero_title1: "Freschezza",
                hero_title2: "dall'Egitto",
                hero_title3: "al Mondo.",
                global_partner: "Il tuo partner globale per l'esportazione",
                hero_desc: "Al-Zayyat Export offre prodotti agricoli premium con un impegno totale verso i più alti standard di qualità.",
                btn_products: "Scopri i nostri prodotti",
                btn_contact: "Contattaci",
                stats: { tons: "Tonnellate Esportate", markets: "Mercati Globali", certs: "Certificazioni di Qualità", exp: "Anni di Esperienza" },
                harvest: { title1: "Il Nostro Raccolto", title2: "Stagionale", desc: "Qualità selezionata con cura dalle migliori aziende agricole egiziane.", view_all: "Vedi tutti i prodotti" },
                products: { onion: "Cipolla Rossa", orange: "Arancia Valencia", strawberry: "Fragole Fresche", veg: "Verdura", fruit: "Frutta", berry: "Piccoli Frutti" },
                why: { title1: "Perché i partner scelgono", title2: "Al-Zayyat?", standards: "Standard Internazionali", standards_d: "Seguiamo rigorosamente gli standard Global G.A.P. e le normative internazionali.", direct: "Direttamente dai Campi", direct_d: "Eliminiamo gli intermediari per garantire il miglior prezzo e la massima freschezza.", logistics: "Servizi Logistici", logistics_d: "Spedizioni refrigerate per preservare l'alta qualità dei prodotti." },
                cta: { title: "Pronto per iniziare una partnership globale?", desc: "Richiedi oggi un preventivo personalizzato per le esigenze del tuo mercato.", btn: "Invia la tua richiesta ora" }
            },
            about: {
                hero: {
                    seo_title: "Chi Siamo | La Storia di Zayat Export",
                    seo_description: "Scopri il percorso di Zayat Export nel portare i migliori prodotti agricoli egiziani nel mondo. Il nostro impegno per la qualità e la sostenibilità.",
                    badge: "La Nostra Storia",
                    title1: "Radici nella",
                    title2: "Terra Egiziana",
                    desc1: "Al-Zayyat Export non è solo un'azienda; è un ponte che collega il ricco patrimonio agricolo dell'Egitto con le esigenze di alta qualità del mercato globale.",
                    desc2: "Fondata sui principi di integrità ed eccellenza, siamo specializzati nella fornitura dei migliori frutti e ortaggi direttamente dalle nostre aziende agricole locali."
                },
                stats: { tons: "Tonnellate Esportate", markets: "Mercati Globali", farms: "Aziende Agricole Partner", exp: "Anni di Esperienza" },
                values: {
                    title: "I Nostri Valori",
                    desc: "Cò che rende Al-Zayyat il partner preferito dagli importatori internazionali.",
                    v1_title: "Qualità Pura",
                    v1_desc: "Test rigorosi dal suolo alla spedizione per garantire prodotti privi di pesticidi al 100%.",
                    v2_title: "Commercio Equo",
                    v2_desc: "Sosteniamo gli agricoltori locali con prezzi equi e formazione agricola sostenibile."
                },
                process: {
                    title: "Come Lavoriamo",
                    desc: "Dal ricco Delta del Nilo ai porti internazionali, controlliamo ogni dettaglio.",
                    s1_title: "Approvvigionamento",
                    s1_desc: "Selezione di aziende agricole di alto livello che seguono solo standard biologici.",
                    s2_title: "Lavorazione",
                    s2_desc: "Cernita e raffreddamento precisi utilizzando le ultime tecnologie.",
                    s3_title: "Logistica",
                    s3_desc: "Spedizioni rapide e sicure per garantire il massimo grado di freschezza."
                },
                certs: {
                    title1: "Eccellenza",
                    title2: "Certificata",
                    desc: "Garantiamo sicurezza e qualità in ogni spedizione attraverso certificazioni internazionali."
                },
                cta: {
                    title: "Pronto a esportare il meglio dell'Egitto?",
                    btn1: "Inizia la Partnership",
                    btn2: "Profilo Aziendale (PDF)"
                }
            },
            products: {
                seo_title: "I Nostri Prodotti | Esportazione di Frutta e Verdura Egiziana",
                seo_description: "Scopri la nostra gamma di prodotti egiziani freschi e surgelati IQF. Cipolle, arance e fragole di alta qualità esportate in tutto il mondo.",
            },
            contact: {
                badge: "Contattaci",
                title_grow: "Cresciamo",
                title_together: "Insieme.",
                subtitle: "Pronto per le eccellenze dell’export egiziano? Contattaci e ti risponderemo entro 24 ore.",
                seo_title: "Contattaci | Zayat Export - Prodotti Egiziani",
                seo_description: "Contatta Zayat Export per le migliori cipolle, arance e frutta fresca egiziana esportata in tutto il mondo.",
                form: {
                    name_label: "Nome Completo",
                    name_placeholder: "Il tuo nome",
                    email_label: "Email",
                    email_placeholder: "email@azienda.it",
                    msg_label: "Messaggio",
                    msg_placeholder: "Come possiamo aiutarti?",
                    send_btn: "Invia Messaggio"
                },
                info: {
                    phone: "Telefono",
                    email: "Email",
                    whatsapp: "WHATSAPP DIRETTO",
                    address: "Strada Deserto Alessandria, Giza, Egitto."
                }
            },
            footer: {
                description: "Leader nell'esportazione delle migliori colture egiziane. Qualità, freschezza e portata globale.",
                quick_links: "Link Rapidi",
                key_exports: "Principali Esportazioni",
                contact_us: "Contattaci",
                links: ["Home", "Chi Siamo", "Prodotti", "Contatti"],
                exports: ["Cipolle Fresche", "Arance Valencia", "Fragole", "Patate"],
                rights: "Tutti i diritti riservati."
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        // بنخلي الكود صغير عشان يتوافق مع "ar", "en", "it"
        lng: localStorage.getItem('app_lang') || 'en',
        fallbackLng: 'en',
        interpolation: { escapeValue: false }
    });

export default i18n;