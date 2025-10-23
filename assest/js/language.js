/*
 * ملف إدارة اللغة - Language Management
 * يدعم التبديل بين العربية والإنجليزية
 */

// كائن يحتوي على جميع الترجمات
window.translations = {
    ar: {
        // شريط التنقل
        'navbar-brand': 'دليل فعاليات المدينة',
        'nav-home': 'الرئيسية',
        'nav-events': 'كل الفعاليات',
        'nav-about': 'عن الدليل',
        'nav-contact': 'اتصل بنا',
        'lang-toggle': 'EN',
        'dark-toggle': 'تبديل الوضع',

        // الصفحة الرئيسية
        'page-title-home': 'الرئيسية - دليل فعاليات المدينة',
        'carousel-title-1': 'مهرجان الموسيقى الدولي',
        'carousel-desc-1': 'انضموا إلينا في احتفالية فنية تجمع',
        'carousel-title-2': 'معرض الفن الحديث',
        'carousel-desc-2': 'اكتشف أعمالاً فنية مبتكرة لفنانين صاعدين.',
        'carousel-title-3': 'ماراثون المدينة السنوي',
        'carousel-desc-3': 'شارك في أكبر حدث رياضي في المدينة لجميع الأعمار.',
        'browse-categories': 'تصفح حسب الفئة',
        'btn-all': 'الكل',
        'btn-sports': 'رياضة',
        'btn-culture': 'ثقافة',
        'btn-music': 'موسيقى',
        'btn-family': 'عائلي',
        'latest-events': 'أحدث الفعاليات',
        'event-photography': 'ورشة عمل التصوير الفوتوغرافي',
        'event-photography-desc': 'تعلم أساسيات التصوير مع مصورين محترفين.',
        'event-food': 'مهرجان الطعام المحلي',
        'event-food-desc': 'تذوق أشهى المأكولات من مطابخ متنوعة.',
        'event-ai': 'ندوة عن الذكاء الاصطناعي',
        'event-ai-desc': 'استكشف مستقبل التكنولوجيا وتطبيقاتها.',
        'date': 'التاريخ',
        'details': 'تفاصيل',

        // صفحة الفعاليات
        'page-title-events': 'كل الفعاليات - دليل فعاليات المدينة',
        'explore-events': 'استكشف كل الفعاليات',
        'explore-events-subtitle': 'ابحث وصنّف الفعاليات القادمة في المدينة.',
        'search-placeholder': 'ابحث عن فعالية...',
        'search-label': 'البحث',
        'category-label': 'التصنيف',
        'date-label': 'التاريخ',
        'location-label': 'الموقع',
        'all-categories': 'كل التصنيفات',
        'all-dates': 'كل التواريخ',
        'all-locations': 'كل المواقع',
        'this-month': 'هذا الشهر',
        'next-month': 'الشهر القادم',
        'this-year': 'هذا العام',
        'clear-filters': 'مسح الفلاتر',
        'apply-filter': 'تطبيق الفلاتر',
        'category-sports': 'رياضة',
        'category-culture': 'ثقافة',
        'category-music': 'موسيقى',
        'category-family': 'عائلي',
        'apply-filter': 'تطبيق',
        'no-results': 'لا توجد نتائج',
        'no-results-desc': 'لم يتم العثور على فعاليات تطابق معايير البحث الحالية.',

        // صفحة عن الدليل
        'page-title-about': 'عن الدليل - دليل فعاليات المدينة',
        'about-title': 'عن دليل فعاليات المدينة',
        'about-subtitle': 'كل ما تحتاج معرفته عن مشروعنا ورؤيتنا.',
        'vision-mission': 'الرؤية والرسالة',
        'vision': 'رؤيتنا:',
        'vision-text': 'أن نكون المنصة الأولى والموثوقة لاكتشاف الفعاليات المحلية والتفاعل معها، مما يساهم في إثراء الحياة الاجتماعية والثقافية في المدينة.',
        'mission': 'رسالتنا:',
        'mission-text': 'توفير دليل شامل، سهل الاستخدام، ومحدّث باستمرار للفعاليات، مع التركيز على تقديم تجربة مستخدم ممتازة ودعم منظمي الفعاليات.',
        'team': 'فريق العمل',
        'team-title': 'فريق العمل',
        'team-subtitle': 'الطلاب المشاركون في تطوير هذا المشروع',
        'team-member-1': 'محمد حسام غنام',
        'team-id-1': 'ID: #286718',
        'team-role-1': 'مطور الواجهة الأمامية',
        'team-member-2': 'عدنان عاشور',
        'team-id-2': 'ID: #123456',
        'team-role-2': 'مطور الواجهة الخلفية',
        'policies': 'سياسات الموقع',
        'policy-events': 'سياسة نشر الفعاليات',
        'policy-events-desc': 'نرحب بجميع الفعاليات التي تساهم في إثراء المجتمع. يجب أن تكون معلومات الفعالية كاملة وواضحة، مع تحديد التاريخ والمكان والتفاصيل المهمة.',
        'policy-standards': 'معايير القبول',
        'policy-standards-desc': 'يحتفظ فريق الموقع بالحق في مراجعة ورفض أي فعالية لا تتوافق مع معاييرنا، مثل الفعاليات التي تحتوي على محتوى مخالف أو معلومات مضللة.',

        // صفحة اتصل بنا
        'page-title-contact': 'اتصل بنا - دليل فعاليات المدينة',
        'contact-title': 'تواصل معنا',
        'contact-subtitle': 'نرحب بأسئلتكم واقتراحاتكم. يمكنكم استخدام النموذج أدناه أو معلومات التواصل المباشرة.',
        'send-message-title': 'أرسل لنا رسالة',
        'contact-info-title': 'معلومات التواصل',
        'send-message': 'أرسل لنا رسالة',
        'full-name': 'الاسم الكامل',
        'email': 'البريد الإلكتروني',
        'subject': 'الموضوع',
        'message': 'الرسالة',
        'send': 'إرسال الرسالة',
        'contact-info': 'معلومات التواصل',
        'phone': 'الهاتف :',
        'address': 'العنوان :',
        'address-text': 'سوريا - دمشق - كفرسوسة',

        // صفحة تفاصيل الفعالية
        'page-title-event': 'تفاصيل الفعالية - دليل فعاليات المدينة',
        'event-details': 'تفاصيل الفعالية',
        'full-description': 'الوصف الكامل',
        'gallery': 'معرض الصور',
        'related-events': 'فعاليات ذات صلة',
        'location': 'الموقع',
        'actions': 'الإجراءات',
        'book-place': 'حجز مكان (وهمي)',
        'add-calendar': 'إضافة إلى التقويم',
        'share': 'مشاركة',
        'no-related': 'لا توجد فعاليات ذات صلة.',
        'booking-modal-text': 'هذه نافذة حجز وهمية.',
        'ticket-count': 'عدد التذاكر',
        'close': 'إغلاق',
        'confirm-booking': 'تأكيد الحجز',

        // التذييل
        'project-participants': 'المشاركون في المشروع',
        'copyright': '© 2025 - دليل فعاليات المدينة',

        // التذييل الجديد
        'footer-brand-name': 'دليل فعاليات سوريا',
        'footer-description': 'نقدم أبرز وأهم الفعاليات التي تقام في سوريا مع إمكانية الحجز فورياً من خلال الموقع.',
        'footer-quick-links': 'روابط سريعة',
        'footer-get-in-touch': 'تواصل معنا',
        'footer-address': 'سوريا - دمشق - كفرسوسة',
        'footer-email': 'support@activtesyria.com',
        'footer-phone': '+1 (555) 123-4567',
        'footer-copyright-text': '© 2025 دليل فعاليات سوريا. جميع الحقوق محفوظة. | تصميم: محمد حسام و محمد عدنان',

        // رسائل التحقق
        'validation-name': 'الرجاء إدخال اسمك.',
        'validation-email': 'الرجاء إدخال بريد إلكتروني صحيح.',
        'validation-subject': 'الرجاء إدخال موضوع الرسالة.',
        'validation-message': 'الرجاء كتابة رسالتك.',
        'form-success': 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.',
        'form-error': 'الرجاء ملء جميع الحقول المطلوبة بشكل صحيح.',
        'booking-success': 'تم تأكيد حجزك الوهمي بنجاح!',

        // بيانات الفعاليات
        'event-poetry': 'أمسية شعرية',
        'event-poetry-desc': 'استمتع بأجمل القصائد مع نخبة من الشعراء المحليين.',
        'event-sculpture': 'معرض النحت المعاصر',
        'event-sculpture-desc': 'أعمال فنية ثلاثية الأبعاد تجسد الإبداع.',
        'event-marathon': 'ماراثون المدينة',
        'event-marathon-desc': 'شارك في السباق السنوي لتعزيز اللياقة البدنية.',
        'event-conference': 'مؤتمر المطورين',
        'event-conference-desc': 'آخر التطورات في عالم البرمجة والتقنية.',
        'event-film': 'مهرجان الأفلام القصيرة',
        'event-film-desc': 'عروض لأفضل الأفلام القصيرة من إنتاج محلي وعالمي.',
        'event-chess': 'بطولة الشطرنج المفتوحة',
        'event-chess-desc': 'منافسة قوية بين أفضل لاعبي الشطرنج.',
        'event-concert': 'حفلة موسيقية',
        'event-concert-desc': 'استمتع بأجمل الألحان والأغاني مع أفضل الفنانين.',
        'event-festival': 'مهرجان موسيقي',
        'event-festival-desc': 'احتفالية موسيقية تجمع بين مختلف أنواع الموسيقى.',
        'event-family-day': 'يوم عائلي',
        'event-family-day-desc': 'فعالية ممتعة للعائلات مع أنشطة متنوعة للجميع.',
        'event-children': 'فعاليات للأطفال',
        'event-children-desc': 'أنشطة تعليمية وترفيهية مصممة خصيصاً للأطفال.',
        'location-cultural': 'المركز الثقافي',
        'location-gallery': 'غاليري الفنون',
        'location-park': 'حديقة المدينة',
        'location-conference': 'قاعة المؤتمرات',
        'location-cinema': 'سينما المدينة',
        'location-club': 'النادي الرياضي',
        'location-concert': 'قاعة الحفلات',
        'location-festival': 'ساحة المهرجان',
        'location-children': 'مركز الأطفال'
    },

    en: {
        // Navigation bar
        'navbar-brand': 'City Events Guide',
        'nav-home': 'Home',
        'nav-events': 'All Events',
        'nav-about': 'About',
        'nav-contact': 'Contact Us',
        'lang-toggle': 'عربي',
        'dark-toggle': 'Toggle Theme',

        // Home page
        'page-title-home': 'Home - City Events Guide',
        'carousel-title-1': 'International Music Festival',
        'carousel-desc-1': 'Join us for an artistic celebration that brings together',
        'carousel-title-2': 'Modern Art Exhibition',
        'carousel-desc-2': 'Discover innovative artworks by emerging artists.',
        'carousel-title-3': 'Annual City Marathon',
        'carousel-desc-3': 'Participate in the biggest sporting event in the city for all ages.',
        'browse-categories': 'Browse by Category',
        'btn-all': 'All',
        'btn-sports': 'Sports',
        'btn-culture': 'Culture',
        'btn-music': 'Music',
        'btn-family': 'Family',
        'latest-events': 'Latest Events',
        'event-photography': 'Photography Workshop',
        'event-photography-desc': 'Learn photography basics with professional photographers.',
        'event-food': 'Local Food Festival',
        'event-food-desc': 'Taste the finest dishes from diverse cuisines.',
        'event-ai': 'Artificial Intelligence Seminar',
        'event-ai-desc': 'Explore the future of technology and its applications.',
        'date': 'Date',
        'details': 'Details',

        // Events page
        'page-title-events': 'All Events - City Events Guide',
        'explore-events': 'Explore All Events',
        'explore-events-subtitle': 'Search and filter upcoming events in the city.',
        'search-placeholder': 'Search for an event...',
        'search-label': 'Search',
        'category-label': 'Category',
        'date-label': 'Date',
        'location-label': 'Location',
        'all-categories': 'All Categories',
        'all-dates': 'All Dates',
        'all-locations': 'All Locations',
        'this-month': 'This Month',
        'next-month': 'Next Month',
        'this-year': 'This Year',
        'clear-filters': 'Clear Filters',
        'apply-filter': 'Apply Filters',
        'category-sports': 'Sports',
        'category-culture': 'Culture',
        'category-music': 'Music',
        'category-family': 'Family',
        'apply-filter': 'Apply',
        'no-results': 'No Results',
        'no-results-desc': 'No events found matching current search criteria.',

        // About page
        'page-title-about': 'About - City Events Guide',
        'about-title': 'About City Events Guide',
        'about-subtitle': 'Everything you need to know about our project and vision.',
        'vision-mission': 'Vision & Mission',
        'vision': 'Our Vision:',
        'vision-text': 'To be the first and trusted platform for discovering local events and interacting with them, contributing to enriching social and cultural life in the city.',
        'mission': 'Our Mission:',
        'mission-text': 'Providing a comprehensive, user-friendly, and continuously updated events guide, focusing on delivering excellent user experience and supporting event organizers.',
        'team': 'Team',
        'team-title': 'Development Team',
        'team-subtitle': 'Students participating in this project development',
        'team-member-1': 'Mohammed Hussam Ghannam',
        'team-id-1': 'ID: #286718',
        'team-role-1': 'Frontend Developer',
        'team-member-2': 'Adnan Ashour',
        'team-id-2': 'ID: #123456',
        'team-role-2': 'Backend Developer',
        'policies': 'Site Policies',
        'policy-events': 'Event Publishing Policy',
        'policy-events-desc': 'We welcome all events that contribute to enriching the community. Event information must be complete and clear, with specified date, location, and important details.',
        'policy-standards': 'Acceptance Standards',
        'policy-standards-desc': 'The site team reserves the right to review and reject any event that does not comply with our standards, such as events containing inappropriate content or misleading information.',

        // Contact page
        'page-title-contact': 'Contact Us - City Events Guide',
        'contact-title': 'Contact Us',
        'contact-subtitle': 'We welcome your questions and suggestions. You can use the form below or direct contact information.',
        'send-message-title': 'Send Us a Message',
        'contact-info-title': 'Contact Information',
        'send-message': 'Send us a message',
        'full-name': 'Full Name',
        'email': 'Email',
        'subject': 'Subject',
        'message': 'Message',
        'send': 'Send Message',
        'contact-info': 'Contact Information',
        'phone': 'Phone :',
        'address': 'Address :',
        'address-text': 'Syria - Damascus - Kafr Sousa',

        // Event details page
        'page-title-event': 'Event Details - City Events Guide',
        'event-details': 'Event Details',
        'full-description': 'Full Description',
        'gallery': 'Photo Gallery',
        'related-events': 'Related Events',
        'location': 'Location',
        'actions': 'Actions',
        'book-place': 'Book Place (Dummy)',
        'add-calendar': 'Add to Calendar',
        'share': 'Share',
        'no-related': 'No related events.',
        'booking-modal-text': 'This is a dummy booking window.',
        'ticket-count': 'Number of Tickets',
        'close': 'Close',
        'confirm-booking': 'Confirm Booking',



        // New Footer
        'footer-brand-name': 'Syria Events Guide',
        'footer-description': 'We present the most prominent and important events held in Syria with the possibility of instant booking through the website.',
        'footer-quick-links': 'Quick Links',
        'footer-get-in-touch': 'Get in Touch',
        'footer-address': 'Syria - Damascus - Kafr Sousa',
        'footer-email': 'support@activtesyria.com',
        'footer-phone': '+1 (555) 123-4567',
        'footer-copyright-text': '© 2025 Syria Events Guide. All Rights Reserved. | Designed by Mohamad Hussam And Mohamad Adnan',

        // Validation messages
        'validation-name': 'Please enter your name.',
        'validation-email': 'Please enter a valid email.',
        'validation-subject': 'Please enter a subject.',
        'validation-message': 'Please write your message.',
        'form-success': 'Your message has been sent successfully. We will contact you soon.',
        'form-error': 'Please fill all required fields correctly.',
        'booking-success': 'Your dummy booking has been confirmed successfully!',

        // Event data
        'event-poetry': 'Poetry Evening',
        'event-poetry-desc': 'Enjoy the most beautiful poems with a selection of local poets.',
        'event-sculpture': 'Contemporary Sculpture Exhibition',
        'event-sculpture-desc': 'Three-dimensional artworks embodying creativity.',
        'event-marathon': 'City Marathon',
        'event-marathon-desc': 'Participate in the annual race to promote physical fitness.',
        'event-conference': 'Developers Conference',
        'event-conference-desc': 'Latest developments in programming and technology.',
        'event-film': 'Short Film Festival',
        'event-film-desc': 'Screenings of the best short films from local and international production.',
        'event-chess': 'Open Chess Championship',
        'event-chess-desc': 'Strong competition between the best chess players.',
        'event-concert': 'Music Concert',
        'event-concert-desc': 'Enjoy the most beautiful melodies and songs with the best artists.',
        'event-festival': 'Music Festival',
        'event-festival-desc': 'A musical celebration bringing together different types of music.',
        'event-family-day': 'Family Day',
        'event-family-day-desc': 'Fun family event with diverse activities for everyone.',
        'event-children': 'Children Activities',
        'event-children-desc': 'Educational and recreational activities designed specifically for children.',
        'location-cultural': 'Cultural Center',
        'location-gallery': 'Arts Gallery',
        'location-park': 'City Park',
        'location-conference': 'Conference Hall',
        'location-cinema': 'City Cinema',
        'location-club': 'Sports Club',
        'location-concert': 'Concert Hall',
        'location-festival': 'Festival Square',
        'location-children': 'Children Center'
    }
};

