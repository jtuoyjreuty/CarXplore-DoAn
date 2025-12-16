document.addEventListener('DOMContentLoaded', function() {
    renderHomeProducts(); // Hiển thị xe trang chủ
    renderHomeNews();     // Hiển thị tin tức trang chủ 
    renderModelsPage();   // Hiển thị xe trang Models
    renderNewsPage();     // Hiển thị trang tin tức
    
    setupSearch();
    setupBackToTop();
    setupContactForm();
});

// === 1. HIỂN THỊ XE TRANG CHỦ ===
function renderHomeProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    const cars = JSON.parse(localStorage.getItem('products')) || [];

    if (cars.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center py-5 text-muted">Chưa có xe nào.</div>';
        return;
    }

    grid.innerHTML = '';
    // Lấy 6 xe mới nhất
    cars.slice(-6).reverse().forEach((car, index) => {
        let realIndex = cars.length - 1 - index;
        // Lấy ảnh đầu tiên để tránh lỗi
        let thumb = car.image ? car.image.split(',')[0].trim() : 'images/fallback.jpg';

        grid.innerHTML += `
        <div class="col-lg-4 col-md-6">
          <div class="card h-100 shadow border-0 hover-card">
            <div class="position-relative">
              <img src="${thumb}" class="card-img-top" alt="${car.name}" style="height: 250px; object-fit: cover;">
              <span class="badge bg-danger position-absolute top-0 start-0 m-3 shadow">Xe Mới Về</span>
            </div>
            <div class="card-body">
              <h5 class="card-title fw-bold text-truncate">${car.name}</h5>
              <p class="text-muted small mb-2"><i class="fas fa-tachometer-alt me-2"></i>${car.odo || 'Mới'}</p>
              <h4 class="text-danger fw-bold mb-3">${car.price}</h4>
              <div class="d-grid gap-2">
                <a href="detail.html?id=${realIndex}" class="btn btn-outline-dark btn-sm rounded-1">Xem Chi Tiết</a>
                <button class="btn btn-danger btn-sm rounded-1" onclick="quickBooking('${car.name}')">
                    <i class="fas fa-calendar-check me-2"></i> Đặt Lịch
                </button>
              </div>
            </div>
          </div>
        </div>`;
    });
}

// === 2. HIỂN THỊ TIN TỨC TRANG CHỦ ===
function renderHomeNews() {
    const grid = document.getElementById('homeNewsGrid');
    if (!grid) return; 

    const news = JSON.parse(localStorage.getItem('news_data')) || [];

    if (news.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center text-muted">Chưa có tin tức nào.</div>';
        return;
    }

    grid.innerHTML = '';
    // Lấy 3 tin mới nhất
    news.slice(-3).reverse().forEach(item => {
        let thumb = item.image ? item.image : 'images/news-placeholder.jpg';
        grid.innerHTML += `
        <div class="col-md-4">
            <div class="card h-100 border-0 shadow-sm hover-lift">
                <img src="${thumb}" class="card-img-top" alt="News" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <span class="badge bg-primary mb-2">${item.category || 'Tin tức'}</span>
                    <h5 class="card-title fw-bold text-truncate">${item.title}</h5>
                    <p class="card-text text-muted small two-lines">${item.desc ? item.desc.substring(0, 100)+'...' : ''}</p>
                    <a href="tintuc.html" class="text-danger fw-bold text-decoration-none small">Xem thêm <i class="fas fa-angle-right"></i></a>
                </div>
            </div>
        </div>`;
    });
}

