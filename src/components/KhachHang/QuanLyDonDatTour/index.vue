<template>
    <div class="quan-ly-don-tour-page pb-5">
        <!-- 1. Header Section -->
        <div class="card border-0 rounded-4 p-4 shadow-sm mb-4 bg-white position-relative overflow-hidden">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <span class="badge badge-service-tag rounded-pill px-3 py-1 small fw-bold mb-2 d-inline-flex align-items-center gap-1">
                        <i class="bx bx-shield-quarter text-pink"></i>TRUNG TÂM QUẢN LÝ DỊCH VỤ KHÁCH HÀNG
                    </span>
                    <h1 class="h3 fw-bold text-dark mb-2">
                        Quản Lý Đơn Tour Của Tôi &amp; Hỗ Trợ Du Khách
                    </h1>
                    <p class="text-secondary small mb-0 line-clamp-2" style="max-width: 820px; font-size: 0.92rem;">
                        Theo dõi chi tiết đặt chỗ, vé điện tử QR, hóa đơn điện tử VAT, phản hồi trải nghiệm và gửi hỗ trợ sự cố nhanh 24/7.
                    </p>
                </div>
                <div class="d-flex align-items-center gap-2 flex-wrap">
                    <router-link to="/client/bao-cao-su-co" class="btn btn-outline-incident rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2 text-decoration-none">
                        <i class="bx bx-error-circle text-pink fs-5"></i>
                        <span>Báo Cáo Sự Cố &amp; Khiếu Nại</span>
                    </router-link>
                    <button type="button" class="btn btn-phone-round rounded-circle text-white d-flex align-items-center justify-content-center" @click="xuLyGoiHotline" title="Gọi hotline hỗ trợ">
                        <i class="bx bxs-phone-call fs-5"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. Stat KPI Cards (4 Cards) -->
        <div class="row g-3 g-md-4 mb-4">
            <!-- Stat 1 -->
            <div class="col-xl-3 col-md-6">
                <div class="card stat-order-card border rounded-4 p-3 shadow-sm h-100 bg-white">
                    <div class="d-flex align-items-center gap-3">
                        <div class="stat-icon-wrap stat-icon-pink rounded-4 d-flex align-items-center justify-content-center">
                            <i class="bx bx-receipt fs-3"></i>
                        </div>
                        <div>
                            <div class="stat-caption text-muted text-uppercase fw-semibold">Tổng Số Tour</div>
                            <div class="stat-val-group d-flex align-items-baseline gap-2">
                                <span class="stat-main-val text-dark fw-bold">{{ String(thongKe.tong).padStart(2, '0') }}</span>
                                <span class="stat-sub-text text-pink small fw-medium">Đã lưu trữ</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Stat 2 -->
            <div class="col-xl-3 col-md-6">
                <div class="card stat-order-card border rounded-4 p-3 shadow-sm h-100 bg-white">
                    <div class="d-flex align-items-center gap-3">
                        <div class="stat-icon-wrap stat-icon-cyan rounded-4 d-flex align-items-center justify-content-center">
                            <i class="bx bx-time fs-3"></i>
                        </div>
                        <div>
                            <div class="stat-caption text-muted text-uppercase fw-semibold">Sắp Khởi Hành</div>
                            <div class="stat-val-group d-flex align-items-baseline gap-2">
                                <span class="stat-main-val text-teal fw-bold">{{ String(thongKe.sapDienRa).padStart(2, '0') }}</span>
                                <span class="stat-sub-text text-teal small fw-medium">Sẵn sàng</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Stat 3 -->
            <div class="col-xl-3 col-md-6">
                <div class="card stat-order-card border rounded-4 p-3 shadow-sm h-100 bg-white">
                    <div class="d-flex align-items-center gap-3">
                        <div class="stat-icon-wrap stat-icon-purple rounded-4 d-flex align-items-center justify-content-center">
                            <i class="bx bx-check-circle fs-3"></i>
                        </div>
                        <div>
                            <div class="stat-caption text-muted text-uppercase fw-semibold">Đã Hoàn Thành</div>
                            <div class="stat-val-group d-flex align-items-baseline gap-2">
                                <span class="stat-main-val text-purple fw-bold">{{ String(thongKe.daHoanThanh).padStart(2, '0') }}</span>
                                <span class="stat-sub-text text-purple small fw-medium">Đã nghiệm thu</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Stat 4 -->
            <div class="col-xl-3 col-md-6">
                <div class="card stat-order-card border rounded-4 p-3 shadow-sm h-100 bg-white">
                    <div class="d-flex align-items-center gap-3">
                        <div class="stat-icon-wrap stat-icon-red rounded-4 d-flex align-items-center justify-content-center">
                            <i class="bx bx-refresh fs-3"></i>
                        </div>
                        <div>
                            <div class="stat-caption text-muted text-uppercase fw-semibold">Đã Hủy / Hoàn Tiền</div>
                            <div class="stat-val-group d-flex align-items-baseline gap-2">
                                <span class="stat-main-val text-danger fw-bold">{{ String(thongKe.daHuy).padStart(2, '0') }}</span>
                                <span class="stat-sub-text text-danger small fw-medium">Theo dõi</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Filter Tabs Bar -->
        <div class="filter-tabs-bar d-flex align-items-center gap-2 mb-4 flex-wrap">
            <button 
                v-for="mucTab in danhSachTabLoc" 
                :key="mucTab.ma"
                type="button" 
                class="btn btn-filter-tab rounded-pill px-3 py-2 small fw-semibold"
                :class="{ active: tabHienTai === mucTab.ma }"
                @click="tabHienTai = mucTab.ma"
            >
                {{ mucTab.nhan }} ({{ mucTab.soLuong }})
            </button>
        </div>

        <!-- 4. Main 2-Column Layout -->
        <div class="row g-4">
            <!-- Left Column: Orders List (8 Cols) -->
            <div class="col-lg-8">
                <div v-if="dangTai" class="card border rounded-4 shadow-sm p-5 text-center bg-white">
                    <div class="spinner-border text-pink mx-auto mb-2" role="status"></div>
                    <div class="text-secondary small">Đang tải danh sách đơn đặt tour của bạn...</div>
                </div>

                <div v-else-if="danhSachDonDaLoc.length === 0" class="card border rounded-4 shadow-sm p-5 text-center bg-white">
                    <i class="bx bx-receipt fs-1 text-muted mb-2"></i>
                    <h2 class="h6 fw-bold text-dark mb-1">Chưa có đơn đặt tour nào trong mục này</h2>
                    <p class="text-secondary small mb-3">Khám phá các tour du lịch Đà Nẵng - Hội An nổi bật để đặt chuyến đi đầu tiên của bạn.</p>
                    <div>
                        <router-link to="/client/danh-muc-tour" class="btn btn-pink rounded-pill px-4 py-2 text-white fw-semibold text-decoration-none">
                            <i class="bx bx-compass me-1"></i>Khám Phá Danh Mục Tour
                        </router-link>
                    </div>
                </div>

                <div v-else class="d-flex flex-column gap-4">
                    <div
                        v-for="don in danhSachDonDaLoc"
                        :key="don.ma_dat_tour || don.id"
                        class="card border rounded-4 shadow-sm p-4 bg-white order-item-card"
                    >
                        <!-- Header Line -->
                        <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                            <div class="d-flex align-items-center gap-2 flex-wrap">
                                <span class="badge bg-light text-secondary border font-monospace rounded-pill px-2 py-1 small">
                                    #{{ don.ma_dat_tour }}
                                </span>
                                <span
                                    class="badge rounded-pill px-3 py-1 small fw-bold"
                                    :class="don.tab_group === 'upcoming' ? 'badge-upcoming-pill' : (don.tab_group === 'completed' ? 'badge-completed-pill' : 'bg-danger-subtle text-danger')"
                                >
                                    {{ don.tab_group === 'upcoming' ? '● ' : (don.tab_group === 'completed' ? '✔ ' : '✕ ') }}{{ don.trang_thai_text }}
                                </span>
                                <span
                                    v-if="don.trang_thai === 'cho_xac_nhan' && don.trang_thai_thanh_toan === 'chua_thanh_toan' && conThoiGianGiuCho(don) > 0"
                                    class="badge bg-warning-subtle text-dark border border-warning rounded-pill px-2 py-1 small fw-bold"
                                >
                                    <i class="bx bx-timer me-1"></i>Giữ chỗ còn: {{ dinhDangDemNguoc(conThoiGianGiuCho(don)) }}
                                </span>
                            </div>
                            <span class="small fw-semibold d-flex align-items-center gap-1" :class="don.trang_thai_thanh_toan === 'chua_thanh_toan' ? 'text-warning' : (don.trang_thai_thanh_toan === 'huy' ? 'text-danger' : 'text-teal')">
                                <i class="bx" :class="don.trang_thai_thanh_toan === 'chua_thanh_toan' ? 'bx-time-five' : (don.trang_thai_thanh_toan === 'huy' ? 'bx-x-circle' : 'bx-check-circle')"></i>
                                {{ don.trang_thai_thanh_toan_label || don.trang_thai_thanh_toan || 'Chờ xử lý' }}
                            </span>
                        </div>

                        <!-- Tour info row -->
                        <div class="row g-3 mb-3">
                            <div class="col-sm-4">
                                <div class="order-thumb-wrap rounded-4 overflow-hidden position-relative h-100">
                                    <img :src="don.hinh_anh || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&auto=format&fit=crop&q=80'" :alt="don.ten_tour" class="w-100 h-100 object-fit-cover">
                                    <span class="badge badge-duration-pill position-absolute top-0 start-0 m-2 rounded-pill small">
                                        {{ don.duration_label || 'Trong ngày' }}
                                    </span>
                                </div>
                            </div>
                            <div class="col-sm-8 d-flex flex-column justify-content-between">
                                <div>
                                    <h2 class="h5 fw-bold text-dark mb-1">
                                        {{ don.ten_tour }}
                                    </h2>
                                    <p class="text-secondary small mb-2 line-clamp-2">
                                        {{ don.mo_ta || 'Hành trình khám phá điểm đến nổi bật tại Đà Nẵng cùng hướng dẫn viên chuyên nghiệp.' }}
                                    </p>
                                </div>

                                <div class="order-spec-info small text-secondary d-flex flex-column gap-1 pt-2 border-top">
                                    <div class="d-flex align-items-center gap-2 flex-wrap">
                                        <i class="bx bx-calendar text-pink"></i>
                                        <span>Khởi hành: <strong class="text-dark">{{ don.gio_khoi_hanh || '07:30' }} – {{ don.ngay_khoi_hanh }}</strong></span>
                                        <span class="mx-1">•</span>
                                        <i class="bx bx-group text-purple"></i>
                                        <span>Số lượng khách: <strong class="text-dark">{{ don.so_nguoi }} khách</strong></span>
                                    </div>
                                    <div class="d-flex align-items-center gap-2 flex-wrap">
                                        <i class="bx bx-map-pin text-teal"></i>
                                        <span>Điểm đón &amp; HDV: <strong>{{ don.diem_tap_trung || 'Trung tâm Đà Nẵng' }} • {{ don.ten_hdv || 'Đang điều phối' }}</strong></span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Existing User Review Box -->
                        <div v-if="don.user_review" class="review-feedback-box p-3 rounded-4 bg-light border mb-3">
                            <div class="d-flex justify-content-between align-items-center mb-1">
                                <div class="d-flex align-items-center gap-1 text-warning small">
                                    <i v-for="sao in 5" :key="sao" class="bx" :class="sao <= don.user_review.so_sao ? 'bxs-star' : 'bx-star'"></i>
                                    <strong class="text-dark ms-1">{{ don.user_review.so_sao }}.0 / 5.0</strong>
                                </div>
                                <span class="text-muted small" style="font-size: 0.72rem;">Đánh giá ngày {{ don.user_review.ngay_tao }}</span>
                            </div>
                            <p class="small text-muted fst-italic mb-0" style="font-size: 0.82rem;">
                                "{{ don.user_review.noi_dung }}"
                            </p>
                        </div>

                        <!-- Review Callout Banner for completed orders not yet reviewed -->
                        <div v-else-if="don.tab_group === 'completed'" class="review-prompt-banner p-3 rounded-4 d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                            <div class="d-flex align-items-center gap-3">
                                <div class="prompt-icon-circle rounded-circle bg-pink text-white d-flex align-items-center justify-content-center">
                                    <i class="bx bxs-chat fs-4"></i>
                                </div>
                                <div>
                                    <strong class="text-dark small d-block">Chuyến đi của bạn đã hoàn thành!</strong>
                                    <span class="text-muted small">Chia sẻ trải nghiệm thực tế về tour để giúp cộng đồng du khách Đà Nẵng.</span>
                                </div>
                            </div>
                            <button type="button" class="btn btn-write-review rounded-pill px-3 py-2 fw-bold text-white small" @click="moModalDanhGia(don)">
                                <i class="bx bx-edit me-1"></i>Viết Đánh Giá Ngay
                            </button>
                        </div>

                        <!-- Cancellation / Refund Note -->
                        <div v-if="don.tab_group === 'cancelled'" class="p-3 rounded-4 bg-light border mb-3 small text-secondary">
                            <div><strong>Lý do hủy:</strong> {{ don.ly_do_huy || 'Yêu cầu từ khách hàng / hệ thống' }}</div>
                            <div v-if="don.so_tien_hoan_lai > 0" class="text-teal mt-1">
                                <strong>Số tiền hoàn dự kiến:</strong> {{ dinhDangTienVnd(don.so_tien_hoan_lai) }} ({{ don.ti_le_hoan_chot }}%)
                            </div>
                        </div>

                        <!-- Price summary bar -->
                        <div class="d-flex justify-content-between align-items-start align-items-md-center p-3 rounded-4 bg-light border mb-3 flex-wrap gap-2 overflow-hidden">
                            <div class="flex-shrink-0">
                                <span class="text-muted small text-uppercase fw-semibold" style="font-size: 0.72rem;">Tổng Thanh Toán (VAT):</span>
                                <div class="fw-bold text-pink fs-5">{{ dinhDangTienVnd(don.thanh_tien) }}</div>
                            </div>
                            <div class="included-services-pill bg-teal-subtle text-teal px-3 py-2 small fw-semibold">
                                <i class="bx bx-check-double flex-shrink-0 mt-1"></i>
                                <span>{{ don.bao_gom || 'Bao gồm dịch vụ theo chương trình' }}</span>
                            </div>
                        </div>

                        <!-- Actions row -->
                        <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 pt-2 border-top">
                            <div class="d-flex align-items-center gap-2 flex-wrap">
                                <button
                                    v-if="don.tab_group === 'upcoming' && don.trang_thai_thanh_toan === 'chua_thanh_toan'"
                                    type="button"
                                    class="btn btn-warning text-dark rounded-pill px-3 py-2 fw-bold small d-flex align-items-center gap-1"
                                    @click="moThanhToanVietQr(don)"
                                >
                                    <i class="bx bx-qr fs-5"></i>
                                    <span>Thanh Toán VietQR</span>
                                </button>
                                <button
                                    v-if="don.tab_group === 'upcoming'"
                                    type="button"
                                    class="btn btn-ticket-pink rounded-pill px-3 py-2 fw-bold text-white small d-flex align-items-center gap-1"
                                    @click="xuLyMoVe(don)"
                                >
                                    <i class="bx bx-qr-scan fs-5"></i>
                                    <span>Xem E-Ticket QR Check-in</span>
                                </button>
                                <button
                                    type="button"
                                    class="btn btn-outline-secondary rounded-pill px-3 py-2 small fw-semibold d-flex align-items-center gap-1"
                                    @click="xuLyTaiHoaDon(don)"
                                >
                                    <i class="bx bx-download"></i>
                                    <span>Tải Hóa Đơn VAT</span>
                                </button>
                                <router-link
                                    :to="don.ma_tour ? '/client/don-dat-thanh-toan?tour_id=' + don.ma_tour : '/client/danh-muc-tour'"
                                    class="btn btn-outline-secondary rounded-pill px-3 py-2 small fw-semibold d-flex align-items-center gap-1 text-decoration-none"
                                >
                                    <i class="bx bx-repeat"></i>
                                    <span>Đặt Lại Tour Này</span>
                                </router-link>
                                <button
                                    v-if="don.tab_group === 'cancelled'"
                                    type="button"
                                    class="btn btn-outline-danger rounded-pill px-3 py-2 small fw-semibold d-flex align-items-center gap-1"
                                    :disabled="dangXoaDonId === (don.ma_dat_tour || don.id)"
                                    @click="xuLyXoaDonDaHuy(don)"
                                >
                                    <i class="bx bx-trash"></i>
                                    <span>{{ dangXoaDonId === (don.ma_dat_tour || don.id) ? 'Đang xóa...' : 'Xóa Đơn' }}</span>
                                </button>
                            </div>
                            <button
                                v-if="don.can_cancel"
                                type="button"
                                class="btn btn-link text-danger small text-decoration-none fw-semibold"
                                @click="xuLyHuyDon(don)"
                            >
                                <i class="bx bx-x-circle me-1"></i>Hủy Đơn Tour
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Column: Sidebar (4 Cols) -->
            <div class="col-lg-4">
                <div class="d-flex flex-column gap-3">
                    <!-- Widget 1: Nhật Ký Yêu Cầu Hỗ Trợ -->
                    <div class="card border rounded-4 shadow-sm p-4 bg-white">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-support text-pink fs-4"></i>
                                <h2 class="h6 fw-bold text-dark mb-0">Nhật Ký Yêu Cầu Hỗ Trợ</h2>
                            </div>
                            <span class="badge bg-pink text-white rounded-pill px-2 py-1 small">{{ danhSachPhieu.length }} Phiếu</span>
                        </div>

                        <!-- Latest Ticket Box from DB -->
                        <div v-if="phieuMoiNhat" class="ticket-box p-3 rounded-4 bg-light border mb-3">
                            <div class="d-flex justify-content-between align-items-center mb-1">
                                <span class="font-monospace small text-primary fw-bold">#TK-{{ phieuMoiNhat.ma_bao_cao }}</span>
                                <span class="badge bg-info-subtle text-teal rounded-pill px-2 py-0" style="font-size: 0.68rem;">
                                    {{ phieuMoiNhat.trang_thai_text || phieuMoiNhat.trang_thai }}
                                </span>
                            </div>
                            <h3 class="small fw-bold text-dark mb-1">{{ phieuMoiNhat.tieu_de || phieuMoiNhat.loai_su_co }}</h3>
                            <p class="text-secondary small mb-2" style="font-size: 0.78rem;">
                                {{ phieuMoiNhat.mo_ta }}
                            </p>

                            <!-- Callout feedback -->
                            <div v-if="phieuMoiNhat.phan_hoi_admin" class="feedback-response-pill p-2 rounded-3 border bg-white small mb-2">
                                <div class="text-pink fw-bold" style="font-size: 0.72rem;">Phản hồi từ CSKH Đà Nẵng:</div>
                                <div class="text-secondary fst-italic" style="font-size: 0.75rem;">
                                    "{{ phieuMoiNhat.phan_hoi_admin }}"
                                </div>
                            </div>

                            <div class="d-flex justify-content-between align-items-center text-muted" style="font-size: 0.7rem;">
                                <span>Ngày gửi: {{ phieuMoiNhat.ngay_gui }}</span>
                                <router-link to="/client/bao-cao-su-co" class="text-teal text-decoration-none fw-semibold">
                                    Xem tất cả phiếu &gt;
                                </router-link>
                            </div>
                        </div>
                        <div v-else class="ticket-box p-3 rounded-4 bg-light border mb-3 text-center small text-secondary">
                            Bạn chưa có yêu cầu hỗ trợ hay báo cáo sự cố nào.
                        </div>

                        <!-- Cam kết chất lượng box -->
                        <div class="guarantee-box p-3 rounded-4 bg-light border mb-3">
                            <div class="d-flex align-items-center gap-2 text-dark small fw-bold mb-1">
                                <i class="bx bx-check-shield text-teal fs-5"></i>
                                <span>Cam Kết Chất Lượng Du Lịch</span>
                            </div>
                            <p class="text-secondary mb-0" style="font-size: 0.75rem; line-height: 1.5;">
                                Đà Nẵng SmartTrip tiếp nhận phản hồi sự cố qua hệ thống vé hỗ trợ 24/7 và cập nhật tiến độ xử lý công khai trên tài khoản của bạn.
                            </p>
                        </div>

                        <router-link to="/client/bao-cao-su-co" class="btn btn-outline-incident-full rounded-pill w-100 py-2 small fw-bold text-dark border text-center text-decoration-none d-flex align-items-center justify-content-center gap-1">
                            <i class="bx bx-plus-circle text-pink"></i>
                            <span>Tạo Báo Cáo Sự Cố Mới</span>
                        </router-link>
                    </div>

                    <!-- Widget 2: Thời Tiết Du Lịch Đà Nẵng -->
                    <div class="card border rounded-4 shadow-sm p-4 bg-white">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-sun text-warning fs-4"></i>
                                <h3 class="h6 fw-bold text-dark mb-0">Thời Tiết Du Lịch Đà Nẵng</h3>
                            </div>
                            <span class="badge bg-teal-subtle text-teal rounded-pill px-2 py-1 small fw-semibold">
                                {{ tomTatThoiTiet.nhietDo }}°C • {{ tomTatThoiTiet.nhan }}
                            </span>
                        </div>
                        <p class="text-secondary small mb-3" style="font-size: 0.78rem; line-height: 1.5;">
                            Độ ẩm {{ tomTatThoiTiet.doAm }}%, tốc độ gió {{ tomTatThoiTiet.gio }} km/h. {{ tomTatThoiTiet.loiKhuyen }}
                        </p>
                        <div class="d-flex justify-content-between align-items-center pt-2 border-top small">
                            <span class="text-secondary" style="font-size: 0.72rem;">Nguồn: <strong>Open-Meteo Đà Nẵng</strong></span>
                            <a href="javascript:void(0)" class="text-pink text-decoration-none fw-semibold" style="font-size: 0.72rem;" @click="xuLyXemDuBao">
                                Xem dự báo 7 ngày &gt;
                            </a>
                        </div>
                    </div>

                    <!-- Widget 3: Đường Dây Nóng Trợ Giúp -->
                    <div class="card border rounded-4 shadow-sm p-4 bg-white">
                        <h3 class="h6 fw-bold text-dark text-uppercase mb-3" style="font-size: 0.8rem; letter-spacing: 0.5px;">
                            Đường Dây Nóng Trợ Giúp
                        </h3>
                        <div class="d-flex flex-column gap-2 small">
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="text-secondary">Trung tâm Hỗ trợ Du khách ĐN:</span>
                                <strong class="text-pink">0236 3550 111</strong>
                            </div>
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="text-secondary">Cứu hộ Bờ biển Đà Nẵng:</span>
                                <strong class="text-dark">0236 3945 962</strong>
                            </div>
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="text-secondary">Công an Du lịch thường trực:</span>
                                <strong class="text-dark">0236 3822 300</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal: E-Ticket QR Check-in -->
        <div class="modal fade" :class="{ show: hienModalVe }" :style="{ display: hienModalVe ? 'block' : 'none' }" tabindex="-1" v-if="hienModalVe && donDuocChon">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <h5 class="modal-title fw-bold text-dark">Vé Điện Tử E-Ticket QR</h5>
                        <button type="button" class="btn-close" @click="hienModalVe = false"></button>
                    </div>
                    <div class="modal-body p-4 text-center">
                        <span class="badge bg-pink text-white rounded-pill px-3 py-1 small mb-2">#{{ donDuocChon.ma_dat_tour }}</span>
                        <h6 class="fw-bold text-dark mb-3">{{ donDuocChon.ten_tour }}</h6>
                        <div class="p-3 bg-light rounded-4 border d-inline-block mb-3">
                            <img :src="'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' + encodeURIComponent(donDuocChon.ma_dat_tour + '-CHECKIN')" alt="Ticket QR" class="rounded-3" style="width: 160px; height: 160px;">
                            <div class="small text-muted mt-2">Đưa mã QR cho hướng dẫn viên hoặc quầy check-in</div>
                        </div>
                        <div class="text-start small text-secondary bg-light p-3 rounded-3 border">
                            <div><strong>Khởi hành:</strong> {{ donDuocChon.gio_khoi_hanh || '07:30' }} – {{ donDuocChon.ngay_khoi_hanh }}</div>
                            <div><strong>Điểm đón:</strong> {{ donDuocChon.diem_tap_trung || 'Trung tâm Đà Nẵng' }}</div>
                            <div><strong>HDV phụ trách:</strong> {{ donDuocChon.ten_hdv || 'Đang điều phối' }} <span v-if="donDuocChon.sdt_hdv">({{ donDuocChon.sdt_hdv }})</span></div>
                            <div><strong>Tổng thanh toán:</strong> {{ dinhDangTienVnd(donDuocChon.thanh_tien) }}</div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-secondary rounded-pill px-4" @click="hienModalVe = false">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal: Viết Đánh Giá -->
        <div class="modal fade" :class="{ show: hienModalDanhGia }" :style="{ display: hienModalDanhGia ? 'block' : 'none' }" tabindex="-1" v-if="hienModalDanhGia && donDuocChon">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <h5 class="modal-title fw-bold text-dark">Đánh Giá: {{ donDuocChon.ten_tour }}</h5>
                        <button type="button" class="btn-close" @click="hienModalDanhGia = false"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="text-center mb-3">
                            <div class="text-muted small mb-1">Mức độ hài lòng của bạn:</div>
                            <div class="text-warning fs-3">
                                <i v-for="sao in 5" :key="sao" class="bx" :class="sao <= diemDanhGia ? 'bxs-star cursor-pointer' : 'bx-star cursor-pointer'" @click="diemDanhGia = sao"></i>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Chia sẻ trải nghiệm của bạn *</label>
                            <textarea class="form-control rounded-3" rows="3" placeholder="Chất lượng xe, hướng dẫn viên, bữa ăn đặc sản..." v-model="noiDungDanhGia"></textarea>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-secondary rounded-pill px-4" @click="hienModalDanhGia = false">Hủy</button>
                        <button type="button" class="btn btn-pink text-white rounded-pill px-4" @click="xuLyGuiDanhGia">Gửi Đánh Giá</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal: Hủy Đơn Đặt Tour & Nhập Lý Do -->
        <div class="modal fade" :class="{ show: hienModalHuyDon }" :style="{ display: hienModalHuyDon ? 'block' : 'none' }" tabindex="-1" v-if="hienModalHuyDon && donDuocChon">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <div>
                            <h5 class="modal-title fw-bold text-dark">Hủy Đơn Đặt Tour #{{ donDuocChon.ma_dat_tour }}</h5>
                            <small class="text-muted">{{ donDuocChon.ten_tour }}</small>
                        </div>
                        <button type="button" class="btn-close" @click="hienModalHuyDon = false"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="p-3 rounded-3 bg-light border mb-3 small">
                            <div><strong>Khởi hành:</strong> {{ donDuocChon.gio_khoi_hanh || '07:30' }} – {{ donDuocChon.ngay_khoi_hanh }}</div>
                            <div><strong>Tổng tiền đơn:</strong> <span class="text-pink fw-bold">{{ dinhDangTienVnd(donDuocChon.thanh_tien) }}</span></div>
                        </div>
                        <div class="mb-2">
                            <label class="form-label small fw-bold">Chọn nhanh hoặc nhập lý do hủy tour *</label>
                            <div class="d-flex flex-wrap gap-1 mb-2">
                                <button
                                    v-for="goiY in ['Kế hoạch cá nhân thay đổi', 'Thay đổi ngày khởi hành', 'Đặt nhầm số lượng khách', 'Thời tiết không thuận lợi']"
                                    :key="goiY"
                                    type="button"
                                    class="btn btn-sm rounded-pill px-2 py-1"
                                    :class="lyDoHuyDon === goiY ? 'btn-pink text-white' : 'btn-outline-secondary'"
                                    style="font-size: 0.75rem;"
                                    @click="lyDoHuyDon = goiY"
                                >
                                    {{ goiY }}
                                </button>
                            </div>
                            <textarea class="form-control rounded-3" rows="3" placeholder="Nhập lý do bạn muốn hủy đơn đặt tour..." v-model="lyDoHuyDon"></textarea>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" @click="hienModalHuyDon = false" :disabled="dangHuyDon">Đóng</button>
                        <button type="button" class="btn btn-danger rounded-pill px-4 fw-bold" @click="xacNhanHuyDon" :disabled="dangHuyDon">
                            <span v-if="dangHuyDon" class="spinner-border spinner-border-sm me-1"></span>
                            Xác Nhận Hủy Tour
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal: Xác Nhận Xóa Đơn Đã Hủy -->
        <div class="modal fade" :class="{ show: hienModalXoaDon }" :style="{ display: hienModalXoaDon ? 'block' : 'none' }" tabindex="-1" v-if="hienModalXoaDon && donCanXoa">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <div class="d-flex align-items-center gap-2">
                            <span class="rounded-circle bg-danger-subtle text-danger d-inline-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                                <i class="bx bx-trash fs-5"></i>
                            </span>
                            <div>
                                <h5 class="modal-title fw-bold text-dark mb-0">Xóa Đơn Đã Hủy #{{ donCanXoa.ma_dat_tour }}</h5>
                                <small class="text-muted">Dọn dẹp khỏi danh sách đơn đặt tour của bạn</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" @click="hienModalXoaDon = false" :disabled="!!dangXoaDonId"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="p-3 rounded-3 bg-light border mb-3 small">
                            <div class="fw-bold text-dark mb-1">{{ donCanXoa.ten_tour }}</div>
                            <div class="text-secondary">Khởi hành: {{ donCanXoa.gio_khoi_hanh || '07:30' }} – {{ donCanXoa.ngay_khoi_hanh }} • {{ donCanXoa.so_nguoi }} khách</div>
                        </div>
                        <p class="small text-secondary mb-0">
                            Bạn có chắc muốn xóa đơn đã hủy <strong>#{{ donCanXoa.ma_dat_tour }}</strong> khỏi danh sách quản lý? Thao tác này giúp danh sách gọn gàng hơn và không ảnh hưởng tới các đơn tour khác.
                        </p>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" @click="hienModalXoaDon = false" :disabled="!!dangXoaDonId">Giữ Lại</button>
                        <button type="button" class="btn btn-danger rounded-pill px-4 fw-bold" @click="xacNhanXoaDonDaHuy" :disabled="!!dangXoaDonId">
                            <span v-if="dangXoaDonId" class="spinner-border spinner-border-sm me-1"></span>
                            Xác Nhận Xóa
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal: Dự Báo Thời Tiết 7 Ngày Đà Nẵng -->
        <div class="modal fade" :class="{ show: hienModalThoiTiet }" :style="{ display: hienModalThoiTiet ? 'block' : 'none' }" tabindex="-1" v-if="hienModalThoiTiet">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-2">
                        <div class="d-flex align-items-center gap-2">
                            <span class="rounded-circle bg-warning-subtle text-warning d-inline-flex align-items-center justify-content-center" style="width: 38px; height: 38px;">
                                <i class="bx bx-sun fs-4"></i>
                            </span>
                            <div>
                                <h5 class="modal-title fw-bold text-dark mb-0">Dự Báo Thời Tiết 7 Ngày — Đà Nẵng</h5>
                                <small class="text-muted">Nguồn dữ liệu thời gian thực từ Open-Meteo</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" @click="hienModalThoiTiet = false"></button>
                    </div>
                    <div class="modal-body p-4 pt-2">
                        <div class="p-3 rounded-4 bg-light border mb-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
                            <div>
                                <div class="small text-muted fw-semibold">Hiện tại tại Đà Nẵng</div>
                                <div class="d-flex align-items-center gap-2">
                                    <span class="fs-4 fw-bold text-dark">{{ tomTatThoiTiet.nhietDo }}°C</span>
                                    <span class="badge bg-teal-subtle text-teal rounded-pill px-2 py-1 small">{{ tomTatThoiTiet.nhan }}</span>
                                </div>
                                <div class="small text-secondary mt-1">{{ tomTatThoiTiet.loiKhuyen }}</div>
                            </div>
                            <div class="d-flex gap-3 small text-secondary">
                                <span><i class="bx bx-droplet text-primary me-1"></i>Độ ẩm: <strong>{{ tomTatThoiTiet.doAm }}%</strong></span>
                                <span><i class="bx bx-wind text-teal me-1"></i>Gió: <strong>{{ tomTatThoiTiet.gio }} km/h</strong></span>
                            </div>
                        </div>

                        <div v-if="danhSachDuBao7Ngay.length === 0" class="text-center py-4 text-muted small">
                            Đang tải dữ liệu dự báo thời tiết 7 ngày...
                        </div>
                        <div v-else class="d-flex flex-column gap-2">
                            <div
                                v-for="(ngay, idx) in danhSachDuBao7Ngay"
                                :key="ngay.iso"
                                class="d-flex align-items-center justify-content-between p-3 rounded-3 border bg-white flex-wrap gap-2"
                                :class="{ 'border-info bg-light': idx === 0 }"
                            >
                                <div class="d-flex align-items-center gap-3" style="min-width: 170px;">
                                    <i class="bx fs-3" :class="ngay.iconClass"></i>
                                    <div>
                                        <div class="fw-bold text-dark small">{{ ngay.thuLabel }}</div>
                                        <div class="text-muted" style="font-size: 0.75rem;">{{ ngay.ngayHienThi }}</div>
                                    </div>
                                </div>
                                <div class="small fw-semibold text-secondary">
                                    {{ ngay.moTa }}
                                </div>
                                <div class="d-flex align-items-center gap-3">
                                    <span class="badge rounded-pill px-2 py-1 small" :class="ngay.xacSuatMua >= 60 ? 'bg-info-subtle text-primary' : 'bg-light text-secondary border'">
                                        <i class="bx bx-cloud-rain me-1"></i>Mưa {{ ngay.xacSuatMua }}%
                                    </span>
                                    <span class="fw-bold text-dark small" style="min-width: 92px; text-align: right;">
                                        {{ ngay.thapNhat }}°C – {{ ngay.caoNhat }}°C
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-light border rounded-pill px-4 fw-semibold" @click="hienModalThoiTiet = false">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="modal-backdrop fade show" v-if="hienModalVe || hienModalDanhGia || hienModalHuyDon || hienModalXoaDon || hienModalThoiTiet" @click="dongTatCaModal"></div>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'QuanLyDonDatTourComponent',
    data() {
        return {
            tabHienTai: 'all',
            dangTai: false,
            hienModalVe: false,
            hienModalDanhGia: false,
            hienModalHuyDon: false,
            hienModalXoaDon: false,
            hienModalThoiTiet: false,
            donCanXoa: null,
            dangHuyDon: false,
            dangXoaDonId: null,
            thoiGianHienTaiMs: Date.now(),
            boDemGiuCho: null,
            dangDongBoHetHan: false,
            lyDoHuyDon: 'Kế hoạch cá nhân thay đổi',
            donDuocChon: null,
            diemDanhGia: 5,
            noiDungDanhGia: '',
            danhSachDon: [],
            danhSachPhieu: [],
            duLieuThoiTiet: null,
            thongKe: {
                tong: 0,
                sapDienRa: 0,
                daHoanThanh: 0,
                daHuy: 0
            },
            danhSachTabLoc: [
                { ma: 'all', nhan: 'Tất cả đơn tour', soLuong: 0 },
                { ma: 'upcoming', nhan: 'Sắp diễn ra', soLuong: 0 },
                { ma: 'completed', nhan: 'Đã hoàn thành', soLuong: 0 },
                { ma: 'cancelled', nhan: 'Đã hủy / Hoàn tiền', soLuong: 0 }
            ]
        };
    },
    computed: {
        danhSachDonDaLoc() {
            if (this.tabHienTai === 'all') return this.danhSachDon;
            return this.danhSachDon.filter(o => o.tab_group === this.tabHienTai);
        },
        phieuMoiNhat() {
            return this.danhSachPhieu.length > 0 ? this.danhSachPhieu[0] : null;
        },
        tomTatThoiTiet() {
            const hienTai = (this.duLieuThoiTiet && this.duLieuThoiTiet.current) ? this.duLieuThoiTiet.current : {};
            const nhietDo = hienTai.temperature_2m !== undefined ? Math.round(hienTai.temperature_2m) : 28;
            const doAm = hienTai.relative_humidity_2m !== undefined ? Math.round(hienTai.relative_humidity_2m) : 75;
            const gio = hienTai.wind_speed_10m !== undefined ? Math.round(hienTai.wind_speed_10m) : 12;
            const maThoiTiet = Number(hienTai.weather_code || 1);
            let nhan = 'Nắng ấm';
            let loiKhuyen = 'Thời tiết thuận lợi cho hoạt động tham quan ngoài trời tại Đà Nẵng.';
            if (maThoiTiet >= 51) {
                nhan = 'Có mưa';
                loiKhuyen = 'Nên chuẩn bị áo mưa nhẹ hoặc ưu tiên điểm tham quan trong nhà.';
            } else if (maThoiTiet >= 3) {
                nhan = 'Nhiều mây';
                loiKhuyen = 'Trời dịu mát, rất thích hợp đi bộ Hội An và Bà Nà Hills.';
            }
            return { nhietDo, doAm, gio, nhan, loiKhuyen };
        },
        danhSachDuBao7Ngay() {
            const hangNgay = this.duLieuThoiTiet && this.duLieuThoiTiet.daily;
            if (!hangNgay || !Array.isArray(hangNgay.time)) return [];
            const tenThu = ['Chủ Nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
            return hangNgay.time.slice(0, 7).map((iso, i) => {
                const d = new Date(`${iso}T00:00:00`);
                const parts = String(iso).split('-');
                const ngayHienThi = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : iso;
                const thuLabel = i === 0 ? 'Hôm nay' : (isNaN(d.getTime()) ? iso : tenThu[d.getDay()]);
                const code = Number(hangNgay.weather_code ? hangNgay.weather_code[i] : 1);
                const xacSuatMua = Number(hangNgay.precipitation_probability_max ? hangNgay.precipitation_probability_max[i] : 0);
                let moTa = 'Nắng ấm';
                let iconClass = 'bx-sun text-warning';
                if (code >= 80 || xacSuatMua >= 70) {
                    moTa = 'Mưa rào / Có mưa';
                    iconClass = 'bx-cloud-rain text-primary';
                } else if (code >= 51 || xacSuatMua >= 45) {
                    moTa = 'Có thể có mưa nhẹ';
                    iconClass = 'bx-cloud-drizzle text-info';
                } else if (code >= 3) {
                    moTa = 'Nhiều mây, dịu mát';
                    iconClass = 'bx-cloud text-secondary';
                }
                return {
                    iso,
                    thuLabel,
                    ngayHienThi,
                    moTa,
                    iconClass,
                    xacSuatMua,
                    thapNhat: hangNgay.temperature_2m_min ? Math.round(hangNgay.temperature_2m_min[i]) : '--',
                    caoNhat: hangNgay.temperature_2m_max ? Math.round(hangNgay.temperature_2m_max[i]) : '--'
                };
            });
        }
    },
    mounted() {
        this.taiDanhSachDon();
        this.taiDanhSachPhieu();
        this.taiThoiTiet();
        this.khoiDongBoDemGiuCho();
    },
    beforeUnmount() {
        if (this.boDemGiuCho) {
            clearInterval(this.boDemGiuCho);
            this.boDemGiuCho = null;
        }
    },
    methods: {
        dinhDangTienVnd(giaTri) {
            if (!giaTri) return '0 đ';
            return new Intl.NumberFormat('vi-VN').format(giaTri) + ' đ';
        },
        conThoiGianGiuCho(don) {
            if (!don || !don.het_han_giu_cho_ms) return 0;
            return Math.max(0, Math.floor((Number(don.het_han_giu_cho_ms) - this.thoiGianHienTaiMs) / 1000));
        },
        dinhDangDemNguoc(soGiay) {
            const giay = Math.max(0, Number(soGiay || 0));
            const p = Math.floor(giay / 60);
            const s = giay % 60;
            return `${String(p).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        },
        khoiDongBoDemGiuCho() {
            if (this.boDemGiuCho) clearInterval(this.boDemGiuCho);
            this.boDemGiuCho = setInterval(() => {
                this.thoiGianHienTaiMs = Date.now();
                const coDonVuaHetHan = this.danhSachDon.some(
                    d => d.trang_thai === 'cho_xac_nhan'
                        && d.trang_thai_thanh_toan === 'chua_thanh_toan'
                        && d.het_han_giu_cho_ms
                        && Number(d.het_han_giu_cho_ms) <= this.thoiGianHienTaiMs
                );
                if (coDonVuaHetHan && !this.dangDongBoHetHan) {
                    this.dangDongBoHetHan = true;
                    this.taiDanhSachDon(true);
                }
            }, 1000);
        },
        taiDanhSachDon(silent = false) {
            if (!silent) {
                this.dangTai = true;
            }
            api.get('/api/khach-hang/dat-tour/danh-sach')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.danhSachDon = res.data.data;
                        const tong = this.danhSachDon.length;
                        const sapDienRa = this.danhSachDon.filter(o => o.tab_group === 'upcoming').length;
                        const daHoanThanh = this.danhSachDon.filter(o => o.tab_group === 'completed').length;
                        const daHuy = this.danhSachDon.filter(o => o.tab_group === 'cancelled').length;

                        this.thongKe = { tong, sapDienRa, daHoanThanh, daHuy };
                        this.danhSachTabLoc = [
                            { ma: 'all', nhan: 'Tất cả đơn tour', soLuong: tong },
                            { ma: 'upcoming', nhan: 'Sắp diễn ra', soLuong: sapDienRa },
                            { ma: 'completed', nhan: 'Đã hoàn thành', soLuong: daHoanThanh },
                            { ma: 'cancelled', nhan: 'Đã hủy / Hoàn tiền', soLuong: daHuy }
                        ];
                    }
                })
                .catch(err => {
                    console.error('Lỗi tải danh sách đơn đặt tour:', err);
                })
                .finally(() => {
                    this.dangTai = false;
                    this.dangDongBoHetHan = false;
                });
        },
        taiDanhSachPhieu() {
            api.get('/api/khach-hang/bao-cao-su-co/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.danhSachPhieu = res.data.data;
                    }
                })
                .catch(() => {});
        },
        taiThoiTiet() {
            api.get('/api/thoi-tiet/get-data')
                .then(res => {
                    if (res.data && res.data.data) {
                        this.duLieuThoiTiet = res.data.data;
                    }
                })
                .catch(() => {});
        },
        xuLyGoiHotline() {
            this.$toast.info('Tổng đài Hỗ trợ Du khách Đà Nẵng: 0236 3550 111');
        },
        xuLyMoVe(don) {
            this.donDuocChon = don;
            this.hienModalVe = true;
        },
        moModalDanhGia(don) {
            this.donDuocChon = don;
            this.diemDanhGia = 5;
            this.noiDungDanhGia = '';
            this.hienModalDanhGia = true;
        },
        xuLyTaiHoaDon(don) {
            if (!don) return;
            const cuaSo = window.open('', '_blank', 'width=680,height=720');
            if (cuaSo) {
                cuaSo.document.write(`
                    <html><head><title>Hóa đơn #${don.ma_dat_tour}</title></head>
                    <body style="font-family: Arial, sans-serif; padding: 32px;">
                        <h2>HÓA ĐƠN DỊCH VỤ DU LỊCH SMARTTRIP ĐÀ NẴNG</h2>
                        <p><strong>Mã đặt tour:</strong> #${don.ma_dat_tour}</p>
                        <p><strong>Tour:</strong> ${don.ten_tour}</p>
                        <p><strong>Ngày khởi hành:</strong> ${don.ngay_khoi_hanh} (${don.gio_khoi_hanh || '07:30'})</p>
                        <p><strong>Số lượng khách:</strong> ${don.so_nguoi} khách</p>
                        <p><strong>Trạng thái:</strong> ${don.trang_thai_text}</p>
                        <hr>
                        <h3>Tổng thanh toán (đã gồm VAT): ${this.dinhDangTienVnd(don.thanh_tien)}</h3>
                    </body></html>
                `);
                cuaSo.document.close();
                cuaSo.print();
            }
        },
        xuLyHuyDon(don) {
            if (!don) return;
            this.donDuocChon = don;
            this.lyDoHuyDon = 'Kế hoạch cá nhân thay đổi';
            this.hienModalHuyDon = true;
        },
        moThanhToanVietQr(don) {
            if (!don) return;
            const maDon = don.ma_dat_tour || don.id;
            const expiresAt = don.het_han_giu_cho_ms ? Number(don.het_han_giu_cho_ms) : (Date.now() + 10 * 60 * 1000);
            if (expiresAt <= Date.now()) {
                this.$toast.warning('Đơn này đã hết thời hạn giữ chỗ 10 phút, đang cập nhật trạng thái...');
                this.taiDanhSachDon(true);
                return;
            }
            const storageKey = `smarttrip_qr_tx_${maDon}`;
            const phien = {
                ma_dat_tour: maDon,
                amount: Math.round(Number(don.thanh_tien || 0)),
                partner: don.ten_cong_ty || 'SmartTrip Partner',
                tour_name: don.ten_tour || '',
                expiresAt,
            };
            try {
                localStorage.setItem(storageKey, JSON.stringify(phien));
                sessionStorage.setItem(storageKey, JSON.stringify(phien));
            } catch (e) {}
            this.$router.push({
                path: '/client/giao-dich-thanh-toan',
                query: {
                    ma_dat_tour: maDon,
                    amount: phien.amount,
                    partner: phien.partner,
                    tour_name: phien.tour_name,
                    exp: expiresAt,
                },
            });
        },
        xuLyXoaDonDaHuy(don) {
            if (!don) return;
            this.donCanXoa = don;
            this.hienModalXoaDon = true;
        },
        xacNhanXoaDonDaHuy() {
            if (!this.donCanXoa) return;
            const maDon = this.donCanXoa.ma_dat_tour || this.donCanXoa.id;
            this.dangXoaDonId = maDon;
            api.post('/api/khach-hang/dat-tour/xoa-don', { ma_dat_tour: maDon })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.$toast.success(res.data.message || `Đã xóa đơn #${maDon}!`);
                        this.hienModalXoaDon = false;
                        this.donCanXoa = null;
                        this.taiDanhSachDon(true);
                    } else {
                        this.$toast.error((res.data && res.data.message) || 'Không thể xóa đơn này.');
                    }
                })
                .catch(err => {
                    this.$toast.error((err.response && err.response.data && err.response.data.message) || 'Không thể xóa đơn này.');
                })
                .finally(() => {
                    this.dangXoaDonId = null;
                });
        },
        xacNhanHuyDon() {
            if (!this.donDuocChon) return;
            const lyDo = (this.lyDoHuyDon || '').trim();
            if (!lyDo) {
                this.$toast.warning('Vui lòng nhập lý do hủy đơn tour!');
                return;
            }
            this.dangHuyDon = true;
            api.post('/api/khach-hang/dat-tour/huy-don', {
                ma_dat_tour: this.donDuocChon.ma_dat_tour || this.donDuocChon.id,
                ly_do_huy: lyDo
            }).then(res => {
                if (res.data && res.data.status) {
                    this.$toast.success(res.data.message || 'Yêu cầu hủy tour đã được xử lý!');
                    this.hienModalHuyDon = false;
                    this.taiDanhSachDon();
                } else {
                    this.$toast.error((res.data && res.data.message) || 'Không thể hủy đơn tour này lúc này.');
                }
            }).catch(err => {
                this.$toast.error((err.response && err.response.data && err.response.data.message) || 'Không thể hủy đơn tour này lúc này.');
            }).finally(() => {
                this.dangHuyDon = false;
            });
        },
        xuLyXemDuBao() {
            if (!this.duLieuThoiTiet || !this.duLieuThoiTiet.daily) {
                this.taiThoiTiet();
            }
            this.hienModalThoiTiet = true;
        },
        xuLyGuiDanhGia() {
            if (!this.noiDungDanhGia.trim()) {
                this.$toast.warning('Vui lòng nhập nội dung đánh giá!');
                return;
            }
            api.post('/api/khach-hang/danh-gia/store', {
                ma_tour: this.donDuocChon ? this.donDuocChon.ma_tour : null,
                noi_dung: this.noiDungDanhGia.trim(),
                so_sao: this.diemDanhGia
            }).then(res => {
                if (res.data.status) {
                    this.$toast.success(res.data.message || 'Cảm ơn bạn đã gửi đánh giá!');
                    this.hienModalDanhGia = false;
                    this.noiDungDanhGia = '';
                    this.taiDanhSachDon();
                } else {
                    this.$toast.error(res.data.message || 'Không thể gửi đánh giá lúc này.');
                }
            }).catch(err => {
                this.$toast.error((err.response && err.response.data && err.response.data.message) || 'Không thể kết nối đến máy chủ gửi đánh giá.');
            });
        },
        dongTatCaModal() {
            this.hienModalVe = false;
            this.hienModalDanhGia = false;
            this.hienModalHuyDon = false;
            this.hienModalXoaDon = false;
            this.hienModalThoiTiet = false;
        }
    }
};
</script>

