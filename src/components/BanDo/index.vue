
<template>
    <div class="travel-map-page">

        <!-- HEADER -->
        <header class="map-header">
            <div class="header-title">
                <div class="header-icon">✦</div>

                <div>
                    <h1>Bản đồ du lịch Đà Nẵng</h1>
                    <p>Khám phá và lựa chọn điểm đến yêu thích</p>
                </div>
            </div>

            <div class="header-actions">
                <span class="total-badge">
                    {{ soLuongDaLoc }} địa điểm
                </span>

                <button
                    type="button"
                    class="weather-header-toggle"
                    :class="{ active: !thuGonThoiTiet }"
                    @click="thuGonThoiTiet = !thuGonThoiTiet"
                    title="Bật / tắt dự báo thời tiết Đà Nẵng trên bản đồ"
                >
                    🌤️ {{ thuGonThoiTiet ? 'Hiện thời tiết' : 'Ẩn thời tiết' }}
                </button>

                <button
                    class="refresh-button"
                    @click="taiDanhSachDiaDiem"
                    :disabled="dangTai"
                >
                    ↻ {{ dangTai ? 'Đang tải...' : 'Làm mới' }}
                </button>
            </div>
        </header>

        <!-- ERROR -->
        <div v-if="thongBaoLoi" class="error-message">
            {{ thongBaoLoi }}
        </div>

        <!-- MAIN LAYOUT -->
        <div class="map-layout">

            <!-- SIDEBAR -->
            <aside class="map-sidebar">

                <div class="sidebar-heading">
                    <h2>Khám phá địa điểm</h2>
                    <span class="sidebar-count">{{ soLuongDaLoc }} kết quả</span>
                </div>

                <!-- PLACE LIST -->
                <div class="place-list">

                    <div
                        v-if="dangTai"
                        class="empty-state"
                    >
                        Đang tải danh sách địa điểm...
                    </div>

                    <div
                        v-else-if="diaDiemDaLoc.length === 0"
                        class="empty-state"
                    >
                        Không tìm thấy địa điểm phù hợp.
                    </div>

                    <button
                        v-for="diaDiem in diaDiemDaLoc"
                        :key="diaDiem.ma_dia_diem"
                        type="button"
                        class="place-card"
                        :class="{
                            active: diaDiemDaChon?.ma_dia_diem === diaDiem.ma_dia_diem
                        }"
                        @click="chonDiaDiem(diaDiem)"
                    >

                        <div class="place-thumbnail">
                            <img
                                v-if="diaDiem.hinh_anh"
                                :src="layDuongDanAnh(diaDiem.hinh_anh)"
                                :alt="diaDiem.ten_dia_diem"
                                loading="lazy"
                                @error="$event.target.style.display = 'none'"
                            />

                            <span v-else>📍</span>
                        </div>

                        <div class="place-card-info">

                            <strong>{{ diaDiem.ten_dia_diem }}</strong>

                            <div class="place-badges-row">
                                <span v-if="diaDiem.ten_danh_muc" class="place-category-badge">
                                    {{ diaDiem.ten_danh_muc }}
                                </span>
                                <span v-if="diaDiem.ten_huyen" class="place-district-badge">
                                    {{ diaDiem.ten_huyen }}
                                </span>
                            </div>

                            <span class="place-address">
                                {{ diaDiem.dia_chi }}
                            </span>

                            <span class="place-price">
                                {{ dinhDangGia(diaDiem.gia_tham_khao) }}
                            </span>

                        </div>

                        <span
                            class="category-dot"
                            :style="{
                                background: layMauDanhMuc(diaDiem.ma_danh_muc)
                            }"
                        ></span>

                    </button>

                </div>

                <!-- SELECTED PLACE DETAIL -->
                <div
                    v-if="diaDiemDaChon"
                    class="selected-detail"
                >
                    <div class="detail-heading">
                        <strong>Thông tin địa điểm</strong>

                        <button
                            @click="diaDiemDaChon = null"
                            aria-label="Đóng thông tin"
                        >
                            ×
                        </button>
                    </div>

                    <img
                        v-if="diaDiemDaChon.hinh_anh"
                        :src="layDuongDanAnh(diaDiemDaChon.hinh_anh)"
                        :alt="diaDiemDaChon.ten_dia_diem"
                        class="detail-image"
                        @error="$event.target.style.display = 'none'"
                    />

                    <h3>{{ diaDiemDaChon.ten_dia_diem }}</h3>

                    <p>{{ diaDiemDaChon.mo_ta }}</p>

                    <div v-if="diaDiemDaChon.ten_danh_muc" class="detail-row">
                        <span>Danh mục</span>
                        <strong>{{ diaDiemDaChon.ten_danh_muc }}</strong>
                    </div>

                    <div v-if="diaDiemDaChon.ten_huyen" class="detail-row">
                        <span>Khu vực</span>
                        <strong>{{ diaDiemDaChon.ten_huyen }}</strong>
                    </div>

                    <div class="detail-row">
                        <span>Địa chỉ</span>
                        <strong>{{ diaDiemDaChon.dia_chi }}</strong>
                    </div>

                    <div class="detail-row">
                        <span>Giá tham khảo</span>
                        <strong>{{ dinhDangGia(diaDiemDaChon.gia_tham_khao) }}</strong>
                    </div>

                    <div class="detail-row">
                        <span>Thời lượng</span>
                        <strong>{{ diaDiemDaChon.thoi_luong_tham_quan }} phút</strong>
                    </div>

                    <div class="detail-row">
                        <span>Giờ hoạt động</span>
                        <strong>
                            {{ dinhDangGio(diaDiemDaChon.gio_mo_cua) }}
                            -
                            {{ dinhDangGio(diaDiemDaChon.gio_dong_cua) }}
                        </strong>
                    </div>

                    <div v-if="diaDiemDaChon.link_dat_phong" class="mt-3 pt-2 border-top">
                        <a 
                            :href="diaDiemDaChon.link_dat_phong" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            class="btn btn-sm btn-primary w-100 text-white rounded-pill d-flex align-items-center justify-content-center gap-1 font-12 py-2 text-decoration-none shadow-sm"
                        >
                            <i class="bx bx-hotel"></i>
                            <span>Truy cập & Đặt phòng</span>
                            <i class="bx bx-link-external font-11"></i>
                        </a>
                    </div>
                </div>

            </aside>

            <!-- MAP -->
            <main class="map-main">

                <!-- THANH BỘ LỌC NẰM NGANG TRÊN BẢN ĐỒ -->
                <div class="map-filter-bar">
                    <!-- TÌM KIẾM ĐỊA ĐIỂM DU LỊCH (DATABASE) -->
                    <div class="filter-search-box">
                        <span class="search-icon">⌕</span>
                        <input
                            v-model="tuKhoaTimKiem"
                            type="text"
                            placeholder="Tìm tên điểm du lịch..."
                        />
                        <button
                            v-if="tuKhoaTimKiem"
                            type="button"
                            class="clear-text-btn"
                            @click="tuKhoaTimKiem = ''"
                            title="Xóa tìm kiếm"
                        >
                            ×
                        </button>
                    </div>

                    <!-- TÌM KIẾM ĐỊA CHỈ & SỐ NHÀ THÔNG MINH (GEOAPIFY) -->
                    <GeoapifySearch @select="chonDiaChi" />

                    <!-- DANH MỤC -->
                    <div class="filter-select-wrapper">
                        <select v-model="danhMucDaChon" class="filter-select">
                            <option value="all">Tất cả danh mục ({{ tongSoDiaDiem }})</option>
                            <option
                                v-for="danhMuc in danhMucHienThi"
                                :key="danhMuc.ma_danh_muc"
                                :value="String(danhMuc.ma_danh_muc)"
                            >
                                {{ danhMuc.ten_danh_muc }}
                            </option>
                        </select>
                    </div>

                    <!-- QUẬN HUYỆN -->
                    <div class="filter-select-wrapper">
                        <select v-model="khuVucDaChon" class="filter-select">
                            <option value="all">Tất cả khu vực / quận huyện</option>
                            <option
                                v-for="khuVuc in khuVucHienThi"
                                :key="khuVuc.ma_huyen || khuVuc.ten_huyen"
                                :value="String(khuVuc.ma_huyen || khuVuc.ten_huyen)"
                            >
                                {{ khuVuc.ten_huyen }}
                            </option>
                        </select>
                    </div>

                    <!-- XÓA BỘ LỌC -->
                    <button
                        type="button"
                        class="clear-filter-btn"
                        @click="xoaBoLoc"
                        :class="{ active: dangCoBoLoc }"
                        title="Xóa bộ lọc về mặc định"
                    >
                        ↺ Xóa bộ lọc
                    </button>
                </div>

                <div class="map-viewport">
                    <div
                        ref="khungBanDo"
                        class="map-container"
                    ></div>

                    <!-- FLOATING WEATHER OVERLAY TRÊN BẢN ĐỒ -->
                    <aside
                        class="map-weather-floating"
                        :class="{ 'is-collapsed': thuGonThoiTiet }"
                        @mousedown.stop
                        @wheel.stop
                        @touchstart.stop
                        @dblclick.stop
                    >
                        <!-- Nút mini khi thu nhỏ -->
                        <button
                            v-if="thuGonThoiTiet"
                            type="button"
                            class="weather-mini-pill"
                            @click="thuGonThoiTiet = false"
                            title="Mở dự báo thời tiết Đà Nẵng"
                        >
                            <span class="mini-icon">🌤️</span>
                            <span class="mini-text">Thời tiết Đà Nẵng</span>
                            <span class="mini-action">Xem ▾</span>
                        </button>

                        <!-- Card mở rộng hiển thị ThoiTietWidget -->
                        <div v-else class="weather-expanded-card">
                            <div class="weather-card-topbar">
                                <div class="topbar-left">
                                    <span class="weather-pulse-dot"></span>
                                    <span class="topbar-label">Dự Báo Khí Tượng Đà Nẵng</span>
                                </div>
                                <button
                                    type="button"
                                    class="weather-hide-btn"
                                    @click="thuGonThoiTiet = true"
                                    title="Thu nhỏ thời tiết"
                                >
                                    ✕ Thu nhỏ
                                </button>
                            </div>
                            <div class="weather-widget-wrapper">
                                <ThoiTietWidget />
                            </div>
                        </div>
                    </aside>
                </div>

                <div class="map-footer">
                    <span>
                        {{ soLuongDaLoc }} địa điểm đang hiển thị
                    </span>

                    <span class="map-status">
                        <i></i>
                        Bản đồ OpenFreeMap
                    </span>
                </div>

            </main>

        </div>
    </div>
