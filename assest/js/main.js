/*
  ملف JavaScript الرئيسي للمشروع
  - BWP401 - دليل فعاليات المدينة
  - تعليق: تم استخدام دوال مخصصة (showToast, confirmAction) لتجنب استخدام alert/confirm المباشر.
*/

/* بيانات الفعاليات عامة يمكن استخدامها في events.html و event.html */
window.ALL_EVENTS = [
    { id: 1, titleKey: 'event-poetry', category: 'culture', date: '28 أكتوبر 2025', locationKey: 'location-cultural', descriptionKey: 'event-poetry-desc', image: 'https://picsum.photos/seed/event4/1200/600', badgeColor: 'success', gallerySeeds: ['gallery1', 'gallery2', 'gallery3', 'gallery4'] },
    { id: 2, titleKey: 'event-sculpture', category: 'culture', date: '15 نوفمبر 2025', locationKey: 'location-gallery', descriptionKey: 'event-sculpture-desc', image: 'https://picsum.photos/seed/event5/1200/600', badgeColor: 'danger', gallerySeeds: ['g5', 'g6', 'g7', 'g8'] },
    { id: 3, titleKey: 'event-marathon', category: 'sports', date: '01 ديسمبر 2025', locationKey: 'location-park', descriptionKey: 'event-marathon-desc', image: 'https://picsum.photos/seed/event6/1200/600', badgeColor: 'primary', gallerySeeds: ['g9', 'g10', 'g11', 'g12'] },
    { id: 4, titleKey: 'event-conference', category: 'culture', date: '10 يناير 2026', locationKey: 'location-conference', descriptionKey: 'event-conference-desc', image: 'https://picsum.photos/seed/event7/1200/600', badgeColor: 'info', gallerySeeds: ['g13', 'g14', 'g15', 'g16'] },
    { id: 5, titleKey: 'event-film', category: 'culture', date: '22 يناير 2026', locationKey: 'location-cinema', descriptionKey: 'event-film-desc', image: 'https://picsum.photos/seed/event8/1200/600', badgeColor: 'success', gallerySeeds: ['g17', 'g18', 'g19', 'g20'] },
    { id: 6, titleKey: 'event-chess', category: 'sports', date: '05 فبراير 2026', locationKey: 'location-club', descriptionKey: 'event-chess-desc', image: 'https://picsum.photos/seed/event9/1200/600', badgeColor: 'primary', gallerySeeds: ['g21', 'g22', 'g23', 'g24'] },
    { id: 7, titleKey: 'event-concert', category: 'music', date: '12 مارس 2026', locationKey: 'location-concert', descriptionKey: 'event-concert-desc', image: 'https://picsum.photos/seed/event10/1200/600', badgeColor: 'warning', gallerySeeds: ['g25', 'g26', 'g27', 'g28'] },
    { id: 8, titleKey: 'event-festival', category: 'music', date: '25 مارس 2026', locationKey: 'location-festival', descriptionKey: 'event-festival-desc', image: 'https://picsum.photos/seed/event11/1200/600', badgeColor: 'warning', gallerySeeds: ['g29', 'g30', 'g31', 'g32'] },
    { id: 9, titleKey: 'event-family-day', category: 'family', date: '08 أبريل 2026', locationKey: 'location-park', descriptionKey: 'event-family-day-desc', image: 'https://picsum.photos/seed/event12/1200/600', badgeColor: 'info', gallerySeeds: ['g33', 'g34', 'g35', 'g36'] },
    { id: 10, titleKey: 'event-children', category: 'family', date: '20 أبريل 2026', locationKey: 'location-children', descriptionKey: 'event-children-desc', image: 'https://picsum.photos/seed/event13/1200/600', badgeColor: 'info', gallerySeeds: ['g37', 'g38', 'g39', 'g40'] }
];

// دالة للحصول على النص المترجم
function getTranslatedText(key, lang = currentLanguage) {
    if (window.translations && window.translations[lang] && window.translations[lang][key]) {
        return window.translations[lang][key];
    }
    return key; // إرجاع المفتاح إذا لم توجد الترجمة
}

