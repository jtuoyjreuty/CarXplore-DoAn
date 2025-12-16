// js/auth.js - CHUẨN

document.addEventListener('DOMContentLoaded', function() {
    updateHeader(); // Chạy hàm cập nhật ngay khi web tải xong
});

// 1. Hàm hiển thị Tên user hoặc Nút Login
function updateHeader() {
    const authBox = document.getElementById('auth-box');
    if (!authBox) return;

    // Lấy thông tin user đã đăng nhập
    const currentUser = localStorage.getItem('currentUser');

    if (currentUser) {
        // NẾU ĐÃ ĐĂNG NHẬP: Hiện tên + Menu con
        authBox.innerHTML = `
            <div class="dropdown">
                <a href="#" class="text-white text-decoration-none dropdown-toggle fw-bold" data-bs-toggle="dropdown">
                    Hello, ${currentUser}
                </a>
                <ul class="dropdown-menu shadow">
                    ${currentUser === 'Admin' ? '<li><a class="dropdown-item" href="admin.html"><i class="fas fa-cog me-2"></i>Quản trị</a></li>' : ''}
                    <li><a class="dropdown-item text-danger" href="#" onclick="logout()"><i class="fas fa-sign-out-alt me-2"></i>Đăng xuất</a></li>
                </ul>
            </div>
        `;
    } else {
        // NẾU CHƯA ĐĂNG NHẬP: Hiện nút Login (Code HTML này sẽ đè lên code mặc định trong index.html)
        authBox.innerHTML = `
            <a href="login.html" class="text-white text-decoration-none">
                <i class="fas fa-user me-1"></i> Login
            </a>
        `;
    }
}

// 2. Hàm Đăng xuất
window.logout = function() {
    if (confirm('Bạn có chắc muốn đăng xuất?')) {
        localStorage.removeItem('currentUser'); // Xóa user
        window.location.href = 'index.html';    // Về trang chủ
    }
};

// 3. Xử lý Form Đăng nhập (Chỉ chạy ở trang login.html)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const usernameInput = document.getElementById('username').value.trim();
        const passwordInput = document.getElementById('password').value;

        // Lấy thông tin user đăng ký từ bộ nhớ (nếu có)
        const storedUser = localStorage.getItem('user_username');
        const storedPass = localStorage.getItem('user_password');

        // Logic kiểm tra
        if (usernameInput === 'admin' && passwordInput === '123456') {
            localStorage.setItem('currentUser', 'Admin');
            alert('Đăng nhập Quản trị thành công!');
            window.location.href = 'admin.html';
        } 
        else if (storedUser && usernameInput === storedUser && passwordInput === storedPass) {
            localStorage.setItem('currentUser', storedUser);
            alert('Đăng nhập thành công! Xin chào ' + storedUser);
            window.location.href = 'index.html';
        } 
        else {
            alert('❌ Sai tên đăng nhập hoặc mật khẩu!');
        }
    });
}