<style scoped>
.quan-ly-don-tour-page {
    max-width: 100%;
    overflow-x: hidden;
    color: #17324D;
}

.quan-ly-don-tour-page .card {
    border-color: #D2E5EE !important;
    box-shadow: 0 4px 18px rgba(23, 50, 77, 0.05) !important;
}

.quan-ly-don-tour-page .text-dark { color: #17324D !important; }
.quan-ly-don-tour-page .text-secondary { color: #3C5972 !important; }
.quan-ly-don-tour-page .text-muted { color: #5F7A91 !important; }
.quan-ly-don-tour-page .text-primary { color: #126782 !important; }
.quan-ly-don-tour-page .text-warning { color: #FFB454 !important; }
.quan-ly-don-tour-page .bg-light { background-color: #F5FAFC !important; }
.quan-ly-don-tour-page .bg-info-subtle { background-color: rgba(23, 190, 187, 0.14) !important; }
.quan-ly-don-tour-page .bg-secondary-subtle {
    background-color: #F5FAFC !important;
    border: 1px solid #D2E5EE;
}
.quan-ly-don-tour-page .border-top { border-color: #D2E5EE !important; }
.quan-ly-don-tour-page .alert-info {
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE !important;
    color: #17324D;
}
.quan-ly-don-tour-page .btn-secondary {
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
}
.quan-ly-don-tour-page .btn-secondary:hover {
    background-color: #D2E5EE;
    color: #17324D;
}
.quan-ly-don-tour-page .btn-outline-secondary {
    border-color: #D2E5EE;
    color: #17324D;
}
.quan-ly-don-tour-page .btn-outline-secondary:hover {
    background-color: #F5FAFC;
    border-color: #126782;
    color: #126782;
}
.quan-ly-don-tour-page .form-control:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.16);
}

/* Color tokens (Variant 1: Ocean-Turquoise, Variant 2: Deep Harbor Navy-Gold) */
.text-pink { color: #126782 !important; }
.text-teal { color: #126782 !important; }
.text-purple { color: #17324D !important; }
.bg-pink { background: linear-gradient(135deg, #126782 0%, #17BEBB 100%) !important; }
.bg-teal-subtle { background-color: rgba(23, 190, 187, 0.14) !important; }
.btn-pink {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border: none;
    color: #FFFFFF;
}
.btn-pink:hover {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    color: #FFFFFF;
}

/* 1. Header */
.badge-service-tag {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
}
.btn-outline-incident {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    color: #17324D;
    font-size: 0.88rem;
    transition: all 0.2s;
}
.btn-outline-incident:hover {
    background: #F5FAFC;
    border-color: #126782;
    color: #126782;
}
.btn-phone-round {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    box-shadow: 0 4px 12px rgba(23, 50, 77, 0.25);
    border: none;
    transition: all 0.2s;
}
.btn-phone-round:hover {
    opacity: 0.95;
    transform: scale(1.05);
}

/* 2. Stat KPI Cards */
.stat-order-card {
    border-color: #D2E5EE !important;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.stat-order-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(18, 103, 130, 0.1) !important;
}
.stat-icon-wrap {
    width: 50px;
    height: 50px;
    flex-shrink: 0;
}
.stat-icon-pink {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
}
.stat-icon-cyan {
    background: rgba(23, 190, 187, 0.14);
    color: #126782;
    border: 1px solid rgba(23, 190, 187, 0.4);
}
.stat-icon-purple {
    background: rgba(255, 180, 84, 0.22);
    color: #17324D;
    border: 1px solid rgba(255, 180, 84, 0.55);
}
.stat-icon-red {
    background: #FEF2F2;
    color: #DC2626;
    border: 1px solid #FECACA;
}
.stat-caption {
    font-size: 0.72rem;
    letter-spacing: 0.4px;
}
.stat-main-val {
    font-size: 1.65rem;
    line-height: 1.1;
}

/* 3. Filter Tabs */
.btn-filter-tab {
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    transition: all 0.2s;
}
.btn-filter-tab:hover {
    background-color: #FFFFFF;
    border-color: #17BEBB;
    color: #17324D;
}
.btn-filter-tab.active {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border-color: #126782;
    color: #FFFFFF;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.25);
}

/* 4. Order Item Cards */
.order-item-card {
    border-color: #D2E5EE !important;
}
.badge-upcoming-pill {
    background: rgba(23, 190, 187, 0.14);
    color: #126782;
    border: 1px solid rgba(23, 190, 187, 0.45);
}
.badge-completed-pill {
    background: rgba(16, 185, 129, 0.12);
    color: #047857;
    border: 1px solid rgba(16, 185, 129, 0.35);
}
.order-thumb-wrap {
    height: 130px;
}
.badge-duration-pill {
    background: rgba(23, 50, 77, 0.84);
    color: #F5FAFC;
    backdrop-filter: blur(4px);
    font-size: 0.7rem;
}
.btn-ticket-pink {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.25);
    border: none;
    transition: all 0.2s;
}
.btn-ticket-pink:hover {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    transform: translateY(-1px);
}
.btn-reorder-purple {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    box-shadow: 0 4px 12px rgba(23, 50, 77, 0.25);
    border: none;
    transition: all 0.2s;
}
.btn-reorder-purple:hover {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    transform: translateY(-1px);
}
.review-prompt-banner {
    background: linear-gradient(135deg, #F5FAFC 0%, rgba(255, 180, 84, 0.18) 100%);
    border: 1px solid #FFB454;
}
.prompt-icon-circle {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
}
.btn-write-review {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.25);
    border: none;
    transition: all 0.2s;
}
.btn-write-review:hover {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    transform: translateY(-1px);
}

/* 5. Right Column Widgets */
.ticket-box {
    border-color: #D2E5EE !important;
}
.guarantee-box {
    border-color: #D2E5EE !important;
}
.btn-outline-incident-full {
    background-color: #F5FAFC;
    border-color: #D2E5EE !important;
    color: #17324D !important;
    transition: all 0.2s;
}
.btn-outline-incident-full:hover {
    background-color: #FFFFFF;
    border-color: #126782 !important;
    color: #126782 !important;
}
.included-services-pill {
    display: inline-flex;
    align-items: flex-start;
    gap: 6px;
    max-width: 100%;
    border-radius: 12px;
    white-space: normal;
    word-break: break-word;
    overflow-wrap: anywhere;
    text-align: left;
    line-height: 1.45;
}
</style>
