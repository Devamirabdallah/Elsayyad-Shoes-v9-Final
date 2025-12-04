/**
 * سكريبت تحميل مكونات الموقع (الهيدر والفوتر)
 * يتم تحميل الهيدر والفوتر ديناميكياً من مجلد includes
 */

// تحميل الهيدر والفوتر عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    loadComponent('header-container', 'includes/header.html');
    loadComponent('footer-container', 'includes/footer.html');
});

/**
 * وظيفة تحميل المكون
 * @param {string} containerId - معرف الحاوية
 * @param {string} componentPath - مسار ملف المكون
 */
function loadComponent(containerId, componentPath) {
    const container = document.getElementById(containerId);
    
    if (!container) {
        console.warn(`لم يتم العثور على الحاوية: ${containerId}`);
        return;
    }
    
    fetch(componentPath)
        .then(response => {
            if (!response.ok) {
                throw new Error(`فشل تحميل ${componentPath}: ${response.status}`);
            }
            return response.text();
        })
        .then(html => {
            container.innerHTML = html;
            
            // تفعيل السكريبتات بعد تحميل المكون
            if (containerId === 'header-container') {
                initializeHeader();
            } else if (containerId === 'footer-container') {
                initializeFooter();
            }
        })
        .catch(error => {
            console.error('خطأ في تحميل المكون:', error);
            container.innerHTML = `<div style="color: red; padding: 20px;">خطأ في تحميل ${componentPath}</div>`;
        });
}

/**
 * تفعيل وظائف الهيدر بعد التحميل
 */
function initializeHeader() {
    // تفعيل القائمة المحمولة
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenuBtn = document.querySelector('.close-menu');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            if (mobileMenuOverlay) {
                mobileMenuOverlay.classList.add('active');
            }
            document.body.style.overflow = 'hidden';
            
            // تحديث aria-expanded
            this.setAttribute('aria-expanded', 'true');
            mobileMenu.setAttribute('aria-hidden', 'false');
        });
    }
    
    if (closeMenuBtn && mobileMenu) {
        closeMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            if (mobileMenuOverlay) {
                mobileMenuOverlay.classList.remove('active');
            }
            document.body.style.overflow = '';
            
            // تحديث aria-expanded
            if (mobileMenuToggle) {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
            mobileMenu.setAttribute('aria-hidden', 'true');
        });
    }
    
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            this.classList.remove('active');
            document.body.style.overflow = '';
            
            // تحديث aria-expanded
            if (mobileMenuToggle) {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
            if (mobileMenu) {
                mobileMenu.setAttribute('aria-hidden', 'true');
            }
        });
    }
    
    // تحديث الصفحة النشطة في القائمة
    updateActiveNavLink();
    
    // تحديث عدد السلة
    updateCartCount();
    
    // إضافة تأثير الهيدر عند التمرير
    let lastScroll = 0;
    const header = document.querySelector('.main-header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
            } else {
                header.style.boxShadow = '0 3px 15px rgba(0, 0, 0, 0.15)';
            }
            
            lastScroll = currentScroll;
        });
    }
}

/**
 * تفعيل وظائف الفوتر بعد التحميل
 */
function initializeFooter() {
    // تفعيل زر العودة للأعلى
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * تحديث الرابط النشط في القائمة حسب الصفحة الحالية
 */
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.setAttribute('aria-current', 'page');
            link.style.color = 'var(--accent-color)';
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

/**
 * تحديث عدد المنتجات في السلة
 */
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    
    if (cartCountElements.length === 0) return;
    
    // جلب عدد المنتجات من localStorage
    let cartItems = [];
    try {
        const cartData = localStorage.getItem('cart');
        if (cartData) {
            cartItems = JSON.parse(cartData);
        }
    } catch (error) {
        console.error('خطأ في قراءة السلة:', error);
    }
    
    const itemCount = cartItems.length;
    
    cartCountElements.forEach(element => {
        element.textContent = itemCount;
        element.style.display = itemCount > 0 ? 'flex' : 'none';
    });
}

// تصدير الوظائف للاستخدام في أماكن أخرى
if (typeof window !== 'undefined') {
    window.updateCartCount = updateCartCount;
    window.updateActiveNavLink = updateActiveNavLink;
}
