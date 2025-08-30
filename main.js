
const loadingScreen = document.getElementById('loading');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const typingText = document.querySelector('.typing-text');
const cursor = document.querySelector('.cursor');
const skillProgress = document.querySelectorAll('.skill-progress');
const testimonialForm = document.getElementById('testimonial-form');
const testimonialsDisplay = document.getElementById('testimonials-display');
const noTestimonials = document.getElementById('no-testimonials');
const contactForm = document.getElementById('contact-form');
const downloadCv = document.getElementById('download-cv');
const quoteCard = document.getElementById('quote-card');
const dailyQuote = document.getElementById('daily-quote');
const quoteAuthor = document.getElementById('quote-author');


window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    
        setTimeout(() => {
            document.body.classList.add('loaded');
            initializeInfinityAnimations();
        }, 500);
    }, 1500);
});


function initializeInfinityAnimations() {

    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.transitionDelay = `${index * 0.1}s`;
        }, 100);
    });
}


hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});


navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});


window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 300)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
    

    const navbar = document.querySelector('.navbar');
    if (scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});


const phrases = [
    "Hi, I'm Tobiloba Samuel",
    "Full-Stack Web Developer",
    "Future Neurosurgeon",
    "Nigerian Tech Innovator",
    "Code Craftsman",
    "Digital Health Pioneer"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 800;
    }

    setTimeout(typeWriter, typeSpeed);
}


setTimeout(typeWriter, 2000);

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
         
            if (entry.target.classList.contains('skills')) {
                setTimeout(() => {
                    animateSkillBars();
                }, 500);
            }
            
            
            const children = entry.target.querySelectorAll('.skill-item, .goal-item, .project-card, .stat');
            children.forEach((child, index) => {
                setTimeout(() => {
                    child.classList.add('visible');
                }, index * 200);
            });
        }
    });
}, observerOptions);

document.querySelectorAll(`
    .section-header, .about-image, .about-text, .skills-category, 
    .project-card, .quote-card, .testimonial-form, .testimonials-display,
    .resume-text, .resume-visual, .contact-form, .contact-info, .skills
`).forEach(el => {
    observer.observe(el);
});


window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    

    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.2;
        const yPos = -(scrolled * speed);
        const rotate = scrolled * speed * 0.1;
        shape.style.transform = `translate3d(0, ${yPos}px, 0) rotate(${rotate}deg)`;
    });
    

    const sections = document.querySelectorAll('.about, .projects, .resume');
    sections.forEach((section, index) => {
        const speed = 0.1 + (index * 0.05);
        const yPos = -(scrolled * speed);
        section.style.transform = `translate3d(0, ${yPos}px, 0)`;
    });
});


document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 10;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        shape.style.transform += ` translate(${x}px, ${y}px)`;
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const targetPosition = target.offsetTop - 80;
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 1000;
            let start = null;
            
            function animation(currentTime) {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            
            function easeInOutCubic(t, b, c, d) {
                t /= d/2;
                if (t < 1) return c/2*t*t*t + b;
                t -= 2;
                return c/2*(t*t*t + 2) + b;
            }
            
            requestAnimationFrame(animation);
        }
    });
});


function animateSkillBars() {
    skillProgress.forEach(bar => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
            bar.style.width = width;
           
            bar.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.5)';
            setTimeout(() => {
                bar.style.boxShadow = '0 0 10px rgba(0, 255, 136, 0.3)';
            }, 1000);
        }, 300);
    });
}

const quotes = [
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "Code is poetry written in logic, medicine is art painted with science.",
        author: "Tobiloba Samuel"
    },
    {
        text: "Innovation distinguishes between a leader and a follower.",
        author: "Steve Jobs"
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        text: "Technology is best when it brings people together.",
        author: "Matt Mullenweg"
    },
    {
        text: "In the middle of difficulty lies opportunity.",
        author: "Albert Einstein"
    },
    {
        text: "The best way to predict the future is to create it.",
        author: "Peter Drucker"
    },
    {
        text: "From Nigeria to the world, from code to care.",
        author: "Tobiloba Samuel"
    },
    {
        text: "Every line of code is a step towards healing minds.",
        author: "Tobiloba Samuel"
    },
    {
        text: "The intersection of technology and medicine is where miracles happen.",
        author: "Tobiloba Samuel"
    }
];

function getQuoteOfTheDay() {
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const quoteIndex = dayOfYear % quotes.length;
    return quotes[quoteIndex];
}


function displayQuoteOfTheDay() {
    const quote = getQuoteOfTheDay();
    dailyQuote.textContent = `"${quote.text}"`;
    quoteAuthor.textContent = `— ${quote.author}`;
    

    quoteCard.style.opacity = '0';
    quoteCard.style.transform = 'translateY(30px)';
    setTimeout(() => {
        quoteCard.style.opacity = '1';
        quoteCard.style.transform = 'translateY(0)';
    }, 200);
}


displayQuoteOfTheDay();

let testimonials = JSON.parse(localStorage.getItem('testimonials')) || [];

function saveTestimonials() {
    localStorage.setItem('testimonials', JSON.stringify(testimonials));
}