document.addEventListener('DOMContentLoaded', () => {

    // --- مكونات مشتركة ---

    // 1. تفعيل الوضع الداكن (Dark Mode) - Bonus
    const darkToggle = document.getElementById('darkToggle');
    const body = document.body;

    // استعادة الوضع من localStorage
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
    }

    darkToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        // حفظ التفضيل في localStorage
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
        } else {
            localStorage.removeItem('darkMode');
        }
    });

    // 2. زر الصعود للأعلى (Scroll-to-top) - Bonus
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    window.onscroll = () => {
        if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }
    };
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- منطق صفحة اتصل بنا ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            event.stopPropagation(); // نوقف الانتشار في كل الحالات

            if (!contactForm.checkValidity()) {
                // إذا كان النموذج غير صالح، أظهر رسائل التحقق
                showToast(getTranslatedText('form-error'), 'danger');
            } else {
                // إذا كان النموذج صالحًا
                // في مشروع حقيقي، هنا يتم إرسال البيانات للخادم
                showToast(getTranslatedText('form-success'), 'success');
                contactForm.reset(); // أعد تعيين الحقول
                contactForm.classList.remove('was-validated'); // أزل صنف التحقق لمنع ظهور الرسائل
                return; // اخرج من الدالة لتجنب إضافة الصنف مرة أخرى
            }

            contactForm.classList.add('was-validated'); // أضف صنف التحقق فقط في حالة الفشل
        });
    }

    // --- منطق صفحة الفعاليات في الصفحة الرئيسية ---
    
    // منطق قسم "تصفح حسب الفئة"
    const categoryEventsListContainer = document.getElementById('categoryEventsList');
    if (categoryEventsListContainer) {
        const allEvents = window.ALL_EVENTS;
        let currentCategory = 'all'; // متغير لتتبع التصنيف الحالي

        function renderCategoryEvents(events) {
            categoryEventsListContainer.innerHTML = '';

            if (!events || events.length === 0) {
                categoryEventsListContainer.innerHTML = '<div class="col-12"><div class="alert alert-info text-center">لا توجد فعاليات في هذا التصنيف.</div></div>';
                return;
            }

            // عرض جميع الفعاليات في قسم التصنيفات
            events.forEach(ev => {
                const card = `
                    <div class="col">
                        <div class="card h-100 shadow-sm card-event">
                            <img src="${ev.image}" class="card-img-top" alt="${getTranslatedText(ev.titleKey)}">
                            <div class="card-body d-flex flex-column">
                                <span class="badge bg-${ev.badgeColor} mb-2 align-self-start">${getTranslatedText('category-' + ev.category)}</span>
                                <h5 class="card-title">${getTranslatedText(ev.titleKey)}</h5>
                                <p class="card-text">${getTranslatedText(ev.descriptionKey)}</p>
                                <div class="mt-auto">
                                    <small class="text-muted d-block mb-2">${getTranslatedText('location')}: ${getTranslatedText(ev.locationKey)} | ${getTranslatedText('date')}: ${ev.date}</small>
                                    <a href="event.html?id=${ev.id}" class="btn btn-sm btn-outline-primary">${getTranslatedText('details')}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                categoryEventsListContainer.insertAdjacentHTML('beforeend', card);
            });
        }

        function applyCategoryFilters(category = 'all') {
            currentCategory = category;
            
            const filtered = allEvents.filter(ev => {
                const matchesCategory = category === 'all' || ev.category === category;
                return matchesCategory;
            });

            renderCategoryEvents(filtered);
            
            // تحديث حالة الأزرار
            updateCategoryButtons(category);
        }

        function updateCategoryButtons(activeCategory) {
            const categoryButtons = document.querySelectorAll('.category-filter-btn');
            categoryButtons.forEach(btn => {
                const btnCategory = btn.getAttribute('data-category');
                if (btnCategory === activeCategory) {
                    btn.classList.remove('btn-outline-primary');
                    btn.classList.add('btn-primary');
                } else {
                    btn.classList.remove('btn-primary');
                    btn.classList.add('btn-outline-primary');
                }
            });
        }

        // ربط الأحداث لأزرار التصنيفات السريعة
        const categoryButtons = document.querySelectorAll('.category-filter-btn');
        categoryButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.getAttribute('data-category');
                applyCategoryFilters(category);
            });
        });

        // عرض أولي لجميع الفعاليات
        renderCategoryEvents(allEvents);
    }

    // منطق قسم "أحدث الفعاليات"
    const homeEventsListContainer = document.getElementById('homeEventsList');
    if (homeEventsListContainer) {
        const allEvents = window.ALL_EVENTS;

        function renderLatestEvents() {
            homeEventsListContainer.innerHTML = '';

            // عرض أحدث 6 فعاليات فقط (بدون تصفية)
            const latestEvents = allEvents.slice(0, 6);
            
            latestEvents.forEach(ev => {
                const card = `
                    <div class="col">
                        <div class="card h-100 shadow-sm card-event">
                            <img src="${ev.image}" class="card-img-top" alt="${getTranslatedText(ev.titleKey)}">
                            <div class="card-body d-flex flex-column">
                                <span class="badge bg-${ev.badgeColor} mb-2 align-self-start">${getTranslatedText('category-' + ev.category)}</span>
                                <h5 class="card-title">${getTranslatedText(ev.titleKey)}</h5>
                                <p class="card-text">${getTranslatedText(ev.descriptionKey)}</p>
                                <div class="mt-auto">
                                    <small class="text-muted d-block mb-2">${getTranslatedText('location')}: ${getTranslatedText(ev.locationKey)} | ${getTranslatedText('date')}: ${ev.date}</small>
                                    <a href="event.html?id=${ev.id}" class="btn btn-sm btn-outline-primary">${getTranslatedText('details')}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                homeEventsListContainer.insertAdjacentHTML('beforeend', card);
            });
        }

        // عرض أحدث الفعاليات
        renderLatestEvents();
    }

    // --- منطق صفحة الفعاليات ---
    const eventsListContainer = document.getElementById('eventsList');
    const noResults = document.getElementById('noResults');
    if (eventsListContainer) {
        // استخدم المصفوفة العامة window.ALL_EVENTS بدلاً من تعريف محلي
        const allEvents = window.ALL_EVENTS;

        function renderEvents(events) {
            // إفراغ الحاوية وإخفاء رسالة "لا نتائج"
            eventsListContainer.innerHTML = '';
            if (noResults) noResults.style.display = 'none';

            if (!events || events.length === 0) {
                if (noResults) noResults.style.display = 'block';
                return;
            }

            events.forEach(ev => {
                const card = `
                    <div class="col">
                        <div class="card h-100 shadow-sm card-event">
                            <img src="${ev.image}" class="card-img-top" alt="${getTranslatedText(ev.titleKey)}">
                            <div class="card-body d-flex flex-column">
                                <span class="badge bg-${ev.badgeColor} mb-2 align-self-start">${getTranslatedText('category-' + ev.category)}</span>
                                <h5 class="card-title">${getTranslatedText(ev.titleKey)}</h5>
                                <p class="card-text">${getTranslatedText(ev.descriptionKey)}</p>
                                <div class="mt-auto">
                                    <small class="text-muted d-block mb-2">${getTranslatedText('location')}: ${getTranslatedText(ev.locationKey)} | ${getTranslatedText('date')}: ${ev.date}</small>
                                    <a href="event.html?id=${ev.id}" class="btn btn-sm btn-outline-primary">${getTranslatedText('details')}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                eventsListContainer.insertAdjacentHTML('beforeend', card);
            });
        }

        function applyFilters() {
            const searchInput = document.getElementById('searchInput');
            const categoryFilter = document.getElementById('categoryFilter');
            const dateFilter = document.getElementById('dateFilter');
            const locationFilter = document.getElementById('locationFilter');
            
            const term = (searchInput && searchInput.value || '').toLowerCase().trim();
            const cat = (categoryFilter && categoryFilter.value) || 'all';
            const dateFilterValue = (dateFilter && dateFilter.value) || 'all';
            const locationFilterValue = (locationFilter && locationFilter.value) || 'all';

            const filtered = allEvents.filter(ev => {
                const title = getTranslatedText(ev.titleKey).toLowerCase();
                const description = getTranslatedText(ev.descriptionKey).toLowerCase();
                const location = getTranslatedText(ev.locationKey).toLowerCase();
                
                // فلترة البحث النصي
                const matchesSearch = !term || title.includes(term) || description.includes(term) || location.includes(term);
                
                // فلترة التصنيف
                const matchesCategory = cat === 'all' || ev.category === cat;
                
                // فلترة التاريخ
                const matchesDate = matchesDateFilter(ev.date, dateFilterValue);
                
                // فلترة الموقع
                const matchesLocation = locationFilterValue === 'all' || ev.locationKey === locationFilterValue;
                
                return matchesSearch && matchesCategory && matchesDate && matchesLocation;
            });

            renderEvents(filtered);
        }

        function matchesDateFilter(eventDate, filterValue) {
            if (filterValue === 'all') return true;
            
            const now = new Date();
            const eventDateObj = parseArabicDate(eventDate);
            
            switch (filterValue) {
                case 'this-month':
                    return eventDateObj.getMonth() === now.getMonth() && 
                           eventDateObj.getFullYear() === now.getFullYear();
                case 'next-month':
                    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1);
                    return eventDateObj.getMonth() === nextMonth.getMonth() && 
                           eventDateObj.getFullYear() === nextMonth.getFullYear();
                case 'this-year':
                    return eventDateObj.getFullYear() === now.getFullYear();
                default:
                    return true;
            }
        }

        function parseArabicDate(dateString) {
            // تحويل التاريخ العربي إلى كائن Date
            const months = {
                'يناير': 0, 'فبراير': 1, 'مارس': 2, 'أبريل': 3,
                'مايو': 4, 'يونيو': 5, 'يوليو': 6, 'أغسطس': 7,
                'سبتمبر': 8, 'أكتوبر': 9, 'نوفمبر': 10, 'ديسمبر': 11
            };
            
            const parts = dateString.split(' ');
            if (parts.length >= 3) {
                const day = parseInt(parts[0]);
                const monthName = parts[1];
                const year = parseInt(parts[2]);
                
                if (months[monthName] !== undefined) {
                    return new Date(year, months[monthName], day);
                }
            }
            
            // إذا فشل التحليل، إرجاع تاريخ مستقبلي افتراضي
            return new Date(2025, 0, 1);
        }

        function clearFilters() {
            const searchInput = document.getElementById('searchInput');
            const categoryFilter = document.getElementById('categoryFilter');
            const dateFilter = document.getElementById('dateFilter');
            const locationFilter = document.getElementById('locationFilter');
            
            if (searchInput) searchInput.value = '';
            if (categoryFilter) categoryFilter.value = 'all';
            if (dateFilter) dateFilter.value = 'all';
            if (locationFilter) locationFilter.value = 'all';
            
            applyFilters();
        }

        // ربط الأحداث
        const filterBtn = document.getElementById('filterBtn');
        const clearFiltersBtn = document.getElementById('clearFiltersBtn');
        const searchInput = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');
        const dateFilter = document.getElementById('dateFilter');
        const locationFilter = document.getElementById('locationFilter');
        
        if (filterBtn) filterBtn.addEventListener('click', applyFilters);
        if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', clearFilters);
        if (searchInput) searchInput.addEventListener('input', applyFilters);
        if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
        if (dateFilter) dateFilter.addEventListener('change', applyFilters);
        if (locationFilter) locationFilter.addEventListener('change', applyFilters);

        // عرض أولي
        renderEvents(allEvents);
    }

    // --- منطق صفحة تفاصيل الفعالية (event.html) ---
    const evtTitleEl = document.getElementById('eventTitle');
    if (evtTitleEl) {
        // قراءة المعامل id من رابط الصفحة
        const params = new URLSearchParams(window.location.search);
        const idParam = parseInt(params.get('id'), 10);
        const eventId = Number.isInteger(idParam) ? idParam : null;

        // العثور على الفعالية، إن لم توجد نأخذ الأولى لتجنب الفراغ
        const selectedEvent = (window.ALL_EVENTS || []).find(e => e.id === eventId) || (window.ALL_EVENTS && window.ALL_EVENTS[0]);

        if (selectedEvent) {
            // تعبئة العناصر بالمحتوى الصحيح
            document.getElementById('eventTitle').textContent = getTranslatedText(selectedEvent.titleKey);
            const metaEl = document.getElementById('eventMeta');
            if (metaEl) metaEl.textContent = `${getTranslatedText('date')}: ${selectedEvent.date} | ${getTranslatedText('location')}: ${getTranslatedText(selectedEvent.locationKey)}`;
            const mainImg = document.getElementById('eventMainImage');
            if (mainImg) mainImg.src = selectedEvent.image;

            const descEl = document.getElementById('eventDescriptionText');
            if (descEl) descEl.textContent = getTranslatedText(selectedEvent.descriptionKey);

            // معرض الصور المصغر — نولّد صوراً وهمية اعتماداً على gallerySeeds
            const galleryContainer = document.getElementById('eventGallery');
            if (galleryContainer) {
                galleryContainer.innerHTML = '';
                (selectedEvent.gallerySeeds || []).forEach((seed, idx) => {
                    const img = document.createElement('img');
                    img.src = `https://picsum.photos/seed/${encodeURIComponent(seed + selectedEvent.id)}/200/200`;
                    img.className = 'img-fluid rounded mb-2';
                    img.alt = `${getTranslatedText(selectedEvent.titleKey)} - صورة ${idx + 1}`;
                    const col = document.createElement('div');
                    col.className = 'col-3';
                    col.appendChild(img);
                    galleryContainer.appendChild(col);
                });
            }

            // --- ملء فعاليات ذات صلة حسب التصنيف ---
            const relatedContainer = document.getElementById('relatedEvents');
            if (relatedContainer) {
                relatedContainer.innerHTML = '';
                const related = (window.ALL_EVENTS || [])
                    .filter(e => e.category === selectedEvent.category && e.id !== selectedEvent.id)
                    .slice(0, 4);
                if (related.length === 0) {
                    relatedContainer.insertAdjacentHTML('beforeend',
                        `<div class="col-12"><div class="alert alert-secondary">${getTranslatedText('no-related')}</div></div>`);
                } else {
                    related.forEach(ev => {
                        const item = `
                            <div class="col-6 col-md-3">
                                <div class="card h-100 shadow-sm">
                                    <img src="${ev.image}" class="card-img-top" alt="${getTranslatedText(ev.titleKey)}" style="height:110px;object-fit:cover;">
                                    <div class="card-body p-2">
                                        <small class="badge bg-${ev.badgeColor} mb-1">${getTranslatedText('category-' + ev.category)}</small>
                                        <h6 class="card-title mb-1" style="font-size:0.95rem;">${getTranslatedText(ev.titleKey)}</h6>
                                        <a href="event.html?id=${ev.id}" class="stretched-link"></a>
                                    </div>
                                </div>
                            </div>
                        `;
                        relatedContainer.insertAdjacentHTML('beforeend', item);
                    });
                }
            }

            // تحديث عنوان مودال الحجز ليحتوي اسم الفعالية
            const bookingModalTitle = document.querySelector('#bookingModal .modal-title');
            if (bookingModalTitle) bookingModalTitle.textContent = `${getTranslatedText('book-place')}: ${getTranslatedText(selectedEvent.titleKey)}`;

            // تحديث رابط المشاركة في النافذة المنبثقة
            const shareUrlInput = document.getElementById('shareUrl');
            if (shareUrlInput) {
                const currentUrl = window.location.href;
                shareUrlInput.value = currentUrl;
            }
        } else {
            // في حال لم توجد أي فعالية: إظهار رسالة مبسطة
            evtTitleEl.textContent = getTranslatedText('event-details');
            const mainArea = document.querySelector('main .container') || document.querySelector('main');
            if (mainArea) {
                const alertEl = document.createElement('div');
                alertEl.className = 'alert alert-warning';
                alertEl.textContent = 'لم نتمكن من العثور على تفاصيل هذه الفعالية.';
                mainArea.prepend(alertEl);
            }
        }
    }

    console.log("main.js loaded. Filtering and event detail logic implemented.");

});


