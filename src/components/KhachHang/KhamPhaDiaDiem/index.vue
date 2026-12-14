<template>
    <div class="explore-locations-page">
        <!-- 1. TOP HEADER BANNER -->
        <div class="explore-top-banner">
            <div class="banner-left-info">
                <div class="banner-icon-circle">
                    <i class="bx bx-compass"></i>
                </div>
                <div class="banner-text-group">
                    <div class="database-tag-row">
                        <span class="db-badge">DA NANG POI DATABASE (OpenFreeMap)</span>
                        <span class="db-count">• {{ danhSachDiaDiem.length }} Điểm đến</span>
                    </div>
                    <h1 class="banner-main-title">Khám Phá Địa Điểm & Bản Đồ Tối Ưu Đà Nẵng</h1>
                </div>
            </div>

            <div class="banner-right-actions">
                <div class="coords-pill">
                    <i class="bx bx-target-lock text-pink me-1"></i>
                    <span>Tọa độ trung tâm: <strong>16.0778° N, 108.2241° E</strong></span>
                </div>
                <button type="button" class="btn-ai-tour-suggest" @click="goiYTourAi">
                    <i class="bx bx-sparkles me-1 font-16"></i>
                    <span>Gợi ý Tour AI từ bộ lọc</span>
                </button>
            </div>
        </div>

        <!-- 2. SEARCH & LOCATION SELECTORS BAR -->
        <div class="search-controls-card">
            <div class="search-controls-grid">
                <!-- Search Input without Voice Search -->
                <div class="search-input-box">
                    <i class="bx bx-search search-icon"></i>
                    <input 
                        type="text" 
                        class="search-input-field" 
                        placeholder="Tìm tên địa điểm, bãi biển, di tích, ẩm thực..." 
                        v-model="tuKhoaTimKiem"
                        @input="trangHienTai = 1"
                    />
                    <button v-if="tuKhoaTimKiem" type="button" class="btn-clear-search" @click="tuKhoaTimKiem = ''; trangHienTai = 1" title="Xóa tìm kiếm">
                        <i class="bx bx-x"></i>
                    </button>
                </div>

                <!-- District Dropdown -->
                <div class="filter-select-box">
                    <i class="bx bx-buildings select-prefix-icon text-purple"></i>
                    <select class="custom-filter-select" v-model="quanHuyenDangChon" @change="khiDoiQuanHuyen">
                        <option value="all">Tất cả quận / huyện</option>
                        <option v-for="quan in danhSachQuanHuyen" :key="quan.id" :value="String(quan.id)">{{ quan.name }}</option>
                    </select>
                    <i class="bx bx-chevron-down select-chevron"></i>
                </div>

                <!-- Ward Dropdown (Cascading: enabled only when a district is selected) -->
                <div class="filter-select-box" :class="{ 'is-disabled': quanHuyenDangChon === 'all' }">
                    <i class="bx bx-map-pin select-prefix-icon text-cyan"></i>
                    <select class="custom-filter-select" v-model="phuongXaDangChon" @change="trangHienTai = 1" :disabled="quanHuyenDangChon === 'all'">
                        <option value="all">{{ quanHuyenDangChon === 'all' ? 'Chọn quận / huyện trước' : 'Tất cả phường / xã' }}</option>
                        <option v-for="phuong in danhSachPhuongXaLoc" :key="phuong.id" :value="String(phuong.id)">{{ phuong.name }}</option>
                    </select>
                    <i class="bx bx-chevron-down select-chevron"></i>
                </div>
            </div>

            <!-- Single Unified & Compact Row: SỞ THÍCH DU LỊCH -->
            <div class="preference-tabs-row">
                <span class="row-label"><i class="bx bxs-heart me-1 text-pink"></i> SỞ THÍCH:</span>
                <div class="preference-pills-list">
                    <button 
                        type="button" 
                        class="pref-pill-btn"
                        :class="{ active: soThichDangChon === 'all' }"
                        @click="soThichDangChon = 'all'; trangHienTai = 1"
                    >
                        <span>Tất cả</span>
                        <span class="pill-count">({{ danhSachDiaDiem.length }})</span>
                    </button>
                    <button 
                        v-for="the in danhSachSoThichKemSoLuong" 
                        :key="the.ma_the" 
                        type="button" 
                        class="pref-pill-btn"
                        :class="{ active: soThichDangChon === the.ma_the }"
                        @click="chonBoLocSoThich(the.ma_the)"
                    >
                        <i :class="the.bieuTuong || 'bx bx-tag'" class="me-1"></i>
                        <span>{{ the.ten_the }}</span>
                        <span class="pill-count">({{ the.soLuong }})</span>
                    </button>
                </div>
            </div>

            <!-- Price & Status Filter Row (Compact) -->
            <div class="price-status-row">
                <div class="price-filters-group">
                    <span class="price-label"><i class="bx bx-wallet me-1 text-purple"></i> Giá vé:</span>
                    <button 
                        type="button" 
                        class="price-btn" 
                        :class="{ active: locTheoGia === 'all' }"
                        @click="locTheoGia = 'all'; trangHienTai = 1"
                    >
                        Tất cả
                    </button>
                    <button 
                        type="button" 
                        class="price-btn" 
                        :class="{ active: locTheoGia === 'free' }"
                        @click="locTheoGia = 'free'; trangHienTai = 1"
                    >
                        0đ (Miễn phí)
                    </button>
                    <button 
                        type="button" 
                        class="price-btn" 
                        :class="{ active: locTheoGia === '<100k' }"
                        @click="locTheoGia = '<100k'; trangHienTai = 1"
                    >
                        &lt;100k
                    </button>
                    <button 
                        type="button" 
                        class="price-btn" 
                        :class="{ active: locTheoGia === '100k-300k' }"
                        @click="locTheoGia = '100k-300k'; trangHienTai = 1"
                    >
                        100k - 300k
                    </button>
                    <button 
                        type="button" 
                        class="price-btn" 
                        :class="{ active: locTheoGia === '>300k' }"
                        @click="locTheoGia = '>300k'; trangHienTai = 1"
                    >
                        &gt;300k
                    </button>
                </div>

                <div class="open-status-filter">
                    <label class="status-toggle-label">
                        <input type="checkbox" v-model="chiHienDangMoCua" class="toggle-checkbox" @change="trangHienTai = 1" />
                        <span class="status-indicator-dot"></span>
                        <span class="toggle-text">Đang mở cửa</span>
                    </label>

                    <button 
                        v-if="dangApDungBoLoc" 
                        type="button" 
                        class="btn-reset-filters" 
                        @click="xoaTatCaBoLoc"
                        title="Xóa tất cả bộ lọc"
                    >
                        <i class="bx bx-reset me-1"></i> Đặt lại
                    </button>
                </div>
            </div>
        </div>

        <!-- 3. MAIN CONTENT: 2-COLUMN LAYOUT -->
        <div class="row g-4 mt-1">
            <!-- LEFT COLUMN: DANH SÁCH ĐỊA ĐIỂM (RESULTS LIST) -->
            <div class="col-12 col-xl-7">
                <!-- Results Header Sub-bar -->
                <div class="results-header-subbar">
                    <div class="results-count-text">
                        Tìm thấy <strong>{{ danhSachDiaDiemDaLoc.length }}</strong> địa danh phù hợp
                    </div>
                    <div class="results-sort-actions">
                        <button type="button" class="btn-sort-ai" @click="doiKieuSapXep">
                            <i class="bx bx-sort me-1 text-purple"></i>
                            <span>Sắp xếp: <strong>{{ cheDoSapXep === 'ai' ? 'Thuật toán AI' : 'Gần nhất' }}</strong></span>
                        </button>
                        <button type="button" class="btn-adv-filter" @click="moBoLocNangCao">
                            <i class="bx bx-slider-alt me-1 text-pink"></i>
                            <span>Bộ lọc nâng cao</span>
                        </button>
                    </div>
                </div>

                <!-- Location Cards List -->
                <div class="location-cards-stack">
                    <div 
                        v-for="diaDiem in danhSachDiaDiemPhanTrang" 
                        :key="diaDiem.id"
                        class="location-card-item"
                        :class="{ 'is-selected': diaDiemBanDoDangChon && diaDiemBanDoDangChon.id === diaDiem.id }"
                        @click="chonDiemTrenBanDo(diaDiem)"
                    >
                        <!-- Left Image Wrap -->
                        <div class="card-thumb-wrap">
                            <img :src="diaDiem.image" :alt="diaDiem.name" class="card-thumb-img" />
                            <span class="badge-price-floating" :class="diaDiem.priceBadgeClass">
                                {{ diaDiem.priceBadgeText }}
                            </span>
                            <button 
                                type="button" 
                                class="btn-favorite-heart" 
                                :class="{ active: danhSachYeuThich.includes(diaDiem.id) }"
                                title="Lưu điểm yêu thích"
                                @click.stop="batTatYeuThich(diaDiem.id)"
                            >
                                <i class="bx" :class="danhSachYeuThich.includes(diaDiem.id) ? 'bxs-heart text-pink' : 'bx-heart'"></i>
                            </button>
                        </div>

                        <!-- Right Info Content -->
                        <div class="card-details-wrap">
                            <div class="card-top-meta">
                                <div class="location-address-meta">
                                    <i class="bx bx-map-pin text-pink me-1"></i>
                                    <span>{{ diaDiem.district }}</span>
                                </div>
                                <div class="location-rating-badge">
                                    <i class="bx bxs-star star-icon"></i>
                                    <strong>{{ diaDiem.rating }}</strong>
                                </div>
                            </div>

                            <h3 class="location-name-title">{{ diaDiem.name }}</h3>
                            <p class="location-desc-snippet">{{ diaDiem.description }}</p>

                            <!-- Hash Tags & Hours -->
                            <div class="card-tags-hours-row">
                                <div class="item-hashtags">
                                    <span v-for="the in diaDiem.tags" :key="the" class="hash-tag-pill">
                                        {{ the }}
                                    </span>
                                </div>
                                <div class="item-hours" v-if="diaDiem.hours">
                                    <i class="bx bx-time text-muted me-1"></i>
                                    <span>{{ diaDiem.hours }}</span>
                                </div>
                            </div>

                            <!-- Bottom Action Row -->
                            <div class="card-bottom-actions">
                                <span class="distance-text">
                                    Cách bạn <strong>~{{ diaDiem.distance }} km</strong>
                                </span>
                                <div class="actions-group">
                                    <a href="javascript:;" class="link-detail-poi" @click.stop="xemChiTietDiaDiem(diaDiem)">
                                        Chi tiết
                                    </a>
                                    <button 
                                        type="button" 
                                        class="btn-add-ai-planner"
                                        :class="{ added: danhSachDaThemVaoKeHoach.includes(diaDiem.id) }"
                                        @click.stop="themVaoKeHoach(diaDiem)"
                                    >
                                        <i class="bx" :class="danhSachDaThemVaoKeHoach.includes(diaDiem.id) ? 'bx-check' : 'bx-plus'"></i>
                                        <span>{{ danhSachDaThemVaoKeHoach.includes(diaDiem.id) ? 'Đã thêm' : 'Lịch Trình AI' }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Pagination Footer -->
                <div class="results-pagination-bar">
                    <div class="pagination-info">
                        Trang {{ trangHienTai }} / {{ tongSoTrang }} ({{ danhSachDiaDiemDaLoc.length }} địa danh)
                    </div>
                    <div class="pagination-controls">
                        <button type="button" class="btn-page-nav" :disabled="trangHienTai === 1" @click="trangHienTai--">
                            <i class="bx bx-chevron-left"></i>
                        </button>
                        <button 
                            v-for="trang in tongSoTrang" 
                            :key="trang" 
                            type="button" 
                            class="btn-page-num" 
                            :class="{ active: trangHienTai === trang }"
                            @click="trangHienTai = trang"
                        >
                            {{ trang }}
                        </button>
                        <button type="button" class="btn-page-nav" :disabled="trangHienTai === tongSoTrang" @click="trangHienTai++">
                            <i class="bx bx-chevron-right"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- RIGHT COLUMN: INTERACTIVE OPENSTREETMAP & WIDGETS -->
            <div class="col-12 col-xl-5">
                <div class="sticky-map-flow">
                    <!-- 1. MAP VIEWPORT CARD -->
                    <div class="osm-map-card">
                        <!-- Map Controls Header -->
                        <div class="map-controls-header">
                            <div class="map-header-title">
                                <i class="bx bx-map-alt text-teal me-1 font-16"></i>
                                <span v-if="danhSachDaThemVaoKeHoach.length > 0">
                                    Đang ghim {{ danhSachDaThemVaoKeHoach.length }} điểm đã chọn
                                </span>
                                <span v-else>Bản đồ Đà Nẵng (OpenFreeMap)</span>
                            </div>

                            <div class="map-header-tools">
                                <button
                                    v-if="danhSachDaThemVaoKeHoach.length > 0"
                                    type="button"
                                    class="btn-clear-pins-header"
                                    title="Bỏ chọn toàn bộ điểm đã ghim"
                                    @click="boGhimTatCa"
                                >
                                    <i class="bx bx-x me-1"></i>Bỏ ghim
                                </button>
                                <button type="button" class="btn-tool-osm-header" title="Định vị tâm Đà Nẵng" @click="datLaiTamBanDo">
                                    <i class="bx bx-target-lock"></i>
                                </button>
                                <button type="button" class="btn-tool-osm-header" title="Thu phóng khớp toàn bộ điểm trên bản đồ" @click="thuPhongVuaTatCaDiem">
                                    <i class="bx bx-scan"></i>
                                </button>
                            </div>
                        </div>

                        <!-- Real Leaflet OpenFreeMap Container -->
                        <div class="osm-viewport-container">
                            <!-- GPS Subtitle Bar -->
                            <div class="osm-engine-badge">
                                <span class="dot-green-live"></span>
                                <span v-if="danhSachDaThemVaoKeHoach.length > 0">
                                    OpenFreeMap | Chỉ hiển thị {{ danhSachDiemHienThiTrenBanDo.length }} điểm đã ghim
                                </span>
                                <span v-else>
                                    OpenFreeMap | {{ danhSachDiaDiemDaLoc.length }} điểm hiển thị
                                </span>
                            </div>

                            <!-- Real Leaflet Mount Point -->
                            <div id="exploreLeafletMap" class="real-leaflet-map"></div>

                            <!-- Floating Selected POI Popover on Map -->
                            <div class="map-poi-popover-card" v-if="diaDiemBanDoDangChon">
                                <div class="popover-top-bar">
                                    <span class="badge-popover-live">ĐANG CHỌN</span>
                                    <span class="badge-popover-tag">#{{ diaDiemBanDoDangChon.slug }}</span>
                                    <button type="button" class="btn-popover-close" @click="diaDiemBanDoDangChon = null">
                                        <i class="bx bx-x"></i>
                                    </button>
                                </div>

                                <div class="popover-body-flex">
                                    <div class="popover-thumb-box">
                                        <img :src="diaDiemBanDoDangChon.image" :alt="diaDiemBanDoDangChon.name" class="popover-thumb-img" />
                                    </div>
                                    <div class="popover-info-box">
                                        <h5 class="popover-title">{{ diaDiemBanDoDangChon.name }}</h5>
                                        <p class="popover-desc">{{ diaDiemBanDoDangChon.district }}</p>
                                        <div class="popover-meta-row">
                                            <span class="popover-price">{{ diaDiemBanDoDangChon.ticketPrice }}</span>
                                            <span class="popover-valhalla"><i class="bx bx-time text-pink me-1"></i>{{ diaDiemBanDoDangChon.valhallaDriveTime }}</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="popover-actions-row">
                                    <button type="button" class="btn-directions-valhalla" @click="xemChiTietDiaDiem(diaDiemBanDoDangChon)">
                                        <i class="bx bx-info-circle me-1 font-16"></i>
                                        <span>Chi tiết</span>
                                    </button>
                                    <button type="button" class="btn-popover-add-planner" @click="themVaoKeHoach(diaDiemBanDoDangChon)">
                                        <i class="bx" :class="danhSachDaThemVaoKeHoach.includes(diaDiemBanDoDangChon.id) ? 'bx-check' : 'bx-plus'"></i>
                                        <span>{{ danhSachDaThemVaoKeHoach.includes(diaDiemBanDoDangChon.id) ? 'Đã thêm' : 'Lịch Trình AI' }}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Map Footer Status Bar -->
                        <div class="map-card-footer-info">
                            <div class="footer-left-status">
                                <i class="bx bx-check-circle text-pink me-1"></i>
                                <span v-if="danhSachDaThemVaoKeHoach.length > 0">
                                    Đang ghim {{ danhSachDaThemVaoKeHoach.length }} điểm đã chọn trên bản đồ Đà Nẵng
                                </span>
                                <span v-else>
                                    Đã đồng bộ {{ danhSachDiaDiem.length }} tọa độ POI trên bản đồ Đà Nẵng
                                </span>
                            </div>
                            <router-link to="/ban-do" class="link-full-map">
                                Mở toàn màn hình <i class="bx bx-fullscreen ms-1"></i>
                            </router-link>
                        </div>
                    </div>

                    <!-- 2. TSP / GA ALGORITHM TRIGGER BOX -->
                    <div class="ai-tsp-algo-card">
                        <div class="algo-card-inner">
                            <div class="algo-icon-box">
                                <i class="bx bx-trip"></i>
                            </div>
                            <div class="algo-text-content">
                                <h4 class="algo-title">Thuật toán Tối ưu Lịch trình thông minh</h4>
                                <p class="algo-desc">
                                    Đã chọn {{ danhSachDaThemVaoKeHoach.length }} điểm — AI chỉ tối ưu tuyến trong phạm vi các điểm đã chọn và tự gợi ý ngân sách dự kiến.
                                </p>
                            </div>
                            <button type="button" class="btn-run-tsp" @click="chayThuatToanTspCacDiemDaChon">
                                <i class="bx bx-run me-1 font-18"></i>
                                <span>Chạy Thuật Toán TSP / GA</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer } from '@/utils/openfreemap';

