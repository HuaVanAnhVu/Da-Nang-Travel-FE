<template>
    <div class="optimal-itinerary-container">
        <!-- 1. TOP SYSTEM OPTIMIZER STATUS NOTIFICATION -->
        <div class="optimizer-status-banner" v-if="coLichTrinh">
            <div class="status-left">
                <div class="optimizer-icon-circle">
                    <i class="bx bx-bolt-circle"></i>
                </div>
                <div class="status-main-text">
                    <strong>AI Optimizer V4.2:</strong> Giải thuật di truyền đa mục tiêu kết hợp Ma trận khoảng cách OpenFreeMap &amp; Thời tiết Open-Meteo.
                </div>
            </div>
            <div class="status-badges-group">
                <span class="status-pill pill-pink">
                    <i class="bx bx-check me-1"></i> {{ thongTinChuyenDi.tiLePhuHop }}% Độ phù hợp AI
                </span>
                <span class="status-pill pill-cyan">
                    <i class="bx bx-tachometer me-1"></i> {{ thongTinChuyenDi.tongQuangDuongKm }} km tổng OpenFreeMap
                </span>
                <span class="status-pill pill-purple">
                    <i class="bx bx-map-pin me-1"></i> {{ soDiaDiemDaKhoa }}/{{ tongSoDiaDiem }} Điểm khóa cố định
                </span>
            </div>
        </div>

        <!-- Loading banner -->
        <div v-if="dangTaiDuLieu" class="card border-0 rounded-4 p-5 text-center shadow-sm bg-white my-3">
            <div class="spinner-border text-primary mx-auto mb-2" role="status"></div>
            <div class="text-secondary small">Đang tải chi tiết lịch trình tối ưu...</div>
        </div>

        <!-- Empty state khi chưa có lịch trình nào được lưu -->
        <div v-else-if="!coLichTrinh" class="card border-0 rounded-4 p-5 text-center shadow-sm bg-white my-4">
            <div class="d-inline-flex align-items-center justify-content-center rounded-circle bg-light mb-3" style="width: 80px; height: 80px;">
                <i class="bx bx-map-alt font-32 text-muted" style="font-size: 36px;"></i>
            </div>
            <h4 class="fw-bold text-navy mb-2">Chưa Có Lịch Trình Tối Ưu Nào Đang Mở</h4>
            <p class="text-muted max-w-600 mx-auto mb-4 font-14">
                Trang này hiển thị chi tiết các lịch trình đã được tối ưu. Lịch trình của bạn đã được lưu an toàn vào <strong>Lịch sử kế hoạch</strong> (hoặc hiện chưa có lịch trình nào được chọn). Bạn có thể xem lại trong Lịch sử kế hoạch hoặc tạo lịch trình mới với <strong>AI Travel Planner</strong>!
            </p>
            <div class="d-flex justify-content-center gap-3 flex-wrap">
                <router-link to="/client/lich-su-ke-hoach" class="btn btn-outline-primary rounded-pill px-4 py-2 fw-bold font-14">
                    <i class="bx bx-history me-1"></i>Xem Trong Lịch Sử Kế Hoạch
                </router-link>
                <button type="button" class="btn btn-outline-info rounded-pill px-4 py-2 fw-bold font-14" @click="moModalCongDong">
                    <i class="bx bx-world me-1"></i>Xem lịch trình được cộng đồng chia sẻ
                </button>
                <router-link to="/client/ai-travel-planner" class="btn btn-primary rounded-pill px-4 py-2 fw-bold font-14">
                    <i class="bx bx-rocket me-1"></i>Đến Trang Lập Kế Hoạch AI Ngay
                </router-link>
            </div>
        </div>

        <template v-else>
        <!-- 2. TRIP HEADER SUMMARY CARD -->
        <div class="trip-header-card">
            <div class="trip-header-top">
                <div class="trip-tags-row">
                    <span class="badge-code">MÃ LỊCH TRÌNH: {{ thongTinChuyenDi.maHienThi }}</span>
                    <span class="badge-pref">
                        {{ cheDoChiDiemDaChon ? 'Tối ưu TSP / GA theo điểm đã chọn • Ngân sách dự kiến gợi ý ' : `Nhịp độ: ${thongTinChuyenDi.nhanNhipDo} (${nhanKhungGioNhipDo}) • Ngân sách chung ` }}{{ dinhDangTienVND(thongTinChuyenDi.nganSach) }}
                    </span>
                    <span class="badge-time"><i class="bx bx-time me-1"></i> {{ thongTinChuyenDi.nhanTrangThai }}</span>
                </div>

                <div class="trip-actions-row">
                    <button type="button" class="btn-trip-primary" @click="xuLyTinhToanLai" :disabled="dangTinhToanLai">
                        <i class="bx bx-refresh me-1 font-18" :class="{ 'bx-spin': dangTinhToanLai }"></i>
                        <span>{{ dangTinhToanLai ? 'Đang tối ưu lại...' : 'Tính toán lại lộ trình' }}</span>
                        <span v-if="soDiemChoToiUu > 0" class="badge rounded-pill ms-1" style="background: #FFB454; color: #17324D; font-size: 10px;">
                            {{ soDiemChoToiUu }} mới
                        </span>
                    </button>
                    <button type="button" class="btn-trip-outline" @click="moModalCongDong">
                        <i class="bx bx-world me-1"></i>
                        <span>Lịch trình cộng đồng</span>
                    </button>
                    <button type="button" class="btn-trip-outline" @click="xuLyLuuLichTrinh" :disabled="dangLuuLichTrinh">
                        <i class="bx bx-bookmark me-1"></i>
                        <span>{{ dangLuuLichTrinh ? 'Đang lưu...' : 'Lưu lịch trình' }}</span>
                    </button>
                    <div class="trip-mini-actions">
                        <button type="button" class="btn-icon-action" title="Xuất PDF" @click="xuLyXuatPDF">
                            <i class="bx bx-file"></i>
                            <span class="btn-text">Xuất PDF</span>
                        </button>
                        <button type="button" class="btn-icon-action btn-danger-action" title="Xóa lịch trình" @click="xuLyXoaLichTrinh">
                            <i class="bx bx-trash"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div class="trip-title-row">
                <h1 class="trip-main-title">
                    {{ thongTinChuyenDi.tieuDe }}
                    <button type="button" class="btn-edit-title" title="Chỉnh sửa tên lịch trình" @click="suaTieuDeLichTrinh">
                        <i class="bx bx-edit-alt"></i>
                    </button>
                </h1>
            </div>

            <div class="trip-meta-row">
                <div class="meta-item">
                    <i class="bx bx-calendar text-pink me-1"></i>
                    <span>{{ thongTinChuyenDi.chuoiThoiGian }} ({{ thongTinChuyenDi.soNgay }} ngày {{ thongTinChuyenDi.soNgay > 1 ? (thongTinChuyenDi.soNgay - 1) + ' đêm' : '' }})</span>
                </div>
                <div class="meta-item">
                    <i class="bx bx-user text-pink me-1"></i>
                    <span>{{ thongTinChuyenDi.soKhach }} khách</span>
                </div>
                <div class="meta-item">
                    <i class="bx bx-cycling text-pink me-1"></i>
                    <span>Phương tiện: {{ thongTinChuyenDi.nhanPhuongTien }} ({{ costingValhalla }})</span>
                </div>
                <div v-if="phanTichThoiTietServer" class="meta-item">
                    <i class="bx bx-cloud-lightning text-pink me-1"></i>
                    <span>Dự báo thời tiết: {{ phanTichThoiTietServer.so_ngay_co_du_bao }}/{{ phanTichThoiTietServer.so_ngay_tong }} ngày</span>
                </div>
                <div v-if="phanTichMuaServer" class="meta-item">
                    <span class="me-1">{{ phanTichMuaServer.emoji_mua || '🌤️' }}</span>
                    <span>{{ phanTichMuaServer.ten_mua_chinh }} (Hợp mùa {{ phanTichMuaServer.ty_le_diem_hop_mua_pct ?? 0 }}%)</span>
                </div>
            </div>
        </div>

        <!-- 3. DAY SELECTOR TABS & SUB-BAR -->
        <div class="day-navigation-wrapper">
            <div class="day-tabs-row">
                <div class="day-tabs-left">
                    <button
                        v-for="dayNum in danhSachSoNgay"
                        :key="dayNum"
                        type="button"
                        class="day-tab-btn"
                        :class="{ active: ngayHienTai === dayNum }"
                        @click="chuyenNgay(dayNum)"
                    >
                        <i class="bx" :class="dayNum === 1 ? 'bx-sun me-1' : (dayNum === 2 ? 'bx-water me-1' : 'bx-moon me-1')"></i>
                        <span>Ngày {{ dayNum }}</span>
                        <span v-if="duLieuTheoNgay[dayNum]?.coSuKienCauRong" class="ms-1" title="Cầu Rồng phun lửa 21:00">🔥</span>
                    </button>
                </div>

                <div class="day-stats-right">
                    <span class="day-stat-badge">
                        <i class="bx bx-time-five me-1 text-pink"></i> {{ duLieuNgayDangChon.gioBatDauNgay }} – {{ duLieuNgayDangChon.gioKetThucNgay }}
                    </span>
                    <span class="day-stat-badge">
                        <i class="bx bx-map-pin me-1 text-pink"></i> {{ duLieuNgayDangChon.danhSachDiem.length }} chặng
                    </span>
                    <span class="day-stat-badge">
                        <i class="bx bx-car me-1 text-cyan"></i> {{ duLieuNgayDangChon.tongQuangDuong }} km
                    </span>
                </div>
            </div>

            <!-- Sub Control bar -->
            <div class="day-controls-subbar">
                <div class="controls-left">
                    <span class="control-tip">
                        <i class="bx bx-sync me-1"></i> Đổi địa điểm linh hoạt
                    </span>
                    <span class="control-tip">
                        <i class="bx bx-lock-alt me-1"></i> Khóa điểm cố định khi tối ưu lại
                    </span>
                </div>
                <div class="controls-right">
                    <button type="button" class="btn-unlock-all" @click="moKhoaTatCaDiem">
                        <i class="bx bx-lock-open-alt me-1"></i> Mở toàn bộ khóa
                    </button>
                </div>
            </div>
        </div>

        <!-- 4. MAIN CONTENT: 2-COLUMN LAYOUT -->
        <div class="row g-4 mt-1">
            <!-- LEFT COLUMN: TIMELINE LỘ TRÌNH CHI TIẾT -->
            <div class="col-12 col-xl-7">
                <!-- 1. Điểm xuất phát (Departure Point - Dynamic time, NO hardcoded 08:00 Sáng) -->
                <div class="departure-point-card">
                    <div class="departure-icon-box">
                        <i class="bx bx-trip"></i>
                    </div>
                    <div class="departure-content">
                        <div class="departure-label-row flex-wrap">
                            <span class="label-text">KHỞI HÀNH NGÀY {{ ngayHienTai }}</span>
                            <span class="label-time">
                                <i class="bx bx-time me-1"></i>{{ duLieuNgayDangChon.gioBatDauNgay }} – {{ duLieuNgayDangChon.gioKetThucNgay }}
                            </span>
                            <span v-if="duLieuNgayDangChon.coSuKienCauRong" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #EA580C; color: #FFFFFF;">
                                🔥 Cầu Rồng phun lửa 21:00
                            </span>
                            <span v-if="duLieuNgayDangChon.thoiTiet && duLieuNgayDangChon.thoiTiet.co_du_bao" class="badge rounded-pill font-10 px-2 py-0-5 fw-semibold border" style="background-color: #FEF3C7; color: #92400E; border-color: #FDE68A;">
                                {{ duLieuNgayDangChon.thoiTiet.emoji || '🌤️' }} {{ duLieuNgayDangChon.thoiTiet.trang_thai }}
                            </span>
                        </div>
                        <h4 class="departure-title">{{ duLieuNgayDangChon.diemXuatPhat.ten }}</h4>
                        <p class="departure-desc">{{ duLieuNgayDangChon.diemXuatPhat.ghiChu }}</p>
                    </div>
                    <div class="departure-action d-flex flex-column align-items-end gap-1">
                        <span class="badge-anchor">Điểm neo</span>
                        <button
                            type="button"
                            class="btn btn-sm rounded-pill font-10 px-2 py-0-5 fw-bold d-inline-flex align-items-center gap-1"
                            style="background: #F3E8FF; color: #6D28D9; border: 1px solid #DDD6FE;"
                            title="Đổi nhanh khách sạn lân cận hoặc tự chọn khách sạn khác"
                            @click="moDoiNhanhKhachSan"
                        >
                            <i class="bx bx-sync"></i>
                            <span>Đổi KS</span>
                        </button>
                        <a
                            v-if="khachSanChonServer && khachSanChonServer.link_dat_phong"
                            :href="khachSanChonServer.link_dat_phong"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="badge rounded-pill font-10 px-2 py-0-5 fw-bold text-white text-decoration-none d-inline-flex align-items-center gap-1"
                            style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);"
                        >
                            <i class="bx bx-link-external"></i>
                            <span>Đặt phòng</span>
                        </a>
                    </div>
                </div>

                <!-- Loop through POIs with Transit Connectors -->
                <div v-if="duLieuNgayDangChon.danhSachDiem.length === 0" class="card border rounded-4 p-4 text-center bg-white my-3">
                    <div class="text-secondary small">Ngày {{ ngayHienTai }} chưa có điểm dừng. Hãy nhấn nút bên dưới để thêm địa điểm tham quan.</div>
                </div>

                <div v-else class="timeline-pois-container">
                    <div
                        v-for="(item, index) in duLieuNgayDangChon.danhSachDiem"
                        :key="item.id + '-' + index"
                        class="timeline-poi-block"
                    >
                        <!-- Transit Connector -->
                        <div class="transit-connector-wrap">
                            <div class="connector-line"></div>
                            <div class="transit-pill-box">
                                <i class="bx transit-car-icon" :class="item.laDiemNghiTaiCho ? 'bx-coffee' : 'bx-car'"></i>
                                <span v-if="index === 0 && Number(item.diChuyen.khoangCachKm || 0) === 0 && Number(item.diChuyen.thoiGianPhut || 0) === 0" class="transit-text">
                                    Điểm bắt đầu ngày {{ ngayHienTai }} • {{ item.gio_den }}
                                </span>
                                <span v-else-if="item.laDiemNghiTaiCho && Number(item.diChuyen.khoangCachKm || 0) === 0" class="transit-text">
                                    Tại chỗ (0 km) • {{ item.diChuyen.tuyenDuong }}
                                </span>
                                <span v-else class="transit-text">
                                    {{ item.diChuyen.khoangCach }} • {{ item.diChuyen.thoiGian }} • {{ item.diChuyen.tuyenDuong }}
                                </span>
                                <span class="transit-status-badge" v-if="item.diChuyen.trangThai">
                                    {{ item.diChuyen.trangThai }}
                                </span>
                            </div>
                        </div>

                        <!-- POI Card -->
                        <div
                            class="poi-card-item"
                            :class="{
                                'is-locked': item.daKhoa,
                                'is-hotel-block': item.laDiemNghiKhachSan,
                                'is-onsite-rest': item.laDiemNghiTaiCho,
                                'is-dragon-event': item.laSuKienCauRong
                            }"
                        >
                            <div class="poi-card-left-number">
                                <div
                                    class="poi-number-circle"
                                    :class="item.laSuKienCauRong ? 'circle-dragon' : (item.laDiemNghiKhachSan ? 'circle-hotel' : (item.laDiemNghiTaiCho ? 'circle-onsite' : ('circle-' + item.mauSac)))"
                                >
                                    {{ item.laDiemNghiKhachSan ? '🏨' : (item.laDiemNghiTaiCho ? '🍽️' : (item.laSuKienCauRong ? '🔥' : (index + 1))) }}
                                </div>
                                <div class="poi-drag-handle" title="Thứ tự chặng">
                                    <i class="bx bx-dots-vertical-rounded"></i>
                                </div>
                            </div>

                            <div class="poi-card-main-content">
                                <div class="poi-top-meta">
                                    <div class="poi-badges-left">
                                        <span
                                            class="poi-category-badge"
                                            :class="item.laSuKienCauRong ? 'cat-dragon' : (item.laDiemNghiKhachSan ? 'cat-hotel' : (item.laDiemNghiTaiCho ? 'cat-onsite' : ('cat-' + item.mauSac)))"
                                        >
                                            {{ nhanBadgeDiemDung(item) }}
                                        </span>
                                        <span
                                            v-if="item.loai_bua_an"
                                            class="badge rounded-pill font-10 px-2 py-0-5 fw-bold"
                                            :style="styleBadgeBuaAn(item.loai_bua_an)"
                                        >
                                            {{ item.badge_bua_an || nhanMacDinhBuaAn(item.loai_bua_an) }}
                                        </span>
                                        <span
                                            v-if="item.khop_mua_label"
                                            class="badge rounded-pill font-10 px-2 py-0-5 fw-bold border"
                                            style="background-color: #F0FDFA; color: #0F766E; border-color: #99F6E4 !important;"
                                        >
                                            {{ item.khop_mua_label }}
                                        </span>
                                        <span class="poi-time-badge">
                                            <i class="bx bx-time-five me-1"></i> {{ item.khungGio }}
                                        </span>
                                        <span v-if="item.laSuKienCauRong" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #EA580C; color: #FFFFFF;">
                                            {{ item.badgeSuKien || '🔥 Phun lửa & nước 21:00' }}
                                        </span>
                                    </div>

                                    <div class="poi-actions-right">
                                        <span
                                            v-if="item.choToiUu"
                                            class="badge rounded-pill font-10 px-2 py-0-5 fw-bold"
                                            style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;"
                                        >
                                            📌 Mới ghim (chờ tối ưu)
                                        </span>
                                        <span class="poi-lock-status" :class="{ 'is-locked-badge': item.daKhoa }" v-if="item.lyDoKhoa">
                                            <i v-if="item.daKhoa" class="bx bxs-lock-alt me-1 text-warning"></i>{{ item.lyDoKhoa }}
                                        </span>
                                        <button
                                            type="button"
                                            class="btn-poi-icon"
                                            :class="{ active: item.daKhoa }"
                                            :title="item.daKhoa ? 'Mở khóa điểm này' : 'Khóa cố định điểm này'"
                                            @click="batTatKhoaDiem(item)"
                                        >
                                            <i class="bx" :class="item.daKhoa ? 'bx-lock-alt' : 'bx-lock-open-alt'"></i>
                                        </button>
                                        <button
                                            type="button"
                                            class="btn-poi-icon"
                                            :class="{ 'poi-btn-disabled': item.daKhoa && !item.laDiemNghiKhachSan }"
                                            :disabled="item.daKhoa && !item.laDiemNghiKhachSan"
                                            :title="item.laDiemNghiKhachSan ? 'Đổi nhanh khách sạn lân cận hoặc tự chọn khách sạn khác' : (item.daKhoa ? 'Địa điểm đã khóa cố định, không thể đổi' : 'Đổi nhanh sang địa điểm lân cận hoặc chọn địa điểm khác')"
                                            @click="doiDiaDiem(item, index)"
                                        >
                                            <i class="bx bx-sync"></i>
                                        </button>
                                        <button
                                            type="button"
                                            class="btn-poi-icon text-muted-hover"
                                            :class="{ 'poi-btn-disabled': item.daKhoa }"
                                            :disabled="item.daKhoa"
                                            :title="item.daKhoa ? 'Địa điểm đã khóa cố định, không thể xóa' : 'Xóa khỏi lịch trình'"
                                            @click="xoaDiaDiem(index)"
                                        >
                                            <i class="bx bx-x"></i>
                                        </button>
                                    </div>
                                </div>

                                <h3 class="poi-name">{{ item.ten }}</h3>
                                <p class="poi-desc">{{ item.moTa }}</p>

                                <div v-if="theKhopNguoiDungList(item).length > 0" class="d-flex flex-wrap align-items-center gap-1 mb-2">
                                    <span
                                        v-for="(tagTxt, tIdx) in theKhopNguoiDungList(item)"
                                        :key="tIdx"
                                        class="badge rounded-pill font-10 px-2 py-0-5 fw-semibold border"
                                        style="background-color: #E6F4F8; color: #126782; border-color: #BAE6FD !important;"
                                    >
                                        #{{ tagTxt }}
                                    </span>
                                </div>

                                <div class="poi-footer-tags">
                                    <span class="poi-tag tag-price" v-if="item.chi_phi_hien_thi_label || item.thongTinVe" :style="styleChiPhiItem(item)">
                                        💰 {{ hienThiChiPhiItem(item) }}
                                    </span>
                                    <a
                                        v-if="item.link_dat_phong"
                                        :href="item.link_dat_phong"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="badge rounded-pill font-10 px-2-5 py-0-5 fw-bold text-white text-decoration-none d-inline-flex align-items-center gap-1"
                                        style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);"
                                    >
                                        <i class="bx bx-link-external"></i>
                                        <span>Đặt phòng</span>
                                    </a>
                                    <span class="poi-tag tag-address" v-if="item.diaChi">
                                        <i class="bx bx-map me-1 text-muted"></i> {{ item.diaChi }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Button "+ Thêm Điểm Tham Quan Vào Ngày" -->
                <div class="add-poi-btn-wrapper">
                    <button type="button" class="btn-add-poi-day" @click="moModalThemDiaDiem">
                        <i class="bx bx-plus-circle font-20 me-2"></i>
                        <span>Thêm Điểm Tham Quan Vào Ngày {{ ngayHienTai }}</span>
                    </button>
                </div>

                <!-- Day Summary Box -->
                <div class="day-summary-box">
                    <div class="summary-flag-icon">
                        <i class="bx bx-flag"></i>
                    </div>
                    <div class="summary-info-wrap">
                        <h5 class="summary-title">Tổng kết ngày {{ ngayHienTai }} ({{ duLieuNgayDangChon.gioBatDauNgay }} – {{ duLieuNgayDangChon.gioKetThucNgay }})</h5>
                        <div class="summary-text">
                            Tổng quãng đường di chuyển: <strong>{{ duLieuNgayDangChon.tongQuangDuong }} km</strong> • Thời gian di chuyển dự kiến: <strong>{{ duLieuNgayDangChon.thoiGianDiChuyen }}</strong>
                        </div>
                    </div>
                    <div class="summary-fatigue-badge">
                        <span>Nhịp độ: <strong>{{ thongTinChuyenDi.nhanNhipDo }}</strong></span>
                    </div>
                </div>
            </div>

            <!-- RIGHT COLUMN: BẢN ĐỒ, DỰ TOÁN CHI PHÍ & GỢI Ý AI -->
            <div class="col-12 col-xl-5">
                <div class="sticky-sidebar-flow">
                    <!-- 1. CARD BẢN ĐỒ VALHALLA LIVE -->
                    <div class="valhalla-map-card">
                        <div class="map-card-header">
                            <div class="map-title-box">
                                <span class="live-dot-pulse"></span>
                                <h4 class="map-heading">Bản Đồ OpenFreeMap Ngày {{ ngayHienTai }}</h4>
                            </div>
                            <div class="map-layer-badge">
                                <i class="bx bx-layer me-1"></i> Valhalla ({{ costingValhalla }})
                            </div>
                        </div>

                        <!-- Real Interactive OpenFreeMap Container -->
                        <div class="map-viewport-container">
                            <div id="valhallaItineraryMap" style="width: 100%; height: 100%;"></div>

                            <!-- Map Floating Controls -->
                            <div class="map-floating-controls">
                                <button type="button" class="btn-map-ctrl" title="Phóng to" @click="phongToBanDo"><i class="bx bx-plus"></i></button>
                                <button type="button" class="btn-map-ctrl" title="Thu nhỏ" @click="thuNhoBanDo"><i class="bx bx-minus"></i></button>
                                <button type="button" class="btn-map-ctrl btn-locate" title="Khôi phục tâm lộ trình" @click="canChinhKhungBanDo"><i class="bx bx-target-lock"></i></button>
                            </div>
                        </div>

                        <!-- Map Card Footer -->
                        <div class="map-card-footer">
                            <div class="map-footer-item">
                                <i class="bx bx-car me-1 text-pink"></i>
                                <span>Độ dài cung đường: <strong>{{ duLieuNgayDangChon.tongQuangDuong }} km</strong></span>
                            </div>
                            <div class="map-footer-item text-primary">
                                <i class="bx bx-time-five me-1"></i>
                                <span>Di chuyển: <strong>{{ duLieuNgayDangChon.thoiGianDiChuyen }}</strong></span>
                            </div>
                        </div>
                    </div>

                    <!-- 2. CARD PHÂN TÍCH CHI PHÍ DỰ KIẾN + NGÂN SÁCH DỰ PHÒNG -->
                    <div class="budget-card-vip">
                        <div class="budget-header-flex">
                            <div>
                                <h4 class="budget-heading">Phân Tích Chi Phí Toàn Chuyến Đi</h4>
                                <span class="budget-sub-note">Tổng hợp {{ tongSoDiaDiem }} chặng ({{ thongTinChuyenDi.soNgay }} ngày • {{ thongTinChuyenDi.soKhach }} khách)</span>
                            </div>
                            <div class="budget-saving-badge" :class="{ 'budget-over-badge': !thongKeNganSach.trongNganSach }">
                                {{ thongKeNganSach.trongNganSach ? (cheDoChiDiemDaChon ? 'Ngân sách gợi ý AI' : 'Trong ngân sách') : 'Vượt ngân sách' }}
                            </div>
                        </div>

                        <!-- Total Money Metric -->
                        <div class="budget-metric-box">
                            <div class="metric-label">
                                {{ cheDoChiDiemDaChon ? 'Chi phí ước tính / Ngân sách dự kiến gợi ý:' : 'Chi phí ước tính cho chuyến đi:' }}
                            </div>
                            <div class="metric-value-wrap">
                                <span class="money-allocated">{{ dinhDangTienVND(thongKeNganSach.tongUocTinh) }}</span>
                                <span class="money-total">/ {{ dinhDangTienVND(thongTinChuyenDi.nganSach) }}</span>
                            </div>
                        </div>

                        <!-- Multi-color Segmented Progress Bar -->
                        <div class="segmented-progress-bar">
                            <div class="seg-fill seg-pink" :style="{ width: thongKeNganSach.phanTramVe + '%' }" title="Vé tham quan"></div>
                            <div class="seg-fill seg-purple" :style="{ width: thongKeNganSach.phanTramAnUong + '%' }" title="Ăn uống & trải nghiệm"></div>
                            <div class="seg-fill seg-violet" :style="{ width: thongKeNganSach.phanTramLuuTru + '%' }" title="Lưu trú"></div>
                            <div class="seg-fill seg-cyan" :style="{ width: thongKeNganSach.phanTramDiChuyen + '%' }" title="Di chuyển"></div>
                            <div class="seg-fill seg-gray" :style="{ width: thongKeNganSach.phanTramDuPhong + '%' }" title="Ngân sách còn lại"></div>
                        </div>

                        <div class="budget-remaining-text">
                            <span>Ngân sách còn lại: <strong>{{ dinhDangTienVND(thongKeNganSach.conLai) }}</strong></span>
                            <span class="ratio-pill">{{ thongKeNganSach.tiLePhanTram }}% định mức</span>
                        </div>

                        <!-- Breakdown Category List -->
                        <div class="budget-breakdown-list">
                            <div class="breakdown-item">
                                <div class="item-left">
                                    <span class="dot-indicator dot-pink"></span>
                                    <span class="item-name">Vé điểm tham quan</span>
                                </div>
                                <span class="item-val">{{ dinhDangTienVND(thongKeNganSach.chiPhiVe) }}</span>
                            </div>
                            <div class="breakdown-item">
                                <div class="item-left">
                                    <span class="dot-indicator dot-purple"></span>
                                    <span class="item-name">Ẩm thực &amp; dịch vụ ({{ thongTinChuyenDi.soNgay }} ngày × {{ thongTinChuyenDi.soKhach }} khách)</span>
                                </div>
                                <span class="item-val">{{ dinhDangTienVND(thongKeNganSach.chiPhiAnUong) }}</span>
                            </div>
                            <div class="breakdown-item" v-if="thongKeNganSach.chiPhiLuuTru > 0">
                                <div class="item-left">
                                    <span class="dot-indicator dot-violet"></span>
                                    <span class="item-name">Lưu trú khách sạn ({{ Math.max(1, thongTinChuyenDi.soNgay - 1) }} đêm)</span>
                                </div>
                                <span class="item-val">{{ dinhDangTienVND(thongKeNganSach.chiPhiLuuTru) }}</span>
                            </div>
                            <div class="breakdown-item">
                                <div class="item-left">
                                    <span class="dot-indicator dot-cyan"></span>
                                    <span class="item-name">Di chuyển {{ thongTinChuyenDi.nhanPhuongTien }} ({{ thongTinChuyenDi.tongQuangDuongKm }} km)</span>
                                </div>
                                <span class="item-val">{{ dinhDangTienVND(thongKeNganSach.chiPhiDiChuyen) }}</span>
                            </div>
                        </div>

                        <!-- Contingency Note Box (tối đa 1.000.000 đ) -->
                        <div class="contingency-note-box mt-3 p-3 rounded-3">
                            <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
                                <span class="fw-bold font-12" style="color: #15803D;">
                                    <i class="bx bx-shield-quarter me-1"></i>Ngân sách dự phòng đề xuất thêm
                                </span>
                                <span class="badge rounded-pill font-10 px-2 py-0-5" style="background: #DCFCE7; color: #15803D;">
                                    tối đa 1.000.000 đ
                                </span>
                            </div>
                            <div class="font-18 fw-bold mb-1" style="color: #15803D;">
                                {{ dinhDangTienVND(thongKeNganSach.tienDuPhong) }}
                            </div>
                            <div class="font-11 text-muted">
                                Khoản dự phòng phát sinh (~10% tổng chi phí, tối đa 1.000.000 đ) tách riêng khỏi ngân sách chính để dự trù gửi xe, nước uống &amp; chi tiêu đột xuất.
                            </div>
                        </div>

                        <div v-if="thongKeNganSach.canhBaoNganSach" class="alert alert-warning py-2 px-3 rounded-3 font-11 fw-semibold mt-2 mb-0">
                            <i class="bx bx-error me-1"></i>{{ thongKeNganSach.canhBaoNganSach }}
                        </div>
                    </div>

                    <!-- 3. CARD GỢI Ý THÔNG MINH -->
                    <div class="ai-smart-advice-card" v-if="diaDiemAiGoiY">
                        <div class="advice-header">
                            <div class="advice-icon-glow">
                                <i class="bx bx-bot"></i>
                            </div>
                            <h4 class="advice-title">Gợi Ý Điểm Đến Bổ Sung</h4>
                        </div>
                        <p class="advice-body-text">
                            Bạn có thể bổ sung <strong>{{ diaDiemAiGoiY.ten_dia_diem }}</strong> ({{ diaDiemAiGoiY.ten_danh_muc || 'Điểm nổi bật' }}) tại {{ diaDiemAiGoiY.dia_chi || 'Đà Nẵng' }} vào ngày {{ ngayHienTai }}.
                        </p>
                        <div class="advice-action-footer">
                            <span class="advice-price">
                                {{ diaDiemAiGoiY.gia_tham_khao > 0 ? '+ ' + dinhDangTienVND(diaDiemAiGoiY.gia_tham_khao) + ' / khách' : 'Miễn phí tham quan' }}
                            </span>
                            <button type="button" class="btn-accept-advice" @click="chapNhanDiemGoiY">
                                <i class="bx bx-check-double me-1 font-16"></i> Thêm vào Ngày {{ ngayHienTai }}
                            </button>
                        </div>
                    </div>

                    <!-- 4. MINI HIGHLIGHT CARD -->
                    <div class="danang-highlight-mini-card">
                        <div class="highlight-thumbnail-box">
                            <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&auto=format&fit=crop&q=80" alt="Cầu Rồng Đà Nẵng" class="highlight-thumb-img" />
                        </div>
                        <div class="highlight-info-wrap">
                            <span class="highlight-tag">ĐIỂM NHẤN DU LỊCH</span>
                            <h5 class="highlight-title">Khám phá Đà Nẵng trọn vẹn</h5>
                            <p class="highlight-desc">
                                Sử dụng nút khóa điểm ở từng địa danh để cố định những điểm ưu tiên trước khi bấm Tính toán lại lộ trình.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: THÊM ĐIỂM THAM QUAN (DB + BẢN ĐỒ TRỰC TIẾP + XEM TRƯỚC GHIM) -->
        <div class="modal fade" id="addPoiModal" tabindex="-1" aria-hidden="true" ref="addPoiModalRef" @click.self="dongModalThemDiaDiem">
            <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
                <div class="modal-content rounded-4 border-0 shadow-lg p-2 p-md-3">
                    <div class="modal-header border-0 pb-2">
                        <div>
                            <h5 class="fw-bold text-dark mb-0">Thêm Điểm Tham Quan Vào Ngày {{ ngayHienTai }}</h5>
                            <small class="text-muted">Tìm từ Database, gợi ý trực tiếp trên bản đồ hoặc chấm tọa độ tùy chỉnh</small>
                        </div>
                        <button type="button" class="btn-close" aria-label="Close" @click="dongModalThemDiaDiem"></button>
                    </div>
                    <div class="modal-body pt-2">
                        <!-- Smart Search & Live Autocomplete Dropdown -->
                        <div class="mb-3 position-relative">
                            <label class="form-label small fw-bold text-dark mb-1">
                                <i class="bx bx-search-alt text-primary me-1"></i>Tìm địa điểm nhanh (Database + Bản đồ trực tuyến)
                            </label>
                            <div class="input-group">
                                <span class="input-group-text bg-light border-end-0"><i class="bx bx-map-pin text-primary"></i></span>
                                <input
                                    type="text"
                                    class="form-control border-start-0"
                                    v-model="tuKhoaThemDiem"
                                    placeholder="Nhập tên địa điểm, quán ăn, khách sạn hoặc địa chỉ bất kỳ..."
                                    @input="onNhapTimDiemModal"
                                    @focus="moDropdownTimDiemModal = true"
                                />
                                <button
                                    v-if="tuKhoaThemDiem"
                                    type="button"
                                    class="btn btn-outline-secondary"
                                    @click="tuKhoaThemDiem = ''; goiYBanDoModal = []; goiYDbModal = []; moDropdownTimDiemModal = false"
                                >
                                    <i class="bx bx-x"></i>
                                </button>
                            </div>

                            <div
                                v-if="moDropdownTimDiemModal && tuKhoaThemDiem.trim().length >= 2"
                                class="position-absolute start-0 end-0 mt-1 bg-white border rounded-3 shadow-lg p-2"
                                style="z-index: 1080; max-height: 290px; overflow-y: auto;"
                            >
                                <!-- Nhóm 1: Địa điểm có sẵn trong Database -->
                                <div class="px-2 py-1 font-10 fw-bold text-uppercase d-flex justify-content-between align-items-center" style="color: #126782; background: #F0F9FF; border-radius: 6px;">
                                    <span>📍 Địa điểm có sẵn trong Database (DB • Chuẩn hóa)</span>
                                    <span>{{ danhSachGoiYDbModal.length }} kết quả</span>
                                </div>
                                <div v-if="danhSachGoiYDbModal.length === 0" class="px-2 py-2 font-11 text-muted">
                                    Không tìm thấy địa điểm khớp trong Database.
                                </div>
                                <button
                                    v-for="item in danhSachGoiYDbModal"
                                    :key="`db-${item.ma_dia_diem}`"
                                    type="button"
                                    class="w-100 text-start btn btn-sm btn-light bg-white border-0 border-bottom rounded-0 px-2 py-2 d-flex justify-content-between align-items-start gap-2"
                                    @click="chonGoiYChoModalThemDiem(item, 'database')"
                                >
                                    <div class="min-w-0 flex-grow-1">
                                        <div class="d-flex align-items-center gap-1 flex-wrap">
                                            <strong class="font-12 text-dark">{{ item.ten_dia_diem }}</strong>
                                            <code class="font-10 text-muted">{{ item.ma_dia_diem }}</code>
                                            <span class="badge rounded-pill font-10 px-2" style="background: #E0F2FE; color: #0369A1;">{{ item.ten_danh_muc || 'Khám phá' }}</span>
                                        </div>
                                        <div class="font-11 text-muted text-truncate">
                                            {{ item.dia_chi || 'Đà Nẵng' }}
                                            <span v-if="item.gio_mo_cua"> • ⏰ {{ String(item.gio_mo_cua).slice(0, 5) }}–{{ String(item.gio_dong_cua || '22:00').slice(0, 5) }}</span>
                                        </div>
                                    </div>
                                    <span class="font-11 fw-bold text-success flex-shrink-0">
                                        {{ Number(item.gia_tham_khao || 0) > 0 ? dinhDangTienVND(item.gia_tham_khao) : 'Miễn phí' }}
                                    </span>
                                </button>

                                <!-- Nhóm 2: Gợi ý sổ trực tiếp ngoài Bản đồ -->
                                <div class="px-2 py-1 mt-2 font-10 fw-bold text-uppercase d-flex justify-content-between align-items-center" style="color: #B45309; background: #FFFBEB; border-radius: 6px;">
                                    <span>🗺️ Gợi ý sổ trực tiếp ngoài Bản đồ (Bản đồ trực tuyến)</span>
                                    <span v-if="dangTaiGoiYModal">Đang tìm...</span>
                                </div>
                                <div v-if="!dangTaiGoiYModal && goiYBanDoModal.length === 0" class="px-2 py-2 font-11 text-muted">
                                    Không có thêm gợi ý ngoài bản đồ cho từ khóa này.
                                </div>
                                <button
                                    v-for="item in goiYBanDoModal"
                                    :key="`map-${item.ma_dia_diem}`"
                                    type="button"
                                    class="w-100 text-start btn btn-sm btn-light bg-white border-0 border-bottom rounded-0 px-2 py-2"
                                    @click="chonGoiYChoModalThemDiem(item, 'map_api')"
                                >
                                    <div class="d-flex align-items-center justify-content-between gap-2">
                                        <strong class="font-12 text-dark">{{ item.ten_dia_diem }}</strong>
                                        <span class="badge rounded-pill font-10 px-2" style="background: #FEF3C7; color: #92400E;">Bản đồ trực tuyến</span>
                                    </div>
                                    <div class="font-11 text-muted text-truncate">{{ item.dia_chi || item.label }}</div>
                                </button>

                                <!-- Quick option to use typed text directly -->
                                <button
                                    type="button"
                                    class="w-100 text-start btn btn-sm btn-light mt-1 rounded-2 px-2 py-1-5 font-11 fw-semibold text-primary"
                                    @click="suDungTenTuNhapModal"
                                >
                                    <i class="bx bx-plus-circle me-1"></i>Sử dụng tên "{{ tuKhoaThemDiem.trim() }}" và chấm vị trí trực tiếp trên bản đồ bên dưới
                                </button>
                            </div>
                        </div>

                        <div class="row g-3">
                            <!-- Left: Detailed Stop Form -->
                            <div class="col-12 col-lg-6">
                                <div class="mb-2">
                                    <label class="form-label small fw-bold mb-1">Tên địa điểm <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control form-control-sm rounded-3" v-model="diaDiemMoi.ten" placeholder="Vd: Bảo tàng Đà Nẵng, Chùa Linh Ứng..." />
                                </div>
                                <div class="mb-2">
                                    <label class="form-label small fw-bold mb-1">Địa chỉ chi tiết</label>
                                    <input type="text" class="form-control form-control-sm rounded-3" v-model="diaDiemMoi.diaChi" placeholder="Số nhà, đường, quận/huyện..." />
                                </div>
                                <div class="row g-2 mb-2">
                                    <div class="col-12 col-sm-6">
                                        <label class="form-label small fw-bold mb-1">Danh mục điểm dừng</label>
                                        <select class="form-select form-select-sm rounded-3" v-model="diaDiemMoi.danhMuc">
                                            <option value="Tham quan & Check-in">Tham quan &amp; Check-in</option>
                                            <option value="Ẩm thực đặc sản">Ẩm thực đặc sản</option>
                                            <option value="Biển đảo">Biển đảo</option>
                                            <option value="Cafe & Giải khát">Cafe &amp; Giải khát</option>
                                            <option value="Văn hóa - Tâm linh">Văn hóa - Tâm linh</option>
                                            <option value="Giải trí đêm">Giải trí đêm</option>
                                            <option value="Mua sắm">Mua sắm</option>
                                            <option value="Khách sạn & Lưu trú">Khách sạn &amp; Lưu trú</option>
                                        </select>
                                    </div>
                                    <div class="col-12 col-sm-6">
                                        <label class="form-label small fw-bold mb-1">Chi phí dự kiến cả đoàn (VNĐ)</label>
                                        <input type="number" class="form-control form-control-sm rounded-3" v-model.number="diaDiemMoi.chiPhiUocTinh" min="0" step="10000" />
                                    </div>
                                </div>
                                <div class="row g-2 mb-2">
                                    <div class="col-6">
                                        <label class="form-label small fw-bold mb-1">Giờ đến</label>
                                        <input type="time" class="form-control form-control-sm rounded-3" v-model="diaDiemMoi.gioDen" />
                                    </div>
                                    <div class="col-6">
                                        <label class="form-label small fw-bold mb-1">Giờ rời</label>
                                        <input type="time" class="form-control form-control-sm rounded-3" v-model="diaDiemMoi.gioRoi" />
                                    </div>
                                </div>
                                <div class="mb-2">
                                    <label class="form-label small fw-bold mb-1">Ghi chú / Mô tả hoạt động</label>
                                    <textarea rows="2" class="form-control form-control-sm rounded-3" v-model="diaDiemMoi.moTa" placeholder="Ghi chú ngắn cho chặng dừng này..."></textarea>
                                </div>
                                <div class="form-check mt-2">
                                    <input class="form-check-input" type="checkbox" id="chkLockAddedPoi" v-model="diaDiemMoi.daKhoa" />
                                    <label class="form-check-label small fw-semibold text-dark" for="chkLockAddedPoi">
                                        Khóa cố định điểm này khi tối ưu lại
                                    </label>
                                </div>
                            </div>

                            <!-- Right: Interactive Map Preview -->
                            <div class="col-12 col-lg-6 d-flex flex-column">
                                <div class="d-flex justify-content-between align-items-center mb-1 flex-wrap gap-1">
                                    <label class="form-label small fw-bold mb-0">Xem trước vị trí &amp; Ghim bản đồ</label>
                                    <span class="badge rounded-pill font-10 px-2 py-0-5 bg-light text-dark border">
                                        📍 {{ Number(diaDiemMoi.vi_do || 16.0544).toFixed(5) }}, {{ Number(diaDiemMoi.kinh_do || 108.2022).toFixed(5) }}
                                    </span>
                                </div>
                                <div class="rounded-3 overflow-hidden border position-relative flex-grow-1" style="height: 290px; min-height: 280px; background: #E2E8F0;">
                                    <div id="addPoiPreviewMap" style="width: 100%; height: 100%;"></div>
                                </div>
                                <div class="font-11 text-muted mt-1-5">
                                    <i class="bx bx-pointer text-primary me-1"></i>Click trực tiếp lên bản đồ hoặc kéo ghim để chỉnh tọa độ chuẩn xác.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-2 d-flex justify-content-between align-items-center flex-wrap gap-2">
                        <small class="text-muted font-11">
                            <i class="bx bx-pin text-warning me-1"></i>Điểm mới sẽ được thêm vào lịch trình và ghim lên bản đồ. Nhấn <strong>Tính toán lại lộ trình</strong> để sắp xếp &amp; vẽ đường đi.
                        </small>
                        <div class="d-flex gap-2 ms-auto">
                            <button type="button" class="btn btn-light rounded-pill px-3" @click="dongModalThemDiaDiem">Hủy</button>
                            <button type="button" class="btn btn-trip-primary rounded-pill px-4" @click="luuDiaDiemMoi">
                                <i class="bx bx-plus-circle me-1"></i>Thêm vào lịch trình
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </template>

        <!-- MODAL: LỊCH TRÌNH ĐƯỢC CỘNG ĐỒNG CHIA SẺ -->
        <div v-if="hienModalCongDong" class="community-modal-backdrop d-flex align-items-center justify-content-center p-3" @click.self="hienModalCongDong = false">
            <div class="bg-white rounded-4 shadow-lg overflow-hidden d-flex flex-column" style="max-width: 920px; width: 100%; max-height: 88vh;">
                <div class="d-flex justify-content-between align-items-center px-4 py-3 border-bottom bg-light">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-circle d-flex align-items-center justify-content-center" style="width: 38px; height: 38px; background: #E0F2FE; color: #126782;">
                            <i class="bx bx-world fs-4"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0">Lịch Trình Được Cộng Đồng Chia Sẻ</h5>
                            <small class="text-muted">Khám phá và xem chi tiết hành trình của các du khách khác tại Đà Nẵng</small>
                        </div>
                    </div>
                    <button type="button" class="btn-close" @click="hienModalCongDong = false"></button>
                </div>

                <div class="px-4 py-3 border-bottom">
                    <div class="input-group">
                        <span class="input-group-text bg-white border-end-0"><i class="bx bx-search text-muted"></i></span>
                        <input
                            type="text"
                            class="form-control border-start-0"
                            v-model="tuKhoaCongDong"
                            placeholder="Tìm theo tên lịch trình, tác giả hoặc địa điểm..."
                        />
                    </div>
                </div>

                <div class="p-4 overflow-auto flex-grow-1">
                    <div v-if="dangTaiCongDong" class="text-center py-5">
                        <div class="spinner-border text-primary mb-2" role="status"></div>
                        <div class="text-muted small">Đang tải danh sách lịch trình cộng đồng...</div>
                    </div>

                    <div v-else-if="danhSachCongDongLoc.length === 0" class="text-center py-5 text-muted">
                        <i class="bx bx-map-pin fs-1 d-block mb-2 opacity-50"></i>
                        <div class="fw-semibold">Chưa có lịch trình cộng đồng nào được chia sẻ</div>
                        <small>Khi người dùng khác chia sẻ lịch trình lên cộng đồng, bạn sẽ thấy tất cả tại đây.</small>
                    </div>

                    <div v-else class="row g-3">
                        <div v-for="plan in danhSachCongDongLoc" :key="plan.id" class="col-md-6">
                            <div class="border rounded-4 p-3 h-100 d-flex flex-column justify-content-between bg-white shadow-sm">
                                <div>
                                    <div class="d-flex gap-3 mb-2">
                                        <img
                                            :src="plan.image || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=400&auto=format&fit=crop&q=80'"
                                            class="rounded-3 object-fit-cover flex-shrink-0"
                                            style="width: 88px; height: 76px;"
                                            :alt="plan.name"
                                        />
                                        <div class="min-w-0 flex-grow-1">
                                            <div class="d-flex align-items-center gap-1 mb-1">
                                                <span class="badge bg-info-subtle text-primary rounded-pill" style="font-size: 0.68rem;">
                                                    {{ plan.days }} Ngày • {{ plan.stops_count || 0 }} điểm
                                                </span>
                                                <span class="badge bg-light text-secondary border rounded-pill" style="font-size: 0.68rem;">
                                                    {{ plan.total_km || 0 }} km
                                                </span>
                                            </div>
                                            <h6 class="fw-bold text-dark mb-1 text-truncate" :title="plan.name">{{ plan.name }}</h6>
                                            <div class="small text-muted d-flex align-items-center gap-1">
                                                <i class="bx bx-user-circle"></i>
                                                <span class="text-truncate">{{ plan.author || 'Du khách SmartTrip' }}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="plan.stops_names && plan.stops_names.length" class="d-flex flex-wrap gap-1 mb-2">
                                        <span v-for="(st, idx) in plan.stops_names" :key="idx" class="badge bg-light text-dark border rounded-pill fw-normal" style="font-size: 0.7rem;">
                                            {{ st }}
                                        </span>
                                    </div>
                                </div>
                                <div class="d-flex justify-content-between align-items-center pt-2 border-top mt-2">
                                    <span class="small fw-semibold text-teal">
                                        Ngân sách: {{ dinhDangTienVND(plan.budget || 0) }}
                                    </span>
                                    <button type="button" class="btn btn-sm btn-primary rounded-pill px-3 fw-bold" @click="chonLichTrinhCongDong(plan)">
                                        Xem chi tiết <i class="bx bx-right-arrow-alt ms-1"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: ĐỔI TÊN LỊCH TRÌNH -->
        <div v-if="hienModalDoiTen" class="community-modal-backdrop d-flex align-items-center justify-content-center p-3" @click.self="hienModalDoiTen = false">
            <div class="bg-white rounded-4 shadow-lg p-4" style="max-width: 440px; width: 100%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="fw-bold text-dark mb-0">Đổi Tên Lịch Trình</h5>
                    <button type="button" class="btn-close" @click="hienModalDoiTen = false"></button>
                </div>
                <div class="mb-3">
                    <label class="form-label small fw-bold">Tên lịch trình mới *</label>
                    <input type="text" class="form-control rounded-3" v-model="tieuDeTam" placeholder="Nhập tên mới cho lịch trình..." @keyup.enter="xacNhanDoiTenLichTrinh" />
                </div>
                <div class="d-flex justify-content-end gap-2">
                    <button type="button" class="btn btn-light rounded-pill px-4" @click="hienModalDoiTen = false">Hủy</button>
                    <button type="button" class="btn btn-trip-primary rounded-pill px-4 fw-bold" @click="xacNhanDoiTenLichTrinh">Lưu Tên Mới</button>
                </div>
            </div>
        </div>

        <!-- MODAL: CHUYỂN ĐỔI NHANH KHÁCH SẠN / ĐỊA ĐIỂM -->
        <div v-if="hienModalDoiNhanh" class="community-modal-backdrop d-flex align-items-center justify-content-center p-3" @click.self="hienModalDoiNhanh = false">
            <div class="bg-white rounded-4 shadow-lg overflow-hidden d-flex flex-column" style="max-width: 720px; width: 100%; max-height: 86vh;">
                <div class="d-flex justify-content-between align-items-center px-4 py-3 border-bottom bg-light">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-circle d-flex align-items-center justify-content-center" style="width: 38px; height: 38px; background: #EDE9FE; color: #6D28D9;">
                            <i class="bx bx-sync fs-4"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0">
                                {{ doiNhanhMode === 'hotel' ? 'Đổi Nhanh Khách Sạn Lưu Trú' : 'Đổi Nhanh Địa Điểm Tham Quan' }}
                            </h5>
                            <small class="text-muted">
                                Đang chọn: <strong>{{ doiNhanhTargetItem?.ten || 'Điểm hiện tại' }}</strong>
                                <span v-if="doiNhanhMode === 'hotel'"> • Áp dụng đồng bộ cho toàn bộ lịch trình</span>
                            </small>
                        </div>
                    </div>
                    <button type="button" class="btn-close" @click="hienModalDoiNhanh = false"></button>
                </div>

                <div class="px-4 pt-3 pb-2 border-bottom bg-white">
                    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                        <div v-if="doiNhanhMode === 'hotel'" class="btn-group btn-group-sm" role="group">
                            <button
                                type="button"
                                class="btn rounded-pill me-1"
                                :class="doiNhanhTab === 'nearby' ? 'btn-primary fw-bold' : 'btn-light border'"
                                @click="doiNhanhTab = 'nearby'"
                            >
                                📍 Khách sạn lân cận
                            </button>
                            <button
                                type="button"
                                class="btn rounded-pill"
                                :class="doiNhanhTab === 'all' ? 'btn-primary fw-bold' : 'btn-light border'"
                                @click="doiNhanhTab = 'all'"
                            >
                                🏨 Tự chọn khách sạn khác
                            </button>
                        </div>
                        <div v-else class="small text-muted fw-semibold">
                            Chọn điểm thay thế cùng khu vực hoặc tự tìm địa điểm khác:
                        </div>

                        <button
                            v-if="danhSachDoiNhanhLoc.length > 0"
                            type="button"
                            class="btn btn-sm rounded-pill px-3 fw-bold"
                            style="background: linear-gradient(135deg, #126782 0%, #17BEBB 100%); color: #fff; border: 0;"
                            @click="doiNhanhGanNhat"
                        >
                            <i class="bx bx-zap me-1"></i>Đổi nhanh {{ doiNhanhMode === 'hotel' ? 'KS lân cận gần nhất' : 'điểm lân cận gần nhất' }}
                        </button>
                    </div>

                    <div class="input-group input-group-sm">
                        <span class="input-group-text bg-light border-end-0"><i class="bx bx-search text-muted"></i></span>
                        <input
                            type="text"
                            class="form-control border-start-0"
                            v-model="tuKhoaDoiNhanh"
                            :placeholder="doiNhanhMode === 'hotel' ? 'Tìm tên khách sạn, khu vực, mức giá...' : 'Tìm tên địa điểm, danh mục, địa chỉ...'"
                        />
                    </div>
                </div>

                <div class="p-3 overflow-auto flex-grow-1" style="background: #F8FAFC;">
                    <div v-if="danhSachDoiNhanhLoc.length === 0" class="text-center py-4 text-muted small">
                        Không tìm thấy lựa chọn phù hợp với từ khóa hiện tại.
                    </div>
                    <div v-else class="d-flex flex-column gap-2">
                        <div
                            v-for="cand in danhSachDoiNhanhLoc"
                            :key="cand.ma_dia_diem"
                            class="bg-white border rounded-3 p-3 d-flex justify-content-between align-items-center gap-3 shadow-sm"
                        >
                            <div class="min-w-0 flex-grow-1">
                                <div class="d-flex align-items-center gap-2 flex-wrap mb-1">
                                    <strong class="text-dark font-14">{{ cand.ten_dia_diem }}</strong>
                                    <span class="badge rounded-pill font-10 px-2" style="background: #E0F2FE; color: #0369A1;">
                                        📏 Cách {{ cand._distKm.toFixed(1) }} km
                                    </span>
                                    <span class="badge rounded-pill font-10 px-2 bg-light text-secondary border">
                                        {{ cand.ten_danh_muc }}
                                    </span>
                                </div>
                                <div class="font-11 text-muted text-truncate mb-1">
                                    <i class="bx bx-map-pin me-1"></i>{{ cand.dia_chi || 'Đà Nẵng' }}
                                </div>
                                <div class="font-12 fw-bold" :style="{ color: doiNhanhMode === 'hotel' ? '#6D28D9' : '#126782' }">
                                    <span v-if="doiNhanhMode === 'hotel'">
                                        🏨 {{ Number(cand.gia_tham_khao || 0) > 0 ? dinhDangTienVND(cand.gia_tham_khao) + ' / đêm' : 'Miễn phí / Liên hệ' }}
                                    </span>
                                    <span v-else>
                                        🎟️ {{ Number(cand.gia_tham_khao || 0) > 0 ? dinhDangTienVND(cand.gia_tham_khao) + ' / khách' : 'Miễn phí tham quan' }}
                                    </span>
                                </div>
                            </div>
                            <button
                                type="button"
                                class="btn btn-sm btn-trip-primary rounded-pill px-3 flex-shrink-0"
                                @click="chonDoiNhanhUngVien(cand)"
                            >
                                Chọn đổi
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
import banDoLib, { createOpenFreeMapLayer, fetchValhallaDirectRoute } from '@/utils/openfreemap';

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function chuanHoaMaPoi(val) {
    const id = val !== null && val !== undefined ? String(val).trim() : '';
    return id && id !== '0' ? id : '';
}

function chuanHoaNgayIso(val) {
    if (!val) return '';
    const match = String(val).trim().match(/^\d{4}-\d{2}-\d{2}/);
    return match ? match[0] : '';
}

export default {
    name: 'LichTrinhToiUuComponent',
    data() {
        return {
            ngayHienTai: 1,
            dangTaiDuLieu: false,
            coLichTrinh: false,
            hienModalDoiTen: false,
            tieuDeTam: '',
            dangTinhToanLai: false,
            dangLuuLichTrinh: false,
            hienModalCongDong: false,
            dangTaiCongDong: false,
            tuKhoaCongDong: '',
            danhSachCongDong: [],
            banDoLoTrinh: null,
            lopDanhDauLoTrinh: null,
            banDoModalThemDiem: null,
            ghimModalThemDiem: null,
            doiTuongModal: null,
            danhSachDiaDiemKhaDung: [],
            idDiaDiemDaChon: '',
            tuKhoaThemDiem: '',
            moDropdownTimDiemModal: false,
            dangTaiGoiYModal: false,
            goiYDbModal: [],
            goiYBanDoModal: [],
            boHenGioTimDiemModal: null,
            hienModalDoiNhanh: false,
            doiNhanhMode: 'poi',
            doiNhanhTargetItem: null,
            doiNhanhTargetDay: null,
            doiNhanhTargetIndex: -1,
            doiNhanhTab: 'nearby',
            tuKhoaDoiNhanh: '',
            _routeRenderSeq: 0,
            cheDoChiDiemDaChon: false,
            daChinhSuaThuCong: false,
            chiTietChiPhiTuServer: null,
            phanTichThoiTietServer: null,
            phanTichSoThichServer: null,
            phanTichMuaServer: null,
            khachSanChonServer: null,
            thongTinChuyenDi: {
                ma_lich_trinh: null,
                maHienThi: '#AI-NEW',
                tieuDe: 'Lịch trình Đà Nẵng 3N2Đ Thông Minh',
                soNgay: 3,
                ngayBatDau: '',
                ngayKetThuc: '',
                nganSach: 5000000,
                tongChiPhiDaLuu: 0,
                soKhach: 2,
                phuongTien: 'xe_may',
                nhanPhuongTien: 'Xe máy tự lái',
                nhipDo: 'vua_phai',
                nhanNhipDo: 'Vừa phải',
                tiLePhuHop: 96.5,
                tongQuangDuongKm: 0,
                chuoiThoiGian: 'Lịch trình đề xuất 3 ngày',
                nhanTrangThai: 'Đang thiết kế'
            },
            diaDiemMoi: {
                ma_dia_diem: null,
                ma_danh_muc: 'DM01',
                ten: '',
                danhMuc: 'Tham quan & Check-in',
                gioDen: '14:00',
                gioRoi: '15:30',
                khungGio: '14:00 – 15:30',
                chiPhiUocTinh: 0,
                giaThamKhao: 0,
                moTa: '',
                daKhoa: true,
                diaChi: 'Đà Nẵng',
                vi_do: 16.0544,
                kinh_do: 108.2022
            },
            duLieuTheoNgay: {
                1: {
                    soChang: 0,
                    tongQuangDuong: '0',
                    thoiGianDiChuyen: '0 phút',
                    gioBatDauNgay: '07:30',
                    gioKetThucNgay: '22:00',
                    coSuKienCauRong: false,
                    thoiTiet: null,
                    diemXuatPhat: {
                        ten: 'Trung tâm Thành phố Đà Nẵng',
                        ghiChu: 'Điểm xuất phát tối ưu tuyến OpenFreeMap'
                    },
                    danhSachDiem: []
                }
            }
        };
    },
    computed: {
        danhSachSoNgay() {
            return Object.keys(this.duLieuTheoNgay).map(Number).sort((a, b) => a - b);
        },
        danhSachCongDongLoc() {
            const kw = (this.tuKhoaCongDong || '').trim().toLowerCase();
            if (!kw) return this.danhSachCongDong;
            return this.danhSachCongDong.filter(p =>
                (p.name || p.ten || '').toLowerCase().includes(kw) ||
                (p.author || '').toLowerCase().includes(kw) ||
                (p.stops_names || []).some(s => String(s).toLowerCase().includes(kw))
            );
        },
        costingValhalla() {
            const pt = this.thongTinChuyenDi.phuongTien;
            if (pt === 'o_to' || pt === 'car') return 'auto';
            if (pt === 'di_bo' || pt === 'walk') return 'pedestrian';
            return 'motorcycle';
        },
        gioBatDauMacDinhTheoNhipDo() {
            return this.thongTinChuyenDi.nhipDo === 'day_dac' ? '07:00' : '07:30';
        },
        gioKetThucMacDinhTheoNhipDo() {
            return (this.thongTinChuyenDi.nhipDo === 'thong_tha' || this.thongTinChuyenDi.nhipDo === 'thu_tha')
                ? '21:30'
                : '22:00';
        },
        nhanKhungGioNhipDo() {
            return `${this.gioBatDauMacDinhTheoNhipDo}–${this.gioKetThucMacDinhTheoNhipDo}`;
        },
        duLieuNgayDangChon() {
            return this.duLieuTheoNgay[this.ngayHienTai] || this.duLieuTheoNgay[this.danhSachSoNgay[0]] || {
                soChang: 0,
                tongQuangDuong: '0',
                thoiGianDiChuyen: '0 phút',
                gioBatDauNgay: this.gioBatDauMacDinhTheoNhipDo,
                gioKetThucNgay: this.gioKetThucMacDinhTheoNhipDo,
                coSuKienCauRong: false,
                thoiTiet: null,
                diemXuatPhat: { ten: 'Trung tâm Đà Nẵng', ghiChu: '' },
                danhSachDiem: []
            };
        },
        tongSoDiaDiem() {
            return this.danhSachSoNgay.reduce((acc, d) => acc + (this.duLieuTheoNgay[d]?.danhSachDiem?.length || 0), 0);
        },
        soDiaDiemDaKhoa() {
            return this.danhSachSoNgay.reduce((acc, d) => {
                const pois = this.duLieuTheoNgay[d]?.danhSachDiem || [];
                return acc + pois.filter(p => p.daKhoa).length;
            }, 0);
        },
        soDiemChoToiUu() {
            return this.danhSachSoNgay.reduce((acc, d) => {
                const pois = this.duLieuTheoNgay[d]?.danhSachDiem || [];
                return acc + pois.filter(p => p.choToiUu).length;
            }, 0);
        },
        danhSachDoiNhanhLoc() {
            const target = this.doiNhanhTargetItem;
            const refLat = Number(target?.vi_do || 16.0612);
            const refLng = Number(target?.kinh_do || 108.2278);
            const currentId = chuanHoaMaPoi(target?.ma_dia_diem);
            const kw = this.boDau(this.tuKhoaDoiNhanh);
            const used = new Set(this.danhSachIdDaSuDung);

            let pool = (this.danhSachDiaDiemKhaDung || []).filter(p => {
                const pid = chuanHoaMaPoi(p.ma_dia_diem);
                if (!pid || pid === currentId) return false;
                const isHotel = String(p.ma_danh_muc || '') === 'DM09'
                    || this.boDau(p.ten_danh_muc).includes('khach san')
                    || this.boDau(p.ten_danh_muc).includes('resort');
                if (this.doiNhanhMode === 'hotel') {
                    return isHotel;
                }
                if (isHotel) return false;
                return !used.has(pid);
            });

            if (kw) {
                pool = pool.filter(p => {
                    const hay = this.boDau(`${p.ten_dia_diem} ${p.dia_chi} ${p.ten_danh_muc} ${p.gia_tham_khao}`);
                    return hay.includes(kw);
                });
            }

            const withDist = pool.map(p => ({
                ...p,
                _distKm: this.tinhKhoangCachDuongBoKm(refLat, refLng, Number(p.vi_do || 16.0544), Number(p.kinh_do || 108.2022))
            }));

            withDist.sort((a, b) => a._distKm - b._distKm);
            if (this.doiNhanhMode === 'hotel' && this.doiNhanhTab === 'nearby' && !kw) {
                return withDist.slice(0, 12);
            }
            return withDist.slice(0, 40);
        },
        danhSachIdDaSuDung() {
            const seen = new Set();
            this.danhSachSoNgay.forEach(d => {
                (this.duLieuTheoNgay[d]?.danhSachDiem || []).forEach(p => {
                    const id = chuanHoaMaPoi(p.ma_dia_diem);
                    if (id) seen.add(id);
                });
            });
            return Array.from(seen);
        },
        diaDiemAiGoiY() {
            const used = new Set(this.danhSachIdDaSuDung);
            return this.danhSachDiaDiemKhaDung.find(p => {
                const id = chuanHoaMaPoi(p.ma_dia_diem);
                return id && !used.has(id) && String(p.ma_danh_muc || '') !== 'DM09';
            }) || null;
        },
        danhSachGoiYDbModal() {
            const kw = this.boDau(this.tuKhoaThemDiem);
            if (!kw || kw.length < 2) return [];
            const seen = new Set();
            const merged = [];
            for (const item of this.goiYDbModal || []) {
                const id = chuanHoaMaPoi(item.ma_dia_diem);
                if (id && !seen.has(id)) {
                    seen.add(id);
                    merged.push(item);
                }
            }
            for (const item of this.danhSachDiaDiemKhaDung || []) {
                const id = chuanHoaMaPoi(item.ma_dia_diem);
                if (!id || seen.has(id)) continue;
                const hay = this.boDau(`${item.ten_dia_diem} ${item.dia_chi} ${item.ten_danh_muc} ${id}`);
                if (hay.includes(kw)) {
                    seen.add(id);
                    merged.push(item);
                }
            }
            return merged.slice(0, 8);
        },
        thongKeNganSach() {
            const budget = Math.max(1, Number(this.thongTinChuyenDi.nganSach || 5000000));

            if (this.chiTietChiPhiTuServer && !this.daChinhSuaThuCong) {
                const sv = this.chiTietChiPhiTuServer;
                const chiPhiVe = Number(sv.chi_phi_ve || 0);
                const chiPhiAnUong = Number(sv.chi_phi_an_uong || 0);
                const chiPhiLuuTru = Number(sv.chi_phi_luu_tru || 0);
                const chiPhiDiChuyen = Number(sv.chi_phi_di_chuyen || 0);
                const totalEstimated = Number(sv.tong_chi_phi || (chiPhiVe + chiPhiAnUong + chiPhiLuuTru + chiPhiDiChuyen));
                const remaining = Math.max(0, budget - totalEstimated);
                const denom = Math.max(budget, totalEstimated, 1);

                const ticketsPct = Math.round((chiPhiVe / denom) * 100);
                const foodPct = Math.round((chiPhiAnUong / denom) * 100);
                const hotelPct = Math.round((chiPhiLuuTru / denom) * 100);
                const transportPct = Math.round((chiPhiDiChuyen / denom) * 100);
                const reservePct = Math.max(0, 100 - ticketsPct - foodPct - hotelPct - transportPct);
                const ratioPercent = Number(sv.ty_le_su_dung_ngan_sach_pct ?? Math.round((totalEstimated / budget) * 1000) / 10);

                const tienDuPhong = Number(
                    sv.tien_du_phong_de_xuat ?? Math.min(1000000, Math.round(Math.max(100000, totalEstimated * 0.1) / 10000) * 10000)
                );

                return {
                    chiPhiVe,
                    chiPhiAnUong,
                    chiPhiLuuTru,
                    chiPhiDiChuyen,
                    tongUocTinh: totalEstimated,
                    conLai: remaining,
                    tiLePhanTram: ratioPercent,
                    trongNganSach: totalEstimated <= budget,
                    tienDuPhong,
                    canhBaoNganSach: sv.canh_bao_ngan_sach || null,
                    phanTramVe: ticketsPct,
                    phanTramAnUong: foodPct,
                    phanTramLuuTru: hotelPct,
                    phanTramDiChuyen: transportPct,
                    phanTramDuPhong: reservePct
                };
            }

            const soNgay = Math.max(1, Number(this.thongTinChuyenDi.soNgay || 1));
            const soDem = Math.max(0, soNgay - 1);
            const soKhach = Math.max(1, Number(this.thongTinChuyenDi.soKhach || 2));
            const soPhong = Math.max(1, Math.ceil(soKhach / 2));

            let ticketsCost = 0;
            let diningStopsCost = 0;
            let mealStopsCount = 0;
            let hotelPricePerNight = Number(this.khachSanChonServer?.gia_phong || 0);
            let explicitHotelTotal = 0;

            this.danhSachSoNgay.forEach(d => {
                (this.duLieuTheoNgay[d]?.danhSachDiem || []).forEach(p => {
                    if (p.laDiemNghiKhachSan) {
                        if (hotelPricePerNight <= 0 && Number(p.giaThamKhao || 0) > 0) {
                            hotelPricePerNight = Number(p.giaThamKhao);
                        }
                        if (p.la_dem_tinh_tien && Number(p.chiPhiUocTinh || 0) > 0) {
                            explicitHotelTotal += Number(p.chiPhiUocTinh);
                        }
                        return;
                    }
                    const stopCost = Number(p.chiPhiUocTinh || 0);
                    const isMealOrCafe = Boolean(p.loai_bua_an)
                        || p.loaiDiemDung === 'am_thuc'
                        || String(p.maDanhMuc || '') === 'DM04'
                        || p.laDiemNghiTaiCho;
                    if (isMealOrCafe) {
                        diningStopsCost += stopCost;
                        if (p.loai_bua_an || String(p.maDanhMuc || '') === 'DM04') {
                            mealStopsCount += 1;
                        }
                    } else {
                        ticketsCost += stopCost;
                    }
                });
            });

            const km = Number(this.thongTinChuyenDi.tongQuangDuongKm || 0);
            const pt = this.thongTinChuyenDi.phuongTien;
            let transportCost = 0;
            if (km > 0 && pt !== 'di_bo') {
                if (pt === 'o_to') {
                    transportCost = Math.round(Math.max(30000, km * 9000 * Math.max(1, Math.ceil(soKhach / 4))) / 1000) * 1000;
                } else {
                    transportCost = Math.round(Math.max(10000, km * 1200 * Math.max(1, Math.ceil(soKhach / 2))) / 1000) * 1000;
                }
            }

            // Chế độ chỉ tối ưu các điểm đã chọn: chỉ cộng đúng các điểm ăn uống người dùng chọn, không tự chèn bữa ảo
            let foodCost = 0;
            if (this.cheDoChiDiemDaChon) {
                foodCost = diningStopsCost;
            } else {
                const expectedMeals = soNgay * 3;
                const missingMeals = Math.max(0, expectedMeals - mealStopsCount);
                const perMissingMeal = Math.max(30000, Math.min(45000, Math.round(budget / Math.max(1, expectedMeals * soKhach))));
                foodCost = diningStopsCost > 0
                    ? Math.round((diningStopsCost + (missingMeals * soKhach * perMissingMeal)) / 1000) * 1000
                    : (this.chiTietChiPhiTuServer?.chi_phi_an_uong !== undefined
                        ? Number(this.chiTietChiPhiTuServer.chi_phi_an_uong)
                        : soNgay * soKhach * 120000);
            }

            let hotelCost = 0;
            if (soDem > 0 || (this.cheDoChiDiemDaChon && explicitHotelTotal > 0)) {
                hotelCost = explicitHotelTotal > 0
                    ? explicitHotelTotal
                    : (hotelPricePerNight > 0 ? hotelPricePerNight * Math.max(1, soDem) * soPhong : 0);
            }

            let totalEstimated = ticketsCost + foodCost + hotelCost + transportCost;
            if (!this.daChinhSuaThuCong && Number(this.thongTinChuyenDi.tongChiPhiDaLuu || 0) > 0) {
                totalEstimated = Number(this.thongTinChuyenDi.tongChiPhiDaLuu);
                const residual = Math.max(0, totalEstimated - ticketsCost - foodCost - transportCost);
                if (soDem > 0 && hotelCost <= 0 && residual > 0) {
                    hotelCost = residual;
                }
            }

            const remaining = Math.max(0, budget - totalEstimated);
            const denom = Math.max(budget, totalEstimated, 1);

            const ticketsPct = Math.round((ticketsCost / denom) * 100);
            const foodPct = Math.round((foodCost / denom) * 100);
            const hotelPct = Math.round((hotelCost / denom) * 100);
            const transportPct = Math.round((transportCost / denom) * 100);
            const reservePct = Math.max(0, 100 - ticketsPct - foodPct - hotelPct - transportPct);
            const ratioPercent = Math.round((totalEstimated / budget) * 1000) / 10;
            const tienDuPhong = Math.min(1000000, Math.round(Math.max(100000, totalEstimated * 0.1) / 10000) * 10000);

            return {
                chiPhiVe: ticketsCost,
                chiPhiAnUong: foodCost,
                chiPhiLuuTru: hotelCost,
                chiPhiDiChuyen: transportCost,
                tongUocTinh: totalEstimated,
                conLai: remaining,
                tiLePhanTram: ratioPercent,
                trongNganSach: totalEstimated <= budget,
                tienDuPhong,
                canhBaoNganSach: null,
                phanTramVe: ticketsPct,
                phanTramAnUong: foodPct,
                phanTramLuuTru: hotelPct,
                phanTramDiChuyen: transportPct,
                phanTramDuPhong: reservePct
            };
        }
    },
    watch: {
        '$route.query.id'(newId) {
            if (newId) {
                this.taiLichTrinhTheoId(newId);
            } else if (!this.$route.query.pois) {
                this.coLichTrinh = false;
            }
        },
        ngayHienTai() {
            this.$nextTick(() => {
                this.veBanDoTheoNgay();
            });
        }
    },
    mounted() {
        if (window.bootstrap && this.$refs.addPoiModalRef) {
            this.doiTuongModal = new window.bootstrap.Modal(this.$refs.addPoiModalRef);
        }
        this.taiDanhSachDiaDiem();
        this.khoiTaoLichTrinh();
    },
    beforeUnmount() {
        if (this.boHenGioTimDiemModal) {
            clearTimeout(this.boHenGioTimDiemModal);
            this.boHenGioTimDiemModal = null;
        }
        if (this.banDoModalThemDiem) {
            this.banDoModalThemDiem.remove();
            this.banDoModalThemDiem = null;
            this.ghimModalThemDiem = null;
        }
        if (this.banDoLoTrinh) {
            this.banDoLoTrinh.remove();
            this.banDoLoTrinh = null;
        }
    },
    methods: {
        boDau(str) {
            return String(str || '')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd')
                .replace(/Đ/g, 'D')
                .toLowerCase();
        },
        tinhKhoangCachDuongBoKm(lat1, lng1, lat2, lng2) {
            const R = 6371;
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLng = (lng2 - lng1) * Math.PI / 180;
            const a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180)
                * Math.sin(dLng / 2) * Math.sin(dLng / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return Number((R * c * 1.28).toFixed(1));
        },
        dinhDangTienVND(val) {
            if (val === null || val === undefined || Number.isNaN(Number(val))) return '0 đ';
            return new Intl.NumberFormat('vi-VN').format(Math.round(Number(val))) + ' đ';
        },
        anhXaPhuongTien(val) {
            if (val === 'car' || val === 'o_to') return { api: 'o_to', label: 'Ô tô / Taxi Grab' };
            if (val === 'walk' || val === 'di_bo') return { api: 'di_bo', label: 'Đi bộ & Xe đạp' };
            return { api: 'xe_may', label: 'Xe máy tự lái' };
        },
        anhXaNhipDo(val) {
            if (val === 'thong_tha' || val === 'thu_tha') return { api: 'thong_tha', label: 'Thong thả' };
            if (val === 'day_dac') return { api: 'day_dac', label: 'Dày đặc' };
            return { api: 'vua_phai', label: 'Vừa phải' };
        },
        nhanBadgeDiemDung(item) {
            if (item.laSuKienCauRong) return '🔥 Sự kiện Cầu Rồng';
            if (item.laDiemNghiKhachSan) {
                const mapRole = {
                    khach_san_xuat_phat: '🏨 Khởi hành sáng',
                    khach_san_nghi_trua: '🏨 Nghỉ trưa khách sạn',
                    khach_san_ve_dem: '🌙 Về nghỉ đêm'
                };
                return mapRole[item.loaiDiemDung] || '🏨 Khách sạn nghỉ ngơi';
            }
            if (item.laDiemNghiTaiCho) return '🍽️ Nghỉ trưa tại chỗ';
            return item.danhMuc || 'Khám phá';
        },
        hienThiChiPhiItem(item) {
            if (!item) return 'Miễn phí tham quan';
            if (item.chi_phi_hien_thi_label) return item.chi_phi_hien_thi_label;
            return item.thongTinVe || 'Miễn phí tham quan';
        },
        styleChiPhiItem(item) {
            if (item?.la_dem_tinh_tien === true) {
                return {
                    color: '#6D28D9',
                    backgroundColor: '#EDE9FE',
                    borderColor: '#C4B5FD',
                    fontWeight: '700'
                };
            }
            const label = String(item?.chi_phi_hien_thi_label || item?.thongTinVe || '');
            const isMutedNote = (item?.laDiemNghiKhachSan && !item?.la_dem_tinh_tien)
                || label.includes('Đã tính vào tiền phòng')
                || label.includes('Nghỉ trưa tại phòng')
                || label.includes('Trả phòng')
                || label.includes('Kết thúc lịch trình')
                || label === 'Điểm neo lưu trú';
            if (isMutedNote) {
                return { color: '#64748B', backgroundColor: '#F8FAFC', borderColor: '#E2E8F0', fontWeight: '500' };
            }
            return {};
        },
        styleBadgeBuaAn(loaiBuaAn) {
            if (loaiBuaAn === 'an_sang') return { backgroundColor: '#FEF3C7', color: '#B45309', border: '1px solid #FDE68A' };
            if (loaiBuaAn === 'an_trua') return { backgroundColor: '#FFEDD5', color: '#C2410C', border: '1px solid #FED7AA' };
            if (loaiBuaAn === 'an_toi') return { backgroundColor: '#FCE7F3', color: '#9D174D', border: '1px solid #FBCFE8' };
            return { backgroundColor: '#FFE4E6', color: '#BE123C' };
        },
        nhanMacDinhBuaAn(loaiBuaAn) {
            if (loaiBuaAn === 'an_sang') return '🍳 Bữa sáng';
            if (loaiBuaAn === 'an_trua') return '🍲 Bữa trưa';
            if (loaiBuaAn === 'an_toi') return '🍽️ Bữa tối';
            return '';
        },
        theKhopNguoiDungList(item) {
            const raw = item?.the_khop_voi_nguoi_dung;
            if (Array.isArray(raw)) return raw.filter(Boolean);
            if (typeof raw === 'string' && raw.trim()) {
                return raw.split(',').map(s => s.trim()).filter(Boolean);
            }
            return [];
        },
        taiDanhSachDiaDiem() {
            api.get('/api/khach-hang/dia-diem/get-data')
                .then(res => {
                    if (res.data && res.data.status && res.data.data) {
                        const raw = res.data.data.locations || res.data.data.pois || [];
                        this.danhSachDiaDiemKhaDung = raw.map(item => ({
                            ma_dia_diem: chuanHoaMaPoi(item.ma_dia_diem || item.id),
                            ma_danh_muc: item.ma_danh_muc || item.category || '',
                            ten_dia_diem: item.ten_dia_diem || item.name || item.ten || '',
                            ten_danh_muc: item.ten_danh_muc || item.category_name || item.danhMuc_name || 'Khám phá',
                            gia_tham_khao: Number(item.gia_tham_khao || 0),
                            gio_mo_cua: item.gio_mo_cua || '',
                            gio_dong_cua: item.gio_dong_cua || '',
                            dia_chi: item.dia_chi || item.district || 'Đà Nẵng',
                            mo_ta: item.mo_ta || item.description || item.moTa || '',
                            link_dat_phong: item.link_dat_phong || '',
                            vi_do: Number(item.vi_do ?? item.lat ?? 16.0544),
                            kinh_do: Number(item.kinh_do ?? item.lng ?? 108.2022)
                        })).filter(item => item.ma_dia_diem && item.ten_dia_diem);
                    }
                })
                .catch(() => {});
        },
        khoiTaoLichTrinh() {
            const q = this.$route.query || {};
            const tp = this.anhXaPhuongTien(q.transport);
            const pc = this.anhXaNhipDo(q.pace);

            this.thongTinChuyenDi.soNgay = Math.max(1, Math.min(14, Number(q.days || 3)));
            this.thongTinChuyenDi.nganSach = Number(q.budget || 5000000);
            this.thongTinChuyenDi.soKhach = Number(q.guests || 2);
            this.thongTinChuyenDi.phuongTien = tp.api;
            this.thongTinChuyenDi.nhanPhuongTien = tp.label;
            this.thongTinChuyenDi.nhipDo = pc.api;
            this.thongTinChuyenDi.nhanNhipDo = pc.label;

            if (q.id) {
                this.cheDoChiDiemDaChon = false;
                this.taiLichTrinhTheoId(q.id);
            } else if (q.pois) {
                const poiIds = Array.from(new Set(
                    String(q.pois).split(',').map(s => chuanHoaMaPoi(s)).filter(Boolean)
                ));
                this.cheDoChiDiemDaChon = (q.mode === 'selected_only') || (!q.days && !q.budget);
                if (poiIds.length > 0) {
                    this.taoLichTrinhTuPois(poiIds);
                } else {
                    this.coLichTrinh = false;
                }
            } else {
                this.cheDoChiDiemDaChon = false;
                this.coLichTrinh = false;
            }
        },
        taoLichTrinhTuPois(poiIds) {
            this.dangTaiDuLieu = true;
            api.post('/api/khach-hang/lich-trinh/goi-y', {
                so_ngay: this.thongTinChuyenDi.soNgay,
                ngan_sach: this.thongTinChuyenDi.nganSach,
                phuong_tien: this.thongTinChuyenDi.phuongTien,
                nhip_do: this.thongTinChuyenDi.nhipDo,
                so_nguoi: this.thongTinChuyenDi.soKhach,
                selected_poi_ids: poiIds,
                only_selected: this.cheDoChiDiemDaChon,
                mode: this.cheDoChiDiemDaChon ? 'selected_only' : 'full_planner'
            }).then(res => {
                if (res.data && res.data.status && res.data.data) {
                    this.capNhatKetQuaGoiY(res.data.data, poiIds);
                    this.coLichTrinh = true;
                } else {
                    this.coLichTrinh = false;
                }
            }).catch(() => {
                this.coLichTrinh = false;
            }).finally(() => {
                this.dangTaiDuLieu = false;
            });
        },
        dienDuLieuLichTrinh(data) {
            const lt = data.lich_trinh || {};
            const days = data.days || [];
            const tp = this.anhXaPhuongTien(lt.phuong_tien);
            const pc = this.anhXaNhipDo(lt.nhip_do);
            const startIso = chuanHoaNgayIso(lt.ngay_bat_dau);
            const endIso = chuanHoaNgayIso(lt.ngay_ket_thuc);

            this.daChinhSuaThuCong = false;
            this.chiTietChiPhiTuServer = null;
            this.phanTichThoiTietServer = null;
            this.phanTichSoThichServer = null;
            this.phanTichMuaServer = null;
            this.khachSanChonServer = null;

            this.thongTinChuyenDi = {
                ma_lich_trinh: lt.ma_lich_trinh,
                maHienThi: `#LT-${lt.ma_lich_trinh}`,
                tieuDe: lt.ten_lich_trinh || 'Kế hoạch du lịch Đà Nẵng',
                soNgay: Math.max(1, days.length),
                ngayBatDau: startIso,
                ngayKetThuc: endIso,
                nganSach: Number(lt.tong_ngan_sach || 5000000),
                tongChiPhiDaLuu: Number(lt.tong_chi_phi_du_kien || 0),
                soKhach: Number(lt.so_nguoi || 2),
                phuongTien: tp.api,
                nhanPhuongTien: tp.label,
                nhipDo: pc.api,
                nhanNhipDo: pc.label,
                tiLePhuHop: Number(lt.ti_le_phu_hop || 95),
                tongQuangDuongKm: days.reduce((s, d) => s + Number(d.total_km ?? d.tong_km ?? 0), 0).toFixed(1),
                chuoiThoiGian: (startIso && endIso) ? `${startIso} – ${endIso}` : `Lịch trình ${days.length} ngày`,
                nhanTrangThai: lt.trang_thai === 'cong_khai' ? 'Đang chia sẻ cộng đồng' : 'Đã lưu hồ sơ'
            };

            this.apDungDuLieuNgay(days);
            this.coLichTrinh = true;
            this.$nextTick(() => {
                this.veBanDoTheoNgay();
            });
        },
        capNhatKetQuaGoiY(d, lockedIds = []) {
            this.daChinhSuaThuCong = false;
            this.chiTietChiPhiTuServer = d.chi_tiet_chi_phi || null;
            this.phanTichThoiTietServer = d.phan_tich_thoi_tiet || null;
            this.phanTichSoThichServer = d.phan_tich_so_thich || null;
            this.phanTichMuaServer = d.phan_tich_mua || null;
            this.khachSanChonServer = d.khach_san_chon || null;

            const isSelectedOnly = d.che_do_toi_uu === 'selected_only';
            if (isSelectedOnly) {
                this.cheDoChiDiemDaChon = true;
                this.thongTinChuyenDi.soNgay = Math.max(1, Number(d.so_ngay || 1));
                this.thongTinChuyenDi.nganSach = Number(d.ngan_sach || this.thongTinChuyenDi.nganSach);
                this.thongTinChuyenDi.tongQuangDuongKm = Number(d.tong_quang_duong_km || 0).toFixed(1);
                if (d.ten_lich_trinh && !this.thongTinChuyenDi.ma_lich_trinh) {
                    this.thongTinChuyenDi.tieuDe = d.ten_lich_trinh;
                }
                if (this.ngayHienTai > this.thongTinChuyenDi.soNgay) {
                    this.ngayHienTai = 1;
                }
            }

            const startIso = chuanHoaNgayIso(d.ngay_khoi_hanh) || this.thongTinChuyenDi.ngayBatDau;
            const endIso = chuanHoaNgayIso(d.ngay_ket_thuc) || this.thongTinChuyenDi.ngayKetThuc;
            if (d.ten_lich_trinh && !this.thongTinChuyenDi.ma_lich_trinh) {
                this.thongTinChuyenDi.tieuDe = d.ten_lich_trinh;
            }
            this.thongTinChuyenDi.ngayBatDau = startIso;
            this.thongTinChuyenDi.ngayKetThuc = endIso;
            if (isSelectedOnly) {
                this.thongTinChuyenDi.chuoiThoiGian = this.thongTinChuyenDi.soNgay === 1
                    ? 'Tuyến tối ưu trong ngày'
                    : `Tuyến tối ưu ${this.thongTinChuyenDi.soNgay} ngày`;
            } else if (startIso && endIso) {
                this.thongTinChuyenDi.chuoiThoiGian = `${startIso} – ${endIso}`;
            }
            this.thongTinChuyenDi.tiLePhuHop = Number(d.ti_le_phu_hop || this.thongTinChuyenDi.tiLePhuHop);
            this.thongTinChuyenDi.tongChiPhiDaLuu = Number(d.tong_chi_phi_du_kien || 0);
            this.apDungDuLieuNgay(d.days || [], lockedIds);
        },
        taiLichTrinhTheoId(id) {
            this.dangTaiDuLieu = true;
            api.get('/api/khach-hang/lich-trinh/chi-tiet', { params: { id } })
                .then(res => {
                    if (res.data && res.data.status && res.data.data && res.data.data.lich_trinh) {
                        this.dienDuLieuLichTrinh(res.data.data);
                    } else {
                        this.coLichTrinh = false;
                        if (this.$toast) {
                            this.$toast.warning(res.data?.message || 'Không tìm thấy lịch trình này.');
                        }
                    }
                })
                .catch(err => {
                    console.error('Lỗi tải chi tiết lịch trình:', err);
                    this.coLichTrinh = false;
                })
                .finally(() => {
                    this.dangTaiDuLieu = false;
                });
        },
        apDungDuLieuNgay(daysArray, lockedIds = []) {
            const colors = ['purple', 'pink', 'cyan'];
            const nextDayData = {};
            const lockedSet = new Set((lockedIds || []).map(id => chuanHoaMaPoi(id)).filter(Boolean));
            const defaultStart = this.gioBatDauMacDinhTheoNhipDo;
            const defaultEnd = this.gioKetThucMacDinhTheoNhipDo;

            daysArray.forEach((d, dayIdx) => {
                const dayNum = Number(d.ngay_thu_may || (dayIdx + 1));
                const stops = d.stops || [];
                const totalKm = Number(d.tong_km ?? d.total_km ?? 0);
                const totalMin = stops.reduce((sum, s) => sum + Number(s.thoi_gian_di_chuyen_phut ?? 0), 0);

                const mappedStops = stops.map((s, idx) => {
                    const maPoi = chuanHoaMaPoi(s.ma_dia_diem);
                    const gioDen = String(s.gio_den || s.gio_bat_dau || defaultStart).slice(0, 5);
                    const gioRoi = String(s.gio_roi || s.gio_ket_thuc || '09:00').slice(0, 5);
                    const tenDm = String(s.ten_danh_muc || 'Khám phá');
                    const ghiChuLower = String(s.ghi_chu || '').toLowerCase();

                    const laDiemNghiKhachSan = Boolean(
                        s.la_diem_nghi_khach_san
                        || ['khach_san_xuat_phat', 'khach_san_nghi_trua', 'khach_san_ve_dem'].includes(s.loai_diem_dung)
                        || String(s.ma_danh_muc || '') === 'DM09'
                        || tenDm.toLowerCase().includes('khách sạn')
                        || tenDm.toLowerCase().includes('resort')
                    );
                    const laDiemNghiTaiCho = Boolean(
                        s.la_diem_nghi_tai_cho
                        || s.loai_diem_dung === 'nghi_trua_tai_cho'
                        || ghiChuLower.includes('nghỉ trưa tại chỗ')
                    );
                    const laSuKienCauRong = Boolean(
                        s.la_su_kien_cau_rong
                        || s.loai_diem_dung === 'su_kien_dac_biet'
                        || (maPoi === 'POI04' && gioDen >= '19:30')
                    );

                    let loaiDiemDung = s.loai_diem_dung || 'tham_quan';
                    if (laDiemNghiKhachSan && !['khach_san_xuat_phat', 'khach_san_nghi_trua', 'khach_san_ve_dem'].includes(loaiDiemDung)) {
                        if (gioDen < '09:30') loaiDiemDung = 'khach_san_xuat_phat';
                        else if (gioDen >= '11:00' && gioDen < '15:00') loaiDiemDung = 'khach_san_nghi_trua';
                        else if (gioDen >= '19:00') loaiDiemDung = 'khach_san_ve_dem';
                    }

                    const cost = Number(s.chi_phi_uoc_tinh ?? s.tong_gia ?? 0);
                    const distKm = Number(s.khoang_cach_km ?? 0);
                    const travelMin = Number(s.thoi_gian_di_chuyen_phut ?? 0);
                    const isLocked = Boolean(s.khoa_diem || (maPoi && lockedSet.has(maPoi)));
                    const fallbackThongTinVe = laDiemNghiKhachSan
                        ? (cost > 0 ? this.dinhDangTienVND(cost) : 'Đã tính vào tiền phòng lưu trú')
                        : (laDiemNghiTaiCho
                            ? (cost > 0 ? this.dinhDangTienVND(cost) : 'Nghỉ trưa tại chỗ')
                            : (cost > 0 ? `Dự toán: ${this.dinhDangTienVND(cost)}` : 'Miễn phí tham quan'));

                    return {
                        ...s,
                        id: maPoi || (Date.now() + idx),
                        ma_dia_diem: maPoi,
                        maDanhMuc: s.ma_danh_muc || '',
                        ten: s.ten_dia_diem,
                        danhMuc: tenDm,
                        mauSac: colors[idx % colors.length],
                        khungGio: `${gioDen} – ${gioRoi}`,
                        gio_den: gioDen,
                        gio_roi: gioRoi,
                        daKhoa: isLocked,
                        lyDoKhoa: isLocked ? 'Khóa cố định' : 'Mở khóa',
                        moTa: s.mo_ta || 'Điểm dừng chân nổi bật tại Đà Nẵng.',
                        thongTinVe: s.chi_phi_hien_thi_label || fallbackThongTinVe,
                        chi_phi_hien_thi_label: s.chi_phi_hien_thi_label || null,
                        la_dem_tinh_tien: Boolean(s.la_dem_tinh_tien),
                        so_phong: Number(s.so_phong || 1),
                        link_dat_phong: s.link_dat_phong || '',
                        loai_bua_an: s.loai_bua_an || null,
                        badge_bua_an: s.badge_bua_an || null,
                        khop_mua_label: s.khop_mua_label || null,
                        scores_detail: s.scores_detail || null,
                        the_khop_voi_nguoi_dung: Array.isArray(s.the_khop_voi_nguoi_dung) ? s.the_khop_voi_nguoi_dung : [],
                        chiPhiUocTinh: cost,
                        giaThamKhao: Number(s.gia_tham_khao || 0),
                        diaChi: s.dia_chi || 'Đà Nẵng',
                        vi_do: Number(s.vi_do || 16.0544),
                        kinh_do: Number(s.kinh_do || 108.2022),
                        loaiDiemDung,
                        laDiemNghiKhachSan,
                        laDiemNghiTaiCho,
                        laSuKienCauRong,
                        badgeSuKien: s.badge_su_kien || null,
                        diChuyen: {
                            khoangCach: `${distKm.toFixed(1)} km`,
                            khoangCachKm: distKm,
                            thoiGian: s.thoi_gian_di_chuyen || `${travelMin} phút`,
                            thoiGianPhut: travelMin,
                            tuyenDuong: s.ghi_chu || 'Tuyến OpenFreeMap tối ưu'
                        }
                    };
                });

                const firstStop = mappedStops[0];
                const lastStop = mappedStops[mappedStops.length - 1];
                const hotelAnchor = mappedStops.find(st => st.laDiemNghiKhachSan) || this.khachSanChonServer;
                const gioBatDauNgay = firstStop?.gio_den || defaultStart;
                const gioKetThucNgay = lastStop?.gio_roi || defaultEnd;
                const coSuKienCauRong = Boolean(d.co_su_kien_cau_rong || mappedStops.some(st => st.laSuKienCauRong));

                nextDayData[dayNum] = {
                    soChang: mappedStops.length,
                    tongQuangDuong: totalKm.toFixed(1),
                    thoiGianDiChuyen: `${totalMin} phút`,
                    gioBatDauNgay,
                    gioKetThucNgay,
                    coSuKienCauRong,
                    thoiTiet: d.thoi_tiet || null,
                    diemXuatPhat: {
                        ten: hotelAnchor?.ten || hotelAnchor?.ten_khach_san || (dayNum === 1 ? 'Trung tâm Đà Nẵng / Điểm neo lưu trú' : `Điểm xuất phát Ngày ${dayNum}`),
                        ghiChu: d.tieu_de_ngay || `Hành trình trọn ngày ${dayNum} (${gioBatDauNgay} – ${gioKetThucNgay})`
                    },
                    danhSachDiem: mappedStops
                };
            });

            if (Object.keys(nextDayData).length > 0) {
                this.duLieuTheoNgay = nextDayData;
                this.ngayHienTai = Number(Object.keys(nextDayData)[0]);
            }
            this.tinhLaiTongCong();
            this.$nextTick(() => {
                this.veBanDoTheoNgay();
            });
        },
        tinhLaiTongCong() {
            let grandKm = 0;
            this.danhSachSoNgay.forEach(d => {
                const dayObj = this.duLieuTheoNgay[d];
                const stops = dayObj.danhSachDiem || [];
                const dKm = stops.reduce((sum, p) => sum + Number(p.diChuyen?.khoangCachKm ?? 0), 0);
                const dMin = stops.reduce((sum, p) => sum + Number(p.diChuyen?.thoiGianPhut ?? 0), 0);
                dayObj.soChang = stops.length;
                dayObj.tongQuangDuong = dKm.toFixed(1);
                dayObj.thoiGianDiChuyen = `${dMin} phút`;
                dayObj.gioBatDauNgay = stops[0]?.gio_den || this.gioBatDauMacDinhTheoNhipDo;
                dayObj.gioKetThucNgay = stops[stops.length - 1]?.gio_roi || this.gioKetThucMacDinhTheoNhipDo;
                dayObj.coSuKienCauRong = Boolean(dayObj.coSuKienCauRong || stops.some(st => st.laSuKienCauRong));
                grandKm += dKm;
            });
            this.thongTinChuyenDi.tongQuangDuongKm = grandKm.toFixed(1);
        },
        chuyenNgay(day) {
            this.ngayHienTai = day;
            this.$nextTick(() => {
                this.veBanDoTheoNgay();
            });
        },
        batTatKhoaDiem(item) {
            item.daKhoa = !item.daKhoa;
            item.lyDoKhoa = item.daKhoa ? 'Khóa cố định' : 'Mở khóa';
            this.hienThongBao(item.daKhoa ? `Đã khóa cố định điểm "${item.ten}"!` : `Đã mở khóa điểm "${item.ten}"!`);
        },
        moKhoaTatCaDiem() {
            this.duLieuNgayDangChon.danhSachDiem.forEach(p => {
                p.daKhoa = false;
                p.lyDoKhoa = 'Mở khóa';
            });
            this.hienThongBao('Đã mở toàn bộ khóa các điểm trong ngày ' + this.ngayHienTai);
        },
        xuLyTinhToanLai() {
            this.dangTinhToanLai = true;
            const seenLocked = new Set();
            const lockedIds = [];
            const customPois = [];
            let activeHotelId = chuanHoaMaPoi(this.khachSanChonServer?.ma_dia_diem);

            this.danhSachSoNgay.forEach(d => {
                (this.duLieuTheoNgay[d]?.danhSachDiem || []).forEach(p => {
                    const id = chuanHoaMaPoi(p.ma_dia_diem);
                    if (p.laDiemNghiKhachSan && !activeHotelId && id && !this.cheDoChiDiemDaChon) {
                        activeHotelId = id;
                    }
                    const shouldInclude = this.cheDoChiDiemDaChon
                        ? Boolean(id)
                        : Boolean((p.daKhoa || p.choToiUu) && id && !p.laDiemNghiKhachSan);
                    if (shouldInclude && !seenLocked.has(id)) {
                        seenLocked.add(id);
                        lockedIds.push(id);
                        if (id.startsWith('EXT_')) {
                            customPois.push({
                                ma_dia_diem: id,
                                ten_dia_diem: p.ten || 'Điểm tự chọn',
                                dia_chi: p.diaChi || 'Đà Nẵng',
                                vi_do: Number(p.vi_do || 16.0544),
                                kinh_do: Number(p.kinh_do || 108.2022),
                                ma_danh_muc: p.maDanhMuc || 'DM01',
                                ten_danh_muc: p.danhMuc || 'Khám phá',
                                gia_tham_khao: Number(p.giaThamKhao || 0),
                                mo_ta: p.moTa || ''
                            });
                        }
                    }
                });
            });

            const payload = {
                so_ngay: this.thongTinChuyenDi.soNgay,
                ngan_sach: this.thongTinChuyenDi.nganSach,
                phuong_tien: this.thongTinChuyenDi.phuongTien,
                nhip_do: this.thongTinChuyenDi.nhipDo,
                so_nguoi: this.thongTinChuyenDi.soKhach,
                selected_poi_ids: lockedIds,
                only_selected: this.cheDoChiDiemDaChon,
                mode: this.cheDoChiDiemDaChon ? 'selected_only' : 'full_planner'
            };
            if (activeHotelId) {
                payload.ma_khach_san_chon = activeHotelId;
            }
            if (customPois.length > 0) {
                payload.custom_pois = customPois;
            }
            if (this.thongTinChuyenDi.ngayBatDau && this.thongTinChuyenDi.ngayKetThuc) {
                payload.ngay_khoi_hanh = this.thongTinChuyenDi.ngayBatDau;
                payload.ngay_ket_thuc = this.thongTinChuyenDi.ngayKetThuc;
            }

            api.post('/api/khach-hang/lich-trinh/goi-y', payload).then(res => {
                if (res.data && res.data.status && res.data.data) {
                    this.capNhatKetQuaGoiY(res.data.data, lockedIds);
                    this.hienThongBao('Đã tối ưu lại lộ trình và vẽ lại tuyến đường thực tế trên bản đồ!');
                } else {
                    this.$toast.error((res.data && res.data.message) || 'Không thể tối ưu lại lộ trình lúc này.');
                }
            }).catch(() => {
                this.$toast.error('Không thể kết nối tới máy chủ tối ưu lộ trình.');
            }).finally(() => {
                this.dangTinhToanLai = false;
            });
        },
        xuLyLuuLichTrinh() {
            const fallbackPoi = this.danhSachDiaDiemKhaDung[0]?.ma_dia_diem || 'POI01';
            const daysPayload = this.danhSachSoNgay.map(dayNum => ({
                ngay_thu_may: dayNum,
                stops: (this.duLieuTheoNgay[dayNum]?.danhSachDiem || []).map((p, idx) => {
                    const parts = String(p.khungGio || `${this.gioBatDauMacDinhTheoNhipDo} – 09:00`).split(/[-–]/);
                    const gioDen = String(p.gio_den || parts[0] || this.gioBatDauMacDinhTheoNhipDo).trim();
                    const gioRoi = String(p.gio_roi || parts[1] || '09:00').trim();
                    let ghiChu = p.diChuyen?.tuyenDuong || 'Lộ trình SmartTrip';
                    if (p.laDiemNghiTaiCho) ghiChu = '🍽️ Nghỉ trưa tại chỗ';
                    else if (p.laSuKienCauRong) ghiChu = '🔥 Sự kiện cuối tuần: Cầu Rồng phun lửa 21:00';

                    return {
                        ma_dia_diem: chuanHoaMaPoi(p.ma_dia_diem) || fallbackPoi,
                        ten_dia_diem: p.ten || 'Điểm tham quan',
                        dia_chi: p.diaChi || 'Đà Nẵng',
                        vi_do: Number(p.vi_do || 16.0544),
                        kinh_do: Number(p.kinh_do || 108.2022),
                        ma_danh_muc: p.maDanhMuc || 'DM01',
                        ten_danh_muc: p.danhMuc || 'Khám phá',
                        gia_tham_khao: Number(p.giaThamKhao || 0),
                        thu_tu: idx + 1,
                        gio_den: gioDen,
                        gio_roi: gioRoi,
                        khoang_cach_km: Number(p.diChuyen?.khoangCachKm ?? 0),
                        thoi_gian_di_chuyen_phut: Number(p.diChuyen?.thoiGianPhut ?? 0),
                        chi_phi_uoc_tinh: Number(p.chiPhiUocTinh || 0),
                        khoa_diem: Boolean(p.daKhoa),
                        ghi_chu: ghiChu
                    };
                })
            }));

            this.dangLuuLichTrinh = true;
            const payload = {
                ma_lich_trinh: this.thongTinChuyenDi.ma_lich_trinh,
                ten_lich_trinh: this.thongTinChuyenDi.tieuDe,
                so_ngay: this.thongTinChuyenDi.soNgay,
                ngan_sach: this.thongTinChuyenDi.nganSach,
                so_nguoi: this.thongTinChuyenDi.soKhach,
                phuong_tien: this.thongTinChuyenDi.phuongTien,
                nhip_do: this.thongTinChuyenDi.nhipDo,
                tong_chi_phi_du_kien: this.thongKeNganSach.tongUocTinh,
                ti_le_phu_hop: this.thongTinChuyenDi.tiLePhuHop,
                tien_du_phong_de_xuat: this.thongKeNganSach.tienDuPhong,
                days: daysPayload
            };
            if (this.thongTinChuyenDi.ngayBatDau && this.thongTinChuyenDi.ngayKetThuc) {
                payload.ngay_bat_dau = this.thongTinChuyenDi.ngayBatDau;
                payload.ngay_ket_thuc = this.thongTinChuyenDi.ngayKetThuc;
            }

            api.post('/api/khach-hang/lich-trinh/luu', payload).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(res.data.message || 'Đã lưu lịch trình vào Lịch sử kế hoạch thành công!');
                    if (res.data.data?.ma_lich_trinh) {
                        this.thongTinChuyenDi.ma_lich_trinh = res.data.data.ma_lich_trinh;
                        this.thongTinChuyenDi.maHienThi = `#LT-${res.data.data.ma_lich_trinh}`;
                        this.thongTinChuyenDi.nhanTrangThai = 'Đã lưu hồ sơ';
                        this.$router.replace({
                            path: '/client/lich-trinh-toi-uu',
                            query: { id: res.data.data.ma_lich_trinh }
                        });
                    }
                } else {
                    this.$toast.warning((res.data && res.data.message) || 'Vui lòng đăng nhập để lưu lịch trình.');
                }
            }).catch(err => {
                this.$toast.error((err.response && err.response.data && err.response.data.message) || 'Vui lòng đăng nhập tài khoản khách hàng để lưu lịch trình.');
            }).finally(() => {
                this.dangLuuLichTrinh = false;
            });
        },
        xuLyXuatPDF() {
            window.print();
        },
        async xuLyXoaLichTrinh() {
            const ok = await this.$xacNhan({
                title: 'Xóa lịch trình',
                message: 'Bạn có chắc chắn muốn xóa lịch trình này không?',
                confirmText: 'Xóa lịch trình',
                variant: 'danger'
            });
            if (!ok) return;
            if (this.thongTinChuyenDi.ma_lich_trinh) {
                api.post('/api/khach-hang/lich-trinh/delete', { ma_lich_trinh: this.thongTinChuyenDi.ma_lich_trinh })
                    .then(res => {
                        this.hienThongBao((res.data && res.data.message) || 'Đã xóa lịch trình!');
                        this.$router.push('/client/lich-su-ke-hoach');
                    })
                    .catch(() => {
                        this.$toast.error('Không thể xóa lịch trình lúc này.');
                    });
            } else {
                this.$router.push('/client/ai-travel-planner');
            }
        },
        suaTieuDeLichTrinh() {
            this.tieuDeTam = this.thongTinChuyenDi.tieuDe || '';
            this.hienModalDoiTen = true;
        },
        xacNhanDoiTenLichTrinh() {
            const val = (this.tieuDeTam || '').trim();
            if (!val) {
                this.hienCanhBao('Vui lòng nhập tên lịch trình!');
                return;
            }
            this.thongTinChuyenDi.tieuDe = val;
            this.hienModalDoiTen = false;
            this.hienThongBao('Đã cập nhật tên lịch trình!');
        },
        chapNhanDiemGoiY() {
            const poi = this.diaDiemAiGoiY;
            if (!poi) return;
            this.themDiaDiemVaoNgay({
                ma_dia_diem: poi.ma_dia_diem,
                ma_danh_muc: poi.ma_danh_muc,
                ten: poi.ten_dia_diem,
                danhMuc: poi.ten_danh_muc || 'Khám phá',
                khungGio: '15:00 – 16:30',
                chiPhiUocTinh: Number(poi.gia_tham_khao || 0) * Math.max(1, this.thongTinChuyenDi.soKhach),
                diaChi: poi.dia_chi || 'Đà Nẵng',
                vi_do: Number(poi.vi_do || 16.0544),
                kinh_do: Number(poi.kinh_do || 108.2022),
                daKhoa: true
            });
            this.hienThongBao(`Đã thêm "${poi.ten_dia_diem}" vào Ngày ${this.ngayHienTai}!`);
        },
        doiDiaDiem(item, index) {
            if (!item.laDiemNghiKhachSan && item.daKhoa) {
                this.hienCanhBao(`Địa điểm "${item.ten}" đã được khóa cố định. Vui lòng mở khóa trước khi đổi sang địa điểm khác!`);
                return;
            }
            this.doiNhanhMode = item.laDiemNghiKhachSan ? 'hotel' : 'poi';
            this.doiNhanhTargetItem = item;
            this.doiNhanhTargetDay = this.ngayHienTai;
            this.doiNhanhTargetIndex = index;
            this.doiNhanhTab = 'nearby';
            this.tuKhoaDoiNhanh = '';
            this.hienModalDoiNhanh = true;
        },
        moDoiNhanhKhachSan() {
            const stops = this.duLieuNgayDangChon.danhSachDiem || [];
            const hotelIdx = stops.findIndex(s => s.laDiemNghiKhachSan);
            const hotelStop = hotelIdx >= 0 ? stops[hotelIdx] : null;
            this.doiNhanhMode = 'hotel';
            this.doiNhanhTargetItem = hotelStop || {
                ma_dia_diem: chuanHoaMaPoi(this.khachSanChonServer?.ma_dia_diem),
                ten: this.khachSanChonServer?.ten_khach_san || this.duLieuNgayDangChon.diemXuatPhat?.ten || 'Khách sạn hiện tại',
                giaThamKhao: Number(this.khachSanChonServer?.gia_phong || 0),
                vi_do: Number(this.khachSanChonServer?.vi_do || 16.0544),
                kinh_do: Number(this.khachSanChonServer?.kinh_do || 108.2022),
                laDiemNghiKhachSan: true
            };
            this.doiNhanhTargetDay = this.ngayHienTai;
            this.doiNhanhTargetIndex = hotelIdx;
            this.doiNhanhTab = 'nearby';
            this.tuKhoaDoiNhanh = '';
            this.hienModalDoiNhanh = true;
        },
        doiNhanhGanNhat() {
            const list = this.danhSachDoiNhanhLoc;
            if (!list || list.length === 0) {
                this.hienCanhBao('Không tìm thấy địa điểm lân cận khả dụng.');
                return;
            }
            this.chonDoiNhanhUngVien(list[0]);
        },
        chonDoiNhanhUngVien(candidate) {
            if (!candidate) return;
            if (this.doiNhanhMode === 'hotel') {
                this.apDungDoiKhachSan(candidate);
            } else {
                this.apDungDoiDiaDiemThuong(candidate);
            }
            this.hienModalDoiNhanh = false;
        },
        apDungDoiKhachSan(hotelPoi) {
            this.daChinhSuaThuCong = true;
            const newId = chuanHoaMaPoi(hotelPoi.ma_dia_diem);
            const newLat = Number(hotelPoi.vi_do || 16.0544);
            const newLng = Number(hotelPoi.kinh_do || 108.2022);
            const unitCost = Number(hotelPoi.gia_tham_khao || 0);
            const soKhach = Math.max(1, Number(this.thongTinChuyenDi.soKhach || 2));
            const soPhong = Math.max(1, Math.ceil(soKhach / 2));

            this.khachSanChonServer = {
                ...(this.khachSanChonServer || {}),
                ma_dia_diem: newId,
                ten_khach_san: hotelPoi.ten_dia_diem,
                dia_chi: hotelPoi.dia_chi || 'Đà Nẵng',
                vi_do: newLat,
                kinh_do: newLng,
                gia_phong: unitCost,
                link_dat_phong: hotelPoi.link_dat_phong || ''
            };

            this.danhSachSoNgay.forEach(dayNum => {
                const dayObj = this.duLieuTheoNgay[dayNum];
                if (!dayObj) return;
                if (dayObj.diemXuatPhat) {
                    dayObj.diemXuatPhat.ten = hotelPoi.ten_dia_diem;
                }
                const stops = dayObj.danhSachDiem || [];
                stops.forEach((st, idx) => {
                    if (st.laDiemNghiKhachSan) {
                        const prev = idx > 0 ? stops[idx - 1] : null;
                        const legKm = prev
                            ? this.tinhKhoangCachDuongBoKm(Number(prev.vi_do || 16.0544), Number(prev.kinh_do || 108.2022), newLat, newLng)
                            : 0;
                        const legMin = legKm > 0 ? Math.max(2, Math.round(legKm * 2.2)) : 0;
                        const demCost = st.la_dem_tinh_tien ? (unitCost * soPhong) : 0;
                        const costLabel = st.la_dem_tinh_tien
                            ? (demCost > 0 ? `🛏️ ${this.dinhDangTienVND(demCost)} (${soPhong} phòng / đêm)` : 'Đã tính vào tiền phòng')
                            : (st.loaiDiemDung === 'khach_san_nghi_trua'
                                ? 'Nghỉ trưa tại phòng (đã tính tiền phòng)'
                                : 'Điểm neo lưu trú');

                        stops.splice(idx, 1, {
                            ...st,
                            id: newId,
                            ma_dia_diem: newId,
                            ten: hotelPoi.ten_dia_diem,
                            diaChi: hotelPoi.dia_chi || 'Đà Nẵng',
                            vi_do: newLat,
                            kinh_do: newLng,
                            giaThamKhao: unitCost,
                            so_phong: soPhong,
                            chiPhiUocTinh: demCost,
                            thongTinVe: costLabel,
                            chi_phi_hien_thi_label: costLabel,
                            link_dat_phong: hotelPoi.link_dat_phong || st.link_dat_phong || '',
                            moTa: hotelPoi.mo_ta || `Khách sạn lưu trú thay thế: ${hotelPoi.ten_dia_diem}`,
                            diChuyen: {
                                ...(st.diChuyen || {}),
                                khoangCach: `${legKm.toFixed(1)} km`,
                                khoangCachKm: legKm,
                                thoiGian: `${legMin} phút`,
                                thoiGianPhut: legMin
                            }
                        });
                    } else if (idx > 0 && stops[idx - 1]?.laDiemNghiKhachSan) {
                        const legKm = this.tinhKhoangCachDuongBoKm(newLat, newLng, Number(st.vi_do || 16.0544), Number(st.kinh_do || 108.2022));
                        const legMin = legKm > 0 ? Math.max(2, Math.round(legKm * 2.2)) : 0;
                        st.diChuyen = {
                            ...(st.diChuyen || {}),
                            khoangCach: `${legKm.toFixed(1)} km`,
                            khoangCachKm: legKm,
                            thoiGian: `${legMin} phút`,
                            thoiGianPhut: legMin
                        };
                    }
                });
            });

            this.tinhLaiTongCong();
            this.$nextTick(() => {
                this.veBanDoTheoNgay();
            });
            this.hienThongBao(`Đã đổi sang khách sạn "${hotelPoi.ten_dia_diem}" cho toàn lịch trình!`);
        },
        apDungDoiDiaDiemThuong(candidate) {
            const stops = this.duLieuTheoNgay[this.doiNhanhTargetDay]?.danhSachDiem;
            const index = this.doiNhanhTargetIndex;
            const item = this.doiNhanhTargetItem;
            if (!stops || index < 0 || !stops[index]) return;

            this.daChinhSuaThuCong = true;
            const unitCost = Number(candidate.gia_tham_khao || 0);
            const totalCost = unitCost * Math.max(1, this.thongTinChuyenDi.soKhach);
            const newLat = Number(candidate.vi_do || item.vi_do || 16.0544);
            const newLng = Number(candidate.kinh_do || item.kinh_do || 108.2022);
            const prevStop = index > 0 ? stops[index - 1] : null;
            const legKm = prevStop
                ? this.tinhKhoangCachDuongBoKm(Number(prevStop.vi_do || 16.0544), Number(prevStop.kinh_do || 108.2022), newLat, newLng)
                : Number(item.diChuyen?.khoangCachKm || 0);
            const legMin = legKm > 0 ? Math.max(2, Math.round(legKm * 2.2)) : 0;

            stops.splice(index, 1, {
                ...item,
                id: candidate.ma_dia_diem,
                ma_dia_diem: candidate.ma_dia_diem,
                maDanhMuc: candidate.ma_danh_muc || item.maDanhMuc || '',
                ten: candidate.ten_dia_diem,
                danhMuc: candidate.ten_danh_muc || item.danhMuc,
                moTa: candidate.mo_ta || 'Điểm dừng thay thế lân cận trong khu vực.',
                thongTinVe: totalCost > 0 ? `Dự toán: ${this.dinhDangTienVND(totalCost)}` : 'Miễn phí tham quan',
                chi_phi_hien_thi_label: totalCost > 0 ? this.dinhDangTienVND(totalCost) : 'Miễn phí tham quan',
                chiPhiUocTinh: totalCost,
                giaThamKhao: unitCost,
                diaChi: candidate.dia_chi || 'Đà Nẵng',
                vi_do: newLat,
                kinh_do: newLng,
                laDiemNghiKhachSan: false,
                laDiemNghiTaiCho: false,
                choToiUu: false,
                laSuKienCauRong: String(candidate.ma_dia_diem) === 'POI04' && (item.gio_den || '') >= '19:30',
                diChuyen: {
                    ...(item.diChuyen || {}),
                    khoangCach: `${legKm.toFixed(1)} km`,
                    khoangCachKm: legKm,
                    thoiGian: `${legMin} phút`,
                    thoiGianPhut: legMin,
                    tuyenDuong: prevStop ? `Từ ${prevStop.ten}` : (item.diChuyen?.tuyenDuong || 'Điểm thay thế')
                }
            });

            if (index + 1 < stops.length) {
                const nextStop = stops[index + 1];
                const nextKm = this.tinhKhoangCachDuongBoKm(newLat, newLng, Number(nextStop.vi_do || 16.0544), Number(nextStop.kinh_do || 108.2022));
                const nextMin = nextKm > 0 ? Math.max(2, Math.round(nextKm * 2.2)) : 0;
                nextStop.diChuyen = {
                    ...(nextStop.diChuyen || {}),
                    khoangCach: `${nextKm.toFixed(1)} km`,
                    khoangCachKm: nextKm,
                    thoiGian: `${nextMin} phút`,
                    thoiGianPhut: nextMin
                };
            }

            this.tinhLaiTongCong();
            this.$nextTick(() => {
                this.veBanDoTheoNgay();
            });
            this.hienThongBao(`Đã đổi sang "${candidate.ten_dia_diem}"!`);
        },
        xoaDiaDiem(index) {
            if (index < 0 || index >= this.duLieuNgayDangChon.danhSachDiem.length) return;
            const target = this.duLieuNgayDangChon.danhSachDiem[index];
            if (target && target.daKhoa) {
                this.hienCanhBao(`Địa điểm "${target.ten}" đã được khóa cố định. Vui lòng mở khóa trước khi xóa!`);
                return;
            }
            this.daChinhSuaThuCong = true;
            const name = target.ten;
            this.duLieuNgayDangChon.danhSachDiem.splice(index, 1);
            this.tinhLaiTongCong();
            this.$nextTick(() => {
                this.veBanDoTheoNgay();
            });
            this.hienThongBao(`Đã xóa "${name}" khỏi Ngày ${this.ngayHienTai}`);
        },
        moModalThemDiaDiem() {
            this.idDiaDiemDaChon = '';
            this.tuKhoaThemDiem = '';
            this.moDropdownTimDiemModal = false;
            this.goiYDbModal = [];
            this.goiYBanDoModal = [];
            this.diaDiemMoi = {
                ma_dia_diem: null,
                ma_danh_muc: 'DM01',
                ten: '',
                danhMuc: 'Tham quan & Check-in',
                gioDen: '14:00',
                gioRoi: '15:30',
                khungGio: '14:00 – 15:30',
                chiPhiUocTinh: 0,
                giaThamKhao: 0,
                moTa: '',
                daKhoa: true,
                diaChi: 'Đà Nẵng',
                vi_do: 16.0544,
                kinh_do: 108.2022
            };
            const modalEl = this.$refs.addPoiModalRef || document.getElementById('addPoiModal');
            if (!modalEl) {
                this.hienCanhBao('Vui lòng tạo lịch trình trước khi thêm địa điểm.');
                return;
            }
            if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
                try {
                    const inst = window.bootstrap.Modal.getOrCreateInstance
                        ? window.bootstrap.Modal.getOrCreateInstance(modalEl)
                        : (this.doiTuongModal || new window.bootstrap.Modal(modalEl));
                    this.doiTuongModal = inst;
                    inst.show();
                } catch (e) {
                    modalEl.classList.add('show');
                    modalEl.style.display = 'block';
                }
            } else {
                modalEl.classList.add('show');
                modalEl.style.display = 'block';
                modalEl.removeAttribute('aria-hidden');
                modalEl.setAttribute('aria-modal', 'true');
                if (!document.getElementById('backdropAddPoiModal')) {
                    const backdrop = document.createElement('div');
                    backdrop.className = 'modal-backdrop fade show';
                    backdrop.id = 'backdropAddPoiModal';
                    backdrop.onclick = () => this.dongModalThemDiaDiem();
                    document.body.appendChild(backdrop);
                }
                document.body.classList.add('modal-open');
            }
            this.$nextTick(() => {
                setTimeout(() => {
                    this.khoiTaoBanDoModalThemDiem();
                }, 200);
            });
        },
        dongModalThemDiaDiem() {
            this.moDropdownTimDiemModal = false;
            const modalEl = this.$refs.addPoiModalRef || document.getElementById('addPoiModal');
            if (!modalEl) return;
            if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
                try {
                    const inst = window.bootstrap.Modal.getInstance
                        ? window.bootstrap.Modal.getInstance(modalEl)
                        : this.doiTuongModal;
                    if (inst) inst.hide();
                } catch (e) {}
            }
            modalEl.classList.remove('show');
            modalEl.style.display = 'none';
            modalEl.setAttribute('aria-hidden', 'true');
            modalEl.removeAttribute('aria-modal');
            const backdrop = document.getElementById('backdropAddPoiModal');
            if (backdrop) backdrop.remove();
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
            document.body.classList.remove('modal-open');
        },
        onNhapTimDiemModal() {
            const q = this.tuKhoaThemDiem.trim();
            if (q.length < 2) {
                this.moDropdownTimDiemModal = false;
                this.goiYDbModal = [];
                this.goiYBanDoModal = [];
                return;
            }
            this.moDropdownTimDiemModal = true;
            if (this.boHenGioTimDiemModal) clearTimeout(this.boHenGioTimDiemModal);
            this.boHenGioTimDiemModal = setTimeout(async () => {
                this.dangTaiGoiYModal = true;
                try {
                    const res = await api.get('/api/dia-diem/goi-y-dia-chi', { params: { q }, timeout: 6000 });
                    if (res.data && (res.data.status || res.data.success)) {
                        this.goiYDbModal = Array.isArray(res.data.db_items) ? res.data.db_items : [];
                        this.goiYBanDoModal = Array.isArray(res.data.map_items) ? res.data.map_items : [];
                    }
                } catch (e) {
                    this.goiYBanDoModal = [];
                } finally {
                    this.dangTaiGoiYModal = false;
                }
            }, 280);
        },
        chonGoiYChoModalThemDiem(item, source) {
            const guests = Math.max(1, Number(this.thongTinChuyenDi.soKhach || 2));
            const unitPrice = Number(item.gia_tham_khao || 0);
            const danhMucMacDinh = source === 'map_api' ? 'Tham quan & Check-in' : (item.ten_danh_muc || 'Tham quan & Check-in');
            this.diaDiemMoi = {
                ...this.diaDiemMoi,
                ma_dia_diem: chuanHoaMaPoi(item.ma_dia_diem) || `EXT_${Date.now()}`,
                ma_danh_muc: item.ma_danh_muc || 'DM01',
                ten: item.ten_dia_diem || this.tuKhoaThemDiem.trim(),
                diaChi: item.dia_chi || item.label || 'Đà Nẵng',
                danhMuc: this.anhXaDanhMucHopLe(danhMucMacDinh),
                chiPhiUocTinh: unitPrice * guests,
                giaThamKhao: unitPrice,
                moTa: item.mo_ta || (source === 'map_api' ? 'Địa điểm chọn trực tiếp từ bản đồ số.' : ''),
                vi_do: Number(item.vi_do ?? item.lat ?? 16.0544),
                kinh_do: Number(item.kinh_do ?? item.lon ?? 108.2022)
            };
            this.tuKhoaThemDiem = this.diaDiemMoi.ten;
            this.moDropdownTimDiemModal = false;
            this.capNhatGhimModalThemDiem(true);
        },
        suDungTenTuNhapModal() {
            const txt = this.tuKhoaThemDiem.trim();
            if (!txt) return;
            this.diaDiemMoi.ten = txt;
            if (!this.diaDiemMoi.ma_dia_diem) {
                this.diaDiemMoi.ma_dia_diem = `EXT_${Date.now().toString(36)}`;
            }
            this.moDropdownTimDiemModal = false;
        },
        anhXaDanhMucHopLe(tenDm) {
            const options = [
                'Tham quan & Check-in',
                'Ẩm thực đặc sản',
                'Biển đảo',
                'Cafe & Giải khát',
                'Văn hóa - Tâm linh',
                'Giải trí đêm',
                'Mua sắm',
                'Khách sạn & Lưu trú'
            ];
            if (options.includes(tenDm)) return tenDm;
            const low = this.boDau(tenDm);
            if (low.includes('am thuc') || low.includes('nha hang')) return 'Ẩm thực đặc sản';
            if (low.includes('bien') || low.includes('dao')) return 'Biển đảo';
            if (low.includes('cafe') || low.includes('giai khat')) return 'Cafe & Giải khát';
            if (low.includes('tam linh') || low.includes('chua') || low.includes('di san')) return 'Văn hóa - Tâm linh';
            if (low.includes('dem') || low.includes('bar') || low.includes('cho')) return 'Giải trí đêm';
            if (low.includes('mua sam')) return 'Mua sắm';
            if (low.includes('khach san') || low.includes('resort') || low.includes('luu tru')) return 'Khách sạn & Lưu trú';
            return 'Tham quan & Check-in';
        },
        khoiTaoBanDoModalThemDiem() {
            const el = document.getElementById('addPoiPreviewMap');
            if (!el) return;
            const lat = Number(this.diaDiemMoi.vi_do || 16.0544);
            const lng = Number(this.diaDiemMoi.kinh_do || 108.2022);
            if (!this.banDoModalThemDiem) {
                this.banDoModalThemDiem = banDoLib.map(el, {
                    center: [lat, lng],
                    zoom: 13,
                    zoomControl: true,
                    attributionControl: false
                });
                createOpenFreeMapLayer().addTo(this.banDoModalThemDiem);
                this.banDoModalThemDiem.on('click', (e) => {
                    if (!e?.latlng) return;
                    this.diaDiemMoi.vi_do = Number(e.latlng.lat.toFixed(6));
                    this.diaDiemMoi.kinh_do = Number(e.latlng.lng.toFixed(6));
                    if (!this.diaDiemMoi.ma_dia_diem) {
                        this.diaDiemMoi.ma_dia_diem = `EXT_${Date.now().toString(36)}`;
                    }
                    this.capNhatGhimModalThemDiem(false);
                });
            }
            this.banDoModalThemDiem.invalidateSize();
            this.capNhatGhimModalThemDiem(true);
        },
        capNhatGhimModalThemDiem(fly = true) {
            if (!this.banDoModalThemDiem) return;
            const lat = Number(this.diaDiemMoi.vi_do || 16.0544);
            const lng = Number(this.diaDiemMoi.kinh_do || 108.2022);
            if (!this.ghimModalThemDiem) {
                this.ghimModalThemDiem = banDoLib.marker([lat, lng], { draggable: true }).addTo(this.banDoModalThemDiem);
                this.ghimModalThemDiem.on('dragend', (ev) => {
                    const pos = ev.target.getLatLng();
                    this.diaDiemMoi.vi_do = Number(pos.lat.toFixed(6));
                    this.diaDiemMoi.kinh_do = Number(pos.lng.toFixed(6));
                    this.capNhatGhimModalThemDiem(false);
                });
            } else {
                this.ghimModalThemDiem.setLatLng([lat, lng]);
            }
            this.ghimModalThemDiem.bindPopup(`
                <div style="font-size:12px;line-height:1.45;min-width:170px;">
                    <strong>${escapeHtml(this.diaDiemMoi.ten || 'Điểm mới chọn')}</strong>
                    <div style="color:#64748B;font-size:11px;">${escapeHtml(this.diaDiemMoi.diaChi || 'Đà Nẵng')}</div>
                    <div style="color:#126782;font-size:10px;margin-top:2px;">📍 ${lat.toFixed(5)}, ${lng.toFixed(5)}</div>
                </div>
            `).openPopup();
            if (fly) {
                this.banDoModalThemDiem.flyTo([lat, lng], 16, { duration: 0.45 });
            }
        },
        khiChonDiaDiemTuKho() {
            const found = this.danhSachDiaDiemKhaDung.find(p => String(p.ma_dia_diem) === String(this.idDiaDiemDaChon));
            if (found) {
                this.chonGoiYChoModalThemDiem(found, 'database');
            }
        },
        luuDiaDiemMoi() {
            const ten = (this.diaDiemMoi.ten || '').trim();
            if (!ten) {
                this.hienCanhBao('Vui lòng nhập tên địa điểm hoặc chọn từ gợi ý!');
                return;
            }
            const gioDen = String(this.diaDiemMoi.gioDen || '14:00').slice(0, 5);
            const gioRoi = String(this.diaDiemMoi.gioRoi || '15:30').slice(0, 5);
            const customId = chuanHoaMaPoi(this.diaDiemMoi.ma_dia_diem) || `EXT_${Date.now().toString(36)}`;
            this.themDiaDiemVaoNgay({
                ...this.diaDiemMoi,
                ma_dia_diem: customId,
                ten,
                gioDen,
                gioRoi,
                khungGio: `${gioDen} – ${gioRoi}`
            });
            this.dongModalThemDiaDiem();
            this.hienThongBao(`Đã ghim "${ten}" lên bản đồ và thêm vào cuối Ngày ${this.ngayHienTai}! Nhấn "Tính toán lại lộ trình" để tối ưu & vẽ đường đi.`);
        },
        themDiaDiemVaoNgay(poiInput) {
            this.daChinhSuaThuCong = true;
            const cost = Number(poiInput.chiPhiUocTinh || 0);
            const parts = String(poiInput.khungGio || `${poiInput.gioDen || '14:00'} – ${poiInput.gioRoi || '15:30'}`).split(/[-–]/);
            const gioDen = String(poiInput.gioDen || parts[0] || '14:00').trim().slice(0, 5);
            const gioRoi = String(poiInput.gioRoi || parts[1] || '15:30').trim().slice(0, 5);
            const colors = ['purple', 'pink', 'cyan'];
            const stops = this.duLieuNgayDangChon.danhSachDiem;
            const nextIdx = stops.length;
            const maPoi = chuanHoaMaPoi(poiInput.ma_dia_diem) || `EXT_${Date.now().toString(36)}`;
            const lat = Number(poiInput.vi_do || 16.0544);
            const lng = Number(poiInput.kinh_do || 108.2022);
            const soKhach = Math.max(1, Number(this.thongTinChuyenDi.soKhach || 2));
            const giaMoiNguoi = Number(poiInput.giaThamKhao || (cost > 0 ? Math.round(cost / soKhach) : 0));

            // Mặc định luôn thêm vào CUỐI ngày, KHÔNG tự chạy lại tối ưu hoặc vẽ lại toàn tuyến đường
            const prevStop = stops.length > 0 ? stops[stops.length - 1] : null;
            const distKm = prevStop
                ? this.tinhKhoangCachDuongBoKm(Number(prevStop.vi_do || 16.0544), Number(prevStop.kinh_do || 108.2022), lat, lng)
                : 0;
            const travelMin = distKm > 0 ? Math.max(2, Math.round(distKm * 2.2)) : 0;

            const newStop = {
                id: maPoi,
                ma_dia_diem: maPoi,
                maDanhMuc: poiInput.ma_danh_muc || 'DM01',
                ten: poiInput.ten,
                danhMuc: poiInput.danhMuc || 'Tham quan & Check-in',
                mauSac: colors[nextIdx % colors.length],
                khungGio: `${gioDen} – ${gioRoi}`,
                gio_den: gioDen,
                gio_roi: gioRoi,
                daKhoa: poiInput.daKhoa !== undefined ? Boolean(poiInput.daKhoa) : true,
                choToiUu: true,
                lyDoKhoa: (poiInput.daKhoa !== undefined ? poiInput.daKhoa : true) ? 'Khóa cố định' : 'Mới thêm',
                moTa: (poiInput.moTa || '').trim() || 'Điểm dừng được thêm vào cuối hành trình (chờ tối ưu lại).',
                thongTinVe: cost > 0 ? `Dự toán: ${this.dinhDangTienVND(cost)}` : 'Miễn phí tham quan',
                chi_phi_hien_thi_label: cost > 0 ? this.dinhDangTienVND(cost) : 'Miễn phí tham quan',
                chiPhiUocTinh: cost,
                giaThamKhao: giaMoiNguoi,
                diaChi: poiInput.diaChi || 'Đà Nẵng',
                vi_do: lat,
                kinh_do: lng,
                loaiDiemDung: 'tham_quan',
                laDiemNghiKhachSan: false,
                laDiemNghiTaiCho: false,
                laSuKienCauRong: false,
                badgeSuKien: null,
                diChuyen: {
                    khoangCach: `${distKm.toFixed(1)} km`,
                    khoangCachKm: distKm,
                    thoiGian: `${travelMin} phút`,
                    thoiGianPhut: travelMin,
                    tuyenDuong: prevStop ? `Từ ${prevStop.ten}` : 'Điểm mới thêm'
                }
            };

            stops.push(newStop);
            this.tinhLaiTongCong();
            this.$nextTick(() => {
                this.ghimDiemMoiTrenBanDo(newStop, stops.length);
            });
        },
        ghimDiemMoiTrenBanDo(newStop, stopNumber) {
            if (!newStop || !this.banDoLoTrinh || !this.lopDanhDauLoTrinh) {
                return;
            }
            const lat = Number(newStop.vi_do || 16.0544);
            const lng = Number(newStop.kinh_do || 108.2022);
            const markerIcon = banDoLib.divIcon({
                className: 'custom-itinerary-marker',
                html: `
                    <div class="itinerary-pin-wrap">
                        <div class="itinerary-pin pending-stop">
                            <span class="pin-num">📌</span>
                        </div>
                        <div class="pin-label-box">${escapeHtml(stopNumber + '. ' + (newStop.ten || 'Điểm mới').substring(0, 18))}</div>
                    </div>
                `,
                iconSize: [32, 32],
                iconAnchor: [16, 28]
            });
            const marker = banDoLib.marker([lat, lng], { icon: markerIcon }).addTo(this.lopDanhDauLoTrinh);
            marker.bindPopup(`
                <div style="font-family: 'Inter', sans-serif; font-size: 12.5px; min-width: 195px;">
                    <div style="display:inline-block;padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;background:#FEF3C7;color:#B45309;margin-bottom:4px;">📌 Mới ghim — chờ tối ưu tuyến</div>
                    <div><strong style="color: #17324D; font-size: 13px;">${stopNumber}. ${escapeHtml(newStop.ten || 'Điểm mới')}</strong></div>
                    <div style="color: #5F7A91; font-size: 11px; margin: 3px 0;">${escapeHtml(newStop.diaChi || 'Đà Nẵng')}</div>
                    <div style="color: #D97706; font-weight: 700; font-size: 11px;">Nhấn "Tính toán lại lộ trình" để tối ưu &amp; vẽ đường đi.</div>
                </div>
            `).openPopup();
            try {
                const allPts = (this.duLieuNgayDangChon.danhSachDiem || []).map(p => [Number(p.vi_do || 16.0544), Number(p.kinh_do || 108.2022)]);
                if (allPts.length > 1) {
                    this.banDoLoTrinh.fitBounds(banDoLib.latLngBounds(allPts).pad(0.18), { maxZoom: 15 });
                } else {
                    this.banDoLoTrinh.setView([lat, lng], 14);
                }
            } catch (e) {}
        },
        async veBanDoTheoNgay() {
            const renderSeq = ++this._routeRenderSeq;
            if (!this.coLichTrinh) {
                if (this.banDoLoTrinh) {
                    this.banDoLoTrinh.remove();
                    this.banDoLoTrinh = null;
                }
                return;
            }

            setTimeout(async () => {
                const container = document.getElementById('valhallaItineraryMap');
                if (!container) return;

                if (!this.banDoLoTrinh) {
                    this.banDoLoTrinh = banDoLib.map(container, {
                        center: [16.0612, 108.2278],
                        zoom: 12,
                        zoomControl: false,
                        attributionControl: false
                    });
                    createOpenFreeMapLayer().addTo(this.banDoLoTrinh);
                    this.lopDanhDauLoTrinh = banDoLib.layerGroup().addTo(this.banDoLoTrinh);
                }

                this.banDoLoTrinh.invalidateSize();
                if (this.lopDanhDauLoTrinh) {
                    this.lopDanhDauLoTrinh.clearLayers();
                }

                const rawPois = this.duLieuNgayDangChon.danhSachDiem || [];
                const validPois = [];
                const latLngs = [];

                rawPois.forEach((p, idx) => {
                    let lat = Number(p.vi_do);
                    let lng = Number(p.kinh_do);
                    if (Number.isNaN(lat) || lat < 14 || lat > 18) lat = 16.0544 + (idx * 0.01);
                    if (Number.isNaN(lng) || lng < 106 || lng > 110) lng = 108.2022 + (idx * 0.01);

                    validPois.push({ ...p, lat, lng, index: idx + 1 });
                    latLngs.push([lat, lng]);

                    const badgeSymbol = p.laDiemNghiKhachSan ? '🏨' : (p.laDiemNghiTaiCho ? '🍽️' : (p.laSuKienCauRong ? '🔥' : (idx + 1)));
                    const pinClass = p.laDiemNghiKhachSan
                        ? 'hotel-stop'
                        : (p.laSuKienCauRong ? 'dragon-stop' : (idx === 0 ? 'first-stop' : ''));

                    const markerIcon = banDoLib.divIcon({
                        className: 'custom-itinerary-marker',
                        html: `
                            <div class="itinerary-pin-wrap">
                                <div class="itinerary-pin ${pinClass}">
                                    <span class="pin-num">${badgeSymbol}</span>
                                </div>
                                <div class="pin-label-box">${escapeHtml((p.ten || 'Điểm ' + (idx + 1)).substring(0, 18))}</div>
                            </div>
                        `,
                        iconSize: [32, 32],
                        iconAnchor: [16, 28]
                    });

                    const marker = banDoLib.marker([lat, lng], { icon: markerIcon }).addTo(this.lopDanhDauLoTrinh);
                    const mealHtml = p.loai_bua_an
                        ? `<div style="display:inline-block;padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;background:#FEF3C7;color:#B45309;margin:2px 0;">${escapeHtml(p.badge_bua_an || this.nhanMacDinhBuaAn(p.loai_bua_an))}</div>`
                        : '';
                    marker.bindPopup(`
                        <div style="font-family: 'Inter', sans-serif; font-size: 12.5px; min-width: 185px;">
                            <strong style="color: #17324D; font-size: 13px;">${idx + 1}. ${escapeHtml(p.ten || 'Điểm tham quan')}</strong>
                            ${mealHtml}
                            <div style="color: #126782; font-size: 11px; margin: 3px 0;">
                                <i class="bx bx-time"></i> ${escapeHtml(p.khungGio || '')}
                            </div>
                            <div style="color: #5F7A91; font-size: 11px; margin-bottom: 4px;">
                                ${escapeHtml(p.diaChi || 'Đà Nẵng')}
                            </div>
                            <div style="color: #D97706; font-weight: 700; font-size: 11px;">
                                💰 ${escapeHtml(this.hienThiChiPhiItem(p))}
                            </div>
                        </div>
                    `);
                });

                // Deduplicate consecutive identical coords before calling Valhalla
                const dedupedCoords = [];
                validPois.forEach(p => {
                    const prev = dedupedCoords[dedupedCoords.length - 1];
                    if (!prev || Math.abs(prev.lat - p.lat) > 1e-5 || Math.abs(prev.lng - p.lng) > 1e-5) {
                        dedupedCoords.push({ lat: p.lat, lng: p.lng });
                    }
                });

                if (dedupedCoords.length > 1) {
                    const fallbackPts = dedupedCoords.map(c => [c.lat, c.lng]);
                    const fallbackLine = banDoLib.polyline(fallbackPts, {
                        color: '#126782',
                        weight: 4,
                        opacity: 0.85,
                        dashArray: '8, 6'
                    }).addTo(this.lopDanhDauLoTrinh);

                    const costing = this.costingValhalla;
                    const coordStr = dedupedCoords.map(c => `${c.lng},${c.lat}`).join(';');
                    let roadCoords = null;

                    try {
                        const res = await api.get('/api/thoi-tiet/valhalla-route', {
                            params: { coords: coordStr, costing },
                            timeout: 12000
                        });
                        if (res.data?.success && !res.data?.is_fallback && res.data.data?.coordinates?.length > 0) {
                            roadCoords = res.data.data.coordinates.map(c => [c[1], c[0]]);
                        }
                    } catch (e) { /* try direct Valhalla */ }

                    if (!roadCoords) {
                        try {
                            const direct = await fetchValhallaDirectRoute(coordStr, costing);
                            if (direct?.coordinates?.length > 0 && !direct?.is_fallback) {
                                roadCoords = direct.coordinates.map(c => [c[1], c[0]]);
                            }
                        } catch (e2) { /* keep fallback polyline */ }
                    }

                    if (renderSeq !== this._routeRenderSeq) return;

                    if (roadCoords && roadCoords.length > 1 && this.lopDanhDauLoTrinh) {
                        this.lopDanhDauLoTrinh.removeLayer(fallbackLine);
                        banDoLib.polyline(roadCoords, {
                            color: '#126782',
                            weight: 5,
                            opacity: 0.95
                        }).addTo(this.lopDanhDauLoTrinh);
                    }
                }

                if (latLngs.length > 0) {
                    try {
                        this.banDoLoTrinh.fitBounds(banDoLib.latLngBounds(latLngs).pad(0.18), { maxZoom: 15 });
                    } catch (e) {
                        this.banDoLoTrinh.setView(latLngs[0], 13);
                    }
                } else {
                    this.banDoLoTrinh.setView([16.0612, 108.2278], 12);
                }

                setTimeout(() => {
                    if (this.banDoLoTrinh) {
                        this.banDoLoTrinh.invalidateSize();
                        if (latLngs.length > 0) {
                            try {
                                this.banDoLoTrinh.fitBounds(banDoLib.latLngBounds(latLngs).pad(0.18), { maxZoom: 15 });
                            } catch (e) {}
                        }
                    }
                }, 250);
            }, 80);
        },
        phongToBanDo() {
            if (this.banDoLoTrinh) this.banDoLoTrinh.zoomIn();
        },
        thuNhoBanDo() {
            if (this.banDoLoTrinh) this.banDoLoTrinh.zoomOut();
        },
        canChinhKhungBanDo() {
            if (!this.banDoLoTrinh) return;
            const pois = this.duLieuNgayDangChon.danhSachDiem || [];
            const latLngs = pois.map(p => [Number(p.vi_do || 16.0544), Number(p.kinh_do || 108.2022)]);
            if (latLngs.length > 0) {
                this.banDoLoTrinh.fitBounds(banDoLib.latLngBounds(latLngs).pad(0.18), { maxZoom: 15 });
            } else {
                this.banDoLoTrinh.setView([16.0612, 108.2278], 12);
            }
        },
        moModalCongDong() {
            this.hienModalCongDong = true;
            this.dangTaiCongDong = true;
            api.get('/api/khach-hang/lich-trinh/danh-sach')
                .then(res => {
                    if (res.data && res.data.status && res.data.data) {
                        this.danhSachCongDong = res.data.data.community || [];
                    }
                })
                .catch(() => {
                    this.hienCanhBao('Không thể tải danh sách lịch trình cộng đồng lúc này.');
                })
                .finally(() => {
                    this.dangTaiCongDong = false;
                });
        },
        chonLichTrinhCongDong(plan) {
            if (!plan || !plan.id) return;
            this.hienModalCongDong = false;
            this.$router.replace({ path: '/client/lich-trinh-toi-uu', query: { id: plan.id } });
            this.taiLichTrinhTheoId(plan.id);
        },
        hienThongBao(msg) {
            if (this.$toast) {
                this.$toast.success(msg);
            }
        },
        hienCanhBao(msg) {
            if (this.$toast) {
                this.$toast.warning(msg);
            }
        }
    }
};
</script>

