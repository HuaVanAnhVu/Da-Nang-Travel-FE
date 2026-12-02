<template>
    <header class="doitac-header">
        <div class="header-inner">
            <!-- Left: Toggle & Omnibar Search -->
            <div class="header-left">
                <button class="mobile-menu-toggle d-lg-none" type="button" @click="$emit('toggle-sidebar')" aria-label="Mở Menu">
                    <i class="bx bx-menu"></i>
                </button>
                <router-link to="/doitac/thong-ke" class="mobile-brand-logo d-none d-sm-inline-flex d-lg-none" title="Da Nang SmartTrip Đối Tác">
                    <span class="mobile-brand-circle">
                        <svg viewBox="0 0 32 32" fill="none" class="mobile-brand-svg">
                            <path d="M8 22L14 10" stroke="#17BEBB" stroke-width="3" stroke-linecap="round" />
                            <path d="M15 22L21 10" stroke="#F5FAFC" stroke-width="3" stroke-linecap="round" />
                            <circle cx="23" cy="8" r="2.8" fill="#FFB454" />
                        </svg>
                    </span>
                </router-link>
                <div class="omnibar-search">
                    <i class="bx bx-search search-icon"></i>
                    <input 
                        type="text" 
                        class="search-input" 
                        placeholder="Tìm kiếm mã tour, khách hàng, đơn đặt... (Enter)" 
                        v-model="tuKhoaTimKiem"
                        @keyup.enter="xuLyTimKiem"
                    />
                </div>
            </div>

            <!-- Right: Action Button, Bell, Partner Profile -->
            <div class="header-right">
                <!-- Partner Emerald Pill Button: + Tạo Tour Mới -->
                <button type="button" class="btn btn-create-tour" @click="xuLyTaoTourMoi" title="Tạo Tour Mới">
                    <i class="bx bx-plus me-sm-1"></i> <span class="d-none d-sm-inline">Tạo Tour Mới</span>
                </button>

                <!-- Notifications Bell with DB Data -->
                <div class="dropdown" v-if="tenCongTyHienThi">
                    <button class="icon-action-btn position-relative" type="button" data-bs-toggle="dropdown" aria-expanded="false" title="Thông báo đối tác" @click="taiThongBao">
                        <i class="bx bx-bell"></i>
                        <span v-if="soChuaDoc > 0" class="notification-badge-count">{{ soChuaDoc > 9 ? '9+' : soChuaDoc }}</span>
                    </button>
                    <div class="dropdown-menu dropdown-menu-end notification-panel shadow-lg border-0">
                        <div class="panel-header d-flex align-items-center justify-content-between">
                            <div class="d-flex align-items-center gap-2">
                                <h6 class="mb-0 fw-bold font-13 text-dark">Thông Báo Đơn Đặt &amp; Chỗ Trống</h6>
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
                                Chưa có thông báo nào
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
                                    <i :class="muc.icon || 'bx bx-receipt'"></i>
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

                <!-- Partner Profile Badge / Dropdown -->
                <div class="dropdown" v-if="tenCongTyHienThi">
                    <a class="partner-profile-trigger" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <div class="partner-avatar">
                            <span>{{ chuCaiDau }}</span>
                        </div>
                        <div class="partner-info-box d-none d-sm-flex">
                            <span class="partner-corp-name">{{ tenCongTyHienThi }}</span>
                            <span class="partner-code" v-if="maDoiTacHienThi">{{ maDoiTacHienThi }}</span>
                        </div>
                        <i class="bx bx-chevron-down dropdown-arrow d-none d-sm-inline"></i>
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 py-2">
                        <li class="dropdown-header text-muted font-11 fw-bold text-uppercase" v-if="emailHienThi">
                            {{ emailHienThi }}
                        </li>
                        <li>
                            <router-link class="dropdown-item d-flex align-items-center gap-2 py-2" to="/doitac/ho-so-doanh-nghiep">
                                <i class="bx bx-buildings text-muted"></i> Hồ Sơ Doanh Nghiệp (KYC)
                            </router-link>
                        </li>
                        <li>
                            <router-link class="dropdown-item d-flex align-items-center gap-2 py-2" to="/doitac/tai-khoan">
                                <i class="bx bx-shield-quarter text-muted"></i> Tài Khoản &amp; Bảo Mật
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

    <!-- Modal Xác Nhận Đăng Xuất Đối Tác -->
    <div class="modal fade" id="modalXacNhanDangXuatDoiTac" tabindex="-1" aria-labelledby="modalXacNhanDangXuatDoiTacLabel" aria-hidden="true" style="z-index: 1060;">
        <div class="modal-dialog modal-dialog-centered" style="max-width: 410px;">
            <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                <div class="p-4 text-center pb-2 position-relative bg-white">
                    <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="modal" aria-label="Close"></button>
                    
                    <div class="logout-modal-icon-circle mx-auto mb-3 d-flex align-items-center justify-content-center">
                        <i class="bx bx-log-out font-28 text-danger"></i>
                    </div>
                    
                    <h5 class="modal-title fw-bold text-coastal-navy mb-1" id="modalXacNhanDangXuatDoiTacLabel">
                        Xác Nhận Đăng Xuất
                    </h5>
                    <p class="text-muted font-13 mb-0">
                        Bạn có chắc chắn muốn đăng xuất khỏi Cổng Đối Tác Doanh Nghiệp <strong>SmartTrip AI</strong>?
                    </p>
                </div>

                <div class="px-4 py-2" v-if="tenCongTyHienThi || nguoiDungHienTai.email">
                    <div class="d-flex align-items-center gap-2 p-2 rounded-3 border" style="background-color: #F8FAFC; border-color: #E2E8F0 !important;">
                        <div class="avatar-sm rounded-circle d-flex align-items-center justify-content-center text-white fw-bold font-12 flex-shrink-0" 
                            style="background-color: #126782; width: 38px; height: 38px;">
                            <i class="bx bx-building font-18"></i>
                        </div>
                        <div class="text-truncate text-start">
                            <strong class="d-block font-13 text-dark text-truncate">{{ tenCongTyHienThi || 'Đối Tác Doanh Nghiệp' }}</strong>
                            <span class="d-block font-11 text-muted text-truncate">{{ nguoiDungHienTai.email || 'Partner Portal' }}</span>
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

    <!-- Modal Tất Cả Thông Báo Đối Tác -->
    <div v-if="hienModalTatCaThongBao" class="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3" style="background: rgba(16, 42, 67, 0.55); z-index: 1065;" @click.self="hienModalTatCaThongBao = false">
        <div class="bg-white rounded-4 shadow-lg overflow-hidden d-flex flex-column" style="width: 100%; max-width: 640px; max-height: 85vh;">
            <div class="px-4 py-3 border-bottom d-flex justify-content-between align-items-center bg-light">
                <div class="d-flex align-items-center gap-2">
                    <i class="bx bx-bell fs-4 text-primary"></i>
                    <h5 class="fw-bold mb-0 text-dark">Tất Cả Thông Báo Đối Tác ({{ danhSachThongBao.length }})</h5>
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
                    :key="'dt-all-' + (muc.id || muc.ma_thong_bao)"
                    class="p-3 rounded-3 border d-flex gap-3 align-items-start cursor-pointer"
                    :class="muc.trang_thai === 0 ? 'bg-light border-primary-subtle' : 'bg-white'"
                    @click="chonThongBao(muc)"
                >
                    <div class="notif-icon flex-shrink-0" :class="muc.icon_bg || 'bg-light text-dark'">
                        <i :class="muc.icon || 'bx bx-receipt'"></i>
                    </div>
                    <div class="flex-grow-1 min-w-0">
                        <div class="d-flex justify-content-between align-items-center gap-2">
                            <div class="fw-bold text-dark small text-truncate">{{ muc.tieu_de }}</div>
                            <span class="badge bg-light text-secondary border rounded-pill" style="font-size: 0.65rem;">{{ muc.loai_nhan || 'Thông báo' }}</span>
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

    <!-- Modal Chi Tiết Thông Báo Đối Tác -->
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
import { xoaToanBoToken } from '@/router/checkLogin';