const BIEU_TUONG_SO_THICH = {
    1: 'bx bx-water',           // Biển đảo
    2: 'bx bx-landscape',       // Núi rừng & Thác
    3: 'bx bxs-landmark',       // Di sản & Lịch sử
    4: 'bx bx-camera',          // Check-in sống ảo
    5: 'bx bx-restaurant',      // Ẩm thực đặc sản
    6: 'bx bx-coffee',          // Nghỉ dưỡng & Cafe
    7: 'bx bx-cycling',         // Thể thao & Mạo hiểm
    8: 'bx bx-spa',             // Chữa lành & Tâm linh
    9: 'bx bxs-group',          // Du lịch gia đình
    10: 'bx bx-moon'            // Cuộc sống về đêm
};

export default {
    name: 'KhamPhaDiaDiemOSM',
    data() {
        return {
            dangTaiDuLieu: false,
            tuKhoaTimKiem: '',
            quanHuyenDangChon: 'all',
            phuongXaDangChon: 'all',
            soThichDangChon: 'all',
            locTheoGia: 'all',
            chiHienDangMoCua: false,
            cheDoSapXep: 'ai',
            lopBanDo: 'streets',
            trangHienTai: 1,
            soMucMoiTrang: 6,
            danhSachYeuThich: [],
            danhSachDaThemVaoKeHoach: [],
            diaDiemBanDoDangChon: null,
            danhSachQuanHuyen: [],
            danhSachPhuongXa: [],
            danhSachTheSoThich: [],
            danhSachDiaDiem: [],
            // Map instance refs
            banDoKhamPha: null,
            lopDiemDanhDau: null,
            lopNenBanDo: null,
            banDoDiemTheoId: {}
        };
    },
    computed: {
        danhSachPhuongXaLoc() {
            if (this.quanHuyenDangChon === 'all') return [];
            return this.danhSachPhuongXa.filter(phuongXa => String(phuongXa.ma_huyen) === String(this.quanHuyenDangChon));
        },
        dangApDungBoLoc() {
            return (
                this.tuKhoaTimKiem.trim() !== '' ||
                this.quanHuyenDangChon !== 'all' ||
                this.phuongXaDangChon !== 'all' ||
                this.soThichDangChon !== 'all' ||
                this.locTheoGia !== 'all' ||
                this.chiHienDangMoCua
            );
        },
        danhSachSoThichKemSoLuong() {
            return this.danhSachTheSoThich.map(the => {
                const soLuong = this.danhSachDiaDiem.filter(diaDiem => {
                    if (diaDiem.tag_ids && diaDiem.tag_ids.includes(the.ma_the)) return true;
                    if (diaDiem.tags && diaDiem.tags.some(tenThe => tenThe.toLowerCase().includes(the.ten_the.toLowerCase()))) return true;
                    return false;
                }).length;
                return {
                    ...the,
                    bieuTuong: BIEU_TUONG_SO_THICH[the.ma_the] || 'bx bx-tag',
                    soLuong
                };
            });
        },
        danhSachDiaDiemDaLoc() {
            let danhSach = this.danhSachDiaDiem.filter(muc => {
                if (this.tuKhoaTimKiem.trim()) {
                    const tuKhoa = this.tuKhoaTimKiem.toLowerCase().trim();
                    const khopTen = (muc.name || '').toLowerCase().includes(tuKhoa);
                    const khopQuan = (muc.district || '').toLowerCase().includes(tuKhoa);
                    const khopMoTa = (muc.description || '').toLowerCase().includes(tuKhoa);
                    const khopThe = (muc.tags || []).some(the => the.toLowerCase().includes(tuKhoa));
                    if (!khopTen && !khopQuan && !khopMoTa && !khopThe) return false;
                }
                if (this.quanHuyenDangChon !== 'all' && String(muc.ma_huyen) !== String(this.quanHuyenDangChon)) {
                    return false;
                }
                if (this.phuongXaDangChon !== 'all' && String(muc.ma_xa) !== String(this.phuongXaDangChon)) {
                    return false;
                }
                if (this.soThichDangChon !== 'all') {
                    const maThe = Number(this.soThichDangChon);
                    const doiTuongThe = this.danhSachTheSoThich.find(the => the.ma_the === maThe);
                    const nhanThe = doiTuongThe ? doiTuongThe.ten_the.toLowerCase() : '';
                    const coThe = (muc.tag_ids || []).includes(maThe) ||
                                   (muc.tags || []).some(the => the.toLowerCase().includes(nhanThe));
                    if (!coThe) return false;
                }
                const gia = Number(muc.gia_tham_khao || 0);
                if (this.locTheoGia === 'free' && gia > 0) return false;
                if (this.locTheoGia === '<100k' && (gia <= 0 || gia >= 100000)) return false;
                if (this.locTheoGia === '100k-300k' && (gia < 100000 || gia > 300000)) return false;
                if (this.locTheoGia === '>300k' && gia <= 300000) return false;

                if (this.chiHienDangMoCua) {
                    const hienTai = new Date();
                    const gioHienTai = `${String(hienTai.getHours()).padStart(2, '0')}:${String(hienTai.getMinutes()).padStart(2, '0')}`;
                    const gioMo = muc.gio_mo_cua || '07:00';
                    const gioDong = muc.gio_dong_cua || '22:00';
                    if (gioHienTai < gioMo || gioHienTai > gioDong) return false;
                }
                return true;
            });

            if (this.cheDoSapXep === 'distance') {
                danhSach.sort((a, b) => parseFloat(a.distance || 0) - parseFloat(b.distance || 0));
            } else {
                danhSach.sort((a, b) => parseFloat(b.rating || 0) - parseFloat(a.rating || 0));
            }

            return danhSach;
        },
        tongSoTrang() {
            return Math.ceil(this.danhSachDiaDiemDaLoc.length / this.soMucMoiTrang) || 1;
        },
        danhSachDiaDiemPhanTrang() {
            const batDau = (this.trangHienTai - 1) * this.soMucMoiTrang;
            return this.danhSachDiaDiemDaLoc.slice(batDau, batDau + this.soMucMoiTrang);
        },
        danhSachDiemHienThiTrenBanDo() {
            if (this.danhSachDaThemVaoKeHoach.length > 0) {
                const mapById = new Map(this.danhSachDiaDiem.map(item => [item.id, item]));
                return this.danhSachDaThemVaoKeHoach
                    .map(id => mapById.get(id))
                    .filter(Boolean);
            }
            return this.danhSachDiaDiemDaLoc;
        }
    },
    watch: {
        danhSachDiaDiemDaLoc() {
            if (this.danhSachDaThemVaoKeHoach.length === 0) {
                this.$nextTick(() => {
                    this.veCacDiemTrenBanDo();
                });
            }
        },
        diaDiemBanDoDangChon() {
            this.capNhatGhimTrenBanDo();
        },
        danhSachDaThemVaoKeHoach: {
            deep: true,
            handler() {
                this.$nextTick(() => {
                    this.veCacDiemTrenBanDo();
                });
            }
        }
    },
    mounted() {
        this.taiDanhSachDiaDiem();
    },
    beforeUnmount() {
        if (this.banDoKhamPha) {
            this.banDoKhamPha.remove();
            this.banDoKhamPha = null;
        }
    },
    methods: {
        taiDanhSachDiaDiem() {
            this.dangTaiDuLieu = true;
            api.get('/api/khach-hang/dia-diem/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        const duLieu = res.data.data;
                        this.danhSachDiaDiem = duLieu.locations || [];
                        this.danhSachQuanHuyen = duLieu.districts || [];
                        this.danhSachPhuongXa = duLieu.wards || [];
                        this.danhSachTheSoThich = duLieu.tags || [];
                        if (Array.isArray(duLieu.favorite_ids)) {
                            this.danhSachYeuThich = duLieu.favorite_ids;
                        }
                        if (!this.diaDiemBanDoDangChon && this.danhSachDiaDiem.length > 0) {
                            this.diaDiemBanDoDangChon = this.danhSachDiaDiem[0];
                        }
                        this.$nextTick(() => {
                            this.khoiTaoBanDoKhamPha();
                        });
                    }
                })
                .catch(() => {})
                .finally(() => {
                    this.dangTaiDuLieu = false;
                });
        },
        khoiTaoBanDoKhamPha() {
            const phanTuBanDo = document.getElementById('exploreLeafletMap');
            if (!phanTuBanDo) return;
            if (this.banDoKhamPha) {
                this.banDoKhamPha.remove();
                this.banDoKhamPha = null;
            }
            this.banDoKhamPha = banDoLib.map('exploreLeafletMap', {
                zoomControl: true,
                attributionControl: false
            }).setView([16.0544, 108.2022], 12);

            this.lopDiemDanhDau = banDoLib.layerGroup().addTo(this.banDoKhamPha);
            try {
                this.lopNenBanDo = createOpenFreeMapLayer().addTo(this.banDoKhamPha);
            } catch (e) {
                this.lopNenBanDo = banDoLib.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(this.banDoKhamPha);
            }
            this.veCacDiemTrenBanDo();

            setTimeout(() => {
                if (this.banDoKhamPha) {
                    this.banDoKhamPha.invalidateSize();
                }
            }, 350);
        },
        veCacDiemTrenBanDo() {
            if (!this.banDoKhamPha || !this.lopDiemDanhDau) return;
            this.lopDiemDanhDau.clearLayers();
            this.banDoDiemTheoId = {};

            const danhSachHienThi = this.danhSachDiemHienThiTrenBanDo;
            const danhSachToaDo = [];
            danhSachHienThi.forEach((diem, chiSo) => {
                const viDo = Number(diem.lat);
                const kinhDo = Number(diem.lng);
                if (!viDo || !kinhDo || isNaN(viDo) || isNaN(kinhDo)) return;
                danhSachToaDo.push([viDo, kinhDo]);

                const daThem = this.danhSachDaThemVaoKeHoach.includes(diem.id);
                const dangChon = this.diaDiemBanDoDangChon && this.diaDiemBanDoDangChon.id === diem.id;
                const bieuTuongGhim = banDoLib.divIcon({
                    className: 'custom-poi-marker',
                    html: `
                        <div class="poi-pin-circle ${daThem ? 'in-planner' : 'default-black'} ${dangChon ? 'active' : ''}">
                            <span>${chiSo + 1}</span>
                        </div>
                    `,
                    iconSize: [28, 28],
                    iconAnchor: [14, 14],
                    popupAnchor: [0, -14]
                });

                const diemGhim = banDoLib.marker([viDo, kinhDo], { icon: bieuTuongGhim });
                diemGhim.bindPopup(`
                    <div style="min-width: 200px; font-family: inherit;">
                        <img src="${diem.image}" style="width: 100%; height: 95px; object-fit: cover; border-radius: 8px; margin-bottom: 6px;" />
                        <strong style="font-size: 13px; color: #17324D; display: block; line-height: 1.3;">#${chiSo + 1}: ${diem.name}</strong>
                        <div style="font-size: 11px; color: #5F7A91; margin: 3px 0;"><i class="bx bx-map-pin text-pink"></i> ${diem.district}</div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px;">
                            <span style="font-size: 12px; font-weight: 700; color: #126782;">${diem.ticketPrice}</span>
                            <span style="font-size: 11px; color: #f39c12; font-weight: 700;">★ ${diem.rating}</span>
                        </div>
                    </div>
                `);

                diemGhim.on('click', () => {
                    this.diaDiemBanDoDangChon = diem;
                });

                diemGhim.addTo(this.lopDiemDanhDau);
                this.banDoDiemTheoId[diem.id] = diemGhim;
            });

            if (danhSachToaDo.length === 1) {
                this.banDoKhamPha.setView(danhSachToaDo[0], 14);
            } else if (danhSachToaDo.length > 1) {
                try {
                    const khungBao = banDoLib.latLngBounds(danhSachToaDo);
                    this.banDoKhamPha.fitBounds(khungBao.pad(0.16), { maxZoom: 15 });
                } catch (e) {}
            } else {
                this.banDoKhamPha.setView([16.0544, 108.2022], 12);
            }
        },
        capNhatGhimTrenBanDo() {
            if (!this.lopDiemDanhDau || !this.banDoDiemTheoId) return;
            this.danhSachDiemHienThiTrenBanDo.forEach((diem, chiSo) => {
                const ghim = this.banDoDiemTheoId[diem.id];
                if (ghim) {
                    const daThem = this.danhSachDaThemVaoKeHoach.includes(diem.id);
                    const dangChon = this.diaDiemBanDoDangChon && this.diaDiemBanDoDangChon.id === diem.id;
                    const bieuTuongGhim = banDoLib.divIcon({
                        className: 'custom-poi-marker',
                        html: `
                            <div class="poi-pin-circle ${daThem ? 'in-planner' : 'default-black'} ${dangChon ? 'active' : ''}">
                                <span>${chiSo + 1}</span>
                            </div>
                        `,
                        iconSize: [28, 28],
                        iconAnchor: [14, 14],
                        popupAnchor: [0, -14]
                    });
                    ghim.setIcon(bieuTuongGhim);
                }
            });
        },
        chonDiemTrenBanDo(muc) {
            this.diaDiemBanDoDangChon = muc;
            if (this.banDoKhamPha && muc.lat && muc.lng) {
                this.banDoKhamPha.flyTo([Number(muc.lat), Number(muc.lng)], 15, { duration: 0.8 });
                const ghim = this.banDoDiemTheoId[muc.id];
                if (ghim) {
                    ghim.openPopup();
                }
            }
        },
        thuPhongVuaTatCaDiem() {
            const danhSachToaDo = this.danhSachDiemHienThiTrenBanDo
                .filter(diem => diem.lat && diem.lng && !isNaN(diem.lat) && !isNaN(diem.lng))
                .map(diem => [Number(diem.lat), Number(diem.lng)]);
            if (this.banDoKhamPha && danhSachToaDo.length === 1) {
                this.banDoKhamPha.setView(danhSachToaDo[0], 14);
                this.hienThongBao('Đã định vị vào địa điểm đang ghim trên bản đồ');
            } else if (this.banDoKhamPha && danhSachToaDo.length > 1) {
                this.banDoKhamPha.fitBounds(banDoLib.latLngBounds(danhSachToaDo).pad(0.14), { maxZoom: 15 });
                this.hienThongBao(`Đã thu phóng khớp ${danhSachToaDo.length} địa điểm trên bản đồ`);
            }
        },
        datLaiTamBanDo() {
            if (this.banDoKhamPha) {
                this.banDoKhamPha.setView([16.0544, 108.2022], 12);
                this.hienThongBao('Đã định vị lại tọa độ trung tâm Đà Nẵng');
            }
        },
        khiDoiQuanHuyen() {
            this.phuongXaDangChon = 'all';
            this.trangHienTai = 1;
        },
        chonBoLocSoThich(maThe) {
            if (this.soThichDangChon === maThe) {
                this.soThichDangChon = 'all';
            } else {
                this.soThichDangChon = maThe;
            }
            this.trangHienTai = 1;
        },
        xoaTatCaBoLoc() {
            this.tuKhoaTimKiem = '';
            this.quanHuyenDangChon = 'all';
            this.phuongXaDangChon = 'all';
            this.soThichDangChon = 'all';
            this.locTheoGia = 'all';
            this.chiHienDangMoCua = false;
            this.trangHienTai = 1;
            this.hienThongBao('Đã đặt lại toàn bộ bộ lọc!');
        },
        batTatYeuThich(maDiaDiem) {
            api.post('/api/khach-hang/dia-diem-yeu-thich/toggle', { ma_dia_diem: maDiaDiem })
                .then(res => {
                    if (res.data.status) {
                        const chiSo = this.danhSachYeuThich.indexOf(maDiaDiem);
                        if (res.data.is_favorited) {
                            if (chiSo === -1) this.danhSachYeuThich.push(maDiaDiem);
                        } else {
                            if (chiSo > -1) this.danhSachYeuThich.splice(chiSo, 1);
                        }
                        this.hienThongBao(res.data.message);
                    } else {
                        this.hienThongBao(res.data.message || 'Vui lòng đăng nhập để lưu địa điểm yêu thích!');
                    }
                })
                .catch(() => {
                    this.hienThongBao('Vui lòng đăng nhập để sử dụng tính năng yêu thích!');
                });
        },
        themVaoKeHoach(muc) {
            if (!muc || !muc.id) return;
            const chiSo = this.danhSachDaThemVaoKeHoach.indexOf(muc.id);
            if (chiSo === -1) {
                this.danhSachDaThemVaoKeHoach.push(muc.id);
                this.diaDiemBanDoDangChon = muc;
                this.hienThongBao(`Đã ghim "${muc.name}" vào danh sách tối ưu!`);
            } else {
                this.danhSachDaThemVaoKeHoach.splice(chiSo, 1);
                if (this.diaDiemBanDoDangChon && this.diaDiemBanDoDangChon.id === muc.id) {
                    const lastId = this.danhSachDaThemVaoKeHoach[this.danhSachDaThemVaoKeHoach.length - 1];
                    this.diaDiemBanDoDangChon = lastId
                        ? (this.danhSachDiaDiem.find(d => d.id === lastId) || null)
                        : null;
                }
                this.hienThongBao(`Đã bỏ ghim "${muc.name}" khỏi danh sách tối ưu.`);
            }
        },
        boGhimTatCa() {
            this.danhSachDaThemVaoKeHoach = [];
            this.hienThongBao('Đã bỏ ghim tất cả điểm, bản đồ hiển thị lại toàn bộ danh sách đang lọc.');
        },
        chayThuatToanTspCacDiemDaChon() {
            if (!this.danhSachDaThemVaoKeHoach.length) {
                if (this.$toast) {
                    this.$toast.warning('Vui lòng bấm thêm ít nhất 1 địa điểm để chạy thuật toán tối ưu TSP / GA!');
                }
                return;
            }
            this.$router.push({
                path: '/client/lich-trinh-toi-uu',
                query: {
                    pois: this.danhSachDaThemVaoKeHoach.join(','),
                    mode: 'selected_only'
                }
            });
        },
        doiKieuSapXep() {
            this.cheDoSapXep = this.cheDoSapXep === 'ai' ? 'distance' : 'ai';
            this.hienThongBao(`Đã chuyển sắp xếp: ${this.cheDoSapXep === 'ai' ? 'Đánh giá cao nhất (AI)' : 'Gần nhất'}`);
        },
        goiYTourAi() {
            this.$router.push({
                path: '/client/ai-travel-planner',
                query: this.danhSachDaThemVaoKeHoach.length ? { pois: this.danhSachDaThemVaoKeHoach.join(',') } : {}
            });
        },
        xemChiTietDiaDiem(diem) {
            this.$router.push({
                path: '/client/chi-tiet-danh-gia',
                query: { id: diem.id }
            });
        },
        hienThongBao(thongBao) {
            if (this.$toast) {
                this.$toast.success(thongBao);
            }
        }
    }
};
</script>