</template>

<script>
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { maplibreGL } from '@maplibre/maplibre-gl-leaflet';
import { setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';

setWorkerUrl(workerUrl);

import api from '../../axios';
import ThoiTietWidget from '../ThoiTiet/index.vue';
import GeoapifySearch from './GeoapifySearch/index.vue';

export default {
    name: 'BanDoDuLichComponent',
    components: {
        ThoiTietWidget,
        GeoapifySearch
    },
    data() {
        return {
            danhSachDiaDiem: [],
            danhSachDanhMuc: [],
            danhSachKhuVuc: [],
            dangTai: false,
            thongBaoLoi: '',
            tuKhoaTimKiem: '',
            khuVucDaChon: 'all',
            danhMucDaChon: 'all',
            diaDiemDaChon: null,
            thuGonThoiTiet: false,
            banDo: null,
            lopDiemDanhDau: null,
            banDoDiemTheoMa: new Map(),
            diaChiMarker: null,
            kenhDongBo: null,
            mauDiemDanhDau: [
                '#126782',
                '#17BEBB',
                '#F59E0B',
                '#8B5CF6',
                '#EF4444',
                '#0EA5E9',
                '#22C55E',
                '#EC4899',
                '#D97706',
                '#2563EB'
            ]
        };
    },
    computed: {
        danhMucHienThi() {
            if (this.danhSachDanhMuc && this.danhSachDanhMuc.length > 0) {
                return this.danhSachDanhMuc;
            }

            const bangTam = new Map();
            this.danhSachDiaDiem.forEach(diaDiem => {
                const maDanhMuc = diaDiem.ma_danh_muc;
                if (maDanhMuc && !bangTam.has(String(maDanhMuc))) {
                    bangTam.set(String(maDanhMuc), {
                        ma_danh_muc: maDanhMuc,
                        ten_danh_muc: diaDiem.ten_danh_muc || `Danh mục ${maDanhMuc}`,
                        bieu_tuong: diaDiem.bieu_tuong || 'fa-map-pin'
                    });
                }
            });

            return Array.from(bangTam.values()).sort((a, b) =>
                String(a.ma_danh_muc).localeCompare(String(b.ma_danh_muc), undefined, { numeric: true })
            );
        },
        khuVucHienThi() {
            if (this.danhSachKhuVuc && this.danhSachKhuVuc.length > 0) {
                return this.danhSachKhuVuc;
            }

            const bangTam = new Map();
            this.danhSachDiaDiem.forEach(diaDiem => {
                if (diaDiem.ten_huyen && !bangTam.has(diaDiem.ten_huyen)) {
                    bangTam.set(diaDiem.ten_huyen, {
                        ma_huyen: diaDiem.ma_huyen || diaDiem.ten_huyen,
                        ten_huyen: diaDiem.ten_huyen
                    });
                }
            });

            if (bangTam.size > 0) {
                return Array.from(bangTam.values());
            }

            return [
                { ma_huyen: '490', ten_huyen: 'Quận Hải Châu' },
                { ma_huyen: '491', ten_huyen: 'Quận Thanh Khê' },
                { ma_huyen: '492', ten_huyen: 'Quận Sơn Trà' },
                { ma_huyen: '493', ten_huyen: 'Quận Ngũ Hành Sơn' },
                { ma_huyen: '494', ten_huyen: 'Quận Liên Chiểu' },
                { ma_huyen: '495', ten_huyen: 'Quận Cẩm Lệ' },
                { ma_huyen: '497', ten_huyen: 'Huyện Hòa Vang' },
                { ma_huyen: '503', ten_huyen: 'Thành phố Hội An' }
            ];
        },
        diaDiemDaLoc() {
            const tuKhoa = this.tuKhoaTimKiem.trim().toLocaleLowerCase('vi');

            return this.danhSachDiaDiem.filter(diaDiem => {
                const khopTimKiem = !tuKhoa || [
                    diaDiem.ten_dia_diem,
                    diaDiem.mo_ta,
                    diaDiem.dia_chi,
                    diaDiem.ten_danh_muc,
                    diaDiem.ten_huyen,
                    diaDiem.ten_xa
                ].some(giaTri =>
                    String(giaTri || '')
                        .toLocaleLowerCase('vi')
                        .includes(tuKhoa)
                );

                const khopDanhMuc =
                    this.danhMucDaChon === 'all' ||
                    String(diaDiem.ma_danh_muc) === String(this.danhMucDaChon);

                let khopKhuVuc = true;
                if (this.khuVucDaChon && this.khuVucDaChon !== 'all') {
                    const giaTriKhuVuc = String(this.khuVucDaChon).trim().toLocaleLowerCase('vi');
                    const khuVucTimThay = this.khuVucHienThi.find(
                        kv => String(kv.ma_huyen).trim().toLocaleLowerCase('vi') === giaTriKhuVuc ||
                             kv.ten_huyen?.trim().toLocaleLowerCase('vi') === giaTriKhuVuc
                    );
                    const tenMucTieu = khuVucTimThay?.ten_huyen?.toLocaleLowerCase('vi') || giaTriKhuVuc;
                    const tenRutGon = tenMucTieu.replace(/^(quận|huyện|thành phố|tp\.?)\s+/i, '');

                    khopKhuVuc = (diaDiem.ma_huyen && String(diaDiem.ma_huyen).trim().toLocaleLowerCase('vi') === giaTriKhuVuc) ||
                                  (diaDiem.ten_huyen && diaDiem.ten_huyen.toLocaleLowerCase('vi') === tenMucTieu) ||
                                  (diaDiem.ten_huyen && diaDiem.ten_huyen.toLocaleLowerCase('vi').replace(/^(quận|huyện|thành phố|tp\.?)\s+/i, '') === tenRutGon) ||
                                  (diaDiem.dia_chi && diaDiem.dia_chi.toLocaleLowerCase('vi').includes(tenRutGon));
                }

                return khopTimKiem && khopDanhMuc && khopKhuVuc;
            });
        },
        tongSoDiaDiem() {
            return this.danhSachDiaDiem.length;
        },
        soLuongDaLoc() {
            return this.diaDiemDaLoc.length;
        },
        dangCoBoLoc() {
            return Boolean(
                this.tuKhoaTimKiem.trim() ||
                this.danhMucDaChon !== 'all' ||
                this.khuVucDaChon !== 'all'
            );
        }
    },
    watch: {
        diaDiemDaLoc() {
            this.hienThiCacDiem();

            if (
                this.diaDiemDaChon &&
                !this.diaDiemDaLoc.some(
                    diaDiem => diaDiem.ma_dia_diem === this.diaDiemDaChon.ma_dia_diem
                )
            ) {
                this.diaDiemDaChon = null;
            }
        }
    },
    async mounted() {
        await this.$nextTick();

        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            this.thuGonThoiTiet = true;
        }

        this.khoiTaoBanDo();
        await this.taiDanhSachDiaDiem();

        try {
            if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
                this.kenhDongBo = new BroadcastChannel('diadiem_channel');
                this.kenhDongBo.onmessage = (suKien) => {
                    if (suKien.data?.action === 'reload' || suKien.data?.type === 'place_updated') {
                        this.taiDanhSachDiaDiem();
                    }
                };
            }
        } catch (loi) {
            console.warn('BroadcastChannel not supported', loi);
        }

        if (typeof window !== 'undefined') {
            window.addEventListener('storage', this.xuLyCapNhatBenNgoai);
            window.addEventListener('diadiem-updated', this.xuLyCapNhatBenNgoai);
        }
    },
    beforeUnmount() {
        if (this.kenhDongBo) {
            this.kenhDongBo.close();
            this.kenhDongBo = null;
        }

        if (typeof window !== 'undefined') {
            window.removeEventListener('storage', this.xuLyCapNhatBenNgoai);
            window.removeEventListener('diadiem-updated', this.xuLyCapNhatBenNgoai);
        }

        if (this.banDo) {
            this.banDo.remove();
            this.banDo = null;
            this.lopDiemDanhDau = null;
            this.banDoDiemTheoMa.clear();
        }
    },
    methods: {
        layMauDanhMuc(maDanhMuc) {
            return this.mauDiemDanhDau[
                Math.abs(Number(maDanhMuc) || 0) % this.mauDiemDanhDau.length
            ];
        },
        layDuongDanAnh(duongDan) {
            if (!duongDan) return '';
            if (/^(https?:|\/\/|data:)/i.test(duongDan)) return duongDan;
            const diaChiApi = String(api.defaults.baseURL || import.meta.env.VITE_API_BASE_URL || '');
            const gocSach = diaChiApi.replace(/\/+$/, '');
            const duongDanSach = String(duongDan).replace(/^\/+/, '');
            return `${gocSach}/${duongDanSach}`;
        },
        dinhDangGia(gia) {
            const giaTri = Number(gia || 0);
            if (giaTri === 0) return 'Miễn phí';
            return giaTri.toLocaleString('vi-VN') + ' đ';
        },
        dinhDangGio(thoiGian) {
            return thoiGian ? String(thoiGian).slice(0, 5) : '--:--';
        },
        taoNoiDungPopup(diaDiem) {
            const khungPopup = document.createElement('div');
            khungPopup.className = 'place-popup';

            const duongDanAnh = this.layDuongDanAnh(diaDiem.hinh_anh);
            if (duongDanAnh) {
                const hinhAnh = document.createElement('img');
                hinhAnh.src = duongDanAnh;
                hinhAnh.alt = diaDiem.ten_dia_diem || 'Địa điểm';
                hinhAnh.className = 'popup-image';
                hinhAnh.loading = 'lazy';
                hinhAnh.onerror = () => hinhAnh.remove();
                khungPopup.appendChild(hinhAnh);
            }

            const tieuDe = document.createElement('h3');
            tieuDe.textContent = diaDiem.ten_dia_diem;
            khungPopup.appendChild(tieuDe);

            if (diaDiem.ten_danh_muc) {
                const nhanDanhMuc = document.createElement('span');
                nhanDanhMuc.className = 'popup-category-badge';
                nhanDanhMuc.textContent = diaDiem.ten_danh_muc;
                khungPopup.appendChild(nhanDanhMuc);
            }

            if (diaDiem.ten_huyen) {
                const nhanKhuVuc = document.createElement('span');
                nhanKhuVuc.className = 'popup-district-badge';
                nhanKhuVuc.textContent = diaDiem.ten_huyen;
                khungPopup.appendChild(nhanKhuVuc);
            }

            const diaChiEl = document.createElement('p');
            diaChiEl.textContent = diaDiem.dia_chi || 'Chưa có địa chỉ';
            khungPopup.appendChild(diaChiEl);

            const giaEl = document.createElement('p');
            giaEl.textContent = 'Giá: ' + this.dinhDangGia(diaDiem.gia_tham_khao);
            khungPopup.appendChild(giaEl);

            const gioMoCuaEl = document.createElement('p');
            gioMoCuaEl.textContent =
                `Giờ mở cửa: ${this.dinhDangGio(diaDiem.gio_mo_cua)} - ${this.dinhDangGio(diaDiem.gio_dong_cua)}`;
            khungPopup.appendChild(gioMoCuaEl);

            if (diaDiem.link_dat_phong) {
                const nutDatPhong = document.createElement('a');
                nutDatPhong.href = diaDiem.link_dat_phong;
                nutDatPhong.target = '_blank';
                nutDatPhong.rel = 'noopener noreferrer';
                nutDatPhong.style.cssText = 'display: block; margin-top: 6px; padding: 4px 8px; background: #0284C7; color: #fff; text-align: center; border-radius: 6px; text-decoration: none; font-size: 11px; font-weight: 600;';
                nutDatPhong.innerHTML = '🏨 Đặt phòng / Xem khách sạn ↗';
                khungPopup.appendChild(nutDatPhong);
            }

            return khungPopup;
        },
        khoiTaoBanDo() {
            if (!this.$refs.khungBanDo || this.banDo) return;

            this.banDo = L.map(this.$refs.khungBanDo, {
                zoomControl: true
            }).setView([16.0778, 108.2241], 12);

            maplibreGL({
                style: 'https://tiles.openfreemap.org/styles/liberty'
            }).addTo(this.banDo);

            setTimeout(() => {
                if (this.banDo) this.banDo.invalidateSize();
            }, 250);

            this.lopDiemDanhDau = L.layerGroup().addTo(this.banDo);
        },
        hienThiCacDiem() {
            if (!this.banDo || !this.lopDiemDanhDau) return;

            this.lopDiemDanhDau.clearLayers();
            this.banDoDiemTheoMa.clear();

            const demToaDo = new Map();
            this.diaDiemDaLoc.forEach(diaDiem => {
                const khoa = `${Number(diaDiem.vi_do).toFixed(5)},${Number(diaDiem.kinh_do).toFixed(5)}`;
                demToaDo.set(khoa, (demToaDo.get(khoa) || 0) + 1);
            });

            const chiSoToaDo = new Map();

            this.diaDiemDaLoc.forEach(diaDiem => {
                let viDo = Number(diaDiem.vi_do);
                let kinhDo = Number(diaDiem.kinh_do);
                const khoa = `${viDo.toFixed(5)},${kinhDo.toFixed(5)}`;
                const tongTaiToaDo = demToaDo.get(khoa) || 1;

                if (tongTaiToaDo > 1) {
                    const chiSo = chiSoToaDo.get(khoa) || 0;
                    chiSoToaDo.set(khoa, chiSo + 1);
                    const goc = (chiSo * (2 * Math.PI)) / tongTaiToaDo;
                    const khoangCachLech = 0.00035;
                    viDo += khoangCachLech * Math.cos(goc);
                    kinhDo += khoangCachLech * Math.sin(goc);
                }

                const diemDanhDau = L.circleMarker(
                    [viDo, kinhDo],
                    {
                        radius: 9,
                        color: this.layMauDanhMuc(diaDiem.ma_danh_muc),
                        weight: 2,
                        fillColor: this.layMauDanhMuc(diaDiem.ma_danh_muc),
                        fillOpacity: 0.9
                    }
                );

                diemDanhDau.bindPopup(
                    this.taoNoiDungPopup(diaDiem),
                    {
                        maxWidth: 280,
                        minWidth: 210
                    }
                );

                diemDanhDau.on('click', () => {
                    this.diaDiemDaChon = diaDiem;
                });

                diemDanhDau.addTo(this.lopDiemDanhDau);

                this.banDoDiemTheoMa.set(
                    String(diaDiem.ma_dia_diem),
                    diemDanhDau
                );
            });
        },
        canChinhKhungBanDo(danhSach = this.diaDiemDaLoc) {
            if (!this.banDo || !danhSach.length) return;

            const vungBao = danhSach.map(diaDiem => [
                Number(diaDiem.vi_do),
                Number(diaDiem.kinh_do)
            ]);

            if (vungBao.length > 1) {
                this.banDo.fitBounds(vungBao, {
                    padding: [40, 40],
                    maxZoom: 12
                });
            } else {
                this.banDo.setView(vungBao[0], 14);
            }
        },
        chonDiaDiem(diaDiem) {
            this.diaDiemDaChon = diaDiem;

            const diemDanhDau = this.banDoDiemTheoMa.get(
                String(diaDiem.ma_dia_diem)
            );

            if (!diemDanhDau || !this.banDo) return;

            const viDo = Number(diaDiem.vi_do);
            const kinhDo = Number(diaDiem.kinh_do);

            this.banDo.flyTo(
                [viDo, kinhDo],
                Math.max(this.banDo.getZoom(), 14),
                {
                    duration: 0.7
                }
            );

            diemDanhDau.openPopup();
        },
        xoaBoLoc() {
            this.tuKhoaTimKiem = '';
            this.khuVucDaChon = 'all';
            this.danhMucDaChon = 'all';
            this.diaDiemDaChon = null;
        },
        chonDiaChi(muc) {
            if (!this.banDo) return;

            const viDo = Number(muc.lat);
            const kinhDo = Number(muc.lon);

            if (!Number.isFinite(viDo) || !Number.isFinite(kinhDo)) {
                return;
            }

            this.banDo.flyTo([viDo, kinhDo], 17, {
                duration: 1.2
            });

            if (this.diaChiMarker) {
                this.banDo.removeLayer(this.diaChiMarker);
                this.diaChiMarker = null;
            }

            const bieuTuongGhim = L.divIcon({
                className: 'geoapify-search-pin',
                html: `<div style="background-color: #EF4444; color: #FFFFFF; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; border: 3px solid #FFFFFF; box-shadow: 0 4px 12px rgba(239,68,68,0.45);"><i class='bx bxs-map-pin'></i></div>`,
                iconSize: [34, 34],
                iconAnchor: [17, 34],
                popupAnchor: [0, -32]
            });

            this.diaChiMarker = L.marker([viDo, kinhDo], { icon: bieuTuongGhim }).addTo(this.banDo);

            const noiDungPopup = document.createElement('div');
            noiDungPopup.className = 'geoapify-popup-card';
            noiDungPopup.innerHTML = `
                <div style="font-size: 12px; line-height: 1.4; min-width: 190px;">
                    <div style="font-weight: 700; color: #17324D; font-size: 13px; margin-bottom: 3px;">
                        📍 ${muc.label}
                    </div>
                    ${muc.housenumber ? `<div style="color: #166534; font-size: 11px; font-weight: 600;">Số nhà: ${muc.housenumber}</div>` : ''}
                    ${muc.street ? `<div style="color: #0369A1; font-size: 11px;">Tuyến đường: ${muc.street}</div>` : ''}
                    <div style="font-size: 10px; color: #64748B; margin-top: 4px; font-family: monospace;">
                        Tọa độ: ${viDo.toFixed(5)}, ${kinhDo.toFixed(5)}
                    </div>
                </div>
            `;

            this.diaChiMarker.bindPopup(noiDungPopup).openPopup();
        },
        async taiDanhSachDiaDiem() {
            if (this.dangTai) return;

            this.dangTai = true;
            this.thongBaoLoi = '';

            try {
                const phanHoi = await api.get('/api/ban-do/get-data');

                const ketQua = phanHoi.data;

                if (!ketQua.success || !Array.isArray(ketQua.data)) {
                    throw new Error('Dữ liệu API không hợp lệ.');
                }

                if (Array.isArray(ketQua.danh_muc)) {
                    this.danhSachDanhMuc = ketQua.danh_muc;
                }

                if (Array.isArray(ketQua.quan_huyen)) {
                    this.danhSachKhuVuc = ketQua.quan_huyen;
                }

                this.danhSachDiaDiem = ketQua.data.filter(diaDiem => {
                    if (
                        diaDiem.vi_do === null ||
                        diaDiem.kinh_do === null ||
                        diaDiem.vi_do === '' ||
                        diaDiem.kinh_do === ''
                    ) return false;

                    const viDo = Number(diaDiem.vi_do);
                    const kinhDo = Number(diaDiem.kinh_do);

                    return (
                        Number.isFinite(viDo) &&
                        Number.isFinite(kinhDo) &&
                        viDo >= -90 &&
                        viDo <= 90 &&
                        kinhDo >= -180 &&
                        kinhDo <= 180
                    );
                });

                this.diaDiemDaChon = null;

                await this.$nextTick();

                this.hienThiCacDiem();
                this.canChinhKhungBanDo(this.danhSachDiaDiem);

                if (this.banDo) {
                    this.banDo.invalidateSize();
                }
            } catch (loi) {
                console.error('Lỗi tải địa điểm:', loi);

                this.thongBaoLoi =
                    loi.response?.data?.message ||
                    loi.message ||
                    'Không thể kết nối đến máy chủ.';
            } finally {
                this.dangTai = false;
            }
        },
        xuLyCapNhatBenNgoai(suKien) {
            if (suKien?.key === 'diadiem_updated' || suKien?.action === 'reload' || suKien?.type === 'diadiem-updated') {
                this.taiDanhSachDiaDiem();
            }
        }
    }
};
</script>