export default {
    name: 'HeaderDoiTac',
    data() {
        let nguoiDung = null;
        let thongTinDoiTac = null;
        try {
            nguoiDung = JSON.parse(localStorage.getItem('nguoi_dung') || 'null');
            thongTinDoiTac = JSON.parse(localStorage.getItem('doi_tac') || 'null');
        } catch (e) {}

        const maToken = localStorage.getItem('xs');

        return {
            tuKhoaTimKiem: '',
            nguoiDungHienTai: maToken && nguoiDung ? nguoiDung : {},
            doiTacHienTai: maToken && thongTinDoiTac ? thongTinDoiTac : {},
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
        tenCongTyHienThi() {
            if (this.doiTacHienTai && this.doiTacHienTai.ten_cong_ty) {
                return this.doiTacHienTai.ten_cong_ty;
            }
            if (this.nguoiDungHienTai && (this.nguoiDungHienTai.ho_va_ten || this.nguoiDungHienTai.ho_ten)) {
                return this.nguoiDungHienTai.ho_va_ten || this.nguoiDungHienTai.ho_ten;
            }
            return '';
        },
        maDoiTacHienThi() {
            if (this.doiTacHienTai && this.doiTacHienTai.ma_doi_tac) {
                return `#PARTNER-DN-${String(this.doiTacHienTai.ma_doi_tac).padStart(3, '0')}`;
            }
            if (this.doiTacHienTai && this.doiTacHienTai.ma_so_thue) {
                return `#MST-${this.doiTacHienTai.ma_so_thue}`;
            }
            return '';
        },
        chuCaiDau() {
            const ten = (this.tenCongTyHienThi || '').trim();
            if (!ten) return 'DT';
            const cacTu = ten.split(/\s+/);
            if (cacTu.length >= 2) {
                return (cacTu[0][0] + cacTu[1][0]).toUpperCase();
            }
            return ten.substring(0, 2).toUpperCase() || 'DT';
        },
        emailHienThi() {
            return (this.doiTacHienTai && this.doiTacHienTai.email_lien_he) || 
                   (this.nguoiDungHienTai && this.nguoiDungHienTai.email) || 
                   '';
        }
    },
    mounted() {
        this.dongBoThongTinTaiKhoan();
        this.taiThongBao();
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
                this.nguoiDungHienTai = {};
                this.doiTacHienTai = {};
                this.$router.push('/dang-nhap');
                return;
            }
            api.get('/api/kiem-tra-dang-nhap')
                .then(phanHoi => {
                    if (phanHoi.data && phanHoi.data.status == 1 && (phanHoi.data.is_doi_tac || phanHoi.data.is_admin)) {
                        if (phanHoi.data.nguoi_dung) {
                            this.nguoiDungHienTai = phanHoi.data.nguoi_dung;
                            localStorage.setItem('nguoi_dung', JSON.stringify(this.nguoiDungHienTai));
                        }
                        if (phanHoi.data.doi_tac) {
                            this.doiTacHienTai = phanHoi.data.doi_tac;
                            localStorage.setItem('doi_tac', JSON.stringify(this.doiTacHienTai));
                        }
                    } else {
                        this.nguoiDungHienTai = {};
                        this.doiTacHienTai = {};
                        localStorage.removeItem('xs');
                        localStorage.removeItem('token_doitac');
                        this.$router.push('/dang-nhap');
                    }
                })
                .catch(() => {
                    this.nguoiDungHienTai = {};
                    this.doiTacHienTai = {};
                    localStorage.removeItem('xs');
                    localStorage.removeItem('token_doitac');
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
                            this.$toast.info(`Có ${this.soChuaDoc - soCu} thông báo mới cho đối tác!`);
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
        xuLyTaoTourMoi() {
            if (this.$route.path === '/doitac/tour-du-lich') {
                window.dispatchEvent(new CustomEvent('mo-modal-tao-tour'));
                const phanTuModal = document.getElementById('modalTour');
                if (phanTuModal && window.bootstrap?.Modal) {
                    const hopThoai = window.bootstrap.Modal.getOrCreateInstance(phanTuModal);
                    hopThoai.show();
                }
            } else {
                this.$router.push({
                    path: '/doitac/tour-du-lich',
                    query: { create: '1' }
                });
            }
        },
        xuLyTimKiem() {
            if (this.tuKhoaTimKiem && this.tuKhoaTimKiem.trim()) {
                this.$router.push({
                    path: '/doitac/tour-du-lich',
                    query: { q: this.tuKhoaTimKiem.trim() }
                });
            }
        },
        moModalDangXuat() {
            const phanTuModal = document.getElementById('modalXacNhanDangXuatDoiTac');
            if (phanTuModal && window.bootstrap) {
                const hopThoai = window.bootstrap.Modal.getOrCreateInstance(phanTuModal);
                hopThoai.show();
            } else {
                this.thucHienDangXuat();
            }
        },
        thucHienDangXuat() {
            const phanTuModal = document.getElementById('modalXacNhanDangXuatDoiTac');
            if (phanTuModal && window.bootstrap) {
                const hopThoai = window.bootstrap.Modal.getInstance(phanTuModal);
                if (hopThoai) hopThoai.hide();
            }
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
            document.body.classList.remove('modal-open');
            document.body.style.removeProperty('padding-right');
            document.body.style.removeProperty('overflow');

            api.post('/api/dang-xuat').catch(() => {});
            xoaToanBoToken();
            if (this.$toast) {
                this.$toast.success('Đã đăng xuất tài khoản đối tác an toàn.');
            }
            this.$router.push('/dang-nhap');
        }
    }
};
</script>

<style scoped>
.doitac-header {
    height: 64px;
    background-color: #FFFFFF;
    border-bottom: 1px solid #E2E8F0;
    position: sticky;
    top: 0;
    z-index: 1030;
    box-shadow: 0 1px 4px rgba(19, 78, 74, 0.05);
}

.header-inner {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    gap: 16px;
}

/* Left: Omnibar Search */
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
    color: #1F2937;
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
    background-color: #F0FDFA;
    border: 1px solid #E2E8F0;
    border-radius: 999px;
    padding: 0 16px 0 38px;
    font-size: 0.82rem;
    color: #1F2937;
    transition: all 0.2s ease;
}

.search-input:focus {
    background-color: #FFFFFF;
    border-color: #0F766E;
    outline: none;
    box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.18);
}