<style scoped>
/* ==========================================================================
   PAGE RESET & CONTAINER
   ========================================================================== */
.explore-locations-page {
    padding: 10px 0 60px 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #17324D;
}

.text-pink {
    color: #126782 !important;
}

.text-purple {
    color: #17324D !important;
}

.text-cyan {
    color: #17BEBB !important;
}

/* ==========================================================================
   1. TOP BANNER
   ========================================================================== */
.explore-top-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 16px;
}

.banner-left-info {
    display: flex;
    align-items: center;
    gap: 14px;
}

.banner-icon-circle {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.32);
    flex-shrink: 0;
}

.database-tag-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 2px;
}

.db-badge {
    font-size: 11.5px;
    font-weight: 800;
    color: #126782;
    letter-spacing: 0.6px;
}

.db-count {
    font-size: 12px;
    font-weight: 700;
    color: #5F7A91;
}

.banner-main-title {
    font-size: 24px;
    font-weight: 900;
    color: #17324D;
    line-height: 1.25;
    margin: 0;
    letter-spacing: -0.4px;
}

.banner-right-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
}

.coords-pill {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    padding: 7px 14px;
    border-radius: 20px;
    font-size: 12.5px;
    color: #3C5972;
    display: inline-flex;
    align-items: center;
    box-shadow: 0 2px 6px rgba(23, 50, 77, 0.04);
}

