// JavaScript لصفحة العميل
document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const serviceCards = document.querySelectorAll('.service-card');
    const requestBtn = document.getElementById('requestBtn');
    const serviceDetailsOverlay = document.getElementById('serviceDetailsOverlay');
    const closeDetailsBtn = document.getElementById('closeDetailsBtn');
    const serviceDetailsForm = document.getElementById('serviceDetailsForm');
    const saveDetailsBtn = document.getElementById('saveDetailsBtn');
    const workPhotosInput = document.getElementById('workPhotos');
    const filePreview = document.getElementById('filePreview');
    const themeToggle = document.getElementById('theme-toggle');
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

    // تهيئة الخريطة
    function initMap() {
        // إحداثيات عمان، الأردن (افتراضية)
        const ammanCoords = [31.9539, 35.9106];
        
        map = L.map('map').setView(ammanCoords, 13);
        
        // استخدام خريطة OpenStreetMap (مجانية)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(map);
        
        // إضافة علامة المستخدم
        userMarker = L.marker(ammanCoords)
            .addTo(map)
            .bindPopup('موقعك الحالي')
            .openPopup();
            
        // إضافة بعض العمال المحيطين (محاكاة)
        addMockWorkers();
    }
    
    // إضافة عمال وهميين للعرض
    function addMockWorkers() {
        const workerLocations = [
            { coords: [31.9639, 35.9006], name: 'أحمد السباك', service: 'plumbing', rating: 4.5 },
            { coords: [31.9439, 35.9206], name: 'محمد الكهربائي', service: 'electrical', rating: 4.8 },
            { coords: [31.9539, 35.9306], name: 'خالد الدهان', service: 'painting', rating: 4.3 },
            { coords: [31.9339, 35.9106], name: 'محمود النجار', service: 'carpentry', rating: 4.6 },
            { coords: [31.9739, 35.9106], name: 'ياسر الصيانة', service: 'maintenance', rating: 4.7 },
            { coords: [31.9539, 35.8906], name: 'علي التنظيف', service: 'cleaning', rating: 4.4 }
        ];
        
        workerLocations.forEach(worker => {
            const workerIcon = L.divIcon({
                className: 'worker-marker',
                html: `<div class="worker-marker-content">
                         <i class="fas fa-user-hard-hat"></i>
                         <span class="worker-rating">${worker.rating}</span>
                       </div>`,
                iconSize: [40, 40],
                iconAnchor: [20, 40]
            });
            
            L.marker(worker.coords, { icon: workerIcon })
                .addTo(map)
                .bindPopup(`
                    <div class="worker-popup">
                        <h4>${worker.name}</h4>
                        <p>${getServiceName(worker.service)}</p>
                        <div class="worker-info">
                            <span class="rating">⭐ ${worker.rating}</span>
                            <span class="distance">~2 كم</span>
                        </div>
                        <button class="btn btn-primary btn-small">طلب خدمة</button>
                    </div>
                `);
        });
    }
    
    // الحصول على اسم الخدمة
    function getServiceName(service) {
        const services = {
            'plumbing': 'السباكة',
            'electrical': 'الكهرباء',
            'painting': 'الدهان',
            'carpentry': 'النجارة',
            'maintenance': 'الصيانة',
            'cleaning': 'التنظيف'
        };
        return services[service] || 'خدمة';
    }

    // التحكم في الخريطة
    locateBtn.addEventListener('click', function() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function(position) {
                const userCoords = [position.coords.latitude, position.coords.longitude];
                map.setView(userCoords, 15);
                userMarker.setLatLng(userCoords);
                userMarker.bindPopup('موقعك الحالي').openPopup();
            });
        } else {
            showMessage('المتصفح لا يدعم خدمة تحديد الموقع', 'error');
        }
    });
    
    zoomInBtn.addEventListener('click', function() {
        map.zoomIn();
    });
    
    zoomOutBtn.addEventListener('click', function() {
        map.zoomOut();
    });

    // اختيار خدمة
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            // إزالة النشاط من جميع البطاقات
            serviceCards.forEach(c => c.classList.remove('active'));
            
            // إضافة النشاط للبطاقة المحددة
            this.classList.add('active');
            
            // تعيين الخدمة المحددة
            selectedService = this.getAttribute('data-service');
            serviceData.service = selectedService;
            
            // تفعيل زر الطلب
            requestBtn.disabled = false;
            
            // فتح نموذج تفاصيل الخدمة
            openServiceDetails(selectedService);
        });
    });

    // فتح نموذج تفاصيل الخدمة
    function openServiceDetails(service) {
        const serviceTitles = {
            'plumbing': 'خدمات السباكة',
            'electrical': 'خدمات الكهرباء',
            'painting': 'خدمات الدهان',
            'carpentry': 'خدمات النجارة',
            'maintenance': 'خدمات الصيانة',
            'cleaning': 'خدمات التنظيف'
        };
        
        document.getElementById('serviceDetailsTitle').textContent = serviceTitles[service] || 'تفاصيل الخدمة';
        document.getElementById('selectedService').value = service;
        
        serviceDetailsOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // إغلاق نموذج تفاصيل الخدمة
    closeDetailsBtn.addEventListener('click', closeServiceDetails);

    function closeServiceDetails() {
        serviceDetailsOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // إغلاق النموذج عند النقر خارج المحتوى
    serviceDetailsOverlay.addEventListener('click', function(e) {
        if (e.target === serviceDetailsOverlay) {
            closeServiceDetails();
        }
    });

    // معالجة رفع الملفات
    workPhotosInput.addEventListener('change', function(e) {
        const files = Array.from(e.target.files);
        serviceData.photos = files;
        
        // عرض معاينة الملفات
        updateFilePreview();
    });

    // تحديث معاينة الملفات
    function updateFilePreview() {
        filePreview.innerHTML = '';
        serviceData.photos.forEach((file, index) => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const previewItem = document.createElement('div');
                    previewItem.className = 'file-preview-item';
                    previewItem.innerHTML = `
                        <img src="${e.target.result}" alt="معاينة الصورة">
                        <button type="button" class="remove-file" data-index="${index}">
                            <i class="fas fa-times"></i>
                        </button>
                    `;
                    filePreview.appendChild(previewItem);
                    
                    // إضافة حدث إزالة الصورة
                    previewItem.querySelector('.remove-file').addEventListener('click', function() {
                        removePhoto(index);
                    });
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // إزالة صورة من المعاينة
    function removePhoto(index) {
        serviceData.photos.splice(index, 1);
        
        // إنشاء DataTransfer جديد لتحديث input files
        const dt = new DataTransfer();
        serviceData.photos.forEach(file => dt.items.add(file));
        workPhotosInput.files = dt.files;
        
        // إعادة عرض المعاينة
        updateFilePreview();
    }

    // حفظ البيانات
    saveDetailsBtn.addEventListener('click', function() {
        const workType = document.querySelector('input[name="workType"]:checked');
        const workDescription = document.getElementById('workDescription').value;
        
        if (!workType || !workDescription) {
            showMessage('يرجى ملء جميع الحقول المطلوبة', 'error');
            return;
        }
        
        serviceData.workType = workType.value;
        serviceData.workDescription = workDescription;
        serviceData.urgency = document.getElementById('urgency').value;
        serviceData.budget = document.getElementById('budget').value;
        
        showMessage('تم حفظ البيانات بنجاح', 'success');
    });

    // إرسال النموذج
    serviceDetailsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const workType = document.querySelector('input[name="workType"]:checked');
        const workDescription = document.getElementById('workDescription').value;
        
        if (!workType || !workDescription) {
            showMessage('يرجى ملء جميع الحقول المطلوبة', 'error');
            return;
        }
        
        serviceData.workType = workType.value;
        serviceData.workDescription = workDescription;
        serviceData.urgency = document.getElementById('urgency').value;
        serviceData.budget = document.getElementById('budget').value;
        
        // محاكاة إرسال الطلب
        showMessage('جاري إرسال الطلب...', 'success');
        
        setTimeout(() => {
            closeServiceDetails();
            confirmationOverlay.classList.add('active');
            
            // إعادة تعيين الخدمة المحددة
            serviceCards.forEach(c => c.classList.remove('active'));
            requestBtn.disabled = true;
            selectedService = null;
            serviceData = {
                service: null,
                workType: '',
                workDescription: '',
                photos: [],
                urgency: 'normal',
                budget: ''
            };
        }, 2000);
    });

    // زر طلب أقرب عامل
    requestBtn.addEventListener('click', function() {
        if (!selectedService) {
            showMessage('يرجى اختيار خدمة أولاً', 'error');
            return;
        }
        
        if (!serviceData.workType || !serviceData.workDescription) {
            openServiceDetails(selectedService);
            showMessage('يرجى إكمال تفاصيل الخدمة أولاً', 'error');
            return;
        }
        
        // محاكاة طلب أقرب عامل
        showMessage('جاري البحث عن أقرب عامل...', 'success');
        
        setTimeout(() => {
            confirmationOverlay.classList.add('active');
        }, 1500);
    });

    // إغلاق تأكيد الطلب
    closeConfirmationBtn.addEventListener('click', function() {
        confirmationOverlay.classList.remove('active');
    });

    // تبديل القائمة المتنقلة
    if (mobileMenuToggle && clientNav) {
        mobileMenuToggle.addEventListener('click', function() {
            clientNav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // إغلاق القائمة عند النقر على رابط
        const navLinks = document.querySelectorAll('.client-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                clientNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }

    // تبديل الوضع الليلي/النهاري
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');
        
        // التحقق من التفضيل المحفوظ
        if (localStorage.getItem('dark-mode') === 'enabled') {
            document.body.classList.add('dark-mode');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        }
        
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('dark-mode', 'enabled');
                if (themeIcon) {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                }
            } else {
                localStorage.setItem('dark-mode', 'disabled');
                if (themeIcon) {
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                }
            }
        });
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
        document.querySelector('.client-main').appendChild(messageElement);
        
        // إزالة الرسالة بعد 5 ثوانٍ
        setTimeout(() => {
            messageElement.remove();
        }, 5000);
    }

    // تهيئة الصفحة
    initMap();
});

