// JavaScript لصفحة الجداول
document.addEventListener('DOMContentLoaded', function() {
    // عناصر التحكم في النافذة المنبثقة
    const addScheduleBtn = document.getElementById('addSchedule');
    const addScheduleModal = document.getElementById('addScheduleModal');
    const closeModalBtn = document.getElementById('closeModal');
    const cancelScheduleBtn = document.getElementById('cancelSchedule');
    const scheduleForm = document.querySelector('.schedule-form');
    
    // فتح نافذة إضافة موعد
    if (addScheduleBtn) {
        addScheduleBtn.addEventListener('click', function() {
            addScheduleModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // إغلاق نافذة إضافة موعد
    function closeModal() {
        addScheduleModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        scheduleForm.reset();
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    if (cancelScheduleBtn) {
        cancelScheduleBtn.addEventListener('click', closeModal);
    }
    
    // إغلاق النافذة عند النقر خارجها
    addScheduleModal.addEventListener('click', function(e) {
        if (e.target === addScheduleModal) {
            closeModal();
        }
    });
    
    // معالجة نموذج إضافة موعد
    if (scheduleForm) {
        scheduleForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جمع بيانات النموذج
            const formData = {
                title: document.getElementById('appointmentTitle').value,
                date: document.getElementById('appointmentDate').value,
                time: document.getElementById('appointmentTime').value,
                client: document.getElementById('clientName').value,
                location: document.getElementById('appointmentLocation').value,
                notes: document.getElementById('appointmentNotes').value
            };
            
            // هنا يمكنك إرسال البيانات إلى الخادم
            console.log('بيانات الموعد:', formData);
            
            // عرض رسالة نجاح
            showNotification('تم إضافة الموعد بنجاح', 'success');
            
            // إغلاق النافذة
            closeModal();
        });
    }
    
    // التنقل بين الأسابيع
    const prevWeekBtn = document.getElementById('prevWeek');
    const nextWeekBtn = document.getElementById('nextWeek');
    const currentPeriod = document.querySelector('.current-period');
    
    let currentWeek = 0; // الأسبوع الحالي (0 = هذا الأسبوع)
    
    if (prevWeekBtn) {
        prevWeekBtn.addEventListener('click', function() {
            currentWeek--;
            updateWeekDisplay();
        });
    }
    
    if (nextWeekBtn) {
        nextWeekBtn.addEventListener('click', function() {
            currentWeek++;
            updateWeekDisplay();
        });
    }
    
    function updateWeekDisplay() {
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay() + (currentWeek * 7));
        
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        const startText = startOfWeek.toLocaleDateString('ar-EG', options);
        const endText = endOfWeek.toLocaleDateString('ar-EG', options);
        
        if (currentWeek === 0) {
            currentPeriod.innerHTML = `
                <h3>الأسبوع الحالي</h3>
                <p>${startText} - ${endText}</p>
            `;
        } else if (currentWeek === -1) {
            currentPeriod.innerHTML = `
                <h3>الأسبوع الماضي</h3>
                <p>${startText} - ${endText}</p>
            `;
        } else if (currentWeek === 1) {
            currentPeriod.innerHTML = `
                <h3>الأسبوع القادم</h3>
                <p>${startText} - ${endText}</p>
            `;
        } else {
            currentPeriod.innerHTML = `
                <h3>الأسبوع</h3>
                <p>${startText} - ${endText}</p>
            `;
        }
        
        // تحديث الجدول (هنا يمكنك جلب البيانات الجديدة من الخادم)
        showNotification('تم تحديث الجدول', 'info');
    }
    
    // تبديل طريقة العرض
    const viewButtons = document.querySelectorAll('.view-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            // إزالة النشاط من جميع الأزرار
            viewButtons.forEach(btn => btn.classList.remove('active'));
            
            // إضافة النشاط للزر المحدد
            this.classList.add('active');
            
            const viewType = this.dataset.view;
            switchView(viewType);
        });
    });
    
    function switchView(viewType) {
        // هنا يمكنك تبديل طريقة العرض بين الأسبوعي واليومي
        if (viewType === 'day') {
            showNotification('تم التبديل إلى العرض اليومي', 'info');
            // كود لعرض الجدول اليومي
        } else {
            showNotification('تم التبديل إلى العرض الأسبوعي', 'info');
            // كود لعرض الجدول الأسبوعي
        }
    }
    
    // تفاعلية بطاقات المواعيد
    const appointmentCards = document.querySelectorAll('.appointment-card');
    
    appointmentCards.forEach(card => {
        card.addEventListener('click', function() {
            // عرض تفاصيل الموعد
            const time = this.querySelector('.appointment-time').textContent;
            const title = this.querySelector('h4').textContent;
            const client = this.querySelector('.client-name').textContent;
            const location = this.querySelector('.appointment-location').textContent;
            
            showAppointmentDetails({
                time,
                title,
                client,
                location
            });
        });
    });
    
    function showAppointmentDetails(details) {
        // هنا يمكنك عرض نافذة منبثقة بتفاصيل الموعد
        const modalContent = `
            <div class="appointment-details-modal">
                <h3>${details.title}</h3>
                <p><strong>الوقت:</strong> ${details.time}</p>
                <p><strong>${details.client}</strong></p>
                <p><strong>الموقع:</strong> ${details.location}</p>
                <div class="action-buttons">
                    <button class="btn btn-primary">
                        <i class="fas fa-edit"></i>
                        تعديل الموعد
                    </button>
                    <button class="btn btn-outline">
                        <i class="fas fa-directions"></i>
                        الاتجاهات
                    </button>
                </div>
            </div>
        `;
        
        // يمكنك إنشاء نافذة منبثقة مخصصة هنا
        showNotification(`عرض تفاصيل: ${details.title}`, 'info');
    }
    
    // وظيفة عرض الإشعارات
    function showNotification(message, type = 'info') {
        // استخدام نفس وظيفة الإشعارات من الملف الرئيسي
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            // نسخة احتياطية
            const notification = document.createElement('div');
            notification.className = `floating-notification ${type}`;
            notification.innerHTML = `
                <div class="notification-content">
                    <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"></i>
                    <p>${message}</p>
                </div>
                <button class="notification-close">&times;</button>
            `;
            
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                left: 20px;
                background: white;
                padding: 16px 20px;
                border-radius: 12px;
                box-shadow: 0 8px 24px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                gap: 12px;
                z-index: 10000;
                animation: slideIn 0.3s ease;
                border-right: 4px solid ${type === 'success' ? '#2EC4B6' : type === 'warning' ? '#FF9F1C' : '#FF6B35'};
                max-width: 400px;
            `;
            
            document.body.appendChild(notification);
            
            const closeBtn = notification.querySelector('.notification-close');
            closeBtn.addEventListener('click', function() {
                notification.remove();
            });
            
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 5000);
        }
    }
    
    // تهيئة التاريخ في نموذج إضافة موعد
    const today = new Date().toISOString().split('T')[0];
    const appointmentDateInput = document.getElementById('appointmentDate');
    if (appointmentDateInput) {
        appointmentDateInput.min = today;
        appointmentDateInput.value = today;
    }
});