<style scoped>
/* ==========================================================================
   GLOBAL RESET & OPTIMAL ITINERARY LAYOUT
   ========================================================================== */
.optimal-itinerary-container {
    padding: 10px 0 60px 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #17324D;
}

.text-pink { color: #126782 !important; }
.text-cyan { color: #17BEBB !important; }
.text-purple { color: #17324D !important; }
.optimal-itinerary-container .text-warning { color: #FFB454 !important; }
.optimal-itinerary-container .text-primary { color: #126782 !important; }
.optimal-itinerary-container .text-dark { color: #17324D !important; }
.optimal-itinerary-container .text-muted { color: #5F7A91 !important; }

.optimal-itinerary-container .form-control,
.optimal-itinerary-container .form-select {
    border: 1.5px solid #D2E5EE;
    color: #17324D;
}

.optimal-itinerary-container .form-control:focus,
.optimal-itinerary-container .form-select:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.2);
}

.optimal-itinerary-container .btn-light {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #17324D;
}

.font-10 { font-size: 10.5px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
.font-14 { font-size: 14px; }
.font-18 { font-size: 18px; }
.py-0-5 { padding-top: 2px; padding-bottom: 2px; }

/* ==========================================================================
   1. TOP SYSTEM OPTIMIZER STATUS NOTIFICATION
   ========================================================================== */
.optimizer-status-banner {
    background: linear-gradient(135deg, #F5FAFC 0%, rgba(23, 190, 187, 0.14) 100%);
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    padding: 12px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 12px;
    box-shadow: 0 2px 10px rgba(18, 103, 130, 0.06);
}

.status-left {
    display: flex;
    align-items: center;
    gap: 12px;
}

.optimizer-icon-circle {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    box-shadow: 0 4px 10px rgba(18, 103, 130, 0.3);
}

.status-main-text {
    font-size: 13.5px;
    color: #3C5972;
}

.status-main-text strong { color: #17324D; }

.status-badges-group {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}

.status-pill {
    font-size: 12px;
    font-weight: 700;
    padding: 5px 12px;
    border-radius: 20px;
    display: inline-flex;
    align-items: center;
}

.pill-pink { background: #FFFFFF; border: 1px solid #126782; color: #126782; }
.pill-cyan { background: #FFFFFF; border: 1px solid #17BEBB; color: #126782; }
.pill-purple { background: #17324D; border: 1px solid #17324D; color: #FFB454; }

/* ==========================================================================
   2. TRIP HEADER SUMMARY CARD
   ========================================================================== */
.trip-header-card {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    padding: 24px 28px;
    box-shadow: 0 4px 20px rgba(23, 50, 77, 0.05);
    margin-bottom: 22px;
}

.trip-header-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    flex-wrap: wrap;
    gap: 14px;
}

.trip-tags-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}

.badge-code {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
    font-size: 11.5px;
    font-weight: 800;
    padding: 4px 10px;
    border-radius: 14px;
    letter-spacing: 0.5px;
}

.badge-pref {
    background: #17324D;
    color: #FFB454;
    border: 1px solid #17324D;
    font-size: 11.5px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 14px;
}

.badge-time {
    background: #F5FAFC;
    color: #5F7A91;
    border: 1px solid #D2E5EE;
    font-size: 11.5px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 14px;
}

.trip-actions-row {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.btn-trip-primary {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    font-size: 13.5px;
    font-weight: 700;
    padding: 9px 18px;
    border-radius: 24px;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.32);
    transition: all 0.2s ease;
}

.btn-trip-primary:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.45);
}

.btn-trip-outline {
    background: #FFFFFF;
    color: #17324D;
    border: 1px solid #D2E5EE;
    font-size: 13.5px;
    font-weight: 700;
    padding: 9px 16px;
    border-radius: 24px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: all 0.2s ease;
}

.btn-trip-outline:hover {
    border-color: #126782;
    color: #126782;
    background: #F5FAFC;
}

.trip-mini-actions {
    display: flex;
    align-items: center;
    gap: 6px;
}

.btn-icon-action {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    font-size: 13px;
    font-weight: 600;
    padding: 8px 12px;
    border-radius: 20px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    transition: all 0.2s ease;
}

.btn-icon-action:hover {
    background: #FFFFFF;
    color: #17324D;
    border-color: #126782;
}

.btn-danger-action:hover {
    background: rgba(239, 68, 68, 0.12);
    color: #DC2626;
    border-color: #EF4444;
}

.trip-main-title {
    font-size: 26px;
    font-weight: 900;
    color: #17324D;
    line-height: 1.25;
    margin-bottom: 12px;
    letter-spacing: -0.4px;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.btn-edit-title {
    background: transparent;
    border: none;
    color: #5F7A91;
    font-size: 20px;
    cursor: pointer;
    transition: color 0.2s ease;
    padding: 0;
}

.btn-edit-title:hover { color: #126782; }

.trip-meta-row {
    display: flex;
    align-items: center;
    gap: 22px;
    font-size: 13.5px;
    font-weight: 600;
    color: #3C5972;
    flex-wrap: wrap;
}

.meta-item {
    display: flex;
    align-items: center;
}

/* ==========================================================================
   3. DAY SELECTOR TABS & SUB-BAR
   ========================================================================== */
.day-navigation-wrapper { margin-bottom: 16px; }

.day-tabs-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    flex-wrap: wrap;
    gap: 12px;
}

.day-tabs-left {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.day-tab-btn {
    border: 1px solid #D2E5EE;
    background: #FFFFFF;
    color: #3C5972;
    font-size: 14px;
    font-weight: 700;
    padding: 10px 22px;
    border-radius: 24px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: all 0.25s ease;
    box-shadow: 0 2px 6px rgba(23, 50, 77, 0.04);
}

.day-tab-btn:hover {
    border-color: #17BEBB;
    color: #126782;
}

.day-tab-btn.active {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border-color: transparent;
    color: #FFFFFF;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.32);
}

.day-stats-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.day-stat-badge {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    color: #17324D;
    font-size: 13px;
    font-weight: 700;
    padding: 7px 14px;
    border-radius: 20px;
    display: inline-flex;
    align-items: center;
}

.day-controls-subbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 18px;
    background: #F5FAFC;
    border: 1px dashed #D2E5EE;
    border-radius: 14px;
    font-size: 13px;
    flex-wrap: wrap;
    gap: 10px;
}

.controls-left {
    display: flex;
    align-items: center;
    gap: 18px;
    color: #5F7A91;
    font-weight: 600;
}

.btn-unlock-all {
    background: transparent;
    border: none;
    color: #126782;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    padding: 0;
    display: inline-flex;
    align-items: center;
    transition: color 0.2s ease;
}

.btn-unlock-all:hover {
    color: #17324D;
    text-decoration: underline;
}

/* ==========================================================================
   4. TIMELINE LỘ TRÌNH (LEFT COLUMN)
   ========================================================================== */
.departure-point-card {
    background: #F5FAFC;
    border: 1.5px solid #17BEBB;
    border-radius: 16px;
    padding: 18px 22px;
    display: flex;
    align-items: center;
    gap: 16px;
    box-shadow: 0 4px 14px rgba(23, 190, 187, 0.1);
    position: relative;
}

.departure-icon-box {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: #126782;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex-shrink: 0;
}

.departure-content { flex: 1; }

.departure-label-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
}

.label-text {
    font-size: 11px;
    font-weight: 800;
    color: #126782;
    letter-spacing: 0.6px;
}

.label-time {
    font-size: 12px;
    font-weight: 700;
    color: #17324D;
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    padding: 1px 8px;
    border-radius: 999px;
}

.departure-title {
    font-size: 16.5px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 4px;
}

.departure-desc {
    font-size: 12.5px;
    color: #5F7A91;
    margin: 0;
}

.badge-anchor {
    background: #FFB454;
    color: #17324D;
    font-size: 11.5px;
    font-weight: 800;
    padding: 4px 10px;
    border-radius: 12px;
    border: 1px solid #FFB454;
}

/* Transit Connector */
.transit-connector-wrap {
    position: relative;
    padding: 14px 0 14px 34px;
}

.connector-line {
    position: absolute;
    top: -6px;
    bottom: -6px;
    left: 24px;
    width: 2px;
    border-left: 2px dotted #17BEBB;
    z-index: 1;
}

.transit-pill-box {
    position: relative;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    padding: 5px 14px;
    border-radius: 20px;
    font-size: 12px;
    color: #3C5972;
    font-weight: 600;
    box-shadow: 0 2px 6px rgba(18, 103, 130, 0.08);
}

.transit-car-icon { font-size: 15px; color: #126782; }

.transit-status-badge {
    background: rgba(23, 190, 187, 0.16);
    color: #126782;
    font-size: 10.5px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 10px;
}

/* POI Card Item */
.poi-card-item {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    border-radius: 20px;
    padding: 20px 22px;
    box-shadow: 0 4px 18px rgba(23, 50, 77, 0.04);
    display: flex;
    gap: 16px;
    transition: all 0.25s ease;
    position: relative;
    z-index: 2;
}

.poi-card-item:hover {
    border-color: #17BEBB;
    box-shadow: 0 8px 24px rgba(18, 103, 130, 0.1);
}

.poi-card-item.is-locked { border-left: 4px solid #126782; }
.poi-card-item.is-hotel-block {
    background: linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 100%);
    border-color: #DDD6FE;
    border-left: 4px solid #7C3AED;
}
.poi-card-item.is-onsite-rest {
    background: linear-gradient(135deg, #F0FDFA 0%, #ECFDF5 100%);
    border-color: #99F6E4;
    border-left: 4px solid #0D9488;
}
.poi-card-item.is-dragon-event {
    background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%);
    border-color: #F59E0B;
    border-left: 4px solid #EA580C;
}

.poi-card-left-number {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
}

.poi-number-circle {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 16px;
    font-weight: 900;
    display: flex;
    align-items: center;
    justify-content: center;
}

.circle-purple { background: #17324D; color: #FFB454; box-shadow: 0 4px 10px rgba(23, 50, 77, 0.3); }
.circle-pink { background: #126782; color: #FFFFFF; box-shadow: 0 4px 10px rgba(18, 103, 130, 0.32); }
.circle-cyan { background: #17BEBB; color: #17324D; box-shadow: 0 4px 10px rgba(23, 190, 187, 0.32); }
.circle-hotel { background: #6D28D9; color: #FFFFFF; box-shadow: 0 4px 10px rgba(109, 40, 217, 0.32); }
.circle-onsite { background: #0D9488; color: #FFFFFF; box-shadow: 0 4px 10px rgba(13, 148, 136, 0.32); }
.circle-dragon { background: #EA580C; color: #FFFFFF; box-shadow: 0 4px 10px rgba(234, 88, 12, 0.35); }

.poi-drag-handle {
    color: #5F7A91;
    font-size: 18px;
    cursor: grab;
    transition: color 0.2s ease;
}

.poi-drag-handle:hover { color: #126782; }

.poi-card-main-content { flex: 1; min-width: 0; }

.poi-top-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
    flex-wrap: wrap;
    gap: 8px;
}

.poi-badges-left {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}

.poi-category-badge {
    font-size: 11px;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 12px;
}

.cat-purple { background: #17324D; color: #FFB454; border: 1px solid #17324D; }
.cat-pink { background: #F5FAFC; color: #126782; border: 1px solid #D2E5EE; }
.cat-cyan { background: rgba(23, 190, 187, 0.15); color: #126782; border: 1px solid #17BEBB; }
.cat-hotel { background: #EDE9FE; color: #6D28D9; border: 1px solid #DDD6FE; }
.cat-onsite { background: #CCFBF1; color: #0F766E; border: 1px solid #99F6E4; }
.cat-dragon { background: #FEF3C7; color: #B45309; border: 1px solid #FDE68A; }

.poi-time-badge {
    background: #F5FAFC;
    color: #17324D;
    border: 1px solid #D2E5EE;
    font-size: 11px;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 12px;
}

.poi-actions-right {
    display: flex;
    align-items: center;
    gap: 6px;
}

.poi-lock-status {
    font-size: 11px;
    color: #126782;
    font-weight: 700;
    background: #F5FAFC;
    padding: 2px 8px;
    border-radius: 10px;
    border: 1px solid #D2E5EE;
}

.btn-poi-icon {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #5F7A91;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-poi-icon:hover {
    background: #FFFFFF;
    color: #17324D;
    border-color: #126782;
}

.btn-poi-icon.active {
    background: #F5FAFC;
    color: #126782;
    border-color: #17BEBB;
}

.btn-poi-icon.poi-btn-disabled {
    opacity: 0.35 !important;
    cursor: not-allowed !important;
    pointer-events: none !important;
    background: #F1F5F9 !important;
    border-color: #CBD5E1 !important;
    color: #94A3B8 !important;
}

.poi-lock-status.is-locked-badge {
    background: #FEF3C7 !important;
    color: #92400E !important;
    border-color: #FCD34D !important;
    font-weight: 800 !important;
}

.poi-name {
    font-size: 17px;
    font-weight: 800;
    color: #17324D;
    line-height: 1.3;
    margin-bottom: 6px;
}

.poi-desc {
    font-size: 13px;
    color: #5F7A91;
    line-height: 1.55;
    margin-bottom: 12px;
}

.poi-footer-tags {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    font-size: 12px;
    font-weight: 600;
    color: #3C5972;
}

/* Add POI button */
.add-poi-btn-wrapper { margin: 24px 0; }

.btn-add-poi-day {
    width: 100%;
    background: #F5FAFC;
    border: 2px dashed #17BEBB;
    color: #126782;
    font-size: 14.5px;
    font-weight: 800;
    padding: 14px;
    border-radius: 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.25s ease;
}

.btn-add-poi-day:hover {
    background: rgba(23, 190, 187, 0.12);
    border-color: #126782;
    transform: translateY(-2px);
}

/* Day Summary Box */
.day-summary-box {
    background: #17324D;
    border: 1px solid #126782;
    border-radius: 16px;
    padding: 18px 22px;
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
    box-shadow: 0 6px 20px rgba(23, 50, 77, 0.16);
}

.summary-flag-icon {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: #FFB454;
    color: #17324D;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    box-shadow: 0 2px 8px rgba(255, 180, 84, 0.3);
}

.summary-info-wrap { flex: 1; }

.summary-title {
    font-size: 15px;
    font-weight: 800;
    color: #FFFFFF;
    margin-bottom: 2px;
}

.summary-text {
    font-size: 12.5px;
    color: rgba(245, 250, 252, 0.85);
}

.summary-text strong { color: #FFB454; }

.summary-fatigue-badge {
    background: rgba(245, 250, 252, 0.12);
    border: 1px solid rgba(23, 190, 187, 0.45);
    color: #17BEBB;
    font-size: 12px;
    padding: 5px 12px;
    border-radius: 20px;
    font-weight: 600;
}

.summary-fatigue-badge strong { color: #FFFFFF; }

/* ==========================================================================
   5. RIGHT COLUMN WIDGETS
   ========================================================================== */
.sticky-sidebar-flow {
    position: sticky;
    top: 86px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.valhalla-map-card {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(23, 50, 77, 0.05);
}

.map-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-bottom: 1px solid #D2E5EE;
}

.map-title-box {
    display: flex;
    align-items: center;
    gap: 8px;
}

.live-dot-pulse {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #17BEBB;
    box-shadow: 0 0 0 3px rgba(23, 190, 187, 0.28);
}

.map-heading {
    font-size: 14.5px;
    font-weight: 800;
    color: #17324D;
    margin: 0;
}

.map-layer-badge {
    font-size: 11px;
    font-weight: 700;
    color: #126782;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    padding: 3px 8px;
    border-radius: 12px;
}

.map-viewport-container {
    position: relative;
    height: 330px;
    background: #D2E5EE;
    overflow: hidden;
}

#valhallaItineraryMap {
    width: 100%;
    height: 100%;
    z-index: 1;
}

:deep(.custom-itinerary-marker) {
    background: transparent;
    border: none;
}

:deep(.itinerary-pin-wrap) {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
}

:deep(.itinerary-pin) {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #17324D;
    color: #FFFFFF;
    border: 2px solid #FFFFFF;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11.5px;
    font-weight: 800;
}

:deep(.itinerary-pin.first-stop) {
    background: #126782;
    border-color: #FFB454;
    color: #FFFFFF;
}

:deep(.itinerary-pin.hotel-stop) {
    background: #6D28D9;
    border-color: #FFFFFF;
}

:deep(.itinerary-pin.dragon-stop) {
    background: #EA580C;
    border-color: #FFFFFF;
}

:deep(.itinerary-pin.pending-stop) {
    background: #F59E0B;
    border-color: #FFFFFF;
    color: #FFFFFF;
    box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.28);
}

:deep(.pin-label-box) {
    position: absolute;
    top: 30px;
    white-space: nowrap;
    background: rgba(23, 50, 77, 0.9);
    color: #F5FAFC;
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 6px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    pointer-events: none;
}

.map-floating-controls {
    position: absolute;
    bottom: 12px;
    right: 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    z-index: 10;
}

.btn-map-ctrl {
    width: 32px;
    height: 32px;
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    border-radius: 8px;
    color: #17324D;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(23, 50, 77, 0.12);
    transition: all 0.2s ease;
}

.btn-map-ctrl:hover {
    background: #F5FAFC;
    border-color: #126782;
    color: #126782;
}

.map-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 18px;
    font-size: 12px;
    background: #FFFFFF;
    border-top: 1px solid #D2E5EE;
}

/* Budget Breakdown Card */
.budget-card-vip {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    padding: 22px;
    box-shadow: 0 4px 20px rgba(23, 50, 77, 0.05);
}

.budget-header-flex {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 14px;
}

.budget-heading {
    font-size: 16px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 2px;
}

.budget-sub-note {
    font-size: 11px;
    color: #5F7A91;
}

.budget-saving-badge {
    background: #DCFCE7;
    color: #15803D;
    border: 1px solid #86EFAC;
    font-size: 11px;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 12px;
}

.budget-saving-badge.budget-over-badge {
    background: #FEE2E2;
    color: #B91C1C;
    border-color: #FCA5A5;
}

.budget-metric-box { margin-bottom: 12px; }

.metric-label {
    font-size: 11.5px;
    color: #5F7A91;
    margin-bottom: 2px;
}

.money-allocated {
    font-size: 24px;
    font-weight: 900;
    color: #126782;
}

.money-total {
    font-size: 14px;
    font-weight: 700;
    color: #5F7A91;
}

.segmented-progress-bar {
    height: 10px;
    border-radius: 10px;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    overflow: hidden;
    display: flex;
    margin-bottom: 8px;
}

.seg-fill { height: 100%; }
.seg-pink { background: #126782; }
.seg-purple { background: #17324D; }
.seg-violet { background: #7C3AED; }
.seg-cyan { background: #17BEBB; }
.seg-gray { background: #FFB454; }

.budget-remaining-text {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11.5px;
    color: #3C5972;
    margin-bottom: 16px;
}

.ratio-pill {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #17324D;
    padding: 1px 6px;
    border-radius: 10px;
    font-weight: 700;
}

.budget-breakdown-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 12px;
    border-top: 1px solid #D2E5EE;
}

.breakdown-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12.5px;
}

.item-left {
    display: flex;
    align-items: center;
    gap: 8px;
}

.dot-indicator {
    width: 8px;
    height: 8px;
    border-radius: 50%;
}

.dot-pink { background: #126782; }
.dot-purple { background: #17324D; }
.dot-violet { background: #7C3AED; }
.dot-cyan { background: #17BEBB; }

.item-name { color: #3C5972; }
.item-val { font-weight: 700; color: #17324D; }

.contingency-note-box {
    background: linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%);
    border: 1.5px solid #86EFAC;
}

/* AI Smart Advice Card */
.ai-smart-advice-card {
    background: linear-gradient(135deg, #F5FAFC 0%, rgba(23, 190, 187, 0.12) 100%);
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    padding: 18px 20px;
    box-shadow: 0 4px 18px rgba(18, 103, 130, 0.08);
}

.advice-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
}

.advice-icon-glow {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.35);
}

.advice-title {
    font-size: 14.5px;
    font-weight: 800;
    color: #17324D;
    margin: 0;
}

.advice-body-text {
    font-size: 12.5px;
    line-height: 1.6;
    color: #3C5972;
    margin-bottom: 14px;
}

.advice-action-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.advice-price {
    font-size: 12px;
    font-weight: 800;
    color: #126782;
}

.btn-accept-advice {
    background: #FFB454;
    color: #17324D;
    font-size: 12px;
    font-weight: 800;
    padding: 7px 14px;
    border-radius: 20px;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    box-shadow: 0 2px 8px rgba(255, 180, 84, 0.35);
    transition: all 0.2s ease;
}

.btn-accept-advice:hover {
    background: #17324D;
    color: #FFB454;
    transform: translateY(-1px);
}

/* Mini Highlight Card */
.danang-highlight-mini-card {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    border-radius: 16px;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 2px 10px rgba(23, 50, 77, 0.04);
}

.highlight-thumbnail-box {
    width: 72px;
    height: 64px;
    border-radius: 12px;
    overflow: hidden;
    flex-shrink: 0;
}

.highlight-thumb-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.highlight-tag {
    font-size: 9.5px;
    font-weight: 800;
    color: #126782;
    letter-spacing: 0.5px;
    display: block;
    margin-bottom: 2px;
}

.highlight-title {
    font-size: 13px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 2px;
}

.highlight-desc {
    font-size: 11px;
    color: #5F7A91;
    line-height: 1.4;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

@media (max-width: 767.98px) {
    .trip-main-title { font-size: 20px; }
    .trip-header-top { flex-direction: column; align-items: flex-start; }
    .trip-actions-row { width: 100%; }
    .btn-trip-primary, .btn-trip-outline { width: 100%; justify-content: center; }
    .departure-point-card { flex-direction: column; align-items: flex-start; }
    .poi-card-item { flex-direction: column; }
    .poi-card-left-number { flex-direction: row; width: 100%; justify-content: space-between; }
}

.community-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(16, 37, 58, 0.72);
    backdrop-filter: blur(4px);
    z-index: 1080;
}
</style>