// إضافة تنسيقات إضافية للرسائل والعناصر
const style = document.createElement('style');
style.textContent = `
    .client-message {
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 20px;
        border-radius: var(--border-radius);
        color: white;
        font-weight: 500;
        z-index: 10000;
        box-shadow: var(--box-shadow);
        animation: slideIn 0.3s ease;
        max-width: 400px;
    }
    
    .client-message-success {
        background: linear-gradient(135deg, var(--success-color), #2ecc71);
    }
    
    .client-message-error {
        background: linear-gradient(135deg, var(--danger-color), #e74c3c);
    }
    
    .message-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .message-content i {
        font-size: 1.2rem;
    }
    
    .worker-marker-content {
        width: 40px;
        height: 40px;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1.2rem;
        position: relative;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    }
    
    .worker-rating {
        position: absolute;
        top: -5px;
        right: -5px;
        background: var(--warning-color);
        color: white;
        font-size: 0.7rem;
        padding: 2px 6px;
        border-radius: 10px;
        font-weight: bold;
    }
    
    .worker-popup {
        text-align: center;
        min-width: 180px;
    }
    
    .worker-popup h4 {
        margin-bottom: 8px;
        color: var(--dark-color);
    }
    
    .worker-popup p {
        color: var(--gray-dark);
        margin-bottom: 12px;
    }
    
    .worker-info {
        display: flex;
        justify-content: space-between;
        margin-bottom: 12px;
        font-size: 0.9rem;
    }
    
    .worker-info .rating {
        color: var(--warning-color);
        font-weight: bold;
    }
    
    .worker-info .distance {
        color: var(--gray-dark);
    }
    
    .btn-small {
        padding: 8px 16px;
        font-size: 0.9rem;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @media (max-width: 768px) {
        .client-message {
            top: 80px;
            right: 15px;
            left: 15px;
            max-width: none;
        }
    }
`;
document.head.appendChild(style);