.btn-ai-tour-suggest {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
    border: none;
    font-size: 13.5px;
    font-weight: 700;
    padding: 9px 18px;
    border-radius: 24px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.32);
    transition: all 0.25s ease;
}

.btn-ai-tour-suggest:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.45);
}

/* ==========================================================================
   2. SEARCH & CONTROLS CARD
   ========================================================================== */
.search-controls-card {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    padding: 22px 24px;
    box-shadow: 0 4px 20px rgba(23, 50, 77, 0.05);
    margin-bottom: 22px;
}

.search-controls-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 14px;
    margin-bottom: 16px;
}

.search-input-box {
    position: relative;
    display: flex;
    align-items: center;
    background: #F5FAFC;
    border: 1.5px solid #D2E5EE;
    border-radius: 14px;
    padding: 0 14px;
    transition: all 0.2s ease;
}

.search-input-box:focus-within {
    border-color: #126782;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(18, 103, 130, 0.14);
}

.search-icon {
    font-size: 20px;
    color: #5F7A91;
    margin-right: 10px;
}

.search-input-field {
    flex: 1;
    border: none;
    outline: none;
    background: transparent;
    font-size: 14px;
    color: #17324D;
    padding: 12px 0;
}

.btn-voice-search {
    background: transparent;
    border: none;
    color: #5F7A91;
    font-size: 18px;
    cursor: pointer;
    padding: 4px;
    margin-right: 6px;
    transition: color 0.2s ease;
}

