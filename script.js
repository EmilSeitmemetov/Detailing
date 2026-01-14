// Navigation scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Modal functions
function openModal(type) {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});

// Form submission
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name') || 'клиент';
    
    // Show success message
    alert(`СПАСИБО, ${name.toUpperCase()}!\n\nВАША ЗАЯВКА ПРИНЯТА В СИСТЕМУ КВАНТОВОЙ ОБРАБОТКИ.\n\nМЕНЕДЖЕР СВЯЖЕТСЯ С ВАМИ В ТЕЧЕНИЕ 12 МИНУТ.`);
    
    // Close modal and reset form
    closeModal();
    e.target.reset();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Current year in footer
document.addEventListener('DOMContentLoaded', () => {
    const yearElements = document.querySelectorAll('.copyright p');
    yearElements.forEach(el => {
        el.innerHTML = el.innerHTML.replace('2024', new Date().getFullYear());
    });
});

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Animate stats counter
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
    }, 20);
}

// Initialize counters when in viewport
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const value = parseInt(statNumber.textContent);
            animateCounter(statNumber, value);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe all stat items
document.querySelectorAll('.stat-item').forEach(item => {
    observer.observe(item);
});

// Add hover effect to service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-20px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Add typing effect to hero subtitle
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const text = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            heroSubtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 30);
        }
    }
    
    // Start typing after 1 second
    setTimeout(typeWriter, 1000);
}

// Portfolio item details
function openPortfolioDetail(type) {
    const details = {
        urus: {
            title: "LAMBORGHINI URUS",
            description: "Полное керамическое покрытие с эффектом лотоса. Стелс-бронирование всех уязвимых зон. Био-химчистка салона из карбона и алькантары.",
            features: ["Нано-керамика 5 лет", "Стелс-бронирование", "Био-химчистка", "УФ-протекция", "Крио-обработка"],
            price: "285 000 ₽",
            duration: "3 дня"
        },
        gclass: {
            title: "MERCEDES-BENZ G 63 AMG",
            description: "Квантовая полировка после бездорожья. Полное восстановление ЛКП. Пожизненная гарантия на все работы.",
            features: ["Квантовая полировка", "Нано-защита", "Химчистка эксклюзивной кожи", "Обработка подвески", "Пожизненная гарантия"],
            price: "195 000 ₽",
            duration: "2 дня"
        },
        audi: {
            title: "AUDI R8 V10 PLUS",
            description: "Био-химчистка спортивного салона. УФ-протекция от выцветания. Полная стерилизация системы вентиляции.",
            features: ["Био-химчистка", "УФ-протекция", "Стерилизация салона", "Полировка карбона", "Защита аудиосистемы"],
            price: "125 000 ₽",
            duration: "1 день"
        },
        bmw: {
            title: "BMW M8 COMPETITION",
            description: "Комплексный пакет 'Пожизненная гарантия'. Все технологии ELYSIUM в одном автомобиле.",
            features: ["Все услуги центра", "Пожизненная гарантия", "Бесплатное обслуживание", "Приоритетный сервис", "Эксклюзивный консьерж"],
            price: "450 000 ₽",
            duration: "5 дней"
        }
    };
    
    const detail = details[type];
    if (!detail) return;
    
    const modal = document.getElementById('bookingModal');
    const form = document.getElementById('bookingForm');
    
    // Update modal content
    const modalContent = modal.querySelector('.modal-content');
    modalContent.innerHTML = `
        <button class="close-modal" onclick="closeModal()">&times;</button>
        <div style="padding: 60px;">
            <h2 class="gradient-text mb-20">${detail.title}</h2>
            <p style="color: var(--text-secondary); margin-bottom: 30px; font-size: 1.2rem;">${detail.description}</p>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 40px 0;">
                ${detail.features.map(feature => `
                    <div style="background: var(--glass-bg); padding: 20px; border-radius: var(--radius); border: 1px solid var(--border);">
                        <i class="fas fa-check" style="color: var(--accent); margin-right: 10px;"></i>
                        <span>${feature}</span>
                    </div>
                `).join('')}
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; margin: 40px 0; padding: 30px; background: var(--glass-bg); border-radius: var(--radius); border: 1px solid var(--border);">
                <div>
                    <div style="font-size: 1.2rem; color: var(--text-secondary);">Стоимость:</div>
                    <div style="font-size: 3rem; font-weight: 900; background: var(--accent-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${detail.price}</div>
                </div>
                <div>
                    <div style="font-size: 1.2rem; color: var(--text-secondary);">Срок выполнения:</div>
                    <div style="font-size: 2rem; font-weight: 700;">${detail.duration}</div>
                </div>
            </div>
            
            <button class="btn btn-primary" style="width: 100%; padding: 20px; font-size: 1.2rem;" onclick="bookService('${type}')">
                <i class="fas fa-calendar-check"></i>
                ЗАБРОНИРОВАТЬ ЭТУ УСЛУГУ
            </button>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function bookService(type) {
    closeModal();
    openModal('booking');
    
    // Autofill service selection
    setTimeout(() => {
        const select = document.querySelector('#bookingForm select');
        if (select) {
            select.value = type === 'urus' ? 'stealth' : 
                          type === 'gclass' ? 'quantum' : 
                          type === 'audi' ? 'bio' : 'nano';
        }
    }, 100);
}

// Portfolio buttons event listeners
document.querySelectorAll('.portfolio-item button').forEach((button, index) => {
    const types = ['urus', 'gclass', 'audi', 'bmw'];
    button.addEventListener('click', () => {
        openPortfolioDetail(types[index]);
    });
});

// Initialize service cards animations
document.addEventListener('DOMContentLoaded', () => {
    // Add animation to service cards on scroll
    const serviceCards = document.querySelectorAll('.service-card');
    const serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        serviceObserver.observe(card);
    });
    
    // Add animation to process items
    const processItems = document.querySelectorAll('.process-item');
    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });
    
    processItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px)';
        item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        processObserver.observe(item);
    });
    
    // Add smooth loading for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
        }
    });
});

// Testimonial slider functionality
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.style.display = i === index ? 'block' : 'none';
    });
}

// Auto-rotate testimonials
setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// Initialize first testimonial
showTestimonial(0);