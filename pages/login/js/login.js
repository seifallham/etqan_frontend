// JavaScript لصفحة تسجيل الدخول
document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const authCard = document.querySelector('.auth-card');
    const switchToRegister = document.querySelector('.switch-to-register');
    const switchToLogin = document.querySelector('.switch-to-login');
    const accountTypes = document.querySelectorAll('.account-type');
    const accountTypeBtns = document.querySelectorAll('.account-type-btn');
    const registerForms = document.querySelectorAll('.register-form');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const authNav = document.querySelector('.auth-nav');
    const themeToggle = document.getElementById('theme-toggle');
    
    // عناصر تسجيل الدخول الجديدة
    const loginForm = document.getElementById('loginForm');
    const loginEmail = document.getElementById('loginEmail');
    const loginPassword = document.getElementById('loginPassword');
    const rememberMe = document.getElementById('rememberMe');
    const loginAccountTypeBtns = document.querySelectorAll('.account-type-buttons .account-type-btn');
    const loginSubmitBtn = document.getElementById('loginSubmitBtn');
    
    let selectedAccountType = null;
    let selectedLoginAccountType = null;

    // تبديل بين تسجيل الدخول وإنشاء حساب
    if (switchToRegister && switchToLogin) {
        switchToRegister.addEventListener('click', function(e) {
            e.preventDefault();
            authCard.classList.add('flipped');
        });
        
        switchToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            authCard.classList.remove('flipped');
        });
    }
    
    // تبديل القائمة المتنقلة
    if (mobileMenuToggle && authNav) {
        mobileMenuToggle.addEventListener('click', function() {
            authNav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // إغلاق القائمة عند النقر على رابط
        const navLinks = document.querySelectorAll('.auth-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                authNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }
    
    // تغيير نوع الحساب في الشريط العلوي
    accountTypes.forEach(type => {
        type.addEventListener('click', function(e) {
            e.preventDefault();
            
            // إزالة النشاط من جميع العناصر
            accountTypes.forEach(t => t.classList.remove('active'));
            
            // إضافة النشاط للعنصر المحدد
            this.classList.add('active');
            
            // تحديث نوع الحساب في البطاقة
            const accountType = this.getAttribute('data-type');
            updateAccountType(accountType);
        });
    });
    
    // تغيير نوع الحساب في أزرار الإنشاء
    accountTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const accountType = this.getAttribute('data-type');
            
            // إزالة النشاط من جميع الأزرار
            accountTypeBtns.forEach(b => b.classList.remove('active'));
            
            // إضافة النشاط للزر المحدد
            this.classList.add('active');
            
            // تحديث نوع الحساب
            updateAccountType(accountType);
        });
    });
    
    // تغيير نوع الحساب في أزرار تسجيل الدخول
    loginAccountTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // إزالة النشاط من جميع الأزرار
            loginAccountTypeBtns.forEach(b => b.classList.remove('active'));
            
            // إضافة النشاط للزر المحدد
            this.classList.add('active');
            
            // تعيين نوع الحساب المحدد
            selectedLoginAccountType = this.getAttribute('data-type');
        });
    });
    
    // وظيفة لتحديث نوع الحساب
    function updateAccountType(type) {
        // إخفاء جميع النماذج
        registerForms.forEach(form => {
            form.classList.remove('active');
        });
        
        // إظهار النموذج المناسب
        const targetForm = document.querySelector(`.register-form[data-type="${type}"]`);
        if (targetForm) {
            targetForm.classList.add('active');
        }
        
        // تحديث النوع في الشريط العلوي
        accountTypes.forEach(t => {
            if (t.getAttribute('data-type') === type) {
                t.classList.add('active');
            } else {
                t.classList.remove('active');
            }
        });
    }
    
    // تفعيل النوع الافتراضي (عميل)
    const defaultType = document.querySelector('.account-type.active');
    if (defaultType) {
        const defaultAccountType = defaultType.getAttribute('data-type');
        updateAccountType(defaultAccountType);
    }
    
    // إرسال نموذج تسجيل الدخول
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // التحقق من صحة البيانات
            const email = loginEmail.value;
            const password = loginPassword.value;
            
            if (!email || !password) {
                showMessage('يرجى ملء جميع الحقول المطلوبة', 'error');
                return;
            }
            
            if (!selectedLoginAccountType) {
                showMessage('يرجى اختيار نوع الحساب', 'error');
                return;
            }
            
            // التحقق من صحة البريد الإلكتروني
            if (!validateEmail(email)) {
                showMessage('يرجى إدخال بريد إلكتروني صحيح', 'error');
                return;
            }
            
            // محاكاة عملية تسجيل الدخول
            showMessage('جاري تسجيل الدخول...', 'success');
            
            // حفظ تفضيل "تذكرني" إذا كان محدداً
            if (rememberMe.checked) {
                localStorage.setItem('rememberMe', 'true');
                localStorage.setItem('userEmail', email);
            } else {
                localStorage.removeItem('rememberMe');
                localStorage.removeItem('userEmail');
            }
            
            // هنا يمكنك إضافة منطق تسجيل الدخول الفعلي
            setTimeout(() => {
                showMessage('تم تسجيل الدخول بنجاح!', 'success');
                
                // التوجيه إلى الصفحة المناسبة بناءً على نوع الحساب
                redirectToDashboard(selectedLoginAccountType);
            }, 1500);
        });
    }
    
    // وظيفة للتحقق من صحة البريد الإلكتروني
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // وظيفة للتوجيه إلى الصفحة المناسبة
    function redirectToDashboard(accountType) {
        const pages = {
            'client': '../customer/index.html',
            'artisan': '../3amloon/index.html',
            'contractor': '../contractor/index.html',
            'supplier': '../supplier/index.html',
            'company': '../company/index.html'
        };
        
        if (pages[accountType]) {
            window.location.href = pages[accountType];
        } else {
            // إذا لم يتم التعرف على نوع الحساب، نوجه إلى الصفحة الرئيسية
            window.location.href = '../../index.html';
        }
    }
    
    // التحقق من صحة نماذج التسجيل
    registerForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const accountType = this.getAttribute('data-type');
            const inputs = this.querySelectorAll('input[required]');
            let isValid = true;
            
            // التحقق من أن جميع الحقول المطلوبة مملوءة
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--danger-color)';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (!isValid) {
                showMessage('يرجى ملء جميع الحقول المطلوبة', 'error');
                return;
            }
            
            // التحقق من تطابق كلمات المرور
            const passwordInputs = this.querySelectorAll('input[type="password"]');
            if (passwordInputs.length >= 2) {
                const password = passwordInputs[0].value;
                const confirmPassword = passwordInputs[1].value;
                
                if (password !== confirmPassword) {
                    showMessage('كلمات المرور غير متطابقة', 'error');
                    passwordInputs[0].style.borderColor = 'var(--danger-color)';
                    passwordInputs[1].style.borderColor = 'var(--danger-color)';
                    return;
                }
                
                if (password.length < 6) {
                    showMessage('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
                    return;
                }
            }
            
            // محاكاة عملية إنشاء الحساب
            showMessage(`جاري إنشاء حساب ${getAccountTypeName(accountType)}...`, 'success');
            
            // هنا يمكنك إضافة منطق إنشاء الحساب الفعلي
            setTimeout(() => {
                showMessage(`تم إنشاء حساب ${getAccountTypeName(accountType)} بنجاح!`, 'success');
                // توجيه المستخدم إلى الصفحة المناسبة
                redirectToDashboard(accountType);
            }, 1500);
        });
    });
    
    // وظيفة للحصول على اسم نوع الحساب
    function getAccountTypeName(type) {
        const names = {
            'client': 'عميل',
            'artisan': 'حرفي',
            'contractor': 'مقاول',
            'supplier': 'مورد',
            'company': 'شركة بناء'
        };
        return names[type] || 'مستخدم';
    }
    
    // وظيفة لعرض الرسائل
    function showMessage(message, type) {
        // إزالة أي رسالة سابقة
        const existingMessage = document.querySelector('.auth-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // إنشاء عنصر الرسالة
        const messageElement = document.createElement('div');
        messageElement.className = `auth-message auth-message-${type}`;
        messageElement.textContent = message;
        
        // إضافة الرسالة إلى الصفحة
        document.querySelector('.auth-content').appendChild(messageElement);
        
        // إزالة الرسالة بعد 5 ثوانٍ
        setTimeout(() => {
            messageElement.remove();
        }, 5000);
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
    
    // تحميل بيانات "تذكرني" إذا كانت محفوظة
    if (localStorage.getItem('rememberMe') === 'true') {
        const savedEmail = localStorage.getItem('userEmail');
        if (savedEmail) {
            loginEmail.value = savedEmail;
            rememberMe.checked = true;
        }
    }
});

// إضافة تنسيقات إضافية للرسائل
const style = document.createElement('style');
style.textContent = `
    .auth-message {
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        color: white;
        font-weight: 500;
        z-index: 10000;
        box-shadow: var(--box-shadow);
        animation: slideIn 0.3s ease;
    }
    
    .auth-message-success {
        background-color: var(--success-color);
    }
    
    .auth-message-error {
        background-color: var(--danger-color);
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
        .auth-message {
            top: 80px;
            right: 15px;
            left: 15px;
            text-align: center;
        }
    }
`;
document.head.appendChild(style);