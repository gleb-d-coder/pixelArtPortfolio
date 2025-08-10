// =======================================
// ПИКСЕЛЬ-АРТ ПОРТФОЛИО - JAVASCRIPT
// Автор: Глеб
// =======================================

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех функций
    initNavigation();
    initHero();
    initPortfolio();
    initAbout();
    initContact();
    initScrollEffects();
    initAnimations();
});

// =======================================
// НАВИГАЦИЯ
// =======================================
function initNavigation() {
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Скролл эффект для хедера
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Мобильное меню
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Плавный скролл и активные ссылки
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Закрываем мобильное меню
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                
                // Плавный скролл
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Обновляем активную ссылку
                updateActiveNavLink(this);
            }
        });
    });

    // Обновление активной ссылки при скролле
    window.addEventListener('scroll', updateActiveNavOnScroll);
}

function updateActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            const activeLink = document.querySelector(`a[href="#${sectionId}"]`);
            if (activeLink) {
                updateActiveNavLink(activeLink);
            }
        }
    });
}

// =======================================
// HERO СЕКЦИЯ
// =======================================
function initHero() {
    initTypewriter();
    initPixelRain();
}

function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter');
    if (!typewriterElement) return;

    const texts = [
        'ПИКСЕЛЬ-АРТ ХУДОЖНИК',
        'ГЕЙМДЕВ ДИЗАЙНЕР',
        '8-BIT ИЛЛЮСТРАТОР',
        'РЕТРО АНИМАТОР'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // Пауза в конце
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500; // Пауза перед новым текстом
        }

        setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();
}

function initPixelRain() {
    // Создание дополнительных пиксельных элементов для анимации
    const heroBackground = document.querySelector('.hero-bg');
    if (!heroBackground) return;

    // Создаем пиксельные частицы
    for (let i = 0; i < 50; i++) {
        const pixel = document.createElement('div');
        pixel.classList.add('floating-pixel');
        pixel.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: ${getRandomPixelColor()};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatPixel ${Math.random() * 10 + 5}s linear infinite;
            opacity: ${Math.random() * 0.5 + 0.3};
        `;
        heroBackground.appendChild(pixel);
    }
}

function getRandomPixelColor() {
    const colors = ['#ff6b35', '#ffcc00', '#39ff14', '#00d4ff', '#ff007f', '#8a2be2'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// =======================================
// ПОРТФОЛИО
// =======================================
function initPortfolio() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const viewButtons = document.querySelectorAll('.view-btn');

    // Фильтрация портфолио
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Обновляем активную кнопку
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Фильтруем элементы
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Модальные окна для проектов
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const projectId = this.getAttribute('data-project');
            openProjectModal(projectId);
        });
    });

    // Lazy loading для изображений
    initLazyLoading();
}

function openProjectModal(projectId) {
    const modal = document.getElementById('portfolio-modal');
    const modalBody = document.getElementById('modal-body');
    
    // Данные проектов (в реальном проекте можно загружать из API)
    const projectData = getProjectData(projectId);
    
    modalBody.innerHTML = `
        <div class="modal-project">
            <img src="${projectData.image}" alt="${projectData.title}" class="modal-image">
            <div class="modal-info">
                <h2 class="modal-title">${projectData.title}</h2>
                <p class="modal-description">${projectData.description}</p>
                <div class="modal-details">
                    <div class="detail-item">
                        <strong>Категория:</strong> ${projectData.category}
                    </div>
                    <div class="detail-item">
                        <strong>Инструменты:</strong> ${projectData.tools}
                    </div>
                    <div class="detail-item">
                        <strong>Год:</strong> ${projectData.year}
                    </div>
                </div>
                <div class="modal-buttons">
                    <a href="${projectData.demoUrl}" target="_blank" class="btn btn-primary pixel-btn">ДЕМО</a>
                    <a href="${projectData.sourceUrl}" target="_blank" class="btn btn-secondary pixel-btn">КОД</a>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function getProjectData(projectId) {
    const projects = {
        game1: {
            title: 'Ретро Платформер',
            description: 'Классическая 2D игра-платформер в стиле 16-bit эпохи. Включает уникальные пиксельные персонажи, анимированные враги и интерактивную среду с секретными областями.',
            category: 'Игровая разработка',
            tools: 'Aseprite, Construct 3, Photoshop',
            year: '2024',
            image: 'img/pixel-art/game1-full.png',
            demoUrl: '#',
            sourceUrl: '#'
        },
        char1: {
            title: 'Рыцарь-Пиксель',
            description: 'Детализированный пиксельный персонаж с полным набором анимаций: ходьба, бег, атака, защита и магические способности. Создан в классическом 16x16 формате.',
            category: 'Персонаж',
            tools: 'Aseprite, PyxelEdit',
            year: '2024',
            image: 'img/pixel-art/char1-full.png',
            demoUrl: '#',
            sourceUrl: '#'
        },
        landscape1: {
            title: 'Закат в Пикселях',
            description: 'Атмосферный пиксельный пейзаж с динамическим освещением. Включает анимированные облака, мерцающие звезды и плавные цветовые переходы.',
            category: 'Пейзаж',
            tools: 'Aseprite, Photoshop',
            year: '2023',
            image: 'img/pixel-art/landscape1-full.png',
            demoUrl: '#',
            sourceUrl: '#'
        }
        // Добавить остальные проекты...
    };
    
    return projects[projectId] || projects.game1;
}

function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// =======================================
// О СЕБЕ СЕКЦИЯ
// =======================================
function initAbout() {
    initStatCounters();
}

function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalCount = parseInt(target.getAttribute('data-count'));
                animateCounter(target, finalCount);
                observer.unobserve(target);
            }
        });
    });

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element, finalCount) {
    let currentCount = 0;
    const increment = finalCount / 100;
    const timer = setInterval(() => {
        currentCount += increment;
        if (currentCount >= finalCount) {
            element.textContent = finalCount;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(currentCount);
        }
    }, 20);
}