<style scoped>
.travel-map-page {
    height: calc(100vh - 16px);
    min-height: 620px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 16px;
    box-sizing: border-box;
    background: #f5fafb;
    color: #243746;
    font-family: inherit;
}

/* HEADER */

.map-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-shrink: 0;
}

.header-title {
    display: flex;
    align-items: center;
    gap: 12px;
}

.header-icon {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    background: #126782;
    color: white;
    border-radius: 12px;
    font-size: 23px;
}

.header-title h1 {
    margin: 0;
    font-size: 21px;
    font-weight: 700;
    color: #126782;
}

.header-title p {
    margin: 5px 0 0;
    font-size: 13px;
    color: #78909c;
}

.header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.total-badge {
    background: #e0f5f3;
    color: #087e79;
    padding: 9px 13px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
}

.refresh-button {
    background: #126782;
    color: white;
    border: none;
    border-radius: 9px;
    padding: 10px 15px;
    cursor: pointer;
}

.refresh-button:hover {
    background: #17a9a5;
}

.refresh-button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

/* MAIN */

.map-layout {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: 340px minmax(0, 1fr);
    gap: 14px;
}

/* SIDEBAR */

.map-sidebar {
    display: flex;
    flex-direction: column;
    min-height: 0;
    background: white;
    border: 1px solid #e4edf0;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 3px 15px rgba(18, 103, 130, 0.04);
}

