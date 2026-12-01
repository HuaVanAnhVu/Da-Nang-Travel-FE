<template>
    <div class="partner-dashboard-container p-3 p-lg-4">
        <!-- 1. Top Header Banner & Filter Presets -->
        <div class="row g-4 align-items-start mb-4">
            <!-- Left Column: Title & Top Action Buttons -->
            <div class="col-12 col-xl-7">
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border header-badge-pill">
                    <span class="pulse-dot-teal"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider text-teal-primary">
                        DANANG SMART TRIP • TRUNG TÂM PHÂN TÍCH KINH DOANH ĐỐI TÁC
                    </span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-2 font-24">Báo Cáo Hiệu Suất Kinh Doanh & Tour Du Lịch</h2>
                <p class="text-muted font-13 mb-3 header-desc">
                    Hệ thống theo dõi dòng tiền thanh toán trực tiếp từ cơ sở dữ liệu (<code>dat_tours</code>, <code>hoa_dons</code>, <code>lich_su_giao_dichs</code>) 
                    và phản hồi khách hàng (<code>danh_gias</code>) dành cho <strong>{{ doiTac.ten_cong_ty || 'Doanh Nghiệp Đối Tác' }}</strong>.
                </p>

                <!-- Action buttons row -->
                <div class="d-flex align-items-center gap-2 flex-wrap mb-2">
                    <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-1-5"
                        @click="taiDuLieu" :disabled="dangTai">
                        <i class="bx bx-sync font-16" :class="{ 'bx-spin': dangTai }"></i>
                        <span>Đồng Bộ Dữ Liệu</span>
                    </button>
                    <button class="btn btn-teal-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-xs d-flex align-items-center gap-1-5"
                        @click="moModalChiTiet('bookings')">
                        <i class="bx bx-receipt font-16"></i>
                        <span>Đơn Đặt Tour ({{ kpi.tong_don_hang || 0 }})</span>
                    </button>
                    <button class="btn btn-light border rounded-pill px-3 py-2 font-12 fw-semibold d-flex align-items-center gap-1-5"
                        @click="moModalChiTiet('tours')">
                        <i class="bx bx-trophy font-16 text-warning"></i>
                        <span>Xếp Hạng Tour ({{ danhSachTourHangDau.length }})</span>
                    </button>
                    <button class="btn btn-light border rounded-pill px-3 py-2 font-12 fw-semibold d-flex align-items-center gap-1-5"
                        @click="hienThoiTiet = !hienThoiTiet">
                        <i class="bx bx-cloud-sun font-16 text-info"></i>
                        <span>{{ hienThoiTiet ? 'Ẩn Thời Tiết' : 'Khí Tượng Đà Nẵng' }}</span>
                    </button>
                    <button class="btn btn-light border rounded-pill px-3 py-2 font-12 fw-semibold d-flex align-items-center gap-1-5"
                        @click="xuatBaoCao">
                        <i class="bx bx-download font-16 text-primary"></i>
                        <span>Xuất Báo Cáo</span>
                    </button>
                </div>

                <!-- Active Filter Tag Badge -->
                <div class="d-inline-flex align-items-center gap-1 font-12 text-muted mt-1">
                    <span class="badge rounded-pill text-dark border font-11 px-2-5 py-1 filter-badge-box">
                        <i class="bx bx-filter-alt me-1 text-teal-primary"></i>
                        Đang lọc: <b class="text-dark">{{ nhanMocThoiGian }}</b> ({{ kpi.tong_don_hang || 0 }} đơn - {{ kpi.tong_so_khach || 0 }} du khách)
                    </span>
                </div>
            </div>

            <!-- Right Column: Date Filter Card (Phong cách chuyên nghiệp như Admin) -->
            <div class="col-12 col-xl-5">
                <div class="card border-0 rounded-4 shadow-sm p-3 bg-white date-filter-static-card">
                    <div class="d-flex gap-2 mb-3">
                        <button 
                            type="button"
                            class="btn btn-preset flex-grow-1 font-12 fw-medium rounded-3 py-1-5"
                            :class="{ 'btn-preset-active': kyThoiGianDangChon === 'all' }"
                            @click="chonMocThoiGian('all')"
                        >
                            Tất cả
                        </button>
                        <button 
                            type="button"
                            class="btn btn-preset flex-grow-1 font-12 fw-medium rounded-3 py-1-5"
                            :class="{ 'btn-preset-active': kyThoiGianDangChon === 'month' }"
                            @click="chonMocThoiGian('month')"
                        >
                            Tháng này
                        </button>
                        <button 
                            type="button"
                            class="btn btn-preset flex-grow-1 font-12 fw-medium rounded-3 py-1-5"
                            :class="{ 'btn-preset-active': kyThoiGianDangChon === '7days' || kyThoiGianDangChon === '7d' }"
                            @click="chonMocThoiGian('7days')"
                        >
                            7 ngày qua
                        </button>
                        <button 
                            type="button"
                            class="btn btn-preset flex-grow-1 font-12 fw-medium rounded-3 py-1-5"
                            :class="{ 'btn-preset-active': kyThoiGianDangChon === 'today' }"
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
                                v-model="tuNgay"
                                @change="kyThoiGianDangChon = 'custom'"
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
                                v-model="denNgay"
                                @change="kyThoiGianDangChon = 'custom'"
                            />
                        </div>
                    </div>

                    <!-- Footer: Nút Áp dụng -->
                    <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                        <span class="font-12 text-muted fw-medium">Khoảng ngày tùy chọn</span>
                        <button 
                            type="button"
                            class="btn btn-teal-gradient rounded-3 font-12 fw-bold px-4 py-1-5 text-white shadow-xs"
                            @click="apDungLocNgay"
                        >
                            Áp Dụng Lọc
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Khí Tượng Đà Nẵng Banner (Collapsible) -->
        <div v-if="hienThoiTiet" class="card border-0 rounded-4 shadow-sm bg-white mb-4 p-3 border-teal-subtle">
            <div class="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                <div class="d-flex align-items-center gap-2">
                    <i class="bx bx-sun text-warning font-20"></i>
                    <h6 class="fw-bold mb-0 text-dark font-14">Dự Báo Khí Tượng Đà Nẵng Phục Vụ Điều Phối Lịch Trình Tour</h6>
                </div>
                <button type="button" class="btn-close" @click="hienThoiTiet = false"></button>
            </div>
            <ThoiTietWidget />
        </div>

        <!-- 2. HÀNG 5 THẺ CHỈ SỐ KPI KINH DOANH CHÍNH -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: TỔNG DOANH THU THỰC TẾ -->
            <div class="col-12 col-sm-6 col-xl">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('bookings')" title="Bấm để xem danh sách đơn hàng & đối soát doanh thu">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-teal-subtle">
                            <i class="bx bx-wallet font-18 text-teal-primary"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5 bg-success-subtle text-success">
                            Đối soát ↗
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">DOANH THU THỰC TẾ</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ dinhDangVND(kpi.tong_doanh_thu || 0) }}</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center kpi-sub-box">
                        <span class="text-muted">Đã quyết toán:</span>
                        <strong class="text-success">{{ dinhDangVND(kpi.doanh_thu_da_quyet_toan || 0) }}</strong>
                    </div>
                </div>
            </div>

            <!-- KPI 2: ĐƠN ĐẶT TOUR & LƯỢNG KHÁCH -->
            <div class="col-12 col-sm-6 col-xl">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('bookings')" title="Bấm để xem chi tiết các đơn đặt tour">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-info-subtle">
                            <i class="bx bx-shopping-bag font-18 text-info"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5 bg-primary-subtle text-primary">
                            Chi tiết ↗
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">ĐƠN ĐẶT TOUR</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ kpi.tong_don_hang || 0 }}</span>
                            <span class="text-muted font-11 fw-normal">đơn</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center kpi-sub-box">
                        <span class="text-muted">Tổng du khách:</span>
                        <strong class="text-teal-primary">{{ kpi.tong_so_khach || 0 }} khách</strong>
                    </div>
                </div>
            </div>

            <!-- KPI 3: TỶ LỆ LẤP ĐẦY CHỖ TRUNG BÌNH -->
            <div class="col-12 col-sm-6 col-xl">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('tours')" title="Bấm để xem danh sách tour và tỷ lệ lấp đầy">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-warning-subtle">
                            <i class="bx bx-line-chart font-18 text-warning"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5 bg-teal-subtle text-teal-primary">
                            Tối ưu chỗ ↗
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">TỶ LỆ LẤP ĐẦY CHỖ</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ kpi.ti_le_chuyen_doi || 0 }}%</span>
                            <span class="text-muted font-11 fw-normal">bình quân</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center kpi-sub-box">
                        <span class="text-muted">Tour mở bán:</span>
                        <strong class="text-dark">{{ kpi.tong_tour_mo_ban || danhSachTourHangDau.length }} tour</strong>
                    </div>
                </div>
            </div>

            <!-- KPI 4: ĐIỂM CSAT HÀI LÒNG KHÁCH HÀNG -->
            <div class="col-12 col-sm-6 col-xl">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-danger-subtle">
                            <i class="bx bx-star font-18 text-danger"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5 bg-warning-subtle text-dark">
                            {{ kpi.danh_gia_tb || '5.0' }} ★
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">HÀI LÒNG CSAT</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ kpi.danh_gia_tb || '5.0' }}</span>
                            <span class="text-muted font-11 fw-normal">/ 5 sao</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center kpi-sub-box">
                        <span class="text-muted">Tổng nhận xét:</span>
                        <strong class="text-primary">{{ kpi.tong_danh_gia || 0 }} review</strong>
                    </div>
                </div>
            </div>

            <!-- KPI 5: TỶ LỆ HỦY ĐƠN -->
            <div class="col-12 col-sm-6 col-xl">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer"
                    @click="moModalChiTiet('bookings')" title="Bấm để xem các đơn đã hủy">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-secondary-subtle">
                            <i class="bx bx-calendar-x font-18 text-muted"></i>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" 
                            :class="kpi.ti_le_huy > 10 ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success'">
                            {{ kpi.ti_le_huy <= 10 ? 'Kiểm soát tốt' : 'Cần chú ý' }}
                        </span>
                    </div>
                    <div>
                        <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">TỶ LỆ HỦY ĐƠN</div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-20 fw-bold text-dark">{{ kpi.ti_le_huy || 0 }}%</span>
                            <span class="text-muted font-11 fw-normal">tổng đơn</span>
                        </div>
                    </div>
                    <div class="p-1-5 rounded-3 mt-2 font-10 d-flex justify-content-between align-items-center kpi-sub-box">
                        <span class="text-muted">Đơn đã hủy:</span>
                        <strong class="text-danger">{{ kpi.don_da_huy || 0 }} đơn</strong>
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. CỤM BIỂU ĐỒ 1: XU HƯỚNG DOANH THU & ĐƠN ĐẶT TOUR (INTERACTIVE SVG TIMELINE) -->
        <div class="row g-4 mb-4">
            <div class="col-12 col-xl-8">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <!-- Header & Legend -->
                        <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                            <div>
                                <div class="d-flex align-items-center gap-2">
                                    <span class="badge-dot-teal"></span>
                                    <h5 class="fw-bold text-dark mb-0 font-16">Xu Hướng Doanh Thu & Đơn Đặt Tour Theo Thời Gian</h5>
                                </div>
                                <p class="font-11 text-muted mb-0 mt-1">
                                    Dữ liệu đối soát thực tế từ cơ sở dữ liệu <code>dat_tours</code> và <code>hoa_dons</code>
                                </p>
                            </div>
                            <div class="d-flex align-items-center gap-2">
                                <div class="btn-group btn-group-sm rounded-pill border p-0-5 bg-light">
                                    <button class="btn btn-sm rounded-pill font-11 px-2-5 py-1"
                                        :class="cheDoXemBieuDo === 'daily' ? 'btn-teal-primary text-white fw-bold' : 'btn-light text-muted'"
                                        @click="cheDoXemBieuDo = 'daily'">
                                        Theo Ngày
                                    </button>
                                    <button class="btn btn-sm rounded-pill font-11 px-2-5 py-1"
                                        :class="cheDoXemBieuDo === 'monthly' ? 'btn-teal-primary text-white fw-bold' : 'btn-light text-muted'"
                                        @click="cheDoXemBieuDo = 'monthly'">
                                        Theo Tháng
                                    </button>
                                </div>
                                <button class="btn btn-sm btn-light border rounded-pill px-3 py-1 font-11 fw-bold" @click="moModalChiTiet('bookings')">
                                    <i class="bx bx-list-ul me-1"></i>Xem Chi Tiết ↗
                                </button>
                            </div>
                        </div>

                        <!-- Bar & Area SVG Timeline Chart -->
                        <div class="position-relative my-3" style="min-height: 220px;">
                            <div v-if="hienThiTimeline.length === 0" class="text-center py-5 text-muted font-12">
                                <i class="bx bx-line-chart font-32 d-block mb-2 text-teal-primary"></i>
                                Không có dữ liệu đơn hàng trong khoảng thời gian đã chọn.
                            </div>
                            <div v-else>
                                <!-- Interactive SVG Chart -->
                                <svg width="100%" height="190" viewBox="0 0 760 190" preserveAspectRatio="none">
                                    <!-- Horizontal Grid lines -->
                                    <line x1="0" y1="30" x2="760" y2="30" stroke="#F1F5F9" stroke-width="1" />
                                    <line x1="0" y1="80" x2="760" y2="80" stroke="#F1F5F9" stroke-width="1" />
                                    <line x1="0" y1="130" x2="760" y2="130" stroke="#F1F5F9" stroke-width="1" />
                                    <line x1="0" y1="175" x2="760" y2="175" stroke="#E2E8F0" stroke-width="1" />

                                    <!-- Render Real Bars for each point -->
                                    <g v-for="(diem, chiSo) in hienThiTimeline" :key="chiSo" class="cursor-pointer" @click="moModalChiTiet('bookings')">
                                        <!-- Bar Background -->
                                        <rect 
                                            :x="tinhToaDoXCot(chiSo, hienThiTimeline.length)" 
                                            :y="bieuDoSanSang ? tinhToaDoYCot(diem.revenue) : 175" 
                                            :width="tinhChieuRongCot(hienThiTimeline.length)" 
                                            :height="bieuDoSanSang ? tinhChieuCaoCot(diem.revenue) : 0" 
                                            rx="4" 
                                            fill="#0F766E"
                                            class="bar-rect"
                                            :style="{ transitionDelay: (chiSo * 18) + 'ms' }"
                                        >
                                            <title>{{ diem.label || diem.month }}: {{ dinhDangVND(diem.revenue) }} ({{ diem.orders }} đơn - {{ diem.tourists || 0 }} khách)</title>
                                        </rect>
                                        <!-- Top Accent line on bar -->
                                        <rect 
                                            :x="tinhToaDoXCot(chiSo, hienThiTimeline.length)" 
                                            :y="bieuDoSanSang ? tinhToaDoYCot(diem.revenue) : 175" 
                                            :width="tinhChieuRongCot(hienThiTimeline.length)" 
                                            :height="bieuDoSanSang ? 3 : 0" 
                                            rx="1.5" 
                                            fill="#14B8A6"
                                            class="bar-rect"
                                            :style="{ transitionDelay: (chiSo * 18) + 'ms' }"
                                        />
                                    </g>
                                </svg>

                                <!-- X-Axis Labels Row (Xoay chéo -45 độ cho dễ đọc) -->
                                <div class="chart-x-axis-diagonal d-flex justify-content-between align-items-start px-2 pt-2 pb-4 border-top">
                                    <span v-for="(diem, chiSo) in hienThiTimeline" :key="chiSo" class="chart-x-label-diagonal text-muted fw-semibold">
                                        {{ diem.label || diem.month }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Notification Banner at Bottom of Chart -->
                    <div class="p-2-5 rounded-3 bg-light border d-flex justify-content-between align-items-center mt-3">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bx bx-check-shield text-teal-primary font-18"></i>
                            <span class="font-11 text-dark">
                                Dòng tiền thanh toán đối soát qua cổng ngân hàng & ví điện tử đạt chuẩn bảo mật T+3.
                            </span>
                        </div>
                        <span class="font-11 fw-bold text-teal-primary cursor-pointer" @click="moModalChiTiet('bookings')">
                            Xem {{ kpi.don_dat_thanh_cong || 0 }} đơn thành công &rarr;
                        </span>
                    </div>
                </div>
            </div>

            <!-- CƠ CẤU TRẠNG THÁI ĐƠN HÀNG (SVG DONUT CHART) -->
            <div class="col-12 col-xl-4">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <h5 class="fw-bold text-dark mb-0 font-16">Cơ Cấu Trạng Thái Đơn</h5>
                            <button class="btn btn-sm btn-link text-teal-primary text-decoration-none font-11 p-0 fw-bold"
                                @click="moModalChiTiet('bookings')">
                                Chi tiết ↗
                            </button>
                        </div>
                        <p class="font-11 text-muted mb-3">
                            Tỷ trọng đơn đặt chỗ phân bổ theo chu kỳ
                        </p>

                        <!-- Circular Donut SVG Chart for Booking Status -->
                        <div class="position-relative d-flex align-items-center justify-content-center my-3 cursor-pointer"
                            @click="moModalChiTiet('bookings')">
                            <svg width="180" height="180" viewBox="0 0 180 180">
                                <circle cx="90" cy="90" r="62" fill="none" stroke="#F1F5F9" stroke-width="20" />
                                <circle 
                                    v-for="(tt, chiSo) in phanBoTrangThaiDon" 
                                    :key="chiSo" 
                                    cx="90" 
                                    cy="90" 
                                    r="62" 
                                    fill="none" 
                                    :stroke="tt.color" 
                                    stroke-width="20" 
                                    class="donut-segment"
                                    :stroke-dasharray="tinhNetDutDonut(bieuDoSanSang ? tt.pct : 0)" 
                                    :stroke-dashoffset="bieuDoSanSang ? tinhDoLechDonut(chiSo) : 0" 
                                    :style="{ transitionDelay: (chiSo * 60) + 'ms' }"
                                    transform="rotate(-90 90 90)"
                                />
                            </svg>
                            <div class="position-absolute text-center">
                                <span class="font-22 fw-bold text-dark d-block">{{ kpi.tong_don_hang || 0 }}</span>
                                <span class="font-10 text-muted text-uppercase tracking-wider">Đơn Hàng</span>
                            </div>
                        </div>

                        <!-- Legend Items List -->
                        <div class="d-flex flex-column gap-2 mt-3">
                            <div 
                                v-for="(tt, chiSo) in phanBoTrangThaiDon" 
                                :key="chiSo" 
                                class="d-flex justify-content-between align-items-center font-12 cursor-pointer p-1-5 rounded-2 hover-bg-light"
                                @click="moModalChiTiet('bookings')"
                            >
                                <div class="d-flex align-items-center gap-2">
                                    <span class="legend-dot" :style="{ backgroundColor: tt.color }"></span>
                                    <span class="text-dark fw-medium">{{ tt.label }}</span>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <span class="fw-bold font-mono text-dark">{{ tt.count }} đơn</span>
                                    <span class="badge rounded-pill font-10" :style="{ backgroundColor: '#F1F5F9', color: tt.color }">{{ tt.pct }}%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 4. CỤM BIỂU ĐỒ 2: KÊNH THANH TOÁN & PHÂN BỔ ĐÁNH GIÁ (HISTOGRAM & DONUT) -->
        <div class="row g-4 mb-4">
            <!-- Phương thức thanh toán (Donut Chart) -->
            <div class="col-12 col-xl-4">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <h5 class="fw-bold text-dark mb-0 font-16">Phương Thức Thanh Toán</h5>
                            <span class="badge rounded-pill bg-light text-muted font-10">Cổng Đối Soát</span>
                        </div>
                        <p class="font-11 text-muted mb-3">
                            Phân bổ dòng tiền theo hình thức giao dịch từ <code>lich_su_giao_dichs</code>
                        </p>

                        <!-- Circular Donut SVG Chart for Payment Methods -->
                        <div class="position-relative d-flex align-items-center justify-content-center my-3">
                            <svg width="180" height="180" viewBox="0 0 180 180">
                                <circle cx="90" cy="90" r="62" fill="none" stroke="#F1F5F9" stroke-width="20" />
                                <circle 
                                    v-for="(pt, chiSo) in phanBoKenhThanhToan" 
                                    :key="chiSo" 
                                    cx="90" 
                                    cy="90" 
                                    r="62" 
                                    fill="none" 
                                    :stroke="pt.color" 
                                    stroke-width="20" 
                                    class="donut-segment"
                                    :stroke-dasharray="tinhNetDutDonutThanhToan(bieuDoSanSang ? pt.pct : 0)" 
                                    :stroke-dashoffset="bieuDoSanSang ? tinhDoLechDonutThanhToan(chiSo) : 0" 
                                    :style="{ transitionDelay: (chiSo * 60) + 'ms' }"
                                    transform="rotate(-90 90 90)"
                                />
                            </svg>
                            <div class="position-absolute text-center">
                                <span class="font-16 fw-bold text-dark d-block">{{ dinhDangVND(kpi.tong_doanh_thu || 0) }}</span>
                                <span class="font-10 text-muted text-uppercase tracking-wider">Tổng Thu</span>
                            </div>
                        </div>

                        <!-- Legend Items List -->
                        <div class="d-flex flex-column gap-2 mt-3">
                            <div 
                                v-for="(pt, chiSo) in phanBoKenhThanhToan" 
                                :key="chiSo" 
                                class="d-flex justify-content-between align-items-center font-12 p-1-5 rounded-2 hover-bg-light"
                            >
                                <div class="d-flex align-items-center gap-2">
                                    <span class="legend-dot" :style="{ backgroundColor: pt.color }"></span>
                                    <span class="text-dark fw-medium">{{ pt.label }}</span>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <span class="fw-bold font-mono text-dark">{{ pt.count }} GD</span>
                                    <span class="badge rounded-pill font-10" :style="{ backgroundColor: '#F1F5F9', color: pt.color }">{{ pt.pct }}%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Phân Bổ Mức Độ Hài Lòng Khách Hàng (Biểu Đồ Donut & Thanh Sao CSAT) -->
            <div class="col-12 col-xl-4">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <h5 class="fw-bold text-dark mb-0 font-16">Chỉ Số Hài Lòng (CSAT)</h5>
                            <span class="badge rounded-pill bg-warning-subtle text-dark font-10 fw-bold">
                                {{ kpi.danh_gia_tb || '5.0' }} / 5.0 ★
                            </span>
                        </div>
                        <p class="font-11 text-muted mb-2">
                            Biểu đồ phân bổ tỷ lệ đánh giá từ 1 đến 5 sao của du khách
                        </p>

                        <!-- Biểu đồ Donut CSAT Rating Chart -->
                        <div class="position-relative d-flex align-items-center justify-content-center my-2">
                            <svg width="170" height="170" viewBox="0 0 170 170">
                                <circle cx="85" cy="85" r="58" fill="none" stroke="#F1F5F9" stroke-width="18" />
                                <circle 
                                    v-for="(dg, chiSo) in phanBoDanhGia" 
                                    :key="dg.star" 
                                    cx="85" 
                                    cy="85" 
                                    r="58" 
                                    fill="none" 
                                    :stroke="layMauSao(dg.star)" 
                                    stroke-width="18" 
                                    class="donut-segment"
                                    :stroke-dasharray="tinhNetDutDonutDanhGia(bieuDoSanSang ? dg.pct : 0)" 
                                    :stroke-dashoffset="bieuDoSanSang ? tinhDoLechDonutDanhGia(chiSo) : 0" 
                                    :style="{ transitionDelay: (chiSo * 60) + 'ms' }"
                                    transform="rotate(-90 85 85)"
                                />
                            </svg>
                            <div class="position-absolute text-center">
                                <div class="font-26 fw-bold text-dark lh-1">{{ kpi.danh_gia_tb || '5.0' }}</div>
                                <div class="font-11 text-warning my-0-5">★★★★★</div>
                                <span class="badge rounded-pill bg-light text-muted font-9 text-uppercase tracking-wider">CSAT Score</span>
                            </div>
                        </div>

                        <!-- Mini Banner Đánh Giá CSAT -->
                        <div class="p-2 px-2-5 rounded-3 bg-light mb-2-5 d-flex align-items-center justify-content-between">
                            <div class="d-flex align-items-center gap-1-5">
                                <i class="bx bxs-badge-check text-success font-16"></i>
                                <span class="font-11 fw-bold text-dark">Chất Lượng Vận Hành Tốt</span>
                            </div>
                            <span class="badge rounded-pill bg-teal-subtle text-teal-primary font-10 fw-bold">
                                {{ tiLeHaiLongCSAT }}% Hài Lòng
                            </span>
                        </div>

                        <!-- Star Rating Bars (Histogram trực quan) -->
                        <div class="d-flex flex-column gap-1-5">
                            <div v-for="dg in phanBoDanhGia" :key="dg.star" class="d-flex align-items-center justify-content-between font-11 p-1 px-1-5 rounded-2 hover-bg-light">
                                <div class="d-flex align-items-center gap-1-5" style="width: 52px;">
                                    <span class="legend-dot" :style="{ backgroundColor: layMauSao(dg.star) }"></span>
                                    <strong class="text-dark">{{ dg.star }} ★</strong>
                                </div>
                                <div class="progress flex-grow-1 mx-2 rounded-pill" style="height: 7px; background-color: #F1F5F9;">
                                    <div class="progress-bar rounded-pill" 
                                        :style="{ width: (bieuDoSanSang ? dg.pct : 0) + '%', backgroundColor: layMauSao(dg.star), transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }">
                                    </div>
                                </div>
                                <span class="fw-bold text-dark font-mono text-end" style="width: 58px;">
                                    {{ dg.count }} <small class="text-muted">({{ dg.pct }}%)</small>
                                </span>
                            </div>
                        </div>
                    </div>

                    <div class="mt-3 pt-2 border-top font-11 text-muted d-flex justify-content-between align-items-center">
                        <span>Tổng số nhận xét: <strong>{{ kpi.tong_danh_gia || 0 }} lượt</strong></span>
                        <span class="text-teal-primary fw-bold">100% người dùng thật</span>
                    </div>
                </div>
            </div>

            <!-- Top Tour Hiệu Quả & Tỷ Lệ Lấp Đầy (Biểu Đồ Cột Ngang & Thị Phần Donut) -->
            <div class="col-12 col-xl-4">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <h5 class="fw-bold text-dark mb-0 font-16">Xếp Hạng Tour Bán Chạy</h5>
                            <!-- Switcher Chế Độ Biểu Đồ (Cột vs Tròn) -->
                            <div class="btn-group btn-group-sm rounded-pill p-0-5 border bg-light shadow-xs" role="group">
                                <button type="button" class="btn btn-xs rounded-pill font-10 px-2 py-0-5 fw-bold transition-all"
                                    :class="cheDoXemTopTour === 'cot' ? 'btn-teal-primary text-white shadow-xs' : 'text-muted'"
                                    @click="doiCheDoTopTour('cot')">
                                    <i class="bx bx-bar-chart-alt-2"></i> Cột
                                </button>
                                <button type="button" class="btn btn-xs rounded-pill font-10 px-2 py-0-5 fw-bold transition-all"
                                    :class="cheDoXemTopTour === 'tron' ? 'btn-teal-primary text-white shadow-xs' : 'text-muted'"
                                    @click="doiCheDoTopTour('tron')">
                                    <i class="bx bx-pie-chart-alt-2"></i> Tròn
                                </button>
                            </div>
                        </div>
                        <p class="font-11 text-muted mb-2">
                            Biểu đồ so sánh doanh thu và tỷ lệ lấp đầy các tour
                        </p>

                        <!-- Chế độ 1: Biểu đồ Cột Ngang So Sánh Doanh Thu (Horizontal Bar Chart) -->
                        <div v-if="cheDoXemTopTour === 'cot'" class="d-flex flex-column gap-2-5 my-2">
                            <div v-for="(tour, chiSo) in tiTrongDoanhThuTour" :key="tour.ma_tour || chiSo" class="p-2 rounded-3 border bg-light bg-opacity-50">
                                <div class="d-flex justify-content-between align-items-center mb-1">
                                    <div class="d-flex align-items-center gap-1-5 text-truncate" style="max-width: 200px;">
                                        <span class="badge rounded-circle font-10 p-0 d-flex align-items-center justify-content-center text-white"
                                            :style="{ backgroundColor: tour.mauSac, width: '18px', height: '18px', minWidth: '18px' }">
                                            {{ chiSo + 1 }}
                                        </span>
                                        <span class="text-dark fw-bold font-12 text-truncate" :title="tour.ten_tour">{{ tour.ten_tour }}</span>
                                    </div>
                                    <span class="fw-bold font-mono font-12" :style="{ color: tour.mauSac }">{{ dinhDangVND(tour.doanh_thu) }}</span>
                                </div>
                                <div class="progress rounded-pill my-1" style="height: 8px; background-color: #E2E8F0;">
                                    <div class="progress-bar rounded-pill"
                                        :style="{ width: (bieuDoSanSang ? ((Number(tour.doanh_thu || 0) / doanhThuTourCaoNhat) * 100) : 0) + '%', backgroundColor: tour.mauSac, transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }">
                                    </div>
                                </div>
                                <div class="d-flex justify-content-between align-items-center font-10 text-muted">
                                    <span>Đã bán: <strong class="text-dark">{{ tour.so_cho_da_ban }} / {{ tour.tong_so_cho }} chỗ</strong></span>
                                    <span class="badge bg-white text-dark border font-9 px-1-5 py-0-5">Lấp đầy: {{ tour.ti_le_lap_day }}%</span>
                                </div>
                            </div>
                        </div>

                        <!-- Chế độ 2: Biểu đồ Donut Thị Phần Doanh Thu (Tour Revenue Share) -->
                        <div v-else class="my-2">
                            <div class="position-relative d-flex align-items-center justify-content-center my-2">
                                <svg width="170" height="170" viewBox="0 0 170 170">
                                    <circle cx="85" cy="85" r="58" fill="none" stroke="#F1F5F9" stroke-width="18" />
                                    <circle 
                                        v-for="(tour, chiSo) in tiTrongDoanhThuTour" 
                                        :key="tour.ma_tour || chiSo" 
                                        cx="85" 
                                        cy="85" 
                                        r="58" 
                                        fill="none" 
                                        :stroke="tour.mauSac" 
                                        stroke-width="18" 
                                        class="donut-segment"
                                        :stroke-dasharray="tinhNetDutDonutTour(bieuDoSanSang ? tour.phanTram : 0)" 
                                        :stroke-dashoffset="bieuDoSanSang ? tinhDoLechDonutTour(chiSo) : 0" 
                                        :style="{ transitionDelay: (chiSo * 60) + 'ms' }"
                                        transform="rotate(-90 85 85)"
                                    />
                                </svg>
                                <div class="position-absolute text-center">
                                    <span class="font-14 fw-bold text-dark d-block">{{ dinhDangVND(tongDoanhThuTopTour) }}</span>
                                    <span class="font-9 text-muted text-uppercase tracking-wider">Top 4 Tour</span>
                                </div>
                            </div>
                            <div class="d-flex flex-column gap-1">
                                <div v-for="tour in tiTrongDoanhThuTour" :key="tour.ma_tour" class="d-flex justify-content-between align-items-center font-11 p-1 rounded-2 hover-bg-light">
                                    <div class="d-flex align-items-center gap-1-5 text-truncate" style="max-width: 190px;">
                                        <span class="legend-dot" :style="{ backgroundColor: tour.mauSac }"></span>
                                        <span class="text-dark fw-medium text-truncate">{{ tour.ten_tour }}</span>
                                    </div>
                                    <div class="d-flex align-items-center gap-1-5">
                                        <span class="fw-bold font-mono text-dark">{{ dinhDangVND(tour.doanh_thu) }}</span>
                                        <span class="badge rounded-pill font-9" :style="{ backgroundColor: '#F1F5F9', color: tour.mauSac }">{{ tour.phanTram }}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="mt-3 pt-2 border-top text-center">
                        <button class="btn btn-sm btn-light border rounded-pill w-100 font-11 fw-bold text-teal-primary"
                            @click="moModalChiTiet('tours')">
                            Xem Bảng Hiệu Suất Toàn Bộ {{ danhSachTourHangDau.length }} Tour
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 5. BẢNG HIỆU SUẤT KINH DOANH CHI TIẾT TỪNG TOUR -->
        <div class="card border-0 shadow-xs rounded-4 p-4 bg-white mb-4">
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div>
                    <h5 class="fw-bold text-dark mb-0 font-16">Bảng Hiệu Suất Tour Kinh Doanh & Tỷ Lệ Lấp Đầy</h5>
                    <p class="font-11 text-muted mb-0 mt-1">
                        Tổng hợp số liệu từ các đơn đặt tour thực tế đã xác nhận và hoàn thành
                    </p>
                </div>
                <div class="d-flex align-items-center gap-2">
                    <span class="badge rounded-pill bg-light text-dark border font-11 px-3 py-1-5">
                        {{ danhSachTourHangDau.length }} Chương Trình Tour
                    </span>
                </div>
            </div>

            <div class="table-responsive">
                <table class="table table-hover align-middle mb-0 font-12">
                    <thead class="table-light text-uppercase font-10 text-muted">
                        <tr>
                            <th style="width: 50px;">#</th>
                            <th>Tên Tour & Hình Ảnh</th>
                            <th>Giá Niêm Yết</th>
                            <th>Số Chỗ Đã Bán</th>
                            <th>Tỷ Lệ Lấp Đầy</th>
                            <th>Tổng Doanh Thu</th>
                            <th>Đánh Giá</th>
                            <th class="text-center" style="width: 100px;">Thao Tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-if="danhSachTourHangDau.length === 0">
                            <td colspan="8" class="text-center py-4 text-muted">
                                Không có tour nào được tìm thấy.
                            </td>
                        </tr>
                        <tr v-for="(tour, chiSo) in danhSachTourHangDau" :key="tour.ma_tour || chiSo">
                            <td class="fw-bold text-muted">{{ chiSo + 1 }}</td>
                            <td>
                                <div class="d-flex align-items-center gap-2-5">
                                    <img :src="tour.hinh_anh || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b'" 
                                        class="rounded-3 object-fit-cover shadow-xs" 
                                        style="width: 44px; height: 44px; min-width: 44px;" 
                                        alt="tour" />
                                    <div>
                                        <div class="fw-bold text-dark font-13">{{ tour.ten_tour }}</div>
                                        <div class="font-10 text-muted">Mã tour: #{{ tour.ma_tour }} • {{ tour.so_don || 0 }} đơn đặt</div>
                                    </div>
                                </div>
                            </td>
                            <td class="fw-bold text-dark font-mono">{{ dinhDangVND(tour.gia_nguoi_lon) }}</td>
                            <td>
                                <span class="fw-bold text-teal-primary">{{ tour.so_cho_da_ban }}</span>
                                <span class="text-muted font-11"> / {{ tour.tong_so_cho }} chỗ</span>
                            </td>
                            <td>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="progress rounded-pill flex-grow-1" style="height: 6px; width: 80px;">
                                        <div class="progress-bar rounded-pill"
                                            :class="tour.ti_le_lap_day >= 80 ? 'bg-success' : (tour.ti_le_lap_day >= 50 ? 'bg-teal-primary' : 'bg-warning')"
                                            :style="{ width: (bieuDoSanSang ? tour.ti_le_lap_day : 0) + '%', transition: 'width 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }">
                                        </div>
                                    </div>
                                    <span class="font-11 fw-bold text-dark font-mono">{{ tour.ti_le_lap_day }}%</span>
                                </div>
                            </td>
                            <td class="fw-bold text-success font-mono">{{ dinhDangVND(tour.doanh_thu) }}</td>
                            <td>
                                <span class="badge rounded-pill bg-warning-subtle text-dark font-11 fw-bold">
                                    ⭐ {{ tour.danh_gia_tb }} ({{ tour.tong_danh_gia || 0 }})
                                </span>
                            </td>
                            <td class="text-center">
                                <router-link to="/doitac/tour-du-lich" class="btn btn-sm btn-light border rounded-pill font-11 fw-semibold px-2-5 py-1">
                                    Chi Tiết
                                </router-link>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- 6. PHẢN HỒI & ĐÁNH GIÁ THỰC TẾ GẦN ĐÂY CỦA KHÁCH HÀNG -->
        <div class="card border-0 shadow-xs rounded-4 p-4 bg-white mb-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h5 class="fw-bold text-dark mb-0 font-16">Đánh Giá & Phản Hồi Gần Đây Của Du Khách</h5>
                    <p class="font-11 text-muted mb-0 mt-1">
                        Ý kiến thực tế từ khách hàng sau khi hoàn thành tour du lịch
                    </p>
                </div>
                <router-link to="/doitac/danh-gia" class="btn btn-sm btn-outline-teal rounded-pill font-11 fw-bold px-3">
                    Xem Quản Lý Đánh Giá &rarr;
                </router-link>
            </div>

            <div class="row g-3">
                <div v-if="danhSachDanhGia.length === 0" class="col-12 text-center py-4 text-muted font-12">
                    Chưa có đánh giá nào cho các tour của đối tác trong khoảng thời gian này.
                </div>
                <div v-for="(dg, chiSo) in danhSachDanhGia" :key="dg.ma_danh_gia || chiSo" class="col-12 col-md-6 col-xl-3">
                    <div class="p-3 rounded-4 bg-light border h-100 d-flex flex-column justify-content-between review-card">
                        <div>
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <div class="d-flex align-items-center gap-2">
                                    <div class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold font-11 bg-teal-primary"
                                        style="width: 32px; height: 32px;">
                                        {{ (dg.ten_khach || 'KH').substring(0, 2).toUpperCase() }}
                                    </div>
                                    <div>
                                        <div class="fw-bold text-dark font-12 lh-1 mb-0-5">{{ dg.ten_khach || 'Khách Du Lịch' }}</div>
                                        <div class="font-10 text-muted">{{ dg.created_at ? new Date(dg.created_at).toLocaleDateString('vi-VN') : 'Gần đây' }}</div>
                                    </div>
                                </div>
                                <span class="badge rounded-pill bg-warning-subtle text-dark font-10 fw-bold">
                                    {{ dg.so_sao }} ★
                                </span>
                            </div>
                            <p class="font-11 text-dark mb-2 review-content">
                                "{{ dg.noi_dung || 'Trải nghiệm tour rất tuyệt vời, hướng dẫn viên chuyên nghiệp!' }}"
                            </p>
                        </div>
                        <div class="pt-2 border-top font-10 text-muted text-truncate">
                            <i class="bx bx-map-pin me-1 text-teal-primary"></i>{{ dg.ten_tour }}
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- MODAL CHI TIẾT: ĐƠN ĐẶT TOUR -->
        <div v-if="modalChiTiet === 'bookings'" class="modal-backdrop-custom d-flex align-items-center justify-content-center">
            <div class="modal-dialog-custom bg-white rounded-4 shadow-lg p-4" style="max-width: 900px; width: 94%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center bg-teal-subtle" style="width: 36px; height: 36px;">
                            <i class="bx bx-receipt font-20 text-teal-primary"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Danh Sách Đơn Đặt Tour Chi Tiết</h5>
                            <p class="text-muted font-11 mb-0">Tất cả đơn hàng của đối tác theo bộ lọc thời gian hiện tại</p>
                        </div>
                    </div>
                    <button class="btn btn-light btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
                        style="width: 30px; height: 30px;" @click="dongModalChiTiet">
                        <i class="bx bx-x font-20 text-muted"></i>
                    </button>
                </div>

                <!-- Modal Filter & Search Bar -->
                <div class="row g-2 mb-3">
                    <div class="col-md-8">
                        <div class="input-group input-group-sm">
                            <span class="input-group-text bg-light border-end-0"><i class="bx bx-search text-muted"></i></span>
                            <input type="text" class="form-control font-12 bg-light border-start-0 shadow-none" 
                                placeholder="Tìm theo mã đơn hàng, tên khách, số điện thoại..." v-model="tuKhoaTimKiem" />
                        </div>
                    </div>
                    <div class="col-md-4">
                        <select class="form-select form-select-sm font-12 shadow-none" v-model="locTrangThaiModal">
                            <option value="tat_ca">Tất cả trạng thái</option>
                            <option value="hoan_thanh">Đã hoàn thành</option>
                            <option value="da_xac_nhan">Đã xác nhận</option>
                            <option value="cho_xac_nhan">Chờ duyệt</option>
                            <option value="da_huy">Đã hủy</option>
                        </select>
                    </div>
                </div>

                <!-- Table inside Modal -->
                <div class="table-responsive" style="max-height: 420px; overflow-y: auto;">
                    <table class="table table-hover align-middle mb-0 font-11">
                        <thead class="table-light text-uppercase font-10 text-muted sticky-top">
                            <tr>
                                <th>Mã Đơn</th>
                                <th>Khách Hàng</th>
                                <th>Tour Đã Đặt</th>
                                <th>Khởi Hành</th>
                                <th>Số Khách</th>
                                <th>Thành Tiền</th>
                                <th>Trạng Thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-if="donHangLocTheoModal.length === 0">
                                <td colspan="7" class="text-center py-4 text-muted">Không tìm thấy đơn hàng phù hợp.</td>
                            </tr>
                            <tr v-for="dh in donHangLocTheoModal" :key="dh.ma_dat_tour">
                                <td class="fw-bold font-mono text-dark">{{ dh.ma_dat_tour }}</td>
                                <td>
                                    <div class="fw-semibold text-dark">{{ dh.ten_khach_hang || 'Khách Du Lịch' }}</div>
                                    <div class="text-muted font-10">{{ dh.sdt_khach_hang || 'N/A' }}</div>
                                </td>
                                <td>
                                    <div class="text-truncate fw-medium" style="max-width: 220px;">{{ dh.ten_tour }}</div>
                                </td>
                                <td class="text-muted">{{ dh.ngay_khoi_hanh || 'N/A' }}</td>
                                <td class="fw-bold text-center">{{ dh.so_nguoi }}</td>
                                <td class="fw-bold text-success font-mono">{{ dinhDangVND(dh.thanh_tien) }}</td>
                                <td>
                                    <span class="badge rounded-pill font-10" :class="layClassTrangThai(dh.trang_thai)">
                                        {{ layNhanTrangThai(dh.trang_thai) }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-3 border-top mt-3">
                    <span class="font-11 text-muted">Hiển thị <strong>{{ donHangLocTheoModal.length }}</strong> đơn hàng</span>
                    <button class="btn btn-light btn-sm rounded-pill font-11 fw-bold px-3" @click="dongModalChiTiet">Đóng</button>
                </div>
            </div>
        </div>

        <!-- MODAL CHI TIẾT: XẾP HẠNG TOURS -->
        <div v-if="modalChiTiet === 'tours'" class="modal-backdrop-custom d-flex align-items-center justify-content-center">
            <div class="modal-dialog-custom bg-white rounded-4 shadow-lg p-4" style="max-width: 820px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center bg-warning-subtle" style="width: 36px; height: 36px;">
                            <i class="bx bx-trophy font-20 text-warning"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Hiệu Suất & Xếp Hạng Tour</h5>
                            <p class="text-muted font-11 mb-0">Bảng theo dõi tỷ lệ lấp đầy chỗ và doanh thu từng chương trình</p>
                        </div>
                    </div>
                    <button class="btn btn-light btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
                        style="width: 30px; height: 30px;" @click="dongModalChiTiet">
                        <i class="bx bx-x font-20 text-muted"></i>
                    </button>
                </div>

                <div class="table-responsive" style="max-height: 420px; overflow-y: auto;">
                    <table class="table table-hover align-middle mb-0 font-11">
                        <thead class="table-light text-uppercase font-10 text-muted sticky-top">
                            <tr>
                                <th>#</th>
                                <th>Tên Tour</th>
                                <th>Giá Niêm Yết</th>
                                <th>Số Chỗ Đã Bán</th>
                                <th>Tỷ Lệ Lấp Đầy</th>
                                <th>Doanh Thu</th>
                                <th>Đánh Giá</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(tour, chiSo) in danhSachTourHangDau" :key="tour.ma_tour || chiSo">
                                <td class="fw-bold text-muted">{{ chiSo + 1 }}</td>
                                <td class="fw-bold text-dark">{{ tour.ten_tour }}</td>
                                <td class="font-mono">{{ dinhDangVND(tour.gia_nguoi_lon) }}</td>
                                <td>{{ tour.so_cho_da_ban }} / {{ tour.tong_so_cho }}</td>
                                <td>
                                    <span class="badge rounded-pill bg-teal-subtle text-teal-primary font-10 fw-bold">
                                        {{ tour.ti_le_lap_day }}%
                                    </span>
                                </td>
                                <td class="fw-bold text-success font-mono">{{ dinhDangVND(tour.doanh_thu) }}</td>
                                <td>⭐ {{ tour.danh_gia_tb }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="text-end pt-3 border-top mt-3">
                    <button class="btn btn-teal-gradient btn-sm rounded-pill font-11 fw-bold px-4 text-white" @click="dongModalChiTiet">Đã Hiểu</button>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import api from '@/axios';
import ThoiTietWidget from '@/components/ThoiTiet/index.vue';

export default {
    name: 'ThongKeDoiTac',
    components: {
        ThoiTietWidget,
    },
    data() {
        return {
            dangTai: false,
            bieuDoSanSang: false,
            kyThoiGianDangChon: 'month',
            tuNgay: '',
            denNgay: '',
            cheDoXemBieuDo: 'daily',
            hienThoiTiet: false,
            doiTac: {
                ma_doi_tac: null,
                ten_cong_ty: ''
            },
            kpi: {
                tong_doanh_thu: 0,
                tong_don_hang: 0,
                don_dat_thanh_cong: 0,
                don_cho_duyet: 0,
                don_da_huy: 0,
                tong_so_khach: 0,
                ti_le_chuyen_doi: 0,
                ti_le_huy: 0,
                danh_gia_tb: 5.0,
                tong_danh_gia: 0,
                tong_tour_mo_ban: 0,
                doanh_thu_da_quyet_toan: 0,
                doanh_thu_cho_quyet_toan: 0,
            },
            duLieuDoanhThuTheoNgay: [],
            duLieuDoanhThuTheoThang: [],
            phanBoTrangThaiDon: [],
            phanBoKenhThanhToan: [],
            danhSachTourHangDau: [],
            phanBoDanhGia: [],
            danhSachDanhGia: [],
            danhSachDonHang: [],
            modalChiTiet: null,
            tuKhoaTimKiem: '',
            locTrangThaiModal: 'tat_ca',
            cheDoXemTopTour: 'cot',
        };
    },
    computed: {
        doanhThuTourCaoNhat() {
            const danhSach = this.danhSachTourHangDau.slice(0, 4);
            if (!danhSach || danhSach.length === 0) return 1000000;
            const giaTriMax = Math.max(...danhSach.map(t => Number(t.doanh_thu) || 0));
            return giaTriMax > 0 ? giaTriMax : 1000000;
        },
        tongDoanhThuTopTour() {
            const danhSach = this.danhSachTourHangDau.slice(0, 4);
            return danhSach.reduce((tong, t) => tong + (Number(t.doanh_thu) || 0), 0);
        },
        tiTrongDoanhThuTour() {
            const danhSach = this.danhSachTourHangDau.slice(0, 4);
            const tongCong = this.tongDoanhThuTopTour;
            const bangMau = ['#0D9488', '#0284C7', '#F59E0B', '#8B5CF6'];
            return danhSach.map((t, chiSo) => {
                const doanhThu = Number(t.doanh_thu) || 0;
                const phanTram = tongCong > 0 ? Math.round((doanhThu / tongCong) * 100) : 0;
                return {
                    ...t,
                    mauSac: bangMau[chiSo % bangMau.length],
                    phanTram: phanTram
                };
            });
        },
        nhanMocThoiGian() {
            if (this.kyThoiGianDangChon === 'today') return 'Hôm nay';
            if (this.kyThoiGianDangChon === '7days' || this.kyThoiGianDangChon === '7d') return '7 ngày qua';
            if (this.kyThoiGianDangChon === 'month') return 'Tháng này';
            if (this.kyThoiGianDangChon === 'quarter') return 'Quý này';
            if (this.kyThoiGianDangChon === 'custom' && this.tuNgay && this.denNgay) {
                return `${this.tuNgay} → ${this.denNgay}`;
            }
            return 'Toàn bộ thời gian';
        },
        hienThiTimeline() {
            if (this.cheDoXemBieuDo === 'monthly') {
                return this.duLieuDoanhThuTheoThang || [];
            }
            return this.duLieuDoanhThuTheoNgay || [];
        },
        doanhThuBieuDoCaoNhat() {
            const danhSach = this.hienThiTimeline;
            if (!danhSach || danhSach.length === 0) return 1000000;
            const giaTriMax = Math.max(...danhSach.map(p => p.revenue || 0));
            return giaTriMax > 0 ? giaTriMax : 1000000;
        },
        tiLeHaiLongCSAT() {
            const muc5Sao = this.phanBoDanhGia.find(r => r.star === 5)?.pct || 0;
            const muc4Sao = this.phanBoDanhGia.find(r => r.star === 4)?.pct || 0;
            return Math.min(100, Math.round(muc5Sao + muc4Sao)) || 95;
        },
        donHangLocTheoModal() {
            let danhSach = this.danhSachDonHang || [];
            if (this.locTrangThaiModal !== 'tat_ca') {
                danhSach = danhSach.filter(dh => dh.trang_thai === this.locTrangThaiModal);
            }
            if (this.tuKhoaTimKiem.trim()) {
                const tuKhoa = this.tuKhoaTimKiem.toLowerCase().trim();
                danhSach = danhSach.filter(dh => 
                    (dh.ma_dat_tour && String(dh.ma_dat_tour).toLowerCase().includes(tuKhoa)) ||
                    (dh.ten_khach_hang && dh.ten_khach_hang.toLowerCase().includes(tuKhoa)) ||
                    (dh.sdt_khach_hang && dh.sdt_khach_hang.includes(tuKhoa)) ||
                    (dh.ten_tour && dh.ten_tour.toLowerCase().includes(tuKhoa))
                );
            }
            return danhSach;
        }
    },
    mounted() {
        this.taiDuLieu();
    },
    methods: {
        async taiDuLieu() {
            this.dangTai = true;
            this.bieuDoSanSang = false;
            try {
                const thamSo = {
                    period: this.kyThoiGianDangChon
                };
                if (this.kyThoiGianDangChon === 'custom' && this.tuNgay && this.denNgay) {
                    thamSo.date_from = this.tuNgay;
                    thamSo.date_to = this.denNgay;
                }

                const res = await api.get('/api/doi-tac/thong-ke/get-data', { params: thamSo });
                if (res.data?.status == 1 && res.data.data) {
                    const duLieu = res.data.data;
                    this.doiTac = duLieu.doi_tac || this.doiTac;
                    this.kpi = duLieu.kpi || this.kpi;
                    this.duLieuDoanhThuTheoNgay = duLieu.bieu_do_timeline || [];
                    this.duLieuDoanhThuTheoThang = duLieu.bieu_do_thang || [];
                    this.phanBoTrangThaiDon = duLieu.trang_thai_don || [];
                    this.phanBoKenhThanhToan = duLieu.kenh_thanh_toan || [];
                    this.danhSachTourHangDau = duLieu.top_tours || [];
                    this.phanBoDanhGia = duLieu.phan_bo_danh_gia || [];
                    this.danhSachDanhGia = duLieu.danh_gia_gan_day || [];
                    this.danhSachDonHang = duLieu.danh_sach_don_hang || [];
                }
            } catch (loi) {
                console.error('Lỗi khi tải dữ liệu thống kê đối tác:', loi);
            } finally {
                this.dangTai = false;
                this.$nextTick(() => {
                    setTimeout(() => {
                        this.bieuDoSanSang = true;
                    }, 50);
                });
            }
        },

        chonMocThoiGian(mocThoiGian) {
            this.kyThoiGianDangChon = mocThoiGian;
            this.tuNgay = '';
            this.denNgay = '';
            this.taiDuLieu();
        },

        apDungLocNgay() {
            if (!this.tuNgay || !this.denNgay) {
                this.$toast.warning('Vui lòng chọn cả ngày bắt đầu và ngày kết thúc.');
                return;
            }
            this.kyThoiGianDangChon = 'custom';
            this.taiDuLieu();
        },

        dinhDangVND(giaTri) {
            const soNguyen = Math.round(Number(giaTri) || 0);
            return soNguyen.toLocaleString('vi-VN') + ' đ';
        },

        // Hàm hỗ trợ biểu đồ cột SVG
        tinhChieuRongCot(tongSo) {
            if (tongSo <= 0) return 24;
            const chieuRong = Math.floor(660 / tongSo) - 10;
            return Math.max(12, Math.min(chieuRong, 42));
        },
        doiCheDoTopTour(cheDo) {
            if (this.cheDoXemTopTour === cheDo) return;
            this.cheDoXemTopTour = cheDo;
            this.bieuDoSanSang = false;
            this.$nextTick(() => {
                setTimeout(() => {
                    this.bieuDoSanSang = true;
                }, 35);
            });
        },
        tinhToaDoXCot(chiSo, tongSo) {
            if (tongSo <= 0) return 20;
            const buocNhay = 720 / tongSo;
            return 20 + chiSo * buocNhay + (buocNhay - this.tinhChieuRongCot(tongSo)) / 2;
        },
        tinhChieuCaoCot(doanhThu) {
            const chieuCao = (doanhThu / this.doanhThuBieuDoCaoNhat) * 140;
            return Math.max(6, Math.min(chieuCao, 140));
        },
        tinhToaDoYCot(doanhThu) {
            return 175 - this.tinhChieuCaoCot(doanhThu);
        },

        // Hàm hỗ trợ biểu đồ tròn Donut SVG (Trạng thái đơn)
        tinhNetDutDonut(phanTram) {
            const chuVi = 2 * Math.PI * 62; // ~389.56
            const doDaiNet = (phanTram / 100) * chuVi;
            return `${doDaiNet} ${chuVi - doDaiNet}`;
        },
        tinhDoLechDonut(chiSo) {
            const chuVi = 2 * Math.PI * 62;
            let tichLuy = 0;
            for (let i = 0; i < chiSo; i++) {
                tichLuy += (this.phanBoTrangThaiDon[i]?.pct || 0);
            }
            return -((tichLuy / 100) * chuVi);
        },

        // Hàm hỗ trợ biểu đồ tròn Donut SVG (Kênh thanh toán)
        tinhNetDutDonutThanhToan(phanTram) {
            const chuVi = 2 * Math.PI * 62;
            const doDaiNet = (phanTram / 100) * chuVi;
            return `${doDaiNet} ${chuVi - doDaiNet}`;
        },
        tinhDoLechDonutThanhToan(chiSo) {
            const chuVi = 2 * Math.PI * 62;
            let tichLuy = 0;
            for (let i = 0; i < chiSo; i++) {
                tichLuy += (this.phanBoKenhThanhToan[i]?.pct || 0);
            }
            return -((tichLuy / 100) * chuVi);
        },

        // Màu sắc phân bổ đánh giá sao (CSAT)
        layMauSao(soSao) {
            const banDo = {
                5: '#F59E0B',
                4: '#10B981',
                3: '#06B6D4',
                2: '#F97316',
                1: '#EF4444'
            };
            return banDo[soSao] || '#94A3B8';
        },

        // Hàm hỗ trợ biểu đồ tròn Donut SVG (Đánh giá sao CSAT)
        tinhNetDutDonutDanhGia(phanTram) {
            const chuVi = 2 * Math.PI * 58; // ~364.42
            const doDaiNet = (phanTram / 100) * chuVi;
            return `${doDaiNet} ${chuVi - doDaiNet}`;
        },
        tinhDoLechDonutDanhGia(chiSo) {
            const chuVi = 2 * Math.PI * 58;
            let tichLuy = 0;
            for (let i = 0; i < chiSo; i++) {
                tichLuy += (this.phanBoDanhGia[i]?.pct || 0);
            }
            return -((tichLuy / 100) * chuVi);
        },

        // Hàm hỗ trợ biểu đồ tròn Donut SVG (Thị phần doanh thu Top Tour)
        tinhNetDutDonutTour(phanTram) {
            const chuVi = 2 * Math.PI * 58;
            const doDaiNet = (phanTram / 100) * chuVi;
            return `${doDaiNet} ${chuVi - doDaiNet}`;
        },
        tinhDoLechDonutTour(chiSo) {
            const chuVi = 2 * Math.PI * 58;
            let tichLuy = 0;
            const danhSach = this.tiTrongDoanhThuTour;
            for (let i = 0; i < chiSo; i++) {
                tichLuy += (danhSach[i]?.phanTram || 0);
            }
            return -((tichLuy / 100) * chuVi);
        },

        moModalChiTiet(loai) {
            this.modalChiTiet = loai;
            this.tuKhoaTimKiem = '';
            this.locTrangThaiModal = 'tat_ca';
        },
        dongModalChiTiet() {
            this.modalChiTiet = null;
        },

        layNhanTrangThai(trangThai) {
            const banDo = {
                'hoan_thanh': 'Đã hoàn thành',
                'da_xac_nhan': 'Đã xác nhận',
                'cho_xac_nhan': 'Chờ duyệt',
                'da_huy': 'Đã hủy',
                'tu_choi': 'Từ chối'
            };
            return banDo[trangThai] || trangThai;
        },
        layClassTrangThai(trangThai) {
            const banDo = {
                'hoan_thanh': 'bg-success text-white',
                'da_xac_nhan': 'bg-primary text-white',
                'cho_xac_nhan': 'bg-warning text-dark',
                'da_huy': 'bg-danger text-white',
            };
            return banDo[trangThai] || 'bg-secondary text-white';
        },

        xuatBaoCao() {
            if (!this.danhSachDonHang || this.danhSachDonHang.length === 0) {
                this.$toast.warning('Chưa có dữ liệu đơn hàng để xuất báo cáo.');
                return;
            }
            let noiDungCsv = '\uFEFF'; // UTF-8 BOM
            noiDungCsv += 'Mã Đơn,Khách Hàng,Số Điện Thoại,Tên Tour,Ngày Khởi Hành,Số Khách,Thành Tiền,Trạng Thái\n';
            this.danhSachDonHang.forEach(don => {
                const dong = [
                    don.ma_dat_tour || '',
                    `"${don.ten_khach_hang || ''}"`,
                    don.sdt_khach_hang || '',
                    `"${don.ten_tour || ''}"`,
                    don.ngay_khoi_hanh || '',
                    don.so_nguoi || 1,
                    don.thanh_tien || 0,
                    this.layNhanTrangThai(don.trang_thai)
                ];
                noiDungCsv += dong.join(',') + '\n';
            });
            const tepBlob = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
            const duongDan = URL.createObjectURL(tepBlob);
            const theLienKet = document.createElement('a');
            theLienKet.href = duongDan;
            theLienKet.download = `Bao_Cao_Kinh_Doanh_${this.kyThoiGianDangChon}_${new Date().toISOString().slice(0, 10)}.csv`;
            theLienKet.click();
            URL.revokeObjectURL(duongDan);
        }
    }
};
</script>

<style scoped>
.partner-dashboard-container {
    background-color: #F8FAFC;
    min-height: 100vh;
    color: #1E293B;
}

.font-10 { font-size: 10px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
.font-13 { font-size: 13px; }
.font-14 { font-size: 14px; }
.font-16 { font-size: 16px; }
.font-18 { font-size: 18px; }
.font-20 { font-size: 20px; }
.font-22 { font-size: 22px; }
.font-24 { font-size: 24px; }
.font-32 { font-size: 32px; }

.p-1-5 { padding: 6px 10px; }
.p-2-5 { padding: 10px 14px; }
.mb-0-5 { margin-bottom: 2px; }

.header-badge-pill {
    background-color: #F0FDFA;
    border-color: rgba(15, 118, 110, 0.2) !important;
}

.text-teal-primary {
    color: #0F766E !important;
}

.bg-teal-primary {
    background-color: #0F766E !important;
}

.bg-teal-subtle {
    background-color: #CCFBF1 !important;
}

.btn-teal-primary {
    background-color: #0F766E !important;
    border-color: #0F766E !important;
}

.btn-teal-gradient {
    background: linear-gradient(135deg, #0F766E 0%, #115E59 100%) !important;
    border: none;
    box-shadow: 0 2px 6px rgba(15, 118, 110, 0.25);
    transition: all 0.2s ease;
}
.btn-teal-gradient:hover {
    opacity: 0.94;
    transform: translateY(-1px);
}

.btn-outline-teal {
    color: #0F766E;
    border-color: #0F766E;
    background: transparent;
}
.btn-outline-teal:hover {
    background-color: #F0FDFA;
    color: #115E59;
}

.pulse-dot-teal {
    width: 8px;
    height: 8px;
    background-color: #0F766E;
    border-radius: 50%;
    display: inline-block;
    box-shadow: 0 0 0 rgba(15, 118, 110, 0.4);
    animation: pulse-teal 2s infinite;
}

@keyframes pulse-teal {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(15, 118, 110, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0); }
}

.badge-dot-teal {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #0F766E;
    display: inline-block;
}

.kpi-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06) !important;
}

.kpi-sub-box {
    background-color: #F8FAFC;
    border: 1px solid #E2E8F0;
}

/* Preset Date Buttons */
.btn-preset {
    background-color: #F1F5F9;
    color: #475569;
    border: none;
    transition: all 0.15s ease;
}
.btn-preset:hover {
    background-color: #E2E8F0;
    color: #0F172A;
}
.btn-preset-active {
    background-color: #0F766E !important;
    color: #FFFFFF !important;
    font-weight: 700;
    box-shadow: 0 2px 6px rgba(15, 118, 110, 0.25);
}

.bar-rect {
    transition: y 0.65s cubic-bezier(0.22, 1, 0.36, 1), height 0.65s cubic-bezier(0.22, 1, 0.36, 1), fill 0.2s ease, opacity 0.2s ease;
}
.bar-rect:hover {
    fill: #14B8A6;
    opacity: 0.9;
}

.donut-segment {
    transition: stroke-dasharray 0.75s cubic-bezier(0.22, 1, 0.36, 1), stroke-dashoffset 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.chart-x-axis-diagonal {
    padding-bottom: 24px;
    padding-top: 6px;
}

.chart-x-label-diagonal {
    display: inline-block;
    transform: rotate(-45deg);
    transform-origin: top right;
    white-space: nowrap;
    font-size: 10px;
    margin-top: 4px;
}

.legend-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    display: inline-block;
}

.hover-bg-light:hover {
    background-color: #F8FAFC;
}

.cursor-pointer {
    cursor: pointer;
}

.review-card {
    transition: all 0.2s ease;
}
.review-card:hover {
    border-color: #0F766E !important;
    box-shadow: 0 2px 8px rgba(15, 118, 110, 0.1);
}

.review-content {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    line-height: 1.5;
}

/* Modals */
.modal-backdrop-custom {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(4px);
    z-index: 1050;
}
.modal-dialog-custom {
    max-height: 90vh;
    display: flex;
    flex-direction: column;
    animation: modal-fade-in 0.2s ease-out;
}
@keyframes modal-fade-in {
    from { opacity: 0; transform: scale(0.96); }
    to { opacity: 1; transform: scale(1); }
}
</style>