// =======================================
// КОНТАКТЫ
// =======================================
function initContact() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Получаем данные формы
        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };
        
        // Валидация
        if (validateContactForm(data)) {
            // Показываем загрузку
            showFormLoading();
            
            // Эмуляция отправки (в реальном проекте здесь будет AJAX запрос)
            setTimeout(() => {
                hideFormLoading();
                showFormSuccess();
                contactForm.reset();
            }, 2000);
        }
    });
}

function validateContactForm(data) {
    let isValid = true;
    
    // Проверка имени
    if (!data.name || data.name.trim().length < 2) {
        showFieldError('name', 'Имя должно содержать минимум 2 символа');
        isValid = false;
    } else {
        removeFieldError('name');
    }
    
    // Проверка email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showFieldError('email', 'Введите корректный email адрес');
        isValid = false;
    } else {
        removeFieldError('email');
    }
    
    // Проверка сообщения
    if (!data.message || data.message.trim().length < 10) {
        showFieldError('message', 'Сообщение должно содержать минимум 10 символов');
        isValid = false;
    } else {
        removeFieldError('message');
    }
    
    return isValid;
}

function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const existingError = field.parentNode.querySelector('.error-message');
    
    if (existingError) {
        existingError.textContent = message;
    } else {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = 'color: #ff6b35; font-size: 12px; margin-top: 5px; font-family: var(--font-primary);';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }
    
    field.style.borderColor = '#ff6b35';
}

function removeFieldError(fieldName) {
    const field = document.getElementById(fieldName);
    const errorMessage = field.parentNode.querySelector('.error-message');
    
    if (errorMessage) {
        errorMessage.remove();
    }
    
    field.style.borderColor = '';
}

function showFormLoading() {
    const submitButton = document.querySelector('#contact-form button[type="submit"]');
    submitButton.innerHTML = '<span class="loading"></span> ОТПРАВЛЯЕТСЯ...';
    submitButton.disabled = true;
}

function hideFormLoading() {
    const submitButton = document.querySelector('#contact-form button[type="submit"]');
    submitButton.innerHTML = 'ОТПРАВИТЬ СООБЩЕНИЕ';
    submitButton.disabled = false;
}