.btn-voice-search:hover {
    color: #126782;
}

.key-shortcut {
    font-size: 11px;
    color: #5F7A91;
    background: #ffffff;
    border: 1px solid #D2E5EE;
    padding: 2px 6px;
    border-radius: 6px;
    font-weight: 700;
}

.filter-select-box {
    position: relative;
    display: flex;
    align-items: center;
    background: #F5FAFC;
    border: 1.5px solid #D2E5EE;
    border-radius: 14px;
    padding: 0 14px;
    transition: all 0.2s ease;
}

.filter-select-box:focus-within {
    border-color: #126782;
    background: #ffffff;
}

.select-prefix-icon {
    font-size: 18px;
    margin-right: 8px;
}

.custom-filter-select {
    width: 100%;
    border: none;
    outline: none;
    background: transparent;
    font-size: 13.5px;
    font-weight: 600;
    color: #17324D;
    cursor: pointer;
    appearance: none;
    padding: 12px 24px 12px 0;
}

.select-chevron {
    position: absolute;
    right: 14px;
    pointer-events: none;
    color: #5F7A91;
    font-size: 18px;
}

.filter-select-box.is-disabled {
    opacity: 0.65;
    background: #eef3f7;
    cursor: not-allowed;
}

.filter-select-box.is-disabled select {
    cursor: not-allowed;
    color: #8da4b5;
}