// --- دوال مساعدة بديلة عن alert/confirm ---

/**
 * دالة لإظهار رسالة منبثقة (Toast) بدلاً من alert()
 * @param {string} message - الرسالة المطلوب عرضها
 * @param {string} type - نوع الرسالة (success, danger, info) لتغيير اللون
 */
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const toastId = 'toast-' + Date.now();
    const toastHTML = `
        <div id="${toastId}" class="toast align-items-center text-bg-${type} border-0" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;
    toastContainer.insertAdjacentHTML('beforeend', toastHTML);

    const toastElement = document.getElementById(toastId);
    const bsToast = new bootstrap.Toast(toastElement, { delay: 5000 });
    bsToast.show();
    toastElement.addEventListener('hidden.bs.toast', () => toastElement.remove());
}

/**
 * دالة لإظهار نافذة تأكيد (Modal) بدلاً من confirm() - Bonus
 * @param {string} message - رسالة التأكيد
 * @param {function} onConfirm - الدالة التي ستُنفذ عند الضغط على "نعم"
 */
function confirmAction(message, onConfirm) {
    const confirmModalElement = document.getElementById('confirmModal');
    if (!confirmModalElement) return;

    const confirmModal = new bootstrap.Modal(confirmModalElement);
    document.getElementById('confirmModalBody').textContent = message;

    const confirmBtn = document.getElementById('confirmBtn');

    // يجب استنساخ الزر لإزالة أي مستمعي أحداث قدامى
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);

    newConfirmBtn.addEventListener('click', () => {
        if (typeof onConfirm === 'function') {
            onConfirm();
        }
        confirmModal.hide();
    });

    confirmModal.show();
}

// --- وظائف التقويم والمشاركة ---

/**
 * إضافة الفعالية إلى Google Calendar
 */
function addToGoogleCalendar() {
    const event = getCurrentEvent();
    if (!event) return;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 7); // إضافة أسبوع من اليوم
    const endDate = new Date(startDate);
    endDate.setHours(startDate.getHours() + 2); // فعالية لمدة ساعتين

    const startDateStr = startDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const endDateStr = endDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const title = encodeURIComponent(getTranslatedText(event.titleKey));
    const details = encodeURIComponent(getTranslatedText(event.descriptionKey));
    const location = encodeURIComponent(getTranslatedText(event.locationKey));

    const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDateStr}/${endDateStr}&details=${details}&location=${location}`;
    
    window.open(googleUrl, '_blank');
    showToast('تم فتح Google Calendar', 'success');
}