function showFormSuccess() {
    // Создаем уведомление об успешной отправке
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--pixel-green);
        color: var(--text-dark);
        padding: 20px 30px;
        border-radius: var(--border-radius);
        font-family: var(--font-primary);
        font-size: 12px;
        z-index: 2001;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        animation: bounceIn 0.5s ease;
    `;
    notification.textContent = '✓ СООБЩЕНИЕ ОТПРАВЛЕНО УСПЕШНО!';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// =======================================
// СКРОЛЛ ЭФФЕКТЫ
// =======================================
function initScrollEffects() {
    initScrollToTop();
    initScrollAnimations();
}

function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function initScrollAnimations() {
    const animationElements = document.querySelectorAll('.fade-in, .slide-left, .slide-right');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animationElements.forEach(el => observer.observe(el));
}

// =======================================
// ДОПОЛНИТЕЛЬНЫЕ АНИМАЦИИ
// =======================================
function initAnimations() {
    initModalEvents();
    initHoverEffects();
    addScrollAnimationClasses();
}

function initModalEvents() {
    const modal = document.getElementById('portfolio-modal');
    const modalClose = document.getElementById('modal-close');
    
    // Закрытие модального окна
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Закрытие по ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

function closeModal() {
    const modal = document.getElementById('portfolio-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function initHoverEffects() {
    // Добавляем пиксельные эффекты при наведении
    const pixelElements = document.querySelectorAll('.pixel-btn, .portfolio-item, .skill-item');
    
    pixelElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.classList.add('pixel-hover');
        });
        
        element.addEventListener('mouseleave', function() {
            this.classList.remove('pixel-hover');
        });
    });
}

function addScrollAnimationClasses() {
    // Автоматически добавляем классы анимации к элементам
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        const elements = section.querySelectorAll('h2, h3, p, .portfolio-item, .skill-item, .stat-item');
        
        elements.forEach((element, elementIndex) => {
            const delay = elementIndex * 100;
            element.style.animationDelay = `${delay}ms`;
            
            if (index % 2 === 0) {
                element.classList.add('fade-in');
            } else {
                element.classList.add(elementIndex % 2 === 0 ? 'slide-left' : 'slide-right');
            }
        });
    });
}

// =======================================
// УТИЛИТАРНЫЕ ФУНКЦИИ
// =======================================

// Функция для создания пиксельного эффекта
function createPixelEffect(element, color = '#ff6b35') {
    const rect = element.getBoundingClientRect();
    const pixelCount = 20;
    
    for (let i = 0; i < pixelCount; i++) {
        const pixel = document.createElement('div');
        pixel.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: ${color};
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            pointer-events: none;
            z-index: 9999;
            animation: pixelExplode 0.8s ease-out forwards;
        `;
        
        document.body.appendChild(pixel);
        
        setTimeout(() => pixel.remove(), 800);
    }
}

// Функция для плавного появления элементов
function fadeInElement(element, delay = 0) {
    setTimeout(() => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 50);
    }, delay);
}

// Функция для получения случайного пиксельного цвета
function getRandomPixelColor() {
    const colors = ['#ff6b35', '#004d4d', '#ffcc00', '#39ff14', '#00d4ff', '#ff007f', '#8a2be2'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Функция для создания партиклей
function createParticles(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: fixed;
            width: 3px;
            height: 3px;
            background: ${getRandomPixelColor()};
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            z-index: 9999;
            animation: particleFloat ${Math.random() * 2 + 1}s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 2000);
    }
}

// =======================================
// CSS АНИМАЦИИ (добавляются динамически)
// =======================================
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatPixel {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
            100% { transform: translateY(0px) rotate(360deg); }
        }
        
        @keyframes pixelExplode {
            0% { 
                transform: scale(1) translate(0, 0);
                opacity: 1;
            }
            100% { 
                transform: scale(0) translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px);
                opacity: 0;
            }
        }
        
        @keyframes particleFloat {
            0% { 
                transform: translateY(0) scale(1);
                opacity: 1;
            }
            100% { 
                transform: translateY(-100px) scale(0);
                opacity: 0;
            }
        }
        
        .pixel-hover {
            filter: hue-rotate(45deg) saturate(1.2);
            transform: scale(1.05);
        }
        
        .success-notification {
            animation: bounceIn 0.5s ease !important;
        }
        
        @keyframes bounceIn {
            0% { 
                transform: translate(-50%, -50%) scale(0.3);
                opacity: 0;
            }
            50% { 
                transform: translate(-50%, -50%) scale(1.1);
                opacity: 1;
            }
            100% { 
                transform: translate(-50%, -50%) scale(1);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}

// Инициализация динамических стилей
addDynamicStyles();

// =======================================
// ДОПОЛНИТЕЛЬНЫЕ СОБЫТИЯ
// =======================================

// Эффект при клике на кнопки
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('pixel-btn')) {
        createPixelEffect(e.target);
        createParticles(e.clientX, e.clientY, 5);
    }
});

// Эффект при наведении на портфолио элементы
document.addEventListener('mouseover', function(e) {
    if (e.target.closest('.portfolio-item')) {
        const item = e.target.closest('.portfolio-item');
        const rect = item.getBoundingClientRect();
        createParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 3);
    }
});

// Конец файла
console.log('🎮 Пиксель-арт портфолио Глеба загружен успешно!');