.btn-clear-search {
    background: transparent;
    border: none;
    color: #8fa0b0;
    font-size: 18px;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
}

.btn-clear-search:hover {
    color: #17324D;
}

/* Preference Tabs Row (Replaces Category & AI Tags) */
.preference-tabs-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-top: 14px;
    border-top: 1px solid #D2E5EE;
    margin-bottom: 12px;
    flex-wrap: wrap;
}

.row-label {
    font-size: 12px;
    font-weight: 800;
    color: #3C5972;
    letter-spacing: 0.6px;
    display: flex;
    align-items: center;
    white-space: nowrap;
}

.preference-pills-list {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}

.pref-pill-btn {
    border: 1px solid #D2E5EE;
    background: #ffffff;
    color: #3C5972;
    font-size: 12px;
    font-weight: 600;
    padding: 5px 12px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}

.pref-pill-btn:hover {
    border-color: #17BEBB;
    color: #126782;
    background: #F5FAFC;
}

.pref-pill-btn.active {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border-color: transparent;
    color: #ffffff;
    font-weight: 700;
    box-shadow: 0 2px 10px rgba(18, 103, 130, 0.3);
}

.pref-pill-btn .pill-count {
    font-size: 11px;
    opacity: 0.85;
}

/* Price and status row */
.price-status-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 12px;
    border-top: 1px solid #D2E5EE;
    flex-wrap: wrap;
    gap: 12px;
}

