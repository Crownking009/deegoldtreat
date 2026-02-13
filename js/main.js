// DEEGOLD TREATS - Main JavaScript File with Carousel Support

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // =============================
    // Mobile Menu Toggle
    // =============================
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = this.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    navMenu.classList.remove('active');
                    const spans = mobileMenuToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        });
    }
    
    // =============================
    // Hero Carousel
    // =============================
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroIndicators = document.querySelectorAll('.carousel-indicators .indicator');
    const heroPrevBtn = document.querySelector('.carousel-prev');
    const heroNextBtn = document.querySelector('.carousel-next');
    let currentHeroSlide = 0;
    let heroInterval;
    
    function showHeroSlide(index) {
        heroSlides.forEach(slide => slide.classList.remove('active'));
        heroIndicators.forEach(indicator => indicator.classList.remove('active'));
        
        heroSlides[index].classList.add('active');
        heroIndicators[index].classList.add('active');
    }
    
    function nextHeroSlide() {
        currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
        showHeroSlide(currentHeroSlide);
    }
    
    function prevHeroSlide() {
        currentHeroSlide = (currentHeroSlide - 1 + heroSlides.length) % heroSlides.length;
        showHeroSlide(currentHeroSlide);
    }
    
    function startHeroCarousel() {
        heroInterval = setInterval(nextHeroSlide, 5000);
    }
    
    function stopHeroCarousel() {
        clearInterval(heroInterval);
    }
    
    if (heroSlides.length > 0) {
        if (heroNextBtn) {
            heroNextBtn.addEventListener('click', () => {
                nextHeroSlide();
                stopHeroCarousel();
                startHeroCarousel();
            });
        }
        
        if (heroPrevBtn) {
            heroPrevBtn.addEventListener('click', () => {
                prevHeroSlide();
                stopHeroCarousel();
                startHeroCarousel();
            });
        }
        
        heroIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentHeroSlide = index;
                showHeroSlide(currentHeroSlide);
                stopHeroCarousel();
                startHeroCarousel();
            });
        });
        
        startHeroCarousel();
        
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            heroSection.addEventListener('mouseenter', stopHeroCarousel);
            heroSection.addEventListener('mouseleave', startHeroCarousel);
        }
    }
    
    // =============================
    // Testimonials Carousel
    // =============================
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialIndicators = document.querySelectorAll('.testimonial-indicators .indicator');
    const testimonialPrevBtn = document.querySelector('.testimonial-prev');
    const testimonialNextBtn = document.querySelector('.testimonial-next');
    let currentTestimonialSlide = 0;
    let testimonialInterval;
    
    function showTestimonialSlide(index) {
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        testimonialIndicators.forEach(indicator => indicator.classList.remove('active'));
        
        testimonialSlides[index].classList.add('active');
        testimonialIndicators[index].classList.add('active');
    }
    
    function nextTestimonialSlide() {
        currentTestimonialSlide = (currentTestimonialSlide + 1) % testimonialSlides.length;
        showTestimonialSlide(currentTestimonialSlide);
    }
    
    function prevTestimonialSlide() {
        currentTestimonialSlide = (currentTestimonialSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
        showTestimonialSlide(currentTestimonialSlide);
    }
    
    function startTestimonialCarousel() {
        testimonialInterval = setInterval(nextTestimonialSlide, 6000);
    }
    
    function stopTestimonialCarousel() {
        clearInterval(testimonialInterval);
    }
    
    if (testimonialSlides.length > 0) {
        if (testimonialNextBtn) {
            testimonialNextBtn.addEventListener('click', () => {
                nextTestimonialSlide();
                stopTestimonialCarousel();
                startTestimonialCarousel();
            });
        }
        
        if (testimonialPrevBtn) {
            testimonialPrevBtn.addEventListener('click', () => {
                prevTestimonialSlide();
                stopTestimonialCarousel();
                startTestimonialCarousel();
            });
        }
        
        testimonialIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentTestimonialSlide = index;
                showTestimonialSlide(currentTestimonialSlide);
                stopTestimonialCarousel();
                startTestimonialCarousel();
            });
        });
        
        startTestimonialCarousel();
        
        const testimonialsSection = document.querySelector('.testimonials-carousel-wrapper');
        if (testimonialsSection) {
            testimonialsSection.addEventListener('mouseenter', stopTestimonialCarousel);
            testimonialsSection.addEventListener('mouseleave', startTestimonialCarousel);
        }
    }
    
    // =============================
    // Meals Carousel
    // =============================
    const mealSlides = document.querySelectorAll('.meal-carousel-slide');
    const mealIndicators = document.querySelectorAll('.meals-indicators .indicator');
    const mealPrevBtn = document.querySelector('.meals-prev');
    const mealNextBtn = document.querySelector('.meals-next');
    let currentMealSlide = 0;
    let mealInterval;
    
    function showMealSlide(index) {
        mealSlides.forEach(slide => slide.classList.remove('active'));
        mealIndicators.forEach(indicator => indicator.classList.remove('active'));
        
        mealSlides[index].classList.add('active');
        mealIndicators[index].classList.add('active');
    }
    
    function nextMealSlide() {
        currentMealSlide = (currentMealSlide + 1) % mealSlides.length;
        showMealSlide(currentMealSlide);
    }
    
    function prevMealSlide() {
        currentMealSlide = (currentMealSlide - 1 + mealSlides.length) % mealSlides.length;
        showMealSlide(currentMealSlide);
    }
    
    function startMealCarousel() {
        mealInterval = setInterval(nextMealSlide, 7000);
    }
    
    function stopMealCarousel() {
        clearInterval(mealInterval);
    }
    
    if (mealSlides.length > 0) {
        if (mealNextBtn) {
            mealNextBtn.addEventListener('click', () => {
                nextMealSlide();
                stopMealCarousel();
                startMealCarousel();
            });
        }
        
        if (mealPrevBtn) {
            mealPrevBtn.addEventListener('click', () => {
                prevMealSlide();
                stopMealCarousel();
                startMealCarousel();
            });
        }
        
        mealIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentMealSlide = index;
                showMealSlide(currentMealSlide);
                stopMealCarousel();
                startMealCarousel();
            });
        });
        
        startMealCarousel();
        
        const mealsSection = document.querySelector('.meals-carousel-wrapper');
        if (mealsSection) {
            mealsSection.addEventListener('mouseenter', stopMealCarousel);
            mealsSection.addEventListener('mouseleave', startMealCarousel);
        }
    }
    
    // =============================
    // Touch/Swipe Support for Mobile Carousels
    // =============================
    function addSwipeSupport(carouselElement, nextCallback, prevCallback) {
        let touchStartX = 0;
        let touchEndX = 0;
        
        if (carouselElement) {
            carouselElement.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });
            
            carouselElement.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            }, { passive: true });
            
            function handleSwipe() {
                const swipeThreshold = 50;
                const diff = touchStartX - touchEndX;
                
                if (Math.abs(diff) > swipeThreshold) {
                    if (diff > 0) {
                        nextCallback();
                    } else {
                        prevCallback();
                    }
                }
            }
        }
    }
    
    const heroCarousel = document.querySelector('.hero-carousel');
    const testimonialsCarousel = document.querySelector('.testimonials-carousel');
    const mealsCarousel = document.querySelector('.meals-carousel');
    
    addSwipeSupport(heroCarousel, nextHeroSlide, prevHeroSlide);
    addSwipeSupport(testimonialsCarousel, nextTestimonialSlide, prevTestimonialSlide);
    addSwipeSupport(mealsCarousel, nextMealSlide, prevMealSlide);
    
    // =============================
    // Sticky Header on Scroll
    // =============================
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(107, 44, 145, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
        
        lastScroll = currentScroll;
    });
    
    // =============================
    // Smooth Scroll for Anchor Links
    // =============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '') {
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // =============================
    // Back to Top Button
    // =============================
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });
        
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // =============================
    // Holiday Countdown Timer
    // =============================
    const countdownElement = document.getElementById('countdown');
    
    if (countdownElement) {
        const christmasDate = new Date('December 25, 2024 00:00:00').getTime();
        
        const countdownInterval = setInterval(function() {
            const now = new Date().getTime();
            const distance = christmasDate - now;
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            const daysElement = document.getElementById('days');
            const hoursElement = document.getElementById('hours');
            const minutesElement = document.getElementById('minutes');
            const secondsElement = document.getElementById('seconds');
            
            if (daysElement) daysElement.textContent = String(days).padStart(2, '0');
            if (hoursElement) hoursElement.textContent = String(hours).padStart(2, '0');
            if (minutesElement) minutesElement.textContent = String(minutes).padStart(2, '0');
            if (secondsElement) secondsElement.textContent = String(seconds).padStart(2, '0');
            
            if (distance < 0) {
                clearInterval(countdownInterval);
                if (daysElement) daysElement.textContent = '00';
                if (hoursElement) hoursElement.textContent = '00';
                if (minutesElement) minutesElement.textContent = '00';
                if (secondsElement) secondsElement.textContent = '00';
                
                const holidayTitle = document.querySelector('.holiday-title');
                if (holidayTitle) {
                    holidayTitle.textContent = 'Merry Christmas! 🎄';
                }
            }
        }, 1000);
    }
    
    // =============================
    // Animate Elements on Scroll
    // =============================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const animateElements = document.querySelectorAll('.service-card, .stat-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // =============================
    // Add Active State to Navigation
    // =============================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollPosition = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavigation);
    
    // =============================
    // Lazy Loading Images
    // =============================
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    setTimeout(() => {
                        img.style.opacity = '1';
                    }, 100);
                    
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.5s ease';
            imageObserver.observe(img);
        });
    } else {
        lazyImages.forEach(img => {
            img.style.opacity = '1';
        });
    }
    
    // =============================
    // Hero Scroll Indicator
    // =============================
    const heroScroll = document.querySelector('.hero-scroll');
    
    if (heroScroll) {
        heroScroll.addEventListener('click', function() {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = aboutSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // =============================
    // Form Validation Helper
    // =============================
    window.validateEmail = function(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };
    
    window.validatePhone = function(phone) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
    };
    
    // =============================
    // Alert/Notification Helper
    // =============================
    window.showNotification = function(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #6B2C91, #9B59B6)' : 'linear-gradient(135deg, #FFB6C1, #FF8FA3)'};
            color: white;
            padding: 20px 30px;
            border-radius: 50px;
            box-shadow: 0 4px 15px rgba(107, 44, 145, 0.3);
            z-index: 10000;
            font-family: 'Poppins', sans-serif;
            font-weight: 500;
            animation: slideInRight 0.5s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 4000);
    };
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(400px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // =============================
    // Console Welcome Message
    // =============================
    console.log(
        '%c🎂 Welcome to DEEGOLD TREATS! 🎂',
        'font-size: 20px; font-weight: bold; color: #6B2C91; background: linear-gradient(135deg, #FFB6C1, #D4AF37); padding: 10px 20px; border-radius: 10px;'
    );
    console.log(
        '%cSweetening Your Day with Luxury Nigerian Cuisine',
        'font-size: 14px; color: #666; font-style: italic;'
    );
    
});

// =============================
// Utility Functions
// =============================
function formatCurrency(amount) {
    return '₦' + amount.toLocaleString('en-NG');
}

function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-NG', options);
}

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

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatCurrency,
        formatDate,
        debounce
    };
}