// JavaScript للتفاعلية الأساسية
document.addEventListener('DOMContentLoaded', function() {
    // تبديل القائمة المتنقلة
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
    
    // التنقل السلس
    const allNavLinks = document.querySelectorAll('.nav-menu a, .footer a[href^="#"]');
    
    allNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // إضافة تأثير التمرير للرأس
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            
            if (document.body.classList.contains('dark-mode')) {
                header.style.background = 'rgba(30, 30, 30, 0.95)';
            }
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            header.style.background = 'white';
            
            if (document.body.classList.contains('dark-mode')) {
                header.style.background = '#1e1e1e';
            }
        }
    });
    
    // تفعيل الأشرطة البيانية في قسم المشكلة
    function animateProblemBars() {
        const chartBars = document.querySelectorAll('.chart-bar');
        
        chartBars.forEach(bar => {
            const percentage = bar.getAttribute('data-percentage');
            const barFill = bar.querySelector('.bar-fill');
            const barPercentage = bar.querySelector('.bar-percentage');
            
            // إعادة تعيين العرض إلى 0% للتحضير للرسوم المتحركة
            if (barFill) barFill.style.width = '0%';
            if (barPercentage) barPercentage.textContent = '0%';
            
            // بدء الرسوم المتحركة بعد تأخير بسيط
            setTimeout(() => {
                let currentWidth = 0;
                const targetWidth = parseInt(percentage);
                const increment = targetWidth / 50;
                
                const animation = setInterval(() => {
                    currentWidth += increment;
                    if (currentWidth >= targetWidth) {
                        currentWidth = targetWidth;
                        clearInterval(animation);
                    }
                    
                    if (barFill) barFill.style.width = currentWidth + '%';
                    if (barPercentage) barPercentage.textContent = Math.round(currentWidth) + '%';
                }, 30);
            }, 300);
        });
    }
    
    // تفعيل الأشرطة عند التمرير إلى القسم
    const problemSection = document.querySelector('.problem-section');
    if (problemSection) {
        const problemObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateProblemBars();
                    problemObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        problemObserver.observe(problemSection);
    }
    
    // رسم بياني للإحصائيات
    const statsChart = document.getElementById('statsChart');
    if (statsChart) {
        const ctx = statsChart.getContext('2d');
        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['السباكة', 'الكهرباء', 'الدهان', 'النجارة', 'التنظيف', 'الصيانة'],
                datasets: [{
                    label: 'عدد الخدمات المقدمة',
                    data: [1200, 1500, 800, 600, 2000, 1100],
                    backgroundColor: [
                        'rgba(46, 91, 255, 0.7)',
                        'rgba(140, 84, 255, 0.7)',
                        'rgba(0, 198, 255, 0.7)',
                        'rgba(52, 199, 89, 0.7)',
                        'rgba(255, 149, 0, 0.7)',
                        'rgba(255, 59, 48, 0.7)'
                    ],
                    borderColor: [
                        'rgba(46, 91, 255, 1)',
                        'rgba(140, 84, 255, 1)',
                        'rgba(0, 198, 255, 1)',
                        'rgba(52, 199, 89, 1)',
                        'rgba(255, 149, 0, 1)',
                        'rgba(255, 59, 48, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.8)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.8)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: 'rgba(255, 255, 255, 0.8)'
                        }
                    }
                }
            }
        });
    }
    
    // تأثيرات العدادات
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserverOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetValue = parseInt(target.getAttribute('data-target'));
                const duration = 2000;
                const step = targetValue / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= targetValue) {
                        current = targetValue;
                        clearInterval(timer);
                    }
                    
                    if (targetValue === 95) {
                        target.textContent = Math.floor(current) + '%';
                    } else {
                        target.textContent = Math.floor(current).toLocaleString();
                    }
                }, 16);
                
                statsObserver.unobserve(target);
            }
        });
    }, statsObserverOptions);
    
    statNumbers.forEach(number => {
        statsObserver.observe(number);
    });
    
    // تبديل الوضع الليلي/النهاري
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');
        
        // التحقق من التفضيل المحفوظ
        if (localStorage.getItem('dark-mode') === 'enabled') {
            document.body.classList.add('dark-mode');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
        
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('dark-mode', 'enabled');
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                localStorage.setItem('dark-mode', 'disabled');
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        });
    }
    
    // عرض الميزات بشكل تفاعلي
    const featureItems = document.querySelectorAll('.feature-item');
    const showcaseItems = document.querySelectorAll('.showcase-item');
    
    featureItems.forEach((item, index) => {
        item.addEventListener('mouseenter', function() {
            // إخفاء جميع عناصر العرض
            showcaseItems.forEach(showcase => {
                showcase.classList.remove('active');
            });
            
            // إظهار العنصر المناسب
            if (showcaseItems[index]) {
                showcaseItems[index].classList.add('active');
            }
        });
    });
    
    // إضافة تأثيرات للعناصر عند التمرير
    const elementsToAnimate = document.querySelectorAll('.step, .account-card, .product-card, .solution-card, .feature-item, .stat-card');
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                animationObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elementsToAnimate.forEach(element => {
        animationObserver.observe(element);
    });
});
