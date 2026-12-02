<template>
    <header class="admin-header">
        <div class="header-inner">
            <!-- Left: Toggle & Omnibar Search -->
            <div class="header-left">
                <!-- Mobile Toggle Button -->
                <button class="mobile-menu-toggle d-lg-none" type="button" @click="$emit('toggle-sidebar')" aria-label="Mở Menu">
                    <i class="bx bx-menu"></i>
                </button>
                <router-link to="/admin/thong-ke" class="mobile-brand-logo d-none d-sm-inline-flex d-lg-none" title="Da Nang SmartTrip Admin">
                    <span class="mobile-brand-circle">
                        <svg viewBox="0 0 32 32" fill="none" class="mobile-brand-svg">
                            <path d="M8 22L14 10" stroke="#17BEBB" stroke-width="3" stroke-linecap="round" />
                            <path d="M15 22L21 10" stroke="#F5FAFC" stroke-width="3" stroke-linecap="round" />
                            <circle cx="23" cy="8" r="2.8" fill="#FFB454" />
                        </svg>
                    </span>
                </router-link>

                <!-- Omnibar Search in Coastal Slate -->
                <div class="omnibar-search">
                    <i class="bx bx-search search-icon"></i>
                    <input 
                        type="text" 
                        class="search-input" 
                        placeholder="Tìm kiếm điểm đến, đối tác, báo cáo... (Ctrl+K)" 
                        v-model="tuKhoaTimKiem"
                        @keyup.enter="xuLyTimKiem"
                    />
                </div>
            </div>

            <!-- Right: Help, Bell, Admin Profile -->
            <div class="header-right">
                <!-- Help icon (?) -->
                <button class="icon-action-btn" type="button" title="Trung tâm trợ giúp SLA & Quản trị" @click="moTroGiup">
                    <i class="bx bx-help-circle"></i>
                </button>

                <!-- Notifications Bell with Real DB data -->
                <div class="dropdown" v-if="tenHienThi">
                    <button class="icon-action-btn position-relative" type="button" data-bs-toggle="dropdown" aria-expanded="false" title="Thông báo hệ thống" @click="taiThongBao">
                        <i class="bx bx-bell"></i>
                        <span v-if="soChuaDoc > 0" class="notification-badge-count">{{ soChuaDoc > 9 ? '9+' : soChuaDoc }}</span>
                    </button>
                    <div class="dropdown-menu dropdown-menu-end notification-panel shadow-lg border-0">
                        <div class="panel-header d-flex align-items-center justify-content-between">
                            <div class="d-flex align-items-center gap-2">
                                <h6 class="mb-0 fw-bold font-13 text-dark">Thông Báo Ban Quản Trị</h6>
                                <span class="badge bg-pure-black text-white font-11">{{ soChuaDoc }} mới</span>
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
                        <div class="panel-body">
                            <div v-if="dangTaiThongBao" class="text-center py-4 text-muted small">
                                <div class="spinner-border spinner-border-sm text-secondary mb-2" role="status"></div>
                                <div>Đang đồng bộ thông báo CSDL...</div>
                            </div>
                            <div v-else-if="danhSachThongBao.length === 0" class="text-center py-4 text-muted small">
                                <i class="bx bx-bell-off font-24 mb-1 d-block text-secondary"></i>
                                Không có thông báo mới nào
                            </div>
                            <div 
                                v-else
                                v-for="muc in danhSachThongBao" 
                                :key="muc.id || muc.ma_thong_bao"
                                class="notif-item cursor-pointer"
                                :class="{ 'unread': muc.trang_thai === 0 }"
                                @click="chonThongBao(muc)"
                            >
                                <div class="notif-icon" :class="muc.icon_bg || 'bg-light text-dark'">
                                    <i :class="muc.icon || 'bx bx-bell'"></i>
                                </div>
                                <div class="notif-content flex-grow-1 min-w-0">
                                    <div class="d-flex justify-content-between align-items-start">
                                        <div class="notif-title">{{ muc.tieu_de }}</div>
                                        <span v-if="muc.trang_thai === 0" class="badge-dot-unread ms-1"></span>
                                    </div>
                                    <div class="notif-desc">{{ muc.noi_dung }}</div>
                                    <div class="notif-time d-flex align-items-center gap-1">
                                        <i class="bx bx-time-five font-11"></i> {{ muc.thoi_gian || muc.ngay_tao }}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="panel-footer d-flex justify-content-between align-items-center px-3 py-2 bg-light border-top">
                            <button type="button" class="btn btn-sm btn-link text-decoration-none font-11 p-0 text-muted" @click="taiThongBao">
                                <i class="bx bx-refresh me-1"></i>Làm mới
                            </button>
                            <button type="button" class="btn btn-sm btn-link text-decoration-none p-0 view-all-link font-11 fw-bold" @click="moModalTatCaThongBao">
                                Xem tất cả thông báo &rarr;
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Admin Profile Badge / Dropdown -->
                <div class="dropdown" v-if="tenHienThi">
                    <a class="admin-profile-trigger" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <img 
                            v-if="thongTinAdmin.anh_dai_dien"
                            :src="thongTinAdmin.anh_dai_dien" 
                            :alt="tenHienThi" 
                            class="admin-avatar-img rounded-circle"
                        />
                        <div 
                            v-else 
                            class="admin-avatar-fallback rounded-circle d-flex align-items-center justify-content-center fw-bold text-white font-12"
                            :style="{ backgroundColor: layMauAvatar(tenHienThi) }"
                        >
                            {{ layChuCaiDau(tenHienThi) }}
                        </div>
                        <div class="admin-info-box d-none d-sm-flex">
                            <span class="admin-user-name">{{ tenHienThi }}</span>
                        </div>
                        <i class="bx bx-chevron-down dropdown-arrow d-none d-sm-inline"></i>
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 py-2">
                        <li class="dropdown-header text-muted font-11 fw-bold text-uppercase">
                            {{ thongTinAdmin.email || '' }}
                        </li>
                        <li>
                            <router-link class="dropdown-item d-flex align-items-center gap-2 py-2" to="/admin/ho-so-ca-nhan">
                                <i class="bx bx-user-circle text-muted"></i> Hồ Sơ Cá Nhân
                            </router-link>
                        </li>
                        <li>
                            <router-link class="dropdown-item d-flex align-items-center gap-2 py-2" to="/admin/chuc-vu">
                                <i class="bx bx-id-card text-muted"></i> Quản Lý Chức Vụ
                            </router-link>
                        </li>
                        <li>
                            <router-link class="dropdown-item d-flex align-items-center gap-2 py-2" to="/admin/phan-quyen">
                                <i class="bx bx-shield-quarter text-muted"></i> Phân Quyền Hệ Thống
                            </router-link>
                        </li>
                        <li><hr class="dropdown-divider my-1"></li>
                        <li>
                            <a class="dropdown-item d-flex align-items-center gap-2 py-2 text-danger" href="javascript:;" @click="moModalDangXuat">
                                <i class="bx bx-log-out text-danger"></i> Đăng Xuất An Toàn
                            </a>
                        </li>
                    </ul>
                </div>

                <!-- Chưa đăng nhập -> Nút Đăng Nhập -->
                <router-link v-else to="/dang-nhap" class="btn btn-sm btn-outline-dark fw-bold px-3 py-1">
                    <i class="bx bx-log-in me-1"></i>Đăng nhập
                </router-link>
            </div>
        </div>
    </header>

    <!-- Modal Xác Nhận Đăng Xuất An Toàn Admin -->
    <div class="modal fade" id="modalXacNhanDangXuatAdmin" tabindex="-1" aria-labelledby="modalXacNhanDangXuatLabel" aria-hidden="true" style="z-index: 1060;">
        <div class="modal-dialog modal-dialog-centered" style="max-width: 410px;">
            <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                <div class="p-4 text-center pb-2 position-relative bg-white">
                    <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="modal" aria-label="Close"></button>
                    
                    <div class="logout-modal-icon-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                        <i class="bx bx-log-out font-28 text-danger"></i>
                    </div>
                    
                    <h5 class="modal-title fw-bold text-coastal-navy mb-1" id="modalXacNhanDangXuatLabel">
                        Xác Nhận Đăng Xuất
                    </h5>
                    <p class="text-muted font-13 mb-0">
                        Bạn có chắc chắn muốn đăng xuất khỏi phiên làm việc Quản trị viên <strong>SmartTrip AI</strong>?
                    </p>
                </div>

                <div class="px-4 py-2" v-if="thongTinAdmin && (thongTinAdmin.email || tenHienThi)">
                    <div class="d-flex align-items-center gap-2 p-2 rounded-3 border" style="background-color: #F8FAFC; border-color: #E2E8F0 !important;">
                        <div class="avatar-sm rounded-circle d-flex align-items-center justify-content-center text-white fw-bold font-12 flex-shrink-0" 
                            :style="{ backgroundColor: layMauAvatar(tenHienThi), width: '38px', height: '38px' }">
                            {{ layChuCaiDau(tenHienThi) }}
                        </div>
                        <div class="text-truncate text-start">
                            <strong class="d-block font-13 text-dark text-truncate">{{ tenHienThi || 'Quản Trị Viên' }}</strong>
                            <span class="d-block font-11 text-muted text-truncate">{{ thongTinAdmin.email || 'Admin Portal' }}</span>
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

    <!-- Modal Tất Cả Thông Báo Admin -->
    <div v-if="hienModalTatCaThongBao" class="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3" style="background: rgba(16, 42, 67, 0.55); z-index: 1065;" @click.self="hienModalTatCaThongBao = false">
        <div class="bg-white rounded-4 shadow-lg overflow-hidden d-flex flex-column" style="width: 100%; max-width: 640px; max-height: 85vh;">
            <div class="px-4 py-3 border-bottom d-flex justify-content-between align-items-center bg-light">
                <div class="d-flex align-items-center gap-2">
                    <i class="bx bx-bell fs-4 text-primary"></i>
                    <h5 class="fw-bold mb-0 text-dark">Tất Cả Thông Báo Quản Trị ({{ danhSachThongBao.length }})</h5>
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
                    :key="'adm-all-' + (muc.id || muc.ma_thong_bao)"
                    class="p-3 rounded-3 border d-flex gap-3 align-items-start cursor-pointer"
                    :class="muc.trang_thai === 0 ? 'bg-light border-primary-subtle' : 'bg-white'"
                    @click="chonThongBao(muc)"
                >
                    <div class="notif-icon flex-shrink-0" :class="muc.icon_bg || 'bg-light text-dark'">
                        <i :class="muc.icon || 'bx bx-bell'"></i>
                    </div>
                    <div class="flex-grow-1 min-w-0">
                        <div class="d-flex justify-content-between align-items-center gap-2">
                            <div class="fw-bold text-dark small text-truncate">{{ muc.tieu_de }}</div>
                            <span class="badge bg-light text-secondary border rounded-pill" style="font-size: 0.65rem;">{{ muc.loai_nhan || 'Hệ thống' }}</span>
                        </div>
                        <div class="text-muted small mt-1">{{ muc.noi_dung }}</div>
                        <div class="text-muted font-11 mt-1 d-flex justify-content-between align-items-center">
                            <span><i class="bx bx-time-five me-1"></i>{{ muc.ngay_tao || muc.thoi_gian }}</span>
                            <button type="button" class="btn btn-sm btn-link text-danger p-0 text-decoration-none font-11" @click.stop="xoaThongBao(muc)">Xóa</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Chi Tiết Thông Báo Admin -->
    <div v-if="hienModalChiTietThongBao && thongBaoDangXem" class="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3" style="background: rgba(16, 42, 67, 0.6); z-index: 1075;" @click.self="hienModalChiTietThongBao = false">
        <div class="bg-white rounded-4 shadow-lg overflow-hidden" style="width: 100%; max-width: 500px;">
            <div class="px-4 py-3 border-bottom d-flex justify-content-between align-items-center bg-light">
                <div class="d-flex align-items-center gap-2">
                    <span class="badge bg-primary-subtle text-primary rounded-pill px-2 py-1">{{ thongBaoDangXem.loai_nhan || 'Hệ thống' }}</span>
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
import { xoaToanBoToken } from '@/router/checkLogin';

