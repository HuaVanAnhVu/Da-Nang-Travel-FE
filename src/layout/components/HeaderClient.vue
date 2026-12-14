<template>
    <header class="client-header">
        <div class="header-inner">
            <!-- Left: Toggle & Breadcrumb -->
            <div class="header-left">
                <button class="mobile-menu-toggle d-lg-none" type="button" @click="$emit('toggle-sidebar')" aria-label="Mở Menu">
                    <i class="bx bx-menu"></i>
                </button>
                <router-link to="/client/home" class="mobile-brand-logo d-none d-sm-inline-flex d-lg-none" title="Da Nang SmartTrip">
                    <span class="mobile-brand-circle">
                        <svg viewBox="0 0 32 32" fill="none" class="mobile-brand-svg">
                            <path d="M8 22L14 10" stroke="#17BEBB" stroke-width="3" stroke-linecap="round" />
                            <path d="M15 22L21 10" stroke="#F5FAFC" stroke-width="3" stroke-linecap="round" />
                            <circle cx="23" cy="8" r="2.8" fill="#FFB454" />
                        </svg>
                    </span>
                </router-link>
                <nav class="header-breadcrumb d-none d-md-flex align-items-center" aria-label="breadcrumb">
                    <router-link to="/client/ai-travel-planner" class="breadcrumb-link">Kênh Khách Hàng</router-link>
                    <i class="bx bx-chevron-right breadcrumb-separator"></i>
                    
                    <router-link :to="tuyenDuongCha.duongDan" class="breadcrumb-link">{{ tuyenDuongCha.ten }}</router-link>
                    <i class="bx bx-chevron-right breadcrumb-separator"></i>

                    <span class="breadcrumb-current">{{ tenTrangHienTai }}</span>
                </nav>
            </div>

            <!-- Center: Omnibar Search Box -->
            <div class="header-center">
                <div class="omnibar-search">
                    <i class="bx bx-search search-icon"></i>
                    <input 
                        type="text" 
                        class="search-input" 
                        placeholder="Tìm địa điểm, ẩm thực, lịch trình..." 
                        v-model="tuKhoaTimKiem"
                        @keyup.enter="xuLyTimKiem"
                    />
                    <span class="search-kbd-badge d-none d-md-inline-flex">⌘K</span>
                </div>
            </div>

            <!-- Right: Notifications & User Info -->
            <div class="header-right">
                <!-- Notifications with dot badge / real DB (Chỉ hiện khi đã đăng nhập) -->
                <div class="dropdown" v-if="daDangNhap">
                    <button class="icon-notif-btn position-relative" type="button" data-bs-toggle="dropdown" aria-expanded="false" title="Thông báo" @click="taiThongBao">
                        <i class="bx bx-bell"></i>
                        <span v-if="soChuaDoc > 0" class="notif-badge-count-client">{{ soChuaDoc > 9 ? '9+' : soChuaDoc }}</span>
                    </button>
                    <div class="dropdown-menu dropdown-menu-end notif-dropdown shadow-lg border-0">
                        <div class="notif-header d-flex align-items-center justify-content-between p-3 border-bottom">
                            <div class="d-flex align-items-center gap-2">
                                <h6 class="mb-0 fw-bold text-pure-black">Thông Báo Của Bạn</h6>
                                <span class="badge bg-coastal-primary text-white font-11">{{ soChuaDoc }} mới</span>
                            </div>
                            <button 
                                v-if="soChuaDoc > 0" 
                                class="btn btn-link p-0 text-decoration-none font-11 text-muted" 
                                @click.stop="danhDauTatCaDaDoc"
                                title="Đánh dấu tất cả đã đọc"
                            >
                                <i class="bx bx-check-double me-1"></i>Đọc tất cả
                            </button>
                        </div>
                        <div class="notif-body">
                            <div v-if="dangTaiThongBao" class="text-center py-3 text-muted small">
                                <div class="spinner-border spinner-border-sm text-secondary mb-1"></div>
                                <div>Đang tải thông báo...</div>
                            </div>
                            <div v-else-if="danhSachThongBao.length === 0" class="text-center py-4 text-muted small">
                                <i class="bx bx-bell-off font-24 mb-1 d-block text-secondary"></i>
                                Bạn chưa có thông báo nào
                            </div>
                            <div 
                                v-else
                                v-for="muc in danhSachThongBao" 
                                :key="muc.id || muc.ma_thong_bao"
                                class="dropdown-item p-3 border-bottom d-flex gap-2 align-items-start cursor-pointer"
                                :class="{ 'bg-coastal-unread': muc.trang_thai === 0 }"
                                @click="chonThongBao(muc)"
                            >
                                <div class="notif-icon" :class="muc.icon_bg || 'bg-coastal-soft text-coastal-primary'">
                                    <i :class="muc.icon || 'bx bx-bot'"></i>
                                </div>
                                <div class="flex-grow-1 min-w-0 notif-item-content">
                                    <div class="d-flex justify-content-between align-items-start gap-2">
                                        <div class="fw-bold text-dark small notif-title-text">{{ muc.tieu_de }}</div>
                                        <span v-if="muc.trang_thai === 0" class="badge-dot-client-unread mt-1"></span>
                                    </div>
                                    <div class="text-muted smaller mt-1 notif-desc-text">{{ muc.noi_dung }}</div>
                                    <div class="text-muted smaller mt-1 d-flex align-items-center gap-1">
                                        <i class="bx bx-time-five font-11"></i> {{ muc.thoi_gian || muc.ngay_tao }}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="p-2 text-center bg-light border-top d-flex justify-content-between align-items-center px-3">
                            <button type="button" class="btn btn-sm btn-link text-decoration-none font-11 p-0 text-muted" @click="taiThongBao">
                                <i class="bx bx-refresh me-1"></i>Làm mới
                            </button>
                            <button type="button" class="btn btn-sm btn-link text-decoration-none p-0 small text-coastal-primary fw-bold" @click="moModalTatCaThongBao">
                                Xem tất cả thông báo &rarr;
                            </button>
                        </div>
                    </div>
                </div>

                <!-- User Profile Pill: Coastal Theme (Logined User) -->
                <div class="dropdown" v-if="daDangNhap">
                    <button class="user-header-pill" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <img 
                            v-if="nguoiDungHienTai.anh_dai_dien" 
                            :src="nguoiDungHienTai.anh_dai_dien" 
                            :alt="tenHienThi" 
                            class="user-avatar-round" 
                        />
                        <div v-else class="user-header-avatar">
                            <i class="bx bx-user"></i>
                        </div>
                        <div class="user-header-text d-none d-lg-flex flex-column text-start">
                            <span class="user-name">{{ tenHienThi }}</span>
                            <span class="user-role">{{ hangThanhVienHienThi }}</span>
                        </div>
                        <i class="bx bx-chevron-down ms-1 text-muted d-none d-lg-inline"></i>
                    </button>

                    <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0 user-dropdown-menu">
                        <li class="px-3 py-2 border-bottom">
                            <div class="fw-bold text-pure-black">{{ tenHienThi }}</div>
                            <small class="text-muted">{{ emailHienThi }}</small>
                            <div class="mt-1"><span class="badge badge-vip-gold font-10">{{ hangThanhVienHienThi }}</span></div>
                        </li>
                        <li>
                            <router-link class="dropdown-item py-2" to="/client/ho-so-so-thich">
                                <i class="bx bx-user-pin me-2 text-secondary"></i>Hồ Sơ &amp; Sở Thích
                            </router-link>
                        </li>
                        <li>
                            <router-link class="dropdown-item py-2" to="/client/don-dat-thanh-toan">
                                <i class="bx bx-credit-card me-2 text-secondary"></i>Đơn Đặt &amp; Thanh Toán
                            </router-link>
                        </li>
                        <li>
                            <router-link class="dropdown-item py-2" to="/client/diem-den-yeu-thich">
                                <i class="bx bx-heart me-2 text-secondary"></i>Điểm Đến Yêu Thích
                            </router-link>
                        </li>
                        <li>
                            <router-link class="dropdown-item py-2" to="/client/bao-mat-tai-khoan">
                                <i class="bx bx-shield-quarter me-2 text-secondary"></i>Bảo Mật Tài Khoản
                            </router-link>
                        </li>
                        <li>
                            <router-link class="dropdown-item py-2" to="/client/bao-cao-su-co">
                                <i class="bx bx-error-alt me-2 text-secondary"></i>Báo Cáo Sự Cố
                            </router-link>
                        </li>
                        <li><hr class="dropdown-divider my-1"></li>
                        <li>
                            <a class="dropdown-item py-2 text-danger" href="javascript:;" @click="moModalDangXuat">
                                <i class="bx bx-log-out me-2"></i>Đăng xuất
                            </a>
                        </li>
                    </ul>
                </div>

                <!-- Chưa đăng nhập -> Nút Đăng Nhập & Đăng Ký -->
                <div v-else class="d-flex align-items-center gap-2">
                    <router-link to="/dang-nhap" class="btn btn-sm btn-outline-primary px-3 rounded-pill fw-bold">
                        Đăng Nhập
                    </router-link>
                    <router-link to="/dang-ky" class="btn btn-sm btn-primary px-3 rounded-pill fw-bold d-none d-sm-inline-flex align-items-center">
                        Đăng Ký
                    </router-link>
                </div>
            </div>
        </div>
    </header>

    <!-- Modal Xác Nhận Đăng Xuất Khách Hàng -->
    <div class="modal fade" id="modalXacNhanDangXuatClient" tabindex="-1" aria-labelledby="modalXacNhanDangXuatClientLabel" aria-hidden="true" style="z-index: 1060;">
        <div class="modal-dialog modal-dialog-centered" style="max-width: 410px;">
            <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                <div class="p-4 text-center pb-2 position-relative bg-white">
                    <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="modal" aria-label="Close"></button>
                    
                    <div class="logout-modal-icon-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                        <i class="bx bx-log-out font-28 text-danger"></i>
                    </div>
                    
                    <h5 class="modal-title fw-bold text-coastal-navy mb-1" id="modalXacNhanDangXuatClientLabel">
                        Xác Nhận Đăng Xuất
                    </h5>
                    <p class="text-muted font-13 mb-0">
                        Bạn có chắc chắn muốn đăng xuất khỏi tài khoản <strong>SmartTrip Đà Nẵng</strong>?
                    </p>
                </div>

                <div class="px-4 py-2" v-if="tenHienThi || nguoiDungHienTai.email">
                    <div class="d-flex align-items-center gap-2 p-2 rounded-3 border" style="background-color: #F8FAFC; border-color: #E2E8F0 !important;">
                        <div class="avatar-sm rounded-circle d-flex align-items-center justify-content-center text-white fw-bold font-12 flex-shrink-0" 
                            style="background-color: #126782; width: 38px; height: 38px;">
                            <i class="bx bx-user font-18"></i>
                        </div>
                        <div class="text-truncate text-start">
                            <strong class="d-block font-13 text-dark text-truncate">{{ tenHienThi || 'Khách Hàng' }}</strong>
                            <span class="d-block font-11 text-muted text-truncate">{{ nguoiDungHienTai.email || '' }}</span>
                        </div>
                    </div>
                </div>

                <div class="p-4 pt-3 d-flex gap-2">
                    <button type="button" class="btn btn-light border rounded-pill flex-fill py-2 fw-semibold font-13 text-secondary" data-bs-dismiss="modal">
                        Hủy Bỏ
                    </button>
                    <button type="button" class="btn btn-danger rounded-pill flex-fill py-2 fw-bold font-13 shadow-sm d-flex align-items-center justify-content-center gap-1" @click="thucHienDangXuat">
                        <i class="bx bx-log-out font-16"></i>
                        <span>Đăng Xuất</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Tất Cả Thông Báo Khách Hàng -->
    <div v-if="hienModalTatCaThongBao" class="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3" style="background: rgba(16, 42, 67, 0.55); z-index: 1065;" @click.self="hienModalTatCaThongBao = false">
        <div class="bg-white rounded-4 shadow-lg overflow-hidden d-flex flex-column" style="width: 100%; max-width: 640px; max-height: 85vh;">
            <div class="px-4 py-3 border-bottom d-flex justify-content-between align-items-center bg-light">
                <div class="d-flex align-items-center gap-2">
                    <i class="bx bx-bell fs-4 text-coastal-primary"></i>
                    <h5 class="fw-bold mb-0 text-dark">Tất Cả Thông Báo ({{ danhSachThongBao.length }})</h5>
                </div>
                <button type="button" class="btn-close" @click="hienModalTatCaThongBao = false"></button>
            </div>
            <div class="px-4 py-2 border-bottom d-flex justify-content-between align-items-center flex-wrap gap-2">
                <div class="d-flex gap-2">
                    <button type="button" class="btn btn-sm rounded-pill px-3" :class="locTrangThaiThongBao === 'tat_ca' ? 'btn-primary' : 'btn-light border'" @click="locTrangThaiThongBao = 'tat_ca'">
                        Tất cả
                    </button>
                    <button type="button" class="btn btn-sm rounded-pill px-3" :class="locTrangThaiThongBao === 'chua_doc' ? 'btn-primary' : 'btn-light border'" @click="locTrangThaiThongBao = 'chua_doc'">
                        Chưa đọc ({{ soChuaDoc }})
                    </button>
                </div>
                <button type="button" class="btn btn-sm btn-link text-decoration-none fw-semibold p-0" @click="danhDauTatCaDaDoc">
                    <i class="bx bx-check-double me-1"></i>Đánh dấu tất cả đã đọc
                </button>
            </div>
            <div class="overflow-auto flex-grow-1 p-3 d-flex flex-column gap-2">
                <div v-if="danhSachThongBaoLoc.length === 0" class="text-center py-5 text-muted small">
                    <i class="bx bx-bell-off fs-1 d-block mb-2 opacity-50"></i>
                    Không có thông báo nào phù hợp.
                </div>
                <div
                    v-for="muc in danhSachThongBaoLoc"
                    :key="'all-' + (muc.id || muc.ma_thong_bao)"
                    class="p-3 rounded-3 border d-flex gap-3 align-items-start cursor-pointer"
                    :class="muc.trang_thai === 0 ? 'bg-coastal-unread border-info-subtle' : 'bg-white'"
                    @click="chonThongBao(muc)"
                >
                    <div class="notif-icon flex-shrink-0" :class="muc.icon_bg || 'bg-coastal-soft text-coastal-primary'">
                        <i :class="muc.icon || 'bx bx-bell'"></i>
                    </div>
                    <div class="flex-grow-1 min-w-0">
                        <div class="d-flex justify-content-between align-items-center gap-2">
                            <div class="fw-bold text-dark small text-truncate">{{ muc.tieu_de }}</div>
                            <span class="badge bg-light text-secondary border rounded-pill" style="font-size: 0.65rem;">{{ muc.loai_nhan || 'Thông báo' }}</span>
                        </div>
                        <div class="text-muted small mt-1 text-break">{{ muc.noi_dung }}</div>
                        <div class="text-muted smaller mt-1 d-flex justify-content-between align-items-center">
                            <span><i class="bx bx-time-five me-1"></i>{{ muc.ngay_tao || muc.thoi_gian }}</span>
                            <button type="button" class="btn btn-sm btn-link text-danger p-0 text-decoration-none font-11" @click.stop="xoaThongBao(muc)">Xóa</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Chi Tiết Thông Báo Khách Hàng -->
    <div v-if="hienModalChiTietThongBao && thongBaoDangXem" class="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3" style="background: rgba(16, 42, 67, 0.6); z-index: 1075;" @click.self="hienModalChiTietThongBao = false">
        <div class="bg-white rounded-4 shadow-lg overflow-hidden" style="width: 100%; max-width: 500px;">
            <div class="px-4 py-3 border-bottom d-flex justify-content-between align-items-center bg-light">
                <div class="d-flex align-items-center gap-2">
                    <span class="badge bg-primary-subtle text-primary rounded-pill px-2 py-1">{{ thongBaoDangXem.loai_nhan || 'Thông báo' }}</span>
                    <small class="text-muted">{{ thongBaoDangXem.ngay_tao || thongBaoDangXem.thoi_gian }}</small>
                </div>
                <button type="button" class="btn-close" @click="hienModalChiTietThongBao = false"></button>
            </div>
            <div class="p-4">
                <h5 class="fw-bold text-dark mb-2">{{ thongBaoDangXem.tieu_de }}</h5>
                <p class="text-secondary small mb-0" style="line-height: 1.65; white-space: pre-line;">{{ thongBaoDangXem.noi_dung }}</p>
            </div>
            <div class="px-4 py-3 border-top bg-light d-flex justify-content-end gap-2">
                <button type="button" class="btn btn-light border rounded-pill px-3 small fw-semibold" @click="hienModalChiTietThongBao = false">Đóng</button>
                <button v-if="thongBaoDangXem.link && thongBaoDangXem.link !== '/'" type="button" class="btn btn-primary rounded-pill px-4 small fw-bold" @click="diToiLienKetThongBao(thongBaoDangXem)">
                    {{ thongBaoDangXem.link_label || 'Xem chi tiết' }} &rarr;
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import api from '../../axios';

