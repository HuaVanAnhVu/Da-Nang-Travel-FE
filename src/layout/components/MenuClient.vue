<template>
    <aside 
        class="capsule-sidebar" 
        :class="{ 
            'capsule-expanded': isExpanded, 
            'capsule-mobile-open': isOpen 
        }"
    >
        <!-- 1. Top Header: Logo & Toggle Button -->
        <div class="capsule-header">
            <router-link to="/client/home" class="brand-box text-decoration-none" title="Trang chủ khách hàng">
                <!-- Stylized Coastal Logo -->
                <div class="brand-logo-circle">
                    <svg viewBox="0 0 32 32" fill="none" class="brand-logo-svg">
                        <path d="M8 22L14 10" stroke="#17BEBB" stroke-width="3" stroke-linecap="round" />
                        <path d="M15 22L21 10" stroke="#F5FAFC" stroke-width="3" stroke-linecap="round" />
                        <circle cx="23" cy="8" r="2.8" fill="#FFB454" />
                    </svg>
                </div>

                <!-- Brand Name (Visible only when Expanded) -->
                <div class="brand-text" v-show="hienDayDu">
                    <div class="brand-name">Da Nang <span class="brand-accent">SmartTrip</span></div>
                    <div class="brand-desc">KHÁCH HÀNG PORTAL</div>
                </div>
            </router-link>

            <!-- Toggle Button ">" beside logo -->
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
                <!-- GROUP 0: TỔNG QUAN -->
                <div class="capsule-section-title" v-show="hienDayDu">TỔNG QUAN</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Trang Chủ Du Lịch')" @mouseleave="anChuThich">
                    <router-link to="/client/home" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Trang Chủ Du Lịch' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-home-alt"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Trang Chủ Du Lịch</span>
                    </router-link>
                </div>

                <!-- GROUP 1: LẬP KẾ HOẠCH AI (TRỌNG TÂM) -->
                <div class="capsule-section-title" v-show="hienDayDu">LẬP KẾ HOẠCH AI</div>
                
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'AI Travel Planner')" @mouseleave="anChuThich">
                    <router-link to="/client/ai-travel-planner" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'AI Travel Planner' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-bot"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">AI Travel Planner</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Lịch Trình Tối Ưu')" @mouseleave="anChuThich">
                    <router-link to="/client/lich-trinh-toi-uu" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Lịch Trình Tối Ưu' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-directions"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Lịch Trình Tối Ưu</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Lịch Sử Kế Hoạch')" @mouseleave="anChuThich">
                    <router-link to="/client/lich-su-ke-hoach" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Lịch Sử Kế Hoạch' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-history"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Lịch Sử Kế Hoạch</span>
                    </router-link>
                </div>

                <!-- GROUP 2: KHÁM PHÁ & BẢN ĐỒ -->
                <div class="capsule-section-title" v-show="hienDayDu">KHÁM PHÁ &amp; BẢN ĐỒ</div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Khám Phá Địa Điểm OpenFreeMap')" @mouseleave="anChuThich">
                    <router-link to="/client/kham-pha-dia-diem" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Khám Phá Địa Điểm OpenFreeMap' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-compass"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Khám Phá Địa Điểm OpenFreeMap</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Chi Tiết & Đánh Giá')" @mouseleave="anChuThich">
                    <router-link to="/client/chi-tiet-danh-gia" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Chi Tiết & Đánh Giá' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-map-pin"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Chi Tiết &amp; Đánh Giá</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Danh Mục Tour & So Sánh')" @mouseleave="anChuThich">
                    <router-link to="/client/danh-muc-tour" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Danh Mục Tour & So Sánh' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-layer"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Danh Mục Tour &amp; So Sánh</span>
                    </router-link>
                </div>

                <!-- GROUP 3: TRẢI NGHIỆM & GIAO DỊCH -->
                <div class="capsule-section-title" v-show="hienDayDu">TRẢI NGHIỆM &amp; GIAO DỊCH</div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Đơn Đặt & Thanh Toán')" @mouseleave="anChuThich">
                    <router-link to="/client/don-dat-thanh-toan" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Đơn Đặt & Thanh Toán' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-credit-card"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Đơn Đặt &amp; Thanh Toán</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Điểm Đến Yêu Thích')" @mouseleave="anChuThich">
                    <router-link to="/client/diem-den-yeu-thich" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Điểm Đến Yêu Thích' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-heart"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Điểm Đến Yêu Thích</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Quản Lý Đơn Đặt Tour')" @mouseleave="anChuThich">
                    <router-link to="/client/quan-ly-don-dat-tour" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Quản Lý Đơn Đặt Tour' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-receipt"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Quản Lý Đơn Đặt Tour</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Báo Cáo Sự Cố')" @mouseleave="anChuThich">
                    <router-link to="/client/bao-cao-su-co" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Báo Cáo Sự Cố' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-error-alt"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Báo Cáo Sự Cố</span>
                    </router-link>
                </div>

                <!-- GROUP 4: CÁ NHÂN -->
                <div class="capsule-section-title" v-show="hienDayDu">CÁ NHÂN</div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Hồ Sơ & Sở Thích')" @mouseleave="anChuThich">
                    <router-link to="/client/ho-so-so-thich" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Hồ Sơ & Sở Thích' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-user-pin"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Hồ Sơ &amp; Sở Thích</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Bảo Mật Tài Khoản')" @mouseleave="anChuThich">
                    <router-link to="/client/bao-mat-tai-khoan" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc" :title="!hienDayDu ? 'Bảo Mật Tài Khoản' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-shield-quarter"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Bảo Mật Tài Khoản</span>
                    </router-link>
                </div>
            </nav>
        </div>

        <!-- 3. Bottom Footer: Logout Button -->
        <div class="capsule-footer">
            <div class="nav-item-wrapper w-100" @mouseenter="hienChuThich($event, 'Đăng Xuất Khách Hàng')" @mouseleave="anChuThich">
                <a href="javascript:;" class="capsule-nav-link logout-link" @click="xuLyDangXuat" :title="!hienDayDu ? 'Đăng Xuất Khách Hàng' : ''">
                    <span class="nav-icon-circle">
                        <i class="bx bx-log-out"></i>
                    </span>
                    <span class="nav-label" v-show="hienDayDu">Đăng Xuất Khách Hàng</span>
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
export default {
    name: 'MenuClient',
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
            const phanTuModal = document.getElementById('modalXacNhanDangXuatClient');
            if (phanTuModal && window.bootstrap) {
                const hopThoai = window.bootstrap.Modal.getOrCreateInstance(phanTuModal);
                hopThoai.show();
                return;
            }
            localStorage.removeItem('xs');
            localStorage.removeItem('token_client');
            localStorage.removeItem('nguoi_dung_token');
            localStorage.removeItem('token');
            localStorage.removeItem('nguoi_dung');
            this.$router.push('/dang-nhap');
        }
    }
};
</script>

