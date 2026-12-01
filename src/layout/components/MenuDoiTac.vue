<template>
    <aside 
        class="capsule-sidebar" 
        :class="{ 
            'capsule-expanded': isExpanded, 
            'capsule-mobile-open': isOpen 
        }"
    >
        <!-- 1. Header Area: Logo & Toggle Button -->
        <div class="capsule-header">
            <router-link to="/doitac/thong-ke" class="brand-box text-decoration-none" title="Trang chủ đối tác">
                <!-- Stylized Minimalist Logo (Partner Emerald Teal) -->
                <div class="brand-logo-circle">
                    <svg viewBox="0 0 32 32" fill="none" class="brand-logo-svg">
                        <path d="M9 22L15 10" stroke="#14B8A6" stroke-width="3" stroke-linecap="round" />
                        <path d="M16 22L22 10" stroke="#14B8A6" stroke-width="3" stroke-linecap="round" />
                        <circle cx="23" cy="8" r="2.5" fill="#F0FDFA" />
                    </svg>
                </div>

                <!-- Brand Name (Visible only when Expanded) -->
                <div class="brand-text" v-show="hienDayDu">
                    <div class="brand-name">SmartTrip <span class="brand-accent">B2B</span></div>
                    <div class="brand-desc">PARTNER PORTAL</div>
                </div>
            </router-link>

            <!-- Toggle Button ">" at top beside logo -->
            <button 
                class="capsule-toggle-tab" 
                type="button" 
                @click="isOpen ? dongThanhBen() : chuyenTrangThaiMoRong()"
                :title="hienDayDu ? 'Thu gọn menu (<)' : 'Mở rộng menu (>)'"
            >
                <i class="bx" :class="hienDayDu ? 'bx-chevron-left' : 'bx-chevron-right'"></i>
            </button>
        </div>

        <!-- 2. Scrollable Navigation Menu -->
        <div class="capsule-scrollable" @scroll="anChuThich">
            <nav class="capsule-nav">
                <!-- GROUP 1: TỔNG QUAN -->
                <div class="capsule-section-title" v-show="hienDayDu">TỔNG QUAN</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Thống Kê Kinh Doanh')" @mouseleave="anChuThich">
                    <router-link to="/doitac/thong-ke" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Thống Kê Kinh Doanh' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-line-chart"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Thống Kê Kinh Doanh</span>
                    </router-link>
                </div>

                <!-- GROUP 2: SẢN PHẨM & DỊCH VỤ -->
                <div class="capsule-section-title" v-show="hienDayDu">SẢN PHẨM &amp; DỊCH VỤ</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Quản Lý Tour Du Lịch')" @mouseleave="anChuThich">
                    <router-link to="/doitac/tour-du-lich" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Quản Lý Tour Du Lịch' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-flag"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Quản Lý Tour Du Lịch</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Tuyến & Điểm Tập Trung')" @mouseleave="anChuThich">
                    <router-link to="/doitac/tuyen-diem-tap-trung" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Tuyến & Điểm Tập Trung' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-git-branch"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Tuyến &amp; Điểm Tập Trung</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Lịch Khởi Hành & Chỗ Trống')" @mouseleave="anChuThich">
                    <router-link to="/doitac/lich-khoi-hanh" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Lịch Khởi Hành & Chỗ Trống' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-calendar"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Lịch Khởi Hành &amp; Chỗ Trống</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Đề Xuất Địa Điểm (POI)')" @mouseleave="anChuThich">
                    <router-link to="/doitac/de-xuat-dia-diem" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Đề Xuất Địa Điểm (POI)' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-map-pin"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Đề Xuất Địa Điểm (POI)</span>
                    </router-link>
                </div>

                <!-- GROUP 3: VẬN HÀNH & KHÁCH HÀNG -->
                <div class="capsule-section-title" v-show="hienDayDu">VẬN HÀNH &amp; KHÁCH HÀNG</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Xử Lý Đặt Tour')" @mouseleave="anChuThich">
                    <router-link to="/doitac/xu-ly-dat-tour" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Xử Lý Đặt Tour' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-receipt"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Xử Lý Đặt Tour</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Quản Lý Hướng Dẫn Viên')" @mouseleave="anChuThich">
                    <router-link to="/doitac/huong-dan-vien" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Quản Lý Hướng Dẫn Viên' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-user-pin"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Quản Lý Hướng Dẫn Viên</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Quản Lý Phương Tiện')" @mouseleave="anChuThich">
                    <router-link to="/doitac/phuong-tien" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Quản Lý Phương Tiện' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-bus"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Quản Lý Phương Tiện</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Khách Hàng (CRM)')" @mouseleave="anChuThich">
                    <router-link to="/doitac/khach-hang" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Khách Hàng (CRM)' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-group"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Khách Hàng (CRM)</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Voucher & Khuyến Mãi')" @mouseleave="anChuThich">
                    <router-link to="/doitac/voucher" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Voucher & Khuyến Mãi' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-purchase-tag-alt"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Voucher &amp; Khuyến Mãi</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Đánh Giá & Nhận Xét')" @mouseleave="anChuThich">
                    <router-link to="/doitac/danh-gia" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Đánh Giá & Nhận Xét' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-message-square-detail"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Đánh Giá &amp; Nhận Xét</span>
                    </router-link>
                </div>

                <!-- GROUP 4: TÀI KHOẢN & PHÁP LÝ -->
                <div class="capsule-section-title" v-show="hienDayDu">TÀI KHOẢN &amp; PHÁP LÝ</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Hồ Sơ Doanh Nghiệp (KYC)')" @mouseleave="anChuThich">
                    <router-link to="/doitac/ho-so-doanh-nghiep" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Hồ Sơ Doanh Nghiệp (KYC)' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-id-card"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Hồ Sơ Doanh Nghiệp (KYC)</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Tài Khoản & Bảo Mật')" @mouseleave="anChuThich">
                    <router-link to="/doitac/tai-khoan" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Tài Khoản & Bảo Mật' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-shield-alt-2"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Tài Khoản &amp; Bảo Mật</span>
                    </router-link>
                </div>
            </nav>
        </div>

        <!-- 3. Bottom Footer: Logout Button -->
        <div class="capsule-footer">
            <div class="nav-item-wrapper w-100" @mouseenter="hienChuThich($event, 'Đăng Xuất Doanh Nghiệp')" @mouseleave="anChuThich">
                <a href="javascript:;" class="capsule-nav-link logout-link" @click="xuLyDangXuat" :title="!hienDayDu ? 'Đăng Xuất Doanh Nghiệp' : ''">
                    <span class="nav-icon-circle">
                        <i class="bx bx-log-out"></i>
                    </span>
                    <span class="nav-label" v-show="hienDayDu">Đăng Xuất Doanh Nghiệp</span>
                </a>
            </div>
        </div>

        <!-- Floating Pill Tooltip in Collapsed Mode (Outside scrollable container to prevent overflow clipping) -->
        <div 
            class="capsule-floating-tooltip" 
            :class="{ 'show': chuThichDangHien.hienThi }"
            :style="{ top: chuThichDangHien.viTriTren + 'px' }"
            v-if="!isExpanded"
        >
            {{ chuThichDangHien.noiDung }}
        </div>
    </aside>
