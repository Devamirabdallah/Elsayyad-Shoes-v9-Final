/**
 * ملف التحسينات والتفاعلات المتقدمة
 * يحتوي على جميع التحسينات الإضافية لتجربة المستخدم
 */

(function() {
    'use strict';

    // ======================================
    // تحسين الأداء - Lazy Loading للصور
    // ======================================
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                            img.classList.add('loaded');
                            observer.unobserve(img);
                        }
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    // ======================================
    // تحسين التمرير السلس
    // ======================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '#!') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ======================================
    // إضافة تأثيرات الماوس على البطاقات
    // ======================================
    function initCardEffects() {
        const cards = document.querySelectorAll('.product-card, .feature-card, .testimonial-card, .vision-card, .team-member');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = '';
            });
        });
    }

    // ======================================
    // تأثير المؤشر المخصص
    // ======================================
    function initCustomCursor() {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid var(--accent-color);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.2s ease, opacity 0.2s ease;
            opacity: 0;
        `;
        document.body.appendChild(cursor);

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });

        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // تكبير المؤشر عند التحويم على الروابط والأزرار
        document.querySelectorAll('a, button, .btn').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.backgroundColor = 'rgba(255, 102, 0, 0.2)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.backgroundColor = 'transparent';
            });
        });
    }

    // ======================================
    // عداد الأرقام المتحرك
    // ======================================
    function initCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            updateCounter();
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    animateCounter(entry.target);
                    entry.target.classList.add('counted');
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // ======================================
    // تأثير الكتابة التلقائية
    // ======================================
    function initTypewriter() {
        const elements = document.querySelectorAll('[data-typewriter]');
        
        elements.forEach(element => {
            const text = element.dataset.typewriter;
            const speed = parseInt(element.dataset.speed) || 50;
            let index = 0;
            element.textContent = '';

            function type() {
                if (index < text.length) {
                    element.textContent += text.charAt(index);
                    index++;
                    setTimeout(type, speed);
                }
            }

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && index === 0) {
                        type();
                        observer.unobserve(element);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(element);
        });
    }

    // ======================================
    // تأثير الجزيئات في الخلفية
    // ======================================
    function initParticles() {
        const hero = document.querySelector('.hero, .about-header, .cart-header');
        if (!hero) return;

        const canvas = document.createElement('canvas');
        canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        hero.style.position = 'relative';
        hero.insertBefore(canvas, hero.firstChild);

        const ctx = canvas.getContext('2d');
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;

        const particles = [];
        const particleCount = 50;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                this.opacity = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > canvas.width) this.x = 0;
                if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                if (this.y < 0) this.y = canvas.height;
            }

            draw() {
                ctx.fillStyle = `rgba(255, 102, 0, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            requestAnimationFrame(animate);
        }
        animate();

        window.addEventListener('resize', () => {
            canvas.width = hero.offsetWidth;
            canvas.height = hero.offsetHeight;
        });
    }

    // ======================================
    // تحسين نموذج البحث
    // ======================================
    function initSearchEnhancement() {
        const searchInputs = document.querySelectorAll('input[type="search"], .search-input');
        
        searchInputs.forEach(input => {
            // إضافة أيقونة البحث
            const wrapper = document.createElement('div');
            wrapper.className = 'search-wrapper';
            wrapper.style.position = 'relative';
            input.parentNode.insertBefore(wrapper, input);
            wrapper.appendChild(input);

            const icon = document.createElement('i');
            icon.className = 'fas fa-search';
            icon.style.cssText = `
                position: absolute;
                left: 15px;
                top: 50%;
                transform: translateY(-50%);
                color: var(--text-light);
                pointer-events: none;
            `;
            wrapper.appendChild(icon);

            // تأثير التركيز
            input.addEventListener('focus', () => {
                wrapper.style.boxShadow = '0 0 0 3px rgba(255, 102, 0, 0.2)';
            });

            input.addEventListener('blur', () => {
                wrapper.style.boxShadow = '';
            });
        });
    }

    // ======================================
    // تحسين النماذج
    // ======================================
    function initFormEnhancements() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                // إضافة تأثيرات التحقق
                input.addEventListener('blur', function() {
                    if (this.validity.valid) {
                        this.classList.add('valid');
                        this.classList.remove('invalid');
                    } else if (this.value) {
                        this.classList.add('invalid');
                        this.classList.remove('valid');
                    }
                });

                // إضافة عداد الأحرف للـ textarea
                if (input.tagName === 'TEXTAREA' && input.maxLength > 0) {
                    const counter = document.createElement('div');
                    counter.className = 'char-counter';
                    counter.style.cssText = `
                        text-align: left;
                        font-size: 0.85rem;
                        color: var(--text-light);
                        margin-top: 5px;
                    `;
                    input.parentNode.insertBefore(counter, input.nextSibling);

                    const updateCounter = () => {
                        const remaining = input.maxLength - input.value.length;
                        counter.textContent = `${input.value.length} / ${input.maxLength}`;
                        counter.style.color = remaining < 20 ? 'var(--danger-color)' : 'var(--text-light)';
                    };

                    input.addEventListener('input', updateCounter);
                    updateCounter();
                }
            });
        });
    }

    // ======================================
    // تأثير التوازي (Parallax)
    // ======================================
    function initParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.dataset.parallax) || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // ======================================
    // تحسين الأداء - Debounce
    // ======================================
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // ======================================
    // إضافة مؤشر التقدم في القراءة
    // ======================================
    function initReadingProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--accent-color), var(--accent-color-dark));
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);

        const updateProgress = debounce(() => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrolled = window.pageYOffset;
            const progress = (scrolled / documentHeight) * 100;
            progressBar.style.width = progress + '%';
        }, 10);

        window.addEventListener('scroll', updateProgress);
        updateProgress();
    }

    // ======================================
    // تهيئة جميع التحسينات
    // ======================================
    function init() {
        // تحقق من تحميل DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // تفعيل التحسينات
        initLazyLoading();
        initSmoothScroll();
        initCardEffects();
        initCounters();
        initTypewriter();
        initSearchEnhancement();
        initFormEnhancements();
        initParallax();
        initReadingProgress();

        // تفعيل التحسينات المتقدمة فقط على الشاشات الكبيرة
        if (window.innerWidth > 768) {
            // initCustomCursor(); // اختياري
            // initParticles(); // اختياري - قد يؤثر على الأداء
        }

        console.log('✨ تم تفعيل جميع التحسينات بنجاح!');
    }

    // بدء التهيئة
    init();

})();