export default {
    name: 'HeaderClient',
    data() {
        let nguoiDung = null;
        try {
            nguoiDung = JSON.parse(localStorage.getItem('nguoi_dung') || 'null');
        } catch (e) {}

        const maToken = localStorage.getItem('xs');
        const laKhachHangHopLe = Boolean(
            maToken &&
            nguoiDung &&
            nguoiDung.vai_tro !== 'doitac' &&
            nguoiDung.vai_tro !== 'admin' &&
            (nguoiDung.ho_va_ten || nguoiDung.email)
        );

        return {
            tuKhoaTimKiem: '',
            ngonNguHienTai: 'VN',
            nguoiDungHienTai: laKhachHangHopLe ? nguoiDung : {},
            daDangNhap: laKhachHangHopLe,
            danhSachThongBao: [],
            soChuaDoc: 0,
            dangTaiThongBao: false,
            boDemThongBao: null,
            hienModalTatCaThongBao: false,
            hienModalChiTietThongBao: false,
            thongBaoDangXem: null,
            locTrangThaiThongBao: 'tat_ca',
        };
    },
    computed: {
        danhSachThongBaoLoc() {
            if (this.locTrangThaiThongBao === 'chua_doc') {
                return this.danhSachThongBao.filter(m => m.trang_thai === 0);
            }
            return this.danhSachThongBao;
        },
        tenHienThi() {
            return (this.nguoiDungHienTai && (this.nguoiDungHienTai.ho_va_ten || this.nguoiDungHienTai.ho_ten)) || '';
        },
        emailHienThi() {
            return (this.nguoiDungHienTai && this.nguoiDungHienTai.email) || '';
        },
        hangThanhVienHienThi() {
            if (this.nguoiDungHienTai && this.nguoiDungHienTai.hang_thanh_vien) {
                return `Hạng ${this.nguoiDungHienTai.ten_hang || this.nguoiDungHienTai.hang_thanh_vien}`;
            }
            return 'Thành viên';
        },
        tuyenDuongCha() {
            const duongDan = this.$route.path;
            if (duongDan.includes('kham-pha') || duongDan.includes('ban-do') || duongDan.includes('chi-tiet') || duongDan.includes('danh-muc-tour')) {
                return { ten: 'Khám Phá & Bản Đồ', duongDan: '/client/kham-pha-dia-diem' };
            }
            if (duongDan.includes('ai-travel-planner') || duongDan.includes('lich-trinh') || duongDan.includes('ke-hoach')) {
                return { ten: 'Lập Kế Hoạch AI', duongDan: '/client/ai-travel-planner' };
            }
            if (duongDan.includes('don-dat') || duongDan.includes('yeu-thich') || duongDan.includes('danh-gia') || duongDan.includes('su-co')) {
                return { ten: 'Trải Nghiệm & Giao Dịch', duongDan: '/client/don-dat-thanh-toan' };
            }
            return { ten: 'Cá Nhân', duongDan: '/client/ho-so-so-thich' };
        },
        tenTrangHienTai() {
            const duongDan = this.$route.path;
            if (duongDan.includes('kham-pha-dia-diem')) return 'Khám Phá Địa Điểm OpenFreeMap';
            if (duongDan.includes('chi-tiet') || duongDan.includes('ban-do-tuong-tac')) return 'Chi Tiết & Đánh Giá';
            if (duongDan.includes('danh-muc-tour')) return 'Danh Mục Tour & So Sánh';
            if (duongDan.includes('ai-travel-planner')) return 'AI Travel Planner';
            if (duongDan.includes('lich-trinh-toi-uu')) return 'Lịch Trình Tối Ưu';
            if (duongDan.includes('lich-su-ke-hoach')) return 'Lịch Sử Kế Hoạch';
            if (duongDan.includes('don-dat-thanh-toan')) return 'Đơn Đặt & Thanh Toán';
            if (duongDan.includes('diem-den-yeu-thich')) return 'Điểm Đến Yêu Thích';
            if (duongDan.includes('quan-ly-don') || duongDan.includes('danh-gia-gop-y')) return 'Quản Lý Đơn Đặt Tour';
            if (duongDan.includes('bao-cao-su-co')) return 'Báo Cáo Sự Cố';
            if (duongDan.includes('ho-so-so-thich')) return 'Hồ Sơ & Sở Thích';
            if (duongDan.includes('bao-mat-tai-khoan')) return 'Bảo Mật Tài Khoản';
            return 'Khởi Tạo Lịch Trình';
        }
    },
    mounted() {
        this.dongBoThongTinTaiKhoan();
        this.taiThongBao();
        window.addEventListener('smarttrip-profile-updated', this.xuLyCapNhatHoSoHeader);
        this.boDemThongBao = setInterval(() => {
            this.taiThongBao(true);
        }, 15000);
    },
    beforeUnmount() {
        window.removeEventListener('smarttrip-profile-updated', this.xuLyCapNhatHoSoHeader);
        if (this.boDemThongBao) {
            clearInterval(this.boDemThongBao);
        }
    },
    methods: {
        xuLyCapNhatHoSoHeader(event) {
            if (event && event.detail) {
                this.nguoiDungHienTai = { ...this.nguoiDungHienTai, ...event.detail };
            }
        },
        dongBoThongTinTaiKhoan() {
            const maToken = localStorage.getItem('xs');
            if (!maToken) {
                this.daDangNhap = false;
                this.nguoiDungHienTai = {};
                return;
            }
            api.get('/api/kiem-tra-dang-nhap')
                .then(phanHoi => {
                    if (phanHoi.data && phanHoi.data.status == 1 && !phanHoi.data.is_doi_tac && !phanHoi.data.is_admin) {
                        this.daDangNhap = true;
                        if (phanHoi.data.nguoi_dung) {
                            this.nguoiDungHienTai = phanHoi.data.nguoi_dung;
                            localStorage.setItem('nguoi_dung', JSON.stringify(this.nguoiDungHienTai));
                        }
                    } else {
                        this.daDangNhap = false;
                        this.nguoiDungHienTai = {};
                    }
                })
                .catch(() => {
                    this.daDangNhap = false;
                    this.nguoiDungHienTai = {};
                });
        },
        taiThongBao(laImLang = false) {
            const maToken = localStorage.getItem('xs');
            if (!maToken || !this.daDangNhap) {
                this.danhSachThongBao = [];
                this.soChuaDoc = 0;
                return;
            }
            if (!laImLang) {
                this.dangTaiThongBao = true;
            }
            api.get('/api/thong-bao/get-data')
                .then(phanHoi => {
                    if (phanHoi.data && phanHoi.data.status == 1) {
                        const soCu = this.soChuaDoc;
                        this.danhSachThongBao = phanHoi.data.data || [];
                        this.soChuaDoc = phanHoi.data.so_chua_doc || 0;
                        if (laImLang && this.soChuaDoc > soCu && this.$toast) {
                            this.$toast.info(`Bạn có ${this.soChuaDoc - soCu} thông báo mới!`);
                        }
                    }
                })
                .catch(() => {})
                .finally(() => {
                    this.dangTaiThongBao = false;
                });
        },
        moModalTatCaThongBao() {
            this.hienModalTatCaThongBao = true;
            this.taiThongBao(true);
        },
        chonThongBao(muc) {
            if (muc.trang_thai === 0) {
                api.post('/api/thong-bao/danh-dau-da-doc', {
                    ma_thong_bao: muc.ma_thong_bao || muc.id
                }).then(() => {
                    muc.trang_thai = 1;
                    if (this.soChuaDoc > 0) this.soChuaDoc--;
                }).catch(() => {});
            }
            this.thongBaoDangXem = muc;
            this.hienModalChiTietThongBao = true;
        },
        diToiLienKetThongBao(muc) {
            this.hienModalChiTietThongBao = false;
            this.hienModalTatCaThongBao = false;
            if (muc && muc.link && muc.link !== '/') {
                this.$router.push(muc.link);
            }
        },
        xoaThongBao(muc) {
            const id = muc.ma_thong_bao || muc.id;
            api.post('/api/thong-bao/delete', { ma_thong_bao: id })
                .then(() => {
                    if (muc.trang_thai === 0 && this.soChuaDoc > 0) this.soChuaDoc--;
                    this.danhSachThongBao = this.danhSachThongBao.filter(x => (x.ma_thong_bao || x.id) !== id);
                })
                .catch(() => {});
        },
        danhDauTatCaDaDoc() {
            api.post('/api/thong-bao/danh-dau-tat-ca-da-doc')
                .then(() => {
                    this.danhSachThongBao.forEach(thongBao => thongBao.trang_thai = 1);
                    this.soChuaDoc = 0;
                    if (this.$toast) {
                        this.$toast.success('Đã đánh dấu tất cả thông báo là đã đọc.');
                    }
                })
                .catch(() => {});
        },
        xuLyTimKiem() {
            if (this.tuKhoaTimKiem.trim()) {
                this.$router.push({ path: '/client/kham-pha-dia-diem', query: { q: this.tuKhoaTimKiem } });
            }
        },
        moModalDangXuat() {
            const phanTuModal = document.getElementById('modalXacNhanDangXuatClient');
            if (phanTuModal && window.bootstrap) {
                const hopThoai = window.bootstrap.Modal.getOrCreateInstance(phanTuModal);
                hopThoai.show();
            } else {
                this.thucHienDangXuat();
            }
        },
        thucHienDangXuat() {
            const phanTuModal = document.getElementById('modalXacNhanDangXuatClient');
            if (phanTuModal && window.bootstrap) {
                const hopThoai = window.bootstrap.Modal.getInstance(phanTuModal);
                if (hopThoai) hopThoai.hide();
            }
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
            document.body.classList.remove('modal-open');
            document.body.style.removeProperty('padding-right');
            document.body.style.removeProperty('overflow');

            api.post('/api/dang-xuat').catch(() => {});
            localStorage.removeItem('xs');
            localStorage.removeItem('token_client');
            localStorage.removeItem('nguoi_dung_token');
            localStorage.removeItem('token');
            localStorage.removeItem('nguoi_dung');
            this.daDangNhap = false;
            if (this.$toast) {
                this.$toast.success('Đã đăng xuất tài khoản an toàn.');
            }
            this.$router.push('/dang-nhap');
        }
    }
};
</script>

