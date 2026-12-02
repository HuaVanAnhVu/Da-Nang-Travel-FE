<template>
    <div class="optimal-itinerary-container">
        <!-- 1. TOP SYSTEM OPTIMIZER STATUS NOTIFICATION -->
        <div class="optimizer-status-banner" v-if="coLichTrinh">
            <div class="status-left">
                <div class="optimizer-icon-circle">
                    <i class="bx bx-bolt-circle"></i>
                </div>
                <div class="status-main-text">
                    <strong>AI Optimizer v3.4:</strong> Giải thuật di truyền kết hợp Ma trận khoảng cách Bản đồ OpenFreeMap.
                </div>
            </div>
            <div class="status-badges-group">
                <span class="status-pill pill-pink">
                    <i class="bx bx-check me-1"></i> {{ thongTinChuyenDi.tiLePhuHop }}% Tương thích sở thích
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
                    <span class="badge-pref">Nhịp độ: {{ thongTinChuyenDi.nhanNhipDo }} • Ngân sách {{ dinhDangTienVND(thongTinChuyenDi.nganSach) }}</span>
                    <span class="badge-time"><i class="bx bx-time me-1"></i> {{ thongTinChuyenDi.nhanTrangThai }}</span>
                </div>

                <div class="trip-actions-row">
                    <button type="button" class="btn-trip-primary" @click="xuLyTinhToanLai" :disabled="dangTinhToanLai">
                        <i class="bx bx-refresh me-1 font-18" :class="{ 'bx-spin': dangTinhToanLai }"></i>
                        <span>Tính toán lại lộ trình</span>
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
                    <span>Phương tiện: {{ thongTinChuyenDi.nhanPhuongTien }}</span>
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
                    </button>
                </div>

                <div class="day-stats-right">
                    <span class="day-stat-badge">
                        <i class="bx bx-map-pin me-1 text-pink"></i> {{ duLieuNgayDangChon.danhSachDiem.length }} điểm dừng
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
                <!-- 1. Điểm xuất phát (Departure Point) -->
                <div class="departure-point-card">
                    <div class="departure-icon-box">
                        <i class="bx bx-trip"></i>
                    </div>
                    <div class="departure-content">
                        <div class="departure-label-row">
                            <span class="label-text">ĐIỂM XUẤT PHÁT NGÀY {{ ngayHienTai }}</span>
                            <span class="label-time">08:00 Sáng</span>
                        </div>
                        <h4 class="departure-title">{{ duLieuNgayDangChon.diemXuatPhat.ten }}</h4>
                        <p class="departure-desc">{{ duLieuNgayDangChon.diemXuatPhat.ghiChu }}</p>
                    </div>
                    <div class="departure-action">
                        <span class="badge-anchor">Điểm neo</span>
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
                                <i class="bx bx-car transit-car-icon"></i>
                                <span class="transit-text">{{ item.diChuyen.khoangCach }} • {{ item.diChuyen.thoiGian }} • {{ item.diChuyen.tuyenDuong }}</span>
                                <span class="transit-status-badge" v-if="item.diChuyen.trangThai">
                                    {{ item.diChuyen.trangThai }}
                                </span>
                            </div>
                        </div>

                        <!-- POI Card -->
                        <div class="poi-card-item" :class="{ 'is-locked': item.daKhoa }">
                            <div class="poi-card-left-number">
                                <div class="poi-number-circle" :class="'circle-' + item.mauSac">
                                    {{ index + 1 }}
                                </div>
                                <div class="poi-drag-handle" title="Thứ tự chặng">
                                    <i class="bx bx-dots-vertical-rounded"></i>
                                </div>
                            </div>

                            <div class="poi-card-main-content">
                                <div class="poi-top-meta">
                                    <div class="poi-badges-left">
                                        <span class="poi-category-badge" :class="'cat-' + item.mauSac">
                                            {{ item.danhMuc }}
                                        </span>
                                        <span class="poi-time-badge">
                                            <i class="bx bx-time-five me-1"></i> {{ item.khungGio }}
                                        </span>
                                    </div>

                                    <div class="poi-actions-right">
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
                                            :class="{ 'poi-btn-disabled': item.daKhoa }"
                                            :disabled="item.daKhoa"
                                            :title="item.daKhoa ? 'Địa điểm đã khóa cố định, không thể đổi' : 'Đổi sang địa điểm khác cùng khu vực'" 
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

                                <div class="poi-footer-tags">
                                    <span class="poi-tag tag-price" v-if="item.thongTinVe">
                                        <i class="bx bx-purchase-tag me-1 text-pink"></i> {{ item.thongTinVe }}
                                    </span>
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
                        <h5 class="summary-title">Tổng kết ngày {{ ngayHienTai }}</h5>
                        <div class="summary-text">
                            Tổng quãng đường di chuyển: <strong>{{ duLieuNgayDangChon.tongQuangDuong }} km</strong> • Thời gian di chuyển dự kiến: <strong>{{ duLieuNgayDangChon.thoiGianDiChuyen }}</strong>
                        </div>
                    </div>
                    <div class="summary-fatigue-badge">
                        <span>Mật độ: <strong>{{ duLieuNgayDangChon.danhSachDiem.length <= 3 ? 'Nhẹ nhàng' : (duLieuNgayDangChon.danhSachDiem.length <= 5 ? 'Cân bằng' : 'Năng động') }}</strong></span>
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
                                <i class="bx bx-layer me-1"></i> OpenFreeMap
                            </div>
                        </div>

                        <!-- Real Interactive Leaflet OpenFreeMap Container -->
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
                                <span>Di chuyển dự kiến: <strong>{{ duLieuNgayDangChon.thoiGianDiChuyen }}</strong></span>
                            </div>
                        </div>
                    </div>

                    <!-- 2. CARD PHÂN TÍCH CHI PHÍ DỰ KIẾN -->
                    <div class="budget-card-vip">
                        <div class="budget-header-flex">
                            <div>
                                <h4 class="budget-heading">Phân Tích Chi Phí Dự Kiến</h4>
                                <span class="budget-sub-note">Tổng hợp từ {{ tongSoDiaDiem }} điểm dừng ({{ thongTinChuyenDi.soNgay }} ngày)</span>
                            </div>
                            <div class="budget-saving-badge">
                                {{ thongKeNganSach.tiLePhanTram <= 100 ? 'Trong định mức' : 'Vượt định mức' }}
                            </div>
                        </div>

                        <!-- Total Money Metric -->
                        <div class="budget-metric-box">
                            <div class="metric-label">Chi phí ước tính cho chuyến đi:</div>
                            <div class="metric-value-wrap">
                                <span class="money-allocated">{{ dinhDangTienVND(thongKeNganSach.tongUocTinh) }}</span>
                                <span class="money-total">/ {{ dinhDangTienVND(thongTinChuyenDi.nganSach) }}</span>
                            </div>
                        </div>

                        <!-- Multi-color Segmented Progress Bar -->
                        <div class="segmented-progress-bar">
                            <div class="seg-fill seg-pink" :style="{ width: thongKeNganSach.phanTramVe + '%' }" title="Vé tham quan"></div>
                            <div class="seg-fill seg-purple" :style="{ width: thongKeNganSach.phanTramAnUong + '%' }" title="Ăn uống & trải nghiệm"></div>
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
                                    <span class="item-name">Vé điểm tham quan ({{ tongSoDiaDiem }} điểm)</span>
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
                            <div class="breakdown-item">
                                <div class="item-left">
                                    <span class="dot-indicator dot-cyan"></span>
                                    <span class="item-name">Di chuyển {{ thongTinChuyenDi.nhanPhuongTien }} ({{ thongTinChuyenDi.tongQuangDuongKm }} km)</span>
                                </div>
                                <span class="item-val">{{ dinhDangTienVND(thongKeNganSach.chiPhiDiChuyen) }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- 3. CARD GỢI Ý THÔNG MINH TỪ TRỢ LÝ AI -->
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

        <!-- MODAL: THÊM ĐIỂM THAM QUAN -->
        <div class="modal fade" id="addPoiModal" tabindex="-1" aria-hidden="true" ref="addPoiModalRef">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow p-3">
                    <div class="modal-header border-0 pb-0">
                        <h5 class="fw-bold text-dark mb-0">Thêm Điểm Tham Quan (Ngày {{ ngayHienTai }})</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Chọn từ danh sách địa điểm Đà Nẵng:</label>
                            <select class="form-select rounded-3" v-model="idDiaDiemDaChon" @change="khiChonDiaDiemTuKho">
                                <option value="">-- Tự nhập tên điểm mới --</option>
                                <option v-for="poi in danhSachDiaDiemKhaDung" :key="poi.ma_dia_diem" :value="poi.ma_dia_diem">
                                    {{ poi.ten_dia_diem }} ({{ poi.ten_danh_muc || 'Khám phá' }})
                                </option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Tên địa điểm:</label>
                            <input type="text" class="form-control rounded-3" v-model="diaDiemMoi.ten" placeholder="Vd: Bảo tàng Đà Nẵng, Chùa Linh Ứng..." />
                        </div>
                        <div class="row g-2 mb-3">
                            <div class="col-6">
                                <label class="form-label small fw-bold">Giờ đến – Giờ rời:</label>
                                <input type="text" class="form-control rounded-3" v-model="diaDiemMoi.khungGio" placeholder="14:00 – 15:30" />
                            </div>
                            <div class="col-6">
                                <label class="form-label small fw-bold">Chi phí dự kiến (VNĐ):</label>
                                <input type="number" class="form-control rounded-3" v-model.number="diaDiemMoi.chiPhiUocTinh" min="0" />
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-light rounded-pill px-3" data-bs-dismiss="modal">Hủy</button>
                        <button type="button" class="btn btn-trip-primary rounded-pill px-4" @click="luuDiaDiemMoi">Thêm vào lịch trình</button>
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
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer } from '@/utils/openfreemap';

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
            mucThuPhongBanDo: 1,
            doiTuongModal: null,
            danhSachDiaDiemKhaDung: [],
            idDiaDiemDaChon: '',
            thongTinChuyenDi: {
                ma_lich_trinh: null,
                maHienThi: '#AI-NEW',
                tieuDe: 'Lịch trình Đà Nẵng 3N2Đ Thông Minh',
                soNgay: 3,
                nganSach: 5000000,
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
                ten: '',
                danhMuc: 'Khám phá',
                khungGio: '14:00 – 15:30',
                chiPhiUocTinh: 50000,
                diaChi: 'Đà Nẵng',
                vi_do: 16.0544,
                kinh_do: 108.2022
            },
            duLieuTheoNgay: {
                1: {
                    soChang: 0,
                    tongQuangDuong: '0',
                    thoiGianDiChuyen: '0 phút',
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
                (p.ten || '').toLowerCase().includes(kw) ||
                (p.author || '').toLowerCase().includes(kw) ||
                (p.stops_names || []).some(s => s.toLowerCase().includes(kw))
            );
        },
        duLieuNgayDangChon() {
            return this.duLieuTheoNgay[this.ngayHienTai] || this.duLieuTheoNgay[this.danhSachSoNgay[0]] || {
                soChang: 0,
                tongQuangDuong: '0',
                thoiGianDiChuyen: '0 phút',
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
        danhSachIdDaSuDung() {
            const ids = [];
            this.danhSachSoNgay.forEach(d => {
                (this.duLieuTheoNgay[d]?.danhSachDiem || []).forEach(p => {
                    if (p.ma_dia_diem) ids.push(String(p.ma_dia_diem));
                });
            });
            return ids;
        },
        diaDiemAiGoiY() {
            return this.danhSachDiaDiemKhaDung.find(p => !this.danhSachIdDaSuDung.includes(String(p.ma_dia_diem))) || null;
        },
        danhSachDiemTrenBanDo() {
            const pois = this.duLieuNgayDangChon.danhSachDiem || [];
            // Chuẩn hóa tọa độ Đà Nẵng vào khung SVG 500x360
            const minLng = 107.98;
            const maxLng = 108.32;
            const minLat = 15.96;
            const maxLat = 16.16;

            return pois.map((p, idx) => {
                const lng = Number(p.kinh_do || 108.2022);
                const lat = Number(p.vi_do || 16.0544);
                const rawX = ((lng - minLng) / (maxLng - minLng)) * 400 + 40;
                const rawY = (1 - (lat - minLat) / (maxLat - minLat)) * 280 + 40;
                const x = Math.max(30, Math.min(350, Math.round(rawX)));
                const y = Math.max(30, Math.min(330, Math.round(rawY)));
                const shortName = (p.ten || 'Điểm dừng').slice(0, 20);
                return { order: idx + 1, x, y, shortName };
            });
        },
        toaDoDuongNoiBanDo() {
            return this.danhSachDiemTrenBanDo.map(m => `${m.x},${m.y}`).join(' ');
        },
        thongKeNganSach() {
            let ticketsCost = 0;
            this.danhSachSoNgay.forEach(d => {
                (this.duLieuTheoNgay[d]?.danhSachDiem || []).forEach(p => {
                    ticketsCost += Number(p.chiPhiUocTinh || 0) * Math.max(1, this.thongTinChuyenDi.soKhach);
                });
            });
            const foodCost = this.thongTinChuyenDi.soNgay * this.thongTinChuyenDi.soKhach * 300000;
            const km = Number(this.thongTinChuyenDi.tongQuangDuongKm || 25);
            const ratePerKm = this.thongTinChuyenDi.phuongTien === 'o_to' ? 12000 : (this.thongTinChuyenDi.phuongTien === 'di_bo' ? 0 : 3500);
            const transportCost = Math.round(km * ratePerKm + (this.thongTinChuyenDi.phuongTien === 'xe_may' ? this.thongTinChuyenDi.soNgay * 120000 : 0));

            const totalEstimated = ticketsCost + foodCost + transportCost;
            const budget = Math.max(1, Number(this.thongTinChuyenDi.nganSach || 5000000));
            const remaining = Math.max(0, budget - totalEstimated);
            const denom = Math.max(budget, totalEstimated);

            const ticketsPct = Math.round((ticketsCost / denom) * 100);
            const foodPct = Math.round((foodCost / denom) * 100);
            const transportPct = Math.round((transportCost / denom) * 100);
            const reservePct = Math.max(0, 100 - ticketsPct - foodPct - transportPct);
            const ratioPercent = Math.round((totalEstimated / budget) * 1000) / 10;

            return {
                chiPhiVe: ticketsCost,
                chiPhiAnUong: foodCost,
                chiPhiDiChuyen: transportCost,
                tongUocTinh: totalEstimated,
                conLai: remaining,
                tiLePhanTram: ratioPercent,
                phanTramVe: ticketsPct,
                phanTramAnUong: foodPct,
                phanTramDiChuyen: transportPct,
                phanTramDuPhong: reservePct
            };
        }
    },
    watch: {
        '$route.query.id'(newId) {
            if (newId) {
                this.taiLichTrinhTheoId(newId);
            } else {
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
        if (this.banDoLoTrinh) {
            this.banDoLoTrinh.remove();
            this.banDoLoTrinh = null;
        }
    },
    methods: {
        dinhDangTienVND(val) {
            if (!val) return '0 đ';
            return new Intl.NumberFormat('vi-VN').format(Math.round(val)) + ' đ';
        },
        anhXaPhuongTien(val) {
            if (val === 'car' || val === 'o_to') return { api: 'o_to', label: 'Ô tô / Taxi Grab' };
            if (val === 'walk' || val === 'di_bo') return { api: 'di_bo', label: 'Đi bộ & Xe đạp' };
            return { api: 'xe_may', label: 'Xe máy tự lái' };
        },
        anhXaNhipDo(val) {
            if (val === 'thong_tha' || val === 'thu_tha') return { api: 'thu_tha', label: 'Thư thả' };
            if (val === 'day_dac') return { api: 'day_dac', label: 'Dày đặc' };
            return { api: 'vua_phai', label: 'Vừa phải' };
        },
        taiDanhSachDiaDiem() {
            api.get('/api/khach-hang/dia-diem/get-data')
                .then(res => {
                    if (res.data && res.data.status && res.data.data) {
                        const raw = res.data.data.locations || res.data.data.pois || [];
                        this.danhSachDiaDiemKhaDung = raw.map(item => ({
                            ma_dia_diem: item.ma_dia_diem || item.id,
                            ten_dia_diem: item.ten_dia_diem || item.ten,
                            ten_danh_muc: item.ten_danh_muc || item.danhMuc_name || 'Khám phá',
                            gia_tham_khao: Number(item.gia_tham_khao || 0),
                            dia_chi: item.dia_chi || item.district || 'Đà Nẵng',
                            mo_ta: item.mo_ta || item.moTa || '',
                            vi_do: Number(item.vi_do || item.lat || 16.0544),
                            kinh_do: Number(item.kinh_do || item.lng || 108.2022)
                        }));
                    }
                })
                .catch(() => {});
        },
        khoiTaoLichTrinh() {
            const q = this.$route.query || {};
            const tp = this.anhXaPhuongTien(q.transport);
            const pc = this.anhXaNhipDo(q.pace);

            this.thongTinChuyenDi.soNgay = Math.max(1, Math.min(10, Number(q.days || 3)));
            this.thongTinChuyenDi.nganSach = Number(q.budget || 5000000);
            this.thongTinChuyenDi.soKhach = Number(q.guests || 2);
            this.thongTinChuyenDi.phuongTien = tp.api;
            this.thongTinChuyenDi.nhanPhuongTien = tp.label;
            this.thongTinChuyenDi.nhipDo = pc.api;
            this.thongTinChuyenDi.nhanNhipDo = pc.label;

            if (q.id) {
                this.taiLichTrinhTheoId(q.id);
            } else {
                this.coLichTrinh = false;
            }
        },
        dienDuLieuLichTrinh(data) {
            const lt = data.lich_trinh || {};
            const days = data.days || [];
            const tp = this.anhXaPhuongTien(lt.phuong_tien);
            const pc = this.anhXaNhipDo(lt.nhip_do);

            this.thongTinChuyenDi = {
                ma_lich_trinh: lt.ma_lich_trinh,
                maHienThi: `#LT-${lt.ma_lich_trinh}`,
                tieuDe: lt.ten_lich_trinh || 'Kế hoạch du lịch Đà Nẵng',
                soNgay: Math.max(1, days.length),
                nganSach: Number(lt.tong_ngan_sach || 5000000),
                soKhach: Number(lt.so_nguoi || 2),
                phuongTien: tp.api,
                nhanPhuongTien: tp.label,
                nhipDo: pc.api,
                nhanNhipDo: pc.label,
                tiLePhuHop: Number(lt.ti_le_phu_hop || 95),
                tongQuangDuongKm: days.reduce((s, d) => s + Number(d.total_km || 0), 0).toFixed(1),
                chuoiThoiGian: (lt.ngay_bat_dau && lt.ngay_ket_thuc) ? `${lt.ngay_bat_dau} – ${lt.ngay_ket_thuc}` : `Lịch trình ${days.length} ngày`,
                nhanTrangThai: lt.trang_thai === 'cong_khai' ? 'Đang chia sẻ cộng đồng' : 'Đã lưu hồ sơ'
            };

            this.apDungDuLieuNgay(days);
            this.coLichTrinh = true;
            this.$nextTick(() => {
                this.veBanDoTheoNgay();
            });
        },
        taiLichTrinhMoiNhat() {
            this.dangTaiDuLieu = true;
            api.get('/api/khach-hang/lich-trinh/chi-tiet')
                .then(res => {
                    if (res.data && res.data.status && res.data.data && res.data.data.lich_trinh) {
                        this.dienDuLieuLichTrinh(res.data.data);
                    } else {
                        this.coLichTrinh = false;
                    }
                })
                .catch(() => {
                    this.coLichTrinh = false;
                })
                .finally(() => {
                    this.dangTaiDuLieu = false;
                });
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

            daysArray.forEach((d, dayIdx) => {
                const dayNum = Number(d.ngay_thu_may || (dayIdx + 1));
                const stops = d.stops || [];
                const totalKm = Number(d.tong_km ?? d.total_km ?? 0);
                const totalMin = stops.reduce((sum, s) => sum + Number(s.thoi_gian_di_chuyen_phut || 12), 0);

                nextDayData[dayNum] = {
                    soChang: stops.length,
                    tongQuangDuong: totalKm.toFixed(1),
                    thoiGianDiChuyen: `${totalMin} phút`,
                    diemXuatPhat: {
                        ten: dayNum === 1 ? 'Cảng Hàng Không / Trung tâm Đà Nẵng' : `Điểm xuất phát Ngày ${dayNum}`,
                        ghiChu: d.tieu_de_ngay || `Hành trình khám phá Đà Nẵng ngày ${dayNum}`
                    },
                    danhSachDiem: stops.map((s, idx) => {
                        const cost = Number(s.chi_phi_uoc_tinh ?? s.gia_tham_khao ?? 0);
                        const isLocked = Boolean(s.khoa_diem || (Array.isArray(lockedIds) && lockedIds.includes(String(s.ma_dia_diem))));
                        return {
                            id: s.ma_dia_diem || (Date.now() + idx),
                            ma_dia_diem: s.ma_dia_diem,
                            ten: s.ten_dia_diem,
                            danhMuc: s.ten_danh_muc || 'Khám phá',
                            mauSac: colors[idx % colors.length],
                            khungGio: `${s.gio_den || '08:30'} – ${s.gio_roi || '10:30'}`,
                            gio_den: s.gio_den || '08:30',
                            gio_roi: s.gio_roi || '10:30',
                            daKhoa: isLocked,
                            lyDoKhoa: isLocked ? 'Khóa cố định' : 'Mở khóa',
                            moTa: s.mo_ta || 'Điểm dừng chân nổi bật tại Đà Nẵng.',
                            thongTinVe: cost > 0 ? `Vé: ${this.dinhDangTienVND(cost)}` : 'Miễn phí tham quan',
                            chiPhiUocTinh: cost,
                            diaChi: s.dia_chi || 'Đà Nẵng',
                            vi_do: Number(s.vi_do || 16.0544),
                            kinh_do: Number(s.kinh_do || 108.2022),
                            diChuyen: {
                                khoangCach: `${s.khoang_cach_km ?? 3.2} km`,
                                khoangCachKm: Number(s.khoang_cach_km ?? 3.2),
                                thoiGian: s.thoi_gian_di_chuyen || '10 phút',
                                thoiGianPhut: Number(s.thoi_gian_di_chuyen_phut || 10),
                                tuyenDuong: s.ghi_chu || 'Tuyến OpenFreeMap tối ưu'
                            }
                        };
                    })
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
                const dKm = (dayObj.danhSachDiem || []).reduce((sum, p) => sum + Number(p.diChuyen?.khoangCachKm || 2.5), 0);
                const dMin = (dayObj.danhSachDiem || []).reduce((sum, p) => sum + Number(p.diChuyen?.thoiGianPhut || 8), 0);
                dayObj.soChang = (dayObj.danhSachDiem || []).length;
                dayObj.tongQuangDuong = dKm.toFixed(1);
                dayObj.thoiGianDiChuyen = `${dMin} phút`;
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
            const lockedIds = [];
            this.danhSachSoNgay.forEach(d => {
                (this.duLieuTheoNgay[d]?.danhSachDiem || []).forEach(p => {
                    if (p.daKhoa && p.ma_dia_diem) lockedIds.push(String(p.ma_dia_diem));
                });
            });

            api.post('/api/khach-hang/lich-trinh/goi-y', {
                so_ngay: this.thongTinChuyenDi.soNgay,
                ngan_sach: this.thongTinChuyenDi.nganSach,
                phuong_tien: this.thongTinChuyenDi.phuongTien,
                nhip_do: this.thongTinChuyenDi.nhipDo,
                so_nguoi: this.thongTinChuyenDi.soKhach,
                selected_poi_ids: lockedIds
            }).then(res => {
                if (res.data && res.data.status && res.data.data) {
                    const d = res.data.data;
                    this.thongTinChuyenDi.tiLePhuHop = d.ti_le_phu_hop || this.thongTinChuyenDi.tiLePhuHop;
                    this.apDungDuLieuNgay(d.days || [], lockedIds);
                    this.hienThongBao('Đã tính toán & tối ưu lại lộ trình từ dữ liệu thực tế!');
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
            const daysPayload = this.danhSachSoNgay.map(dayNum => ({
                ngay_thu_may: dayNum,
                stops: (this.duLieuTheoNgay[dayNum]?.danhSachDiem || []).map((p, idx) => ({
                    ma_dia_diem: p.ma_dia_diem || 1,
                    thu_tu: idx + 1,
                    gio_den: p.gio_den || (p.khungGio ? p.khungGio.split('–')[0].trim() : '08:30'),
                    gio_roi: p.gio_roi || (p.khungGio ? (p.khungGio.split('–')[1] || '10:30').trim() : '10:30'),
                    khoang_cach_km: Number(p.diChuyen?.khoangCachKm || 2.5),
                    thoi_gian_di_chuyen_phut: Number(p.diChuyen?.thoiGianPhut || 10),
                    chi_phi_uoc_tinh: Number(p.chiPhiUocTinh || 0),
                    khoa_diem: !!p.daKhoa,
                    ghi_chu: p.diChuyen?.tuyenDuong || 'Lộ trình SmartTrip'
                }))
            }));

            this.dangLuuLichTrinh = true;
            api.post('/api/khach-hang/lich-trinh/luu', {
                ma_lich_trinh: this.thongTinChuyenDi.ma_lich_trinh,
                ten_lich_trinh: this.thongTinChuyenDi.tieuDe,
                so_ngay: this.thongTinChuyenDi.soNgay,
                ngan_sach: this.thongTinChuyenDi.nganSach,
                so_nguoi: this.thongTinChuyenDi.soKhach,
                phuong_tien: this.thongTinChuyenDi.phuongTien,
                nhip_do: this.thongTinChuyenDi.nhipDo,
                tong_chi_phi_du_kien: this.thongKeNganSach.tongUocTinh,
                ti_le_phu_hop: this.thongTinChuyenDi.tiLePhuHop,
                days: daysPayload
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(res.data.message || 'Đã lưu lịch trình vào Lịch sử kế hoạch thành công!');
                    this.coLichTrinh = false;
                    this.duLieuTheoNgay = {};
                    this.thongTinChuyenDi.ma_lich_trinh = null;
                    if (this.banDoLoTrinh) {
                        this.banDoLoTrinh.remove();
                        this.banDoLoTrinh = null;
                    }
                    if (this.$route.query.id) {
                        this.$router.replace({ path: '/client/lich-trinh-toi-uu' });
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
        xuLySaoChep() {
            if (this.thongTinChuyenDi.ma_lich_trinh) {
                api.post('/api/khach-hang/lich-trinh/sao-chep', { ma_lich_trinh: this.thongTinChuyenDi.ma_lich_trinh })
                    .then(res => {
                        this.hienThongBao((res.data && res.data.message) || 'Đã sao chép lịch trình!');
                    })
                    .catch(() => {});
            } else {
                const url = window.location.href;
                if (navigator.clipboard) navigator.clipboard.writeText(url);
                this.hienThongBao(`Đã sao chép liên kết chia sẻ ${this.thongTinChuyenDi.maHienThi}!`);
            }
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
                ten: poi.ten_dia_diem,
                danhMuc: poi.ten_danh_muc || 'Khám phá',
                khungGio: '15:00 – 16:30',
                chiPhiUocTinh: Number(poi.gia_tham_khao || 0),
                diaChi: poi.dia_chi || 'Đà Nẵng',
                vi_do: Number(poi.vi_do || 16.0544),
                kinh_do: Number(poi.kinh_do || 108.2022),
                daKhoa: true
            });
            this.hienThongBao(`Đã thêm "${poi.ten_dia_diem}" vào Ngày ${this.ngayHienTai}!`);
        },
        doiDiaDiem(item, index) {
            if (item.daKhoa) {
                this.hienCanhBao(`Địa điểm "${item.ten}" đã được khóa cố định. Vui lòng mở khóa trước khi đổi sang địa điểm khác!`);
                return;
            }
            const candidate = this.danhSachDiaDiemKhaDung.find(p => String(p.ma_dia_diem) !== String(item.ma_dia_diem) && !this.danhSachIdDaSuDung.includes(String(p.ma_dia_diem)));
            if (!candidate) {
                this.hienCanhBao('Không còn địa điểm thay thế khác trong danh sách khả dụng.');
                return;
            }
            const cost = Number(candidate.gia_tham_khao || 0);
            this.duLieuNgayDangChon.danhSachDiem.splice(index, 1, {
                ...item,
                id: candidate.ma_dia_diem,
                ma_dia_diem: candidate.ma_dia_diem,
                ten: candidate.ten_dia_diem,
                danhMuc: candidate.ten_danh_muc || item.danhMuc,
                moTa: candidate.mo_ta || 'Điểm dừng thay thế tối ưu trong khu vực.',
                thongTinVe: cost > 0 ? `Vé: ${this.dinhDangTienVND(cost)}` : 'Miễn phí tham quan',
                chiPhiUocTinh: cost,
                diaChi: candidate.dia_chi || 'Đà Nẵng',
                vi_do: Number(candidate.vi_do || item.vi_do || 16.0544),
                kinh_do: Number(candidate.kinh_do || item.kinh_do || 108.2022)
            });
            this.tinhLaiTongCong();
            this.hienThongBao(`Đã đổi sang "${candidate.ten_dia_diem}"!`);
        },
        xoaDiaDiem(index) {
            if (index < 0 || index >= this.duLieuNgayDangChon.danhSachDiem.length) return;
            const target = this.duLieuNgayDangChon.danhSachDiem[index];
            if (target && target.daKhoa) {
                this.hienCanhBao(`Địa điểm "${target.ten}" đã được khóa cố định. Vui lòng mở khóa trước khi xóa!`);
                return;
            }
            const name = target.ten;
            this.duLieuNgayDangChon.danhSachDiem.splice(index, 1);
            this.tinhLaiTongCong();
            this.hienThongBao(`Đã xóa "${name}" khỏi Ngày ${this.ngayHienTai}`);
        },
        moModalThemDiaDiem() {
            this.idDiaDiemDaChon = '';
            this.diaDiemMoi = {
                ma_dia_diem: null,
                ten: '',
                danhMuc: 'Khám phá',
                khungGio: '14:00 – 15:30',
                chiPhiUocTinh: 0,
                diaChi: 'Đà Nẵng',
                vi_do: 16.0544,
                kinh_do: 108.2022
            };
            if (!this.doiTuongModal && window.bootstrap && this.$refs.addPoiModalRef) {
                this.doiTuongModal = new window.bootstrap.Modal(this.$refs.addPoiModalRef);
            }
            if (this.doiTuongModal) {
                this.doiTuongModal.show();
            } else if (this.$refs.addPoiModalRef) {
                this.$refs.addPoiModalRef.classList.add('show');
                this.$refs.addPoiModalRef.style.display = 'block';
            } else {
                this.hienCanhBao('Vui lòng tạo lịch trình trước khi thêm địa điểm.');
            }
        },
        khiChonDiaDiemTuKho() {
            const found = this.danhSachDiaDiemKhaDung.find(p => String(p.ma_dia_diem) === String(this.idDiaDiemDaChon));
            if (found) {
                this.diaDiemMoi.ma_dia_diem = found.ma_dia_diem;
                this.diaDiemMoi.ten = found.ten_dia_diem;
                this.diaDiemMoi.danhMuc = found.ten_danh_muc || 'Khám phá';
                this.diaDiemMoi.chiPhiUocTinh = Number(found.gia_tham_khao || 0);
                this.diaDiemMoi.diaChi = found.dia_chi || 'Đà Nẵng';
                this.diaDiemMoi.vi_do = Number(found.vi_do || 16.0544);
                this.diaDiemMoi.kinh_do = Number(found.kinh_do || 108.2022);
            }
        },
        luuDiaDiemMoi() {
            if (!this.diaDiemMoi.ten.trim()) return;
            this.themDiaDiemVaoNgay({ ...this.diaDiemMoi, ten: this.diaDiemMoi.ten.trim() });
            if (this.doiTuongModal) {
                this.doiTuongModal.hide();
            }
            this.hienThongBao(`Đã thêm "${this.diaDiemMoi.ten.trim()}" vào Ngày ${this.ngayHienTai}!`);
        },
        themDiaDiemVaoNgay(poiInput) {
            const cost = Number(poiInput.chiPhiUocTinh || 0);
            const parts = (poiInput.khungGio || '14:00 – 15:30').split('–');
            const colors = ['purple', 'pink', 'cyan'];
            const nextIdx = this.duLieuNgayDangChon.danhSachDiem.length;
            this.duLieuNgayDangChon.danhSachDiem.push({
                id: poiInput.ma_dia_diem || Date.now(),
                ma_dia_diem: poiInput.ma_dia_diem || (this.danhSachDiaDiemKhaDung[0]?.ma_dia_diem || 1),
                ten: poiInput.ten,
                danhMuc: poiInput.danhMuc || 'Khám phá',
                mauSac: colors[nextIdx % colors.length],
                khungGio: poiInput.khungGio || '14:00 – 15:30',
                gio_den: (parts[0] || '14:00').trim(),
                gio_roi: (parts[1] || '15:30').trim(),
                daKhoa: !!poiInput.daKhoa,
                lyDoKhoa: poiInput.daKhoa ? 'Khóa cố định' : 'Mới thêm',
                moTa: 'Điểm dừng được thêm vào hành trình khám phá Đà Nẵng.',
                thongTinVe: cost > 0 ? `Vé: ${this.dinhDangTienVND(cost)}` : 'Miễn phí tham quan',
                chiPhiUocTinh: cost,
                diaChi: poiInput.diaChi || 'Đà Nẵng',
                vi_do: Number(poiInput.vi_do || 16.0544),
                kinh_do: Number(poiInput.kinh_do || 108.2022),
                diChuyen: {
                    khoangCach: '2.5 km',
                    khoangCachKm: 2.5,
                    thoiGian: '8 phút',
                    thoiGianPhut: 8,
                    tuyenDuong: 'Trung tâm thành phố'
                }
            });
            this.tinhLaiTongCong();
            this.$nextTick(() => {
                this.veBanDoTheoNgay();
            });
        },
        veBanDoTheoNgay() {
            if (!this.coLichTrinh) {
                if (this.banDoLoTrinh) {
                    this.banDoLoTrinh.remove();
                    this.banDoLoTrinh = null;
                }
                return;
            }

            setTimeout(() => {
                const container = document.getElementById('valhallaItineraryMap');
                if (!container) return;

                if (!this.banDoLoTrinh) {
                    this.banDoLoTrinh = banDoLib.map(container, {
                        center: [16.0612, 108.2278],
                        zoom: 12,
                        zoomControl: false,
                        attributionControl: false
                    });

                    // 1. Lớp nền OpenStreetMap tiêu chuẩn (miễn phí 100%, không bao giờ có watermark)
                    banDoLib.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                        maxZoom: 19,
                        attribution: '&copy; OpenFreeMap'
                    }).addTo(this.banDoLoTrinh);

                    // 2. Phủ lớp vector OpenFreeMap chính thức
                    try {
                        const ofmLayer = createOpenFreeMapLayer('https://tiles.openfreemap.org/styles/bright');
                        ofmLayer.addTo(this.banDoLoTrinh);
                    } catch (e) {
                        console.warn('Lỗi nạp vector OpenFreeMap, hiển thị OSM:', e);
                    }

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

                    const markerIcon = banDoLib.divIcon({
                        className: 'custom-itinerary-marker',
                        html: `
                            <div class="itinerary-pin-wrap">
                                <div class="itinerary-pin ${idx === 0 ? 'first-stop' : ''}">
                                    <span class="pin-num">${idx + 1}</span>
                                </div>
                                <div class="pin-label-box">${(p.ten || 'Điểm ' + (idx + 1)).substring(0, 18)}</div>
                            </div>
                        `,
                        iconSize: [32, 32],
                        iconAnchor: [16, 28]
                    });

                    const marker = banDoLib.marker([lat, lng], { icon: markerIcon }).addTo(this.lopDanhDauLoTrinh);
                    marker.bindPopup(`
                        <div style="font-family: 'Inter', sans-serif; font-size: 12.5px; min-width: 170px;">
                            <strong style="color: #17324D; font-size: 13px;">${idx + 1}. ${p.ten || 'Điểm tham quan'}</strong>
                            <div style="color: #126782; font-size: 11px; margin: 3px 0;">
                                <i class="bx bx-time"></i> ${p.khungGio || ''}
                            </div>
                            <div style="color: #5F7A91; font-size: 11px; margin-bottom: 4px;">
                                ${p.diaChi || 'Đà Nẵng'}
                            </div>
                            <div style="color: #FFB454; font-weight: 700; font-size: 11px;">
                                ${p.thongTinVe || ''}
                            </div>
                        </div>
                    `);
                });

                // Vẽ polyline nối tuyến đường
                if (latLngs.length > 1) {
                    const fallbackLine = banDoLib.polyline(latLngs, {
                        color: '#126782',
                        weight: 4,
                        opacity: 0.85,
                        dashArray: '8, 6'
                    }).addTo(this.lopDanhDauLoTrinh);

                    // Thử gọi API Valhalla tuyến đường thực tế của thành phố
                    const coordStr = latLngs.map(p => `${p[1]},${p[0]}`).join(';');
                    api.get('/api/thoi-tiet/valhalla-route', { params: { coords: coordStr }, timeout: 5000 })
                        .then(res => {
                            if (res.data?.success && res.data.data?.coordinates?.length > 0) {
                                if (this.lopDanhDauLoTrinh) {
                                    this.lopDanhDauLoTrinh.removeLayer(fallbackLine);
                                    const roadCoords = res.data.data.coordinates.map(c => [c[1], c[0]]);
                                    banDoLib.polyline(roadCoords, {
                                        color: '#126782',
                                        weight: 5,
                                        opacity: 0.95
                                    }).addTo(this.lopDanhDauLoTrinh);
                                }
                            }
                        })
                        .catch(() => {});
                }

                // Căn chỉnh khung nhìn bản đồ bao trọn các điểm dừng
                if (latLngs.length > 0) {
                    try {
                        this.banDoLoTrinh.fitBounds(banDoLib.latLngBounds(latLngs), { padding: [45, 45], maxZoom: 15 });
                    } catch (e) {
                        this.banDoLoTrinh.setView(latLngs[0], 13);
                    }
                } else {
                    this.banDoLoTrinh.setView([16.0612, 108.2278], 12);
                }

                // Delay nhẹ lần 2 để đảm bảo Leaflet tính đúng kích thước sau khi DOM hoàn tất render
                setTimeout(() => {
                    if (this.banDoLoTrinh) {
                        this.banDoLoTrinh.invalidateSize();
                        if (latLngs.length > 0) {
                            try {
                                this.banDoLoTrinh.fitBounds(banDoLib.latLngBounds(latLngs), { padding: [45, 45], maxZoom: 15 });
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
                this.banDoLoTrinh.fitBounds(banDoLib.latLngBounds(latLngs), { padding: [40, 40], maxZoom: 15 });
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

.text-pink {
    color: #126782 !important;
}

.text-cyan {
    color: #17BEBB !important;
}

.text-purple {
    color: #17324D !important;
}

.optimal-itinerary-container .text-warning {
    color: #FFB454 !important;
}

.optimal-itinerary-container .text-primary {
    color: #126782 !important;
}

.optimal-itinerary-container .text-dark {
    color: #17324D !important;
}

.optimal-itinerary-container .text-muted {
    color: #5F7A91 !important;
}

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

.status-main-text strong {
    color: #17324D;
}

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

.pill-pink {
    background: #FFFFFF;
    border: 1px solid #126782;
    color: #126782;
}

.pill-cyan {
    background: #FFFFFF;
    border: 1px solid #17BEBB;
    color: #126782;
}

.pill-purple {
    background: #17324D;
    border: 1px solid #17324D;
    color: #FFB454;
}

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

.btn-trip-primary:hover {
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

.btn-edit-title:hover {
    color: #126782;
}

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
.day-navigation-wrapper {
    margin-bottom: 16px;
}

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

.departure-content {
    flex: 1;
}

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
    color: #5F7A91;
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

.transit-car-icon {
    font-size: 15px;
    color: #126782;
}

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

.poi-card-item.is-locked {
    border-left: 4px solid #126782;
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

.circle-purple {
    background: #17324D;
    color: #FFB454;
    box-shadow: 0 4px 10px rgba(23, 50, 77, 0.3);
}

.circle-pink {
    background: #126782;
    color: #FFFFFF;
    box-shadow: 0 4px 10px rgba(18, 103, 130, 0.32);
}

.circle-cyan {
    background: #17BEBB;
    color: #17324D;
    box-shadow: 0 4px 10px rgba(23, 190, 187, 0.32);
}

.poi-drag-handle {
    color: #5F7A91;
    font-size: 18px;
    cursor: grab;
    transition: color 0.2s ease;
}

.poi-drag-handle:hover {
    color: #126782;
}

.poi-card-main-content {
    flex: 1;
}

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

.cat-purple {
    background: #17324D;
    color: #FFB454;
    border: 1px solid #17324D;
}

.cat-pink {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
}

.cat-cyan {
    background: rgba(23, 190, 187, 0.15);
    color: #126782;
    border: 1px solid #17BEBB;
}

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

/* AI Gap Suggestion Box */
.ai-gap-suggest-box {
    margin: 14px 0 14px 34px;
    background: rgba(255, 180, 84, 0.15);
    border: 1.5px dashed #FFB454;
    border-radius: 16px;
    padding: 10px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
}

.gap-icon-wrap {
    color: #126782;
    font-size: 20px;
}

.gap-text-wrap {
    flex: 1;
    font-size: 12.5px;
    color: #17324D;
}

.gap-time {
    font-weight: 800;
    margin-right: 4px;
}

.btn-gap-add {
    background: #FFB454;
    color: #17324D;
    font-size: 12px;
    font-weight: 800;
    padding: 5px 14px;
    border-radius: 20px;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-gap-add:hover {
    background: #17324D;
    color: #FFB454;
}

/* Add POI button */
.add-poi-btn-wrapper {
    margin: 24px 0;
}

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

.summary-info-wrap {
    flex: 1;
}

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

.summary-text strong {
    color: #FFB454;
}

.summary-fatigue-badge {
    background: rgba(245, 250, 252, 0.12);
    border: 1px solid rgba(23, 190, 187, 0.45);
    color: #17BEBB;
    font-size: 12px;
    padding: 5px 12px;
    border-radius: 20px;
    font-weight: 600;
}

.summary-fatigue-badge strong {
    color: #FFFFFF;
}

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

/* Valhalla Map Card */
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
    background: #FFB454;
    color: #17324D;
    border: 1px solid #FFB454;
    font-size: 11px;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 12px;
}

.budget-metric-box {
    margin-bottom: 12px;
}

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

.seg-fill {
    height: 100%;
}

.seg-pink { background: #126782; }
.seg-purple { background: #17324D; }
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
.dot-cyan { background: #17BEBB; }
.dot-gray { background: #FFB454; }

.item-name {
    color: #3C5972;
}

.item-val {
    font-weight: 700;
    color: #17324D;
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

/* SVG Marker animation */
.marker-pulse {
    animation: markerGlow 2s infinite;
}

@keyframes markerGlow {
    0% { r: 11; opacity: 1; }
    50% { r: 16; opacity: 0.3; }
    100% { r: 11; opacity: 1; }
}

/* ==========================================================================
   RESPONSIVE
   ========================================================================== */
@media (max-width: 767.98px) {
    .trip-main-title {
        font-size: 20px;
    }

    .trip-header-top {
        flex-direction: column;
        align-items: flex-start;
    }

    .trip-actions-row {
        width: 100%;
    }

    .btn-trip-primary,
    .btn-trip-outline {
        width: 100%;
        justify-content: center;
    }

    .departure-point-card {
        flex-direction: column;
        align-items: flex-start;
    }

    .poi-card-item {
        flex-direction: column;
    }

    .poi-card-left-number {
        flex-direction: row;
        width: 100%;
        justify-content: space-between;
    }
}

.community-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(16, 37, 58, 0.72);
    backdrop-filter: blur(4px);
    z-index: 1080;
}
</style>