export default {
    name: 'HeaderAdmin',
    data() {
        let nguoiDung = null;
        try {
            nguoiDung = JSON.parse(localStorage.getItem('admin') || localStorage.getItem('nguoi_dung') || 'null');
        } catch (e) {}

        const maToken = localStorage.getItem('xs');

        return {
            tuKhoaTimKiem: '',
            thongTinAdmin: maToken && nguoiDung ? nguoiDung : {},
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
            if (this.thongTinAdmin) {
                return this.thongTinAdmin.ho_ten || this.thongTinAdmin.ho_va_ten || this.thongTinAdmin.name || '';
            }
            return '';
        },
        vaiTroHienThi() {
            if (this.thongTinAdmin) {
                const vaiTro = this.thongTinAdmin.ten_chuc_vu || this.thongTinAdmin.vai_tro || 'ADMIN';
                return String(vaiTro).toUpperCase();
            }
            return 'ADMIN';
        }
    },
    mounted() {
        this.dongBoThongTinTaiKhoan();
        this.taiThongBao();
        // Định kỳ kiểm tra thông báo thời gian thực mỗi 15 giây
        this.boDemThongBao = setInterval(() => {
            this.taiThongBao(true);
        }, 15000);
    },
    beforeUnmount() {
        if (this.boDemThongBao) {
            clearInterval(this.boDemThongBao);
        }
    },
    methods: {
        dongBoThongTinTaiKhoan() {
            const maToken = localStorage.getItem('xs');
            if (!maToken) {
                this.thongTinAdmin = {};
                this.$router.push('/dang-nhap');
                return;
            }
            api.get('/api/kiem-tra-dang-nhap')
                .then(phanHoi => {
                    if (phanHoi.data && phanHoi.data.status == 1 && phanHoi.data.is_admin) {
                        const duLieuAdmin = phanHoi.data.admin || {};
                        const duLieuNguoiDung = phanHoi.data.nguoi_dung || {};
                        this.thongTinAdmin = {
                            ...duLieuNguoiDung,
                            ...duLieuAdmin,
                            ten_chuc_vu: phanHoi.data.ten_chuc_vu || duLieuAdmin.ten_chuc_vu || duLieuNguoiDung.ten_chuc_vu || 'ADMIN',
                            vai_tro: phanHoi.data.vai_tro || 'admin'
                        };
                        localStorage.setItem('admin', JSON.stringify(this.thongTinAdmin));
                    } else {
                        this.thongTinAdmin = {};
                        localStorage.removeItem('xs');
                        localStorage.removeItem('token_admin');
                        localStorage.removeItem('admin');
                        this.$router.push('/dang-nhap');
                    }
                })
                .catch(() => {
                    this.thongTinAdmin = {};
                    localStorage.removeItem('xs');
                    localStorage.removeItem('token_admin');
                    localStorage.removeItem('admin');
                    this.$router.push('/dang-nhap');
                });
        },
        taiThongBao(laImLang = false) {
            const maToken = localStorage.getItem('xs');
            if (!maToken) {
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
                            this.$toast.info(`Có ${this.soChuaDoc - soCu} thông báo mới cho quản trị viên!`);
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
            if (this.tuKhoaTimKiem && this.tuKhoaTimKiem.trim()) {
                this.$router.push({
                    path: '/admin/kho-dia-diem',
                    query: { q: this.tuKhoaTimKiem.trim() }
                });
            }
        },
        moTroGiup() {
            if (this.$toast) {
                this.$toast.info('Trung tâm tài liệu quản trị & SLA Ban Quản Trị SmartTrip AI.');
            }
        },
        moModalDangXuat() {
            const phanTuModal = document.getElementById('modalXacNhanDangXuatAdmin');
            if (phanTuModal && window.bootstrap) {
                const hopThoai = window.bootstrap.Modal.getOrCreateInstance(phanTuModal);
                hopThoai.show();
            } else {
                this.thucHienDangXuat();
            }
        },
        thucHienDangXuat() {
            const phanTuModal = document.getElementById('modalXacNhanDangXuatAdmin');
            if (phanTuModal && window.bootstrap) {
                const hopThoai = window.bootstrap.Modal.getInstance(phanTuModal);
                if (hopThoai) hopThoai.hide();
            }
            // Dọn dẹp backdrop modal còn sót
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
            document.body.classList.remove('modal-open');
            document.body.style.removeProperty('padding-right');
            document.body.style.removeProperty('overflow');

            api.post('/api/dang-xuat').catch(() => {});
            xoaToanBoToken();
            if (this.$toast) {
                this.$toast.success('Đã đăng xuất tài khoản quản trị viên an toàn.');
            }
            this.$router.push('/dang-nhap');
        },
        layChuCaiDau(ten) {
            if (!ten) return 'A';
            const cacTu = String(ten).trim().split(/\s+/);
            const tuCuoi = cacTu[cacTu.length - 1];
            return tuCuoi ? tuCuoi.charAt(0).toUpperCase() : 'A';
        },
        layMauAvatar(ten) {
            if (!ten) return '#126782';
            const bangMau = [
                '#126782', '#102A43', '#0284C7', '#0D9488',
                '#4F46E5', '#7C3AED', '#2563EB', '#059669'
            ];
            let maBam = 0;
            for (let i = 0; i < ten.length; i++) {
                maBam = ten.charCodeAt(i) + ((maBam << 5) - maBam);
            }
            const chiSo = Math.abs(maBam) % bangMau.length;
            return bangMau[chiSo];
        }
    }
};
</script>

<style scoped>
.admin-header {
    height: 64px;
    background-color: #FFFFFF;
    border-bottom: 1px solid #E2E8F0;
    position: sticky;
    top: 0;
    z-index: 1030;
    box-shadow: 0 1px 4px rgba(16, 42, 67, 0.05);
}

.header-inner {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    gap: 16px;
}

/* Left Search Omnibar */
.header-left {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1 1 auto;
    max-width: 480px;
}

.mobile-menu-toggle {
    background: none;
    border: none;
    color: #172B4D;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 6px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.omnibar-search {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
}

.search-icon {
    position: absolute;
    left: 14px;
    color: #64748B;
    font-size: 1.15rem;
    pointer-events: none;
}

.search-input {
    width: 100%;
    height: 38px;
    background-color: #F5F7FA;
    border: 1px solid #E2E8F0;
    border-radius: 999px;
    padding: 0 16px 0 38px;
    font-size: 0.82rem;
    color: #172B4D;
    transition: all 0.2s ease;
}

.search-input:focus {
    background-color: #FFFFFF;
    border-color: #126782;
    outline: none;
    box-shadow: 0 0 0 3px rgba(18, 103, 130, 0.14);
}

/* Right Area */
.header-right {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
}

.icon-action-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid #E2E8F0;
    background: #FFFFFF;
    color: #172B4D;
    font-size: 1.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
}