<style scoped>
.client-header {
    background-color: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #D2E5EE;
    position: sticky;
    top: 0;
    z-index: 1030;
    height: 60px;
    box-shadow: 0 2px 10px rgba(23, 50, 77, 0.04);
}

.header-inner {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    gap: 16px;
}

/* Left Breadcrumb */
.header-left {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
}

.mobile-menu-toggle {
    background: none;
    border: none;
    font-size: 24px;
    color: #17324D;
    cursor: pointer;
    padding: 4px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.mobile-menu-toggle:hover {
    background-color: #E7F5F9;
    color: #126782;
}

.header-breadcrumb {
    font-size: 0.8rem;
    white-space: nowrap;
    gap: 6px;
}

.breadcrumb-link {
    color: #5F7A91;
    text-decoration: none;
    font-weight: 500;
}

.breadcrumb-link:hover {
    color: #126782;
    text-decoration: underline;
}

.breadcrumb-separator {
    color: #9BB8C7;
    font-size: 13px;
}

.breadcrumb-current {
    color: #17324D;
    font-weight: 700;
}

/* Center Omnibar Search */
.header-center {
    flex: 1 1 auto;
    max-width: 440px;
}

.omnibar-search {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
}

.search-icon {
    position: absolute;
    left: 12px;
    color: #5F7A91;
    font-size: 16px;
}

.search-input {
    width: 100%;
    height: 36px;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    border-radius: 999px;
    padding: 0 45px 0 34px;
    font-size: 0.82rem;
    color: #17324D;
    transition: all 0.2s;
}

.search-input:focus {
    background-color: #FFFFFF;
    border-color: #126782;
    outline: none;
    box-shadow: 0 0 0 3px rgba(18, 103, 130, 0.15);
}

.search-kbd-badge {
    position: absolute;
    right: 12px;
    font-size: 10px;
    color: #9BB8C7;
    background: #E7F5F9;
    padding: 2px 5px;
    border-radius: 4px;
    font-weight: 700;
}

/* Right Area */
.header-right {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
}

/* Notification Bell */
.icon-notif-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid #D2E5EE;
    background: #F5FAFC;
    color: #17324D;
    font-size: 1.15rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
}

