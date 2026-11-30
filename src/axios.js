/**
 * axios.js — Cấu hình Axios tập trung cho toàn bộ dự án
 *
 * - baseURL: đọc từ biến môi trường VITE_API_BASE_URL (khai báo trong .env)
 *            Fallback mặc định: http://127.0.0.1:8000
 * - Interceptor request: tự động đính kèm Bearer token vào header Authorization
 */

import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Interceptor: tự động gắn token vào mỗi request (chuẩn 'xs' theo CODING_STYLE)
const attachToken = (config) => {
    const token = localStorage.getItem('xs')
        || localStorage.getItem('token_admin')
        || localStorage.getItem('token_doitac')
        || localStorage.getItem('token_client')
        || localStorage.getItem('nguoi_dung_token')
        || localStorage.getItem('token')
        || sessionStorage.getItem('xs')
        || sessionStorage.getItem('token_admin')
        || sessionStorage.getItem('token_doitac')
        || sessionStorage.getItem('token');

    if (token) {
        config.headers = config.headers || {};
        config.headers['Authorization'] = `Bearer ${token}`;
    }

    // Khi gửi FormData (upload file), bỏ Content-Type mặc định để trình duyệt tự gắn boundary multipart/form-data
    if (config.data instanceof FormData && config.headers) {
        if (typeof config.headers.setContentType === 'function') {
            config.headers.setContentType(null);
        } else {
            delete config.headers['Content-Type'];
        }
    }

    return config;
};

api.interceptors.request.use(attachToken, (error) => Promise.reject(error));
axios.interceptors.request.use(attachToken, (error) => Promise.reject(error));

// Interceptor: xử lý response lỗi 401 (token hết hạn / chưa đăng nhập)
const handle401 = (error) => {
    if (error.response && error.response.status === 401) {
        // Xóa token hết hạn và chuyển về trang đăng nhập
        localStorage.removeItem('xs');
        localStorage.removeItem('token_admin');
        localStorage.removeItem('token_doitac');
        localStorage.removeItem('token_client');
        localStorage.removeItem('nguoi_dung_token');
        localStorage.removeItem('token');
        localStorage.removeItem('nguoi_dung');
        localStorage.removeItem('admin');
        localStorage.removeItem('doi_tac');
        localStorage.removeItem('danh_sach_chuc_nang');
        localStorage.removeItem('permissions');
        sessionStorage.clear();
        window.location.href = '/dang-nhap';
    }
    return Promise.reject(error);
};

api.interceptors.response.use((response) => response, handle401);
axios.interceptors.response.use((response) => response, handle401);

export default api;
