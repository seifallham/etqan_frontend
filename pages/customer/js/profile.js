// JavaScript لصفحة الملف الشخصي
document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    const editAvatarBtn = document.getElementById('editAvatarBtn');
    const avatarModal = document.getElementById('avatarModal');
    const closeAvatarBtn = document.getElementById('closeAvatarBtn');
    const chooseAvatarBtn = document.getElementById('chooseAvatarBtn');
    const avatarInput = document.getElementById('avatarInput');
    const avatarPreview = document.getElementById('avatarPreview');
    const saveAvatarBtn = document.getElementById('saveAvatarBtn');
    const personalForm = document.getElementById('personalForm');
    const resetPersonalBtn = document.getElementById('resetPersonalBtn');
    const securityForm = document.getElementById('securityForm');
    const newPassword = document.getElementById('newPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    const saveNotificationsBtn = document.getElementById('saveNotificationsBtn');
    const resetNotificationsBtn = document.getElementById('resetNotificationsBtn');
    const savePreferencesBtn = document.getElementById('savePreferencesBtn');
    const resetPreferencesBtn = document.getElementById('resetPreferencesBtn');
    const addWorkerBtn = document.getElementById('addWorkerBtn');

    // الحصول على قيم الألوان من CSS
    const getCSSVariable = (variable) => {
        return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
    };

    const dangerColor = getCSSVariable('--danger-color');
    const successColor = getCSSVariable('--success-color');
    const grayLight = getCSSVariable('--gray-light');

    // التنقل بين الأقسام
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // إزالة النشاط من جميع الأزرار
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // إضافة النشاط للزر المحدد
            this.classList.add('active');
            
            // إخفاء جميع المحتويات
            tabContents.forEach(content => content.classList.remove('active'));
            
            // إظهار المحتوى المحدد
            const tabId = this.getAttribute('data-tab') + 'Content';
            document.getElementById(tabId).classList.add('active');
        });
    });

    // فتح نافذة تغيير الصورة
    editAvatarBtn.addEventListener('click', function() {
        avatarModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // إغلاق نافذة تغيير الصورة
    closeAvatarBtn.addEventListener('click', closeAvatarModal);

    function closeAvatarModal() {
        avatarModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        avatarInput.value = '';
        avatarPreview.src = '../../img/default-avatar.png';
        saveAvatarBtn.disabled = true;
    }

    // اختيار صورة جديدة
    chooseAvatarBtn.addEventListener('click', function() {
        avatarInput.click();
    });

    avatarInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    avatarPreview.src = e.target.result;
                    saveAvatarBtn.disabled = false;
                };
                reader.readAsDataURL(file);
            } else {
                showMessage('يرجى اختيار ملف صورة صالح', 'error');
            }
        }
    });

    // حفظ الصورة الجديدة
    saveAvatarBtn.addEventListener('click', function() {
        // محاكاة حفظ الصورة
        showMessage('جاري تحديث صورة الملف الشخصي...', 'success');
        
        setTimeout(() => {
            // تحديث الصورة في الشريط الجانبي
            const mainAvatar = document.querySelector('.avatar-img');
            mainAvatar.src = avatarPreview.src;
            
            closeAvatarModal();
            showMessage('تم تحديث صورة الملف الشخصي بنجاح', 'success');
        }, 1500);
    });

    // إغلاق النافذة عند النقر خارج المحتوى
    avatarModal.addEventListener('click', function(e) {
        if (e.target === avatarModal) {
            closeAvatarModal();
        }
    });

    // معالجة نموذج المعلومات الشخصية
    personalForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // محاكاة حفظ البيانات
        showMessage('جاري حفظ التغييرات...', 'success');
        
        setTimeout(() => {
            showMessage('تم تحديث المعلومات الشخصية بنجاح', 'success');
            
            // تحديث اسم المستخدم في الهيدر
            const userName = document.querySelector('.user-btn span');
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            userName.textContent = `${firstName} ${lastName}`;
            
            // تحديث الاسم في الشريط الجانبي
            const profileName = document.querySelector('.profile-name');
            profileName.textContent = `${firstName} ${lastName}`;
        }, 1500);
    });

    // إعادة تعيين المعلومات الشخصية
    resetPersonalBtn.addEventListener('click', function() {
        personalForm.reset();
        showMessage('تم إعادة تعيين الحقول', 'success');
    });

    // التحقق من قوة كلمة المرور
    newPassword.addEventListener('input', checkPasswordStrength);
    confirmPassword.addEventListener('input', checkPasswordMatch);

    function checkPasswordStrength() {
        const password = newPassword.value;
        let strength = 0;
        let text = 'ضعيفة';
        let color = dangerColor;
        
        if (password.length >= 8) strength++;
        if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
        if (password.match(/\d/)) strength++;
        if (password.match(/[^a-zA-Z\d]/)) strength++;
        
        if (strength >= 4) {
            text = 'قوية جداً';
            color = successColor;
        } else if (strength >= 3) {
            text = 'قوية';
            color = '#ff9500';
        } else if (strength >= 2) {
            text = 'متوسطة';
            color = '#ffcc00';
        }
        
        strengthBar.style.width = (strength * 25) + '%';
        strengthBar.style.backgroundColor = color;
        strengthText.textContent = text;
        strengthText.style.color = color;
    }

    function checkPasswordMatch() {
        const password = newPassword.value;
        const confirm = confirmPassword.value;
        
        if (confirm && password !== confirm) {
            confirmPassword.style.borderColor = dangerColor;
            confirmPassword.style.boxShadow = `0 0 0 4px ${hexToRgba(dangerColor, 0.1)}`;
        } else if (confirm) {
            confirmPassword.style.borderColor = successColor;
            confirmPassword.style.boxShadow = `0 0 0 4px ${hexToRgba(successColor, 0.1)}`;
        } else {
            confirmPassword.style.borderColor = grayLight;
            confirmPassword.style.boxShadow = 'none';
        }
    }

    // دالة مساعدة لتحويل hex إلى rgba
    function hexToRgba(hex, alpha) {
        let r = 0, g = 0, b = 0;
        
        // إزالة # إذا كانت موجودة
        hex = hex.replace('#', '');
        
        if (hex.length === 3) {
            r = parseInt(hex[0] + hex[0], 16);
            g = parseInt(hex[1] + hex[1], 16);
            b = parseInt(hex[2] + hex[2], 16);
        } else if (hex.length === 6) {
            r = parseInt(hex[0] + hex[1], 16);
            g = parseInt(hex[2] + hex[3], 16);
            b = parseInt(hex[4] + hex[5], 16);
        }
        
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    // معالجة نموذج الأمان
    securityForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const currentPassword = document.getElementById('currentPassword').value;
        const newPasswordValue = newPassword.value;
        const confirmPasswordValue = confirmPassword.value;
        
        if (!currentPassword) {
            showMessage('يرجى إدخال كلمة المرور الحالية', 'error');
            return;
        }
        
        if (newPasswordValue !== confirmPasswordValue) {
            showMessage('كلمات المرور غير متطابقة', 'error');
            return;
        }
        
        if (newPasswordValue.length < 8) {
            showMessage('كلمة المرور يجب أن تكون 8 أحرف على الأقل', 'error');
            return;
        }
        
        // محاكاة تحديث كلمة المرور
        showMessage('جاري تحديث كلمة المرور...', 'success');
        
        setTimeout(() => {
            securityForm.reset();
            strengthBar.style.width = '20%';
            strengthBar.style.backgroundColor = dangerColor;
            strengthText.textContent = 'ضعيفة';
            showMessage('تم تحديث كلمة المرور بنجاح', 'success');
        }, 2000);
    });

    // حفظ إعدادات الإشعارات
    saveNotificationsBtn.addEventListener('click', function() {
        showMessage('تم حفظ إعدادات الإشعارات بنجاح', 'success');
    });

    // إعادة تعيين إعدادات الإشعارات
    resetNotificationsBtn.addEventListener('click', function() {
        const checkboxes = document.querySelectorAll('.notifications-settings input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        showMessage('تم إعادة تعيين إعدادات الإشعارات', 'success');
    });

    // حفظ التفضيلات
    savePreferencesBtn.addEventListener('click', function() {
        showMessage('تم حفظ التفضيلات بنجاح', 'success');
    });

    // إعادة تعيين التفضيلات
    resetPreferencesBtn.addEventListener('click', function() {
        const selects = document.querySelectorAll('.preferences-settings select');
        selects.forEach(select => {
            select.selectedIndex = 0;
        });
        
        const checkboxes = document.querySelectorAll('.preferences-settings input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        
        showMessage('تم إعادة تعيين التفضيلات', 'success');
    });

    // إضافة عامل مفضل
    addWorkerBtn.addEventListener('click', function() {
        const workerName = prompt('أدخل اسم العامل المفضل:');
        if (workerName && workerName.trim() !== '') {
            const workersList = document.querySelector('.preferred-workers-list');
            const workerTag = document.createElement('div');
            workerTag.className = 'worker-tag';
            workerTag.innerHTML = `
                <span>${workerName.trim()}</span>
                <button type="button" class="remove-worker">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            // إضافة قبل زر الإضافة
            workersList.insertBefore(workerTag, addWorkerBtn);
            
            // إضافة حدث إزالة للعامل الجديد
            workerTag.querySelector('.remove-worker').addEventListener('click', function() {
                workerTag.remove();
            });
            
            showMessage('تم إضافة العامل إلى المفضلين', 'success');
        }
    });

    // إضافة أحداث إزالة للعمال الموجودين
    document.querySelectorAll('.remove-worker').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.worker-tag').remove();
            showMessage('تم إزالة العامل من المفضلين', 'success');
        });
    });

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
        document.querySelector('.profile-main').appendChild(messageElement);
        
        // إزالة الرسالة بعد 5 ثوانٍ
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    }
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