.price-filters-group {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}

.price-label {
    font-size: 12px;
    font-weight: 700;
    color: #3C5972;
    margin-right: 4px;
    display: inline-flex;
    align-items: center;
}

.price-btn {
    border: 1px solid #D2E5EE;
    background: #ffffff;
    color: #5F7A91;
    font-size: 12px;
    font-weight: 600;
    padding: 5px 12px;
    border-radius: 16px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.price-btn.active {
    background: #17324D;
    border-color: #17324D;
    color: #F5FAFC;
    font-weight: 700;
}

.open-status-filter {
    display: flex;
    align-items: center;
    gap: 10px;
}

.btn-reset-filters {
    background: #F5FAFC;
    border: 1px dashed #5F7A91;
    color: #3C5972;
    font-size: 11.5px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 14px;
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
}

.btn-reset-filters:hover {
    background: #17324D;
    color: #ffffff;
    border-color: #17324D;
}

.status-toggle-label {
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    font-size: 12.5px;
    font-weight: 700;
    color: #126782;
    background: #F5FAFC;
    border: 1px solid #17BEBB;
    padding: 4px 12px;
    border-radius: 20px;
}

.status-indicator-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #17BEBB;
}

.toggle-checkbox {
    display: none;
}

/* ==========================================================================
   3. LEFT COLUMN: RESULTS LIST
   ========================================================================== */
.results-header-subbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
    flex-wrap: wrap;
    gap: 10px;
}

.results-count-text {
    font-size: 14.5px;
    color: #3C5972;
}

.results-count-text strong {
    color: #126782;
}

.results-sort-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.btn-sort-ai,
.btn-adv-filter {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    font-size: 12.5px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 20px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: all 0.2s ease;
}

.btn-sort-ai:hover,
.btn-adv-filter:hover {
    border-color: #126782;
    background: #F5FAFC;
}

/* Location Cards Stack */
.location-cards-stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.location-card-item {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    padding: 16px;
    display: flex;
    gap: 18px;
    box-shadow: 0 4px 18px rgba(23, 50, 77, 0.05);
    transition: all 0.25s ease;
    cursor: pointer;
}

.location-card-item:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 26px rgba(18, 103, 130, 0.1);
    border-color: #17BEBB;
    background: #F5FAFC;
}

.location-card-item.is-selected {
    border: 2px solid #126782;
    box-shadow: 0 8px 24px rgba(18, 103, 130, 0.16);
}

.card-thumb-wrap {
    position: relative;
    width: 140px;
    height: 140px;
    border-radius: 16px;
    overflow: hidden;
    flex-shrink: 0;
}

.card-thumb-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.location-card-item:hover .card-thumb-img {
    transform: scale(1.06);
}

.badge-price-floating {
    position: absolute;
    top: 8px;
    left: 8px;
    font-size: 10.5px;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 12px;
    color: #ffffff;
    backdrop-filter: blur(6px);
}

.badge-pink {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
}

.badge-purple {
    background: #17324D;
    color: #FFB454;
}

.badge-cyan {
    background: #FFB454;
    color: #17324D;
}

.btn-favorite-heart {
    position: absolute;
    bottom: 8px;
    right: 8px;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid #D2E5EE;
    color: #5F7A91;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(23, 50, 77, 0.14);
    transition: all 0.2s ease;
}

.btn-favorite-heart:hover {
    color: #126782;
    transform: scale(1.1);
}

.card-details-wrap {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.card-top-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 4px;
}

.location-address-meta {
    font-size: 12px;
    font-weight: 700;
    color: #5F7A91;
    display: flex;
    align-items: center;
}

.location-rating-badge {
    background: #F5FAFC;
    border: 1px solid #FFB454;
    color: #17324D;
    font-size: 11.5px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 3px;
}

.star-icon {
    color: #FFB454;
    font-size: 13px;
}

.location-name-title {
    font-size: 16.5px;
    font-weight: 800;
    color: #17324D;
    line-height: 1.35;
    margin-bottom: 6px;
}

.location-desc-snippet {
    font-size: 12.5px;
    color: #5F7A91;
    line-height: 1.5;
    margin-bottom: 10px;
    flex: 1;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.card-tags-hours-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    flex-wrap: wrap;
    gap: 8px;
}

.item-hashtags {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
}

.hash-tag-pill {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 10px;
}

.item-hours {
    font-size: 11.5px;
    color: #5F7A91;
    display: flex;
    align-items: center;
}

.card-bottom-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 10px;
    border-top: 1px solid #D2E5EE;
    flex-wrap: wrap;
    gap: 8px;
}

.distance-text {
    font-size: 12px;
    color: #5F7A91;
}

.distance-text strong {
    color: #17324D;
}

.actions-group {
    display: flex;
    align-items: center;
    gap: 12px;
}

.link-detail-poi {
    font-size: 12.5px;
    font-weight: 700;
    color: #3C5972;
    text-decoration: underline;
    text-underline-offset: 3px;
}

.link-detail-poi:hover {
    color: #126782;
}

.btn-add-ai-planner {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    padding: 6px 14px;
    border-radius: 20px;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.3);
    transition: all 0.2s ease;
}

.btn-add-ai-planner:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.42);
}

.btn-add-ai-planner.added {
    background: #17324D;
    color: #FFB454;
    box-shadow: none;
}

/* Pagination */
.results-pagination-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 24px;
    padding-top: 16px;
    border-top: 1px solid #D2E5EE;
    flex-wrap: wrap;
    gap: 12px;
}

.pagination-info {
    font-size: 13px;
    color: #5F7A91;
}

.pagination-controls {
    display: flex;
    align-items: center;
    gap: 6px;
}

