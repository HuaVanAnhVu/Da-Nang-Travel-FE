<template>
    <aside class="capsule-sidebar" :class="{
        'capsule-expanded': isExpanded,
        'capsule-mobile-open': isOpen
    }">
        <!-- 1. Top Header: Logo & Toggle Button -->
        <div class="capsule-header">
            <router-link to="/admin/thong-ke" class="brand-box text-decoration-none" title="Trang chủ Quản trị viên">
                <!-- Stylized Minimalist Logo (Coastal Da Nang) -->
                <div class="brand-logo-circle">
                    <svg viewBox="0 0 32 32" fill="none" class="brand-logo-svg">
                        <path d="M9 22L15 10" stroke="#17BEBB" stroke-width="3" stroke-linecap="round" />
                        <path d="M16 22L22 10" stroke="#17BEBB" stroke-width="3" stroke-linecap="round" />
                        <circle cx="23" cy="8" r="2.5" fill="#FFB454" />
                    </svg>
                </div>

                <!-- Brand Name (Visible only when Expanded) -->
                <div class="brand-text" v-show="hienDayDu">
                    <div class="brand-name">Đà Nẵng</div>
                    <div class="brand-desc"> Smart Trip Planner</div>
                </div>
            </router-link>

            <!-- Toggle Button ">" at top beside logo -->
            <button class="capsule-toggle-tab" type="button" @click="isOpen ? dongThanhBen() : chuyenTrangThaiMoRong()"
                :title="hienDayDu ? 'Thu gọn menu (<)' : 'Mở rộng menu (>)'">
                <i class="bx" :class="hienDayDu ? 'bx-chevron-left' : 'bx-chevron-right'"></i>
            </button>
        </div>

        <!-- 2. Scrollable Navigation Menu -->
        <div class="capsule-scrollable" @scroll="anChuThich">
            <nav class="capsule-nav">
                <!-- GROUP 1: TỔNG QUAN -->
                <div class="capsule-section-title" v-show="hienDayDu">TỔNG QUAN</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Thống Kê & Báo Cáo')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/thong-ke" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Thống Kê & Báo Cáo' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-bar-chart-alt-2"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Dashbord</span>
                    </router-link>
                </div>

                <!-- GROUP 2: TÀI KHOẢN & PHÂN QUYỀN -->
                <div class="capsule-section-title" v-show="hienDayDu">TÀI KHOẢN &amp; PHÂN QUYỀN</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Hồ Sơ Của Tôi')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/ho-so-ca-nhan" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Hồ Sơ Của Tôi' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-user-circle"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Hồ Sơ Của Tôi</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Quản Lý Quản Trị Viên')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/tai-khoan-admin" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Quản Lý Quản Trị Viên' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-user-pin"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Quản Lý Quản Trị Viên</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Quản Lý Chức Vụ')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/chuc-vu" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc"
                        :title="!hienDayDu ? 'Quản Lý Chức Vụ' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-id-card"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Quản Lý Chức Vụ</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Phân Quyền Hệ Thống')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/phan-quyen" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Phân Quyền Hệ Thống' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-shield-quarter"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Phân Quyền Hệ Thống</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Chức Năng Hệ Thống')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/chuc-nang" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Chức Năng Hệ Thống' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-layer"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Chức Năng Hệ Thống</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Tài Khoản Người Dùng')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/nguoi-dung" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Tài Khoản Người Dùng' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-group"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Tài Khoản Người Dùng</span>
                    </router-link>
                </div>

                <!-- GROUP 3: ĐỐI TÁC & KIỂM DUYỆT -->
                <div class="capsule-section-title" v-show="hienDayDu">ĐỐI TÁC &amp; KIỂM DUYỆT</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Xét Duyệt Đối Tác')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/doi-tac" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc"
                        :title="!hienDayDu ? 'Xét Duyệt Đối Tác' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-building-house"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Xét Duyệt Đối Tác</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Kiểm Duyệt Tour Du Lịch')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/tour" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc"
                        :title="!hienDayDu ? 'Kiểm Duyệt Tour Du Lịch' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-flag"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Kiểm Duyệt Tour Du Lịch</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Địa Điểm Đề Xuất (POI)')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/de-xuat-dia-diem" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Địa Điểm Đề Xuất (POI)' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-map-pin"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Địa Điểm Đề Xuất (POI)</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Đánh Giá & Bình Luận')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/danh-gia" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Đánh Giá & Bình Luận' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-message-square-detail"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Đánh Giá &amp; Bình Luận</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Báo Cáo Vi Phạm')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/bao-cao-vi-pham" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Báo Cáo Vi Phạm' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-error-circle"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Báo Cáo Vi Phạm</span>
                    </router-link>
                </div>

                <!-- GROUP 4: KHO DỮ LIỆU ĐÀ NẴNG -->
                <div class="capsule-section-title" v-show="hienDayDu">KHO DỮ LIỆU ĐÀ NẴNG</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Kho Địa Điểm')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/kho-dia-diem" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Kho Địa Điểm' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-map-alt"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Kho Địa Điểm</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Danh Mục Địa Điểm')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/danh-muc-dia-diem" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Danh Mục Địa Điểm' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-category-alt"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Danh Mục Địa Điểm</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Thẻ Sở Thích (Tags)')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/tag" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc"
                        :title="!hienDayDu ? 'Thẻ Sở Thích (Tags)' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-purchase-tag-alt"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Thẻ Sở Thích (Tags)</span>
                    </router-link>
                </div>

                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Voucher Sàn')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/voucher" class="capsule-nav-link" active-class="active" @click="xuLyChonMuc"
                        :title="!hienDayDu ? 'Voucher Sàn' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-gift"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Voucher Sàn</span>
                    </router-link>
                </div>

                <!-- GROUP 5: CẤU HÌNH & HỆ THỐNG -->
                <div class="capsule-section-title" v-show="hienDayDu">CẤU HÌNH &amp; HỆ THỐNG</div>
                <div class="nav-item-wrapper" @mouseenter="hienChuThich($event, 'Tham Số Thuật Toán AI')"
                    @mouseleave="anChuThich">
                    <router-link to="/admin/thuat-toan-ai" class="capsule-nav-link" active-class="active"
                        @click="xuLyChonMuc" :title="!hienDayDu ? 'Tham Số Thuật Toán AI' : ''">
                        <span class="nav-icon-circle">
                            <i class="bx bx-chip"></i>
                        </span>
                        <span class="nav-label" v-show="hienDayDu">Tham Số Thuật Toán AI</span>
                    </router-link>
                </div>
            </nav>
        </div>

        <!-- 3. Bottom Footer: Logout Button -->
        <div class="capsule-footer">
            <div class="nav-item-wrapper w-100" @mouseenter="hienChuThich($event, 'Đăng Xuất An Toàn')"
                @mouseleave="anChuThich">
                <a href="javascript:;" class="capsule-nav-link logout-link" @click="xuLyDangXuat"
                    :title="!hienDayDu ? 'Đăng Xuất An Toàn' : ''">
                    <span class="nav-icon-circle">
                        <i class="bx bx-log-out"></i>
                    </span>
                    <span class="nav-label" v-show="hienDayDu">Đăng Xuất An Toàn</span>
                </a>
            </div>
        </div>

        <!-- Floating Pill Tooltip in Collapsed Mode (Direct child of capsule-sidebar to prevent overflow clipping) -->
        <div class="capsule-floating-tooltip" :class="{ 'show': chuThichDangHien.hienThi }"
            :style="{ top: chuThichDangHien.viTriTren + 'px' }" v-if="!isExpanded">
            {{ chuThichDangHien.noiDung }}
        </div>
    </aside>
