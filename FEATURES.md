# 🎨 Дополнительные возможности и улучшения

Этот файл содержит идеи и примеры кода для расширения функциональности свадебного сайта.

## 🎵 1. Фоновая музыка

### HTML (добавить перед закрывающим `</body>`):
```html
<audio id="backgroundMusic" loop>
    <source src="music/wedding-song.mp3" type="audio/mpeg">
</audio>

<button id="musicToggle" class="music-toggle">
    <span class="music-on">🔊</span>
    <span class="music-off" style="display:none;">🔇</span>
</button>
```

### CSS (добавить в style.css):
```css
.music-toggle {
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: var(--gold);
    border: none;
    color: white;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    z-index: 1000;
    transition: var(--transition-smooth);
}

.music-toggle:hover {
    transform: scale(1.1);
}
```

### JavaScript (добавить в main.js):
```javascript
document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('backgroundMusic');
    const toggle = document.getElementById('musicToggle');
    const musicOn = toggle.querySelector('.music-on');
    const musicOff = toggle.querySelector('.music-off');
    let isPlaying = false;

    toggle.addEventListener('click', () => {
        if (isPlaying) {
            music.pause();
            musicOn.style.display = 'none';
            musicOff.style.display = 'block';
        } else {
            music.play();
            musicOn.style.display = 'block';
            musicOff.style.display = 'none';
        }
        isPlaying = !isPlaying;
    });
});
```

## 📸 2. Полноэкранная галерея (Лайтбокс)

### HTML (заменить секцию галереи):
```html
<div class="gallery-grid">
    <div class="gallery-item" data-image="images/photo1.jpg">
        <img src="images/photo1.jpg" alt="Фото 1">
    </div>
    <!-- ... другие фото -->
</div>

<div id="lightbox" class="lightbox">
    <span class="lightbox-close">&times;</span>
    <img class="lightbox-image" src="" alt="">
    <button class="lightbox-prev">&#10094;</button>
    <button class="lightbox-next">&#10095;</button>
</div>
```

### CSS:
```css
.lightbox {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.95);
    z-index: 10000;
    align-items: center;
    justify-content: center;
}

.lightbox.active {
    display: flex;
}

.lightbox-image {
    max-width: 90%;
    max-height: 90%;
    object-fit: contain;
}

.lightbox-close {
    position: absolute;
    top: 20px;
    right: 40px;
    font-size: 50px;
    color: white;
    cursor: pointer;
}

.lightbox-prev,
.lightbox-next {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(255,255,255,0.2);
    border: none;
    color: white;
    font-size: 40px;
    padding: 20px;
    cursor: pointer;
    transition: background 0.3s;
}

.lightbox-prev {
    left: 20px;
}

.lightbox-next {
    right: 20px;
}

.lightbox-prev:hover,
.lightbox-next:hover {
    background: rgba(255,255,255,0.4);
}
```

### JavaScript:
```javascript
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox.querySelector('.lightbox-image');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    let currentIndex = 0;
    const images = Array.from(galleryItems).map(item => item.dataset.image);

    function showImage(index) {
        lightboxImg.src = images[index];
        currentIndex = index;
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            lightbox.classList.add('active');
            showImage(index);
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });
}

initLightbox();
```

## 📝 3. Гостевая книга (пожелания)

### HTML (добавить новую секцию):
```html
<section id="guestbook" class="guestbook section">
    <div class="container">
        <h2 class="section-title">Книга пожеланий</h2>
        <div class="section-subtitle">Оставьте тёплые слова для нас</div>
        
        <form class="guestbook-form" id="guestbookForm">
            <input type="text" name="name" placeholder="Ваше имя" required>
            <textarea name="message" rows="4" placeholder="Ваше пожелание..." required></textarea>
            <button type="submit">Оставить пожелание</button>
        </form>

        <div class="wishes-list" id="wishesList">
            <!-- Пожелания будут добавлены через JS -->
        </div>
    </div>
</section>
```

### CSS:
```css
.guestbook-form {
    max-width: 600px;
    margin: 0 auto 3rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.guestbook-form input,
.guestbook-form textarea {
    padding: 1rem;
    border: 2px solid var(--beige);
    border-radius: 10px;
    font-family: var(--font-body);
    font-size: 1rem;
}

.guestbook-form button {
    padding: 1rem;
    background: var(--gold);
    color: white;
    border: none;
    border-radius: 50px;
    font-weight: 600;
    cursor: pointer;
}

.wishes-list {
    display: grid;
    gap: 1.5rem;
}

.wish-card {
    background: white;
    padding: 2rem;
    border-radius: 15px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.05);
    border-left: 4px solid var(--gold);
}

.wish-author {
    font-weight: 600;
    color: var(--gold);
    margin-bottom: 0.5rem;
}

.wish-message {
    color: var(--text-dark);
    line-height: 1.8;
}

.wish-date {
    font-size: 0.85rem;
    color: var(--taupe);
    margin-top: 1rem;
}
```