.sidebar-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 16px;
    border-bottom: 1px solid #edf2f4;
    background: #fbfdfd;
}

.sidebar-heading h2 {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
    color: #126782;
}

.sidebar-count {
    font-size: 11px;
    font-weight: 600;
    color: #0b938a;
    background: #e6f7f6;
    padding: 3px 10px;
    border-radius: 12px;
}

/* PLACE LIST */

.place-list {
    flex: 1;
    min-height: 100px;
    overflow-y: auto;
    padding: 9px;
}

.place-card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    margin-bottom: 7px;
    background: white;
    border: 1px solid #edf2f4;
    border-radius: 10px;
    text-align: left;
    cursor: pointer;
    transition: 0.2s;
}

.place-card:hover,
.place-card.active {
    border-color: #17bebb;
    background: #f0fbfa;
}

.place-thumbnail {
    width: 65px;
    height: 65px;
    flex-shrink: 0;
    overflow: hidden;
    border-radius: 8px;
    background: #e3f2f2;
    display: grid;
    place-items: center;
}

.place-thumbnail img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.place-card-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.place-card-info strong {
    font-size: 12px;
    color: #245265;
    line-height: 1.4;
}

.place-badges-row {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    align-items: center;
}

.place-category-badge {
    display: inline-block;
    align-self: flex-start;
    font-size: 10px;
    font-weight: 600;
    color: #126782;
    background: #e6f4f8;
    padding: 2px 8px;
    border-radius: 12px;
    border: 1px solid rgba(18, 103, 130, 0.2);
}

