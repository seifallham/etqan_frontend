// JavaScript لصفحة المحفظة
document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const addFundsBtn = document.getElementById('addFundsBtn');
    const withdrawBtn = document.getElementById('withdrawBtn');
    const addFundsModal = document.getElementById('addFundsModal');
    const withdrawModal = document.getElementById('withdrawModal');
    const closeAddFundsBtn = document.getElementById('closeAddFundsBtn');
    const closeWithdrawBtn = document.getElementById('closeWithdrawBtn');
    const cancelAddFundsBtn = document.getElementById('cancelAddFundsBtn');
    const cancelWithdrawBtn = document.getElementById('cancelWithdrawBtn');
    const addFundsForm = document.getElementById('addFundsForm');
    const withdrawForm = document.getElementById('withdrawForm');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const periodSelect = document.getElementById('periodSelect');
    const transactionItems = document.querySelectorAll('.transaction-item');

    // فتح نافذة إضافة الرصيد
    addFundsBtn.addEventListener('click', function() {
        addFundsModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // إغلاق نافذة إضافة الرصيد
    closeAddFundsBtn.addEventListener('click', closeAddFundsModal);
    cancelAddFundsBtn.addEventListener('click', closeAddFundsModal);

    function closeAddFundsModal() {
        addFundsModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        addFundsForm.reset();
    }

    // فتح نافذة سحب الرصيد
    withdrawBtn.addEventListener('click', function() {
        withdrawModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // إغلاق نافذة سحب الرصيد
    closeWithdrawBtn.addEventListener('click', closeWithdrawModal);
    cancelWithdrawBtn.addEventListener('click', closeWithdrawModal);

    function closeWithdrawModal() {
        withdrawModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        withdrawForm.reset();
    }

    // إغلاق النوافذ عند النقر خارج المحتوى
    addFundsModal.addEventListener('click', function(e) {
        if (e.target === addFundsModal) {
            closeAddFundsModal();
        }
    });

    withdrawModal.addEventListener('click', function(e) {
        if (e.target === withdrawModal) {
            closeWithdrawModal();
        }
    });

    // معالجة إضافة الرصيد
    addFundsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const amount = document.getElementById('amount').value;
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
        
        if (!amount || amount <= 0) {
            showMessage('يرجى إدخال مبلغ صحيح', 'error');
            return;
        }
        
        // محاكاة عملية الإيداع
        showMessage('جاري معالجة طلب الإيداع...', 'success');
        
        setTimeout(() => {
            closeAddFundsModal();
            showMessage(`تم إضافة ${amount} دينار إلى رصيدك بنجاح`, 'success');
            
            // إضافة معاملة جديدة إلى القائمة
            addNewTransaction('income', amount, 'إيداع عبر ' + getPaymentMethodName(paymentMethod));
            
            // تحديث الرصيد
            updateBalance(parseFloat(amount), 'add');
            
        }, 2000);
    });

    // معالجة سحب الرصيد
    withdrawForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const amount = document.getElementById('withdrawAmount').value;
        const withdrawMethod = document.querySelector('input[name="withdrawMethod"]:checked').value;
        
        if (!amount || amount <= 0) {
            showMessage('يرجى إدخال مبلغ صحيح', 'error');
            return;
        }
        
        if (amount < 10) {
            showMessage('الحد الأدنى للسحب هو 10 دينار', 'error');
            return;
        }
        
        // محاكاة عملية السحب
        showMessage('جاري معالجة طلب السحب...', 'success');
        
        setTimeout(() => {
            closeWithdrawModal();
            showMessage(`تم سحب ${amount} دينار من رصيدك بنجاح`, 'success');
            
            // إضافة معاملة جديدة إلى القائمة
            addNewTransaction('expense', amount, 'سحب إلى ' + getWithdrawMethodName(withdrawMethod));
            
            // تحديث الرصيد
            updateBalance(parseFloat(amount), 'withdraw');
            
        }, 2000);
    });

    // الحصول على اسم طريقة الدفع
    function getPaymentMethodName(method) {
        const methods = {
            'card': 'البطاقة المصرفية',
            'bank': 'التحويل البنكي',
            'wallet': 'المحفظة الإلكترونية'
        };
        return methods[method] || 'طريقة الدفع';
    }

    // الحصول على اسم طريقة السحب
    function getWithdrawMethodName(method) {
        const methods = {
            'bank': 'الحساب البنكي',
            'wallet': 'المحفظة الإلكترونية'
        };
        return methods[method] || 'طريقة السحب';
    }

    // إضافة معاملة جديدة إلى القائمة
    function addNewTransaction(type, amount, title) {
        const transactionsList = document.getElementById('transactionsList');
        const transactionId = 'TXN-' + Math.floor(1000 + Math.random() * 9000);
        const now = new Date();
        const dateString = now.toLocaleDateString('ar-EG', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        const timeString = now.toLocaleTimeString('ar-EG', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        const transactionItem = document.createElement('div');
        transactionItem.className = `transaction-item ${type}`;
        transactionItem.setAttribute('data-date', now.toISOString().split('T')[0]);
        
        const iconClass = type === 'income' ? 'fa-plus-circle' : 'fa-shopping-cart';
        const amountClass = type === 'income' ? 'positive' : 'negative';
        const amountSign = type === 'income' ? '+' : '-';
        
        transactionItem.innerHTML = `
            <div class="transaction-icon">
                <i class="fas ${iconClass}"></i>
            </div>
            <div class="transaction-details">
                <h3 class="transaction-title">${title}</h3>
                <p class="transaction-date">${dateString} - ${timeString}</p>
                <span class="transaction-id">#${transactionId}</span>
            </div>
            <div class="transaction-amount ${amountClass}">
                ${amountSign}${parseFloat(amount).toFixed(2)} دينار
            </div>
        `;
        
        // إضافة المعاملة في بداية القائمة
        transactionsList.insertBefore(transactionItem, transactionsList.firstChild);
        
        // إضافة تأثير ظهور
        transactionItem.style.opacity = '0';
        transactionItem.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            transactionItem.style.transition = 'all 0.3s ease';
            transactionItem.style.opacity = '1';
            transactionItem.style.transform = 'translateY(0)';
        }, 100);
    }

    // تحديث الرصيد
    function updateBalance(amount, operation) {
        const balanceAmount = document.querySelector('.balance-amount');
        const currentBalance = parseFloat(balanceAmount.textContent.split(' ')[0]);
        
        let newBalance;
        if (operation === 'add') {
            newBalance = currentBalance + amount;
        } else {
            newBalance = currentBalance - amount;
        }
        
        // تحديث الرصيد مع تأثير
        balanceAmount.style.transform = 'scale(1.1)';
        setTimeout(() => {
            balanceAmount.textContent = newBalance.toFixed(2) + ' دينار';
            balanceAmount.style.transform = 'scale(1)';
        }, 300);
        
        // تحديث الرصيد الكلي
        const totalBalance = document.querySelector('.detail-item:last-child .value');
        const reservedBalance = 45.00; // قيمة ثابتة للرصيد المحجوز
        
        if (operation === 'add') {
            totalBalance.textContent = (newBalance + reservedBalance).toFixed(2) + ' دينار';
        } else {
            totalBalance.textContent = (newBalance + reservedBalance).toFixed(2) + ' دينار';
        }
    }

    // تصفية المعاملات
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // إزالة النشاط من جميع الأزرار
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // إضافة النشاط للزر المحدد
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterTransactions(filter);
        });
    });

    // تصفية المعاملات حسب الفترة
    periodSelect.addEventListener('change', function() {
        const period = this.value;
        filterByPeriod(period);
    });

    // وظيفة تصفية المعاملات حسب النوع
    function filterTransactions(filter) {
        transactionItems.forEach(item => {
            if (filter === 'all') {
                item.style.display = 'flex';
            } else if (filter === 'income' && item.classList.contains('income')) {
                item.style.display = 'flex';
            } else if (filter === 'expense' && item.classList.contains('expense')) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // وظيفة تصفية المعاملات حسب الفترة
    function filterByPeriod(period) {
        const now = new Date();
        
        transactionItems.forEach(item => {
            const transactionDate = new Date(item.getAttribute('data-date'));
            let showItem = true;
            
            if (period !== 'all') {
                const diffTime = now - transactionDate;
                const diffDays = diffTime / (1000 * 60 * 60 * 24);
                
                if (period === 'today' && diffDays >= 1) {
                    showItem = false;
                } else if (period === 'week' && diffDays > 7) {
                    showItem = false;
                } else if (period === 'month' && diffDays > 30) {
                    showItem = false;
                } else if (period === 'year' && diffDays > 365) {
                    showItem = false;
                }
            }
            
            item.style.display = showItem ? 'flex' : 'none';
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
        document.querySelector('.wallet-main').appendChild(messageElement);
        
        // إزالة الرسالة بعد 5 ثوانٍ
        setTimeout(() => {
            messageElement.remove();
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