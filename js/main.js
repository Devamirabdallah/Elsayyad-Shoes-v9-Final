// تفعيل القائمة المتنقلة للشاشات الصغيرة
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // تأثيرات التمرير السلس للروابط
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // إغلاق القائمة المتنقلة بعد النقر على رابط
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });
    
    // تأثيرات ظهور العناصر عند التمرير
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animated');
            }
        });
    };
    
    // تفعيل تأثيرات التمرير
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // تشغيل مرة واحدة عند تحميل الصفحة
    
    // تفعيل عداد المنتجات في السلة
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    let cartCount = 0;
    const cartBadge = document.querySelector('.cart-badge');
    
    if (addToCartButtons.length > 0 && cartBadge) {
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function() {
                cartCount++;
                cartBadge.textContent = cartCount;
                cartBadge.classList.add('active');
                
                // إظهار رسالة تأكيد إضافة المنتج
                const productName = this.getAttribute('data-product');
                showNotification(`تم إضافة ${productName} إلى السلة`);
            });
        });
    }
    
    // عرض إشعارات للمستخدم
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // إظهار الإشعار
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // إخفاء الإشعار بعد 3 ثواني
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // تفعيل صور المنتج 360 درجة
    const productImages = document.querySelectorAll('.product-360');
    
    if (productImages.length > 0) {
        productImages.forEach(image => {
            let isDragging = false;
            let startX;
            let currentFrame = 0;
            const totalFrames = parseInt(image.getAttribute('data-frames')) || 36;
            const imageUrl = image.getAttribute('data-image-url');
            
            image.addEventListener('mousedown', function(e) {
                isDragging = true;
                startX = e.clientX;
                image.style.cursor = 'grabbing';
            });
            
            window.addEventListener('mouseup', function() {
                isDragging = false;
                image.style.cursor = 'grab';
            });
            
            window.addEventListener('mousemove', function(e) {
                if (!isDragging) return;
                
                const deltaX = e.clientX - startX;
                if (Math.abs(deltaX) > 5) {
                    currentFrame = (currentFrame + (deltaX > 0 ? 1 : -1)) % totalFrames;
                    if (currentFrame < 0) currentFrame = totalFrames - 1;
                    
                    image.style.backgroundImage = `url(${imageUrl.replace('{frame}', currentFrame)})`;
                    startX = e.clientX;
                }
            });
        });
    }
    
    // تفعيل نموذج جرب بنفسك
    const tryAtHomeForm = document.getElementById('try-at-home-form');
    
    if (tryAtHomeForm) {
        tryAtHomeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // التحقق من صحة البيانات
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            const size = document.getElementById('size').value;
            
            if (!name || !phone || !address || !size) {
                showNotification('يرجى ملء جميع الحقول المطلوبة');
                return;
            }
            
            // محاكاة إرسال النموذج
            showNotification('تم استلام طلبك بنجاح! سنتواصل معك قريباً');
            tryAtHomeForm.reset();
        });
    }
    
    // تفعيل نموذج التواصل
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // التحقق من صحة البيانات
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const message = document.getElementById('contact-message').value;
            
            if (!name || !email || !message) {
                showNotification('يرجى ملء جميع الحقول المطلوبة');
                return;
            }
            
            // محاكاة إرسال النموذج
            showNotification('تم إرسال رسالتك بنجاح! سنرد عليك قريباً');
            contactForm.reset();
        });
    }
});