/* Right Area */
.header-right {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
}

.btn-create-tour {
    background: #0F766E;
    color: #FFFFFF;
    border: 1px solid #0F766E;
    font-size: 0.8rem;
    font-weight: 700;
    padding: 7px 18px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    box-shadow: 0 2px 8px rgba(15, 118, 110, 0.25);
    transition: all 0.2s;
}

.btn-create-tour:hover {
    background: #134E4A;
    border-color: #134E4A;
    color: #FFFFFF;
    transform: translateY(-1px);
}

.icon-action-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid #E2E8F0;
    background: #FFFFFF;
    color: #1F2937;
    font-size: 1.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
}

.icon-action-btn:hover {
    background-color: #0F766E;
    border-color: #0F766E;
    color: #FFFFFF;
}

.notification-badge-dot {
    position: absolute;
    top: 6px;
    right: 7px;
    width: 8px;
    height: 8px;
    background: #10B981;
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

/* Partner Profile */
.partner-profile-trigger {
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

.partner-profile-trigger:hover {
    background-color: #F0FDFA;
    border-color: #0F766E;
}

.partner-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #0F766E, #14B8A6);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 0.5px;
}

.partner-info-box {
    display: flex;
    flex-direction: column;
    text-align: left;
    line-height: 1.2;
    max-width: 170px;
}

.partner-corp-name {
    font-size: 0.8rem;
    font-weight: 700;
    color: #1F2937;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.partner-code {
    font-size: 0.68rem;
    font-weight: 600;
    color: #0F766E;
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
    background: #F0FDFA;
}

.notif-item.unread {
    background-color: #ECFDF5;
}

.badge-dot-unread {
    width: 7px;
    height: 7px;
    background-color: #10B981;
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
    color: #0F766E;
    font-weight: 600;
    text-decoration: none;
}

.view-all-link:hover {
    text-decoration: underline;
}

.cursor-pointer {
    cursor: pointer;
}

.font-11 {
    font-size: 0.68rem;
}

.font-13 {
    font-size: 0.81rem;
}

.bg-pure-black {
    background-color: #1E293B !important;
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
        background: #F0FDFA;
        border: 1px solid #CCFBF1;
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

@media (max-width: 575.98px) {
    .btn-create-tour {
        width: 36px;
        height: 36px;
        padding: 0;
        justify-content: center;
    }
}
</style>