.icon-notif-btn:hover {
    background-color: #E7F5F9;
    border-color: #17BEBB;
    color: #126782;
}

.badge-dot-black {
    position: absolute;
    top: 5px;
    right: 5px;
    background: #FFB454;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    border: 2px solid #FFFFFF;
    box-shadow: 0 0 0 1px rgba(23, 50, 77, 0.15);
}

.notif-badge-count-client {
    position: absolute;
    top: -3px;
    right: -3px;
    background: #DC2626;
    color: #FFFFFF;
    font-size: 0.65rem;
    font-weight: 700;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    border-radius: 999px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #FFFFFF;
    line-height: 1;
}

.notif-dropdown {
    width: 340px;
    max-width: 90vw;
    margin-top: 8px !important;
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid #D2E5EE !important;
}

.notif-body {
    max-height: 320px;
    overflow-y: auto;
    overflow-x: hidden;
}

.notif-dropdown .dropdown-item {
    white-space: normal;
    word-break: break-word;
    overflow-wrap: anywhere;
}

.notif-item-content {
    min-width: 0;
    overflow: hidden;
}

.notif-title-text {
    white-space: normal;
    word-break: break-word;
    overflow-wrap: anywhere;
    line-height: 1.35;
}

.notif-desc-text {
    white-space: normal;
    word-break: break-word;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.notif-header {
    background-color: #F8FAFC;
}

.bg-coastal-unread {
    background-color: #F0FDF4 !important;
}

.badge-dot-client-unread {
    width: 7px;
    height: 7px;
    background-color: #16A34A;
    border-radius: 50%;
    display: inline-block;
    flex-shrink: 0;
}

.notif-icon {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 1.1rem;
}

.bg-coastal-primary {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%) !important;
}

