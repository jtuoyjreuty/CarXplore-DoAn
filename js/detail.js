document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const carIndex = urlParams.get('id');
    const cars = JSON.parse(localStorage.getItem('products')) || [];

    if (cars && cars[carIndex]) {
        const car = cars[carIndex];

        // 1. ĐIỀN THÔNG TIN
        document.title = car.name;
        document.getElementById('breadcrumbName').innerText = car.name;
        document.getElementById('detailName').innerText = car.name;
        document.getElementById('detailPrice').innerText = car.price;
        document.getElementById('detailOdo').innerText = car.odo || "Mới";
        
        // --- HIỂN THỊ TÌNH TRẠNG & BẢO HÀNH ---
        document.getElementById('detailStatus').innerText = car.status || "Sẵn sàng giao";
        document.getElementById('detailWarranty').innerText = car.warranty || "12 Tháng";

        // 2. XỬ LÝ ẢNH
        let images = car.image.split(',').map(img => img.trim());
        const mainImg = document.getElementById('detailImage');
        mainImg.src = images[0];

        // Kích hoạt Zoom
        mainImg.onclick = function() {
            document.getElementById('zoomImage').src = this.src;
            new bootstrap.Modal(document.getElementById('imageModal')).show();
        };

        const thumbList = document.getElementById('thumbList');
        thumbList.innerHTML = ''; 
        if (images.length === 1) images = Array(4).fill(images[0]);

        images.forEach((imgSrc, index) => {
            const img = document.createElement('img');
            img.src = imgSrc;
            img.className = `thumb-img ${index === 0 ? 'active' : ''}`;
            img.onclick = function() {
                mainImg.src = this.src;
                document.querySelectorAll('.thumb-img').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
            };
            thumbList.appendChild(img);
        });
        
    } else {
        alert('Không tìm thấy xe!');
        window.location.href = 'index.html';
    }
});

function handleBooking() {
    const user = localStorage.getItem('currentUser');
    if (!user) return alert("Vui lòng đăng nhập!"), window.location.href = "login.html";
    const phone = prompt(`Nhập SĐT của bạn (${user}):`);
    if(phone) {
        let bookings = JSON.parse(localStorage.getItem('orders')) || [];
        bookings.push({
            id: 'DH-' + Date.now().toString().slice(-6),
            customer: user, phone: phone,
            car: document.getElementById('detailName').innerText,
            date: new Date().toLocaleString(), status: "Mới"
        });
        localStorage.setItem('orders', JSON.stringify(bookings));
        alert("✅ Đăng ký thành công!");
    }
}