.place-district-badge {
    display: inline-block;
    align-self: flex-start;
    font-size: 10px;
    font-weight: 500;
    color: #4b6b7a;
    background: #edf3f5;
    padding: 2px 7px;
    border-radius: 12px;
    border: 1px solid rgba(75, 107, 122, 0.2);
}

.place-address {
    font-size: 10px;
    color: #81929b;
    line-height: 1.4;
}

.place-price {
    font-size: 11px;
    font-weight: 600;
    color: #0b938a;
}

.category-dot {
    width: 9px;
    height: 9px;
    flex-shrink: 0;
    border-radius: 50%;
}

.empty-state {
    padding: 25px 12px;
    text-align: center;
    color: #8b9ba3;
    font-size: 12px;
}

/* SELECTED DETAIL */

.selected-detail {
    padding: 13px;
    border-top: 1px solid #e8eff1;
    max-height: 43%;
    overflow-y: auto;
    background: #f9fcfc;
}

.detail-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}

.detail-heading strong {
    color: #126782;
    font-size: 13px;
}

.detail-heading button {
    border: none;
    background: transparent;
    color: #78909c;
    font-size: 22px;
    cursor: pointer;
}

.detail-image {
    width: 100%;
    height: 125px;
    object-fit: cover;
    border-radius: 8px;
}

