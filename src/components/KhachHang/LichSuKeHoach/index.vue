<template>
    <div class="lich-su-ke-hoach-page pb-5">
        <!-- 1. Header Section -->
        <div class="page-header-card card border-0 rounded-4 p-4 shadow-sm mb-4 bg-white position-relative overflow-hidden">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                        <span class="badge badge-ai-optimizer rounded-pill px-3 py-1">
                            <i class="bx bx-chip me-1"></i>AI TRIP OPTIMIZER v3.4
                        </span>
                        <span class="badge badge-valhalla-ready rounded-pill px-3 py-1">
                            Database: lich_trinh - Bản đồ OpenFreeMap
                        </span>
                    </div>
                    <h1 class="page-title fw-bold text-dark mb-2">
                        Lịch Sử &amp; Quản Lý Kế Hoạch Lịch Trình Du Lịch Đà Nẵng
                    </h1>
                    <p class="text-secondary small mb-0 line-clamp-2" style="max-width: 820px; font-size: 0.92rem;">
                        Quản lý toàn bộ các phương án lịch trình do thuật toán AI tối ưu hoặc do bạn tự biên tập. Hỗ trợ xem lại, đổi tên, sao chép bản sao, chỉnh sửa và chia sẻ cộng đồng.
                    </p>
                </div>
                <div class="d-flex align-items-center gap-2 flex-wrap">
                    <button type="button" class="btn btn-outline-compare rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2" @click="xuLySoSanhKeHoach">
                        <i class="bx bx-git-compare fs-5 text-purple"></i>
                        <span>So Sánh 2 Phương Án</span>
                    </button>
                    <router-link to="/client/lich-trinh-toi-uu" class="btn btn-create-ai rounded-pill px-3 py-2 fw-bold text-white d-flex align-items-center gap-2 text-decoration-none">
                        <i class="bx bx-plus-circle fs-5"></i>
                        <span>Tạo Lịch Trình Mới Bằng AI</span>
                    </router-link>
                </div>
            </div>
            <!-- Decorative background blob -->
            <div class="header-decor-glow"></div>
        </div>

        <!-- 2. Stat KPI Cards (4 Cards) -->
        <div class="row g-3 g-md-4 mb-4">
            <!-- Stat 1 -->
            <div class="col-xl-3 col-md-6">
                <div class="card stat-kpi-card border rounded-4 p-3 shadow-sm h-100 position-relative overflow-hidden bg-white">
                    <div class="d-flex align-items-center gap-3">
                        <div class="stat-icon-wrap stat-icon-pink rounded-4 d-flex align-items-center justify-content-center">
                            <i class="bx bx-calendar-event fs-3"></i>
                        </div>
                        <div>
                            <div class="stat-caption text-muted text-uppercase fw-semibold">Tổng Kế Hoạch Đã Tạo</div>
                            <div class="stat-val-group d-flex align-items-baseline gap-1">
                                <span class="stat-main-val text-dark fw-bold">{{ String(thongKe.total_mine).padStart(2, '0') }}</span>
                                <span class="stat-unit text-secondary small">lịch trình</span>
                            </div>
                            <div class="stat-sub-note text-pink small fw-medium mt-1">
                                <i class="bx bx-bookmark-heart me-1"></i>{{ thongKe.total_saved }} kế hoạch đã lưu
                            </div>
                        </div>
                    </div>
                    <div class="stat-watermark">{{ String(thongKe.total_mine).padStart(2, '0') }}</div>
                </div>
            </div>

            <!-- Stat 2 -->
            <div class="col-xl-3 col-md-6">
                <div class="card stat-kpi-card border rounded-4 p-3 shadow-sm h-100 position-relative overflow-hidden bg-white">
                    <div class="d-flex align-items-center gap-3">
                        <div class="stat-icon-wrap stat-icon-cyan rounded-4 d-flex align-items-center justify-content-center">
                            <i class="bx bx-trip fs-3"></i>
                        </div>
                        <div>
                            <div class="stat-caption text-muted text-uppercase fw-semibold">Tổng Quãng Đường OpenFreeMap</div>
                            <div class="stat-val-group d-flex align-items-baseline gap-1">
                                <span class="stat-main-val text-teal fw-bold">{{ tongKmCuaToi }}</span>
                                <span class="stat-unit text-secondary small">km</span>
                            </div>
                            <div class="stat-sub-note text-teal small fw-medium mt-1">
                                <i class="bx bx-trending-down me-1"></i>Tối ưu tuyến đường OpenFreeMap
                            </div>
                        </div>
                    </div>
                    <div class="stat-watermark">KM</div>
                </div>
            </div>

            <!-- Stat 3 -->
            <div class="col-xl-3 col-md-6">
                <div class="card stat-kpi-card border rounded-4 p-3 shadow-sm h-100 position-relative overflow-hidden bg-white">
                    <div class="d-flex align-items-center gap-3">
                        <div class="stat-icon-wrap stat-icon-purple rounded-4 d-flex align-items-center justify-content-center">
                            <i class="bx bx-map-pin fs-3"></i>
                        </div>
                        <div>
                            <div class="stat-caption text-muted text-uppercase fw-semibold">Điểm Đến Đã Lên Lịch</div>
                            <div class="stat-val-group d-flex align-items-baseline gap-1">
                                <span class="stat-main-val text-purple fw-bold">{{ thongKe.total_stops }}</span>
                                <span class="stat-unit text-secondary small">địa điểm</span>
                            </div>
                            <div class="stat-sub-note text-purple small fw-medium mt-1">
                                <i class="bx bx-map-alt me-1"></i>Khắp Đà Nẵng &amp; Hội An
                            </div>
                        </div>
                    </div>
                    <div class="stat-watermark">{{ thongKe.total_stops }}</div>
                </div>
            </div>

            <!-- Stat 4 -->
            <div class="col-xl-3 col-md-6">
                <div class="card stat-kpi-card border rounded-4 p-3 shadow-sm h-100 position-relative overflow-hidden bg-white">
                    <div class="d-flex align-items-center gap-3">
                        <div class="stat-icon-wrap stat-icon-rose rounded-4 d-flex align-items-center justify-content-center">
                            <i class="bx bxs-heart fs-3"></i>
                        </div>
                        <div>
                            <div class="stat-caption text-muted text-uppercase fw-semibold">Tỷ Lệ Phù Hợp Sở Thích</div>
                            <div class="stat-val-group d-flex align-items-baseline gap-1">
                                <span class="stat-main-val text-pink fw-bold">{{ thongKe.avg_match }}%</span>
                            </div>
                            <div class="stat-sub-note text-pink small fw-medium mt-1 font-monospace">
                                so_thich_du_khach
                            </div>
                        </div>
                    </div>
                    <div class="stat-watermark">{{ Math.round(thongKe.avg_match) }}%</div>
                </div>
            </div>
        </div>

        <!-- 3. Tabs & Filter Bar -->
        <div class="filter-controls-card card border rounded-4 shadow-sm p-3 mb-4 bg-white">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <!-- Segmented Tabs -->
                <div class="d-flex align-items-center gap-2">
                    <div class="segmented-control p-1 rounded-pill bg-light border d-inline-flex">
                        <button 
                            type="button" 
                            class="btn btn-segmented rounded-pill px-3 py-1 small fw-bold"
                            :class="{ active: tabHienTai === 'mine' }"
                            @click="tabHienTai = 'mine'"
                        >
                            Lịch trình của tôi ({{ keHoachCuaToi.length }})
                        </button>
                        <button 
                            type="button" 
                            class="btn btn-segmented rounded-pill px-3 py-1 small fw-bold"
                            :class="{ active: tabHienTai === 'community' }"
                            @click="tabHienTai = 'community'"
                        >
                            Cộng đồng chia sẻ ({{ keHoachCongDong.length }})
                        </button>
                    </div>
                </div>

                <!-- Right filter inputs -->
                <div class="d-flex align-items-center gap-2 flex-wrap">
                    <div class="search-box position-relative">
                        <i class="bx bx-search search-icon position-absolute"></i>
                        <input 
                            type="text" 
                            class="form-control form-control-sm search-input rounded-pill ps-4 pe-3 py-1"
                            placeholder="Tìm kiếm kế hoạch..."
                            v-model="tuKhoaTimKiem"
                        >
                    </div>

                    <select class="form-select form-select-sm filter-select rounded-pill" v-model="locThoiLuong">
                        <option value="all">Thời lượng: Tất cả</option>
                        <option value="1">1 Ngày</option>
                        <option value="2">2 Ngày 1 Đêm</option>
                        <option value="3">3 Ngày 2 Đêm</option>
                        <option value="4">Từ 4 Ngày trở lên</option>
                    </select>

                    <select class="form-select form-select-sm filter-select rounded-pill" v-model="locNganSach">
                        <option value="all">Ngân sách: Tất cả</option>
                        <option value="under_3">Dưới 3 triệu</option>
                        <option value="3_6">3 – 6 triệu</option>
                        <option value="over_6">Trên 6 triệu</option>
                    </select>

                    <button type="button" class="btn btn-outline-secondary btn-icon-square rounded-3" title="In / Xuất PDF" @click="xuLyInKeHoach">
                        <i class="bx bx-printer"></i>
                    </button>
                </div>
            </div>

            <!-- Sub status pills -->
            <div class="sub-status-pills d-flex align-items-center gap-2 pt-3 border-top mt-3 flex-wrap">
                <button 
                    v-for="mucTrangThai in boLocTrangThai" 
                    :key="mucTrangThai.ma"
                    type="button"
                    class="btn btn-status-pill rounded-pill px-3 py-1 small fw-semibold"
                    :class="{ active: trangThaiHienTai === mucTrangThai.ma }"
                    @click="trangThaiHienTai = mucTrangThai.ma"
                >
                    {{ mucTrangThai.nhan }} ({{ demTheoTrangThai(mucTrangThai.ma) }})
                </button>
            </div>
        </div>

        <!-- 4. Plans Grid -->
        <div v-if="dangTai" class="card border rounded-4 p-5 text-center shadow-sm bg-white mb-5">
            <div class="spinner-border text-primary mx-auto mb-2" role="status"></div>
            <div class="text-secondary small">Đang tải danh sách lịch trình...</div>
        </div>

        <div v-else-if="keHoachDaLoc.length === 0" class="card border rounded-4 p-5 text-center shadow-sm bg-white mb-5">
            <i class="bx bx-map-alt fs-1 text-muted mb-2"></i>
            <h2 class="h6 fw-bold text-dark mb-1">Chưa có kế hoạch nào phù hợp</h2>
            <p class="text-secondary small mb-3">Hãy sử dụng Trợ lý AI SmartTrip để tự động khởi tạo lịch trình tối ưu hoặc điều chỉnh bộ lọc tìm kiếm.</p>
            <div>
                <router-link to="/client/ai-travel-planner" class="btn btn-create-ai rounded-pill px-4 py-2 fw-bold text-white text-decoration-none">
                    <i class="bx bx-plus-circle me-1"></i>Tạo Lịch Trình Mới Bằng AI
                </router-link>
            </div>
        </div>

        <div v-else class="row g-4 mb-5">
            <div 
                v-for="keHoach in keHoachDaLoc" 
                :key="keHoach.id"
                class="col-lg-6"
            >
                <div class="card plan-card border rounded-4 shadow-sm h-100 p-3 p-md-4 bg-white d-flex flex-column">
                    <!-- Card Top Header -->
                    <div class="d-flex justify-content-between align-items-start mb-2 gap-2">
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <span class="badge rounded-pill px-3 py-1 small fw-bold" :class="keHoach.lopNhanTrangThai">
                                {{ keHoach.nhanTrangThai }}
                            </span>
                        </div>
                        <div class="dropdown">
                            <button type="button" class="btn btn-dot-menu rounded-circle" data-bs-toggle="dropdown">
                                <i class="bx bx-dots-vertical-rounded"></i>
                            </button>
                            <ul class="dropdown-menu dropdown-menu-end shadow border-0 rounded-3">
                                <li>
                                    <router-link :to="'/client/lich-trinh-toi-uu?id=' + keHoach.id" class="dropdown-item small d-flex align-items-center gap-2">
                                        <i class="bx bx-edit text-primary"></i>Xem &amp; Chỉnh sửa lịch trình
                                    </router-link>
                                </li>
                                <li v-if="keHoach.laCuaToi && keHoach.id">
                                    <a class="dropdown-item small d-flex align-items-center gap-2" href="javascript:void(0)" @click="xuLyChiaSeKeHoach(keHoach)">
                                        <i class="bx bx-share-alt text-teal"></i>{{ keHoach.daChiaSe ? 'Ẩn khỏi cộng đồng' : 'Chia sẻ lên cộng đồng' }}
                                    </a>
                                </li>
                                <li v-if="keHoach.laCuaToi"><hr class="dropdown-divider"></li>
                                <li v-if="keHoach.laCuaToi">
                                    <a class="dropdown-item small text-danger d-flex align-items-center gap-2" href="javascript:void(0)" @click="xuLyXoaKeHoach(keHoach.id)">
                                        <i class="bx bx-trash"></i>Xóa kế hoạch
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <!-- Date range -->
                    <div class="text-primary small fw-semibold d-flex align-items-center gap-1 mb-2">
                        <i class="bx bx-calendar"></i>
                        <span>{{ keHoach.thoiGianChuoi }}</span>
                        <span v-if="!keHoach.laCuaToi" class="ms-2 text-muted">• Tác giả: {{ keHoach.tacGia }}</span>
                    </div>

                    <!-- Title -->
                    <h2 class="h5 fw-bold text-dark plan-title mb-3">
                        {{ keHoach.tenKeHoach }}
                    </h2>

                    <!-- Split Media / Route preview: Ảnh nhỏ hơn (5 cột) - Bản đồ OpenFreeMap lớn hơn (7 cột) -->
                    <div class="row g-2 mb-3">
                        <!-- Left Image Gallery -->
                        <div class="col-5">
                            <div class="plan-img-wrap rounded-4 overflow-hidden position-relative h-100 cursor-pointer" @click="moThuVienAnhKeHoach(keHoach, keHoach.chiSoAnhHienTai || 0)" title="Bấm để xem toàn bộ hình ảnh địa điểm">
                                <img
                                    :src="layAnhKeHoachHienTai(keHoach)"
                                    class="w-100 h-100 object-fit-cover"
                                    :alt="keHoach.tenKeHoach"
                                >
                                <div class="img-badge-overlay position-absolute top-0 start-0 p-2 d-flex flex-column gap-1">
                                    <span class="badge badge-match-pill rounded-pill px-2 py-1 small">
                                        {{ keHoach.tyLeKhop }} Khớp sở thích
                                    </span>
                                </div>

                                <!-- Nút chuyển ảnh trực tiếp nếu có nhiều địa điểm -->
                                <button
                                    v-if="keHoach.anhThuVien && keHoach.anhThuVien.length > 1"
                                    type="button"
                                    class="btn-img-nav prev"
                                    @click.stop="anhTruocKeHoach(keHoach)"
                                    title="Ảnh trước"
                                >
                                    <i class="bx bx-chevron-left"></i>
                                </button>
                                <button
                                    v-if="keHoach.anhThuVien && keHoach.anhThuVien.length > 1"
                                    type="button"
                                    class="btn-img-nav next"
                                    @click.stop="anhTiepKeHoach(keHoach)"
                                    title="Ảnh tiếp theo"
                                >
                                    <i class="bx bx-chevron-right"></i>
                                </button>

                                <div class="img-sub-overlay position-absolute bottom-0 start-0 w-100 p-2 d-flex align-items-center justify-content-between gap-1 text-white">
                                    <span class="tag-blur-pill px-2 py-1 rounded-pill text-truncate" style="max-width: 115px;">
                                        {{ layTieuDeAnhHienTai(keHoach) }}
                                    </span>
                                    <span class="tag-blur-pill px-2 py-1 rounded-pill flex-shrink-0">
                                        <i class="bx bx-images me-1"></i>{{ (keHoach.chiSoAnhHienTai || 0) + 1 }}/{{ (keHoach.anhThuVien || []).length }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Right OpenFreeMap Live -->
                        <div class="col-7">
                            <div class="plan-route-box rounded-4 overflow-hidden h-100 d-flex flex-column position-relative border" :class="keHoach.lopKhungTuyen">
                                <div class="plan-map-header d-flex align-items-center justify-content-between px-2 py-1 bg-white border-bottom">
                                    <span class="badge rounded-pill px-2 py-1" style="font-size: 0.68rem;" :class="keHoach.lopNhanTuyen">
                                        <i class="bx bx-map me-1"></i>OpenFreeMap
                                    </span>
                                    <span class="small fw-bold" :class="keHoach.lopChuKm" style="font-size: 0.72rem;">
                                        {{ keHoach.tongQuangDuong }}
                                    </span>
                                </div>
                                <div class="plan-leaflet-container flex-grow-1 position-relative">
                                    <div :id="'planMap-' + keHoach.id" class="plan-leaflet-map"></div>
                                </div>
                                <div class="px-2 py-1 bg-white border-top d-flex align-items-center justify-content-between" style="font-size: 0.68rem;">
                                    <span class="text-muted"><i class="bx bx-lock-alt me-1"></i>{{ keHoach.ghiChuTuyen }}</span>
                                    <span class="text-teal fw-semibold">{{ (keHoach.toaDoDiemDung || []).length }} điểm trên bản đồ</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 4 Specifications boxes -->
                    <div class="row g-2 mb-3 text-center">
                        <div class="col-3" v-for="(thongSo, chiSoThongSo) in keHoach.thongSo" :key="chiSoThongSo">
                            <div class="spec-cell rounded-3 p-2 bg-light border">
                                <div class="spec-label text-muted text-uppercase" style="font-size: 0.65rem;">{{ thongSo.nhan }}</div>
                                <div class="spec-val fw-bold text-dark small text-truncate mt-1" :title="thongSo.giaTri">{{ thongSo.giaTri }}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Timeline stops snippet -->
                    <div class="plan-timeline-box rounded-3 p-2 p-md-3 bg-light border mb-3 flex-grow-1">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="text-muted fw-bold text-uppercase" style="font-size: 0.7rem; letter-spacing: 0.3px;">
                                {{ keHoach.tieuDeHanhTrinh }}
                            </span>
                            <span class="badge bg-secondary-subtle text-secondary rounded-pill" style="font-size: 0.68rem;">
                                {{ keHoach.theHanhTrinh }}
                            </span>
                        </div>
                        <div class="d-flex align-items-center gap-1 flex-wrap timeline-chips">
                            <template v-for="(diemDung, chiSoDiem) in keHoach.danhSachDiemDung" :key="chiSoDiem">
                                <span class="badge bg-white text-dark border rounded-pill px-2 py-1 small fw-medium">
                                    {{ diemDung }}
                                </span>
                                <i v-if="chiSoDiem < keHoach.danhSachDiemDung.length - 1" class="bx bx-chevron-right text-muted"></i>
                            </template>
                        </div>
                    </div>

                    <!-- Card Footer Actions -->
                    <div class="card-footer-actions pt-2 border-top d-flex align-items-center justify-content-between gap-2 flex-wrap">
                        <div>
                            <button 
                                v-if="keHoach.laCuaToi && keHoach.id"
                                type="button" 
                                class="btn btn-sm rounded-pill px-3 py-1 small fw-semibold"
                                :class="keHoach.daChiaSe ? 'btn-outline-success' : 'btn-outline-secondary'"
                                @click="xuLyChiaSeKeHoach(keHoach)"
                            >
                                <i class="bx bx-share-alt me-1"></i>{{ keHoach.daChiaSe ? 'Đang chia sẻ cộng đồng' : 'Chia sẻ cộng đồng' }}
                            </button>
                            <span v-else-if="!keHoach.laCuaToi" class="badge bg-light text-secondary border rounded-pill px-3 py-1 small">
                                <i class="bx bx-user me-1"></i>Chia sẻ bởi {{ keHoach.tacGia }}
                            </span>
                        </div>

                        <div>
                            <router-link 
                                :to="'/client/lich-trinh-toi-uu?id=' + keHoach.id" 
                                class="btn btn-sm btn-action-pink rounded-pill px-3 py-1 fw-bold text-white text-decoration-none d-flex align-items-center gap-1"
                            >
                                <span>{{ keHoach.laCuaToi ? 'Xem & Tinh Chỉnh' : 'Xem Chi Tiết' }}</span>
                                <i class="bx bx-right-arrow-alt fs-6"></i>
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 5. Bottom Analysis & Personal Preferences Section (2 Columns) -->
        <div class="row g-4">
            <!-- Left Card: Valhalla Algorithm Efficiency (8 Cols) -->
            <div class="col-lg-8">
                <div class="card border rounded-4 p-4 shadow-sm bg-white h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2 gap-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="valhalla-icon-circle rounded-3 d-flex align-items-center justify-content-center text-teal">
                                <i class="bx bx-chip fs-4"></i>
                            </div>
                            <div>
                                <h3 class="h6 fw-bold text-dark mb-0">Bản Đồ OpenFreeMap &amp; Ma Trận Khoảng Cách</h3>
                                <p class="text-secondary small mb-0">Tối ưu lộ trình dựa trên khoảng cách thực tế các điểm đến tại Đà Nẵng</p>
                            </div>
                        </div>
                        <span class="badge bg-info-subtle text-teal border border-info-subtle rounded-pill px-3 py-1 small fw-semibold">
                            Bản đồ OpenFreeMap
                        </span>
                    </div>

                    <!-- Dynamic Summary of Latest Plan -->
                    <div class="route-efficiency-item p-3 rounded-4 border bg-light my-3">
                        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                            <strong class="text-dark small">
                                {{ keHoachCuaToi[0] ? keHoachCuaToi[0].tenKeHoach : 'Tuyến Sơn Trà – Ngũ Hành Sơn – Phố Cổ Hội An' }}
                            </strong>
                            <span class="badge bg-teal-subtle text-teal rounded-pill px-2 py-1 small fw-semibold">
                                <i class="bx bx-check-circle me-1"></i>{{ keHoachCuaToi[0] ? keHoachCuaToi[0].tongQuangDuong : 'Tối ưu tuyến OpenFreeMap' }}
                            </span>
                        </div>
                        <div class="progress-double d-flex flex-column gap-1">
                            <div class="d-flex align-items-center justify-content-between text-muted" style="font-size: 0.75rem;">
                                <span>Điểm đến đã chọn: {{ thongKe.total_stops }} điểm</span>
                                <span class="fw-bold text-teal">Độ khớp sở thích trung bình: {{ thongKe.avg_match }}%</span>
                            </div>
                            <div class="progress" style="height: 10px;">
                                <div class="progress-bar bg-teal-gradient" role="progressbar" :style="{ width: Math.min(100, Math.round(thongKe.avg_match)) + '%' }"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Footer TSP note -->
                    <div class="d-flex justify-content-between align-items-center pt-2 border-top flex-wrap gap-2 text-muted small">
                        <div class="d-flex align-items-center gap-1">
                            <i class="bx bx-network-chart text-secondary"></i>
                            <span>Tối ưu hóa đa điểm TSP kết hợp khung giờ mở cửa thực tế của từng địa điểm</span>
                        </div>
                        <router-link to="/client/kham-pha-dia-diem" class="text-teal fw-bold text-decoration-none">
                            Mở Bản đồ OpenFreeMap &gt;
                        </router-link>
                    </div>
                </div>
            </div>

            <!-- Right Card: Personal Preferences Profile (4 Cols) -->
            <div class="col-lg-4">
                <div class="card border rounded-4 p-4 shadow-sm bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex align-items-center gap-2 mb-1">
                            <div class="pref-icon-circle rounded-3 d-flex align-items-center justify-content-center text-pink">
                                <i class="bx bx-slider-alt fs-4"></i>
                            </div>
                            <div>
                                <h3 class="h6 fw-bold text-dark mb-0">Hồ Sơ Sở Thích Cá Nhân</h3>
                                <p class="text-secondary small mb-0">Ảnh hưởng trực tiếp đến kết quả xếp lịch</p>
                            </div>
                        </div>

                        <!-- Preferences Items from DB -->
                        <div v-if="soThichNguoiDung.length === 0" class="p-3 my-3 rounded-3 border bg-light text-center small text-muted">
                            Bạn chưa lưu trọng số sở thích cá nhân. Hãy thiết lập để AI gợi ý chính xác hơn!
                        </div>
                        <div v-else class="preferences-list d-flex flex-column gap-2 my-3">
                            <div v-for="(soThich, chiSoSoThich) in soThichNguoiDung" :key="chiSoSoThich" class="pref-item p-2 rounded-3 border d-flex align-items-center justify-content-between">
                                <div class="d-flex align-items-center gap-2 small fw-semibold text-dark">
                                    <i class="bx bx-purchase-tag-alt text-pink"></i>
                                    <span>{{ soThich.ten_the }}</span>
                                </div>
                                <span class="badge bg-pink text-white rounded-pill px-2 py-1 small">
                                    {{ soThich.percent }}% Ưu tiên
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Button -->
                    <button type="button" class="btn btn-update-pref rounded-pill w-100 py-2 small fw-bold text-dark border d-flex align-items-center justify-content-center gap-2" @click="xuLyCapNhatSoThich">
                        <i class="bx bx-user-check"></i>
                        <span>Cập nhật trọng số sở thích</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- 6. Compare Modal -->
        <div class="modal fade" :class="{ show: hienModalSoSanh }" :style="{ display: hienModalSoSanh ? 'block' : 'none' }" tabindex="-1" v-if="hienModalSoSanh">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bx bx-git-compare fs-4 text-purple"></i>
                            <h5 class="modal-title fw-bold text-dark mb-0">So Sánh 2 Phương Án Lịch Trình</h5>
                        </div>
                        <button type="button" class="btn-close" @click="hienModalSoSanh = false"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div v-if="keHoachDaLoc.length < 2" class="text-center py-4 text-muted small">
                            Cần ít nhất 2 phương án lịch trình trong danh sách hiện tại để so sánh.
                        </div>
                        <div v-else class="row g-3">
                            <div class="col-md-6" v-for="keHoach in keHoachDaLoc.slice(0, 2)" :key="keHoach.id">
                                <div class="p-3 border rounded-4 h-100 bg-light">
                                    <span class="badge rounded-pill mb-2 px-2 py-1" :class="keHoach.lopNhanTrangThai">{{ keHoach.nhanTrangThai }}</span>
                                    <h6 class="fw-bold text-dark">{{ keHoach.tenKeHoach }}</h6>
                                    <div class="small text-muted mb-2">{{ keHoach.thoiGianChuoi }}</div>
                                    <ul class="list-unstyled small mb-0 d-flex flex-column gap-1">
                                        <li><strong>Tổng km:</strong> {{ keHoach.tongQuangDuong }}</li>
                                        <li><strong>Ngân sách:</strong> {{ keHoach.thongSo[2] ? keHoach.thongSo[2].giaTri : '' }}</li>
                                        <li><strong>Khớp sở thích:</strong> {{ keHoach.tyLeKhop }}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-secondary rounded-pill px-4" @click="hienModalSoSanh = false">Đóng</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-backdrop fade show" v-if="hienModalSoSanh" @click="hienModalSoSanh = false"></div>

        <!-- 7. Lightbox Modal Xem Toàn Bộ Hình Ảnh Địa Điểm Trong Lịch Trình -->
        <div v-if="modalBoSuuTap.hien" class="gallery-lightbox-backdrop d-flex align-items-center justify-content-center p-3" @click.self="modalBoSuuTap.hien = false">
            <div class="gallery-lightbox-box bg-white rounded-4 shadow-lg overflow-hidden" style="max-width: 780px; width: 100%;">
                <div class="d-flex justify-content-between align-items-center px-4 py-3 border-bottom">
                    <div>
                        <h6 class="fw-bold text-dark mb-0">{{ modalBoSuuTap.tieuDe }}</h6>
                        <small class="text-muted">Hình ảnh {{ modalBoSuuTap.chiSo + 1 }} / {{ modalBoSuuTap.danhSachAnh.length }} địa điểm trong lịch trình</small>
                    </div>
                    <button type="button" class="btn-close" @click="modalBoSuuTap.hien = false"></button>
                </div>
                <div class="position-relative bg-dark" style="height: 390px;">
                    <img
                        v-if="modalBoSuuTap.danhSachAnh[modalBoSuuTap.chiSo]"
                        :src="modalBoSuuTap.danhSachAnh[modalBoSuuTap.chiSo].url"
                        class="w-100 h-100 object-fit-cover"
                        :alt="modalBoSuuTap.danhSachAnh[modalBoSuuTap.chiSo].ten_dia_diem"
                    >
                    <button
                        v-if="modalBoSuuTap.danhSachAnh.length > 1"
                        type="button"
                        class="btn-lightbox-nav prev"
                        @click="modalBoSuuTap.chiSo = (modalBoSuuTap.chiSo - 1 + modalBoSuuTap.danhSachAnh.length) % modalBoSuuTap.danhSachAnh.length"
                    >
                        <i class="bx bx-chevron-left"></i>
                    </button>
                    <button
                        v-if="modalBoSuuTap.danhSachAnh.length > 1"
                        type="button"
                        class="btn-lightbox-nav next"
                        @click="modalBoSuuTap.chiSo = (modalBoSuuTap.chiSo + 1) % modalBoSuuTap.danhSachAnh.length"
                    >
                        <i class="bx bx-chevron-right"></i>
                    </button>
                    <div v-if="modalBoSuuTap.danhSachAnh[modalBoSuuTap.chiSo]" class="position-absolute bottom-0 start-0 w-100 p-3 text-white" style="background: linear-gradient(transparent, rgba(16, 37, 58, 0.88));">
                        <span class="badge bg-info text-dark rounded-pill me-2">Ngày {{ modalBoSuuTap.danhSachAnh[modalBoSuuTap.chiSo].ngay_thu_may || 1 }}</span>
                        <strong>{{ modalBoSuuTap.danhSachAnh[modalBoSuuTap.chiSo].ten_dia_diem }}</strong>
                    </div>
                </div>
                <div class="p-3 bg-light d-flex gap-2 overflow-auto">
                    <div
                        v-for="(anh, i) in modalBoSuuTap.danhSachAnh"
                        :key="i"
                        class="rounded-3 overflow-hidden border cursor-pointer flex-shrink-0"
                        :class="i === modalBoSuuTap.chiSo ? 'border-primary border-2' : 'opacity-75'"
                        style="width: 78px; height: 56px;"
                        @click="modalBoSuuTap.chiSo = i"
                    >
                        <img :src="anh.url" class="w-100 h-100 object-fit-cover" :alt="anh.ten_dia_diem">
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer, fetchValhallaDirectRoute } from '@/utils/openfreemap';