.icon-action-btn:hover {
    background-color: #126782;
    border-color: #126782;
    color: #FFFFFF;
}

.notification-badge-dot {
    position: absolute;
    top: 6px;
    right: 7px;
    width: 8px;
    height: 8px;
    background: #17BEBB;
    border-radius: 50%;
    border: 1.5px solid #FFFFFF;
}

.notification-badge-count {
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

/* Admin Profile */
.admin-profile-trigger {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    padding: 4px 10px 4px 6px;
    border-radius: 24px;
    border: 1px solid #E2E8F0;
    background-color: #FFFFFF;
    transition: background 0.15s, border-color 0.15s;
}

.admin-profile-trigger:hover {
    background-color: #F8FAFC;
    border-color: #126782;
}

.admin-avatar-img {
    width: 34px;
    height: 34px;
    object-fit: cover;
    border: 2px solid #126782;
}

.admin-avatar-fallback {
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    color: #FFFFFF;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    box-shadow: 0 1px 3px rgba(0,0,0,0.12);
}

.admin-info-box {
    display: flex;
    flex-direction: column;
    text-align: left;
    line-height: 1.2;
}

.admin-user-name {
    font-size: 0.82rem;
    font-weight: 700;
    color: #172B4D;
    white-space: nowrap;
}

.dropdown-arrow {
    color: #64748B;
    font-size: 1rem;
}

/* Notification Panel */
.notification-panel {
    width: 360px;
    max-width: 90vw;
    padding: 0;
    border-radius: 14px;
    overflow: hidden;
    margin-top: 8px !important;
    border: 1px solid #E2E8F0 !important;
}

.panel-header {
    padding: 12px 16px;
    background: #F8FAFC;
    border-bottom: 1px solid #E2E8F0;
}

.panel-body {
    max-height: 320px;
    overflow-y: auto;
    overflow-x: hidden;
}

.notif-content {
    min-width: 0;
    overflow: hidden;
}

.notif-item {
    display: flex;
    padding: 12px 16px;
    gap: 12px;
    border-bottom: 1px solid #F1F5F9;
    text-decoration: none;
    color: inherit;
    transition: background 0.15s;
    position: relative;
}

.notif-item:last-child {
    border-bottom: none;
}

.notif-item:hover {
    background: #F8FAFC;
}

.notif-item.unread {
    background-color: #F0FDF4;
}

.badge-dot-unread {
    width: 7px;
    height: 7px;
    background-color: #16A34A;
    border-radius: 50%;
    display: inline-block;
    flex-shrink: 0;
    margin-top: 4px;
}

.notif-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    flex-shrink: 0;
}