### JavaScript:
```javascript
function initGuestbook() {
    const form = document.getElementById('guestbookForm');
    const wishesList = document.getElementById('wishesList');
    
    // Загрузка сохранённых пожеланий из localStorage
    let wishes = JSON.parse(localStorage.getItem('wishes') || '[]');
    
    function displayWishes() {
        wishesList.innerHTML = wishes.map(wish => `
            <div class="wish-card">
                <div class="wish-author">${wish.name}</div>
                <div class="wish-message">${wish.message}</div>
                <div class="wish-date">${wish.date}</div>
            </div>
        `).join('');
    }
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const wish = {
            name: formData.get('name'),
            message: formData.get('message'),
            date: new Date().toLocaleDateString('ru-RU')
        };
        
        wishes.unshift(wish);
        localStorage.setItem('wishes', JSON.stringify(wishes));
        
        form.reset();
        displayWishes();
        showNotification('Спасибо за тёплые слова! 💕');
    });
    
    displayWishes();
}

initGuestbook();
```

## 💝 4. Подарочный реестр

### HTML:
```html
<section id="gifts" class="gifts section">
    <div class="container">
        <h2 class="section-title">Подарочный реестр</h2>
        <div class="section-subtitle">Что можно нам подарить</div>
        
        <div class="gifts-intro">
            <p>Главный подарок для нас — ваше присутствие! Но если вы хотите порадовать нас, мы будем благодарны за:</p>
        </div>

        <div class="gifts-grid">
            <div class="gift-card">
                <div class="gift-icon">🏖️</div>
                <h3>Медовый месяц</h3>
                <p>Помощь в организации нашего путешествия</p>
                <div class="gift-amount">от 5000 ₽</div>
            </div>

            <div class="gift-card">
                <div class="gift-icon">🏠</div>
                <h3>Семейный быт</h3>
                <p>Вклад в наш будущий дом</p>
                <div class="gift-amount">любая сумма</div>
            </div>

            <div class="gift-card">
                <div class="gift-icon">🎁</div>
                <h3>Сертификаты</h3>
                <p>Магазины: IKEA, Zara Home, OBI</p>
                <div class="gift-amount">на ваше усмотрение</div>
            </div>
        </div>

        <div class="bank-details">
            <h3>Реквизиты для перевода</h3>
            <p>💳 Номер карты: 1234 5678 9012 3456</p>
            <p>👤 Получатель: Иванов Иван Иванович</p>
        </div>
    </div>
</section>
```

### CSS:
```css
.gifts-intro {
    text-align: center;
    max-width: 700px;
    margin: 0 auto 3rem;
    font-size: 1.1rem;
    color: var(--text-dark);
}

.gifts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
}

.gift-card {
    background: white;
    padding: 2.5rem;
    border-radius: 20px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
    transition: var(--transition-smooth);
}

.gift-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 40px rgba(212,175,119,0.2);
}

.gift-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
}

.gift-card h3 {
    font-family: var(--font-heading);
    font-size: 1.8rem;
    color: var(--gold);
    margin-bottom: 1rem;
}

.gift-card p {
    color: var(--text-dark);
    margin-bottom: 1rem;
}

.gift-amount {
    font-weight: 600;
    color: var(--taupe);
    font-size: 1.1rem;
}

.bank-details {
    background: var(--beige);
    padding: 2.5rem;
    border-radius: 20px;
    text-align: center;
}

.bank-details h3 {
    font-family: var(--font-heading);
    font-size: 2rem;
    color: var(--gold);
    margin-bottom: 1.5rem;
}

.bank-details p {
    font-size: 1.1rem;
    color: var(--text-dark);
    margin: 0.5rem 0;
}
```

## 🌐 5. Социальные кнопки