export default {
    name: 'LichSuKeHoachComponent',
    data() {
        return {
            tuKhoaTimKiem: '',
            tabHienTai: 'mine',
            trangThaiHienTai: 'all',
            locThoiLuong: 'all',
            locNganSach: 'all',
            dangTai: false,
            hienModalSoSanh: false,
            modalBoSuuTap: {
                hien: false,
                tieuDe: '',
                danhSachAnh: [],
                chiSo: 0
            },
            banDoKeHoach: {},
            boLocTrangThai: [
                { ma: 'all', nhan: 'Tất cả' },
                { ma: 'saved', nhan: 'Đã lưu' },
                { ma: 'shared', nhan: 'Đang chia sẻ cộng đồng' }
            ],
            keHoachCuaToi: [],
            keHoachCongDong: [],
            soThichNguoiDung: [],
            thongKe: {
                total_mine: 0,
                total_saved: 0,
                total_stops: 0,
                avg_match: 95.0,
                total_community: 0
            }
        };
    },
    computed: {
        nguonKeHoachHienTai() {
            return this.tabHienTai === 'mine' ? this.keHoachCuaToi : this.keHoachCongDong;
        },
        tongKmCuaToi() {
            const tong = this.keHoachCuaToi.reduce((congDon, keHoach) => congDon + Number(keHoach.tongKm || 0), 0);
            return tong.toFixed(1);
        },
        keHoachDaLoc() {
            let danhSach = [...this.nguonKeHoachHienTai];

            if (this.tuKhoaTimKiem.trim()) {
                const tuKhoa = this.tuKhoaTimKiem.toLowerCase().trim();
                danhSach = danhSach.filter(keHoach =>
                    (keHoach.tenKeHoach || '').toLowerCase().includes(tuKhoa) ||
                    (keHoach.maKeHoach || '').toLowerCase().includes(tuKhoa) ||
                    (keHoach.danhSachDiemDung || []).some(diem => diem.toLowerCase().includes(tuKhoa))
                );
            }

            if (this.trangThaiHienTai === 'saved') {
                danhSach = danhSach.filter(keHoach => keHoach.trangThai === 'da_luu');
            } else if (this.trangThaiHienTai === 'shared') {
                danhSach = danhSach.filter(keHoach => keHoach.daChiaSe);
            }

            if (this.locThoiLuong !== 'all') {
                const soNgayLoc = Number(this.locThoiLuong);
                if (soNgayLoc >= 4) {
                    danhSach = danhSach.filter(keHoach => keHoach.soNgay >= 4);
                } else {
                    danhSach = danhSach.filter(keHoach => keHoach.soNgay === soNgayLoc);
                }
            }

            if (this.locNganSach === 'under_3') {
                danhSach = danhSach.filter(keHoach => keHoach.nganSach < 3000000);
            } else if (this.locNganSach === '3_6') {
                danhSach = danhSach.filter(keHoach => keHoach.nganSach >= 3000000 && keHoach.nganSach <= 6000000);
            } else if (this.locNganSach === 'over_6') {
                danhSach = danhSach.filter(keHoach => keHoach.nganSach > 6000000);
            }

            return danhSach;
        }
    },
    watch: {
        keHoachDaLoc() {
            if (!this.dangTai) {
                this.$nextTick(() => {
                    setTimeout(() => this.veTatCaBanDoKeHoach(), 60);
                });
            }
        },
        dangTai(giaTri) {
            if (!giaTri) {
                this.$nextTick(() => {
                    setTimeout(() => this.veTatCaBanDoKeHoach(), 60);
                });
            }
        }
    },
    mounted() {
        this.taiDanhSachKeHoach();
    },
    beforeUnmount() {
        this.xoaBanDoKeHoach();
    },
    methods: {
        anhXaKeHoach(muc) {
            const bangPhuongTien = { xe_may: 'Xe máy', o_to: 'Ô tô', di_bo: 'Đi bộ' };
            const anhMacDinh = 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&auto=format&fit=crop&q=80';
            const anhThuVien = (muc.gallery_images && muc.gallery_images.length > 0)
                ? muc.gallery_images
                : [{ url: muc.image || anhMacDinh, ten_dia_diem: muc.name, ngay_thu_may: 1 }];
            return {
                id: muc.id,
                maKeHoach: `Mã: LT-${muc.id}`,
                tenKeHoach: muc.name,
                tacGia: muc.author || 'Khách du lịch SmartTrip',
                thoiGianChuoi: muc.ngay_bat_dau ? `${muc.ngay_bat_dau} – ${muc.ngay_ket_thuc} (${muc.days} Ngày)` : `${muc.date} (${muc.days} Ngày)`,
                soNgay: Number(muc.days || 1),
                trangThai: muc.trang_thai,
                daChiaSe: !!muc.shared,
                laCuaToi: !!muc.is_mine,
                nhanTrangThai: muc.shared ? '● ĐANG CHIA SẺ CỘNG ĐỒNG' : '● ĐÃ LƯU LỊCH TRÌNH',
                lopNhanTrangThai: muc.shared ? 'badge-family-plan' : 'badge-active-plan',
                hinhAnh: muc.image || anhMacDinh,
                anhThuVien,
                chiSoAnhHienTai: 0,
                toaDoDiemDung: muc.stops_coords || [],
                tyLeKhop: `${muc.match || 95}%`,
                thePhuHop: `${muc.so_nguoi || 2} khách • ${bangPhuongTien[muc.phuong_tien] || 'Xe máy'}`,
                lopNhanTuyen: muc.shared ? 'badge-route-purple' : 'badge-route-cyan',
                lopKhungTuyen: muc.shared ? 'route-box-purple' : 'route-box-cyan',
                tongKm: Number(muc.total_km || 0),
                tongQuangDuong: `${muc.total_km || 0} km tổng`,
                lopChuKm: muc.shared ? 'text-purple' : 'text-teal',
                ghiChuTuyen: `${muc.locked_count || 0} điểm đã khóa`,
                thongSo: [
                    { nhan: 'Thời lượng', giaTri: `${muc.days} Ngày` },
                    { nhan: 'Điểm dừng', giaTri: `${muc.stops_count || 0} địa điểm` },
                    { nhan: 'Ngân sách', giaTri: new Intl.NumberFormat('vi-VN').format(muc.budget || 0) + ' đ' },
                    { nhan: 'Dự kiến chi', giaTri: new Intl.NumberFormat('vi-VN').format(muc.estimated_cost || 0) + ' đ' }
                ],
                tieuDeHanhTrinh: `HÀNH TRÌNH (${muc.stops_count || 0} ĐIỂM DỪNG)`,
                theHanhTrinh: `NGÀY 1 – ${muc.days}`,
                danhSachDiemDung: (muc.stops_names && muc.stops_names.length > 0) ? muc.stops_names : ['Đà Nẵng'],
                nganSach: Number(muc.budget || 0)
            };
        },
        layAnhKeHoachHienTai(keHoach) {
            if (keHoach.anhThuVien && keHoach.anhThuVien.length > 0) {
                const chiSo = keHoach.chiSoAnhHienTai || 0;
                return (keHoach.anhThuVien[chiSo] && keHoach.anhThuVien[chiSo].url) || keHoach.hinhAnh;
            }
            return keHoach.hinhAnh;
        },
        layTieuDeAnhHienTai(keHoach) {
            if (keHoach.anhThuVien && keHoach.anhThuVien.length > 0) {
                const chiSo = keHoach.chiSoAnhHienTai || 0;
                return (keHoach.anhThuVien[chiSo] && keHoach.anhThuVien[chiSo].ten_dia_diem) || keHoach.tenKeHoach;
            }
            return keHoach.tenKeHoach;
        },
        anhTruocKeHoach(keHoach) {
            if (!keHoach.anhThuVien || keHoach.anhThuVien.length <= 1) return;
            const doDai = keHoach.anhThuVien.length;
            keHoach.chiSoAnhHienTai = ((keHoach.chiSoAnhHienTai || 0) - 1 + doDai) % doDai;
        },
        anhTiepKeHoach(keHoach) {
            if (!keHoach.anhThuVien || keHoach.anhThuVien.length <= 1) return;
            const doDai = keHoach.anhThuVien.length;
            keHoach.chiSoAnhHienTai = ((keHoach.chiSoAnhHienTai || 0) + 1) % doDai;
        },
        moThuVienAnhKeHoach(keHoach, chiSo = 0) {
            this.modalBoSuuTap = {
                hien: true,
                tieuDe: keHoach.tenKeHoach,
                danhSachAnh: (keHoach.anhThuVien && keHoach.anhThuVien.length > 0)
                    ? keHoach.anhThuVien
                    : [{ url: keHoach.hinhAnh, ten_dia_diem: keHoach.tenKeHoach, ngay_thu_may: 1 }],
                chiSo
            };
        },
        xoaBanDoKeHoach() {
            Object.values(this.banDoKeHoach).forEach(banDo => {
                try { if (banDo) banDo.remove(); } catch (e) {}
            });
            this.banDoKeHoach = {};
        },
        veTatCaBanDoKeHoach() {
            this.xoaBanDoKeHoach();
            (this.keHoachDaLoc || []).forEach(keHoach => {
                const phanTu = document.getElementById('planMap-' + keHoach.id);
                if (!phanTu) return;

                const danhSachToaDo = (keHoach.toaDoDiemDung || []).filter(c => c.vi_do && c.kinh_do);
                const tam = danhSachToaDo.length > 0 ? [danhSachToaDo[0].vi_do, danhSachToaDo[0].kinh_do] : [16.0612, 108.2278];

                const banDo = banDoLib.map(phanTu, {
                    center: tam,
                    zoom: 12,
                    zoomControl: false,
                    attributionControl: false
                });

                try {
                    const lopOfm = createOpenFreeMapLayer('https://tiles.openfreemap.org/styles/bright');
                    lopOfm.addTo(banDo);
                } catch (e) {}

                if (danhSachToaDo.length > 0) {
                    const danhSachLatLng = [];
                    danhSachToaDo.forEach((diem, chiSo) => {
                        danhSachLatLng.push([diem.vi_do, diem.kinh_do]);
                        const bieuTuong = banDoLib.divIcon({
                            className: 'custom-plan-pin-wrap',
                            html: `<div class="plan-marker-pin">${chiSo + 1}</div>`,
                            iconSize: [22, 22],
                            iconAnchor: [11, 11]
                        });
                        banDoLib.marker([diem.vi_do, diem.kinh_do], { icon: bieuTuong })
                            .bindPopup(`<strong style="font-size:12px;">#${chiSo + 1}. ${diem.ten_dia_diem}</strong>`)
                            .addTo(banDo);
                    });

                    if (danhSachLatLng.length >= 2) {
                        const duongNoiDuPhong = banDoLib.polyline(danhSachLatLng, {
                            color: '#126782',
                            weight: 3,
                            dashArray: '5, 5',
                            opacity: 0.85
                        }).addTo(banDo);

                        const chuoiToaDo = danhSachToaDo.map(c => `${c.kinh_do},${c.vi_do}`).join(';');
                        const veTuyenKeHoach = (coords) => {
                            if (!coords || coords.length < 2 || !this.banDoKeHoach[keHoach.id]) return;
                            banDo.removeLayer(duongNoiDuPhong);
                            const toaDoDuong = coords.map(c => [c[1], c[0]]);
                            banDoLib.polyline(toaDoDuong, { color: '#126782', weight: 3.5, opacity: 0.95 }).addTo(banDo);
                        };
                        api.get('/api/thoi-tiet/valhalla-route', { params: { coords: chuoiToaDo }, timeout: 6000 })
                            .then(res => {
                                if (res.data?.success && !res.data?.is_fallback && res.data.data?.coordinates?.length > 0) {
                                    veTuyenKeHoach(res.data.data.coordinates);
                                    return;
                                }
                                return fetchValhallaDirectRoute(chuoiToaDo).then(d => {
                                    if (d?.coordinates?.length > 0) veTuyenKeHoach(d.coordinates);
                                });
                            })
                            .catch(() => {
                                fetchValhallaDirectRoute(chuoiToaDo).then(d => {
                                    if (d?.coordinates?.length > 0) veTuyenKeHoach(d.coordinates);
                                }).catch(() => {});
                            });
                    }

                    try {
                        banDo.fitBounds(banDoLib.latLngBounds(danhSachLatLng), { padding: [22, 22], maxZoom: 14 });
                    } catch (e) {}
                }

                this.banDoKeHoach[keHoach.id] = banDo;
                setTimeout(() => {
                    try { banDo.invalidateSize(); } catch (e) {}
                }, 150);
            });
        },
        taiDanhSachKeHoach() {
            this.dangTai = true;
            api.get('/api/khach-hang/lich-trinh/danh-sach')
                .then(res => {
                    if (res.data && res.data.status && res.data.data) {
                        const duLieu = res.data.data;
                        this.keHoachCuaToi = (duLieu.mine || []).map(muc => this.anhXaKeHoach(muc));
                        this.keHoachCongDong = (duLieu.community || []).map(muc => this.anhXaKeHoach(muc));
                        this.soThichNguoiDung = duLieu.preferences || [];
                        if (duLieu.stats) {
                            this.thongKe = duLieu.stats;
                        }
                    }
                })
                .catch(err => {
                    console.error('Lỗi tải danh sách lịch trình:', err);
                })
                .finally(() => {
                    this.dangTai = false;
                    this.$nextTick(() => {
                        setTimeout(() => this.veTatCaBanDoKeHoach(), 80);
                    });
                });
        },
        demTheoTrangThai(ma) {
            if (ma === 'all') return this.nguonKeHoachHienTai.length;
            if (ma === 'saved') return this.nguonKeHoachHienTai.filter(keHoach => keHoach.trangThai === 'da_luu').length;
            if (ma === 'shared') return this.nguonKeHoachHienTai.filter(keHoach => keHoach.daChiaSe).length;
            return 0;
        },
        xuLySoSanhKeHoach() {
            this.hienModalSoSanh = true;
        },
        xuLyInKeHoach() {
            window.print();
        },
        xuLyNhanBanKeHoach(keHoach) {
            api.post('/api/khach-hang/lich-trinh/sao-chep', { ma_lich_trinh: keHoach.id })
                .then(res => {
                    this.$toast.success((res.data && res.data.message) || 'Đã sao chép kế hoạch thành bản mới!');
                    this.taiDanhSachKeHoach();
                })
                .catch(err => {
                    this.$toast.error((err.response && err.response.data && err.response.data.message) || 'Vui lòng đăng nhập để sao chép lịch trình.');
                });
        },
        xuLyChiaSeKeHoach(keHoach) {
            if (!keHoach || !keHoach.id || !keHoach.laCuaToi) return;
            api.post('/api/khach-hang/lich-trinh/chia-se', { ma_lich_trinh: keHoach.id })
                .then(res => {
                    const thongBao = (res.data && res.data.message) || 'Đã cập nhật trạng thái chia sẻ!';
                    this.$toast.success(thongBao);
                    this.taiDanhSachKeHoach();
                })
                .catch(err => {
                    const thongBao = (err.response && err.response.data && err.response.data.message) || 'Không thể cập nhật trạng thái chia sẻ.';
                    this.$toast.error(thongBao);
                });
        },
        async xuLyXoaKeHoach(id) {
            const ok = await this.$xacNhan({
                title: 'Xóa kế hoạch',
                message: 'Bạn có chắc chắn muốn xóa kế hoạch này khỏi danh sách không?',
                confirmText: 'Xóa kế hoạch',
                variant: 'danger'
            });
            if (!ok) return;
            api.post('/api/khach-hang/lich-trinh/delete', { ma_lich_trinh: id })
                .then(res => {
                    this.$toast.success((res.data && res.data.message) || 'Đã xóa kế hoạch thành công.');
                    this.taiDanhSachKeHoach();
                })
                .catch(err => {
                    this.$toast.error((err.response && err.response.data && err.response.data.message) || 'Không thể xóa kế hoạch lúc này.');
                });
        },
        xuLyCapNhatSoThich() {
            this.$router.push('/client/ho-so-so-thich');
        }
    }
};
</script>