.btn-page-nav,
.btn-page-num {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    border: 1px solid #D2E5EE;
    background: #ffffff;
    color: #3C5972;
    font-size: 13px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-page-num.active {
    background: #126782;
    border-color: #126782;
    color: #ffffff;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.32);
}

.btn-page-nav:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

/* ==========================================================================
   4. RIGHT COLUMN: OPENSTREETMAP & WIDGETS
   ========================================================================== */
.sticky-map-flow {
    position: sticky;
    top: 86px;
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.osm-map-card {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(23, 50, 77, 0.06);
}

.map-controls-header {
    padding: 12px 16px;
    border-bottom: 1px solid #D2E5EE;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.map-layers-switch {
    display: flex;
    align-items: center;
    gap: 6px;
}

.layer-tab-btn {
    border: 1px solid #D2E5EE;
    background: #ffffff;
    color: #5F7A91;
    font-size: 11.5px;
    font-weight: 700;
    padding: 5px 12px;
    border-radius: 16px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.layer-tab-btn.active {
    background: #126782;
    border-color: #126782;
    color: #ffffff;
    box-shadow: 0 2px 6px rgba(18, 103, 130, 0.3);
}

.osm-viewport-container {
    position: relative;
    height: 480px;
    background: #D2E5EE;
    overflow: hidden;
}

.osm-engine-badge {
    position: absolute;
    top: 10px;
    left: 10px;
    z-index: 10;
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid #D2E5EE;
    font-size: 11px;
    font-weight: 700;
    color: #17324D;
    padding: 4px 10px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 6px;
    backdrop-filter: blur(6px);
}

.dot-green-live {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #17BEBB;
}

.map-header-title {
    display: flex;
    align-items: center;
    font-size: 13px;
    font-weight: 700;
    color: #17324D;
}

.btn-clear-pins-header {
    height: 28px;
    padding: 0 10px;
    border-radius: 8px;
    border: 1px solid #FECACA;
    background: #FEF2F2;
    color: #DC2626;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-clear-pins-header:hover {
    background: #DC2626;
    color: #ffffff;
    border-color: #DC2626;
}

.map-header-tools {
    display: flex;
    align-items: center;
    gap: 6px;
}

.btn-tool-osm-header {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    border: 1px solid #D2E5EE;
    background: #ffffff;
    color: #3C5972;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 15px;
    transition: all 0.2s ease;
}

.btn-tool-osm-header:hover {
    background: #126782;
    color: #ffffff;
    border-color: #126782;
}

.real-leaflet-map {
    width: 100%;
    height: 480px;
    z-index: 1;
}

:deep(.custom-poi-marker) {
    background: transparent;
    border: none;
}

:deep(.poi-pin-circle) {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #111827; /* Mặc định màu đen */
    color: #ffffff;
    border: 2px solid #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 800;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.45);
    transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
    cursor: pointer;
}

:deep(.poi-pin-circle.default-black) {
    background: #111827 !important;
    border-color: #ffffff !important;
    color: #ffffff !important;
}

:deep(.poi-pin-circle.in-planner) {
    background: #10B981 !important; /* Khi thêm địa điểm vào lịch trình AI thì chuyển sang xanh */
    border-color: #ffffff !important;
    color: #ffffff !important;
    box-shadow: 0 4px 14px rgba(16, 185, 129, 0.75) !important;
}

:deep(.poi-pin-circle:hover),
:deep(.poi-pin-circle.active) {
    transform: scale(1.28);
    z-index: 1000 !important;
}

:deep(.poi-pin-circle.default-black:hover),
:deep(.poi-pin-circle.default-black.active) {
    background: #000000 !important;
    border-color: #f59e0b !important;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.6) !important;
}

:deep(.poi-pin-circle.in-planner:hover),
:deep(.poi-pin-circle.in-planner.active) {
    background: #059669 !important;
    border-color: #a7f3d0 !important;
    box-shadow: 0 5px 16px rgba(16, 185, 129, 0.9) !important;
}

/* Floating Selected POI Popover on Map */
.map-poi-popover-card {
    position: absolute;
    bottom: 14px;
    left: 14px;
    right: 14px;
    background: rgba(255, 255, 255, 0.98);
    border: 1.5px solid #17BEBB;
    border-radius: 18px;
    padding: 14px;
    box-shadow: 0 10px 30px rgba(23, 50, 77, 0.16);
    z-index: 20;
    backdrop-filter: blur(10px);
}

.popover-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
}

.badge-popover-live {
    background: #126782;
    color: #ffffff;
    font-size: 10px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 10px;
}

.badge-popover-tag {
    font-size: 11px;
    font-weight: 700;
    color: #126782;
}

.btn-popover-close {
    background: transparent;
    border: none;
    color: #5F7A91;
    font-size: 18px;
    cursor: pointer;
    padding: 0;
}

.popover-body-flex {
    display: flex;
    gap: 12px;
    margin-bottom: 12px;
}

.popover-thumb-box {
    width: 72px;
    height: 72px;
    border-radius: 12px;
    overflow: hidden;
    flex-shrink: 0;
}

.popover-thumb-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.popover-info-box {
    flex: 1;
}

.popover-title {
    font-size: 14px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 4px;
}

.popover-desc {
    font-size: 11.5px;
    color: #5F7A91;
    line-height: 1.4;
    margin-bottom: 6px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.popover-meta-row {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 11px;
    font-weight: 700;
}

.popover-price {
    color: #17324D;
}

.popover-valhalla {
    color: #126782;
}

.popover-actions-row {
    display: flex;
    align-items: center;
    gap: 8px;
}

.btn-directions-valhalla {
    flex: 1;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #17324D;
    font-size: 11.5px;
    font-weight: 700;
    padding: 7px 10px;
    border-radius: 16px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.btn-directions-valhalla:hover {
    background: #D2E5EE;
    color: #17324D;
}

.btn-popover-add-planner {
    flex: 1;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
    font-size: 11.5px;
    font-weight: 700;
    padding: 7px 10px;
    border-radius: 16px;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 6px rgba(18, 103, 130, 0.32);
    transition: all 0.2s ease;
}

.btn-popover-add-planner:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(18, 103, 130, 0.45);
}

.map-card-footer-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 16px;
    font-size: 11.5px;
    background: #ffffff;
    border-top: 1px solid #D2E5EE;
}

.footer-left-status {
    color: #3C5972;
    display: flex;
    align-items: center;
}

.link-full-map {
    color: #126782;
    font-weight: 700;
    text-decoration: none;
    display: flex;
    align-items: center;
}

/* TSP Algorithm Trigger Box */
.ai-tsp-algo-card {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    border-radius: 16px;
    padding: 18px 20px;
    box-shadow: 0 4px 18px rgba(18, 103, 130, 0.08);
}

.algo-card-inner {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
}

.algo-icon-box {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #126782;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.3);
}

.algo-text-content {
    flex: 1;
    min-width: 180px;
}

.algo-title {
    font-size: 13.5px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 2px;
}

.algo-desc {
    font-size: 11.5px;
    color: #5F7A91;
    line-height: 1.45;
    margin: 0;
}

.btn-run-tsp {
    background: #17324D;
    color: #FFB454;
    font-size: 13px;
    font-weight: 700;
    padding: 10px 18px;
    border-radius: 24px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    box-shadow: 0 4px 14px rgba(23, 50, 77, 0.25);
    transition: all 0.25s ease;
    white-space: nowrap;
}

.btn-run-tsp:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(23, 50, 77, 0.38);
    color: #FFB454;
}

/* ==========================================================================
   RESPONSIVE DESIGN
   ========================================================================== */
@media (max-width: 991.98px) {
    .search-controls-grid {
        grid-template-columns: 1fr;
    }

    .banner-main-title {
        font-size: 20px;
    }

    .explore-top-banner {
        flex-direction: column;
        align-items: flex-start;
    }

    .banner-right-actions {
        width: 100%;
        justify-content: space-between;
    }

    .osm-viewport-container {
        height: 360px;
    }
}

@media (max-width: 575.98px) {
    .location-card-item {
        flex-direction: column;
    }

    .card-thumb-wrap {
        width: 100%;
        height: 180px;
    }
}
</style>
