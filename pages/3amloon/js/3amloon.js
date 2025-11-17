// 3amloon Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // تبديل الشريط الجانبي
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
        });
    }
    
    // تبديل الوضع الليلي
    const themeToggle = document.getElementById('theme-toggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            // تغيير الأيقونة
            const icon = themeToggle.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
            
            // حفظ التفضيل في localStorage
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        });
        
        // تحميل تفضيل الوضع الليلي
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
            const icon = themeToggle.querySelector('i');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
    
    // معالجة أزرار قبول/رفض الطلبات
    const acceptButtons = document.querySelectorAll('.btn-accept');
    const rejectButtons = document.querySelectorAll('.btn-reject');
    
    acceptButtons.forEach(button => {
        button.addEventListener('click', function() {
            const orderItem = this.closest('.order-item');
            showNotification('تم قبول الطلب بنجاح', 'success');
            orderItem.remove();
        });
    });
    
    rejectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const orderItem = this.closest('.order-item');
            if (confirm('هل أنت متأكد من رفض هذا الطلب؟')) {
                showNotification('تم رفض الطلب', 'warning');
                orderItem.remove();
            }
        });
    });
    
    // وظيفة عرض الإشعارات
    function showNotification(message, type = 'info') {
        // إنشاء عنصر الإشعار
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <p>${message}</p>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        // إضافة الأنماط
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            background: white;
            padding: 16px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            border-right: 4px solid ${type === 'success' ? '#2EC4B6' : type === 'warning' ? '#FF9F1C' : '#FF6B35'};
        `;
        
        document.body.appendChild(notification);
        
        // إضافة زر الإغلاق
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', function() {
            notification.remove();
        });
        
        // إزالة تلقائية بعد 5 ثوان
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
    
    // إضافة أنماط للرسوم المتحركة
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(-100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .notification-close {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            color: #6C757D;
        }
    `;
    document.head.appendChild(style);
    
    // محاكاة بيانات الرسم البياني
    simulateChartData();
    
    function simulateChartData() {
        const bars = document.querySelectorAll('.bar');
        bars.forEach(bar => {
            // إضافة تأثير hover
            bar.addEventListener('mouseenter', function() {
                this.style.transform = 'scaleY(1.1)';
            });
            
            bar.addEventListener('mouseleave', function() {
                this.style.transform = 'scaleY(1)';
            });
        });
    }
    
    // تحديث حالة الاتصال
    updateOnlineStatus();
    
    function updateOnlineStatus() {
        const statusIndicator = document.querySelector('.status-indicator');
        const statusText = document.querySelector('.online-status span');
        
        // محاكاة تغيير حالة الاتصال
        setInterval(() => {
            if (Math.random() > 0.1) { // 90% من الوقت يكون متصلاً
                statusIndicator.className = 'status-indicator online';
                statusText.textContent = 'متصل';
            } else {
                statusIndicator.className = 'status-indicator';
                statusIndicator.style.background = '#6C757D';
                statusText.textContent = 'غير متصل';
            }
        }, 10000); // كل 10 ثوان
    }
});

// تحسين وظيفة تبديل الوضع الليلي
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('.theme-text');
    
    // تحميل تفضيل الوضع الليلي من localStorage
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    if (isDarkMode) {
        enableDarkMode();
    }
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            enableDarkMode();
        } else {
            disableDarkMode();
        }
        
        // حفظ التفضيل
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });
    
    function enableDarkMode() {
        document.body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        themeText.textContent = 'الوضع النهاري';
        themeToggle.classList.add('active');
        showNotification('تم تفعيل الوضع الليلي', 'success');
    }
    
    function disableDarkMode() {
        document.body.classList.remove('dark-mode');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        themeText.textContent = 'الوضع الليلي';
        themeToggle.classList.remove('active');
        showNotification('تم تفعيل الوضع النهاري', 'success');
    }
    
    // إضافة تأثيرات إضافية
    themeToggle.addEventListener('mouseenter', function() {
        if (!this.classList.contains('active')) {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        }
    });
    
    themeToggle.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    // دعم اختصار لوحة المفاتيح (Ctrl+Shift+L)
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.shiftKey && e.key === 'L') {
            e.preventDefault();
            themeToggle.click();
        }
    });
});

// وظيفة زر الإشعارات - التمرير إلى قسم الإشعارات
    const notificationBell = document.getElementById('notificationBell');
    
    if (notificationBell) {
        notificationBell.addEventListener('click', function() {
            const notificationsSection = document.getElementById('notifications-section');
            if (notificationsSection) {
                // إضافة تأثير مرئي قبل التمرير
                notificationsSection.style.transition = 'all 0.5s ease';
                notificationsSection.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.3)';
                
                // التمرير السلس إلى قسم الإشعارات
                notificationsSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // إزالة التأثير بعد التمرير
                setTimeout(() => {
                    notificationsSection.style.boxShadow = 'none';
                }, 1500);
                
                // إضافة فئة نشطة للإشعارات غير المقروءة
                const unreadNotifications = document.querySelectorAll('.notification-item.unread');
                unreadNotifications.forEach(notification => {
                    notification.style.animation = 'highlight 2s ease';
                });
            }
        });
    }