</template>

<script>
import { xoaToanBoToken } from '@/router/checkLogin';

export default {
    name: 'MenuDoiTac',
    props: {
        isOpen: {
            type: Boolean,
            default: false
        },
        isExpanded: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            chuThichDangHien: {
                hienThi: false,
                noiDung: '',
                viTriTren: 0
            }
        };
    },    computed: {
        hienDayDu() {
            return Boolean(this.isExpanded || this.isOpen);
        }
    },

    methods: {
        hienChuThich(suKien, noiDung) {
            if (this.hienDayDu) return;
            const phanTuThanhBen = this.$el;
            if (!phanTuThanhBen) return;
            const khungThanhBen = phanTuThanhBen.getBoundingClientRect();
            const khungMuc = suKien.currentTarget.getBoundingClientRect();
            this.chuThichDangHien = {
                hienThi: true,
                noiDung: noiDung,
                viTriTren: (khungMuc.top - khungThanhBen.top) + (khungMuc.height / 2)
            };
        },
        anChuThich() {
            this.chuThichDangHien.hienThi = false;
        },
        chuyenTrangThaiMoRong() {
            this.anChuThich();
            this.$emit('toggle-expand');
        },
        dongThanhBen() {
            this.anChuThich();
            this.$emit('close');
        },
        xuLyChonMuc() {
            this.anChuThich();
            if (window.innerWidth < 992) {
                this.dongThanhBen();
            }
        },
        xuLyDangXuat() {
            this.anChuThich();
            const phanTuModal = document.getElementById('modalXacNhanDangXuatDoiTac');
            if (phanTuModal && window.bootstrap) {
                const hopThoai = window.bootstrap.Modal.getOrCreateInstance(phanTuModal);
                hopThoai.show();
                return;
            }
            xoaToanBoToken();
            this.$router.push('/dang-nhap');
        }
    }
};
</script>