function displayTestimonials() {
    if (testimonials.length === 0) {
        noTestimonials.style.display = 'block';
        return;
    }
    
    noTestimonials.style.display = 'none';
    testimonialsDisplay.innerHTML = '';
    
    testimonials.slice(0, 10).forEach((testimonial, index) => { 
        const testimonialElement = document.createElement('div');
        testimonialElement.className = 'testimonial-item';
        testimonialElement.style.animationDelay = `${index * 0.1}s`;
        testimonialElement.innerHTML = `
            <div class="testimonial-header">
                <div class="testimonial-avatar">
                    ${testimonial.name.charAt(0).toUpperCase()}
                </div>
                <div class="testimonial-info">
                    <h4>${testimonial.name}</h4>
                    <span>${testimonial.role}</span>
                </div>
            </div>
            <div class="testimonial-message">
                "${testimonial.message}"
            </div>
        `;
        testimonialsDisplay.appendChild(testimonialElement);
    });
}


displayTestimonials();


testimonialForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('testimonial-name').value.trim();
    const role = document.getElementById('testimonial-role').value.trim();
    const message = document.getElementById('testimonial-message').value.trim();
    
    if (!name || !role || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (message.length < 10) {
        showNotification('Please provide a more detailed testimonial (at least 10 characters)', 'warning');
        return;
    }
    
    const testimonial = {
        name,
        role,
        message,
        date: new Date().toISOString()
    };
    
    testimonials.unshift(testimonial);
    
   
    if (testimonials.length > 50) {
        testimonials = testimonials.slice(0, 50);
    }
    
    saveTestimonials();
    displayTestimonials();
    

    testimonialForm.reset();
    
    showNotification('Thank you for your testimonial! It means a lot to me. 🙏', 'success');
});


contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    
    if (!name || !email || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (message.length < 10) {
        showNotification('Please provide a more detailed message (at least 10 characters)', 'warning');
        return;
    }
    

    showNotification('Message sent successfully! I\'ll get back to you within 24 hours. 🚀', 'success');
    contactForm.reset();
});


function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


downloadCv.addEventListener('click', (e) => {
    e.preventDefault();
 
    const originalText = downloadCv.innerHTML;
    downloadCv.innerHTML = '<span>Preparing Download...</span><div class="download-icon">⏳</div>';
    downloadCv.style.pointerEvents = 'none';
    
    setTimeout(() => {
     
        downloadCv.style.pointerEvents = 'auto';
       
        showNotification('CV download would start here. Please upload your actual CV PDF to make this functional. 📄', 'info');
    }, 2000);
});


function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 120px;
        right: 20px;
        background: rgba(0, 0, 0, 0.9);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(0, 255, 136, 0.3);
        border-left: 4px solid ${getNotificationColor(type)};
        border-radius: 15px;
        padding: 20px 25px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        max-width: 450px;
        animation: slideInRight 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    `;
    
    document.body.appendChild(notification);
    

    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.4s ease forwards';
            setTimeout(() => {
                notification.remove();
            }, 400);
        }
    }, 6000);
    
 
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.4s ease forwards';
        setTimeout(() => {
            notification.remove();
        }, 400);
    });
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return '✅';
        case 'error': return '❌';
        case 'warning': return '⚠️';
        default: return 'ℹ️';
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success': return 'var(--success-color)';
        case 'error': return 'var(--error-color)';
        case 'warning': return 'var(--warning-color)';
        default: return 'var(--primary-color)';
    }
}


const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(120%) scale(0.8);
            opacity: 0;
        }
        to {
            transform: translateX(0) scale(1);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0) scale(1);
            opacity: 1;
        }
        to {
            transform: translateX(120%) scale(0.8);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 15px;
        color: var(--text-primary);
        font-size: 1.1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: var(--text-secondary);
        cursor: pointer;
        font-size: 1.4rem;
        margin-left: auto;
        padding: 5px;
        width: 25px;
        height: 25px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: var(--transition);
    }
    
    .notification-close:hover {
        color: var(--text-primary);
        background: rgba(255, 255, 255, 0.1);
        transform: scale(1.1);
    }
`;
document.head.appendChild(notificationStyles);


if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition', 'all 0.1s ease');
    document.documentElement.style.setProperty('--infinity-animation', 'none');
    
    
    const floatingShapes = document.querySelectorAll('.shape');
    floatingShapes.forEach(shape => {
        shape.style.animation = 'infinity-float 20s ease-in-out infinite';
    });
}

function throttle(func, wait) {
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


const optimizedScrollHandler = throttle(() => {
  
    requestAnimationFrame(() => {

    });
}, 16);

window.addEventListener('scroll', optimizedScrollHandler);
const optimizedResizeHandler = debounce(() => {
    const isMobile = window.innerWidth <= 768;
    document.body.classList.toggle('mobile', isMobile);
}, 250);

window.addEventListener('resize', optimizedResizeHandler);

document.addEventListener('DOMContentLoaded', () => {
    optimizedResizeHandler();
    

    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    

    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
    });
    
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });
    
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link, index) => {
        link.style.transitionDelay = `${index * 0.05}s`;
    });
    
   
    console.log('%c🚀 Tobiloba Samuel\'s Portfolio Loaded Successfully!', 'color: #00ff88; font-size: 16px; font-weight: bold;');
    console.log('%c💻 Built with HTML, CSS, and JavaScript + Infinity Styling', 'color: #0066ff; font-size: 14px;');
    console.log('%c🧠 Future Neurosurgeon in the making', 'color: #ff0066; font-size: 14px;');
    console.log('%c🇳🇬 Proudly Nigerian', 'color: #00ff88; font-size: 14px;');
    console.log('%c✨ Enhanced with Marcelo-inspired fading effects', 'color: #ffaa00; font-size: 12px;');
});