// ========== ДАННЫЕ ==========
let attractions = JSON.parse(localStorage.getItem('chaik_attractions')) || [];
let restaurants = JSON.parse(localStorage.getItem('chaik_restaurants')) || [];
let events = JSON.parse(localStorage.getItem('chaik_events')) || [];
let reviews = JSON.parse(localStorage.getItem('chaik_reviews')) || [];
let cityReviews = JSON.parse(localStorage.getItem('chaik_city_reviews')) || [];
let users = JSON.parse(localStorage.getItem('chaik_users')) || [];
let currentUser = localStorage.getItem('chaik_currentUser') || null;
let currentItemForReview = null;
let currentReviewType = 'attraction';
let currentPage = 'home';

let demoInitialized = localStorage.getItem('chaik_demo_initialized') === 'true';

// ========== КОЛЛЕКЦИЯ ФОТОГРАФИЙ ==========
const photoCollection = [
    { id: 1, name: "🌳 Парк", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%231a6bc4'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E🌳 Парк%3C/text%3E%3C/svg%3E" },
    { id: 2, name: "🌲 Лес", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%232d6a4f'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E🌲 Лес%3C/text%3E%3C/svg%3E" },
    { id: 3, name: "💧 Река", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%230089b3'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E💧 Река%3C/text%3E%3C/svg%3E" },
    { id: 4, name: "🏛️ Памятник", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%239c7c5b'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E🏛️ Памятник%3C/text%3E%3C/svg%3E" },
    { id: 5, name: "⛪ Собор", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23715b3a'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E⛪ Собор%3C/text%3E%3C/svg%3E" },
    { id: 6, name: "⛷️ Лыжи", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23e67e22'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E⛷️ Лыжи%3C/text%3E%3C/svg%3E" },
    { id: 7, name: "⚽ Стадион", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%2327ae60'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E⚽ Стадион%3C/text%3E%3C/svg%3E" },
    { id: 8, name: "🍽️ Ресторан", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23c0392b'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E🍽️ Ресторан%3C/text%3E%3C/svg%3E" },
    { id: 9, name: "☕ Кафе", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23d35400'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E☕ Кафе%3C/text%3E%3C/svg%3E" },
    { id: 10, name: "🎉 Праздник", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%238e44ad'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E🎉 Праздник%3C/text%3E%3C/svg%3E" },
    { id: 11, name: "🎭 Фестиваль", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23e74c3c'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E🎭 Фестиваль%3C/text%3E%3C/svg%3E" },
    { id: 12, name: "🎵 Концерт", svg: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%233494db'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='white' font-size='24' font-family='Arial'%3E🎵 Концерт%3C/text%3E%3C/svg%3E" }
];

// Функция поиска
function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filteredAttractions = attractions.filter(a => a.name.toLowerCase().includes(query) || a.description.toLowerCase().includes(query));
    const filteredRestaurants = restaurants.filter(r => r.name.toLowerCase().includes(query) || r.description.toLowerCase().includes(query));
    const filteredEvents = events.filter(e => e.name.toLowerCase().includes(query) || e.description.toLowerCase().includes(query));
    
    document.getElementById('dynamicContent').innerHTML = `
        <h2>Результаты поиска: "${escapeHtml(query)}"</h2>
        ${filteredAttractions.length > 0 ? `<h3>Достопримечательности</h3><div class="attractions-grid">${filteredAttractions.map(a => getAttractionCardHtml(a)).join('')}</div>` : ''}
        ${filteredRestaurants.length > 0 ? `<h3>Рестораны</h3><div class="restaurants-grid">${filteredRestaurants.map(r => getRestaurantCardHtml(r)).join('')}</div>` : ''}
        ${filteredEvents.length > 0 ? `<h3>События</h3><div class="events-grid">${filteredEvents.map(e => getEventCardHtml(e)).join('')}</div>` : ''}
        ${filteredAttractions.length === 0 && filteredRestaurants.length === 0 && filteredEvents.length === 0 ? '<div class="empty-state">Ничего не найдено</div>' : ''}
    `;
}

// ========== ДЕМО-ДАННЫЕ (БЕЗ ДЖАЗОВОГО ФЕСТИВАЛЯ) ==========
function initDemoData() {
    if (demoInitialized) {
        updateStats();
        return;
    }
    
    let dataChanged = false;
    
    // Достопримечательности
    if (attractions.length === 0) {
        attractions.push(
            { id: 1, name: "Набережная имени Гагарина", type: "attraction", location: "Центр города", hours: "Круглосуточно", description: "Любимое место отдыха горожан и туристов. Протяженность 2.5 км. Отсюда открывается потрясающий вид на Каму и Воткинскую ГЭС. Летом работает лодочная станция, зимой заливают каток.", tips: "Лучшее время для посещения — закат. Очень красивая подсветка вечером.", author: "Администрация", date: "2025-01-01", image: photoCollection[0].svg },
            { id: 2, name: "Центр лыжного спорта «Снежинка»", type: "attraction", location: "ул. Спортивная, 15", hours: "09:00-21:00", description: "Федеральный центр подготовки сборных команд России по лыжным гонкам и биатлону. Здесь тренируются олимпийские чемпионы.", tips: "Приезжайте зимой — отличные трассы для катания.", author: "Администрация", date: "2025-01-02", image: photoCollection[5].svg },
            { id: 3, name: "Памятник Чайковскому", type: "attraction", location: "Центральная площадь", hours: "Круглосуточно", description: "Бронзовый монумент великому композитору, в честь которого назван город. Открыт в 1972 году. Высота памятника 4 метра.", tips: "Фотографируйтесь на фоне — отличное место для фото.", author: "Администрация", date: "2025-01-03", image: photoCollection[3].svg },
            { id: 4, name: "Воткинская ГЭС", type: "attraction", location: "пос. Гидростроителей", hours: "Экскурсии по предварительной записи", description: "Одна из крупнейших ГЭС на Каме мощностью 1020 МВт. Экскурсии проводятся по предварительной записи.", tips: "Обязательно запишитесь на экскурсию заранее.", author: "Администрация", date: "2025-01-04", image: photoCollection[2].svg }
        );
        dataChanged = true;
    }
    
    // Рестораны
    if (restaurants.length === 0) {
        restaurants.push(
            { id: 101, name: "Ресторан «Кама»", type: "restaurant", location: "ул. Ленина, 25", hours: "12:00-00:00", description: "Популярный ресторан русской и европейской кухни с видом на реку. Рекомендуем попробовать: уху по-камски, пельмени с лососем, медовик. Средний чек: 1200-1800 рублей.", tips: "Заказывайте столик у окна — лучший вид на Каму!", author: "Администрация", date: "2025-01-05", image: photoCollection[7].svg },
            { id: 102, name: "Кафе «Уют»", type: "restaurant", location: "ул. Мира, 8", hours: "09:00-22:00", description: "Уютное семейное кафе с домашней кухней. Готовят по старинным рецептам. Средний чек: 600-900 рублей.", tips: "Попробуйте домашние сырники — это фирменное блюдо.", author: "Администрация", date: "2025-01-06", image: photoCollection[8].svg }
        );
        dataChanged = true;
    }
    
    // События (без джазового фестиваля)
    if (events.length === 0) {
        events.push(
            { id: 201, name: "День города Чайковский", date: "2025-07-26", location: "Центральная площадь", hours: "12:00-23:00", description: "Традиционный праздник с концертом звезд российской эстрады, салютом, ярмаркой народных промыслов.", tips: "Приходите пораньше, чтобы занять хорошие места.", author: "Администрация", image: photoCollection[9].svg },
            { id: 202, name: "Лыжный фестиваль «Снежинка»", date: "2025-03-15", location: "ЦСП «Снежинка»", hours: "10:00-18:00", description: "Массовые лыжные гонки для любителей и профессионалов. Дистанции: 5 км, 10 км, 25 км.", tips: "Зарегистрируйтесь на сайте заранее.", author: "Администрация", image: photoCollection[6].svg },
            { id: 203, name: "Фестиваль уличных театров «Петрушка»", date: "2025-06-10", location: "Набережная", hours: "12:00-21:00", description: "Всероссийский фестиваль уличных театров. 30 коллективов из 15 городов России.", tips: "Берите с собой детей — программа для всей семьи.", author: "Администрация", image: photoCollection[10].svg }
        );
        dataChanged = true;
    }
    
    // Отзывы
    if (reviews.length === 0) {
        reviews.push(
            { id: 1001, itemId: 1, type: 'attraction', author: "Анна", text: "Очень красивая набережная! Обязательно посетите. Вечером включают подсветку — сказочно красиво!", rating: 5, helpful: 12, date: "2025-02-01" },
            { id: 1002, itemId: 101, type: 'restaurant', author: "Дмитрий", text: "Отличный ресторан! Очень вкусная кухня, приятная атмосфера. Рекомендую уху по-камски!", rating: 5, helpful: 8, date: "2025-02-05" }
        );
        dataChanged = true;
    }
    
    // Отзывы о городе
    if (cityReviews.length === 0) {
        cityReviews.push(
            { id: 2001, name: "Екатерина", text: "Прекрасный город для жизни! Много зелени, чистый воздух, отличная спортивная инфраструктура.", date: "2025-02-10" }
        );
        dataChanged = true;
    }
    
    // Пользователи
    if (users.length === 0) {
        users.push({ login: "demo", password: "1234" });
        dataChanged = true;
    }
    
    if (dataChanged) {
        saveAttractions();
        saveRestaurants();
        saveEvents();
        saveReviews();
        saveCityReviews();
        localStorage.setItem('chaik_users', JSON.stringify(users));
        localStorage.setItem('chaik_demo_initialized', 'true');
        demoInitialized = true;
    }
    
    updateStats();
}

// ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========
function escapeHtml(str) { 
    if (!str) return ''; 
    return str.replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m])); 
}

function updateStats() {
    const attractionsCount = document.getElementById('totalAttractionsCount');
    const restaurantsCount = document.getElementById('totalRestaurantsCount');
    const eventsCount = document.getElementById('totalEventsCount');
    const reviewsCount = document.getElementById('totalReviewsCount');
    
    if (attractionsCount) attractionsCount.textContent = attractions.length;
    if (restaurantsCount) restaurantsCount.textContent = restaurants.length;
    if (eventsCount) eventsCount.textContent = events.length;
    if (reviewsCount) reviewsCount.textContent = reviews.length + cityReviews.length;
}

// ========== CRUD ОПЕРАЦИИ ==========
function saveAttractions() { localStorage.setItem('chaik_attractions', JSON.stringify(attractions)); updateStats(); }
function saveRestaurants() { localStorage.setItem('chaik_restaurants', JSON.stringify(restaurants)); updateStats(); }
function saveEvents() { localStorage.setItem('chaik_events', JSON.stringify(events)); updateStats(); }
function saveReviews() { localStorage.setItem('chaik_reviews', JSON.stringify(reviews)); updateStats(); }
function saveCityReviews() { localStorage.setItem('chaik_city_reviews', JSON.stringify(cityReviews)); updateStats(); }

function addAttraction(name, type, location, hours, description, tips, image) {
    if (!name.trim() || !description.trim() || !location.trim()) {
        return { success: false, message: "Заполните все обязательные поля" };
    }
    const newItem = {
        id: Date.now(),
        name: name.trim(),
        type: type,
        location: location.trim(),
        hours: hours.trim() || "Не указано",
        description: description.trim(),
        tips: tips.trim() || "Нет рекомендаций",
        author: currentUser || "Аноним",
        date: new Date().toLocaleDateString(),
        image: image
    };
    if (type === 'attraction') {
        attractions.push(newItem);
        saveAttractions();
    } else {
        restaurants.push(newItem);
        saveRestaurants();
    }
    return { success: true, message: "Место успешно добавлено!" };
}

function addEvent(name, date, location, hours, description, image) {
    if (!name.trim() || !description.trim()) {
        return { success: false, message: "Заполните название и описание" };
    }
    const newEvent = {
        id: Date.now(),
        name: name.trim(),
        date: date || "Дата не указана",
        location: location.trim() || "Не указано",
        hours: hours.trim() || "Не указано",
        description: description.trim(),
        author: currentUser || "Аноним",
        image: image
    };
    events.push(newEvent);
    saveEvents();
    return { success: true, message: "Событие успешно добавлено!" };
}

function deleteAttraction(id) { 
    attractions = attractions.filter(a => a.id !== id); 
    reviews = reviews.filter(r => !(r.itemId === id && r.type === 'attraction')); 
    saveAttractions(); 
    saveReviews(); 
    renderPage(currentPage); 
}
function deleteRestaurant(id) { 
    restaurants = restaurants.filter(r => r.id !== id); 
    reviews = reviews.filter(r => !(r.itemId === id && r.type === 'restaurant')); 
    saveRestaurants(); 
    saveReviews(); 
    renderPage(currentPage); 
}
function deleteEvent(id) { 
    events = events.filter(e => e.id !== id); 
    saveEvents(); 
    renderPage(currentPage); 
}

// ========== ОТЗЫВЫ ==========
function addReview(itemId, type, text, rating) {
    if (!text.trim()) return { success: false, message: "Напишите текст отзыва" };
    if (rating < 1) return { success: false, message: "Поставьте оценку" };
    
    const existingReview = reviews.find(r => r.itemId === itemId && r.type === type && r.author === (currentUser || "Аноним"));
    if (existingReview) {
        return { success: false, message: "Вы уже оставляли отзыв на это место. Спасибо за ваш вклад!" };
    }
    
    const newReview = {
        id: Date.now(),
        itemId: itemId,
        type: type,
        author: currentUser || "Аноним",
        text: text.trim(),
        rating: rating,
        helpful: 0,
        date: new Date().toLocaleDateString()
    };
    reviews.push(newReview);
    saveReviews();
    return { success: true, message: "Спасибо за ваш отзыв!" };
}

function markHelpful(reviewId) { 
    const review = reviews.find(r => r.id === reviewId); 
    if (review) { 
        if (review.author === (currentUser || "Аноним")) {
            alert("Нельзя отметить свой собственный отзыв");
            return;
        }
        review.helpful++; 
        saveReviews(); 
        renderPage(currentPage); 
    } 
}

function getItemReviews(itemId, type) { 
    return reviews.filter(r => r.itemId === itemId && r.type === type); 
}

function getAverageRating(itemId, type) { 
    const arr = getItemReviews(itemId, type); 
    if (!arr.length) return 0; 
    const sum = arr.reduce((s, r) => s + r.rating, 0);
    return (sum / arr.length).toFixed(1); 
}

function addCityReview(name, text) {
    if (!name.trim() || !text.trim()) return { success: false, message: "Заполните поля" };
    
    if (currentUser) {
        const existingReview = cityReviews.find(r => r.name === currentUser);
        if (existingReview) {
            return { success: false, message: "Вы уже оставляли отзыв о городе. Спасибо за ваш вклад!" };
        }
    }
    
    const newReview = {
        id: Date.now(),
        name: name.trim(),
        text: text.trim(),
        date: new Date().toLocaleDateString()
    };
    cityReviews.unshift(newReview);
    saveCityReviews();
    return { success: true, message: "Спасибо за ваш отзыв о городе!" };
}

// ========== АВТОРИЗАЦИЯ ==========
function register(login, password) {
    if (!login.trim() || password.length < 4) return { success: false, message: "Логин и пароль (мин 4 символа)" };
    if (users.find(u => u.login === login)) return { success: false, message: "Логин занят" };
    users.push({ login, password });
    localStorage.setItem('chaik_users', JSON.stringify(users));
    return { success: true, message: "Регистрация успешна! Теперь войдите." };
}

function login(login, password) {
    const user = users.find(u => u.login === login && u.password === password);
    if (user) { 
        currentUser = login; 
        localStorage.setItem('chaik_currentUser', currentUser); 
        updateAuthUI(); 
        renderPage(currentPage);
        return { success: true }; 
    }
    return { success: false, message: "Неверный логин или пароль" };
}

function logout() { 
    localStorage.removeItem('chaik_currentUser'); 
    currentUser = null; 
    updateAuthUI(); 
    renderPage('home'); 
}

function updateAuthUI() {
    const authDiv = document.getElementById('authWidget'), welcomeDiv = document.getElementById('userWelcome');
    if (currentUser) {
        authDiv.style.display = 'none'; 
        welcomeDiv.style.display = 'flex';
        welcomeDiv.innerHTML = `<i class="fas fa-user-circle"></i> ${escapeHtml(currentUser)} <button id="logoutBtn" class="btn btn-outline" style="padding:4px 12px; font-size:0.75rem;">Выйти</button>`;
        document.getElementById('logoutBtn')?.addEventListener('click', logout);
    } else { 
        authDiv.style.display = 'flex'; 
        welcomeDiv.style.display = 'none'; 
    }
}

function getStarsHtml(rating) {
    let stars = '';
    const roundedRating = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
        stars += `<i class="fas ${i <= roundedRating ? 'fa-star' : 'fa-star-o'}"></i>`;
    }
    return stars;
}

function getReviewWord(count) {
    if (count % 10 === 1 && count % 100 !== 11) return 'отзыв';
    if (count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 10 || count % 100 >= 20)) return 'отзыва';
    return 'отзывов';
}

// ========== КАРТОЧКИ ==========
function getAttractionCardHtml(a) {
    const avgRating = getAverageRating(a.id, 'attraction');
    const reviewsCount = getItemReviews(a.id, 'attraction').length;
    return `
        <div class="attraction-card" onclick="showDetail(${a.id}, 'attraction')">
            <div class="attraction-card-img" style="background-image: url('${a.image}')">
                <span class="category-badge">🏛️ Достопримечательность</span>
            </div>
            <div class="attraction-body">
                <div class="attraction-title">${escapeHtml(a.name)}</div>
                <div class="attraction-location"><i class="fas fa-map-marker-alt"></i> ${escapeHtml(a.location)}</div>
                <div class="attraction-description">${escapeHtml(a.description.length > 120 ? a.description.substring(0, 120) + '...' : a.description)}</div>
                <div class="attraction-rating">
                    <span class="rating-badge">${avgRating > 0 ? avgRating : 'Новое'}</span>
                    <div class="rating-stars">${getStarsHtml(avgRating)}</div>
                    <span class="review-count">${reviewsCount} ${getReviewWord(reviewsCount)}</span>
                </div>
                <div class="attraction-meta"><span><i class="fas fa-user"></i> ${escapeHtml(a.author)}</span><span>${a.date}</span></div>
                <button class="add-button" onclick="event.stopPropagation(); showAddReviewModal(${a.id}, 'attraction', '${escapeHtml(a.name).replace(/'/g, "\\'")}')"><i class="fas fa-star"></i> Написать отзыв</button>
                <button class="add-button outline-button" onclick="event.stopPropagation(); showReviewsForItem(${a.id}, 'attraction', '${escapeHtml(a.name).replace(/'/g, "\\'")}')"><i class="fas fa-comment"></i> Читать отзывы</button>
                ${currentUser === a.author ? `<button onclick="event.stopPropagation(); deleteAttraction(${a.id})" style="margin-top:8px; width:100%; padding:8px; border-radius:8px; border:1px solid #ddd; background:none; cursor:pointer;">🗑️ Удалить</button>` : ''}
            </div>
        </div>
    `;
}

function getRestaurantCardHtml(r) {
    const avgRating = getAverageRating(r.id, 'restaurant');
    const reviewsCount = getItemReviews(r.id, 'restaurant').length;
    return `
        <div class="restaurant-card" onclick="showDetail(${r.id}, 'restaurant')">
            <div class="restaurant-card-img" style="background-image: url('${r.image}')">
                <span class="category-badge">🍽️ Ресторан</span>
            </div>
            <div class="restaurant-body">
                <div class="restaurant-title">${escapeHtml(r.name)}</div>
                <div class="restaurant-location"><i class="fas fa-map-marker-alt"></i> ${escapeHtml(r.location)}</div>
                <div class="restaurant-description">${escapeHtml(r.description.length > 120 ? r.description.substring(0, 120) + '...' : r.description)}</div>
                <div class="attraction-rating">
                    <span class="rating-badge">${avgRating > 0 ? avgRating : 'Новое'}</span>
                    <div class="rating-stars">${getStarsHtml(avgRating)}</div>
                    <span class="review-count">${reviewsCount} ${getReviewWord(reviewsCount)}</span>
                </div>
                <div class="attraction-meta"><span><i class="fas fa-user"></i> ${escapeHtml(r.author)}</span><span>${r.date}</span></div>
                <button class="add-button" onclick="event.stopPropagation(); showAddReviewModal(${r.id}, 'restaurant', '${escapeHtml(r.name).replace(/'/g, "\\'")}')"><i class="fas fa-star"></i> Написать отзыв</button>
                <button class="add-button outline-button" onclick="event.stopPropagation(); showReviewsForItem(${r.id}, 'restaurant', '${escapeHtml(r.name).replace(/'/g, "\\'")}')"><i class="fas fa-comment"></i> Читать отзывы</button>
                ${currentUser === r.author ? `<button onclick="event.stopPropagation(); deleteRestaurant(${r.id})" style="margin-top:8px; width:100%; padding:8px; border-radius:8px; border:1px solid #ddd; background:none; cursor:pointer;">🗑️ Удалить</button>` : ''}
            </div>
        </div>
    `;
}

function getEventCardHtml(e) {
    return `
        <div class="event-card" onclick="showDetail(${e.id}, 'event')">
            <div class="event-card-img" style="background-image: url('${e.image}')">
                <span class="category-badge">🎉 Событие</span>
            </div>
            <div class="event-body">
                <div class="event-title">${escapeHtml(e.name)}</div>
                <div class="event-date"><i class="fas fa-calendar-alt"></i> ${escapeHtml(e.date)}</div>
                <div class="event-location"><i class="fas fa-map-marker-alt"></i> ${escapeHtml(e.location)}</div>
                <div class="attraction-description">${escapeHtml(e.description.length > 120 ? e.description.substring(0, 120) + '...' : e.description)}</div>
                <div class="attraction-meta">Добавил: ${escapeHtml(e.author)}</div>
                ${currentUser === e.author ? `<button onclick="event.stopPropagation(); deleteEvent(${e.id})" style="margin-top:10px; width:100%; padding:8px; border-radius:8px; border:1px solid #ddd; background:none; cursor:pointer;">🗑️ Удалить событие</button>` : ''}
            </div>
        </div>
    `;
}

// ========== ПОДРОБНЫЙ ПРОСМОТР ==========
function showDetail(id, type) {
    let item;
    if (type === 'attraction') item = attractions.find(a => a.id === id);
    else if (type === 'restaurant') item = restaurants.find(r => r.id === id);
    else item = events.find(e => e.id === id);
    
    if (!item) return;
    
    const avgRating = (type !== 'event') ? getAverageRating(id, type) : 0;
    const reviewsCount = (type !== 'event') ? getItemReviews(id, type).length : 0;
    
    let detailHtml = `
        <span class="close-modal" onclick="document.getElementById('detailModal').style.display='none'">&times;</span>
        <div class="detail-info">
            <h2>${escapeHtml(item.name)}</h2>
            <p><strong><i class="fas fa-map-marker-alt"></i> Адрес:</strong> ${escapeHtml(item.location)}</p>
            <p><strong><i class="fas fa-clock"></i> Часы работы:</strong> ${escapeHtml(item.hours || 'Не указано')}</p>
    `;
    
    if (type !== 'event') {
        detailHtml += `
            <div class="detail-hours">
                <strong><i class="fas fa-star"></i> Рейтинг:</strong> ${avgRating > 0 ? avgRating : 'Нет оценок'} / 5
                <span style="margin-left: 10px;">${getStarsHtml(avgRating)}</span>
                <span style="margin-left: 10px;">(${reviewsCount} ${getReviewWord(reviewsCount)})</span>
            </div>
        `;
    } else {
        detailHtml += `<p><strong><i class="fas fa-calendar-alt"></i> Дата проведения:</strong> ${escapeHtml(item.date)}</p>`;
    }
    
    detailHtml += `
            <p><strong><i class="fas fa-info-circle"></i> Описание:</strong></p>
            <p>${escapeHtml(item.description)}</p>
    `;
    
    if (item.tips) {
        detailHtml += `
            <div class="detail-tips">
                <strong><i class="fas fa-lightbulb"></i> 💡 Совет от редакции:</strong>
                <p style="margin-top: 8px;">${escapeHtml(item.tips)}</p>
            </div>
        `;
    }
    
    detailHtml += `
            <p><strong><i class="fas fa-user"></i> Добавил:</strong> ${escapeHtml(item.author)}</p>
            <p><strong><i class="fas fa-calendar-day"></i> Дата добавления:</strong> ${item.date}</p>
        </div>
    `;
    
    if (type !== 'event') {
        detailHtml += `<button class="add-button" onclick="document.getElementById('detailModal').style.display='none'; showAddReviewModal(${id}, '${type}', '${escapeHtml(item.name).replace(/'/g, "\\'")}')"><i class="fas fa-star"></i> Написать отзыв</button>`;
    }
    
    document.getElementById('detailModalContent').innerHTML = detailHtml;
    document.getElementById('detailModal').style.display = 'flex';
}

function showReviewsForItem(id, type, name) {
    const itemReviews = getItemReviews(id, type);
    const modalHtml = `<div id="reviewsModal" class="modal" style="display:flex;"><div class="modal-card" style="max-width:600px; max-height:80vh; overflow:auto;"><span class="close-modal" onclick="document.getElementById('reviewsModal')?.remove()">&times;</span><h3>Отзывы о ${escapeHtml(name)}</h3>${itemReviews.length ? itemReviews.map(r => `<div class="review-item"><div class="review-header"><span class="review-author">${escapeHtml(r.author)}</span><div class="review-rating">${getStarsHtml(r.rating)}</div></div><div class="review-text">${escapeHtml(r.text)}</div><div class="review-footer"><span>${r.date}</span><button class="helpful-btn" onclick="markHelpful(${r.id}); document.getElementById('reviewsModal')?.remove();"><i class="fas fa-thumbs-up"></i> Полезно (${r.helpful})</button></div></div>`).join('') : '<div class="empty-state">Пока нет отзывов. Будьте первым!</div>'}<button class="add-button" style="margin-top:20px;" onclick="document.getElementById('reviewsModal')?.remove(); showAddReviewModal(${id}, '${type}', '${escapeHtml(name).replace(/'/g, "\\'")}')">Написать отзыв</button></div></div>`;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// ========== СТРАНИЦЫ ==========
function renderPage(page) {
    currentPage = page;
    const dynamicDiv = document.getElementById('dynamicContent'), hero = document.getElementById('heroSection');
    if (hero) hero.style.display = 'block';
    
    if (page === 'home') {
        const upcomingEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 4);
        dynamicDiv.innerHTML = `
            <h2><i class="fas fa-compass"></i> Добро пожаловать в Чайковский</h2>
            <p>Откройте для себя город на берегу Камы — место, где спорт встречается с природой, а промышленность гармонично сочетается с культурой.</p>
            
            <h3><i class="fas fa-landmark"></i> Популярные достопримечательности</h3>
            <div class="attractions-grid">${attractions.slice(0, 3).map(a => getAttractionCardHtml(a)).join('')}</div>
            
            <h3><i class="fas fa-utensils"></i> Популярные рестораны</h3>
            <div class="restaurants-grid">${restaurants.slice(0, 3).map(r => getRestaurantCardHtml(r)).join('')}</div>
            
            <h3><i class="fas fa-calendar-alt"></i> Предстоящие события</h3>
            ${upcomingEvents.length > 0 ? `<div class="events-grid">${upcomingEvents.map(e => getEventCardHtml(e)).join('')}</div>` : '<div class="empty-state">Пока нет предстоящих событий</div>'}
            
            <div style="text-align: center; margin-top: 30px; display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                <button class="add-button" onclick="showAddAttractionModal()"><i class="fas fa-plus"></i> Добавить место</button>
                <button class="add-button outline-button" onclick="showAddEventModal()"><i class="fas fa-calendar-plus"></i> Добавить событие</button>
            </div>
        `;
    }
    else if (page === 'attractions') {
        dynamicDiv.innerHTML = `<h2><i class="fas fa-landmark"></i> Достопримечательности</h2>
            <button class="add-button" onclick="showAddAttractionModal()">Добавить достопримечательность</button>
            <div class="attractions-grid">${attractions.map(a => getAttractionCardHtml(a)).join('')}</div>`;
    }
    else if (page === 'restaurants') {
        dynamicDiv.innerHTML = `<h2><i class="fas fa-utensils"></i> Рестораны и кафе</h2>
            <button class="add-button" onclick="showAddRestaurantModal()">Добавить ресторан</button>
            <div class="restaurants-grid">${restaurants.map(r => getRestaurantCardHtml(r)).join('')}</div>`;
    }
    else if (page === 'events') {
        dynamicDiv.innerHTML = `<h2><i class="fas fa-calendar-alt"></i> События</h2>
            <button class="add-button" onclick="showAddEventModal()">Добавить событие</button>
            <div class="events-grid">${events.map(e => getEventCardHtml(e)).join('')}</div>`;
    }
    else if (page === 'myAttractions') {
        if (!currentUser) dynamicDiv.innerHTML = `<h2>Мои места</h2><div class="empty-state">🔒 Войдите в аккаунт, чтобы просматривать и добавлять свои места</div>`;
        else dynamicDiv.innerHTML = `<h2><i class="fas fa-user"></i> Мои места</h2>
            <button class="add-button" onclick="showAddAttractionModal()">Добавить место</button>
            <h3>Мои достопримечательности</h3><div class="attractions-grid">${attractions.filter(a => a.author === currentUser).map(a => getAttractionCardHtml(a)).join('') || '<div class="empty-state">У вас пока нет добавленных достопримечательностей</div>'}</div>
            <h3>Мои рестораны</h3><div class="restaurants-grid">${restaurants.filter(r => r.author === currentUser).map(r => getRestaurantCardHtml(r)).join('') || '<div class="empty-state">У вас пока нет добавленных ресторанов</div>'}</div>`;
    }
    else if (page === 'reviews') {
        dynamicDiv.innerHTML = `<h2><i class="fas fa-city"></i> Отзывы о городе</h2>
            <div><input type="text" id="cityReviewName" placeholder="Ваше имя" value="${currentUser || ''}" style="width:100%; padding:12px; border:1px solid var(--gray-border); border-radius:8px; margin-bottom:10px;"><textarea id="cityReviewText" rows="3" placeholder="Поделитесь впечатлениями о городе Чайковский..." style="width:100%; padding:12px; border:1px solid var(--gray-border); border-radius:8px;"></textarea><button class="add-button" onclick="submitCityReview()"><i class="fas fa-paper-plane"></i> Оставить отзыв</button></div>
            <div class="reviews-list">${cityReviews.map(r => `<div class="review-item"><div class="review-header"><span class="review-author">${escapeHtml(r.name)}</span><span>${r.date}</span></div><div class="review-text">${escapeHtml(r.text)}</div></div>`).join('')}</div>`;
    }
    else if (page === 'about') {
        dynamicDiv.innerHTML = `<h2><i class="fas fa-info-circle"></i> О городе Чайковский</h2>
            <p><strong>Чайковский</strong> — город в Пермском крае, расположенный на живописном берегу Воткинского водохранилища (река Кама). Основан в 1955 году в связи со строительством Воткинской ГЭС. Назван в честь великого русского композитора Петра Ильича Чайковского.</p>
            <p>Город известен своей спортивной инфраструктурой — центр лыжного спорта «Снежинка» (федеральная база подготовки сборных России), а также промышленными предприятиями, включая ГК «ЭРИС» — ведущего производителя газоаналитического оборудования.</p>
            <p>Чайковский — это город, где рождаются чемпионы и создаются инновации. Место, в которое хочется возвращаться!</p>`;
    }
    else if (page === 'faq') {
        dynamicDiv.innerHTML = `<h2><i class="fas fa-question-circle"></i> Частые вопросы</h2>
            <div class="faq-accordion">
                <div class="faq-item"><button class="faq-question">Как добавить новое место?<i class="fas fa-chevron-down"></i></button><div class="faq-answer"><p>Войдите в аккаунт, затем нажмите кнопку "Добавить новое место" на главной странице или в разделе "Мои места". Заполните форму с названием, категорией, адресом и описанием. После сохранения место появится в общем списке.</p></div></div>
                <div class="faq-item"><button class="faq-question">Как оставить отзыв?<i class="fas fa-chevron-down"></i></button><div class="faq-answer"><p>На карточке любой достопримечательности или ресторана нажмите кнопку "Написать отзыв". Оцените место от 1 до 5 звёзд, напишите текст и отправьте. Вы можете оставить только один отзыв на каждое место.</p></div></div>
                <div class="faq-item"><button class="faq-question">Нужна ли регистрация?<i class="fas fa-chevron-down"></i></button><div class="faq-answer"><p>Да, для добавления мест и отзывов необходима регистрация. Регистрация бесплатная и занимает всего минуту. Вы можете войти под демо-аккаунтом: логин "demo", пароль "1234".</p></div></div>
                <div class="faq-item"><button class="faq-question">Как оценить полезность чужого отзыва?<i class="fas fa-chevron-down"></i></button><div class="faq-answer"><p>Под каждым отзывом есть кнопка "Полезно". Нажмите на неё, если отзыв помог вам принять решение. Нельзя отметить свой собственный отзыв.</p></div></div>
            </div>`;
        setTimeout(() => { document.querySelectorAll('.faq-question').forEach(btn => btn.onclick = () => btn.nextElementSibling.classList.toggle('show')); }, 50);
    }
    else if (page === 'contacts') {
        dynamicDiv.innerHTML = `<h2><i class="fas fa-phone-alt"></i> Контакты</h2>
            <p>📧 info@chaikovsky-city.ru</p>
            <p>📞 +7 (342) 123-45-67</p>
            <p>📍 617760, Пермский край, г. Чайковский, ул. Ленина, 67</p>
            <p>🕒 Режим работы: Пн-Пт 9:00 - 18:00</p>`;
    }
    
    window.scrollTo({ top: 0 });
}

function submitCityReview() { 
    const res = addCityReview(document.getElementById('cityReviewName').value, document.getElementById('cityReviewText').value); 
    if (res.success) {
        document.getElementById('cityReviewName').value = '';
        document.getElementById('cityReviewText').value = '';
        renderPage('reviews');
    }
    alert(res.message);
}

// ========== МОДАЛКИ ==========
function showAddAttractionModal() { 
    if (!currentUser) { alert('Войдите в аккаунт'); return; } 
    document.getElementById('attractionType').value = 'attraction'; 
    document.getElementById('selectedPhoto').value = photoCollection[0].svg;
    renderPhotoGrid('photoGrid', 'selectedPhoto');
    document.getElementById('addAttractionModal').style.display = 'flex'; 
}

function showAddRestaurantModal() { 
    if (!currentUser) { alert('Войдите в аккаунт'); return; } 
    document.getElementById('attractionType').value = 'restaurant'; 
    document.getElementById('selectedPhoto').value = photoCollection[7].svg;
    renderPhotoGrid('photoGrid', 'selectedPhoto');
    document.getElementById('addAttractionModal').style.display = 'flex'; 
}

function showAddEventModal() { 
    if (!currentUser) { alert('Войдите в аккаунт'); return; } 
    renderPhotoGrid('eventPhotoGrid', 'selectedEventPhoto');
    document.getElementById('addEventModal').style.display = 'flex'; 
}

function renderPhotoGrid(gridId, hiddenInputId) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = '';
    photoCollection.forEach(photo => {
        const option = document.createElement('div');
        option.className = 'photo-option';
        option.style.backgroundImage = `url('${photo.svg}')`;
        option.onclick = () => {
            document.querySelectorAll(`#${gridId} .photo-option`).forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            document.getElementById(hiddenInputId).value = photo.svg;
        };
        grid.appendChild(option);
    });
    if (grid.children[0]) {
        grid.children[0].classList.add('selected');
        document.getElementById(hiddenInputId).value = photoCollection[0].svg;
    }
}

function showAddReviewModal(id, type, name) { 
    if (!currentUser) { alert('Войдите в аккаунт'); return; } 
    currentItemForReview = id; 
    currentReviewType = type; 
    document.getElementById('reviewAttractionName').innerText = name; 
    document.getElementById('addReviewModal').style.display = 'flex'; 
    document.getElementById('reviewRating').value = 0; 
    document.querySelectorAll('#ratingStars i').forEach(s => s.className = 'far fa-star'); 
}

function setupRatingStars() {
    const stars = document.querySelectorAll('#ratingStars i');
    stars.forEach(star => {
        star.onmouseenter = () => { const r = parseInt(star.dataset.rating); stars.forEach(s => s.className = parseInt(s.dataset.rating) <= r ? 'fas fa-star' : 'far fa-star'); };
        star.onmouseleave = () => { const cur = parseInt(document.getElementById('reviewRating').value); stars.forEach(s => s.className = parseInt(s.dataset.rating) <= cur ? 'fas fa-star' : 'far fa-star'); };
        star.onclick = () => { const r = parseInt(star.dataset.rating); document.getElementById('reviewRating').value = r; stars.forEach(s => s.className = parseInt(s.dataset.rating) <= r ? 'fas fa-star' : 'far fa-star'); };
    });
}

function bindEvents() {
    document.querySelectorAll('[data-page]').forEach(el => el.addEventListener('click', (e) => { e.preventDefault(); renderPage(el.getAttribute('data-page')); }));
    document.getElementById('loginBtn').onclick = () => openAuthModal('login');
    document.getElementById('registerBtn').onclick = () => openAuthModal('register');
    
    // Привязываем кнопку поиска к функции performSearch
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.onclick = performSearch;
    }
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }
    
    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => document.getElementById('mainNav').classList.toggle('show'));
    
    document.getElementById('saveAttractionBtn').onclick = () => {
        const type = document.getElementById('attractionType').value;
        const name = document.getElementById('attractionName').value;
        const location = document.getElementById('attractionLocation').value;
        const hours = document.getElementById('attractionHours').value;
        const description = document.getElementById('attractionDescription').value;
        const tips = document.getElementById('attractionTips').value;
        const image = document.getElementById('selectedPhoto').value;
        const res = addAttraction(name, type, location, hours, description, tips, image);
        if (res.success) { 
            document.getElementById('addAttractionModal').style.display = 'none'; 
            document.getElementById('attractionName').value = ''; 
            document.getElementById('attractionLocation').value = ''; 
            document.getElementById('attractionHours').value = '';
            document.getElementById('attractionDescription').value = ''; 
            document.getElementById('attractionTips').value = '';
            renderPage(currentPage); 
        }
        alert(res.message);
    };
    
    document.getElementById('saveEventBtn').onclick = () => { 
        const name = document.getElementById('eventName').value;
        const date = document.getElementById('eventDate').value;
        const location = document.getElementById('eventLocation').value;
        const hours = document.getElementById('eventHours').value;
        const description = document.getElementById('eventDescription').value;
        const image = document.getElementById('selectedEventPhoto').value;
        const res = addEvent(name, date, location, hours, description, image);
        if (res.success) { 
            document.getElementById('addEventModal').style.display = 'none'; 
            renderPage(currentPage); 
        }
        alert(res.message);
    };
    
    document.getElementById('saveReviewBtn').onclick = () => { 
        const res = addReview(currentItemForReview, currentReviewType, document.getElementById('reviewTextArea').value, parseInt(document.getElementById('reviewRating').value)); 
        if (res.success) { 
            document.getElementById('addReviewModal').style.display = 'none'; 
            document.getElementById('reviewTextArea').value = '';
            renderPage(currentPage); 
        }
        alert(res.message);
    };
    
    ['closeModal', 'closeAttractionModal', 'closeEventModal', 'closeReviewModal'].forEach(id => { const btn = document.getElementById(id); if (btn) btn.addEventListener('click', () => btn.closest('.modal').style.display = 'none'); });
    window.addEventListener('click', (e) => { if (e.target.classList.contains('modal')) e.target.style.display = 'none'; });
}

function openAuthModal(mode) {
    const modal = document.getElementById('authModal'), title = document.getElementById('modalTitle'), actionBtn = document.getElementById('modalActionBtn'), errorEl = document.getElementById('modalError');
    const loginInput = document.getElementById('modalLogin'), passwordInput = document.getElementById('modalPassword');
    if (mode === 'login') {
        title.innerText = 'Вход'; actionBtn.innerHTML = '<i class="fas fa-key"></i> Войти';
        actionBtn.onclick = () => { const res = login(loginInput.value, passwordInput.value); if (res.success) { modal.style.display = 'none'; renderPage(currentPage); } else errorEl.innerText = res.message; };
    } else {
        title.innerText = 'Регистрация'; actionBtn.innerHTML = '<i class="fas fa-user-plus"></i> Зарегистрироваться';
        actionBtn.onclick = () => { const res = register(loginInput.value, passwordInput.value); if (res.success) { alert(res.message); openAuthModal('login'); } else errorEl.innerText = res.message; };
    }
    loginInput.value = ''; passwordInput.value = ''; errorEl.innerText = ''; modal.style.display = 'flex';
}

function init() { 
    initDemoData(); 
    bindEvents(); 
    setupRatingStars(); 
    updateAuthUI(); 
    renderPage('home'); 
}
init();