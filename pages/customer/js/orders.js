// JavaScript لصفحة الطلبات
document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const filterTabs = document.querySelectorAll('.filter-tab');
    const orderCards = document.querySelectorAll('.order-card');
    const completeBtns = document.querySelectorAll('.complete-btn');
    const completionOverlay = document.getElementById('completionOverlay');
    const cancelCompletionBtn = document.getElementById('cancelCompletionBtn');
    const confirmCompletionBtn = document.getElementById('confirmCompletionBtn');
    const searchInput = document.querySelector('.search-box input');

    let currentOrderId = null;

    // تصفية الطلبات حسب التبويب
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // إزالة النشاط من جميع الأزرار
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // إضافة النشاط للزر المحدد
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterOrders(filter);
        });
    });

    // وظيفة تصفية الطلبات
    function filterOrders(filter) {
        orderCards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
            } else if (filter === 'pending' && card.classList.contains('pending')) {
                card.style.display = 'block';
            } else if (filter === 'completed' && card.classList.contains('completed')) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // البحث في الطلبات
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        orderCards.forEach(card => {
            const title = card.querySelector('.order-title').textContent.toLowerCase();
            const id = card.querySelector('.order-id').textContent.toLowerCase();
            const service = card.querySelector('.meta-item:last-child span').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || id.includes(searchTerm) || service.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // زر إتمام العملية
    completeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            currentOrderId = this.getAttribute('data-order-id');
            completionOverlay.classList.add('active');
        });
    });

    // إلغاء إتمام العملية
    cancelCompletionBtn.addEventListener('click', function() {
        completionOverlay.classList.remove('active');
        currentOrderId = null;
    });

    // تأكيد إتمام العملية
    confirmCompletionBtn.addEventListener('click', function() {
        if (currentOrderId) {
            // محاكاة إتمام العملية
            simulateOrderCompletion(currentOrderId);
            completionOverlay.classList.remove('active');
            currentOrderId = null;
        }
    });

    // محاكاة إتمام العملية
    function simulateOrderCompletion(orderId) {
        const orderCard = document.querySelector(`.order-card[data-order-id="${orderId}"]`);
        
        if (orderCard) {
            // تغيير الحالة إلى مكتمل
            const statusElement = orderCard.querySelector('.order-status');
            statusElement.textContent = 'مكتمل';
            statusElement.className = 'order-status completed';
            
            // تغيير فئة البطاقة
            orderCard.classList.remove('pending');
            orderCard.classList.add('completed');
            
            // إضافة سعر افتراضي
            const orderMeta = orderCard.querySelector('.order-meta');
            const priceItem = document.createElement('div');
            priceItem.className = 'meta-item';
            priceItem.innerHTML = `
                <i class="fas fa-money-bill-wave"></i>
                <span>60 دينار</span>
            `;
            orderMeta.appendChild(priceItem);
            
            // إضافة قسم التقييم
            const orderDetails = orderCard.querySelector('.order-details');
            const ratingSection = document.createElement('div');
            ratingSection.className = 'order-rating';
            ratingSection.innerHTML = `
                <div class="rating-stars">
                    <i class="fas fa-star active"></i>
                    <i class="fas fa-star active"></i>
                    <i class="fas fa-star active"></i>
                    <i class="fas fa-star active"></i>
                    <i class="fas fa-star"></i>
                </div>
                <span class="rating-text">قيم الخدمة</span>
            `;
            orderCard.insertBefore(ratingSection, orderCard.querySelector('.order-actions'));
            
            // تغيير أزرار الإجراءات
            const orderActions = orderCard.querySelector('.order-actions');
            orderActions.innerHTML = `
                <button class="btn btn-outline">
                    <i class="fas fa-redo"></i>
                    طلب مرة أخرى
                </button>
                <button class="btn btn-outline">
                    <i class="fas fa-file-invoice"></i>
                    فاتورة
                </button>
            `;
            
            // إضافة تأثير انتقالي
            orderCard.style.transform = 'scale(1.02)';
            setTimeout(() => {
                orderCard.style.transform = '';
            }, 300);
            
            // عرض رسالة نجاح
            showMessage('تم إتمام العملية بنجاح!', 'success');
            
            // نقل البطاقة إلى قسم الطلبات المكتملة
            setTimeout(() => {
                document.getElementById('completedOrders').prepend(orderCard);
            }, 500);
        }
    }

    // وظيفة لعرض الرسائل
    function showMessage(message, type) {
        // إزالة أي رسالة سابقة
        const existingMessage = document.querySelector('.client-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // إنشاء عنصر الرسالة
        const messageElement = document.createElement('div');
        messageElement.className = `client-message client-message-${type}`;
        messageElement.innerHTML = `
            <div class="message-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // إضافة الرسالة إلى الصفحة
        document.querySelector('.orders-main').appendChild(messageElement);
        
        // إزالة الرسالة بعد 5 ثوانٍ
        setTimeout(() => {
            messageElement.remove();
        }, 5000);
    }

    // إغلاق نافذة التأكيد عند النقر خارج المحتوى
    completionOverlay.addEventListener('click', function(e) {
        if (e.target === completionOverlay) {
            completionOverlay.classList.remove('active');
            currentOrderId = null;
        }
    });
});






// JavaScript محسن لصفحة العميل
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة تبديل الوضع الليلي أولاً
    initThemeToggle();
    
    // باقي العناصر والوظائف
    const serviceCards = document.querySelectorAll('.service-card');
    const requestBtn = document.getElementById('requestBtn');
    const serviceDetailsOverlay = document.getElementById('serviceDetailsOverlay');
    const closeDetailsBtn = document.getElementById('closeDetailsBtn');
    const serviceDetailsForm = document.getElementById('serviceDetailsForm');
    const saveDetailsBtn = document.getElementById('saveDetailsBtn');
    const workPhotosInput = document.getElementById('workPhotos');
    const filePreview = document.getElementById('filePreview');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const clientNav = document.querySelector('.client-nav');
    const confirmationOverlay = document.getElementById('confirmationOverlay');
    const closeConfirmationBtn = document.getElementById('closeConfirmationBtn');
    const locateBtn = document.getElementById('locateBtn');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');

    let selectedService = null;
    let map = null;
    let userMarker = null;
    let serviceData = {
        service: null,
        workType: '',
        workDescription: '',
        photos: [],
        urgency: 'normal',
        budget: ''
    };

    // وظيفة تهيئة تبديل الوضع الليلي
    function initThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        
        if (!themeToggle) {
            console.error('زر تبديل الوضع الليلي غير موجود');
            return;
        }
        
        const themeIcon = themeToggle.querySelector('i');
        
        // التحقق من التفضيل المحفوظ
        const savedTheme = localStorage.getItem('dark-mode');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // تطبيق الوضع الليلي إذا كان مفعل أو إذا كان النظام في الوضع الليلي ولم يتم حفظ تفضيل
        if (savedTheme === 'enabled' || (!savedTheme && prefersDark)) {
            enableDarkMode();
        }
        
        themeToggle.addEventListener('click', function() {
            if (document.body.classList.contains('dark-mode')) {
                disableDarkMode();
            } else {
                enableDarkMode();
            }
        });
        
        function enableDarkMode() {
            document.body.classList.add('dark-mode');
            localStorage.setItem('dark-mode', 'enabled');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
            console.log('تم تفعيل الوضع الليلي');
        }
        
        function disableDarkMode() {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('dark-mode', 'disabled');
            if (themeIcon) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
            console.log('تم تعطيل الوضع الليلي');
        }
    }

    // باقي الكود الخاص بالخريطة والخدمات...
    // [أدخل هنا باقي كود JavaScript الذي كان لديك]
    
    // تهيئة الخريطة
    function initMap() {
        // كود تهيئة الخريطة...
    }
    
    // باقي الوظائف...
});

// إضافة تنسيقات CSS ديناميكية إذا لزم الأمر
const dynamicStyles = `
    .dark-mode-transition * {
        transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
    }
`;