// متغير لتخزين اللغة الحالية
let currentLanguage = 'ar';

// دالة لتطبيق الترجمة
function applyTranslation(lang) {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (window.translations[lang] && window.translations[lang][key]) {
            element.textContent = window.translations[lang][key];
        }
    });

    // تحديث عنوان الصفحة
    const pageTitle = document.querySelector('title');
    if (pageTitle) {
        const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
        const titleKey = `page-title-${currentPage}`;
        if (window.translations[lang] && window.translations[lang][titleKey]) {
            pageTitle.textContent = window.translations[lang][titleKey];
        }
    }

    // تحديث اتجاه النص
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);

    // تحديث زر تبديل اللغة
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.textContent = lang === 'ar' ? 'EN' : 'عربي';
    }

    // حفظ اللغة المختارة
    localStorage.setItem('selectedLanguage', lang);
    currentLanguage = lang;

    // إعادة عرض الفعاليات إذا كانت الصفحة تحتوي عليها
    if (typeof renderEvents === 'function') {
        renderEvents(window.ALL_EVENTS);
    }

    // إعادة عرض الفعاليات في الصفحة الرئيسية
    if (typeof renderHomeEvents === 'function') {
        const homeCategoryFilter = document.getElementById('homeCategoryFilter');
        const cat = (homeCategoryFilter && homeCategoryFilter.value) || 'all';
        const filtered = window.ALL_EVENTS.filter(ev => {
            const matchesCategory = cat === 'all' || ev.category === cat;
            return matchesCategory;
        });
        renderHomeEvents(filtered);
    }
}

// دالة لتبديل اللغة
function toggleLanguage() {
    const newLang = currentLanguage === 'ar' ? 'en' : 'ar';
    applyTranslation(newLang);
}

// تهيئة اللغة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function () {
    // استعادة اللغة المحفوظة أو استخدام العربية كافتراضي
    const savedLang = localStorage.getItem('selectedLanguage') || 'ar';
    applyTranslation(savedLang);

    // ربط زر تبديل اللغة
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }
});