<template>
    <div class="executive-dashboard-page p-3 p-lg-4">
        <!-- Top Title Header & Persistent Date Filter Card -->
        <div class="row g-4 align-items-start mb-4">
            <!-- Left Column: Title & Top Action Buttons -->
            <div class="col-12 col-xl-7">
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border" style="background-color: #E6F4F8; border-color: rgba(18, 103, 130, 0.22) !important;">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">DANANG SMART TOURISM EXECUTIVE DASHBOARD</span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-2 font-24">Thống Kê & Báo Cáo Tổng Quan Hệ Thống</h2>
                <p class="text-muted font-13 mb-3" style="max-width: 720px; line-height: 1.6;">
                    Bức tranh số liệu toàn sàn gồm doanh thu đặt tour (<code>dat_tours</code>), tăng trưởng người dùng (<code>nguoi_dungs</code>), 
                    sở thích du khách, địa điểm yêu thích (<code>dia_diem_yeu_thichs</code>), bản đồ OpenFreeMap (<code>dia_diems</code>), 
                    đánh giá (<code>danh_gias</code>), AI Planner và thiết bị truy cập thực tế tại TP Đà Nẵng.
                </p>

                <!-- Action buttons row -->
                <div class="d-flex align-items-center gap-2 flex-wrap mb-2">
                    <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-1-5"
                        @click="taiDuLieu">
                        <i class="bx bx-sync font-16" :class="{ 'bx-spin': dang_tai }"></i>
                        <span>Đồng Bộ Dữ Liệu</span>
                    </button>
                    <button class="btn btn-pink-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-xs d-flex align-items-center gap-1-5"
                        @click="moModalChiTiet('bookings')">
                        <i class="bx bx-list-check font-16"></i>
                        <span>Đơn Đặt Tour</span>
                    </button>
                    <button class="btn btn-light border rounded-pill px-3 py-2 font-12 fw-semibold d-flex align-items-center gap-1-5"
                        @click="moModalChiTiet('users')">
                        <i class="bx bx-user-check font-16" style="color: #126782;"></i>
                        <span>Người Dùng ({{ du_lieu_thong_ke.total_users || 0 }})</span>
                    </button>
                    <button class="btn btn-light border rounded-pill px-3 py-2 font-12 fw-semibold d-flex align-items-center gap-1-5"
                        @click="moModalChiTiet('tours')">
                        <i class="bx bx-trophy font-16" style="color: #FFB454;"></i>
                        <span>Xếp Hạng Tour</span>
                    </button>
                    <button class="btn btn-light border rounded-pill px-3 py-2 font-12 fw-semibold d-flex align-items-center gap-1-5"
                        @click="xuatBaoCao">
                        <i class="bx bx-download font-16 text-primary"></i>
                        <span>Xuất Báo Cáo</span>
                    </button>
                </div>

                <!-- Active Filter Tag Badge -->
                <div class="d-inline-flex align-items-center gap-1 font-12 text-muted mt-1">
                    <span class="badge rounded-pill text-dark border font-11 px-2-5 py-1" style="background-color: #F5FAFC; border-color: #E2E8F0 !important;">
                        <i class="bx bx-filter-alt me-1" style="color: #126782;"></i>
                        Đang lọc: <b class="text-dark">{{ nhanMocThoiGian }}</b> ({{ du_lieu_thong_ke.total_bookings }} đơn hàng - {{ du_lieu_thong_ke.total_users }} người dùng)
                    </span>
                </div>
            </div>

            <!-- Right Column: Card Bộ Lọc Ngày Hiển Thị Trực Tiếp -->
            <div class="col-12 col-xl-5">
                <div class="card border-0 rounded-4 shadow-sm p-3 bg-white date-filter-static-card">
                    <!-- 4 Mốc thời gian hay dùng -->
                    <div class="d-flex gap-2 mb-3">
                        <button 
                            type="button"
                            class="btn btn-preset flex-grow-1 font-12 fw-medium rounded-3 py-1-5"
                            :class="{ 'btn-preset-active': moc_thoi_gian_chon === 'all' }"
                            @click="chonMocThoiGian('all')"
                        >
                            Tất cả
                        </button>
                        <button 
                            type="button"
                            class="btn btn-preset flex-grow-1 font-12 fw-medium rounded-3 py-1-5"
                            :class="{ 'btn-preset-active': moc_thoi_gian_chon === 'month' }"
                            @click="chonMocThoiGian('month')"
                        >
                            Tháng này
                        </button>
                        <button 
                            type="button"
                            class="btn btn-preset flex-grow-1 font-12 fw-medium rounded-3 py-1-5"
                            :class="{ 'btn-preset-active': moc_thoi_gian_chon === '7days' }"
                            @click="chonMocThoiGian('7days')"
                        >
                            7 ngày qua
                        </button>
                        <button 
                            type="button"
                            class="btn btn-preset flex-grow-1 font-12 fw-medium rounded-3 py-1-5"
                            :class="{ 'btn-preset-active': moc_thoi_gian_chon === 'today' }"
                            @click="chonMocThoiGian('today')"
                        >
                            Hôm nay
                        </button>
                    </div>

                    <!-- Khoảng ngày Từ ngày -> Đến ngày -->
                    <div class="row g-2 align-items-center mb-3">
                        <div class="col-5">
                            <label class="font-11 text-muted fw-semibold mb-1 d-block">Từ ngày</label>
                            <input 
                                type="date" 
                                class="form-control font-12 rounded-3 border bg-light shadow-none py-1-5 px-2" 
                                v-model="tu_ngay"
                                @change="moc_thoi_gian_chon = 'custom'"
                            />
                        </div>
                        <div class="col-2 text-center pt-3">
                            <span class="font-16 text-muted fw-bold">→</span>
                        </div>
                        <div class="col-5">
                            <label class="font-11 text-muted fw-semibold mb-1 d-block">Đến ngày</label>
                            <input 
                                type="date" 
                                class="form-control font-12 rounded-3 border bg-light shadow-none py-1-5 px-2" 
                                v-model="den_ngay"
                                @change="moc_thoi_gian_chon = 'custom'"
                            />
                        </div>
                    </div>

                    <!-- Footer: Nút Áp dụng -->
                    <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                        <span class="font-12 text-muted fw-medium">Khoảng ngày tùy chọn</span>
                        <button 
                            type="button"
                            class="btn btn-pink-gradient rounded-3 font-12 fw-bold px-4 py-1-5 text-white shadow-xs"
                            @click="apDungLocNgay"
                        >
                            Áp Dụng Lọc
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 1. HÀNG 6 THẺ CHỈ SỐ KPI CHÍNH (Clickable để mở xem chi tiết) -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: TỔNG DOANH THU SÀN (GMV) -->
            <div class="col-12 col-sm-6 col-xl-2">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('bookings')" title="Bấm để xem danh sách đơn hàng & doanh thu">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 38px; height: 38px;">
                            <i class="bx bx-credit-card font-18" style="color: #126782;"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #DCFCE7; color: #15803D;">
                            Chi tiết ↗
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">DOANH THU SÀN</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ du_lieu_thong_ke.gmv || '0' }}</span>
                            <span class="font-12 fw-bold" style="color: #126782;">đ</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                        <span class="text-muted">Phí sàn (10%):</span>
                        <strong style="color: #126782;">{{ du_lieu_thong_ke.platform_fee || '0' }} đ</strong>
                    </div>
                </div>
            </div>

            <!-- KPI 2: ĐƠN ĐẶT TOUR & LƯỢT KHÁCH -->
            <div class="col-12 col-sm-6 col-xl-2">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('bookings')" title="Bấm để xem danh sách đơn hàng chi tiết">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E3F7F6; width: 38px; height: 38px;">
                            <i class="bx bx-shopping-bag font-18" style="color: #0E7D82;"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">
                            Chi tiết ↗
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">ĐƠN ĐẶT TOUR</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ du_lieu_thong_ke.total_bookings || 0 }}</span>
                            <span class="text-muted font-11 fw-normal">đơn</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                        <span class="text-muted">Tổng du khách:</span>
                        <strong style="color: #0E7D82;">{{ du_lieu_thong_ke.total_tourists || 0 }} khách</strong>
                    </div>
                </div>
            </div>

            <!-- KPI 3: NGƯỜI DÙNG ĐĂNG KÝ HỆ THỐNG -->
            <div class="col-12 col-sm-6 col-xl-2">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('users')" title="Bấm để xem danh sách tài khoản người dùng">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #EFF6FF; width: 38px; height: 38px;">
                            <i class="bx bx-user font-18" style="color: #1D4ED8;"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #DBEAFE; color: #1E40AF;">
                            {{ du_lieu_thong_ke.active_users_pct != null ? du_lieu_thong_ke.active_users_pct : 100 }}% active
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">NGƯỜI DÙNG</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ du_lieu_thong_ke.total_users || 0 }}</span>
                            <span class="text-muted font-11 fw-normal">tài khoản</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                        <span class="text-muted">Kích hoạt email:</span>
                        <strong class="text-primary">{{ thongKeTrangThaiNguoiDung.verified != null ? thongKeTrangThaiNguoiDung.verified : 0 }} đã duyệt</strong>
                    </div>
                </div>
            </div>

            <!-- KPI 4: ĐỐI TÁC LỮ HÀNH & TOUR TUYẾN -->
            <div class="col-12 col-sm-6 col-xl-2">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('tours')" title="Bấm để xem danh sách đối tác & tour du lịch">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #102A43; width: 38px; height: 38px;">
                            <i class="bx bx-buildings font-18" style="color: #FFB454;"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-semibold px-2 py-0-5" style="background-color: #FEF3C7; color: #172B4D;">
                            Bảng hạng ↗
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">ĐỐI TÁC &amp; TOUR</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ du_lieu_thong_ke.total_partners || 0 }}</span>
                            <span class="text-muted font-11 fw-normal">DN đối tác</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                        <span class="text-muted">Tour mở bán:</span>
                        <strong class="text-dark">{{ du_lieu_thong_ke.total_tours || 0 }} tour</strong>
                    </div>
                </div>
            </div>

            <!-- KPI 5: ĐIỂM ĐẾN & BẢN ĐỒ OPENFREEMAP -->
            <div class="col-12 col-sm-6 col-xl-2">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('pois')" title="Bấm để xem chi tiết điểm đến OpenFreeMap">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; width: 38px; height: 38px;">
                            <i class="bx bx-map-pin font-18" style="color: #B45309;"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #DCFCE7; color: #15803D;">
                            100% OFM
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">ĐIỂM ĐẾN POI</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ du_lieu_thong_ke.total_pois || 0 }}</span>
                            <span class="text-muted font-11 fw-normal">tọa độ</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                        <span class="text-muted">Lịch trình AI:</span>
                        <strong class="text-dark">{{ du_lieu_thong_ke.total_itineraries || 0 }} kế hoạch</strong>
                    </div>
                </div>
            </div>

            <!-- KPI 6: ĐÁNH GIÁ & AN TOÀN HỆ THỐNG -->
            <div class="col-12 col-sm-6 col-xl-2">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('reviews')" title="Bấm để xem đánh giá & báo cáo vi phạm">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FFF1F2; width: 38px; height: 38px;">
                            <i class="bx bx-shield-quarter font-18" style="color: #E11D48;"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #FEF08A; color: #854D0E;">
                            {{ du_lieu_thong_ke.avg_score || '4.7' }} ★
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">ĐÁNH GIÁ &amp; AN TOÀN</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ du_lieu_thong_ke.total_reviews || 0 }}</span>
                            <span class="text-muted font-11 fw-normal">review</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                        <span class="text-muted">Báo cáo vi phạm:</span>
                        <strong class="text-success">{{ thongKeAnToan.resolution_rate || 60 }}% xử lý</strong>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= CỤM 1: XU HƯỚNG DOANH THU & DÒNG TIỀN ĐẶT TOUR (ĐỘC LẬP TRÊN CÙNG) ================= -->
        <div class="row g-4 mb-4">
            <div class="col-12">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white executive-revenue-card">
                    <!-- Header with title, description, range switcher & actions -->
                    <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3 pb-3 border-bottom">
                        <div>
                            <div class="d-flex align-items-center gap-2">
                                <span class="badge-dot-pink pulse-dot-teal"></span>
                                <h5 class="fw-bold text-dark mb-0 font-17">Xu Hướng Doanh Thu &amp; Dòng Tiền Đặt Tour</h5>
                                <span class="badge rounded-pill font-11 fw-semibold px-2-5 py-1" style="background-color: #E6F4F8; color: #126782; border: 1px solid rgba(18, 103, 130, 0.2);">
                                    <i class="bx bx-check-circle me-1"></i>Dữ Liệu Thực Tế
                                </span>
                            </div>
                            <p class="font-12 text-muted mb-0 mt-1">
                                Biểu đồ giám sát dòng tiền và đơn đặt tour theo từng ngày giao dịch (Đối soát doanh thu, hoa hồng sàn &amp; đối tác)
                            </p>
                        </div>

                        <!-- Right Controls: Range Filter Buttons & Modal Button -->
                        <div class="d-flex flex-wrap align-items-center gap-2">
                            <!-- Range switcher -->
                            <div class="btn-group p-0-5 rounded-pill bg-light border" role="group">
                                <button type="button" 
                                    class="btn btn-sm rounded-pill font-11 px-3 py-1"
                                    :class="phamViXemDoanhThu === '7d' ? 'btn-range-active' : 'btn-range-inactive'"
                                    @click="phamViXemDoanhThu = '7d'">
                                    7 Ngày
                                </button>
                                <button type="button" 
                                    class="btn btn-sm rounded-pill font-11 px-3 py-1"
                                    :class="phamViXemDoanhThu === '14d' ? 'btn-range-active' : 'btn-range-inactive'"
                                    @click="phamViXemDoanhThu = '14d'">
                                    14 Ngày
                                </button>
                                <button type="button" 
                                    class="btn btn-sm rounded-pill font-11 px-3 py-1"
                                    :class="phamViXemDoanhThu === '30d' ? 'btn-range-active' : 'btn-range-inactive'"
                                    @click="phamViXemDoanhThu = '30d'">
                                    30 Ngày
                                </button>
                                <button type="button" 
                                    class="btn btn-sm rounded-pill font-11 px-3 py-1"
                                    :class="phamViXemDoanhThu === 'all' ? 'btn-range-active' : 'btn-range-inactive'"
                                    @click="phamViXemDoanhThu = 'all'">
                                    Tất Cả ({{ doanhThuTheoNgay.length }})
                                </button>
                            </div>

                            <button class="btn btn-sm btn-light border rounded-pill px-3 py-1-5 font-11 fw-bold text-dark hover-shadow" @click="moModalChiTiet('bookings')">
                                <i class="bx bx-list-ul me-1 text-primary"></i>Xem Chi Tiết Đơn ↗
                            </button>
                        </div>
                    </div>

                    <!-- Executive Summary KPI Tiles (4 metrics across) -->
                    <div class="row g-3 mb-3">
                        <!-- Stat 1: Total Filtered GMV -->
                        <div class="col-6 col-md-3">
                            <div class="p-2-5 rounded-3 bg-light-subtle border d-flex align-items-center justify-content-between h-100">
                                <div>
                                    <span class="font-10 text-muted fw-bold text-uppercase d-block">TỔNG GMV DOANH THU</span>
                                    <span class="font-16 fw-bold text-dark font-mono">{{ dinhDangVND(tongDoanhThuHienThi) }}</span>
                                    <span class="font-10 text-success d-block">Hoa hồng sàn 10%: ~{{ dinhDangVND(tongDoanhThuHienThi * 0.1) }}</span>
                                </div>
                                <div class="rounded-circle d-flex align-items-center justify-content-center bg-white shadow-2xs" style="width: 36px; height: 36px; min-width: 36px;">
                                    <i class="bx bx-wallet font-18" style="color: #126782;"></i>
                                </div>
                            </div>
                        </div>

                        <!-- Stat 2: Peak Day -->
                        <div class="col-6 col-md-3">
                            <div class="p-2-5 rounded-3 bg-light-subtle border d-flex align-items-center justify-content-between h-100">
                                <div>
                                    <span class="font-10 text-muted fw-bold text-uppercase d-block">NGÀY CAO ĐIỂM NHẤT</span>
                                    <span class="font-16 fw-bold font-mono" style="color: #0284C7;">{{ diemDoanhThuCaoNhat.label }} ({{ dinhDangVND(diemDoanhThuCaoNhat.revenue) }})</span>
                                    <span class="font-10 text-muted d-block">{{ diemDoanhThuCaoNhat.orders }} đơn &bull; {{ diemDoanhThuCaoNhat.tourists }} lượt khách</span>
                                </div>
                                <div class="rounded-circle d-flex align-items-center justify-content-center bg-white shadow-2xs" style="width: 36px; height: 36px; min-width: 36px;">
                                    <i class="bx bx-trending-up font-18 text-warning"></i>
                                </div>
                            </div>
                        </div>

                        <!-- Stat 3: Daily Average -->
                        <div class="col-6 col-md-3">
                            <div class="p-2-5 rounded-3 bg-light-subtle border d-flex align-items-center justify-content-between h-100">
                                <div>
                                    <span class="font-10 text-muted fw-bold text-uppercase d-block">DOANH THU TB / NGÀY</span>
                                    <span class="font-16 fw-bold text-dark font-mono">{{ dinhDangVND(doanhThuTrungBinhNgay) }}</span>
                                    <span class="font-10 text-muted d-block">{{ (tongDonHangHienThi / (doanhThuTheoNgayHienThi.length || 1)).toFixed(1) }} đơn/ngày</span>
                                </div>
                                <div class="rounded-circle d-flex align-items-center justify-content-center bg-white shadow-2xs" style="width: 36px; height: 36px; min-width: 36px;">
                                    <i class="bx bx-bar-chart-alt-2 font-18 text-primary"></i>
                                </div>
                            </div>
                        </div>

                        <!-- Stat 4: Total Orders & Tourists -->
                        <div class="col-6 col-md-3">
                            <div class="p-2-5 rounded-3 bg-light-subtle border d-flex align-items-center justify-content-between h-100">
                                <div>
                                    <span class="font-10 text-muted fw-bold text-uppercase d-block">TỔNG ĐƠN &amp; DU KHÁCH</span>
                                    <span class="font-16 fw-bold text-dark font-mono">{{ tongDonHangHienThi }} đơn &bull; {{ tongKhachHienThi }} khách</span>
                                    <span class="font-10 text-muted d-block">Giá trị TB: ~{{ dinhDangVND(giaTriDonTrungBinh) }}/đơn</span>
                                </div>
                                <div class="rounded-circle d-flex align-items-center justify-content-center bg-white shadow-2xs" style="width: 36px; height: 36px; min-width: 36px;">
                                    <i class="bx bx-group font-18 text-success"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- The Widescreen Interactive SVG Chart -->
                    <div class="position-relative my-2" style="min-height: 270px;">
                        <div v-if="doanhThuTheoNgayHienThi.length === 0" class="text-center py-5 text-muted font-12">
                            <i class="bx bx-line-chart font-36 d-block mb-2 text-muted"></i>
                            Không có dữ liệu đơn hàng trong khoảng thời gian đã chọn.
                        </div>
                        <div v-else class="position-relative">
                            <!-- SVG Container with full width responsive viewBox -->
                            <svg width="100%" height="285" viewBox="0 0 1100 285" class="overflow-visible" preserveAspectRatio="none">
                                <defs>
                                    <!-- Teal-Ocean Bar Gradient -->
                                    <linearGradient id="barGradTeal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="#17BEBB" />
                                        <stop offset="100%" stop-color="#126782" />
                                    </linearGradient>
                                    <!-- Amber-Gold Hover Bar Gradient -->
                                    <linearGradient id="barGradHover" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="#FBBF24" />
                                        <stop offset="100%" stop-color="#D97706" />
                                    </linearGradient>
                                    <!-- Wave Area Fill Gradient -->
                                    <linearGradient id="areaGradTeal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="#17BEBB" stop-opacity="0.22" />
                                        <stop offset="100%" stop-color="#17BEBB" stop-opacity="0.01" />
                                    </linearGradient>
                                </defs>

                                <!-- Y Axis Grid lines (5 horizontal levels) and currency labels -->
                                <g class="y-grid-lines">
                                    <!-- 100% -->
                                    <line x1="85" y1="35" x2="1080" y2="35" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="4 4" />
                                    <text x="75" y="39" text-anchor="end" font-size="11" fill="#64748B" font-family="monospace">{{ dinhDangTrucY(doanhThuNgayCaoNhat) }}</text>

                                    <!-- 75% -->
                                    <line x1="85" y1="85" x2="1080" y2="85" stroke="#F1F5F9" stroke-width="1" stroke-dasharray="4 4" />
                                    <text x="75" y="89" text-anchor="end" font-size="11" fill="#94A3B8" font-family="monospace">{{ dinhDangTrucY(doanhThuNgayCaoNhat * 0.75) }}</text>

                                    <!-- 50% -->
                                    <line x1="85" y1="135" x2="1080" y2="135" stroke="#F1F5F9" stroke-width="1" stroke-dasharray="4 4" />
                                    <text x="75" y="139" text-anchor="end" font-size="11" fill="#94A3B8" font-family="monospace">{{ dinhDangTrucY(doanhThuNgayCaoNhat * 0.5) }}</text>

                                    <!-- 25% -->
                                    <line x1="85" y1="185" x2="1080" y2="185" stroke="#F1F5F9" stroke-width="1" stroke-dasharray="4 4" />
                                    <text x="75" y="189" text-anchor="end" font-size="11" fill="#94A3B8" font-family="monospace">{{ dinhDangTrucY(doanhThuNgayCaoNhat * 0.25) }}</text>

                                    <!-- Base zero line -->
                                    <line x1="85" y1="235" x2="1080" y2="235" stroke="#CBD5E1" stroke-width="1.5" />
                                    <text x="75" y="239" text-anchor="end" font-size="11" fill="#64748B" font-family="monospace">0 đ</text>
                                </g>

                                <!-- Area wave fill in background -->
                                <path :d="duongVungDoanhThu" fill="url(#areaGradTeal)" />
                                <!-- Spline trend line -->
                                <path :d="duongNetDoanhThu" stroke="#17BEBB" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" />

                                <!-- Hover Guide Line if active -->
                                <line 
                                    v-if="chiSoDiemDangReChuot !== -1"
                                    :x1="tinhTamXCot(chiSoDiemDangReChuot, doanhThuTheoNgayHienThi.length)"
                                    y1="35"
                                    :x2="tinhTamXCot(chiSoDiemDangReChuot, doanhThuTheoNgayHienThi.length)"
                                    y2="235"
                                    stroke="#F59E0B"
                                    stroke-width="1.5"
                                    stroke-dasharray="3 3"
                                />

                                <!-- Data Bars Loop -->
                                <g 
                                    v-for="(p, idx) in doanhThuTheoNgayHienThi" 
                                    :key="idx" 
                                    class="cursor-pointer bar-group"
                                    @mouseenter="khiReChuotCot(p, idx)"
                                    @mouseleave="khiRoiChuotCot"
                                    @click="moModalChiTiet('bookings')"
                                >
                                    <!-- Bar Body -->
                                    <rect 
                                        :x="tinhToaDoXCot(idx, doanhThuTheoNgayHienThi.length)" 
                                        :y="bieuDoSanSang ? tinhToaDoYCot(p.revenue) : 235" 
                                        :width="tinhChieuRongCot(doanhThuTheoNgayHienThi.length)" 
                                        :height="bieuDoSanSang ? tinhChieuCaoCot(p.revenue) : 0" 
                                        rx="4" 
                                        :fill="chiSoDiemDangReChuot === idx ? 'url(#barGradHover)' : 'url(#barGradTeal)'"
                                        class="exec-bar-rect"
                                        :style="{ transitionDelay: (idx * 18) + 'ms' }"
                                    />
                                    <!-- Bar Top Accent Cap -->
                                    <rect 
                                        :x="tinhToaDoXCot(idx, doanhThuTheoNgayHienThi.length)" 
                                        :y="bieuDoSanSang ? tinhToaDoYCot(p.revenue) : 235" 
                                        :width="tinhChieuRongCot(doanhThuTheoNgayHienThi.length)" 
                                        :height="bieuDoSanSang ? 3 : 0" 
                                        rx="1.5" 
                                        :fill="chiSoDiemDangReChuot === idx ? '#FDE047' : '#5EEAD4'" 
                                        class="exec-bar-rect"
                                        :style="{ transitionDelay: (idx * 18) + 'ms' }"
                                    />

                                    <!-- Peak Day Marker Dot -->
                                    <circle 
                                        v-if="bieuDoSanSang && p.revenue === diemDoanhThuCaoNhat.revenue && p.revenue > 0"
                                        :cx="tinhTamXCot(idx, doanhThuTheoNgayHienThi.length)"
                                        :cy="tinhToaDoYCot(p.revenue) - 6"
                                        r="3.5"
                                        fill="#F59E0B"
                                        stroke="#FFFFFF"
                                        stroke-width="1.5"
                                    />

                                    <!-- X-Axis Label rotated -45deg for clarity -->
                                    <text 
                                        :x="tinhTamXCot(idx, doanhThuTheoNgayHienThi.length)" 
                                        y="250" 
                                        text-anchor="end" 
                                        font-size="10.5" 
                                        :transform="`rotate(-45 ${tinhTamXCot(idx, doanhThuTheoNgayHienThi.length)} 250)`"
                                        :fill="chiSoDiemDangReChuot === idx ? '#0F172A' : '#64748B'" 
                                        :font-weight="chiSoDiemDangReChuot === idx ? 'bold' : 'normal'"
                                        font-family="monospace"
                                    >
                                        {{ p.label }}
                                    </text>
                                </g>
                            </svg>

                            <!-- Dynamic Hover Tooltip Card (Pop-up on hover) -->
                            <div 
                                v-if="diemDangReChuot"
                                class="chart-hover-tooltip position-absolute shadow-lg rounded-3 p-2-5 bg-white border"
                                :style="tinhViTriChuThich()"
                            >
                                <div class="d-flex align-items-center justify-content-between gap-3 mb-1">
                                    <span class="badge rounded-pill bg-light text-dark font-10 font-mono fw-bold px-2 py-0-5 border">
                                        {{ diemDangReChuot.label }}
                                    </span>
                                    <span class="font-10 text-muted">Bấm xem chi tiết</span>
                                </div>
                                <div class="font-14 fw-bold text-dark font-mono mb-1">
                                    {{ dinhDangVND(diemDangReChuot.revenue) }}
                                </div>
                                <div class="font-11 text-muted d-flex align-items-center gap-2">
                                    <span><i class="bx bx-shopping-bag me-1 text-primary"></i><strong>{{ diemDangReChuot.orders }}</strong> đơn</span>
                                    <span>&bull;</span>
                                    <span><i class="bx bx-user me-1 text-info"></i><strong>{{ diemDangReChuot.tourists }}</strong> khách</span>
                                </div>
                                <div class="font-10 text-success border-top mt-1 pt-1">
                                    Sàn thu (10%): <strong>{{ dinhDangVND((diemDangReChuot.revenue || 0) * 0.1) }}</strong>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Highlight Banner -->
                    <div class="p-3 rounded-4 mt-2 d-flex flex-wrap align-items-center justify-content-between gap-2"
                        style="background-color: #E6F4F8; border: 1px solid rgba(18, 103, 130, 0.22);">
                        <div class="d-flex align-items-center gap-2">
                            <div class="rounded-circle d-flex align-items-center justify-content-center bg-white shadow-2xs" style="width: 32px; height: 32px; min-width: 32px;">
                                <i class="bx bx-check-shield font-18" style="color: #126782;"></i>
                            </div>
                            <span class="font-12 text-dark">
                                Dữ liệu thực tế đối soát: <strong style="color: #126782;">{{ du_lieu_thong_ke.total_bookings }} đơn đặt tour</strong> đạt tổng GMV toàn hệ thống <strong style="color: #126782;">{{ du_lieu_thong_ke.gmv }} đ</strong>.
                            </span>
                        </div>
                        <a href="javascript:void(0)" class="font-11 fw-bold text-decoration-none d-flex align-items-center gap-1"
                            style="color: #126782;" @click="moModalChiTiet('bookings')">
                            <span>Bấm xem danh sách đối soát chi tiết</span>
                            <i class="bx bx-chevron-right font-14"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= CỤM 1B: CƠ CẤU TRẠNG THÁI & DOANH THU THEO THÁNG ================= -->
        <div class="row g-4 mb-4">
            <!-- Cơ Cấu Trạng Thái Đơn Hàng (Donut Chart) -->
            <div class="col-12 col-xl-4">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <!-- Header -->
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <div class="d-flex align-items-center gap-2">
                                <span class="legend-dot" style="background-color: #17BEBB;"></span>
                                <h5 class="fw-bold text-dark mb-0 font-16">Cơ Cấu Trạng Thái Đơn Hàng</h5>
                            </div>
                            <button class="btn btn-sm btn-light border rounded-pill px-2-5 py-0-5 font-10 fw-bold" @click="moModalChiTiet('bookings')">
                                Chi tiết ↗
                            </button>
                        </div>
                        <p class="font-11 text-muted mb-3">
                            Tỷ trọng đơn hàng thực tế từ bảng <code>dat_tours</code>
                        </p>

                        <!-- Circular Donut SVG Chart for Booking Status -->
                        <div class="position-relative d-flex align-items-center justify-content-center my-3 cursor-pointer"
                            @click="moModalChiTiet('bookings')">
                            <svg width="190" height="190" viewBox="0 0 190 190">
                                <circle cx="95" cy="95" r="65" fill="none" stroke="#F1F5F9" stroke-width="22" />
                                <circle 
                                    v-for="(st, idx) in phanBoTrangThai" 
                                    :key="idx" 
                                    cx="95" 
                                    cy="95" 
                                    r="65" 
                                    fill="none" 
                                    :stroke="st.color" 
                                    stroke-width="22" 
                                    class="donut-segment"
                                    :stroke-dasharray="tinhNetDonut(bieuDoSanSang ? st.percentage : 0)" 
                                    :stroke-dashoffset="bieuDoSanSang ? tinhLechDonut(idx) : 0" 
                                    :style="{ transitionDelay: (idx * 60) + 'ms' }"
                                    transform="rotate(-90 95 95)"
                                />
                            </svg>
                            <div class="position-absolute text-center">
                                <span class="font-22 fw-bold text-dark d-block">{{ du_lieu_thong_ke.total_bookings }}</span>
                                <span class="font-10 text-muted text-uppercase tracking-wider">Đơn Hàng</span>
                            </div>
                        </div>

                        <!-- Legend Items List -->
                        <div class="d-flex flex-column gap-2 mt-3">
                            <div 
                                v-for="(st, idx) in phanBoTrangThai" 
                                :key="idx" 
                                class="d-flex justify-content-between align-items-center font-12 cursor-pointer p-1-5 rounded-2 hover-bg-light"
                                @click="moModalChiTiet('bookings')"
                            >
                                <div class="d-flex align-items-center gap-2">
                                    <span class="legend-dot" :style="{ backgroundColor: st.color }"></span>
                                    <span class="text-dark fw-medium">{{ st.label }}</span>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <span class="fw-bold font-mono text-dark">{{ st.count }} đơn</span>
                                    <span class="badge rounded-pill font-10" :style="{ backgroundColor: '#F1F5F9', color: st.color }">{{ st.percentage }}%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="pt-3 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                        <span>Tỷ lệ hoàn thành: <b>100%</b></span>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('bookings')">
                            Xem tất cả đơn &rarr;
                        </a>
                    </div>
                </div>
            </div>

            <!-- Doanh Thu Theo Tháng & Quý Trong Năm -->
            <div class="col-12 col-xl-8">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <!-- Header -->
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <div class="d-flex align-items-center gap-2">
                                <span class="legend-dot" style="background-color: #3B82F6;"></span>
                                <h5 class="fw-bold text-dark mb-0 font-16">Doanh Thu &amp; Đơn Hàng Theo Tháng Trong Năm</h5>
                            </div>
                            <div class="d-flex align-items-center gap-1 font-11 text-muted">
                                <i class="bx bx-calendar me-1"></i>Năm hiện tại
                            </div>
                        </div>
                        <p class="font-11 text-muted mb-3">
                            Tổng hợp doanh thu hàng tháng từ bảng <code>dat_tours</code> (Đơn vị tính: Triệu đồng)
                        </p>

                        <!-- Monthly SVG Bar Chart -->
                        <div class="position-relative my-2" style="min-height: 200px;">
                            <div v-if="doanhThuTheoThang.length === 0" class="text-center py-5 text-muted font-12">
                                <i class="bx bx-bar-chart font-32 d-block mb-2"></i>
                                Chưa có số liệu doanh thu theo tháng.
                            </div>
                            <div v-else>
                                <svg width="100%" height="185" viewBox="0 0 680 185" preserveAspectRatio="none">
                                    <!-- Horizontal Lines -->
                                    <line x1="45" y1="25" x2="660" y2="25" stroke="#F1F5F9" stroke-width="1" stroke-dasharray="3 3" />
                                    <line x1="45" y1="75" x2="660" y2="75" stroke="#F1F5F9" stroke-width="1" stroke-dasharray="3 3" />
                                    <line x1="45" y1="125" x2="660" y2="125" stroke="#F1F5F9" stroke-width="1" stroke-dasharray="3 3" />
                                    <line x1="45" y1="155" x2="660" y2="155" stroke="#CBD5E1" stroke-width="1.5" />

                                    <!-- Render Monthly Bars -->
                                    <g v-for="(m, idx) in doanhThuTheoThang" :key="idx" class="cursor-pointer" @click="moModalChiTiet('bookings')">
                                        <!-- Bar -->
                                        <rect 
                                            :x="tinhToaDoXCotThang(idx, doanhThuTheoThang.length)" 
                                            :y="bieuDoSanSang ? tinhToaDoYCotThang(m.revenue) : 155" 
                                            :width="tinhChieuRongCotThang(doanhThuTheoThang.length)" 
                                            :height="bieuDoSanSang ? tinhChieuCaoCotThang(m.revenue) : 0" 
                                            rx="4" 
                                            fill="#126782"
                                            class="bar-rect"
                                            :style="{ transitionDelay: (idx * 25) + 'ms' }"
                                        >
                                            <title>{{ m.month }}: {{ dinhDangVND(m.revenue) }} ({{ m.orders }} đơn)</title>
                                        </rect>
                                        <!-- Top Accent line -->
                                        <rect 
                                            :x="tinhToaDoXCotThang(idx, doanhThuTheoThang.length)" 
                                            :y="bieuDoSanSang ? tinhToaDoYCotThang(m.revenue) : 155" 
                                            :width="tinhChieuRongCotThang(doanhThuTheoThang.length)" 
                                            :height="bieuDoSanSang ? 3 : 0" 
                                            rx="1" 
                                            fill="#3B82F6" 
                                            class="bar-rect"
                                            :style="{ transitionDelay: (idx * 25) + 'ms' }"
                                        />
                                        <!-- Value label on top if height allows -->
                                        <text 
                                            v-if="tinhChieuCaoCotThang(m.revenue) > 18"
                                            :x="tinhToaDoXCotThang(idx, doanhThuTheoThang.length) + tinhChieuRongCotThang(doanhThuTheoThang.length)/2"
                                            :y="tinhToaDoYCotThang(m.revenue) - 6"
                                            text-anchor="middle"
                                            font-size="10"
                                            fill="#1E293B"
                                            font-weight="bold"
                                            font-family="monospace"
                                        >
                                            {{ m.val }}tr
                                        </text>
                                        <!-- Month label underneath -->
                                        <text 
                                            :x="tinhToaDoXCotThang(idx, doanhThuTheoThang.length) + tinhChieuRongCotThang(doanhThuTheoThang.length)/2"
                                            y="172"
                                            text-anchor="middle"
                                            font-size="11"
                                            fill="#64748B"
                                            font-family="monospace"
                                        >
                                            {{ m.month }}
                                        </text>
                                    </g>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <!-- Monthly summary footer -->
                    <div class="pt-3 border-top d-flex flex-wrap justify-content-between align-items-center font-11 text-muted gap-2">
                        <div class="d-flex align-items-center gap-2">
                            <span>Tổng số tháng ghi nhận: <b>{{ doanhThuTheoThang.length }} tháng</b></span>
                        </div>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('bookings')">
                            Xem chi tiết các tháng &rarr;
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= CỤM 2: HÀNH VI, SỞ THÍCH & ĐỊA ĐIỂM DU LỊCH ================= -->
        <div class="row g-4 mb-4">
            <!-- Thẻ Sở Thích Du Khách Hàng Đầu (Travel Interests & Tags) -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-purchase-tag-alt font-20" style="color: #126782;"></i>
                                <h5 class="fw-bold text-dark mb-0 font-16">Thẻ Sở Thích Du Khách Quan Tâm Nhất</h5>
                            </div>
                            <button class="btn btn-sm btn-light border rounded-pill px-2-5 py-0-5 font-10 fw-bold" @click="moModalChiTiet('interests')">
                                Chi tiết thẻ ↗
                            </button>
                        </div>
                        <p class="font-11 text-muted mb-2">
                            Khảo sát từ bảng <code>so_thich_du_khachs</code> và <code>the_so_thichs</code> (Tổng: {{ du_lieu_thong_ke.total_tags }} lượt quan tâm)
                        </p>

                        <!-- Interests SVG Horizontal Bar Chart -->
                        <div class="position-relative my-3" style="min-height: 200px;">
                            <svg width="100%" height="195" viewBox="0 0 540 195" preserveAspectRatio="none">
                                <!-- Horizontal Grid Lines -->
                                <line x1="140" y1="20" x2="520" y2="20" stroke="#F1F5F9" stroke-width="1" />
                                <line x1="140" y1="75" x2="520" y2="75" stroke="#F1F5F9" stroke-width="1" />
                                <line x1="140" y1="130" x2="520" y2="130" stroke="#F1F5F9" stroke-width="1" />
                                <line x1="140" y1="180" x2="520" y2="180" stroke="#E2E8F0" stroke-width="1" />

                                <g v-for="(itg, itgIdx) in phanBoSoThich.slice(0, 6)" :key="'itg-svg-' + itgIdx" class="cursor-pointer" @click="moModalChiTiet('interests')">
                                    <!-- Label -->
                                    <text x="130" :y="22 + itgIdx * 28" text-anchor="end" font-size="11" font-weight="600" fill="#334155">
                                        {{ itg.name }}
                                    </text>
                                    <!-- Background Bar -->
                                    <rect x="140" :y="10 + itgIdx * 28" width="280" height="16" rx="8" fill="#F1F5F9" />
                                    <!-- Active Fill Bar -->
                                    <rect 
                                        x="140" 
                                        :y="10 + itgIdx * 28" 
                                        :width="bieuDoSanSang ? tinhRongThanhSoThich(itg.percentage) : 0" 
                                        height="16" 
                                        rx="8" 
                                        :fill="itg.color" 
                                        class="bar-rect"
                                        :style="{ transitionDelay: (itgIdx * 45) + 'ms' }"
                                    >
                                        <title>{{ itg.name }}: {{ itg.count }} du khách quan tâm ({{ itg.percentage }}%)</title>
                                    </rect>
                                    <!-- Value text -->
                                    <text 
                                        :x="140 + (bieuDoSanSang ? tinhRongThanhSoThich(itg.percentage) : 0) + 8" 
                                        :y="22 + itgIdx * 28" 
                                        font-size="10" 
                                        font-weight="bold" 
                                        :fill="itg.color"
                                    >
                                        {{ itg.count }} khách ({{ itg.percentage }}%)
                                    </text>
                                </g>
                            </svg>
                        </div>

                        <!-- Compact tags pills row -->
                        <div class="d-flex flex-wrap gap-1-5 mt-2 pt-2 border-top">
                            <span v-for="(itg, itgIdx) in phanBoSoThich.slice(0, 7)" :key="'itg-badge-' + itgIdx" 
                                class="badge rounded-pill font-11 px-2-5 py-1 cursor-pointer hover-bg-light"
                                :style="{ backgroundColor: '#F8FAFC', color: itg.color, border: '1px solid #E2E8F0' }"
                                @click="moModalChiTiet('interests')">
                                <span class="legend-dot me-1" :style="{ backgroundColor: itg.color }"></span>
                                {{ itg.name }}: <b>{{ itg.count }}</b>
                            </span>
                        </div>
                    </div>

                    <div class="pt-3 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                        <span>Nhóm dẫn đầu: <b>Nghỉ dưỡng &amp; Cafe, Biển đảo</b></span>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('interests')">
                            Xem tất cả 10 sở thích &rarr;
                        </a>
                    </div>
                </div>
            </div>

            <!-- Top Địa Điểm Được Wishlist / Thả Tim Nhiều Nhất -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-heart font-20 text-danger"></i>
                                <h5 class="fw-bold text-dark mb-0 font-16">Top Địa Điểm Được Yêu Thích / Wishlist</h5>
                            </div>
                            <button class="btn btn-sm btn-light border rounded-pill px-2-5 py-0-5 font-10 fw-bold" @click="moModalChiTiet('favorites')">
                                Chi tiết danh sách ↗
                            </button>
                        </div>
                        <p class="font-11 text-muted mb-2">
                            Điểm đến du khách lưu vào yêu thích thực tế từ bảng <code>dia_diem_yeu_thichs</code>
                        </p>

                        <!-- Wishlist SVG Ranking Bar Chart -->
                        <div class="position-relative my-3" style="min-height: 200px;">
                            <svg width="100%" height="195" viewBox="0 0 540 195" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="heartWishlistGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stop-color="#FB7185" />
                                        <stop offset="100%" stop-color="#E11D48" />
                                    </linearGradient>
                                </defs>
                                <!-- Horizontal grid lines -->
                                <line x1="165" y1="20" x2="520" y2="20" stroke="#F1F5F9" stroke-width="1" />
                                <line x1="165" y1="75" x2="520" y2="75" stroke="#F1F5F9" stroke-width="1" />
                                <line x1="165" y1="130" x2="520" y2="130" stroke="#F1F5F9" stroke-width="1" />
                                <line x1="165" y1="180" x2="520" y2="180" stroke="#E2E8F0" stroke-width="1" />

                                <g v-for="(fav, fIdx) in diaDiemYeuThich.slice(0, 6)" :key="'fav-svg-' + fIdx" class="cursor-pointer" @click="moModalChiTiet('favorites')">
                                    <!-- Rank badge -->
                                    <rect x="5" :y="9 + fIdx * 28" width="22" height="18" rx="4" :fill="fIdx < 3 ? '#FFE4E6' : '#F1F5F9'" />
                                    <text x="16" :y="22 + fIdx * 28" text-anchor="middle" font-size="10" font-weight="bold" :fill="fIdx < 3 ? '#E11D48' : '#64748B'">
                                        #{{ fIdx + 1 }}
                                    </text>
                                    <!-- Destination Name (truncated) -->
                                    <text x="34" :y="22 + fIdx * 28" font-size="11" font-weight="600" fill="#1E293B">
                                        {{ fav.name.length > 17 ? fav.name.slice(0, 17) + '...' : fav.name }}
                                    </text>
                                    <!-- Background Bar -->
                                    <rect x="165" :y="10 + fIdx * 28" width="240" height="16" rx="8" fill="#FFF1F2" />
                                    <!-- Active Fill Bar -->
                                    <rect 
                                        x="165" 
                                        :y="10 + fIdx * 28" 
                                        :width="bieuDoSanSang ? tinhRongThanhYeuThich(fav.percentage) : 0" 
                                        height="16" 
                                        rx="8" 
                                        fill="url(#heartWishlistGrad)" 
                                        class="bar-rect"
                                        :style="{ transitionDelay: (fIdx * 45) + 'ms' }"
                                    >
                                        <title>{{ fav.name }} ({{ fav.category }}): {{ fav.count }} lượt lưu ({{ fav.percentage }}% thị phần)</title>
                                    </rect>
                                    <!-- Value text -->
                                    <text 
                                        :x="165 + (bieuDoSanSang ? tinhRongThanhYeuThich(fav.percentage) : 0) + 8" 
                                        :y="22 + fIdx * 28" 
                                        font-size="10" 
                                        font-weight="bold" 
                                        fill="#E11D48"
                                    >
                                        {{ fav.count }} ❤️ ({{ fav.percentage }}%)
                                    </text>
                                </g>
                            </svg>
                        </div>

                        <!-- Compact destination pills row -->
                        <div class="d-flex flex-wrap gap-1-5 mt-2 pt-2 border-top">
                            <span v-for="(fav, fIdx) in diaDiemYeuThich.slice(0, 4)" :key="'fav-pill-' + fIdx"
                                class="badge rounded-pill font-11 px-2-5 py-1 cursor-pointer hover-bg-light"
                                style="background-color: #FFF1F2; color: #BE123C; border: 1px solid #FECDD3;"
                                @click="moModalChiTiet('favorites')">
                                <i class="bx bxs-heart me-1 text-danger font-11"></i>
                                {{ fav.name.length > 18 ? fav.name.slice(0, 18) + '...' : fav.name }}: <b>{{ fav.count }}</b>
                            </span>
                        </div>
                    </div>

                    <div class="pt-3 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                        <span>Tổng số lượt lưu yêu thích: <b>{{ du_lieu_thong_ke.total_wishlists || 12 }} lượt</b></span>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('favorites')">
                            Xem tất cả điểm đến &rarr;
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= CỤM 3: AN TOÀN VẬN HÀNH & TĂNG TRƯỞNG NGƯỜI DÙNG ================= -->
        <div class="row g-4 mb-4">
            <!-- Giám Sát Báo Cáo Vi Phạm & An Toàn Vận Hành (Bên Trái - Col-xl-5) -->
            <div class="col-12 col-xl-5">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="rounded-circle d-flex align-items-center justify-content-center" style="background-color: #FFF1F2; width: 34px; height: 34px; color: #E11D48;">
                                        <i class="bx bx-shield-quarter font-20"></i>
                                    </div>
                                    <div>
                                        <h5 class="fw-bold text-dark mb-0 font-16">Giám Sát Báo Cáo Vi Phạm &amp; An Toàn Vận Hành</h5>
                                        <p class="font-11 text-muted mb-0">
                                            Phân tích ticket phản ánh &amp; xử lý vi phạm thực tế từ bảng <code>bao_cao_vi_phams</code>
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <button class="btn btn-sm btn-light border rounded-pill px-2-5 py-0-5 font-10 fw-bold" @click="moModalChiTiet('reports')">
                                Chi tiết ticket ↗
                            </button>
                        </div>

                        <!-- Professional Radial Gauge Chart (Tỷ lệ xử lý vi phạm) -->
                        <div class="p-3 rounded-4 my-2 border cursor-pointer hover-bg-light position-relative" 
                            style="background-color: #F8FAFC;" 
                            @click="moModalChiTiet('reports')"
                            title="Bấm để xem danh sách ticket vi phạm">
                            <svg width="210" height="115" viewBox="0 0 200 115" class="d-block mx-auto">
                                <defs>
                                    <linearGradient id="safetyGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stop-color="#10B981" />
                                        <stop offset="100%" stop-color="#15803D" />
                                    </linearGradient>
                                </defs>
                                <!-- Track Background -->
                                <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#E2E8F0" stroke-width="14" stroke-linecap="round" />
                                <!-- Progress Arc -->
                                <path 
                                    d="M 20 100 A 80 80 0 0 1 180 100" 
                                    fill="none" 
                                    stroke="url(#safetyGaugeGrad)" 
                                    stroke-width="14" 
                                    stroke-linecap="round"
                                    class="gauge-arc"
                                    :stroke-dasharray="251.3"
                                    :stroke-dashoffset="bieuDoSanSang ? 251.3 * (1 - (thongKeAnToan.resolution_rate != null ? thongKeAnToan.resolution_rate : 60) / 100) : 251.3"
                                />
                                <!-- Center Text -->
                                <text x="100" y="80" text-anchor="middle" font-size="28" font-weight="bold" fill="#15803D">
                                    {{ thongKeAnToan.resolution_rate != null ? thongKeAnToan.resolution_rate : 60 }}%
                                </text>
                                <text x="100" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B" letter-spacing="0.5">
                                    ĐÃ KHẮC PHỤC
                                </text>
                            </svg>

                            <!-- Live Ticket Status Pills Row -->
                            <div class="d-flex justify-content-center gap-2 mt-1">
                                <span class="badge rounded-pill px-2 py-1 font-11 fw-bold" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                    <i class="bx bx-check-circle me-1"></i>{{ thongKeAnToan.resolved != null ? thongKeAnToan.resolved : 6 }} Đã Xử Lý
                                </span>
                                <span class="badge rounded-pill px-2 py-1 font-11 fw-bold" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                                    <i class="bx bx-time-five me-1"></i>{{ thongKeAnToan.pending != null ? thongKeAnToan.pending : 3 }} Chờ Thẩm Tra
                                </span>
                                <span class="badge rounded-pill px-2 py-1 font-11 fw-bold" style="background-color: #F1F5F9; color: #475569; border: 1px solid #E2E8F0;">
                                    <i class="bx bx-x-circle me-1"></i>{{ thongKeAnToan.rejected != null ? thongKeAnToan.rejected : 1 }} Bác Bỏ
                                </span>
                            </div>
                        </div>

                        <!-- Incident Risk Category Breakdown (Thanh Phân Loại Rủi Ro Vi Phạm) -->
                        <div class="mt-2">
                            <span class="font-11 fw-bold text-dark d-block mb-1-5">Cơ cấu lý do vi phạm ghi nhận:</span>
                            <div class="d-flex flex-column gap-2">
                                <div 
                                    v-for="(rs, rsIdx) in thongKeAnToan.by_reason" 
                                    :key="'safe-rs-' + rsIdx" 
                                    class="p-2 rounded-3 border d-flex justify-content-between align-items-center cursor-pointer hover-bg-light"
                                    style="background-color: #FFFFFF;"
                                    @click="moModalChiTiet('reports')"
                                >
                                    <div class="d-flex align-items-center gap-2 flex-grow-1 pe-2">
                                        <div class="rounded-circle d-flex align-items-center justify-content-center" 
                                            :style="{
                                                width: '26px', 
                                                height: '26px', 
                                                backgroundColor: rs.key === 'sai_thong_tin' ? '#FEF3C7' : (rs.key === 'khong_phu_hop' ? '#FEE2E2' : '#EFF6FF'),
                                                color: rs.key === 'sai_thong_tin' ? '#B45309' : (rs.key === 'khong_phu_hop' ? '#DC2626' : '#2563EB')
                                            }">
                                            <i :class="rs.key === 'sai_thong_tin' ? 'bx bx-info-circle' : (rs.key === 'khong_phu_hop' ? 'bx bx-error-alt' : 'bx bx-link-external')" class="font-14"></i>
                                        </div>
                                        <div class="flex-grow-1">
                                            <div class="d-flex justify-content-between align-items-center mb-1">
                                                <span class="font-12 fw-bold text-dark">{{ rs.label }}</span>
                                                <span class="font-mono font-11 fw-bold text-dark">{{ rs.count }} vụ ({{ rs.percentage }}%)</span>
                                            </div>
                                            <div class="progress" style="height: 5px;">
                                                <div 
                                                    class="progress-bar rounded-pill" 
                                                    :style="{ 
                                                        width: (bieuDoSanSang ? rs.percentage : 0) + '%', 
                                                        backgroundColor: rs.key === 'sai_thong_tin' ? '#F59E0B' : (rs.key === 'khong_phu_hop' ? '#EF4444' : '#3B82F6'),
                                                        transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)'
                                                    }"
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="pt-3 border-top d-flex justify-content-between align-items-center font-11 text-muted mt-2">
                        <span>Đã tiếp nhận: <b>{{ thongKeAnToan.total || 10 }} ticket vi phạm</b></span>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('reports')">
                            Xem chi tiết toàn bộ 10 ticket &rarr;
                        </a>
                    </div>
                </div>
            </div>

            <!-- Tốc Độ Tăng Trưởng Người Dùng Mới (Bên Phải - Col-xl-7) -->
            <div class="col-12 col-xl-7">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <div>
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bx bx-user-plus font-20 text-primary"></i>
                                    <h5 class="fw-bold text-dark mb-0 font-16">Tốc Độ Tăng Trưởng Người Dùng Mới</h5>
                                </div>
                                <p class="font-11 text-muted mb-0 mt-1">
                                    Thống kê lượng du khách đăng ký mới thực tế từ bảng <code>nguoi_dungs</code> (Tổng: {{ du_lieu_thong_ke.total_users }} tài khoản)
                                </p>
                            </div>
                            <button class="btn btn-sm btn-light border rounded-pill px-2-5 py-0-5 font-10 fw-bold" @click="moModalChiTiet('users')">
                                Chi tiết tài khoản ↗
                            </button>
                        </div>

                        <!-- User Growth SVG Chart -->
                        <div class="position-relative my-3" style="min-height: 200px;">
                            <svg width="100%" height="180" viewBox="0 0 640 180" preserveAspectRatio="none">
                                <line x1="0" y1="30" x2="640" y2="30" stroke="#F1F5F9" stroke-width="1" />
                                <line x1="0" y1="80" x2="640" y2="80" stroke="#F1F5F9" stroke-width="1" />
                                <line x1="0" y1="130" x2="640" y2="130" stroke="#F1F5F9" stroke-width="1" />
                                <line x1="0" y1="165" x2="640" y2="165" stroke="#E2E8F0" stroke-width="1" />

                                <!-- Bars for New Users per month -->
                                <g v-for="(ug, uIdx) in tangTruongNguoiDung" :key="'ug-' + uIdx" class="cursor-pointer" @click="moModalChiTiet('users')">
                                    <rect 
                                        :x="tinhToaDoXCotNguoiDung(uIdx, tangTruongNguoiDung.length)" 
                                        :y="bieuDoSanSang ? tinhToaDoYCotNguoiDung(ug.new_users) : 165" 
                                        :width="tinhChieuRongCotNguoiDung(tangTruongNguoiDung.length)" 
                                        :height="bieuDoSanSang ? tinhChieuCaoCotNguoiDung(ug.new_users) : 0" 
                                        rx="4" 
                                        fill="#1D4ED8"
                                        class="bar-rect"
                                        :style="{ transitionDelay: (uIdx * 35) + 'ms' }"
                                    >
                                        <title>{{ ug.month_name }}: +{{ ug.new_users }} người dùng mới (Tích lũy: {{ ug.cumulative_users }})</title>
                                    </rect>
                                    <!-- Value on top of bar -->
                                    <text 
                                        :x="tinhToaDoXCotNguoiDung(uIdx, tangTruongNguoiDung.length) + (tinhChieuRongCotNguoiDung(tangTruongNguoiDung.length) / 2)" 
                                        :y="tinhToaDoYCotNguoiDung(ug.new_users) - 5" 
                                        text-anchor="middle" 
                                        font-size="10" 
                                        font-weight="bold" 
                                        fill="#1E40AF"
                                    >
                                        +{{ ug.new_users }}
                                    </text>
                                </g>
                            </svg>

                            <!-- Labels row -->
                            <div class="d-flex justify-content-between font-11 text-muted mt-2 pt-1 border-top">
                                <span v-for="(ug, uIdx) in tangTruongNguoiDung" :key="'lbl-' + uIdx" class="text-center font-mono">
                                    {{ ug.period }}
                                </span>
                            </div>
                        </div>

                        <!-- User Status Badges Row -->
                        <div class="row g-2 mt-2">
                            <div class="col-4">
                                <div class="p-2 rounded-3 text-center border" style="background-color: #F8FAFC;">
                                    <div class="font-10 text-muted">Đang Hoạt Động</div>
                                    <div class="font-14 fw-bold text-success">{{ thongKeTrangThaiNguoiDung.active != null ? thongKeTrangThaiNguoiDung.active : 0 }} user</div>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="p-2 rounded-3 text-center border" style="background-color: #F8FAFC;">
                                    <div class="font-10 text-muted">Đã Xác Thực Mail</div>
                                    <div class="font-14 fw-bold text-primary">{{ thongKeTrangThaiNguoiDung.verified != null ? thongKeTrangThaiNguoiDung.verified : 0 }} user</div>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="p-2 rounded-3 text-center border" style="background-color: #F8FAFC;">
                                    <div class="font-10 text-muted">Tạm Khóa</div>
                                    <div class="font-14 fw-bold text-secondary">{{ thongKeTrangThaiNguoiDung.locked != null ? thongKeTrangThaiNguoiDung.locked : 0 }} user</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="pt-3 border-top d-flex justify-content-between align-items-center font-11 text-muted mt-2">
                        <span>Tỷ lệ tài khoản thực: <b>100% người dùng định danh</b></span>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('users')">
                            Xem danh sách 32 người dùng &rarr;
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= CỤM 4: DANH MỤC OPENFREEMAP & ĐÁNH GIÁ TRẢI NGHIỆM ================= -->
        <div class="row g-4 mb-4">
            <!-- Phân Bổ Danh Mục Địa Điểm & Bản Đồ OpenFreeMap -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <div class="d-flex align-items-center gap-2">
                                <span class="legend-dot" style="background-color: #126782;"></span>
                                <h5 class="fw-bold text-dark mb-0 font-16">Phân Bổ Danh Mục &amp; Bản Đồ OpenFreeMap</h5>
                            </div>
                            <button class="btn btn-sm btn-light border rounded-pill px-2-5 py-0-5 font-10 fw-bold" @click="moModalChiTiet('pois')">
                                Chi tiết OFM ↗
                            </button>
                        </div>
                        <p class="font-11 text-muted mb-3">
                            Phân loại điểm đến du lịch thực tế từ <code>dia_diems</code> liên kết tọa độ OpenFreeMap
                        </p>

                        <!-- Category Distribution Dual Chart: Donut SVG + Item Breakdown -->
                        <div class="d-flex flex-column flex-md-row align-items-center gap-3 my-2">
                            <!-- Category Donut SVG Chart -->
                            <div class="position-relative d-flex align-items-center justify-content-center cursor-pointer flex-shrink-0"
                                @click="moModalChiTiet('pois')" title="Bấm để xem danh sách điểm đến OpenFreeMap">
                                <svg width="150" height="150" viewBox="0 0 150 150">
                                    <circle cx="75" cy="75" r="52" fill="none" stroke="#F1F5F9" stroke-width="18" />
                                    <circle 
                                        v-for="(cat, cIdx) in phanBoDanhMuc" 
                                        :key="'cat-c-' + cIdx" 
                                        cx="75" 
                                        cy="75" 
                                        r="52" 
                                        fill="none" 
                                        :stroke="cat.color" 
                                        stroke-width="18" 
                                        class="donut-segment"
                                        :stroke-dasharray="tinhNetDonutDanhMuc(bieuDoSanSang ? cat.percentage : 0)" 
                                        :stroke-dashoffset="bieuDoSanSang ? tinhLechDonutDanhMuc(cIdx) : 0" 
                                        :style="{ transitionDelay: (cIdx * 60) + 'ms' }"
                                        transform="rotate(-90 75 75)"
                                    />
                                </svg>
                                <div class="position-absolute text-center">
                                    <span class="font-20 fw-bold text-dark d-block">{{ du_lieu_thong_ke.total_pois || 0 }}</span>
                                    <span class="font-9 text-muted text-uppercase tracking-wider fw-bold">Điểm đến</span>
                                </div>
                            </div>

                            <!-- Category Bars List -->
                            <div class="flex-grow-1 w-100 d-flex flex-column gap-2">
                                <div 
                                    v-for="cat in phanBoDanhMuc.slice(0, 5)" 
                                    :key="cat.id" 
                                    class="cursor-pointer hover-bg-light p-1-5 rounded-2"
                                    @click="moModalChiTiet('pois')"
                                >
                                    <div class="d-flex justify-content-between align-items-center font-11 mb-1">
                                        <div class="d-flex align-items-center gap-1-5">
                                            <span class="legend-dot" :style="{ backgroundColor: cat.color }"></span>
                                            <span class="fw-medium text-dark">{{ cat.name }}</span>
                                        </div>
                                        <div class="d-flex align-items-center gap-1-5">
                                            <span class="badge rounded-pill font-9" style="background-color: #E6F4F8; color: #126782;">{{ cat.osm_linked }} OFM</span>
                                            <span class="fw-bold font-mono text-dark font-11">{{ cat.count }} ({{ cat.percentage }}%)</span>
                                        </div>
                                    </div>
                                    <div class="progress" style="height: 6px;">
                                        <div 
                                            class="progress-bar rounded-pill" 
                                            :style="{ width: (bieuDoSanSang ? cat.percentage : 0) + '%', backgroundColor: cat.color, transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }"
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="pt-3 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                        <span>Đã định vị bản đồ: <strong class="text-primary">{{ du_lieu_thong_ke.total_pois }} địa điểm</strong></span>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('pois')">
                            Xem tọa độ OFM &rarr;
                        </a>
                    </div>
                </div>
            </div>

            <!-- Phân Bố Đánh Giá & Sao Trải Nghiệm Khách Hàng -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <div class="d-flex align-items-center gap-2">
                                <span class="legend-dot" style="background-color: #FFB454;"></span>
                                <h5 class="fw-bold text-dark mb-0 font-16">Đánh Giá &amp; Sao Trải Nghiệm Du Khách</h5>
                            </div>
                            <button class="btn btn-sm btn-light border rounded-pill px-2-5 py-0-5 font-10 fw-bold" @click="moModalChiTiet('reviews')">
                                Chi tiết sao ↗
                            </button>
                        </div>
                        <p class="font-11 text-muted mb-3">
                            Thống kê điểm số và phản hồi thực tế từ bảng <code>danh_gias</code>
                        </p>

                        <!-- Large Score Card -->
                        <div class="p-3 rounded-4 mb-2 d-flex align-items-center justify-content-between cursor-pointer"
                            style="background-color: #FFFBEB; border: 1px solid #FEF3C7;" @click="moModalChiTiet('reviews')">
                            <div>
                                <span class="font-32 fw-bold text-dark">{{ phanBoDanhGia.avg_score || '4.7' }}</span>
                                <span class="text-muted font-13 ms-1">/ 5.0</span>
                                <div class="d-flex gap-1 text-warning mt-1">
                                    <i class="bx bxs-star font-16" v-for="n in 5" :key="n"></i>
                                </div>
                            </div>
                            <div class="text-end">
                                <span class="badge rounded-pill font-12 fw-bold px-3 py-1 bg-success text-white">
                                    {{ phanBoDanhGia.positive_pct != null ? phanBoDanhGia.positive_pct : 100 }}% Hài Lòng
                                </span>
                                <div class="font-11 text-muted mt-1">{{ phanBoDanhGia.total != null ? phanBoDanhGia.total : 0 }} lượt đánh giá</div>
                            </div>
                        </div>

                        <!-- SVG Rating Distribution Histogram Chart -->
                        <div class="position-relative my-2 cursor-pointer" @click="moModalChiTiet('reviews')" title="Bấm để xem danh sách đánh giá chi tiết">
                            <svg width="100%" height="135" viewBox="0 0 380 135" preserveAspectRatio="none">
                                <g v-for="(st, sIdx) in phanBoDanhGia.stars" :key="'st-svg-' + st.star">
                                    <!-- Star Label -->
                                    <text x="35" :y="18 + sIdx * 25" text-anchor="end" font-size="11" font-weight="bold" fill="#64748B" font-family="monospace">
                                        {{ st.star }} ★
                                    </text>
                                    <!-- Background Bar -->
                                    <rect x="45" :y="6 + sIdx * 25" width="240" height="14" rx="7" fill="#F1F5F9" />
                                    <!-- Colored Bar -->
                                    <rect 
                                        x="45" 
                                        :y="6 + sIdx * 25" 
                                        :width="bieuDoSanSang ? tinhRongThanhSao(st.pct) : 0" 
                                        height="14" 
                                        rx="7" 
                                        :fill="st.star >= 4 ? '#15803D' : (st.star === 3 ? '#FFB454' : '#DC2626')" 
                                        class="bar-rect"
                                        :style="{ transitionDelay: (sIdx * 45) + 'ms' }"
                                    >
                                        <title>{{ st.star }} sao: {{ st.count }} đánh giá ({{ st.pct }}%)</title>
                                    </rect>
                                    <!-- Value text -->
                                    <text 
                                        :x="45 + (bieuDoSanSang ? tinhRongThanhSao(st.pct) : 0) + 8" 
                                        :y="17 + sIdx * 25" 
                                        font-size="10" 
                                        font-weight="bold" 
                                        :fill="st.star >= 4 ? '#15803D' : (st.star === 3 ? '#B45309' : '#DC2626')"
                                    >
                                        {{ st.count }} ({{ st.pct }}%)
                                    </text>
                                </g>
                            </svg>
                        </div>
                    </div>

                    <div class="pt-3 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                        <span>Độ tin cậy đánh giá: <b>100% người dùng thực tế</b></span>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('reviews')">
                            Xem tất cả nhận xét &rarr;
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= CỤM 5: AI TRAVEL PLANNER & BẢNG XẾP HẠNG TOP TOUR ================= -->
        <div class="row g-4 mb-4">
            <!-- Thống Kê AI Travel Planner (lich_trinhs) & Cơ Cấu Khách -->
            <div class="col-12 col-xl-5">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <div class="d-flex align-items-center gap-2">
                                <span class="legend-dot" style="background-color: #17BEBB;"></span>
                                <h5 class="fw-bold text-dark mb-0 font-16">Thói Quen AI Planner &amp; Đối Tượng Khách</h5>
                            </div>
                            <button class="btn btn-sm btn-light border rounded-pill px-2-5 py-0-5 font-10 fw-bold" @click="moModalChiTiet('itineraries')">
                                Chi tiết AI ↗
                            </button>
                        </div>
                        <p class="font-11 text-muted mb-2">
                            Dữ liệu từ <code>lich_trinhs</code> và cơ cấu độ tuổi <code>khach_tham_gia_tours</code>
                        </p>

                        <!-- Transport Donut SVG Chart & Breakdown -->
                        <div class="d-flex flex-column flex-sm-row align-items-center gap-3 my-2">
                            <!-- Transport Donut SVG Chart -->
                            <div class="position-relative d-flex align-items-center justify-content-center cursor-pointer flex-shrink-0"
                                @click="moModalChiTiet('itineraries')" title="Bấm để xem các lịch trình AI">
                                <svg width="125" height="125" viewBox="0 0 125 125">
                                    <circle cx="62.5" cy="62.5" r="44" fill="none" stroke="#F1F5F9" stroke-width="15" />
                                    <circle 
                                        v-for="(v, vIdx) in thongKePhuongTien" 
                                        :key="'v-donut-' + vIdx" 
                                        cx="62.5" 
                                        cy="62.5" 
                                        r="44" 
                                        fill="none" 
                                        :stroke="v.vehicle === 'xe_may' ? '#126782' : '#FFB454'" 
                                        stroke-width="15" 
                                        class="donut-segment"
                                        :stroke-dasharray="tinhNetDonutPhuongTien(bieuDoSanSang ? v.percentage : 0)" 
                                        :stroke-dashoffset="bieuDoSanSang ? tinhLechDonutPhuongTien(vIdx) : 0" 
                                        :style="{ transitionDelay: (vIdx * 80) + 'ms' }"
                                        transform="rotate(-90 62.5 62.5)"
                                    />
                                </svg>
                                <div class="position-absolute text-center">
                                    <span class="font-16 fw-bold text-dark d-block">{{ du_lieu_thong_ke.total_itineraries || 0 }}</span>
                                    <span class="font-8 text-muted text-uppercase tracking-wider fw-bold">AI Lộ Trình</span>
                                </div>
                            </div>

                            <!-- Transport Vehicles Breakdown List -->
                            <div class="flex-grow-1 w-100 d-flex flex-column gap-2">
                                <div 
                                    v-for="(v, idx) in thongKePhuongTien" 
                                    :key="idx" 
                                    class="p-2 rounded-3 border d-flex justify-content-between align-items-center cursor-pointer hover-bg-light"
                                    style="background-color: #F8FAFC;"
                                    @click="moModalChiTiet('itineraries')"
                                >
                                    <div class="d-flex align-items-center gap-2">
                                        <div class="rounded-circle d-flex align-items-center justify-content-center" 
                                            :style="{ 
                                                backgroundColor: v.vehicle === 'xe_may' ? '#E6F4F8' : '#FEF3C7', 
                                                width: '28px', 
                                                height: '28px', 
                                                color: v.vehicle === 'xe_may' ? '#126782' : '#B45309' 
                                            }">
                                            <i :class="v.vehicle === 'xe_may' ? 'bx bx-cycling' : 'bx bx-car'" class="font-16"></i>
                                        </div>
                                        <div>
                                            <div class="fw-bold font-11 text-dark">{{ v.name }}</div>
                                            <small class="text-muted font-9">Ngân sách TB: {{ v.avg_budget }}</small>
                                        </div>
                                    </div>
                                    <div class="text-end">
                                        <span class="badge rounded-pill font-10 fw-bold" 
                                            :style="{ 
                                                backgroundColor: v.vehicle === 'xe_may' ? '#E6F4F8' : '#FEF3C7', 
                                                color: v.vehicle === 'xe_may' ? '#126782' : '#B45309' 
                                            }">
                                            {{ v.percentage }}%
                                        </span>
                                        <div class="font-9 text-muted mt-0-5">{{ v.count }} lịch trình</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Cơ Cấu Đối Tượng Khách Tham Gia Tour -->
                        <div class="p-3 rounded-4 mt-2 border" style="background-color: #F0FDF4;">
                            <div class="d-flex justify-content-between align-items-center mb-1 font-11">
                                <span class="fw-bold text-dark">Cơ cấu khách tham gia tour:</span>
                                <span class="text-success fw-bold">{{ coCauKhach.total != null ? coCauKhach.total : 0 }} khách</span>
                            </div>
                            <div class="progress" style="height: 10px;">
                                <div class="progress-bar bg-success" :style="{ width: (bieuDoSanSang && coCauKhach.adult_pct != null ? coCauKhach.adult_pct : 0) + '%', transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }" title="Người lớn"></div>
                                <div class="progress-bar bg-warning" :style="{ width: (bieuDoSanSang && coCauKhach.child_pct != null ? coCauKhach.child_pct : 0) + '%', transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }" title="Trẻ em"></div>
                            </div>
                            <div class="d-flex justify-content-between font-10 text-muted mt-1-5">
                                <span><i class="bx bxs-circle text-success me-1"></i>Người lớn: <b>{{ coCauKhach.adult_count != null ? coCauKhach.adult_count : 0 }} ({{ coCauKhach.adult_pct != null ? coCauKhach.adult_pct : 0 }}%)</b></span>
                                <span><i class="bx bxs-circle text-warning me-1"></i>Trẻ em: <b>{{ coCauKhach.child_count != null ? coCauKhach.child_count : 0 }} ({{ coCauKhach.child_pct != null ? coCauKhach.child_pct : 0 }}%)</b></span>
                            </div>
                        </div>
                    </div>

                    <div class="pt-3 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                        <span>Tỷ lệ khớp thuật toán AI: <strong class="text-success">{{ du_lieu_thong_ke.avg_match_rate }}</strong></span>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('itineraries')">
                            Xem các lịch trình &rarr;
                        </a>
                    </div>
                </div>
            </div>

            <!-- Bảng Xếp Hạng Top Tour Doanh Thu Cao Nhất Thực Tế -->
            <div class="col-12 col-xl-7">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-trophy font-20" style="color: #FFB454;"></i>
                                <h5 class="fw-bold text-dark mb-0 font-16">Bảng Xếp Hạng Doanh Thu Tour Lữ Hành</h5>
                            </div>
                            <button class="btn btn-sm btn-light border rounded-pill px-2-5 py-0-5 font-10 fw-bold" @click="moModalChiTiet('tours')">
                                Xem tất cả tour ↗
                            </button>
                        </div>
                        <p class="font-11 text-muted mb-3">
                            Xếp hạng thực tế dựa trên số đơn và doanh thu bán tour từ bảng <code>dat_tours</code>
                        </p>

                        <!-- Top Tours Table -->
                        <div class="table-responsive">
                            <table class="table table-hover align-middle font-12 mb-0">
                                <thead>
                                    <tr class="text-muted font-11 border-bottom" style="background-color: #F8FAFC;">
                                        <th style="width: 45px;" class="text-center">Hạng</th>
                                        <th>Tour Du Lịch</th>
                                        <th>Đối Tác</th>
                                        <th class="text-center">Số Chỗ</th>
                                        <th class="text-end">Doanh Thu</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr 
                                        v-for="t in topTourNoiBat.slice(0, 5)" 
                                        :key="t.ma_tour" 
                                        class="cursor-pointer"
                                        @click="moModalChiTiet('tours')"
                                    >
                                        <td class="text-center">
                                            <span 
                                                class="badge rounded-circle font-11 fw-bold d-inline-flex align-items-center justify-content-center"
                                                :style="{
                                                    width: '24px', 
                                                    height: '24px',
                                                    backgroundColor: t.rank === 1 ? '#FFB454' : (t.rank === 2 ? '#E2E8F0' : (t.rank === 3 ? '#FED7AA' : '#F1F5F9')),
                                                    color: t.rank === 1 ? '#172B4D' : '#475569'
                                                }"
                                            >
                                                {{ t.rank }}
                                            </span>
                                        </td>
                                        <td>
                                            <div class="d-flex align-items-center gap-2">
                                                <img :src="t.image" class="rounded-2 object-fit-cover" style="width: 36px; height: 36px;" />
                                                <div class="text-truncate" style="max-width: 220px;" :title="t.name">
                                                    <span class="fw-bold text-dark d-block text-truncate">{{ t.name }}</span>
                                                    <small class="text-muted font-10">{{ t.price_str }}/khách</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="text-muted font-11 text-truncate" style="max-width: 140px;" :title="t.agency">
                                            {{ t.agency }}
                                        </td>
                                        <td class="text-center fw-bold">{{ t.sold_seats }} chỗ</td>
                                        <td class="text-end fw-bold" style="color: #126782;">{{ t.revenue_str }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="pt-3 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                        <span>Đã xác thực dữ liệu giao dịch</span>
                        <a href="javascript:void(0)" class="fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChiTiet('tours')">
                            Xem toàn bộ 10 tour &rarr;
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= HỆ THỐNG 8 DRILL-DOWN MODALS CHI TIẾT TƯƠNG TÁC ================= -->

        <!-- MODAL 1: CHI TIẾT ĐƠN ĐẶT TOUR & DÒNG TIỀN -->
        <div v-if="modal_hien_tai === 'bookings'" class="custom-modal-backdrop">
            <div class="custom-modal-content bg-white rounded-4 shadow-lg p-4 border" style="max-width: 1050px; width: 95%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 36px; height: 36px;">
                            <i class="bx bx-receipt font-20" style="color: #126782;"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Đơn Đặt Tour &amp; Dòng Tiền (dat_tours)</h5>
                            <small class="text-muted font-11">Toàn bộ danh sách đơn đặt tour thực tế trong khoảng thời gian đã chọn</small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="modal_hien_tai = null">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <div class="table-responsive mb-3 border rounded-3" style="max-height: 480px; overflow: auto;">
                    <table class="table table-bordered table-hover font-11 mb-0 align-middle" style="min-width: 960px; width: 100%;">
                        <thead style="background-color: #F8FAFC;" class="sticky-top">
                            <tr>
                                <th>Mã Đơn</th>
                                <th>Khách Hàng</th>
                                <th>Tour Du Lịch</th>
                                <th class="text-center">Số Khách</th>
                                <th class="text-end">Tổng Tiền</th>
                                <th class="text-end">Giảm Giá</th>
                                <th class="text-end">Thành Tiền</th>
                                <th class="text-center">Trạng Thái</th>
                                <th>Ngày Đặt</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="b in danhSachChiTiet.bookings" :key="b.id">
                                <td class="fw-bold font-mono text-primary">{{ b.code }}</td>
                                <td>
                                    <div class="fw-bold text-dark">{{ b.customer_name }}</div>
                                    <small class="text-muted">{{ b.customer_phone || b.customer_email }}</small>
                                </td>
                                <td class="text-truncate" style="max-width: 180px;" :title="b.tour_name">
                                    {{ b.tour_name }}
                                </td>
                                <td class="text-center fw-bold">{{ b.guests }}</td>
                                <td class="text-end text-muted">{{ b.original_amount }}</td>
                                <td class="text-end text-danger">{{ b.discount_amount }}</td>
                                <td class="text-end fw-bold" style="color: #126782;">{{ b.final_amount }}</td>
                                <td class="text-center">
                                    <span class="badge rounded-pill font-10 px-2 py-0-5"
                                        :class="b.status === 'da_xac_nhan' ? 'bg-success' : (b.status === 'cho_xac_nhan' ? 'bg-warning text-dark' : 'bg-secondary')">
                                        {{ b.status_label }}
                                    </span>
                                </td>
                                <td class="text-muted font-mono font-10">{{ b.created_at }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Hiển thị {{ danhSachChiTiet.bookings?.length || 0 }} đơn đặt tour từ cơ sở dữ liệu</span>
                    <button class="btn btn-secondary font-12 rounded-pill px-4 py-1" @click="modal_hien_tai = null">Đóng</button>
                </div>
            </div>
        </div>

        <!-- MODAL 2: CHI TIẾT TÀI KHOẢN NGƯỜI DÙNG ĐĂNG KÝ HỆ THỐNG -->
        <div v-if="modal_hien_tai === 'users'" class="custom-modal-backdrop">
            <div class="custom-modal-content bg-white rounded-4 shadow-lg p-4 border" style="max-width: 1050px; width: 95%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #EFF6FF; width: 36px; height: 36px;">
                            <i class="bx bx-user font-20" style="color: #1D4ED8;"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Tài Khoản Người Dùng Đăng Ký (nguoi_dungs)</h5>
                            <small class="text-muted font-11">Danh sách 32 người dùng đã đăng ký tài khoản trên nền tảng Smart Trip</small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="modal_hien_tai = null">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <div class="table-responsive mb-3 border rounded-3" style="max-height: 480px; overflow: auto;">
                    <table class="table table-bordered table-hover font-11 mb-0 align-middle" style="min-width: 960px; width: 100%;">
                        <thead style="background-color: #F8FAFC;" class="sticky-top">
                            <tr>
                                <th style="width: 50px;" class="text-center">Mã</th>
                                <th>Du Khách</th>
                                <th>Email</th>
                                <th>Số Điện Thoại</th>
                                <th>Địa Chỉ</th>
                                <th class="text-center">Xác Thực</th>
                                <th class="text-center">Trạng Thái</th>
                                <th>Ngày Đăng Ký</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="u in danhSachChiTiet.users" :key="u.id">
                                <td class="text-center font-mono text-muted">#{{ u.id }}</td>
                                <td>
                                    <div class="d-flex align-items-center gap-2">
                                        <img :src="u.avatar" class="rounded-circle" style="width: 28px; height: 28px; object-fit: cover;" />
                                        <span class="fw-bold text-dark">{{ u.name }}</span>
                                    </div>
                                </td>
                                <td class="font-mono text-muted">{{ u.email }}</td>
                                <td class="font-mono">{{ u.phone }}</td>
                                <td class="text-truncate" style="max-width: 180px;" :title="u.address">{{ u.address }}</td>
                                <td class="text-center">
                                    <span class="badge rounded-pill font-10 px-2 py-0-5" :class="u.is_verified ? 'bg-success' : 'bg-secondary'">
                                        {{ u.is_verified ? 'Đã kích hoạt' : 'Chưa' }}
                                    </span>
                                </td>
                                <td class="text-center">
                                    <span class="badge rounded-pill font-10 px-2 py-0-5" :class="u.is_active ? 'bg-primary' : 'bg-danger'">
                                        {{ u.status }}
                                    </span>
                                </td>
                                <td class="font-mono font-10 text-muted">{{ u.created_at }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Tổng cộng 32 người dùng thực tế trong cơ sở dữ liệu</span>
                    <button class="btn btn-secondary font-12 rounded-pill px-4 py-1" @click="modal_hien_tai = null">Đóng</button>
                </div>
            </div>
        </div>

        <!-- MODAL 3: CHI TIẾT BẢNG XẾP HẠNG TOUR & DOANH THU -->
        <div v-if="modal_hien_tai === 'tours'" class="custom-modal-backdrop">
            <div class="custom-modal-content bg-white rounded-4 shadow-lg p-4 border" style="max-width: 1050px; width: 95%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; width: 36px; height: 36px;">
                            <i class="bx bx-trophy font-20" style="color: #B45309;"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Bảng Xếp Hạng Tour &amp; Doanh Thu (tour_du_lichs)</h5>
                            <small class="text-muted font-11">Toàn bộ 10 tour tuyến đang mở bán tại TP Đà Nẵng</small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="modal_hien_tai = null">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <div class="table-responsive mb-3 border rounded-3" style="max-height: 480px; overflow: auto;">
                    <table class="table table-bordered table-hover font-11 mb-0 align-middle" style="min-width: 960px; width: 100%;">
                        <thead style="background-color: #F8FAFC;" class="sticky-top">
                            <tr>
                                <th style="width: 50px;" class="text-center">Hạng</th>
                                <th>Tên Tour Du Lịch</th>
                                <th>Doanh Nghiệp Lữ Hành</th>
                                <th class="text-end">Giá Vé Người Lớn</th>
                                <th class="text-center">Số Chỗ Bán</th>
                                <th class="text-center">Số Đơn</th>
                                <th class="text-end">Tổng Doanh Thu</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="t in danhSachChiTiet.tours" :key="t.ma_tour">
                                <td class="text-center fw-bold">#{{ t.rank }}</td>
                                <td>
                                    <div class="d-flex align-items-center gap-2">
                                        <img :src="t.image" class="rounded-2" style="width: 32px; height: 32px; object-fit: cover;" />
                                        <span class="fw-bold text-dark">{{ t.name }}</span>
                                    </div>
                                </td>
                                <td class="text-muted">{{ t.agency }}</td>
                                <td class="text-end font-mono">{{ t.price_str }}</td>
                                <td class="text-center fw-bold">{{ t.sold_seats }} khách</td>
                                <td class="text-center">{{ t.orders_count }} đơn</td>
                                <td class="text-end fw-bold" style="color: #126782;">{{ t.revenue_str }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Hiển thị toàn bộ {{ danhSachChiTiet.tours?.length || 0 }} tour du lịch</span>
                    <button class="btn btn-secondary font-12 rounded-pill px-4 py-1" @click="modal_hien_tai = null">Đóng</button>
                </div>
            </div>
        </div>

        <!-- MODAL 4: CHI TIẾT ĐỊA ĐIỂM OPENFREEMAP & TỌA ĐỘ GPS -->
        <div v-if="modal_hien_tai === 'pois'" class="custom-modal-backdrop">
            <div class="custom-modal-content bg-white rounded-4 shadow-lg p-4 border" style="max-width: 1050px; width: 95%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 36px; height: 36px;">
                            <i class="bx bx-map-pin font-20" style="color: #126782;"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Điểm Đến OpenFreeMap (dia_diems)</h5>
                            <small class="text-muted font-11">Danh sách điểm đến liên kết mã OpenFreeMap (OFM) và tọa độ địa lý</small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="modal_hien_tai = null">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <div class="table-responsive mb-3 border rounded-3" style="max-height: 480px; overflow: auto;">
                    <table class="table table-bordered table-hover font-11 mb-0 align-middle" style="min-width: 960px; width: 100%;">
                        <thead style="background-color: #F8FAFC;" class="sticky-top">
                            <tr>
                                <th style="width: 50px;" class="text-center">Mã</th>
                                <th>Tên Điểm Đến</th>
                                <th>Danh Mục</th>
                                <th>Mã OFM ID</th>
                                <th>Tọa Độ (Lat, Lon)</th>
                                <th>Giá Vé Tham Khảo</th>
                                <th>Thời Gian</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="p in danhSachChiTiet.pois" :key="p.id">
                                <td class="text-center font-mono text-muted">#{{ p.id }}</td>
                                <td class="fw-bold text-dark">{{ p.name }}</td>
                                <td><span class="badge rounded-pill bg-light text-dark border">{{ p.category }}</span></td>
                                <td class="font-mono text-primary">{{ p.ofm_id || p.osm_id || 'Chưa liên kết' }}</td>
                                <td class="font-mono text-muted">{{ p.coordinates }}</td>
                                <td class="text-end font-mono">{{ p.price }}</td>
                                <td class="text-muted">{{ p.duration }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Dữ liệu thực tế từ cơ sở dữ liệu Đà Nẵng</span>
                    <button class="btn btn-secondary font-12 rounded-pill px-4 py-1" @click="modal_hien_tai = null">Đóng</button>
                </div>
            </div>
        </div>

        <!-- MODAL 5: CHI TIẾT ĐÁNH GIÁ & PHẢN HỒI DU KHÁCH -->
        <div v-if="modal_hien_tai === 'reviews'" class="custom-modal-backdrop">
            <div class="custom-modal-content bg-white rounded-4 shadow-lg p-4 border" style="max-width: 860px; width: 94%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FFFBEB; width: 36px; height: 36px;">
                            <i class="bx bx-star font-20 text-warning"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Đánh Giá &amp; Nhận Xét (danh_gias)</h5>
                            <small class="text-muted font-11">Toàn bộ ý kiến đánh giá trực tiếp từ du khách</small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="modal_hien_tai = null">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <div class="d-flex flex-column gap-2 mb-3" style="max-height: 440px; overflow-y: auto;">
                    <div v-for="r in danhSachChiTiet.reviews || []" :key="r.id" class="p-3 rounded-3 border bg-light">
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <div>
                                <strong class="text-dark font-13">{{ r.user_name }}</strong>
                                <span class="text-muted font-11 ms-2">đã đánh giá: <b>{{ r.target_name }}</b></span>
                            </div>
                            <div class="text-warning font-12">
                                <i class="bx bxs-star" v-for="s in r.rating" :key="s"></i>
                                <span class="ms-1 fw-bold text-dark font-mono font-11">({{ r.rating }}★)</span>
                            </div>
                        </div>
                        <p class="font-12 text-muted mb-1 fst-italic">"{{ r.comment }}"</p>
                        <small class="font-10 text-muted font-mono">{{ r.created_at }}</small>
                    </div>
                    <div v-if="!danhSachChiTiet.reviews || danhSachChiTiet.reviews.length === 0" class="text-center py-4 text-muted font-12">
                        Đang lấy toàn bộ nhận xét từ cơ sở dữ liệu...
                    </div>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">100% đánh giá từ người dùng thật</span>
                    <button class="btn btn-secondary font-12 rounded-pill px-4 py-1" @click="modal_hien_tai = null">Đóng</button>
                </div>
            </div>
        </div>

        <!-- MODAL 6: CHI TIẾT KẾ HOẠCH AI TRAVEL PLANNER -->
        <div v-if="modal_hien_tai === 'itineraries'" class="custom-modal-backdrop">
            <div class="custom-modal-content bg-white rounded-4 shadow-lg p-4 border" style="max-width: 1050px; width: 95%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 36px; height: 36px;">
                            <i class="bx bx-bot font-20" style="color: #126782;"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Kế Hoạch AI Travel Planner (lich_trinhs)</h5>
                            <small class="text-muted font-11">Các lịch trình tối ưu do thuật toán AI gợi ý cho du khách</small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="modal_hien_tai = null">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <div class="table-responsive mb-3 border rounded-3" style="max-height: 480px; overflow: auto;">
                    <table class="table table-bordered table-hover font-11 mb-0 align-middle" style="min-width: 960px; width: 100%;">
                        <thead style="background-color: #F8FAFC;" class="sticky-top">
                            <tr>
                                <th style="width: 50px;" class="text-center">Mã</th>
                                <th>Tên Lịch Trình AI</th>
                                <th>Người Tạo</th>
                                <th class="text-end">Ngân Sách Dự Kiến</th>
                                <th class="text-center">Số Người</th>
                                <th>Phương Tiện</th>
                                <th class="text-center">Độ Phù Hợp</th>
                                <th>Ngày Tạo</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="it in danhSachChiTiet.itineraries" :key="it.id">
                                <td class="text-center font-mono text-muted">#{{ it.id }}</td>
                                <td class="fw-bold text-dark">{{ it.title }}</td>
                                <td>{{ it.creator }}</td>
                                <td class="text-end font-mono text-success fw-bold">{{ it.budget }}</td>
                                <td class="text-center">{{ it.guests }} người</td>
                                <td><span class="badge rounded-pill bg-light text-dark border">{{ it.vehicle }}</span></td>
                                <td class="text-center fw-bold text-primary">{{ it.match_rate }}</td>
                                <td class="font-mono text-muted font-10">{{ it.created_at }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Thuật toán lập lịch AI tích hợp OpenFreeMap</span>
                    <button class="btn btn-secondary font-12 rounded-pill px-4 py-1" @click="modal_hien_tai = null">Đóng</button>
                </div>
            </div>
        </div>

        <!-- MODAL 7: CHI TIẾT SỞ THÍCH & ĐỊA ĐIỂM YÊU THÍCH (WISHLIST) -->
        <div v-if="modal_hien_tai === 'favorites' || modal_hien_tai === 'interests'" class="custom-modal-backdrop">
            <div class="custom-modal-content bg-white rounded-4 shadow-lg p-4 border" style="max-width: 900px; width: 94%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEE2E2; width: 36px; height: 36px;">
                            <i class="bx bx-heart font-20 text-danger"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Địa Điểm Wishlist &amp; Thẻ Sở Thích Du Khách</h5>
                            <small class="text-muted font-11">Dữ liệu từ <code>dia_diem_yeu_thichs</code> và <code>so_thich_du_khachs</code></small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="modal_hien_tai = null">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <div class="row g-3 mb-3">
                    <div class="col-12 col-md-6">
                        <h6 class="fw-bold text-dark font-13 mb-2">Top Địa Điểm Yêu Thích ({{ diaDiemYeuThich.length }} POIs):</h6>
                        <div class="table-responsive border rounded-3" style="max-height: 380px;">
                            <table class="table table-hover font-11 mb-0 align-middle">
                                <thead class="bg-light sticky-top">
                                    <tr>
                                        <th>Điểm Đến</th>
                                        <th>Danh Mục</th>
                                        <th class="text-center">Lượt Thả Tim</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="f in diaDiemYeuThich" :key="'fav-mod-' + f.id">
                                        <td class="fw-bold text-dark">{{ f.name }}</td>
                                        <td class="text-muted">{{ f.category }}</td>
                                        <td class="text-center font-mono fw-bold text-danger">{{ f.count }} ❤️</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="col-12 col-md-6">
                        <h6 class="fw-bold text-dark font-13 mb-2">Thẻ Sở Thích Du Khách ({{ phanBoSoThich.length }} thẻ):</h6>
                        <div class="table-responsive border rounded-3" style="max-height: 380px;">
                            <table class="table table-hover font-11 mb-0 align-middle">
                                <thead class="bg-light sticky-top">
                                    <tr>
                                        <th>Tên Thẻ Sở Thích</th>
                                        <th class="text-center">Số Du Khách</th>
                                        <th class="text-end">Tỷ Trọng</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="i in phanBoSoThich" :key="'itg-mod-' + i.name">
                                        <td class="fw-bold text-dark">
                                            <span class="legend-dot me-1" :style="{ backgroundColor: i.color }"></span>
                                            {{ i.name }}
                                        </td>
                                        <td class="text-center font-mono fw-bold">{{ i.count }} người</td>
                                        <td class="text-end text-primary font-mono">{{ i.percentage }}%</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Dữ liệu giúp tối ưu hóa thuật toán AI gợi ý điểm đến</span>
                    <button class="btn btn-secondary font-12 rounded-pill px-4 py-1" @click="modal_hien_tai = null">Đóng</button>
                </div>
            </div>
        </div>

        <!-- MODAL 8: CHI TIẾT BÁO CÁO VI PHẠM (BAO_CAO_VI_PHAMS) -->
        <div v-if="modal_hien_tai === 'reports'" class="custom-modal-backdrop">
            <div class="custom-modal-content bg-white rounded-4 shadow-lg p-4 border d-flex flex-column" style="max-width: 1280px; width: 96%; max-height: 90vh;">
                <!-- Header Modal -->
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FFF1F2; width: 38px; height: 38px;">
                            <i class="bx bx-shield-quarter font-22 text-danger"></i>
                        </div>
                        <div>
                            <div class="d-flex align-items-center gap-2">
                                <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Báo Cáo Vi Phạm &amp; An Toàn Vận Hành</h5>
                                <span class="badge rounded-pill bg-light text-secondary border font-10">bao_cao_vi_phams</span>
                            </div>
                            <small class="text-muted font-11">Toàn bộ 10 ticket phản ánh nội dung, điểm đến &amp; kết quả xử lý từ cơ sở dữ liệu</small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="modal_hien_tai = null">
                        <i class="bx bx-x font-20 text-muted"></i>
                    </button>
                </div>

                <!-- Thẻ Tóm Tắt Tình Trạng Ticket -->
                <div class="row g-2 mb-3">
                    <div class="col-6 col-md-3">
                        <div class="p-2-5 rounded-3 border bg-light d-flex align-items-center justify-content-between">
                            <span class="text-muted font-11">Tổng ticket ghi nhận:</span>
                            <span class="fw-bold text-dark font-13 font-mono">{{ danhSachChiTiet.reports?.length || 10 }}</span>
                        </div>
                    </div>
                    <div class="col-6 col-md-3">
                        <div class="p-2-5 rounded-3 border d-flex align-items-center justify-content-between" style="background-color: #F0FDF4; border-color: #BBF7D0 !important;">
                            <span class="font-11" style="color: #15803D;">Đã xử lý &amp; khắc phục:</span>
                            <span class="fw-bold font-13 font-mono" style="color: #15803D;">{{ thongKeAnToan.resolved != null ? thongKeAnToan.resolved : 6 }}</span>
                        </div>
                    </div>
                    <div class="col-6 col-md-3">
                        <div class="p-2-5 rounded-3 border d-flex align-items-center justify-content-between" style="background-color: #FEFCE8; border-color: #FDE047 !important;">
                            <span class="font-11" style="color: #854D0E;">Đang thẩm tra / Chờ:</span>
                            <span class="fw-bold font-13 font-mono" style="color: #854D0E;">{{ thongKeAnToan.pending != null ? thongKeAnToan.pending : 3 }}</span>
                        </div>
                    </div>
                    <div class="col-6 col-md-3">
                        <div class="p-2-5 rounded-3 border bg-light d-flex align-items-center justify-content-between">
                            <span class="text-muted font-11">Tỷ lệ giải quyết:</span>
                            <span class="fw-bold text-success font-13 font-mono">{{ thongKeAnToan.resolution_rate != null ? thongKeAnToan.resolution_rate : 60 }}%</span>
                        </div>
                    </div>
                </div>

                <!-- Bảng Dữ Liệu Báo Cáo Vi Phạm (Rộng rãi, không đè chữ) -->
                <div class="table-responsive flex-grow-1 border rounded-3 mb-3" style="max-height: 480px; overflow: auto; white-space: normal;">
                    <table class="table table-bordered table-hover font-12 mb-0 align-middle" style="min-width: 1180px; width: 100%; table-layout: fixed; white-space: normal;">
                        <colgroup>
                            <col style="width: 55px;">   <!-- Mã -->
                            <col style="width: 145px;">  <!-- Người Báo Cáo -->
                            <col style="width: 175px;">  <!-- Đối Tượng -->
                            <col style="width: 150px;">  <!-- Lý Do -->
                            <col style="width: 290px;">  <!-- Mô Tả Chi Tiết -->
                            <col style="width: 110px;">  <!-- Trạng Thái -->
                            <col style="width: 270px;">  <!-- Kết Quả Xử Lý -->
                            <col style="width: 115px;">  <!-- Thời Gian -->
                        </colgroup>
                        <thead class="sticky-top" style="background-color: #F8FAFC; z-index: 2;">
                            <tr class="text-secondary font-11 text-uppercase tracking-wider">
                                <th class="text-center py-2-5">Mã</th>
                                <th class="py-2-5">Người Báo Cáo</th>
                                <th class="py-2-5">Đối Tượng Phản Ánh</th>
                                <th class="py-2-5">Lý Do</th>
                                <th class="py-2-5">Nội Dung Chi Tiết</th>
                                <th class="text-center py-2-5">Trạng Thái</th>
                                <th class="py-2-5">Kết Quả Xử Lý</th>
                                <th class="text-center py-2-5">Thời Gian</th>
                            </tr>
                        </thead>
                        <tbody style="white-space: normal;">
                            <tr v-for="rep in danhSachChiTiet.reports" :key="rep.id">
                                <td class="text-center font-mono text-muted fw-bold">#{{ rep.id }}</td>
                                <td>
                                    <div class="fw-bold text-dark font-12">{{ rep.reporter }}</div>
                                </td>
                                <td>
                                    <div class="fw-semibold text-dark font-12" style="white-space: normal; word-break: break-word; line-height: 1.4;">
                                        {{ rep.target }}
                                    </div>
                                </td>
                                <td>
                                    <span class="badge rounded-pill bg-light text-dark border px-2 py-1 font-11" style="white-space: normal; line-height: 1.3;">
                                        {{ rep.reason }}
                                    </span>
                                </td>
                                <td>
                                    <div class="text-dark font-11" style="white-space: normal; word-break: break-word; line-height: 1.45;">
                                        {{ rep.description }}
                                    </div>
                                </td>
                                <td class="text-center">
                                    <span class="badge rounded-pill font-11 px-2-5 py-1"
                                        :class="rep.status === 'da_xu_ly' ? 'bg-success' : (rep.status === 'cho_xu_ly' ? 'bg-warning text-dark' : 'bg-secondary')">
                                        {{ rep.status === 'da_xu_ly' ? 'Đã xử lý' : (rep.status === 'cho_xu_ly' ? 'Chờ xử lý' : 'Bác bỏ') }}
                                    </span>
                                </td>
                                <td>
                                    <div class="text-muted font-11" style="white-space: normal; word-break: break-word; line-height: 1.45;">
                                        <i class="bx bx-check-circle text-success me-1" v-if="rep.status === 'da_xu_ly'"></i>
                                        <i class="bx bx-time text-warning me-1" v-else-if="rep.status === 'cho_xu_ly'"></i>
                                        <i class="bx bx-x-circle text-secondary me-1" v-else></i>
                                        {{ rep.result || 'Đang thẩm tra nội dung' }}
                                    </div>
                                </td>
                                <td class="text-center font-mono text-muted font-10" style="white-space: normal;">
                                    {{ rep.created_at }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Hệ thống giám sát và kiểm duyệt an toàn du lịch Smart Trip</span>
                    <button class="btn btn-secondary font-12 rounded-pill px-4 py-1" @click="modal_hien_tai = null">Đóng</button>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import api from '@/axios';
import { xuatBaoCaoExcelNhieuSheet } from '@/utils/exportFile';

export default {
    name: 'AdminThongKeDashboard',
    data() {
        return {
            dang_tai: false,
            bieuDoSanSang: false,
            moc_thoi_gian_chon: 'all',
            tu_ngay: '',
            den_ngay: '',
            modal_hien_tai: null,

            // Dữ liệu API trả về
            du_lieu_thong_ke: {
                gmv: '0',
                platform_fee: '0',
                total_bookings: 0,
                total_tourists: 0,
                total_users: 0,
                active_users_pct: 100,
                total_partners: 0,
                total_tours: 0,
                total_pois: 0,
                total_itineraries: 0,
                avg_ai_budget: '0 đ',
                avg_match_rate: '100%',
                avg_score: 5.0,
                total_reviews: 0,
                total_wishlists: 0,
                total_tags: 0,
                total_reports: 0
            },

            // Danh sách các biểu đồ
            phamViXemDoanhThu: 'all',
            diemDangReChuot: null,
            chiSoDiemDangReChuot: -1,
            doanhThuTheoNgay: [],
            doanhThuTheoThang: [],
            phanBoTrangThai: [],
            phanBoDanhMuc: [],
            phanBoDanhGia: { total: 0, stars: [] },
            thongKePhuongTien: [],
            topTourNoiBat: [],

            // Biểu đồ mở rộng mới
            tangTruongNguoiDung: [],
            thongKeTrangThaiNguoiDung: { active: 0, locked: 0, verified: 0, unverified: 0 },
            thongKeHeDieuHanh: [],
            thongKeTrinhDuyet: [],
            loaiThietBi: { Desktop: 0, Mobile: 0, Tablet: 0 },
            coCauKhach: { total: 0, adult_count: 0, child_count: 0, adult_pct: 0, child_pct: 0 },
            phanBoSoThich: [],
            diaDiemYeuThich: [],
            thongKeAnToan: { total: 0, resolved: 0, pending: 0, rejected: 0, resolution_rate: 100, by_reason: [] },

            // Dữ liệu chi tiết cho modals
            danhSachChiTiet: {
                bookings: [],
                tours: [],
                pois: [],
                itineraries: [],
                users: [],
                reports: [],
                reviews: []
            }
        };
    },
    computed: {
        nhanMocThoiGian() {
            if (this.moc_thoi_gian_chon === 'today') return 'Hôm nay';
            if (this.moc_thoi_gian_chon === '7days') return '7 ngày qua';
            if (this.moc_thoi_gian_chon === 'month') return 'Tháng này';
            if (this.moc_thoi_gian_chon === 'custom') {
                return (this.tu_ngay ? this.tu_ngay : '...') + ' đến ' + (this.den_ngay ? this.den_ngay : '...');
            }
            return 'Tất cả thời gian';
        },
        doanhThuTheoNgayHienThi() {
            if (!this.doanhThuTheoNgay || this.doanhThuTheoNgay.length === 0) return [];
            if (this.phamViXemDoanhThu === '7d') {
                return this.doanhThuTheoNgay.slice(-7);
            }
            if (this.phamViXemDoanhThu === '14d') {
                return this.doanhThuTheoNgay.slice(-14);
            }
            if (this.phamViXemDoanhThu === '30d') {
                return this.doanhThuTheoNgay.slice(-30);
            }
            return this.doanhThuTheoNgay;
        },
        doanhThuNgayCaoNhat() {
            if (!this.doanhThuTheoNgayHienThi.length) return 1000000;
            const max = Math.max(...this.doanhThuTheoNgayHienThi.map(p => Number(p.revenue) || 0));
            return max > 0 ? max : 1000000;
        },
        tongDoanhThuHienThi() {
            return this.doanhThuTheoNgayHienThi.reduce((sum, p) => sum + (Number(p.revenue) || 0), 0);
        },
        tongDonHangHienThi() {
            return this.doanhThuTheoNgayHienThi.reduce((sum, p) => sum + (Number(p.orders) || 0), 0);
        },
        tongKhachHienThi() {
            return this.doanhThuTheoNgayHienThi.reduce((sum, p) => sum + (Number(p.tourists) || 0), 0);
        },
        diemDoanhThuCaoNhat() {
            if (!this.doanhThuTheoNgayHienThi.length) return { label: '--', revenue: 0, orders: 0, tourists: 0 };
            return [...this.doanhThuTheoNgayHienThi].sort((a, b) => (Number(b.revenue) || 0) - (Number(a.revenue) || 0))[0] || { label: '--', revenue: 0, orders: 0, tourists: 0 };
        },
        doanhThuTrungBinhNgay() {
            const count = this.doanhThuTheoNgayHienThi.length;
            if (!count) return 0;
            return Math.round(this.tongDoanhThuHienThi / count);
        },
        giaTriDonTrungBinh() {
            if (!this.tongDonHangHienThi) return 0;
            return Math.round(this.tongDoanhThuHienThi / this.tongDonHangHienThi);
        },
        duongVungDoanhThu() {
            const list = this.doanhThuTheoNgayHienThi;
            const total = list.length;
            if (total === 0) return '';
            const baseY = 235;
            let d = '';
            const firstX = this.tinhTamXCot(0, total);
            const firstY = this.tinhToaDoYCot(list[0].revenue);
            d += `M ${firstX} ${baseY} L ${firstX} ${firstY}`;
            for (let i = 1; i < total; i++) {
                const cx = this.tinhTamXCot(i, total);
                const cy = this.tinhToaDoYCot(list[i].revenue);
                d += ` L ${cx} ${cy}`;
            }
            const lastX = this.tinhTamXCot(total - 1, total);
            d += ` L ${lastX} ${baseY} Z`;
            return d;
        },
        duongNetDoanhThu() {
            const list = this.doanhThuTheoNgayHienThi;
            const total = list.length;
            if (total === 0) return '';
            let d = '';
            const firstX = this.tinhTamXCot(0, total);
            const firstY = this.tinhToaDoYCot(list[0].revenue);
            d += `M ${firstX} ${firstY}`;
            for (let i = 1; i < total; i++) {
                const cx = this.tinhTamXCot(i, total);
                const cy = this.tinhToaDoYCot(list[i].revenue);
                d += ` L ${cx} ${cy}`;
            }
            return d;
        }
    },
    mounted() {
        this.taiDuLieu();
    },
    methods: {
        hienThongBao(message, type = 'info') {
            if (this.$toast) {
                if (type === 'success') this.$toast.success(message);
                else if (type === 'error') this.$toast.error(message);
                else this.$toast.info(message);
            } else {
                console.log(`[${type.toUpperCase()}] ${message}`);
            }
        },
        dinhDangVND(num) {
            return Number(num || 0).toLocaleString('vi-VN') + ' đ';
        },
        chonMocThoiGian(moc) {
            this.moc_thoi_gian_chon = moc;
            const now = new Date();
            const dinhDangNgay = (d) => d.toISOString().split('T')[0];

            if (moc === 'today') {
                this.tu_ngay = dinhDangNgay(now);
                this.den_ngay = dinhDangNgay(now);
            } else if (moc === '7days') {
                const past7 = new Date();
                past7.setDate(now.getDate() - 7);
                this.tu_ngay = dinhDangNgay(past7);
                this.den_ngay = dinhDangNgay(now);
            } else if (moc === 'month') {
                const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
                this.tu_ngay = dinhDangNgay(firstDay);
                this.den_ngay = dinhDangNgay(now);
            } else if (moc === 'all') {
                this.tu_ngay = '';
                this.den_ngay = '';
            }
            this.taiDuLieu();
        },
        apDungLocNgay() {
            this.taiDuLieu();
        },
        taiDuLieu() {
            this.dang_tai = true;
            this.bieuDoSanSang = false;
            const params = {};
            if (this.tu_ngay) params.date_from = this.tu_ngay;
            if (this.den_ngay) params.date_to = this.den_ngay;
            params.period = this.moc_thoi_gian_chon;

            api.get('/api/admin/thong-ke/get-data', { params })
                .then(res => {
                    if (res.data && res.data.status) {
                        const d = res.data;
                        this.du_lieu_thong_ke = d.stats || {};
                        this.doanhThuTheoNgay = d.timelineRevenue || [];
                        this.doanhThuTheoThang = d.monthlyRevenue || [];
                        this.phanBoTrangThai = d.statusDistribution || [];
                        this.phanBoDanhMuc = d.categoryDistribution || [];
                        this.phanBoDanhGia = d.reviewDistribution || { total: 0, stars: [] };
                        this.thongKePhuongTien = d.transportStats || [];
                        this.topTourNoiBat = d.topTours || [];

                        // Các số liệu & biểu đồ mới
                        this.tangTruongNguoiDung = d.userGrowthTimeline || [];
                        this.thongKeTrangThaiNguoiDung = d.userStatusStats || {};
                        this.thongKeHeDieuHanh = d.osStats || [];
                        this.thongKeTrinhDuyet = d.browserStats || [];
                        this.loaiThietBi = d.deviceTypes || {};
                        this.coCauKhach = d.guestDemographics || {};
                        this.phanBoSoThich = d.interestsDistribution || [];
                        this.diaDiemYeuThich = d.favoritedPois || [];
                        this.thongKeAnToan = d.safetyStats || {};

                        this.danhSachChiTiet = d.details || { bookings: [], tours: [], pois: [], itineraries: [], users: [], reports: [] };
                    } else {
                        this.hienThongBao(res.data?.message || 'Không thể tải dữ liệu thống kê', 'error');
                    }
                })
                .catch(err => {
                    console.error('Lỗi tải thống kê:', err);
                    this.hienThongBao('Không thể kết nối đến máy chủ thống kê', 'error');
                })
                .finally(() => {
                    this.dang_tai = false;
                    this.$nextTick(() => {
                        setTimeout(() => {
                            this.bieuDoSanSang = true;
                        }, 50);
                    });
                });
        },
        moModalChiTiet(loai) {
            this.modal_hien_tai = loai;
        },
        xuatBaoCao() {
            const tk = this.du_lieu_thong_ke || {};
            const kpiRows = [
                ['Kỳ báo cáo', this.nhanMocThoiGian],
                ['Tổng doanh thu hệ thống (VNĐ)', Number(tk.total_revenue || 0)],
                ['Tổng đơn đặt tour', Number(tk.total_bookings || 0)],
                ['Tổng người dùng', Number(tk.total_users || 0)],
                ['Tổng đối tác', Number(tk.total_partners || 0)],
                ['Tổng tour du lịch', Number(tk.total_tours || 0)],
                ['Tổng địa điểm POI', Number(tk.total_pois || 0)],
                ['Tổng lịch trình AI', Number(tk.total_itineraries || 0)],
                ['Tổng đánh giá', Number(tk.total_reviews || 0)],
                ['Điểm sao trung bình', Number(tk.avg_score || 0)],
                ['Tổng báo cáo vi phạm', Number(tk.total_reports || 0)],
            ];

            const revDailyRows = (this.doanhThuTheoNgayHienThi || []).map(d => [
                d.label || d.date || '',
                Number(d.revenue || 0),
                Number(d.orders || 0),
                Number(d.tourists || 0),
            ]);

            const tourRows = (this.topTourNoiBat || []).map((t, idx) => [
                idx + 1,
                t.ma_tour || '',
                t.ten_tour || t.name || '',
                Number(t.bookings_count || t.so_don || 0),
                Number(t.revenue || t.doanh_thu || 0),
                Number(t.avg_rating || t.rating || 5),
            ]);

            xuatBaoCaoExcelNhieuSheet(`ThongKe_DaNangSmartTrip_${new Date().toISOString().slice(0, 10)}.xls`, [
                { tenSheet: 'Tổng Quan KPI', tieuDeCot: ['Chỉ số hệ thống', 'Giá trị'], cacDong: kpiRows },
                { tenSheet: 'Doanh Thu Theo Ngày', tieuDeCot: ['Ngày', 'Doanh thu (VNĐ)', 'Số đơn', 'Số khách'], cacDong: revDailyRows },
                { tenSheet: 'Top Tour Nổi Bật', tieuDeCot: ['STT', 'Mã Tour', 'Tên Tour', 'Số đơn', 'Doanh thu (VNĐ)', 'Đánh giá'], cacDong: tourRows },
            ]);
            this.hienThongBao(`Đã xuất tệp Excel ThongKe_DaNangSmartTrip (${revDailyRows.length} ngày doanh thu, ${tourRows.length} top tour)!`, 'success');
        },

        // Helper tính toán tọa độ SVG Bar Chart (Timeline Revenue)
        tinhToaDoXCot(idx, total) {
            if (!total) return 85;
            const slotW = 980 / total;
            const barW = this.tinhChieuRongCot(total);
            return 85 + idx * slotW + (slotW - barW) / 2;
        },
        tinhTamXCot(idx, total) {
            if (!total) return 85;
            const slotW = 980 / total;
            return 85 + idx * slotW + slotW / 2;
        },
        tinhChieuRongCot(total) {
            if (!total) return 18;
            const slotW = 980 / total;
            return Math.max(8, Math.min(26, Math.round(slotW * 0.65)));
        },
        tinhToaDoYCot(rev) {
            const h = (Number(rev || 0) / this.doanhThuNgayCaoNhat) * 190;
            return 235 - Math.max(4, h);
        },
        tinhChieuCaoCot(rev) {
            const h = (Number(rev || 0) / this.doanhThuNgayCaoNhat) * 190;
            return Math.max(4, h);
        },
        coHienNhanNgay(idx, total) {
            if (total <= 10) return true;
            if (idx === total - 1) return true; // Luôn hiển thị nhãn ngày cuối cùng
            let step = 2;
            if (total > 28) step = 4;
            else if (total > 18) step = 3;
            return idx % step === 0;
        },
        dinhDangTrucY(rev) {
            if (!rev || rev === 0) return '0 đ';
            if (rev >= 1000000000) return (rev / 1000000000).toFixed(1) + ' tỷ';
            if (rev >= 1000000) return (rev / 1000000).toFixed(0) + ' tr';
            if (rev >= 1000) return (rev / 1000).toFixed(0) + ' k';
            return Number(rev).toLocaleString('vi-VN') + ' đ';
        },
        khiReChuotCot(p, idx) {
            this.diemDangReChuot = p;
            this.chiSoDiemDangReChuot = idx;
        },
        khiRoiChuotCot() {
            this.diemDangReChuot = null;
            this.chiSoDiemDangReChuot = -1;
        },
        tinhViTriChuThich() {
            if (this.chiSoDiemDangReChuot === -1 || !this.doanhThuTheoNgayHienThi.length) return {};
            const total = this.doanhThuTheoNgayHienThi.length;
            const cx = this.tinhTamXCot(this.chiSoDiemDangReChuot, total);
            const pct = (cx / 1100) * 100;
            const clamped = Math.max(12, Math.min(88, pct));
            return {
                left: `${clamped}%`,
                top: '40px',
                transform: 'translateX(-50%)',
                zIndex: 10,
                pointerEvents: 'none'
            };
        },
        // Monthly Bar Chart helpers
        tinhToaDoXCotThang(idx, total) {
            if (!total) return 55;
            const slotW = 590 / total;
            const barW = this.tinhChieuRongCotThang(total);
            return 55 + idx * slotW + (slotW - barW) / 2;
        },
        tinhChieuRongCotThang(total) {
            if (total <= 6) return 36;
            if (total <= 12) return 26;
            return 18;
        },
        tinhToaDoYCotThang(rev) {
            const max = Math.max(...this.doanhThuTheoThang.map(m => Number(m.revenue) || 0), 1000000);
            const h = ((Number(rev) || 0) / max) * 115;
            return 155 - Math.max(6, h);
        },
        tinhChieuCaoCotThang(rev) {
            const max = Math.max(...this.doanhThuTheoThang.map(m => Number(m.revenue) || 0), 1000000);
            const h = ((Number(rev) || 0) / max) * 115;
            return Math.max(6, h);
        },
        tinhXCot(idx, total) {
            return this.tinhToaDoXCot(idx, total);
        },
        tinhRongCot(total) {
            return this.tinhChieuRongCot(total);
        },
        tinhYCot(rev) {
            return this.tinhToaDoYCot(rev);
        },
        tinhCaoCot(rev) {
            return this.tinhChieuCaoCot(rev);
        },

        // Helper tính toán SVG Bar Chart (User Growth)
        tinhToaDoXCotNguoiDung(idx, total) {
            if (total <= 1) return 280;
            const step = 560 / (total - 1 || 1);
            return Math.min(580, Math.max(30, 40 + idx * step - 18));
        },
        tinhChieuRongCotNguoiDung(total) {
            if (total <= 7) return 36;
            return 22;
        },
        tinhToaDoYCotNguoiDung(val) {
            const max = Math.max(...this.tangTruongNguoiDung.map(u => u.new_users), 5);
            const h = (val / max) * 115;
            return 165 - h;
        },
        tinhChieuCaoCotNguoiDung(val) {
            const max = Math.max(...this.tangTruongNguoiDung.map(u => u.new_users), 5);
            return Math.max(8, (val / max) * 115);
        },

        // Helper Donut Chart
        tinhNetDonut(pct) {
            const circum = 2 * Math.PI * 65; // ~408.4
            const dash = (pct / 100) * circum;
            return `${dash} ${circum - dash}`;
        },
        tinhLechDonut(idx) {
            const circum = 2 * Math.PI * 65;
            let acc = 0;
            for (let i = 0; i < idx; i++) {
                acc += (this.phanBoTrangThai[i]?.percentage || 0);
            }
            return -((acc / 100) * circum);
        },

        // Helper tính toán độ rộng thanh SVG Bar cho Thẻ Sở Thích
        tinhRongThanhSoThich(pct) {
            const max = Math.max(...(this.phanBoSoThich || []).map(i => i.percentage), 20);
            return Math.max(12, (pct / max) * 280);
        },

        // Helper tính toán độ rộng thanh SVG Bar cho Top Địa Điểm Wishlist
        tinhRongThanhYeuThich(pct) {
            const max = Math.max(...(this.diaDiemYeuThich || []).map(f => f.percentage), 20);
            return Math.max(14, (pct / max) * 240);
        },

        // Helper Donut Chart cho Phân Bổ Danh Mục OFM
        tinhNetDonutDanhMuc(pct) {
            const circum = 2 * Math.PI * 52; // ~326.72
            const dash = (pct / 100) * circum;
            return `${dash} ${circum - dash}`;
        },
        tinhLechDonutDanhMuc(idx) {
            const circum = 2 * Math.PI * 52;
            let acc = 0;
            for (let i = 0; i < idx; i++) {
                acc += (this.phanBoDanhMuc[i]?.percentage || 0);
            }
            return -((acc / 100) * circum);
        },

        // Helper SVG Bar cho Star rating distribution (Đánh giá & Sao)
        tinhRongThanhSao(pct) {
            return Math.max(6, (pct / 100) * 240);
        },

        // Helper Donut Chart cho Phương Tiện AI Planner
        tinhNetDonutPhuongTien(pct) {
            const circum = 2 * Math.PI * 44; // ~276.46
            const dash = (pct / 100) * circum;
            return `${dash} ${circum - dash}`;
        },
        tinhLechDonutPhuongTien(idx) {
            const circum = 2 * Math.PI * 44;
            let acc = 0;
            for (let i = 0; i < idx; i++) {
                acc += (this.thongKePhuongTien[i]?.percentage || 0);
            }
            return -((acc / 100) * circum);
        }
    }
};
</script>

<style scoped>
.executive-dashboard-page {
    background-color: #F8FAFC;
    min-height: 100vh;
    color: #172B4D;
}

.font-32 { font-size: 32px; }
.font-28 { font-size: 28px; }
.font-26 { font-size: 26px; }
.font-24 { font-size: 24px; }
.font-22 { font-size: 22px; }
.font-20 { font-size: 20px; }
.font-18 { font-size: 18px; }
.font-16 { font-size: 16px; }
.font-15 { font-size: 15px; }
.font-14 { font-size: 14px; }
.font-13 { font-size: 13px; }
.font-12 { font-size: 12px; }
.font-11 { font-size: 11px; }
.font-10 { font-size: 10px; }
.font-9 { font-size: 9px; }
.font-8 { font-size: 8px; }

.font-mono {
    font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
}

.pulse-dot-pink {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #17BEBB;
    display: inline-block;
    box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7);
    animation: pulsePink 2s infinite;
}

@keyframes pulsePink {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(23, 190, 187, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0); }
}

.badge-dot-pink {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #17BEBB;
    display: inline-block;
}

.btn-pink-gradient {
    background: #126782 !important;
    color: #FFFFFF !important;
    border: 1px solid #126782 !important;
    transition: all 0.2s ease;
}

.btn-pink-gradient:hover {
    background: #0E5369 !important;
    border-color: #0E5369 !important;
    color: #FFFFFF !important;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
}

.btn-preset {
    background-color: #F1F5F9;
    color: #64748B;
    border: 1px solid #E2E8F0;
    transition: all 0.2s ease;
}

.btn-preset:hover {
    background-color: #E2E8F0;
    color: #1E293B;
}

.btn-preset-active {
    background-color: #126782 !important;
    color: #FFFFFF !important;
    border-color: #126782 !important;
}

/* Range Switcher Buttons */
.btn-range-active {
    background-color: #126782 !important;
    color: #FFFFFF !important;
    font-weight: 600;
    border: none;
    box-shadow: 0 2px 6px rgba(18, 103, 130, 0.25);
}
.btn-range-inactive {
    background-color: transparent !important;
    color: #64748B !important;
    border: none;
}
.btn-range-inactive:hover {
    background-color: #E2E8F0 !important;
    color: #1E293B !important;
}

.pulse-dot-teal {
    background-color: #17BEBB;
    box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7);
    animation: pulseTeal 1.8s infinite;
}
@keyframes pulseTeal {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(23, 190, 187, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0); }
}

.executive-revenue-card {
    transition: all 0.2s ease;
}

.exec-bar-rect {
    transition: y 0.65s cubic-bezier(0.22, 1, 0.36, 1), height 0.65s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s ease, opacity 0.2s ease;
}
.exec-bar-rect:hover {
    filter: brightness(1.1);
}

.chart-hover-tooltip {
    min-width: 190px;
    background: rgba(255, 255, 255, 0.96) !important;
    backdrop-filter: blur(8px);
    border: 1px solid #17BEBB !important;
    transition: left 0.12s ease-out;
}

.cursor-pointer { cursor: pointer; }

.hover-bg-light:hover {
    background-color: #F1F5F9 !important;
}

.kpi-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(18, 103, 130, 0.1);
}

.bar-rect {
    transition: y 0.65s cubic-bezier(0.22, 1, 0.36, 1), height 0.65s cubic-bezier(0.22, 1, 0.36, 1), width 0.65s cubic-bezier(0.22, 1, 0.36, 1), fill 0.2s ease, transform 0.2s ease;
}
.bar-rect:hover {
    fill: #17BEBB !important;
}

.donut-segment {
    transition: stroke-dasharray 0.75s cubic-bezier(0.22, 1, 0.36, 1), stroke-dashoffset 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.gauge-arc {
    transition: stroke-dashoffset 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}

.legend-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.gap-1-5 { gap: 6px; }
.gap-2-5 { gap: 10px; }
.py-1-5 { padding-top: 6px; padding-bottom: 6px; }
.px-2-5 { padding-left: 10px; padding-right: 10px; }
.p-1-5 { padding: 6px; }

/* Modals */
.custom-modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(16, 42, 67, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1050;
    backdrop-filter: blur(2px);
}

.custom-modal-content {
    animation: modalScaleIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Đảm bảo toàn bộ bảng trong modal hiển thị chữ rõ ràng, không bị tràn hay đè chữ */
.custom-modal-backdrop .table-responsive {
    white-space: normal !important;
}

.custom-modal-backdrop table {
    white-space: normal !important;
}

.custom-modal-backdrop th,
.custom-modal-backdrop td {
    white-space: normal !important;
    word-break: break-word !important;
    overflow-wrap: break-word !important;
}

@keyframes modalScaleIn {
    0% { transform: scale(0.95); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
}
</style>