### HTML (добавить в футер):
```html
<div class="social-links">
    <a href="https://instagram.com/wedding_hashtag" target="_blank" class="social-link">
        <svg viewBox="0 0 24 24" width="30" height="30">
            <path fill="currentColor" d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z" />
        </svg>
    </a>
    <a href="https://vk.com/wedding_event" target="_blank" class="social-link">
        <svg viewBox="0 0 24 24" width="30" height="30">
            <path fill="currentColor" d="M15.07,2H8.93C3.33,2 2,3.33 2,8.93V15.07C2,20.67 3.33,22 8.93,22H15.07C20.67,22 22,20.67 22,15.07V8.93C22,3.33 20.67,2 15.07,2M18.15,16.27H16.69C16.09,16.27 15.92,15.82 14.9,14.79C14,13.93 13.57,13.81 13.32,13.81C12.99,13.81 12.9,13.9 12.9,14.36V15.64C12.9,16 12.78,16.27 11.65,16.27C10.08,16.27 8.36,15.33 7.14,13.68C5.32,11.3 4.78,9.33 4.78,8.93C4.78,8.68 4.87,8.44 5.33,8.44H6.8C7.21,8.44 7.36,8.62 7.5,9.05C8.19,11.08 9.45,12.89 9.97,12.89C10.18,12.89 10.27,12.8 10.27,12.27V10.12C10.22,9.09 9.68,9 9.68,8.62C9.68,8.41 9.83,8.21 10.14,8.21H12.62C12.97,8.21 13.08,8.38 13.08,8.97V11.7C13.08,12.05 13.24,12.16 13.35,12.16C13.56,12.16 13.73,12.05 14.11,11.67C15.19,10.42 15.95,8.5 15.95,8.5C16.07,8.22 16.24,8 16.65,8H18.12C18.59,8 18.69,8.24 18.59,8.6C18.43,9.41 16.77,11.63 16.77,11.63C16.6,11.88 16.53,12 16.77,12.26C16.94,12.5 17.5,12.97 17.87,13.4C18.54,14.16 19.07,14.82 19.22,15.26C19.37,15.7 19.16,15.93 18.7,15.93L18.15,16.27Z" />
        </svg>
    </a>
    <span class="hashtag">#ДенисИВлада2026</span>
</div>
```

### CSS:
```css
.social-links {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    margin-top: 2rem;
}

.social-link {
    width: 50px;
    height: 50px;
    background: rgba(255,255,255,0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    transition: var(--transition-smooth);
}

.social-link:hover {
    background: var(--gold);
    transform: scale(1.1);
}

.hashtag {
    color: var(--beige);
    font-size: 1.2rem;
    font-weight: 600;
    margin-left: 1rem;
}
```

## 📊 6. Живая статистика

### HTML (добавить в hero):
```html
<div class="wedding-stats">
    <div class="stat">
        <span class="stat-value" data-target="365">0</span>
        <span class="stat-label">дней вместе</span>
    </div>
    <div class="stat">
        <span class="stat-value" data-target="12">0</span>
        <span class="stat-label">путешествий</span>
    </div>
    <div class="stat">
        <span class="stat-value" data-target="1000">0</span>
        <span class="stat-label">счастливых моментов</span>
    </div>
</div>
```

### JavaScript:
```javascript
function animateStats() {
    const stats = document.querySelectorAll('.stat-value');
    
    stats.forEach(stat => {
        const target = parseInt(stat.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// Запуск при прокрутке до элемента
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            observer.disconnect();
        }
    });
});

observer.observe(document.querySelector('.wedding-stats'));
```

## 🎬 7. Видео-приглашение

### HTML:
```html
<section id="video" class="video section">
    <div class="container">
        <h2 class="section-title">Видео-приглашение</h2>
        <div class="section-subtitle">Мы приглашаем вас</div>
        
        <div class="video-container">
            <video controls poster="images/video-poster.jpg">
                <source src="videos/invitation.mp4" type="video/mp4">
                Ваш браузер не поддерживает видео.
            </video>
        </div>
    </div>
</section>
```

### CSS:
```css
.video-container {
    max-width: 800px;
    margin: 0 auto;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}

.video-container video {
    width: 100%;
    display: block;
}
```

## 🗺️ 8. Интерактивная карта с маршрутом

Замените простую карту на интерактивную с маркерами:

```html
<div id="map" style="height: 500px; border-radius: 20px;"></div>

<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>
<script>
function initMap() {
    const venue = {lat: 55.7558, lng: 37.6173};
    const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 15,
        center: venue,
        styles: [ /* Кастомный стиль карты */ ]
    });
    
    new google.maps.Marker({
        position: venue,
        map: map,
        title: 'Место проведения',
        icon: {
            url: 'images/marker.png',
            scaledSize: new google.maps.Size(50, 50)
        }
    });
}

initMap();
</script>
```

---

## 💡 Заметки по реализации

- Все дополнительные функции можно добавлять постепенно
- Тестируйте каждую функцию отдельно перед интеграцией
- Не перегружайте сайт слишком многими эффектами
- Помните о производительности на мобильных устройствах
- Всегда делайте резервную копию перед добавлением нового функционала

**Удачи с расширением сайта!** 🚀
