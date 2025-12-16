document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('currentUser') !== 'Admin') {
        alert('CẢNH BÁO: Bạn không phải Admin!');
        window.location.href = 'login.html';
        return;
    }
    renderCarTable();
    renderNewsTable();
    renderOrders();
    renderContacts();
});

// === 1. QUẢN LÝ XE ===
function getCars() {
    let cars = JSON.parse(localStorage.getItem('products')) || [];
    if (cars.length === 0) {
        cars = [{ name: "Toyota Vios 1.5G", price: "450.000.000 ₫", odo: "20,000 Km", image: "images/vios.jpg", status: "Sẵn sàng giao", warranty: "12 Tháng hãng" }];
        localStorage.setItem('products', JSON.stringify(cars));
    }
    return cars;
}

function renderCarTable() {
    const tbody = document.getElementById('carTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    getCars().forEach((car, index) => {
        let thumb = car.image.split(',')[0].trim();
        tbody.innerHTML += `
            <tr>
                <td class="ps-4"><img src="${thumb}" class="table-img" style="width:80px;height:50px;object-fit:cover;border:1px solid #ddd;"></td>
                <td class="fw-bold">${car.name}</td>
                <td class="text-danger fw-bold">${car.price}</td>
                <td class="small text-muted">${car.odo || ''}</td>
                <td class="text-end pe-4">
                    <button class="btn btn-sm btn-primary me-1" onclick="openCarModal('edit', ${index})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-danger" onclick="deleteCar(${index})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`;
    });
}

function openCarModal(mode, index = null) {
    const modalEl = document.getElementById('carModal');
    const modal = new bootstrap.Modal(modalEl);
    document.getElementById('carForm').reset();
    
    if (mode === 'edit') {
        const car = getCars()[index];
        document.getElementById('carModalTitle').innerText = "Cập nhật xe";
        document.getElementById('carIndex').value = index;
        document.getElementById('carName').value = car.name;
        document.getElementById('carPrice').value = car.price;
        document.getElementById('carOdo').value = car.odo;
        document.getElementById('carImg').value = car.image;
        document.getElementById('carStatus').value = car.status || "";
        document.getElementById('carWarranty').value = car.warranty || "";
    } else {
        document.getElementById('carModalTitle').innerText = "Thêm xe mới";
        document.getElementById('carIndex').value = '';
    }
    modal.show();
}

document.getElementById('carForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const cars = getCars();
    const index = document.getElementById('carIndex').value;
    const newCar = {
        name: document.getElementById('carName').value,
        price: document.getElementById('carPrice').value,
        odo: document.getElementById('carOdo').value,
        image: document.getElementById('carImg').value,
        status: document.getElementById('carStatus').value || "Sẵn sàng giao",
        warranty: document.getElementById('carWarranty').value || "Không bảo hành"
    };

    if (index !== '') cars[index] = newCar; else cars.push(newCar);
    localStorage.setItem('products', JSON.stringify(cars));
    renderCarTable();
    
    // Đóng modal an toàn
    const modalEl = document.getElementById('carModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal.hide();
    alert('✅ Đã lưu thành công!');
});

function deleteCar(index) {
    if(confirm("Xóa xe này?")) {
        const cars = getCars();
        cars.splice(index, 1);
        localStorage.setItem('products', JSON.stringify(cars));
        renderCarTable();
    }
}

