// ==================== DATA MÓN ĂN ====================
const dishes = [
    {
        id: 1,
        name: 'Phở Hà Nội',
        desc: 'Nước dùng trong veo, bánh phở mềm mại, thịt bò tái chín hòa quyện cùng hương thơm của hồi, quế, gừng nướng.',
        region: 'bac',
        regionName: 'Miền Bắc',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800&q=80'
    },
    {
        id: 2,
        name: 'Bún Bò Huế',
        desc: 'Món ăn đặc trưng xứ Huế với nước dùng cay nồng từ sả và mắm ruốc, thịt bò và giò heo đậm đà.',
        region: 'trung',
        regionName: 'Miền Trung',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=800&q=80'
    },
    {
        id: 3,
        name: 'Bánh Mì Sài Gòn',
        desc: 'Chiếc bánh mì giòn rụm với nhân thịt, pate, rau sống và nước sốt đặc biệt — niềm tự hào ẩm thực Việt.',
        region: 'nam',
        regionName: 'Miền Nam',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1600687054721-1a6e07428e70?w=800&q=80'
    },
    {
        id: 4,
        name: 'Cao Lầu Hội An',
        desc: 'Sợi mì vàng dai đặc trưng làm từ nước giếng cổ Hội An, kết hợp với thịt xá xíu, rau sống và bánh đa giòn.',
        region: 'trung',
        regionName: 'Miền Trung',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80'
    },
    {
        id: 5,
        name: 'Bánh Xèo',
        desc: 'Lớp bánh vàng giòn tan từ bột gạo nghệ, nhân tôm thịt giá đỗ, cuốn cùng rau sống và chấm nước mắm chua ngọt.',
        region: 'nam',
        regionName: 'Miền Nam',
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=800&q=80'
    },
    {
        id: 6,
        name: 'Chả Cá Lã Vọng',
        desc: 'Cá lăng tẩm ướp nghệ, thì là và mắm tôm, nướng vàng rồi chiên sôi trong chảo mỡ nóng hổi ngay tại bàn.',
        region: 'bac',
        regionName: 'Miền Bắc',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80'
    },
    {
        id: 7,
        name: 'Gỏi Cuốn',
        desc: 'Cuộn bánh tráng mỏng với tôm tươi, thịt heo, bún và rau thơm, chấm cùng nước tương đậu phộng đặc biệt.',
        region: 'nam',
        regionName: 'Miền Nam',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800&q=80'
    },
    {
        id: 8,
        name: 'Bún Chả Hà Nội',
        desc: 'Thịt nướng than hoa thơm lừng, chan nước mắm chua ngọt, ăn kèm bún rối và rau sống tươi mát.',
        region: 'bac',
        regionName: 'Miền Bắc',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=800&q=80'
    },
    {
        id: 9,
        name: 'Mì Quảng',
        desc: 'Sợi mì vàng đặc trưng Quảng Nam, nước dùng ít đậm đà, ăn kèm tôm, thịt, trứng cút và bánh đa nướng.',
        region: 'trung',
        regionName: 'Miền Trung',
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?w=800&q=80'
    }
];

// ==================== RENDER DISHES ====================
const dishesGrid = document.getElementById('dishesGrid');

function renderDishes(filter = 'all') {
    const filtered = filter === 'all' 
        ? dishes 
        : dishes.filter(d => d.region === filter);
    
    dishesGrid.innerHTML = filtered.map((dish, index) => `
        <div class="dish-card" style="animation-delay: ${index * 0.08}s" data-id="${dish.id}">
            <div class="dish-image">
                <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                <span class="dish-region">${dish.regionName}</span>
                <button class="dish-favorite" data-id="${dish.id}" aria-label="Yêu thích">🤍</button>
            </div>
            <div class="dish-info">
                <h3 class="dish-name">${dish.name}</h3>
                <p class="dish-desc">${dish.desc}</p>
                <div class="dish-footer">
                    <span class="dish-rating">⭐ ${dish.rating}</span>
                    <a href="#" class="dish-btn">Chi Tiết →</a>
                </div>
            </div>
        </div>
    `).join('');

    // Gắn sự kiện yêu thích
    document.querySelectorAll('.dish-favorite').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            btn.classList.toggle('active');
            btn.textContent = btn.classList.contains('active') ? '❤️' : '🤍';
            showToast(btn.classList.contains('active') 
                ? '❤️ Đã thêm vào yêu thích!' 
                : '💔 Đã xoá khỏi yêu thích');
        });
    });
}

renderDishes();

// ==================== FILTER ====================
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderDishes(btn.dataset.filter);
    });
});

// ==================== NAVBAR SCROLL ====================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Back to top
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 400) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
    
    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==================== MOBILE MENU ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== BACK TO TOP ====================
document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==================== FORM ====================
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Cảm ơn bạn! Chúng tôi sẽ phản hồi sớm nhất.');
    e.target.reset();
});

document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('📬 Đăng ký thành công! Hẹn gặp lại bạn.');
    e.target.reset();
});

// ==================== TOAST ====================
let toastTimer;
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ==================== SCROLL ANIMATION (IntersectionObserver) ====================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.about-content, .about-image, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});
