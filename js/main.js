// =====================================================
// Свадебный сайт Дениса и Влады - Главный JavaScript
// =====================================================

// Данные гостей (можно редактировать)
const guestsData = [
    { name: 'Александр Петров', status: 'confirmed' },
    { name: 'Мария Иванова', status: 'confirmed' },
    { name: 'Сергей Сидоров', status: 'pending' },
    { name: 'Елена Козлова', status: 'confirmed' },
    { name: 'Дмитрий Смирнов', status: 'confirmed' },
    { name: 'Анна Васильева', status: 'pending' },
    { name: 'Николай Федоров', status: 'confirmed' },
    { name: 'Ольга Морозова', status: 'confirmed' },
    { name: 'Павел Новиков', status: 'pending' },
    { name: 'Татьяна Волкова', status: 'confirmed' },
    { name: 'Игорь Соколов', status: 'confirmed' },
    { name: 'Виктория Попова', status: 'confirmed' },
    { name: 'Андрей Лебедев', status: 'pending' },
    { name: 'Ирина Козырева', status: 'confirmed' },
    { name: 'Михаил Орлов', status: 'confirmed' },
    { name: 'Светлана Крылова', status: 'pending' },
    { name: 'Владимир Зайцев', status: 'confirmed' },
    { name: 'Наталья Медведева', status: 'confirmed' }
];

// =====================================================
// Инициализация при загрузке страницы
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCountdown();
    initScrollAnimations();
    initGuestList();
    initRSVPForm();
    initParallax();
});

// =====================================================
// Навигация
// =====================================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Прокрутка - изменение стиля навбара
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Мобильное меню
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Плавная прокрутка к секциям
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Закрыть мобильное меню
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
}

// =====================================================
// Таймер обратного отсчёта
// =====================================================
function initCountdown() {
    const weddingDate = new Date('2026-04-04T16:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Обновление значений с ведущими нулями
        document.getElementById('days').textContent = String(days).padStart(3, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById('countdown').innerHTML = '<p class="countdown-ended">Свадьба началась! 🎉</p>';
        }
    }

    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// =====================================================
// Анимации при прокрутке (Intersection Observer)
// =====================================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Опционально: отключить наблюдение после анимации
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Наблюдаем за всеми элементами с классами reveal
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    revealElements.forEach(element => {
        observer.observe(element);
    });
}

// =====================================================
// Список гостей
// =====================================================
function initGuestList() {
    const guestsList = document.getElementById('guestsList');
    const searchInput = document.getElementById('guestSearch');
    const totalGuestsEl = document.getElementById('totalGuests');
    const confirmedGuestsEl = document.getElementById('confirmedGuests');
    const pendingGuestsEl = document.getElementById('pendingGuests');

    // Функция отображения гостей
    function displayGuests(guests) {
        guestsList.innerHTML = '';
        
        guests.forEach(guest => {
            const guestCard = document.createElement('div');
            guestCard.className = 'guest-card';
            
            const initial = guest.name.charAt(0).toUpperCase();
            const statusText = guest.status === 'confirmed' ? 'Подтвердил' : 'Ожидает';
            const statusClass = guest.status === 'confirmed' ? 'confirmed' : 'pending';
            
            guestCard.innerHTML = `
                <div class="guest-avatar">${initial}</div>
                <div class="guest-info">
                    <div class="guest-name">${guest.name}</div>
                    <div class="guest-status ${statusClass}">${statusText}</div>
                </div>
            `;
            
            guestsList.appendChild(guestCard);
        });

        // Анимация появления карточек
        const cards = guestsList.querySelectorAll('.guest-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.transition = 'all 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            }, index * 50);
        });
    }

    // Функция обновления статистики
    function updateStats() {
        const total = guestsData.length;
        const confirmed = guestsData.filter(g => g.status === 'confirmed').length;
        const pending = guestsData.filter(g => g.status === 'pending').length;

        animateNumber(totalGuestsEl, total);
        animateNumber(confirmedGuestsEl, confirmed);
        animateNumber(pendingGuestsEl, pending);
    }

    // Анимация чисел
    function animateNumber(element, target) {
        const duration = 1000;
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(progress * target);
            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // Поиск гостей
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredGuests = guestsData.filter(guest =>
            guest.name.toLowerCase().includes(searchTerm)
        );
        displayGuests(filteredGuests);
    });

    // Инициализация
    displayGuests(guestsData);
    updateStats();
}