.selected-detail h3 {
    font-size: 14px;
    color: #126782;
    margin: 10px 0 6px;
}

.selected-detail > p {
    font-size: 11px;
    line-height: 1.6;
    color: #64748b;
}

.detail-row {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    padding: 6px 0;
    border-top: 1px solid #e8eff1;
    font-size: 10px;
}

.detail-row span {
    color: #78909c;
}

.detail-row strong {
    color: #334155;
    text-align: right;
}

/* MAP */

.map-main {
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    background: white;
    border: 1px solid #e4edf0;
    border-radius: 14px;
    padding: 12px;
    overflow: hidden;
}

/* THANH LỌC NẰM NGANG TRÊN BẢN ĐỒ */
.map-filter-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 2px 2px 12px;
    flex-wrap: wrap;
}

.filter-search-box {
    flex: 1 1 230px;
    min-width: 190px;
    display: flex;
    align-items: center;
    gap: 8px;
    background: #f8fbfb;
    border: 1px solid #dce8eb;
    border-radius: 9px;
    padding: 0 11px;
    height: 38px;
    transition: all 0.2s ease;
}

.filter-search-box:focus-within {
    border-color: #17bebb;
    background: white;
    box-shadow: 0 0 0 3px rgba(23, 190, 187, 0.12);
}