</template>

<script>
export default {
    name: 'MenuAdmin',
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
    },
    computed: {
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
            const phanTuModal = document.getElementById('modalXacNhanDangXuatAdmin');
            if (phanTuModal && window.bootstrap) {
                const hopThoai = window.bootstrap.Modal.getOrCreateInstance(phanTuModal);
                hopThoai.show();
                return;
            }
            localStorage.removeItem('xs');
            localStorage.removeItem('token_admin');
            localStorage.removeItem('nguoi_dung_token');
            localStorage.removeItem('token');
            localStorage.removeItem('admin');
            localStorage.removeItem('nguoi_dung');
            this.$router.push('/dang-nhap');
        }
    }
};
</script>

<style scoped>
/* Main Capsule Sidebar: Deep Admin Navy (#102A43) */
.capsule-sidebar {
    position: fixed;
    top: 16px;
    bottom: 16px;
    left: 16px;
    width: 68px;
    background: linear-gradient(180deg, #102A43 0%, #0D2238 100%);
    border-radius: 38px;
    box-shadow: 0 12px 32px rgba(16, 42, 67, 0.34);
    display: flex;
    flex-direction: column;
    z-index: 1040;
    transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1),
        border-radius 0.3s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    border: 1px solid rgba(23, 190, 187, 0.24);
    color: #F5F7FA;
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
    border-bottom: 1px solid rgba(226, 232, 240, 0.12);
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
    background-color: rgba(18, 103, 130, 0.38);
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
    font-size: 0.96rem;
    font-weight: 800;
    color: #FFFFFF;
    letter-spacing: -0.2px;
}