/**
 * إضافة الفعالية إلى Outlook Calendar
 */
function addToOutlookCalendar() {
    const event = getCurrentEvent();
    if (!event) return;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 7);
    const endDate = new Date(startDate);
    endDate.setHours(startDate.getHours() + 2);

    const startDateStr = startDate.toISOString();
    const endDateStr = endDate.toISOString();

    const title = encodeURIComponent(getTranslatedText(event.titleKey));
    const details = encodeURIComponent(getTranslatedText(event.descriptionKey));
    const location = encodeURIComponent(getTranslatedText(event.locationKey));

    const outlookUrl = `https://outlook.live.com/calendar/0/deeplink/compose?subject=${title}&startdt=${startDateStr}&enddt=${endDateStr}&body=${details}&location=${location}`;
    
    window.open(outlookUrl, '_blank');
    showToast('تم فتح Outlook Calendar', 'success');
}

/**
 * تحميل ملف .ics للتقويم
 */
function downloadICSFile() {
    const event = getCurrentEvent();
    if (!event) return;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 7);
    const endDate = new Date(startDate);
    endDate.setHours(startDate.getHours() + 2);

    const startDateStr = startDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const endDateStr = endDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const title = getTranslatedText(event.titleKey);
    const details = getTranslatedText(event.descriptionKey);
    const location = getTranslatedText(event.locationKey);

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Event Calendar//Event//EN
BEGIN:VEVENT
UID:${Date.now()}@eventcalendar.com
DTSTAMP:${startDateStr}
DTSTART:${startDateStr}
DTEND:${endDateStr}
SUMMARY:${title}
DESCRIPTION:${details}
LOCATION:${location}
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.replace(/[^a-zA-Z0-9]/g, '_')}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast('تم تحميل ملف التقويم', 'success');
}