.bg-coastal-soft {
    background-color: #E7F5F9 !important;
}

.text-coastal-primary {
    color: #126782 !important;
}

.badge-vip-gold {
    background-color: #FFB454;
    color: #17324D;
    font-weight: 700;
}

.text-pure-black {
    color: #17324D !important;
}

.bg-pure-black {
    background-color: #17324D !important;
}

.text-pure-white {
    color: #F5FAFC !important;
}

/* User Pill */
.user-header-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 10px 4px 4px;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    border-radius: 999px;
    cursor: pointer;
    transition: all 0.2s;
}

.user-header-pill:hover {
    background: #FFFFFF;
    border-color: #17BEBB;
    box-shadow: 0 3px 10px rgba(18, 103, 130, 0.1);
}

.user-header-avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    flex-shrink: 0;
}

.user-avatar-round {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    object-fit: cover;
    border: 1.5px solid #126782;
}

.user-name {
    font-size: 0.78rem;
    font-weight: 700;
    color: #17324D;
    line-height: 1.15;
    white-space: nowrap;
}

.user-role {
    font-size: 0.65rem;
    color: #126782;
    font-weight: 600;
    line-height: 1;
}

.user-dropdown-menu {
    border-radius: 12px;
    margin-top: 8px !important;
    min-width: 220px;
    border: 1px solid #D2E5EE !important;
}

.cursor-pointer {
    cursor: pointer;
}

.font-10 {
    font-size: 0.62rem;
}

.font-11 {
    font-size: 0.68rem;
}

.smaller {
    font-size: 0.74rem;
    line-height: 1.35;
}

.logout-modal-icon-circle {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background-color: #FEE2E2;
    border: 5px solid #FEF2F2;
}

@media (max-width: 991.98px) {
    .header-inner {
        padding: 0 12px;
        gap: 10px;
    }

    .header-left {
        gap: 8px;
        flex-shrink: 0;
    }

    .mobile-menu-toggle {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background: #F5FAFC;
        border: 1px solid #D2E5EE;
        font-size: 20px;
        padding: 0;
        flex-shrink: 0;
    }

    .header-center {
        min-width: 0;
    }

    .search-input {
        padding: 0 12px 0 32px;
        font-size: 0.8rem;
    }

    .search-icon {
        left: 11px;
        font-size: 15px;
    }

    .header-right {
        gap: 8px;
    }
}
</style>