<style scoped>
.lich-su-ke-hoach-page {
    max-width: 100%;
    overflow-x: hidden;
    color: #17324D;
}

.lich-su-ke-hoach-page .text-dark { color: #17324D !important; }
.lich-su-ke-hoach-page .text-secondary { color: #3C5972 !important; }
.lich-su-ke-hoach-page .text-muted { color: #5F7A91 !important; }
.lich-su-ke-hoach-page .text-primary { color: #126782 !important; }
.lich-su-ke-hoach-page .bg-light { background-color: #F5FAFC !important; }
.lich-su-ke-hoach-page .border,
.lich-su-ke-hoach-page .border-top { border-color: #D2E5EE !important; }
.lich-su-ke-hoach-page .bg-info-subtle { background-color: #F5FAFC !important; }
.lich-su-ke-hoach-page .border-info-subtle { border-color: #D2E5EE !important; }
.lich-su-ke-hoach-page .bg-secondary-subtle {
    background-color: #F5FAFC !important;
    border: 1px solid #D2E5EE;
}
.lich-su-ke-hoach-page .btn-outline-info {
    color: #126782;
    border-color: #126782;
}
.lich-su-ke-hoach-page .btn-outline-info:hover {
    background-color: #126782;
    border-color: #126782;
    color: #FFFFFF;
}
.lich-su-ke-hoach-page .btn-outline-secondary {
    color: #3C5972;
    border-color: #D2E5EE;
}
.lich-su-ke-hoach-page .btn-outline-secondary:hover {
    background-color: #F5FAFC;
    border-color: #126782;
    color: #17324D;
}
.lich-su-ke-hoach-page .btn-secondary {
    background-color: #17324D;
    border-color: #17324D;
    color: #F5FAFC;
}
.lich-su-ke-hoach-page .bxl-google.text-danger {
    color: #126782 !important;
}
.lich-su-ke-hoach-page .dropdown-item.text-danger {
    color: #DC2626 !important;
}
.lich-su-ke-hoach-page .form-control:focus,
.lich-su-ke-hoach-page .form-select:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.2);
}
.lich-su-ke-hoach-page .progress {
    background-color: #D2E5EE;
    border-radius: 999px;
}

/* Color Tokens */
.text-pink { color: #126782 !important; }
.text-teal { color: #126782 !important; }
.text-purple { color: #17324D !important; }
.bg-pink { background-color: #126782 !important; }
.bg-teal,
.bg-teal.text-white {
    background-color: #17BEBB !important;
    color: #17324D !important;
}
.bg-purple { background-color: #17324D !important; }
.bg-teal-subtle {
    background-color: #F5FAFC !important;
    border: 1px solid #D2E5EE;
}
.bg-pink-subtle {
    background-color: rgba(255, 180, 84, 0.22) !important;
    border: 1px solid #FFB454;
}

/* 1. Header Section */
.page-header-card {
    border: 1px solid #D2E5EE !important;
}
.badge-ai-optimizer {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    font-size: 0.76rem;
    font-weight: 600;
}
.badge-valhalla-ready {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
    font-size: 0.76rem;
    font-weight: 600;
}
.page-title {
    font-size: 1.75rem;
    letter-spacing: -0.5px;
    color: #17324D;
}
.btn-outline-compare {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    color: #17324D;
    font-size: 0.88rem;
    transition: all 0.2s;
}
.btn-outline-compare:hover {
    background: #F5FAFC;
    border-color: #126782;
    color: #126782;
}
.btn-create-ai {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    font-size: 0.88rem;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
    transition: all 0.2s;
}
.btn-create-ai:hover {
    opacity: 0.95;
    transform: translateY(-1px);
}
.header-decor-glow {
    position: absolute;
    width: 280px;
    height: 280px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(23, 190, 187, 0.14) 0%, rgba(23, 190, 187, 0) 70%);
    top: -80px;
    right: 5%;
    pointer-events: none;
}

/* 2. Stat KPI Cards */
.stat-kpi-card {
    border-color: #D2E5EE !important;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.stat-kpi-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(23, 50, 77, 0.08) !important;
}
.stat-icon-wrap {
    width: 52px;
    height: 52px;
    flex-shrink: 0;
}
.stat-icon-pink {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
}
.stat-icon-cyan {
    background: rgba(23, 190, 187, 0.16);
    color: #126782;
}
.stat-icon-purple {
    background: #17324D;
    color: #FFB454;
}
.stat-icon-rose {
    background: #FFB454;
    color: #17324D;
}
.stat-caption {
    font-size: 0.72rem;
    letter-spacing: 0.4px;
}
.stat-main-val {
    font-size: 1.7rem;
    line-height: 1.1;
}
.stat-watermark {
    position: absolute;
    right: 12px;
    bottom: -6px;
    font-size: 3.5rem;
    font-weight: 900;
    color: rgba(23, 50, 77, 0.05);
    user-select: none;
    pointer-events: none;
}

/* 3. Filter Controls Bar */
.filter-controls-card {
    border-color: #D2E5EE !important;
}
.segmented-control {
    background-color: #F5FAFC !important;
    border-color: #D2E5EE !important;
}
.btn-segmented {
    border: none;
    background: transparent;
    color: #5F7A91;
    font-size: 0.82rem;
    transition: all 0.2s;
}
.btn-segmented.active {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.25);
}
.search-icon {
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #5F7A91;
    font-size: 0.95rem;
}
.search-input {
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
    font-size: 0.82rem;
    width: 170px;
}
.filter-select {
    width: auto;
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
    font-size: 0.82rem;
}
.btn-icon-square {
    width: 32px;
    height: 32px;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-color: #D2E5EE;
    color: #3C5972;
}
.btn-status-pill {
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    font-size: 0.78rem;
    transition: all 0.2s;
}
.btn-status-pill:hover {
    background-color: #D2E5EE;
    color: #17324D;
}
.btn-status-pill.active {
    background-color: #126782;
    border-color: #126782;
    color: #FFFFFF;
}

/* 4. Plan Cards */
.plan-card {
    border-color: #D2E5EE !important;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.plan-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(23, 50, 77, 0.09) !important;
}
.badge-active-plan {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    border: none;
}
.badge-family-plan {
    background: #17324D;
    color: #FFB454;
    border: 1px solid #17324D;
}
.badge-completed-plan {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #17BEBB;
}
.badge-draft-plan {
    background: #FFB454;
    color: #17324D;
    border: 1px solid #FFB454;
}
.btn-dot-menu {
    border: none;
    background: transparent;
    color: #5F7A91;
    font-size: 1.25rem;
    padding: 4px;
}
.btn-dot-menu:hover {
    color: #17324D;
    background-color: #F5FAFC;
}
.plan-title {
    font-size: 1.05rem;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    height: 2.8em;
}
.plan-img-wrap {
    height: 215px;
    border: 1px solid #D2E5EE;
}
.cursor-pointer {
    cursor: pointer;
}
.btn-img-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: none;
    background: rgba(23, 50, 77, 0.72);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    z-index: 3;
    transition: background 0.2s;
}
.btn-img-nav:hover {
    background: #126782;
}
.btn-img-nav.prev { left: 6px; }
.btn-img-nav.next { right: 6px; }
.plan-leaflet-container {
    height: 162px;
    width: 100%;
    position: relative;
    background: #F5FAFC;
}
.plan-leaflet-map {
    width: 100%;
    height: 162px;
    z-index: 1;
}
:deep(.plan-marker-pin) {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #126782;
    color: #fff;
    border: 2px solid #fff;
    font-size: 11px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 6px rgba(0,0,0,0.28);
}
.gallery-lightbox-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(16, 37, 58, 0.78);
    backdrop-filter: blur(4px);
    z-index: 1080;
}
.btn-lightbox-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: none;
    background: rgba(255, 255, 255, 0.9);
    color: #17324D;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    box-shadow: 0 2px 8px rgba(0,0,0,0.25);
}
.btn-lightbox-nav.prev { left: 12px; }
.btn-lightbox-nav.next { right: 12px; }
.badge-match-pill {
    background: rgba(18, 103, 130, 0.92);
    color: #FFFFFF;
    backdrop-filter: blur(4px);
    font-size: 0.68rem;
    font-weight: 600;
}
.tag-blur-pill {
    background: rgba(23, 50, 77, 0.85);
    color: #F5FAFC;
    backdrop-filter: blur(4px);
    font-size: 0.68rem;
}
.route-box-cyan {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
}
.route-box-purple {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
}
.route-box-pink {
    background: rgba(255, 180, 84, 0.14);
    border: 1px solid #FFB454;
}
.badge-route-cyan {
    background: #17BEBB;
    color: #17324D;
}
.badge-route-purple {
    background: #17324D;
    color: #FFB454;
}
.badge-route-pink {
    background: #FFB454;
    color: #17324D;
}
.spec-cell {
    border-color: #D2E5EE !important;
}
.plan-timeline-box {
    border-color: #D2E5EE !important;
}
.btn-action-pink {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    box-shadow: 0 4px 10px rgba(18, 103, 130, 0.25);
    transition: all 0.2s;
}
.btn-action-pink:hover {
    opacity: 0.95;
    transform: translateY(-1px);
}
.btn-action-purple {
    background: #17324D;
    box-shadow: 0 4px 10px rgba(23, 50, 77, 0.25);
    transition: all 0.2s;
}
.btn-action-purple:hover {
    opacity: 0.95;
    transform: translateY(-1px);
}
.btn-action-cyan,
.btn-action-cyan.text-white {
    background: #FFB454;
    color: #17324D !important;
    box-shadow: 0 4px 10px rgba(255, 180, 84, 0.28);
    transition: all 0.2s;
}
.btn-action-cyan:hover {
    opacity: 0.95;
    transform: translateY(-1px);
}

/* 5. Bottom Analysis Section */
.valhalla-icon-circle {
    width: 44px;
    height: 44px;
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE;
}
.pref-icon-circle {
    width: 44px;
    height: 44px;
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE;
}
.bg-teal-gradient {
    background: linear-gradient(90deg, #126782 0%, #17BEBB 100%);
}
.bg-pink-gradient {
    background: linear-gradient(90deg, #17324D 0%, #126782 65%, #FFB454 100%);
}
.btn-update-pref {
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
    transition: all 0.2s;
}
.btn-update-pref:hover {
    background-color: #126782;
    border-color: #126782 !important;
    color: #FFFFFF !important;
}
</style>