/**
 * نسخ رابط التقويم
 */
function copyCalendarLink() {
    const event = getCurrentEvent();
    if (!event) return;

    const currentUrl = window.location.href;
    const calendarLink = `${currentUrl}#calendar`;

    navigator.clipboard.writeText(calendarLink).then(() => {
        showToast('تم نسخ رابط التقويم', 'success');
    }).catch(() => {
        showToast('فشل في نسخ الرابط', 'danger');
    });
}

/**
 * نسخ رابط المشاركة
 */
function copyShareUrl() {
    const shareUrlInput = document.getElementById('shareUrl');
    if (shareUrlInput) {
        shareUrlInput.select();
        navigator.clipboard.writeText(shareUrlInput.value).then(() => {
            showToast('تم نسخ رابط المشاركة', 'success');
        }).catch(() => {
            showToast('فشل في نسخ الرابط', 'danger');
        });
    }
}

/**
 * المشاركة على Facebook
 */
function shareOnFacebook() {
    const event = getCurrentEvent();
    if (!event) return;

    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(getTranslatedText(event.titleKey));
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}`;
    
    window.open(facebookUrl, '_blank', 'width=600,height=400');
    showToast('تم فتح Facebook للمشاركة', 'info');
}

/**
 * المشاركة على Twitter
 */
function shareOnTwitter() {
    const event = getCurrentEvent();
    if (!event) return;

    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(getTranslatedText(event.titleKey));
    const twitterUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
    
    window.open(twitterUrl, '_blank', 'width=600,height=400');
    showToast('تم فتح Twitter للمشاركة', 'info');
}

/**
 * المشاركة على WhatsApp
 */
function shareOnWhatsApp() {
    const event = getCurrentEvent();
    if (!event) return;

    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(getTranslatedText(event.titleKey));
    const whatsappUrl = `https://wa.me/?text=${title}%20${url}`;
    
    window.open(whatsappUrl, '_blank');
    showToast('تم فتح WhatsApp للمشاركة', 'success');
}

/**
 * المشاركة عبر البريد الإلكتروني
 */
function shareViaEmail() {
    const event = getCurrentEvent();
    if (!event) return;

    const url = window.location.href;
    const title = getTranslatedText(event.titleKey);
    const description = getTranslatedText(event.descriptionKey);
    const location = getTranslatedText(event.locationKey);
    
    const subject = encodeURIComponent(`فعالية: ${title}`);
    const body = encodeURIComponent(`مرحباً!

أود مشاركة هذه الفعالية معك:

${title}

${description}

الموقع: ${location}

رابط الفعالية: ${url}

مع تحياتي`);

    const emailUrl = `mailto:?subject=${subject}&body=${body}`;
    window.location.href = emailUrl;
    showToast('تم فتح البريد الإلكتروني', 'info');
}

/**
 * الحصول على الفعالية الحالية
 */
function getCurrentEvent() {
    const params = new URLSearchParams(window.location.search);
    const idParam = parseInt(params.get('id'), 10);
    const eventId = Number.isInteger(idParam) ? idParam : null;
    
    return (window.ALL_EVENTS || []).find(e => e.id === eventId) || (window.ALL_EVENTS && window.ALL_EVENTS[0]);
}