// === 2. QUẢN LÝ TIN TỨC ===
function getNews() { return JSON.parse(localStorage.getItem('news_data')) || []; }
function renderNewsTable() {
    const tbody = document.getElementById('newsTableBody');
    if (!tbody) return; tbody.innerHTML = '';
    getNews().forEach((item, i) => {
        tbody.innerHTML += `<tr><td class="ps-4"><img src="${item.image}" class="table-img" style="width:80px"></td><td class="fw-bold small">${item.title}</td><td>${item.date}</td><td><span class="badge bg-info text-dark">${item.category}</span></td><td class="text-end pe-4"><button class="btn btn-sm btn-primary me-1" onclick="openNewsModal('edit', ${i})"><i class="fas fa-edit"></i></button><button class="btn btn-sm btn-danger" onclick="deleteNews(${i})"><i class="fas fa-trash"></i></button></td></tr>`;
    });
}
function openNewsModal(mode, index=null) {
    const modal = new bootstrap.Modal(document.getElementById('newsModal'));
    document.getElementById('newsForm').reset();
    if(mode==='edit'){
        const item = getNews()[index];
        document.getElementById('newsTitle').value = item.title;
        document.getElementById('newsIndex').value = index;
        document.getElementById('newsDate').value = item.date;
        document.getElementById('newsImg').value = item.image;
        document.getElementById('newsDesc').value = item.desc;
    }
    modal.show();
}
document.getElementById('newsForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let news = getNews();
    const idx = document.getElementById('newsIndex').value;
    const item = {
        title: document.getElementById('newsTitle').value,
        category: document.getElementById('newsCategory').value,
        date: document.getElementById('newsDate').value,
        image: document.getElementById('newsImg').value,
        desc: document.getElementById('newsDesc').value
    };
    if (idx !== '') news[idx] = item; else news.push(item);
    localStorage.setItem('news_data', JSON.stringify(news));
    renderNewsTable();
    bootstrap.Modal.getInstance(document.getElementById('newsModal')).hide();
    alert('✅ Đăng tin thành công!');
});
function deleteNews(i) {
    if(confirm("Xóa tin này?")) {
        let n = getNews(); n.splice(i,1); localStorage.setItem('news_data', JSON.stringify(n)); renderNewsTable();
    }
}

// === 3. QUẢN LÝ ĐƠN HÀNG (Đã fix lỗi hiển thị) ===
function renderOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const tbody = document.getElementById('orderTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-3">Chưa có đơn hàng nào.</td></tr>';
        return;
    }

    [...orders].reverse().forEach((x, i) => {
        // Tính index thực trong mảng gốc để xóa cho đúng
        const realIndex = orders.length - 1 - i;
        tbody.innerHTML += `
            <tr>
                <td class="ps-4 fw-bold">#${x.id || '---'}</td>
                <td>${x.date}</td>
                <td class="text-primary fw-bold">${x.customer}</td>
                <td class="text-danger">${x.phone}</td>
                <td>${x.car}</td>
                <td><span class="badge bg-warning text-dark">Mới</span></td>
                <td class="text-end pe-4">
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteOrder(${realIndex})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`;
    });
}
function deleteOrder(i) {
    if(confirm("Xóa đơn này?")) {
        let o = JSON.parse(localStorage.getItem('orders')); 
        o.splice(i,1); 
        localStorage.setItem('orders', JSON.stringify(o)); 
        renderOrders();
    }
}

// === 4. QUẢN LÝ LIÊN HỆ (Đã fix lỗi hiển thị) ===
function renderContacts() {
    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    const tbody = document.getElementById('contactTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (contacts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-3">Hộp thư trống.</td></tr>';
        return;
    }

    [...contacts].reverse().forEach((c, i) => {
        const realIndex = contacts.length - 1 - i;
        tbody.innerHTML += `
            <tr>
                <td class="ps-4">${c.date || '-'}</td>
                <td class="fw-bold">${c.user}</td>
                <td>${c.email}</td>
                <td>${c.mobile}</td>
                <td>${c.comments}</td>
                <td class="text-end pe-4">
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteContact(${realIndex})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`;
    });
}
function deleteContact(i) {
    if(confirm("Xóa liên hệ này?")) {
        let d = JSON.parse(localStorage.getItem('contacts')); 
        d.splice(i,1); 
        localStorage.setItem('contacts', JSON.stringify(d)); 
        renderContacts();
    }
}