<style scoped>
/* Main Capsule Sidebar: Deep Emerald Teal (#134E4A) */
.capsule-sidebar {
    position: fixed;
    top: 16px;
    bottom: 16px;
    left: 16px;
    width: 68px;
    background: linear-gradient(180deg, #134E4A 0%, #0D3B38 100%);
    border-radius: 38px;
    box-shadow: 0 12px 32px rgba(19, 78, 74, 0.34);
    display: flex;
    flex-direction: column;
    z-index: 1040;
    transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                border-radius 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    border: 1px solid rgba(20, 184, 166, 0.28);
    color: #F0FDFA;
}

/* Expanded state: expands to 260px */
.capsule-sidebar.capsule-expanded {
    width: 260px;
    border-radius: 26px;
}

/* Header Area */
.capsule-header {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 14px;
    position: relative;
    border-bottom: 1px solid rgba(20, 184, 166, 0.18);
    flex-shrink: 0;
}

.brand-box {
    display: flex;
    align-items: center;
    gap: 12px;
    overflow: hidden;
}

.brand-logo-circle {
    width: 38px;
    height: 38px;
    min-width: 38px;
    border-radius: 50%;
    background-color: rgba(15, 118, 110, 0.55);
    border: 1px solid rgba(20, 184, 166, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
}

.brand-logo-svg {
    width: 22px;
    height: 22px;
}

.brand-text {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.15;
}

.brand-name {
    font-size: 0.96rem;
    font-weight: 800;
    color: #FFFFFF;
    letter-spacing: -0.2px;
}

.brand-accent {
    color: #134E4A;
    background: #14B8A6;
    padding: 1px 5px;
    border-radius: 4px;
    font-size: 0.72rem;
    font-weight: 800;
}

.brand-desc {
    font-size: 0.58rem;
    font-weight: 700;
    color: #14B8A6;
    letter-spacing: 0.8px;
    margin-top: 2px;
}

/* Capsule Toggle Tab Button (">" tab sticking out on right edge) */
.capsule-toggle-tab {
    position: absolute;
    right: -13px;
    top: 50%;
    transform: translateY(-50%);
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: #0F766E;
    border: 1.5px solid #FFFFFF;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 15px;
    box-shadow: 0 2px 8px rgba(19, 78, 74, 0.4);
    transition: all 0.2s ease;
    z-index: 1050;
}

.capsule-toggle-tab:hover {
    background-color: #14B8A6;
    color: #134E4A;
    transform: translateY(-50%) scale(1.1);
}

/* Scrollable Menu Area */
.capsule-scrollable {
    flex: 1 1 auto;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 12px 10px;
}

.capsule-scrollable::-webkit-scrollbar {
    width: 3px;
}
.capsule-scrollable::-webkit-scrollbar-thumb {
    background-color: rgba(20, 184, 166, 0.38);
    border-radius: 3px;
}

.capsule-nav {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

/* Section Header (when expanded) */
.capsule-section-title {
    font-size: 0.62rem;
    font-weight: 800;
    color: rgba(20, 184, 166, 0.88);
    letter-spacing: 0.6px;
    text-transform: uppercase;
    padding: 12px 10px 4px;
    white-space: nowrap;
}

/* Nav Item Wrapper */
.nav-item-wrapper {
    position: relative;
    display: flex;
    justify-content: center;
}

/* Navigation Links */
.capsule-nav-link {
    width: 100%;
    height: 44px;
    display: flex;
    align-items: center;
    text-decoration: none;
    color: rgba(240, 253, 250, 0.78);
    border-radius: 22px;
    padding: 0 4px;
    transition: all 0.15s ease;
    position: relative;
}

.capsule-nav-link:hover {
    color: #FFFFFF;
}

.capsule-nav-link:hover .nav-icon-circle {
    color: #FFFFFF;
    background-color: rgba(15, 118, 110, 0.55);
}

.capsule-sidebar.capsule-expanded .capsule-nav-link:hover {
    background-color: rgba(15, 118, 110, 0.38);
}

/* Icon Circle */
.nav-icon-circle {
    width: 40px;
    height: 40px;
    min-width: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Active Link State (Menu đang chọn: #0F766E per Partner spec) */
.capsule-nav-link.active,
.capsule-nav-link.router-link-exact-active {
    color: #FFFFFF;
}

.capsule-sidebar.capsule-expanded .capsule-nav-link.active,
.capsule-sidebar.capsule-expanded .capsule-nav-link.router-link-exact-active {
    background-color: #0F766E;
    box-shadow: 0 4px 12px rgba(15, 118, 110, 0.42);
}

.capsule-nav-link.active .nav-icon-circle,
.capsule-nav-link.router-link-exact-active .nav-icon-circle {
    background-color: #0F766E;
    color: #FFFFFF;
    border: 1.5px solid #14B8A6;
    box-shadow: 0 3px 12px rgba(20, 184, 166, 0.35);
}

/* Nav Label (Expanded Mode) */
.nav-label {
    font-size: 0.8rem;
    font-weight: 600;
    margin-left: 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #F0FDFA;
}

.capsule-nav-link.active .nav-label,
.capsule-nav-link.router-link-exact-active .nav-label {
    color: #FFFFFF;
    font-weight: 700;
}

/* Floating Pill Tooltip in Collapsed Mode (Fixed at sidebar level, outside scroll container) */
.capsule-floating-tooltip {
    position: absolute;
    left: calc(100% + 14px);
    transform: translateY(-50%) translateX(-4px);
    background-color: #134E4A;
    color: #FFFFFF;
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.15s ease, transform 0.15s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 6px 20px rgba(19, 78, 74, 0.42);
    border: 1px solid #14B8A6;
    z-index: 1060;
}

.capsule-floating-tooltip.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(-50%) translateX(0);
}

.capsule-floating-tooltip::before {
    content: '';
    position: absolute;
    right: 100%;
    top: 50%;
    transform: translateY(-50%);
    border-width: 5px;
    border-style: solid;
    border-color: transparent #14B8A6 transparent transparent;
}

/* Footer Logout */
.capsule-footer {
    padding: 10px;
    border-top: 1px solid rgba(20, 184, 166, 0.18);
    flex-shrink: 0;
    display: flex;
    justify-content: center;
}

.logout-link {
    color: rgba(240, 253, 250, 0.72);
}

.logout-link:hover {
    color: #FFFFFF;
}

.logout-link:hover .nav-icon-circle {
    background-color: rgba(239, 68, 68, 0.25);
    color: #EF4444;
}

/* Responsive Mobile Behavior */
@media (max-width: 991.98px) {
    .capsule-sidebar {
        top: 0;
        bottom: 0;
        left: 0;
        border-radius: 0;
        transform: translateX(-100%);
        width: 260px;
    }

    .capsule-sidebar.capsule-mobile-open {
        transform: translateX(0);
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
    }
}
</style>
