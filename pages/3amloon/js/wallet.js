// JavaScript لصفحة المحفظة
document.addEventListener('DOMContentLoaded', function() {
    // عناصر التحكم في النوافذ المنبثقة
    const withdrawBtn = document.getElementById('withdrawBtn');
    const withdrawModal = document.getElementById('withdrawModal');
    const closeWithdrawModal = document.getElementById('closeWithdrawModal');
    const cancelWithdraw = document.getElementById('cancelWithdraw');
    const withdrawForm = document.querySelector('.withdraw-form');
    
    const addMethodBtn = document.getElementById('addMethodBtn');
    const addMethodModal = document.getElementById('addMethodModal');
    const closeMethodModal = document.getElementById('closeMethodModal');
    const cancelMethod = document.getElementById('cancelMethod');
    const methodForm = document.querySelector('.method-form');
    
    // فتح نافذة سحب الأموال
    if (withdrawBtn) {
        withdrawBtn.addEventListener('click', function() {
            withdrawModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            initializeWithdrawForm();
        });
    }
    
    // إغلاق نافذة سحب الأموال
    function closeWithdrawModalFunc() {
        withdrawModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (withdrawForm) withdrawForm.reset();
    }
    
    if (closeWithdrawModal) {
        closeWithdrawModal.addEventListener('click', closeWithdrawModalFunc);
    }
    
    if (cancelWithdraw) {
        cancelWithdraw.addEventListener('click', closeWithdrawModalFunc);
    }
    
    // فتح نافذة إضافة طريقة دفع
    if (addMethodBtn) {
        addMethodBtn.addEventListener('click', function() {
            addMethodModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // إغلاق نافذة إضافة طريقة دفع
    function closeMethodModalFunc() {
        addMethodModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (methodForm) methodForm.reset();
        hideBankFields();
    }
    
    if (closeMethodModal) {
        closeMethodModal.addEventListener('click', closeMethodModalFunc);
    }
    
    if (cancelMethod) {
        cancelMethod.addEventListener('click', closeMethodModalFunc);
    }
    
    // إغلاق النوافذ عند النقر خارجها
    withdrawModal.addEventListener('click', function(e) {
        if (e.target === withdrawModal) {
            closeWithdrawModalFunc();
        }
    });
    
    addMethodModal.addEventListener('click', function(e) {
        if (e.target === addMethodModal) {
            closeMethodModalFunc();
        }
    });
    
    // تهيئة نموذج السحب
    function initializeWithdrawForm() {
        const amountInput = document.getElementById('withdrawAmount');
        const amountRange = document.getElementById('amountRange');
        const summaryAmount = document.getElementById('summaryAmount');
        const summaryFees = document.getElementById('summaryFees');
        const summaryTotal = document.getElementById('summaryTotal');
        
        if (amountInput && amountRange) {
            // المزامنة بين المدخل والشريط المنزلق
            amountInput.addEventListener('input', function() {
                amountRange.value = this.value;
                updateWithdrawSummary();
            });
            
            amountRange.addEventListener('input', function() {
                amountInput.value = this.value;
                updateWithdrawSummary();
            });
            
            // تعيين القيمة الافتراضية
            amountInput.value = amountRange.value;
            updateWithdrawSummary();
        }
        
        function updateWithdrawSummary() {
            const amount = parseFloat(amountInput.value) || 0;
            const fees = calculateFees(amount);
            const total = amount - fees;
            
            if (summaryAmount) summaryAmount.textContent = formatCurrency(amount);
            if (summaryFees) summaryFees.textContent = formatCurrency(fees);
            if (summaryTotal) summaryTotal.textContent = formatCurrency(total);
        }
        
        function calculateFees(amount) {
            // رسوم ثابتة 2% مع حد أدنى 5 ريال
            const percentageFee = amount * 0.02;
            return Math.max(percentageFee, 5);
        }
        
        function formatCurrency(amount) {
            return amount.toFixed(2) + ' ر.س';
        }
    }
    
    // معالجة نموذج سحب الأموال
    if (withdrawForm) {
        withdrawForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const amount = document.getElementById('withdrawAmount').value;
            const method = document.getElementById('withdrawMethod').value;
            
            if (!amount || !method) {
                showNotification('يرجى ملء جميع الحقول', 'warning');
                return;
            }
            
            // محاكاة عملية السحب
            simulateWithdrawal(amount, method);
        });
    }
    
    function simulateWithdrawal(amount, method) {
        // عرض تحميل
        const submitBtn = withdrawForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري المعالجة...';
        submitBtn.disabled = true;
        
        // محاكاة الانتظار
        setTimeout(() => {
            showNotification(`تم تقديم طلب سحب مبلغ ${amount} ر.س بنجاح`, 'success');
            closeWithdrawModalFunc();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // إضافة معاملة جديدة للقائمة
            addNewTransaction({
                type: 'withdrawal',
                amount: parseFloat(amount),
                method: method,
                status: 'pending'
            });
        }, 2000);
    }
    
    // معالجة نموذج إضافة طريقة دفع
    if (methodForm) {
        const methodType = document.getElementById('methodType');
        
        // إظهار/إخفاء حقول البنك
        methodType.addEventListener('change', function() {
            if (this.value === 'bank') {
                showBankFields();
            } else {
                hideBankFields();
            }
        });
        
        methodForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const type = methodType.value;
            const name = document.getElementById('accountName').value;
            const number = document.getElementById('accountNumber').value;
            const isDefault = document.getElementById('setDefault').checked;
            
            if (!type || !name || !number) {
                showNotification('يرجى ملء جميع الحقول', 'warning');
                return;
            }
            
            // إضافة طريقة الدفع الجديدة
            addPaymentMethod({
                type: type,
                name: name,
                number: number,
                isDefault: isDefault
            });
            
            showNotification('تم إضافة طريقة الدفع بنجاح', 'success');
            closeMethodModalFunc();
        });
    }
    
    function showBankFields() {
        const bankFields = document.querySelectorAll('.bank-fields');
        bankFields.forEach(field => {
            field.style.display = 'block';
        });
    }
    
    function hideBankFields() {
        const bankFields = document.querySelectorAll('.bank-fields');
        bankFields.forEach(field => {
            field.style.display = 'none';
        });
    }
    
    function addPaymentMethod(method) {
        // هنا يمكنك إرسال البيانات إلى الخادم
        console.log('طريقة الدفع الجديدة:', method);
        
        // إضافة البطاقة الجديدة للواجهة
        const methodsGrid = document.querySelector('.methods-grid');
        if (methodsGrid) {
            const methodCard = createMethodCard(method);
            methodsGrid.appendChild(methodCard);
        }
    }
    
    function createMethodCard(method) {
        const card = document.createElement('div');
        card.className = 'method-card';
        
        const iconClass = getMethodIcon(method.type);
        const typeName = getMethodTypeName(method.type);
        
        card.innerHTML = `
            <div class="method-header">
                <div class="method-icon">
                    <i class="${iconClass}"></i>
                </div>
                <div class="method-info">
                    <h4>${method.name}</h4>
                    <p>${typeName}</p>
                </div>
                <div class="method-actions">
                    <button class="btn-icon edit-method">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </div>
            <div class="method-details">
                <span class="account-number">${formatAccountNumber(method.number)}</span>
                ${method.isDefault ? '<span class="default-badge">افتراضي</span>' : ''}
            </div>
        `;
        
        return card;
    }
    
    function getMethodIcon(type) {
        switch(type) {
            case 'bank': return 'fas fa-university';
            case 'wallet': return 'fas fa-mobile-alt';
            case 'card': return 'fas fa-credit-card';
            default: return 'fas fa-wallet';
        }
    }
    
    function getMethodTypeName(type) {
        switch(type) {
            case 'bank': return 'حساب بنكي';
            case 'wallet': return 'محفظة إلكترونية';
            case 'card': return 'بطاقة ائتمان';
            default: return 'طريقة دفع';
        }
    }
    
    function formatAccountNumber(number) {
        // إظهار أول 4 وأخر 4 أرقام فقط
        if (number.length <= 8) return number;
        return number.substring(0, 4) + '**' + number.substring(number.length - 4);
    }
    
    function addNewTransaction(transaction) {
        const transactionsList = document.querySelector('.transactions-list');
        if (transactionsList) {
            const transactionItem = createTransactionItem(transaction);
            transactionsList.insertBefore(transactionItem, transactionsList.firstChild);
        }
    }
    
    function createTransactionItem(transaction) {
        const item = document.createElement('div');
        item.className = `transaction-item ${transaction.type}`;
        
        const icon = transaction.type === 'income' ? 'fa-arrow-down' : 
                    transaction.type === 'withdrawal' ? 'fa-arrow-up' : 'fa-clock';
        
        const amountClass = transaction.type === 'income' ? 'positive' : 
                          transaction.type === 'withdrawal' ? 'negative' : 'pending';
        
        const statusText = transaction.status === 'completed' ? 'مكتمل' : 'معلق';
        const statusClass = transaction.status === 'completed' ? 'completed' : 'pending';
        
        item.innerHTML = `
            <div class="transaction-icon">
                <i class="fas ${icon}"></i>
            </div>
            <div class="transaction-details">
                <h4>${getTransactionTitle(transaction)}</h4>
                <p>${getTransactionDescription(transaction)}</p>
                <span class="transaction-date">الآن - ${new Date().toLocaleTimeString('ar-EG', {hour: '2-digit', minute:'2-digit'})}</span>
            </div>
            <div class="transaction-amount">
                <span class="amount ${amountClass}">${transaction.type === 'income' ? '+' : '-'}${transaction.amount} ر.س</span>
                <span class="status ${statusClass}">${statusText}</span>
            </div>
        `;
        
        return item;
    }
    
    function getTransactionTitle(transaction) {
        switch(transaction.type) {
            case 'income': return 'إيداع رصيد';
            case 'withdrawal': return 'سحب إلى البنك';
            default: return 'معاملة';
        }
    }
    
    function getTransactionDescription(transaction) {
        switch(transaction.type) {
            case 'income': return 'دفعة طلب جديد';
            case 'withdrawal': return `طلب سحب - ${transaction.method}`;
            default: return 'معاملة جديدة';
        }
    }
    
    // تصفية المعاملات
    const transactionFilter = document.getElementById('transactionFilter');
    if (transactionFilter) {
        transactionFilter.addEventListener('change', function() {
            filterTransactions(this.value);
        });
    }
    
    function filterTransactions(filter) {
        const transactions = document.querySelectorAll('.transaction-item');
        
        transactions.forEach(transaction => {
            if (filter === 'all' || transaction.classList.contains(filter)) {
                transaction.style.display = 'flex';
            } else {
                transaction.style.display = 'none';
            }
        });
    }
    
    // زر تحميل المزيد
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // محاكاة تحميل المزيد من المعاملات
            simulateLoadMoreTransactions();
        });
    }
    
    function simulateLoadMoreTransactions() {
        loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحميل...';
        loadMoreBtn.disabled = true;
        
        setTimeout(() => {
            // إضافة معاملات جديدة
            const newTransactions = [
                { type: 'income', amount: 300, status: 'completed' },
                { type: 'withdrawal', amount: 800, status: 'completed' },
                { type: 'income', amount: 150, status: 'pending' }
            ];
            
            newTransactions.forEach(transaction => {
                addNewTransaction(transaction);
            });
            
            showNotification('تم تحميل المزيد من المعاملات', 'info');
            loadMoreBtn.innerHTML = '<i class="fas fa-redo"></i> تحميل المزيد';
            loadMoreBtn.disabled = false;
        }, 1500);
    }
    
    // زر تصدير البيانات
    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            exportTransactions();
        });
    }
    
    function exportTransactions() {
        // محاكاة تصدير البيانات
        showNotification('جاري تحضير ملف التصدير...', 'info');
        
        setTimeout(() => {
            showNotification('تم تصدير البيانات بنجاح', 'success');
            // هنا يمكنك تنزيل الملف فعلياً
        }, 2000);
    }
    
    // وظيفة عرض الإشعارات
    function showNotification(message, type = 'info') {
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            console.log(`${type}: ${message}`);
        }
    }
    
    // تحرير طرق الدفع
    document.addEventListener('click', function(e) {
        if (e.target.closest('.edit-method')) {
            e.preventDefault();
            showNotification('سيتم تفعيل خاصية التعديل قريباً', 'info');
        }
    });
});