// =====================================================
// RSVP форма
// =====================================================
function initRSVPForm() {
    const form = document.getElementById('rsvpForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Собираем данные формы
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            attendance: formData.get('attendance'),
            guests: formData.get('guests'),
            dietary: formData.get('dietary'),
            message: formData.get('message')
        };

        // Анимация отправки
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Отправка...</span>';
        submitBtn.disabled = true;

        // Имитация отправки (в реальном проекте здесь был бы API запрос)
        setTimeout(() => {
            submitBtn.innerHTML = '<span>✓ Отправлено!</span>';
            submitBtn.style.background = '#4caf50';

            // Показываем сообщение
            showNotification('Спасибо! Ваш ответ получен. До встречи на свадьбе! 💕');

            // Сброс формы
            setTimeout(() => {
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
        }, 2000);
    });
}

// =====================================================
// Уведомления
// =====================================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #d4af77, #a89f91);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 3s;
        max-width: 350px;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Добавляем стили анимации, если их еще нет
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    setTimeout(() => {
        notification.remove();
    }, 3500);
}

// =====================================================
// Параллакс эффект
// =====================================================
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        // Параллакс для hero секции
        const hero = document.querySelector('.hero');
        if (hero) {
            const heroContent = hero.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        }

        // Параллакс для сердечек
        const hearts = document.querySelectorAll('.animated-hearts .heart');
        hearts.forEach((heart, index) => {
            const speed = 0.2 + (index * 0.05);
            heart.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// =====================================================
// Плавное появление элементов при скролле
// =====================================================
const observeElements = () => {
    const elements = document.querySelectorAll('.section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });
};

// Запускаем наблюдение за элементами
observeElements();

// =====================================================
// Дополнительные интерактивные эффекты
// =====================================================

// Эффект наведения на карточки "О нас"
document.addEventListener('DOMContentLoaded', () => {
    const aboutCards = document.querySelectorAll('.about-card');
    
    aboutCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const ornament = this.querySelector('.photo-ornament');
            if (ornament) {
                ornament.style.animationPlayState = 'paused';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const ornament = this.querySelector('.photo-ornament');
            if (ornament) {
                ornament.style.animationPlayState = 'running';
            }
        });
    });
});

// Эффект для галереи
document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Можно добавить модальное окно для полноэкранного просмотра
            showNotification('Фотография будет доступна ближе к дате свадьбы! 📸');
        });
    });
});

// Эффект для цветовой палитры
document.addEventListener('DOMContentLoaded', () => {
    const colorItems = document.querySelectorAll('.color-item');
    
    colorItems.forEach(item => {
        item.addEventListener('click', function() {
            const colorName = this.querySelector('span').textContent;
            showNotification(`Вы выбрали цвет: ${colorName}`);
        });
    });
});

// Анимация кнопок
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.hero-btn, .submit-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// =====================================================
// Эффект курсора (опционально)
// =====================================================
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid #d4af77;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease;
        display: none;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursor.style.display = 'block';
    });

    // Увеличение курсора при наведении на интерактивные элементы
    const interactiveElements = document.querySelectorAll('a, button, .guest-card, .gallery-item, .color-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.background = 'rgba(212, 175, 119, 0.2)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'transparent';
        });
    });
}

// Раскомментируйте для включения кастомного курсора
// initCustomCursor();

// =====================================================
// Конфетти эффект (для особых моментов)
// =====================================================
function createConfetti() {
    const colors = ['#d4af77', '#e8dfd6', '#a89f91', '#f8f6f4'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}vw;
            opacity: ${Math.random()};
            transform: rotate(${Math.random() * 360}deg);
            animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
    
    // Добавляем стили анимации
    if (!document.getElementById('confetti-styles')) {
        const style = document.createElement('style');
        style.id = 'confetti-styles';
        style.textContent = `
            @keyframes confettiFall {
                to {
                    transform: translateY(100vh) rotate(${Math.random() * 360}deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Запуск конфетти при клике на кнопку RSVP
document.addEventListener('DOMContentLoaded', () => {
    const heroBtn = document.querySelector('.hero-btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', (e) => {
            if (Math.random() > 0.7) { // 30% шанс
                createConfetti();
            }
        });
    }
});

// =====================================================
// Плавная загрузка страницы
// =====================================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// =====================================================
// Сохранение прогресса прокрутки
// =====================================================
window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('scrollPosition', window.scrollY);
});

window.addEventListener('load', () => {
    const scrollPosition = sessionStorage.getItem('scrollPosition');
    if (scrollPosition) {
        window.scrollTo(0, parseInt(scrollPosition));
        sessionStorage.removeItem('scrollPosition');
    }
});

// =====================================================
// Консольное приветствие
// =====================================================
console.log('%c💕 Добро пожаловать на свадьбу Дениса и Влады! 💕', 
    'font-size: 20px; color: #d4af77; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);');
console.log('%cСделано с любовью ❤️', 
    'font-size: 14px; color: #a89f91; font-style: italic;');
