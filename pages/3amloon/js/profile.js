// JavaScript لصفحة الملف الشخصي
document.addEventListener('DOMContentLoaded', function() {
    // تبديل التبويبات
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // إزالة النشاط من جميع الأزرار
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // إضافة النشاط للزر والتبويب المحدد
            this.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });
    
    // نافذة تحميل الصورة الشخصية
    const editAvatarBtn = document.getElementById('editAvatar');
    const avatarModal = document.getElementById('avatarModal');
    const closeAvatarModal = document.getElementById('closeAvatarModal');
    const uploadArea = document.getElementById('uploadArea');
    const avatarInput = document.getElementById('avatarInput');
    const avatarPreview = document.getElementById('avatarPreview');
    const previewImage = document.getElementById('previewImage');
    const avatarActions = document.getElementById('avatarActions');
    const cancelUpload = document.getElementById('cancelUpload');
    const saveAvatar = document.getElementById('saveAvatar');
    
    if (editAvatarBtn) {
        editAvatarBtn.addEventListener('click', function() {
            avatarModal.classList.add('active');
            document.body.classList.add('modal-open');
        });
    }
    
    function closeAvatarModalFunc() {
        avatarModal.classList.remove('active');
        document.body.classList.remove('modal-open');
        resetAvatarUpload();
    }
    
    if (closeAvatarModal) {
        closeAvatarModal.addEventListener('click', closeAvatarModalFunc);
    }
    
    if (cancelUpload) {
        cancelUpload.addEventListener('click', closeAvatarModalFunc);
    }
    
    // تحميل الصورة
    uploadArea.addEventListener('click', function() {
        avatarInput.click();
    });
    
    avatarInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                previewImage.src = e.target.result;
                uploadArea.style.display = 'none';
                avatarPreview.style.display = 'block';
                avatarActions.style.display = 'flex';
            };
            
            reader.readAsDataURL(file);
        }
    });
    
    // سحب وإفلات الصورة
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.style.borderColor = 'var(--primary-color)';
        this.style.background = 'rgba(255, 107, 53, 0.1)';
    });
    
    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        this.style.borderColor = 'var(--gray-medium)';
        this.style.background = 'transparent';
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.borderColor = 'var(--gray-medium)';
        this.style.background = 'transparent';
        
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            avatarInput.files = e.dataTransfer.files;
            const changeEvent = new Event('change');
            avatarInput.dispatchEvent(changeEvent);
        }
    });
    
    function resetAvatarUpload() {
        avatarInput.value = '';
        uploadArea.style.display = 'block';
        avatarPreview.style.display = 'none';
        avatarActions.style.display = 'none';
    }
    
    // حفظ الصورة
    if (saveAvatar) {
        saveAvatar.addEventListener('click', function() {
            // محاكاة حفظ الصورة
            const profileAvatar = document.querySelector('.profile-avatar');
            if (profileAvatar && previewImage.src) {
                profileAvatar.src = previewImage.src;
            }
            
            showNotification('تم تحديث الصورة الشخصية بنجاح', 'success');
            closeAvatarModalFunc();
        });
    }
    
    // نافذة حذف الحساب
    const deleteAccountBtn = document.getElementById('deleteAccount');
    const deleteModal = document.getElementById('deleteModal');
    const closeDeleteModal = document.getElementById('closeDeleteModal');
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDeleteInput = document.getElementById('confirmDelete');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    
    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', function() {
            deleteModal.classList.add('active');
            document.body.classList.add('modal-open');
        });
    }
    
    function closeDeleteModalFunc() {
        deleteModal.classList.remove('active');
        document.body.classList.remove('modal-open');
        confirmDeleteInput.value = '';
        confirmDeleteBtn.disabled = true;
    }
    
    if (closeDeleteModal) {
        closeDeleteModal.addEventListener('click', closeDeleteModalFunc);
    }
    
    if (cancelDelete) {
        cancelDelete.addEventListener('click', closeDeleteModalFunc);
    }
    
    // التحقق من نص التأكيد
    confirmDeleteInput.addEventListener('input', function() {
        confirmDeleteBtn.disabled = this.value !== 'حذف الحساب';
    });
    
    // تأكيد حذف الحساب
    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', function() {
            // محاكاة حذف الحساب
            showNotification('جاري حذف حسابك...', 'info');
            
            setTimeout(() => {
                showNotification('تم حذف حسابك بنجاح', 'success');
                closeDeleteModalFunc();
                // هنا يمكنك توجيه المستخدم إلى صفحة تسجيل الخروج
                setTimeout(() => {
                    window.location.href = '../../index.html';
                }, 2000);
            }, 3000);
        });
    }
    
    // المصادقة الثنائية
    const twoFactorToggle = document.getElementById('twoFactor');
    const twoFactorSetup = document.getElementById('twoFactorSetup');
    
    if (twoFactorToggle) {
        twoFactorToggle.addEventListener('change', function() {
            if (this.checked) {
                twoFactorSetup.style.display = 'block';
            } else {
                twoFactorSetup.style.display = 'none';
            }
        });
    }
    
    // قوة كلمة المرور
    const newPasswordInput = document.getElementById('newPassword');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (newPasswordInput) {
        newPasswordInput.addEventListener('input', function() {
            const password = this.value;
            const strength = calculatePasswordStrength(password);
            updatePasswordStrength(strength);
        });
    }
    
    function calculatePasswordStrength(password) {
        let strength = 0;
        
        // طول كلمة المرور
        if (password.length >= 8) strength += 25;
        if (password.length >= 12) strength += 15;
        
        // أحرف كبيرة وصغيرة
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
        
        // أرقام
        if (/\d/.test(password)) strength += 20;
        
        // رموز خاصة
        if (/[^A-Za-z0-9]/.test(password)) strength += 15;
        
        return Math.min(strength, 100);
    }
    
    function updatePasswordStrength(strength) {
        const bar = strengthBar.querySelector('::after') || document.createElement('div');
        
        // تحديث الشريط
        strengthBar.style.setProperty('--strength-width', `${strength}%`);
        
        // تحديث النص والألوان
        if (strength < 40) {
            strengthBar.style.background = 'var(--danger-color)';
            strengthText.textContent = 'قوة كلمة المرور: ضعيفة';
            strengthText.style.color = 'var(--danger-color)';
        } else if (strength < 70) {
            strengthBar.style.background = 'var(--warning-color)';
            strengthText.textContent = 'قوة كلمة المرور: متوسطة';
            strengthText.style.color = 'var(--warning-color)';
        } else {
            strengthBar.style.background = 'var(--success-color)';
            strengthText.textContent = 'قوة كلمة المرور: قوية';
            strengthText.style.color = 'var(--success-color)';
        }
        
        // تحديث متطلبات كلمة المرور
        updatePasswordRequirements();
    }
    
    function updatePasswordRequirements() {
        const password = newPasswordInput.value;
        const requirements = document.querySelectorAll('.password-requirements .requirement');
        
        requirements[0].classList.toggle('met', password.length >= 8);
        requirements[1].classList.toggle('met', /[A-Z]/.test(password));
        requirements[2].classList.toggle('met', /\d/.test(password));
        requirements[3].classList.toggle('met', /[^A-Za-z0-9]/.test(password));
    }
    
    // مشاركة الملف الشخصي
    const shareProfileBtn = document.getElementById('shareProfileBtn');
    
    if (shareProfileBtn) {
        shareProfileBtn.addEventListener('click', function() {
            // محاكاة مشاركة الملف الشخصي
            if (navigator.share) {
                navigator.share({
                    title: 'ملف محمد أحمد الشخصي - منصة إتقان',
                    text: 'تعرف على محمد أحمد، عامل محترف في مجال السباكة والكهرباء',
                    url: window.location.href
                })
                .then(() => showNotification('تم مشاركة الملف الشخصي بنجاح', 'success'))
                .catch(() => showNotification('لم يتم مشاركة الملف الشخصي', 'warning'));
            } else {
                // نسخ الرابط
                navigator.clipboard.writeText(window.location.href)
                    .then(() => showNotification('تم نسخ رابط الملف الشخصي', 'success'))
                    .catch(() => showNotification('تعذر نسخ الرابط', 'warning'));
            }
        });
    }
    
    // تعطيل الحساب مؤقتاً
    const deactivateAccountBtn = document.getElementById('deactivateAccount');
    
    if (deactivateAccountBtn) {
        deactivateAccountBtn.addEventListener('click', function() {
            if (confirm('هل أنت متأكد من تعطيل حسابك مؤقتاً؟ سيتم إخفاء ملفك الشخصي وعدم استقبال طلبات جديدة.')) {
                showNotification('جاري تعطيل حسابك...', 'info');
                
                setTimeout(() => {
                    showNotification('تم تعطيل حسابك مؤقتاً', 'success');
                    // هنا يمكنك تحديث حالة الحساب
                }, 2000);
            }
        });
    }
    
    // تسجيل الخروج من جميع الأجهزة
    const logoutAllBtn = document.getElementById('logoutAll');
    
    if (logoutAllBtn) {
        logoutAllBtn.addEventListener('click', function() {
            if (confirm('هل أنت متأكد من تسجيل الخروج من جميع الأجهزة؟')) {
                showNotification('جاري تسجيل الخروج من جميع الأجهزة...', 'info');
                
                setTimeout(() => {
                    showNotification('تم تسجيل الخروج من جميع الأجهزة', 'success');
                    // هنا يمكنك تنفيذ تسجيل الخروج
                }, 2000);
            }
        });
    }
    
    // معالجة النماذج
    const profileForms = document.querySelectorAll('.profile-form');
    
    profileForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // محاكاة حفظ البيانات
            showNotification('جاري حفظ التغييرات...', 'info');
            
            setTimeout(() => {
                showNotification('تم حفظ التغييرات بنجاح', 'success');
            }, 1500);
        });
    });
    
    // أزرار الإلغاء
    const cancelButtons = document.querySelectorAll('#cancelEdit, #cancelWork, #cancelSecurity, #cancelSettings');
    
    cancelButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (confirm('هل تريد تجاهل التغييرات غير المحفوظة؟')) {
                // إعادة تعيين النماذج
                const form = this.closest('form');
                if (form) {
                    form.reset();
                }
                showNotification('تم إلغاء التغييرات', 'info');
            }
        });
    });
    
    // وظيفة عرض الإشعارات
    function showNotification(message, type = 'info') {
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            console.log(`${type}: ${message}`);
        }
    }
    
    // إغلاق النوافذ بالزر Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAvatarModalFunc();
            closeDeleteModalFunc();
        }
    });
});