.brand-accent {
    color: #172B4D;
    background: #FFB454;
    padding: 1px 5px;
    border-radius: 4px;
    font-size: 0.72rem;
    font-weight: 800;
}

.brand-desc {
    font-size: 0.58rem;
    font-weight: 700;
    color: #17BEBB;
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
    background-color: #126782;
    border: 1.5px solid #FFFFFF;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 15px;
    box-shadow: 0 2px 8px rgba(16, 42, 67, 0.4);
    transition: all 0.2s ease;
    z-index: 1050;
}

.capsule-toggle-tab:hover {
    background-color: #17BEBB;
    color: #102A43;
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
    background-color: rgba(23, 190, 187, 0.35);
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
    color: rgba(23, 190, 187, 0.8);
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
    color: rgba(245, 247, 250, 0.78);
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
    background-color: rgba(18, 103, 130, 0.45);
}

.capsule-sidebar.capsule-expanded .capsule-nav-link:hover {
    background-color: rgba(18, 103, 130, 0.32);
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

/* Active Link State (Ocean Teal #126782 per Admin spec + Turquoise ring) */
.capsule-nav-link.active,
.capsule-nav-link.router-link-exact-active {
    color: #FFFFFF;
}

.capsule-sidebar.capsule-expanded .capsule-nav-link.active,
.capsule-sidebar.capsule-expanded .capsule-nav-link.router-link-exact-active {
    background-color: #126782;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.42);
}

.capsule-nav-link.active .nav-icon-circle,
.capsule-nav-link.router-link-exact-active .nav-icon-circle {
    background-color: #126782;
    color: #FFFFFF;
    border: 1.5px solid #17BEBB;
    box-shadow: 0 3px 12px rgba(23, 190, 187, 0.35);
}

/* Nav Label (Expanded Mode) */
.nav-label {
    font-size: 0.8rem;
    font-weight: 600;
    margin-left: 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #F5F7FA;
}

.capsule-nav-link.active .nav-label,
.capsule-nav-link.router-link-exact-active .nav-label {
    color: #FFFFFF;
    font-weight: 700;
}

/* Floating Pill Tooltip in Collapsed Mode (Outside scrollable container to prevent overflow clipping) */
.capsule-floating-tooltip {
    position: absolute;
    left: calc(100% + 14px);
    transform: translateY(-50%) translateX(-4px);
    background-color: #102A43;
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
    box-shadow: 0 6px 20px rgba(16, 42, 67, 0.42);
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
    border-color: transparent #17BEBB transparent transparent;
}

/* Footer Logout */
.capsule-footer {
    padding: 10px;
    border-top: 1px solid rgba(226, 232, 240, 0.12);
    flex-shrink: 0;
    display: flex;
    justify-content: center;
}

.logout-link {
    color: rgba(245, 247, 250, 0.72);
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

    .capsule-toggle-tab {
        display: none !important;
    }
}
</style>