<style scoped>
/* Main Capsule Sidebar: Coastal Deep Harbor Navy (#17324D) */
.capsule-sidebar {
    position: fixed;
    top: 16px;
    bottom: 16px;
    left: 16px;
    width: 68px;
    background: linear-gradient(180deg, #17324D 0%, #104258 100%);
    border-radius: 38px;
    box-shadow: 0 12px 32px rgba(23, 50, 77, 0.34);
    display: flex;
    flex-direction: column;
    z-index: 1040;
    transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                border-radius 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    border: 1px solid rgba(23, 190, 187, 0.25);
    color: #F5FAFC;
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
    border-bottom: 1px solid rgba(245, 250, 252, 0.12);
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
    background-color: rgba(18, 103, 130, 0.45);
    border: 1px solid rgba(23, 190, 187, 0.4);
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
    font-size: 0.94rem;
    font-weight: 800;
    color: #F5FAFC;
    letter-spacing: -0.2px;
}

.brand-accent {
    color: #17324D;
    background: #FFB454;
    padding: 1px 6px;
    border-radius: 6px;
    font-size: 0.72rem;
    font-weight: 800;
}

.brand-desc {
    font-size: 0.58rem;
    font-weight: 700;
    color: #17BEBB;
    letter-spacing: 0.8px;
    margin-top: 3px;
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
    background-color: #126782;
    border: 1.5px solid #17BEBB;
    color: #F5FAFC;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 15px;
    box-shadow: 0 3px 10px rgba(23, 50, 77, 0.4);
    transition: all 0.2s ease;
    z-index: 1050;
}

.capsule-toggle-tab:hover {
    background-color: #FFB454;
    border-color: #FFB454;
    color: #17324D;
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
    background-color: rgba(23, 190, 187, 0.3);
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
    color: rgba(23, 190, 187, 0.85);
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
    color: rgba(245, 250, 252, 0.78);
    border-radius: 22px;
    padding: 0 4px;
    transition: all 0.15s ease;
    position: relative;
}

.capsule-nav-link:hover {
    color: #FFFFFF;
}

.capsule-nav-link:hover .nav-icon-circle {
    color: #FFB454;
    background-color: rgba(23, 190, 187, 0.2);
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

/* Active Link State: Turquoise/Ocean gradient icon circle + Warm gold outline glow */
.capsule-nav-link.active,
.capsule-nav-link.router-link-exact-active {
    color: #FFFFFF;
}

.capsule-expanded .capsule-nav-link.active,
.capsule-expanded .capsule-nav-link.router-link-exact-active {
    background-color: rgba(23, 190, 187, 0.16);
}

.capsule-nav-link.active .nav-icon-circle,
.capsule-nav-link.router-link-exact-active .nav-icon-circle {
    background: linear-gradient(135deg, #17BEBB 0%, #126782 100%);
    color: #FFFFFF;
    border: 1px solid rgba(255, 180, 84, 0.55);
    box-shadow: 0 4px 14px rgba(23, 190, 187, 0.45);
}

/* Nav Label (Expanded Mode) */
.nav-label {
    font-size: 0.8rem;
    font-weight: 600;
    margin-left: 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #F5FAFC;
}

.capsule-nav-link.active .nav-label,
.capsule-nav-link.router-link-exact-active .nav-label {
    color: #FFB454;
    font-weight: 700;
}

/* Floating Pill Tooltip in Collapsed Mode (Fixed at sidebar level, outside scroll container) */
.capsule-floating-tooltip {
    position: absolute;
    left: calc(100% + 14px);
    transform: translateY(-50%) translateX(-4px);
    background-color: #17324D;
    color: #F5FAFC;
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.15s ease, transform 0.15s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 6px 20px rgba(23, 50, 77, 0.42);
    border: 1px solid #17BEBB;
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
    border-color: transparent #17324D transparent transparent;
}

/* Footer Logout */
.capsule-footer {
    padding: 10px;
    border-top: 1px solid rgba(245, 250, 252, 0.12);
    flex-shrink: 0;
    display: flex;
    justify-content: center;
}

.logout-link {
    color: rgba(245, 250, 252, 0.72);
}

.logout-link:hover {
    color: #FFB454;
}

.logout-link:hover .nav-icon-circle {
    background-color: rgba(255, 180, 84, 0.2);
    color: #FFB454;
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
        box-shadow: 0 10px 40px rgba(23, 50, 77, 0.6);
    }
}
</style>
