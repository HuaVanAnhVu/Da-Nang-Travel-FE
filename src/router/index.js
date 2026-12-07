import { createRouter, createWebHistory } from "vue-router";
import api from "@/axios";
import checkLogin, { checkLoginDoiTac, checkLoginAdmin, xoaToanBoToken } from "./checkLogin";

const routes = [
    // =========================================================
    // AUTHENTICATION (ĐĂNG NHẬP / ĐĂNG KÝ / XÁC THỰC) — Layout 'blank'
    // =========================================================
    {
        path: '/dang-nhap',
        name: 'DangNhap',
        component: () => import('../components/XacThuc/DangNhap/index.vue'),
        meta: { layout: 'blank' }
    },
    { path: '/login', redirect: '/dang-nhap' },
    { path: '/client/dang-nhap', redirect: '/dang-nhap' },
    {
        path: '/dang-ky',
        name: 'DangKy',
        component: () => import('../components/XacThuc/DangNhap/index.vue'),
        meta: { layout: 'blank' }
    },
    { path: '/register', redirect: '/dang-ky' },
    { path: '/client/dang-ky', redirect: '/dang-ky' },
    {
        path: '/kich-hoat',
        name: 'KichHoat',
        component: () => import('../components/XacThuc/MaKichHoat/index.vue'),
        meta: { layout: 'blank' }
    },
    { path: '/xac-thuc', redirect: '/kich-hoat' },
    { path: '/ma-kich-hoat', redirect: '/kich-hoat' },
    {
        path: '/quen-mat-khau',
        name: 'QuenMatKhau',
        component: () => import('../components/XacThuc/QuenMatKhau/index.vue'),
        meta: { layout: 'blank' }
    },
    {
        path: '/ban-do',
        name: 'BanDo',
        component: () => import('../components/BanDo/index.vue'),
        meta: { layout: 'blank' }
    },

    // =========================================================
    // 1. TÁC NHÂN: CLIENT / KHÁCH HÀNG — Layout 'client'
    // =========================================================
    {
        path: '/',
        component: () => import('../components/KhachHang/TrangChu/index.vue'),
        meta: { layout: 'blank' }
    },
    {
        path: '/client/home',
        component: () => import('../components/KhachHang/TrangChu/index.vue'),
        meta: { layout: 'blank' }
    },
    { path: '/khach-hang', redirect: '/client/home' },

    // 1.1 — Khám Phá & Đánh Giá
    {
        path: '/client/kham-pha-dia-diem',
        component: () => import('../components/KhachHang/KhamPhaDiaDiem/index.vue'),
        meta: { layout: 'client' }
    },
    {
        path: '/client/chi-tiet-danh-gia',
        component: () => import('../components/KhachHang/ChiTietDanhGia/index.vue'),
        meta: { layout: 'client' }
    },
    {
        path: '/client/danh-muc-tour',
        component: () => import('../components/KhachHang/DanhMucTour/index.vue'),
        meta: { layout: 'client' }
    },

    // 1.2 — Lập Kế Hoạch AI (Trọng tâm)
    {
        path: '/client/ai-travel-planner',
        component: () => import('../components/KhachHang/AiTravelPlanner/index.vue'),
        meta: { layout: 'client' }
    },
    {
        path: '/client/lich-trinh-toi-uu',
        component: () => import('../components/KhachHang/LichTrinhToiUu/index.vue'),
        meta: { layout: 'client' }
    },
    {
        path: '/client/lich-su-ke-hoach',
        component: () => import('../components/KhachHang/LichSuKeHoach/index.vue'),
        meta: { layout: 'client' },
        beforeEnter: checkLogin
    },

    // 1.3 — Trải Nghiệm & Giao Dịch
    {
        path: '/client/don-dat-thanh-toan',
        component: () => import('../components/KhachHang/DonDatThanhToan/index.vue'),
        meta: { layout: 'client' }
    },
    {
        path: '/client/giao-dich-thanh-toan',
        component: () => import('../components/KhachHang/GiaoDichThanhToan/index.vue'),
        meta: { layout: 'blank' }
    },
    {
        path: '/client/diem-den-yeu-thich',
        component: () => import('../components/KhachHang/DiemDenYeuThich/index.vue'),
        meta: { layout: 'client' }
    },
    {
        path: '/client/quan-ly-don-dat-tour',
        component: () => import('../components/KhachHang/QuanLyDonDatTour/index.vue'),
        meta: { layout: 'client' }
    },
    {
        path: '/client/bao-cao-su-co',
        component: () => import('../components/KhachHang/BaoCaoSuCo/index.vue'),
        meta: { layout: 'client' }
    },

    // 1.4 — Cá Nhân & Bảo Mật
    {
        path: '/client/ho-so-so-thich',
        component: () => import('../components/KhachHang/HoSoSoThich/index.vue'),
        meta: { layout: 'client' },
        beforeEnter: checkLogin
    },
    {
        path: '/client/bao-mat-tai-khoan',
        component: () => import('../components/KhachHang/BaoMatTaiKhoan/index.vue'),
        meta: { layout: 'client' },
        beforeEnter: checkLogin
    },

    // =========================================================
    // 2. TÁC NHÂN: DOITAC (ĐỐI TÁC) — Layout 'doitac'
    // =========================================================
    { path: '/doitac', redirect: '/doitac/thong-ke' },

    // Nhóm 1: TỔNG QUAN
    {
        path: '/doitac/thong-ke',
        component: () => import('../components/DoiTac/ThongKeKinhDoanh/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },

    // Nhóm 2: SẢN PHẨM & DỊCH VỤ
    {
        path: '/doitac/tour-du-lich',
        component: () => import('../components/DoiTac/QuanLyTourDuLich/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },
    {
        path: '/doitac/tuyen-diem-tap-trung',
        component: () => import('../components/DoiTac/TuyenDiemTapTrung/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },
    { path: '/doitac/tuyen-diem', redirect: '/doitac/tuyen-diem-tap-trung' },
    {
        path: '/doitac/lich-khoi-hanh',
        component: () => import('../components/DoiTac/LichKhoiHanh/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },
    {
        path: '/doitac/de-xuat-dia-diem',
        component: () => import('../components/DoiTac/DeXuatDiaDiem/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },

    // Nhóm 3: VẬN HÀNH & KHÁCH HÀNG
    {
        path: '/doitac/xu-ly-dat-tour',
        component: () => import('../components/DoiTac/XuLyDatTour/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },
    {
        path: '/doitac/huong-dan-vien',
        component: () => import('../components/DoiTac/HuongDanVien/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },
    {
        path: '/doitac/phuong-tien',
        component: () => import('../components/DoiTac/PhuongTien/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },
    {
        path: '/doitac/khach-hang',
        component: () => import('../components/DoiTac/KhachHang/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },
    {
        path: '/doitac/voucher',
        component: () => import('../components/DoiTac/VoucherKhuyenMai/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },
    {
        path: '/doitac/danh-gia',
        component: () => import('../components/DoiTac/DanhGiaNhanXet/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },

    // Nhóm 4: DOANH NGHIỆP & BẢO MẬT
    {
        path: '/doitac/ho-so-doanh-nghiep',
        component: () => import('../components/DoiTac/HoSoDoanhNghiep/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },
    {
        path: '/doitac/tai-khoan',
        component: () => import('../components/DoiTac/TaiKhoanBaoMat/index.vue'),
        meta: { layout: 'doitac' },
        beforeEnter: checkLoginDoiTac
    },

    // =========================================================
    // 3. TÁC NHÂN: ADMIN (QUẢN TRỊ VIÊN) — Layout 'admin'
    // =========================================================
    { path: '/admin', redirect: '/admin/thong-ke' },
    { path: '/dashboard', redirect: '/admin/thong-ke' },

    // Nhóm 1: TỔNG QUAN
    {
        path: '/admin/thong-ke',
        component: () => import('../components/Admin/ThongKe/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },

    // Nhóm 2: TÀI KHOẢN & PHÂN QUYỀN
    {
        path: '/admin/ho-so-ca-nhan',
        component: () => import('../components/Admin/HoSoCaNhan/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/tai-khoan-admin',
        component: () => import('../components/Admin/TaiKhoanAdmin/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/chuc-vu',
        component: () => import('../components/Admin/ChucVu/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/phan-quyen',
        component: () => import('../components/Admin/PhanQuyen/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/chuc-nang',
        component: () => import('../components/Admin/ChucNang/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/nguoi-dung',
        component: () => import('../components/Admin/NguoiDung/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },

    // Nhóm 3: ĐỐI TÁC & KIỂM DUYỆT
    {
        path: '/admin/doi-tac',
        component: () => import('../components/Admin/DoiTac/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/tour',
        component: () => import('../components/Admin/Tour/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/de-xuat-dia-diem',
        component: () => import('../components/Admin/DeXuatDiaDiem/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/danh-gia',
        component: () => import('../components/Admin/DanhGia/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/bao-cao-vi-pham',
        component: () => import('../components/Admin/BaoCaoViPham/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },

    // Nhóm 4: KHO DỮ LIỆU ĐÀ NẴNG
    {
        path: '/admin/kho-dia-diem',
        component: () => import('../components/Admin/KhoDiaDiem/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/danh-muc-dia-diem',
        component: () => import('../components/Admin/DanhMucDiaDiem/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/tag',
        component: () => import('../components/Admin/Tag/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },
    {
        path: '/admin/voucher',
        component: () => import('../components/Admin/Voucher/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },

    // Nhóm 5: CẤU HÌNH & HỆ THỐNG
    {
        path: '/admin/thuat-toan-ai',
        component: () => import('../components/Admin/ThuatToanAi/index.vue'),
        meta: { layout: 'admin' },
        beforeEnter: checkLoginAdmin
    },

    // Fallback Catch-all: Điều hướng các URL không tồn tại về trang chủ
    {
        path: '/:pathMatch(.*)*',
        redirect: '/'
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes: routes
});

// =========================================================
// NAVIGATION GUARD — BẢO VỆ TUYẾN ĐƯỜNG & PHÂN QUYỀN TRUY CẬP (VUE ROUTER 4)
// =========================================================
router.beforeEach(async (to, from) => {
    const isDoiTacRoute = to.path.startsWith('/doitac');
    const isAdminRoute = to.path.startsWith('/admin');
    const protectedClientRoutes = [
        '/client/ho-so-so-thich',
        '/client/bao-mat-tai-khoan',
        '/client/don-dat-thanh-toan',
        '/client/giao-dich-thanh-toan',
        '/client/quan-ly-don-dat-tour',
        '/client/diem-den-yeu-thich',
        '/client/lich-su-ke-hoach',
        '/client/bao-cao-su-co',
    ];
    const isProtectedClientRoute = protectedClientRoutes.some(p => to.path.startsWith(p));

    if (isDoiTacRoute) {
        return await checkLoginDoiTac(to, from);
    }

    if (isAdminRoute) {
        return await checkLoginAdmin(to, from);
    }

    if (isProtectedClientRoute) {
        return await checkLogin(to, from);
    }

    return true;
});

export default router;