.notif-title {
    font-size: 0.82rem;
    font-weight: 700;
    color: #1E293B;
    line-height: 1.3;
    white-space: normal;
    word-break: break-word;
    overflow-wrap: anywhere;
}

.notif-desc {
    font-size: 0.74rem;
    color: #64748B;
    margin-top: 3px;
    line-height: 1.35;
    white-space: normal;
    word-break: break-word;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.notif-time {
    font-size: 0.68rem;
    color: #94A3B8;
    margin-top: 4px;
}

.view-all-link {
    color: #126782;
    font-weight: 600;
    text-decoration: none;
}

.view-all-link:hover {
    text-decoration: underline;
}

.cursor-pointer {
    cursor: pointer;
}

.font-9 {
    font-size: 0.58rem;
}

.font-11 {
    font-size: 0.68rem;
}

.font-13 {
    font-size: 0.81rem;
}

.py-0-5 {
    padding-top: 2px;
    padding-bottom: 2px;
}

.bg-pure-black {
    background-color: #1E293B !important;
}

.text-pure-white {
    color: #FFFFFF !important;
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
        min-width: 0;
    }

    .mobile-menu-toggle {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background: #F5F7FA;
        border: 1px solid #E2E8F0;
        font-size: 20px;
        padding: 0;
        flex-shrink: 0;
    }

    .omnibar-search {
        min-width: 0;
    }

    .search-input {
        height: 36px;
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