.filter-search-box .search-icon {
    color: #126782;
    font-size: 20px;
    line-height: 1;
}

.filter-search-box input {
    border: none;
    outline: none;
    background: transparent;
    width: 100%;
    min-width: 0;
    font-size: 12px;
    color: #334155;
}

.filter-search-box input::placeholder {
    color: #94a3b8;
}

.clear-text-btn {
    border: none;
    background: #e2e8f0;
    color: #64748b;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 13px;
    cursor: pointer;
    line-height: 1;
    padding: 0;
    transition: 0.15s;
}

.clear-text-btn:hover {
    background: #cbd5e1;
    color: #1e293b;
}

.filter-select-wrapper {
    flex: 0 1 210px;
    min-width: 165px;
}

.filter-select {
    width: 100%;
    height: 38px;
    padding: 0 10px;
    background: #f8fbfb;
    border: 1px solid #dce8eb;
    border-radius: 9px;
    outline: none;
    font-size: 12px;
    color: #334155;
    cursor: pointer;
    transition: all 0.2s ease;
}

.filter-select:focus {
    border-color: #17bebb;
    background: white;
    box-shadow: 0 0 0 3px rgba(23, 190, 187, 0.12);
}

.clear-filter-btn {
    height: 38px;
    padding: 0 13px;
    background: #f8fbfb;
    border: 1px solid #dce8eb;
    border-radius: 9px;
    color: #64748b;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    transition: all 0.2s ease;
}

.clear-filter-btn:hover {
    background: #fee2e2;
    border-color: #fecaca;
    color: #b91c1c;
}

.clear-filter-btn.active {
    background: #fef2f2;
    border-color: #fca5a5;
    color: #dc2626;
    font-weight: 600;
}

.map-status {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #087e79 !important;
    background: #e5f7f5;
    padding: 7px 10px;
    border-radius: 20px;
}

.map-status i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #17bebb;
}