// === 3. HIỂN THỊ TRANG MẪU XE ===
function renderModelsPage() {
    const grid = document.getElementById('carGrid');
    if (!grid) return;

    const cars = JSON.parse(localStorage.getItem('products')) || [];
    
    if (cars.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center py-5">Chưa có dữ liệu xe.</div>';
        return;
    }

    grid.innerHTML = '';
    cars.forEach((car, index) => {
        let thumb = car.image ? car.image.split(',')[0].trim() : 'images/fallback.jpg';
        
        // Logic bộ lọc
        let brand = "Other";
        if (car.name.includes("Toyota")) brand = "Toyota";
        else if (car.name.includes("Honda")) brand = "Honda";
        else if (car.name.includes("Ford")) brand = "Ford";
        else if (car.name.includes("Mazda")) brand = "Mazda";
        else if (car.name.includes("Hyundai")) brand = "Hyundai";
        
        let priceNum = parseInt(car.price.replace(/[^0-9]/g, '')) || 0;

        grid.innerHTML += `
        <div class="col-md-6 col-xl-4 car-item" data-brand="${brand}" data-price="${priceNum}">
            <div class="card h-100 shadow border-0 hover-lift">
                <div class="position-relative">
                    <img src="${thumb}" class="card-img-top" style="height: 220px; object-fit: cover;">
                    <span class="badge bg-danger position-absolute top-0 start-0 m-2">Đang Bán</span>
                </div>
                <div class="card-body">
                    <h5 class="card-title fw-bold text-truncate">${car.name}</h5>
                    <p class="text-muted small mb-2"><i class="fas fa-road me-1"></i> ${car.odo || 'Mới'}</p>
                    <h5 class="text-danger fw-bold">${car.price}</h5>
                    <div class="d-grid gap-2 mt-3">
                        <a href="detail.html?id=${index}" class="btn btn-outline-dark btn-sm">Xem Chi Tiết</a>
                    </div>
                </div>
            </div>
        </div>`;
    });
}

// === 4. HIỂN THỊ TRANG TIN TỨC (tintuc.html) ===
function renderNewsPage() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;

    const news = JSON.parse(localStorage.getItem('news_data')) || [];
    if (news.length === 0) { grid.innerHTML = '<p class="text-muted">Chưa có bài viết nào.</p>'; return; }

    grid.innerHTML = '';
    news.reverse().forEach(item => {
        let thumb = item.image ? item.image : 'images/news-placeholder.jpg';
        grid.innerHTML += `
        <div class="card mb-4 shadow-sm border-0 hover-lift">
            <div class="row g-0">
                <div class="col-md-5">
                    <img src="${thumb}" class="img-fluid rounded-start h-100" style="object-fit: cover; min-height: 200px; width:100%">
                </div>
                <div class="col-md-7">
                    <div class="card-body">
                        <div class="d-flex justify-content-between mb-2">
                            <span class="badge bg-danger">${item.category}</span>
                            <small class="text-muted">${item.date}</small>
                        </div>
                        <h4 class="card-title fw-bold">${item.title}</h4>
                        <p class="card-text text-muted">${item.desc}</p>
                        <button class="btn btn-outline-dark btn-sm mt-2" onclick="alert('Đọc chi tiết: ${item.title}')">Đọc tiếp</button>
                    </div>
                </div>
            </div>
        </div>`;
    });
}

// --- CÁC CHỨC NĂNG PHỤ ---
function quickBooking(carName) {
    if (!localStorage.getItem('currentUser')) {
        alert("Vui lòng đăng nhập!"); window.location.href = "login.html"; return;
    }
    const phone = prompt(`Nhập SĐT để tư vấn xe ${carName}:`);
    if (phone) {
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push({id: 'Q-'+Date.now(), customer: localStorage.getItem('currentUser'), phone: phone, car: carName, date: new Date().toLocaleString(), status: "Yêu cầu gọi lại"});
        localStorage.setItem('orders', JSON.stringify(orders));
        alert("✅ Đã gửi yêu cầu!");
    }
}

function setupSearch() {
    const btn = document.getElementById("btnSearch");
    const txt = document.getElementById("txtSearch");
    if (btn && txt) {
        const doSearch = () => {
            const k = txt.value.toLowerCase().trim();
            document.querySelectorAll('.card-title').forEach(t => {
                const card = t.closest('.col-md-6') || t.closest('.col-md-4') || t.closest('.car-item');
                if(card) card.style.display = t.innerText.toLowerCase().includes(k) ? "block" : "none";
            });
        };
        btn.onclick = (e) => { e.preventDefault(); doSearch(); };
        txt.onkeyup = doSearch;
    }
}

function setupBackToTop() { /* Giữ nguyên nếu bạn đã có */ }
function setupContactForm() { /* Giữ nguyên nếu bạn đã có */ }