.map-viewport {
    position: relative;
    flex: 1;
    min-height: 300px;
    width: 100%;
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

.map-container {
    flex: 1;
    width: 100%;
    height: 100%;
    border-radius: 12px;
    overflow: hidden;
    z-index: 0;
}

/* FLOATING WEATHER OVERLAY */
.map-weather-floating {
    position: absolute;
    top: 12px;
    right: 12px;
    z-index: 800;
    max-width: 380px;
    pointer-events: auto;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.weather-header-toggle {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #f0fafb;
    color: #126782;
    border: 1px solid #ccebe8;
    border-radius: 9px;
    padding: 9px 13px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
}

.weather-header-toggle:hover {
    background: #e0f5f3;
    border-color: #17bebb;
    color: #0c566d;
}

.weather-header-toggle.active {
    background: #126782;
    color: #ffffff;
    border-color: #126782;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.25);
}

.weather-mini-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 14px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(23, 190, 187, 0.4);
    border-radius: 30px;
    color: #126782;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 4px 18px rgba(18, 103, 130, 0.16);
    transition: all 0.25s ease;
}

.weather-mini-pill:hover {
    background: #ffffff;
    border-color: #17bebb;
    transform: translateY(-2px);
    box-shadow: 0 6px 22px rgba(23, 190, 187, 0.28);
}

.mini-icon {
    font-size: 16px;
}

.mini-text {
    font-size: 12px;
    color: #126782;
    font-weight: 600;
}

.mini-action {
    background: #e6f7f6;
    color: #0b938a;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 700;
}

.weather-expanded-card {
    width: 360px;
    max-width: calc(100vw - 40px);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-radius: 16px;
    border: 1px solid rgba(23, 190, 187, 0.35);
    box-shadow: 0 12px 35px rgba(18, 103, 130, 0.18), 0 2px 6px rgba(0, 0, 0, 0.04);
    overflow: hidden;
    animation: weatherSlideIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes weatherSlideIn {
    from {
        opacity: 0;
        transform: translateY(-10px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.weather-card-topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    background: linear-gradient(135deg, #126782, #17bebb);
    color: white;
}

.topbar-left {
    display: flex;
    align-items: center;
    gap: 7px;
}

.weather-pulse-dot {
    width: 7px;
    height: 7px;
    background: #4ade80;
    border-radius: 50%;
    box-shadow: 0 0 6px #4ade80;
    display: inline-block;
    animation: weatherPulse 2s infinite;
}

@keyframes weatherPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.45; transform: scale(0.85); }
}

.topbar-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
}

.weather-hide-btn {
    background: rgba(255, 255, 255, 0.2);
    border: none;
    color: white;
    padding: 3px 8px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s ease;
}

.weather-hide-btn:hover {
    background: rgba(255, 255, 255, 0.35);
}

.weather-widget-wrapper {
    max-height: 480px;
    overflow-y: auto;
}

.weather-widget-wrapper :deep(.weather-card) {
    border: none !important;
    background: transparent !important;
    padding: 10px 14px 14px !important;
    border-radius: 0 !important;
}

.weather-widget-wrapper :deep(.weather-heading) {
    margin-bottom: 6px;
}

.weather-widget-wrapper :deep(.weather-heading strong) {
    font-size: 13px;
    color: #126782;
}

.weather-widget-wrapper :deep(.forecast-list) {
    scrollbar-width: thin;
    scrollbar-color: #17bebb #f1f5f9;
}

.weather-widget-wrapper :deep(.forecast-list::-webkit-scrollbar) {
    height: 5px;
}

.weather-widget-wrapper :deep(.forecast-list::-webkit-scrollbar-thumb) {
    background: #17bebb;
    border-radius: 10px;
}

.map-footer {
    display: flex;
    justify-content: space-between;
    padding: 10px 3px 1px;
    font-size: 10px;
    color: #91a2aa;
}

.error-message {
    background: #fff1f0;
    border: 1px solid #fecaca;
    color: #b91c1c;
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 13px;
}

/* LEAFLET POPUP */

:deep(.place-popup) {
    min-width: 200px;
    max-width: 260px;
}

:deep(.popup-image) {
    width: 100%;
    height: 125px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 8px;
}

:deep(.place-popup h3) {
    font-size: 14px;
    color: #126782;
    margin: 0 0 5px;
}

:deep(.popup-category-badge) {
    display: inline-block;
    font-size: 10px;
    font-weight: 600;
    color: #126782;
    background: #e6f4f8;
    padding: 2px 7px;
    border-radius: 10px;
    border: 1px solid rgba(18, 103, 130, 0.2);
    margin-bottom: 6px;
    margin-right: 4px;
}

:deep(.popup-district-badge) {
    display: inline-block;
    font-size: 10px;
    font-weight: 500;
    color: #4b6b7a;
    background: #edf3f5;
    padding: 2px 7px;
    border-radius: 10px;
    border: 1px solid rgba(75, 107, 122, 0.2);
    margin-bottom: 6px;
}

:deep(.place-popup p) {
    font-size: 11px;
    color: #64748b;
    margin: 5px 0;
    line-height: 1.5;
}

/* RESPONSIVE */

@media (max-width: 900px) {
    .travel-map-page {
        height: auto;
        min-height: 100vh;
    }

    .map-layout {
        grid-template-columns: 1fr;
        grid-template-rows: minmax(400px, 48vh) minmax(480px, 1fr);
    }

    .map-sidebar {
        min-height: 400px;
    }

    .map-main {
        min-height: 500px;
    }
}

@media (max-width: 600px) {
    .travel-map-page {
        padding: 10px;
    }

    .map-header {
        align-items: flex-start;
        flex-direction: column;
    }

    .header-title h1 {
        font-size: 17px;
    }

    .header-actions {
        width: 100%;
        justify-content: space-between;
    }

    .map-layout {
        grid-template-rows: 430px 500px;
    }

    .map-weather-floating {
        top: 8px;
        right: 8px;
        left: 8px;
        max-width: none;
    }

    .weather-expanded-card {
        width: 100%;
        max-width: 100%;
    }
}
</style>
