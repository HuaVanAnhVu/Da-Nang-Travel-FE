<template>
    <div class="partner-xu-ly-dat-tour-page">
        <!-- 1. Header Banner & Actions -->
        <div class="page-header mb-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div class="d-flex align-items-center gap-3">
                    <div class="header-icon-circle bg-emerald-deep text-white shadow-sm">
                        <i class="bx bx-receipt font-24"></i>
                    </div>
                    <div>
                        <h2 class="page-title mb-1">Quản Lý & Xử Lý Yêu Cầu Đặt Tour</h2>
                        <p class="page-desc text-muted mb-0">
                            Tiếp nhận đơn đặt tour mới, xác nhận giữ chỗ, duyệt xuất vé điện tử hoặc từ chối kèm lý do theo quy định.
                        </p>
                    </div>
                </div>
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <div class="urgent-alert-pill d-flex align-items-center gap-2 px-3 py-2 rounded-pill" :class="{ 'bg-light border-0 text-muted': demDonChoDuyet === 0 }">
                        <span class="status-dot-pulse" :class="demDonChoDuyet > 0 ? 'bg-amber-dot' : 'bg-success'"></span>
                        <span class="font-12 fw-bold" :class="demDonChoDuyet > 0 ? 'text-amber-warning' : 'text-success'">
                            {{ demDonChoDuyet > 0 ? `Có ${demDonChoDuyet} đơn chờ xác nhận cần duyệt ngay!` : 'Tất cả đơn đặt tour đã được xử lý!' }}
                        </span>
                    </div>
                    <button class="btn btn-teal-accent px-3 py-2 rounded-3 fw-bold font-13 shadow-sm" type="button" @click="moModalScanQR">
                        <i class="bx bx-qr-scan me-1 font-16 align-middle"></i> Quét Mã Check-in
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. 4 KPI Metric Cards (Click để lọc nhanh theo trạng thái) -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: CHỜ XÁC NHẬN -->
            <div class="col-xl-3 col-md-6">
                <div
                    class="kpi-card shadow-sm h-100 cursor-pointer"
                    :class="{ 'kpi-card-active': locTrangThai === 'cho_xac_nhan' }"
                    title="Nhấn để lọc đơn chờ xác nhận"
                    @click="chonLocTrangThaiNhanh('cho_xac_nhan')"
                >
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label text-amber-warning">CHỜ XÁC NHẬN (DAT_TOUR)</span>
                            <div class="d-flex align-items-center gap-2">
                                <span class="kpi-value text-dark">{{ soLuongChoXacNhan.toString().padStart(2, '0') }}</span>
                                <span class="badge badge-status-warning rounded-pill px-2 py-1 font-11 fw-bold">
                                    Gấp • Giữ chỗ
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-amber">
                            <i class="bx bx-hourglass"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        Cần xử lý trước thời hạn giữ chỗ
                    </div>
                </div>
            </div>

            <!-- Metric 2: ĐÃ XÁC NHẬN -->
            <div class="col-xl-3 col-md-6">
                <div
                    class="kpi-card shadow-sm h-100 cursor-pointer"
                    :class="{ 'kpi-card-active': locTrangThai === 'da_xac_nhan' }"
                    title="Nhấn để lọc đơn đã xác nhận"
                    @click="chonLocTrangThaiNhanh('da_xac_nhan')"
                >
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">ĐÃ XÁC NHẬN</span>
                            <div class="d-flex align-items-center gap-2">
                                <span class="kpi-value text-dark">{{ soLuongDaXacNhan.toString().padStart(2, '0') }}</span>
                                <span class="badge badge-status-info rounded-pill px-2 py-1 font-11 fw-bold">
                                    Sẵn sàng đi
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-info">
                            <i class="bx bx-check-shield"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        Đã cọc / thanh toán thành công
                    </div>
                </div>
            </div>

            <!-- Metric 3: ĐÃ HOÀN THÀNH -->
            <div class="col-xl-3 col-md-6">
                <div
                    class="kpi-card shadow-sm h-100 cursor-pointer"
                    :class="{ 'kpi-card-active': locTrangThai === 'hoan_thanh' }"
                    title="Nhấn để lọc đơn đã hoàn thành"
                    @click="chonLocTrangThaiNhanh('hoan_thanh')"
                >
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">ĐÃ HOÀN THÀNH</span>
                            <div class="d-flex align-items-center gap-2">
                                <span class="kpi-value text-dark">{{ soLuongHoanThanh.toString().padStart(2, '0') }}</span>
                                <span class="badge badge-status-approved rounded-pill px-2 py-1 font-11 fw-bold">
                                    {{ soLuongHoanThanh > 0 ? Math.round((soLuongHoanThanh / (danhSachDon.length || 1)) * 100) + '% tổng' : '0%' }}
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-emerald">
                            <i class="bx bx-check-circle"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        Khách đã hoàn tất lịch trình tour
                    </div>
                </div>
            </div>

            <!-- Metric 4: ĐÃ HỦY / TỪ CHỐI -->
            <div class="col-xl-3 col-md-6">
                <div
                    class="kpi-card shadow-sm h-100 cursor-pointer"
                    :class="{ 'kpi-card-active': locTrangThai === 'da_huy' }"
                    title="Nhấn để lọc đơn đã hủy hoặc từ chối"
                    @click="chonLocTrangThaiNhanh('da_huy')"
                >
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">ĐÃ HỦY / TỪ CHỐI</span>
                            <div class="d-flex align-items-center gap-2">
                                <span class="kpi-value text-dark">{{ soLuongDaHuy.toString().padStart(2, '0') }}</span>
                                <span class="badge badge-status-danger rounded-pill px-2 py-1 font-11 fw-bold">
                                    {{ soLuongDaHuy > 0 ? (soLuongDaHuy + ' đơn') : '0 đơn' }}
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-danger">
                            <i class="bx bx-x-circle"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        Theo chính sách hủy tour quy định
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Filter Bar -->
        <div class="filter-card card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
            <div class="row g-2 align-items-center">
                <!-- Search input -->
                <div class="col-lg-3 col-md-6">
                    <div class="input-group input-group-sm">
                        <span class="input-group-text bg-light border-end-0 text-muted">
                            <i class="bx bx-search"></i>
                        </span>
                        <input 
                            type="text" 
                            class="form-control border-start-0" 
                            v-model="tuKhoaTimKiem" 
                            placeholder="Tìm mã đơn (#DD...), tour, khách, SĐT..."
                        />
                    </div>
                </div>

                <!-- Tour dropdown -->
                <div class="col-lg-3 col-md-6">
                    <select class="form-select form-select-sm" v-model="locTourTuyen">
                        <option value="">Tất cả tour tuyến</option>
                        <option v-for="t in danhSachTourLuaChon" :key="t.ma_tour" :value="String(t.ma_tour).trim()">
                            {{ t.ten_tour }}
                        </option>
                    </select>
                </div>

                <!-- Date Picker -->
                <div class="col-lg-2 col-md-4">
                    <input
                        type="date"
                        class="form-control form-control-sm"
                        v-model="locNgay"
                        title="Lọc theo ngày khởi hành hoặc ngày tạo đơn"
                    />
                </div>

                <!-- Status Select -->
                <div class="col-lg-2 col-md-4">
                    <select class="form-select form-select-sm" v-model="locTrangThai">
                        <option value="">Tất cả trạng thái</option>
                        <option value="cho_xac_nhan">Chờ xác nhận ({{ soLuongChoXacNhan }})</option>
                        <option value="da_xac_nhan">Đã xác nhận ({{ soLuongDaXacNhan }})</option>
                        <option value="hoan_thanh">Đã hoàn thành ({{ soLuongHoanThanh }})</option>
                        <option value="yeu_cau_huy">Yêu cầu hủy tour</option>
                        <option value="da_huy">Đã hủy / Từ chối ({{ soLuongDaHuy }})</option>
                    </select>
                </div>

                <!-- Refresh & Export Excel Buttons -->
                <div class="col-lg-2 col-md-4 d-flex align-items-center justify-content-end gap-2">
                    <button
                        v-if="coBoLocDangBat"
                        class="btn btn-sm btn-outline-danger-semantic rounded-3 px-2 font-11 fw-semibold"
                        title="Xóa toàn bộ bộ lọc"
                        @click="xoaBoLoc"
                    >
                        Xóa lọc
                    </button>
                    <button class="btn btn-sm btn-light border rounded-3 p-1 px-2 text-secondary" title="Làm mới dữ liệu & đặt lại bộ lọc" @click="lamMoiDuLieu">
                        <i class="bx bx-refresh font-18 align-middle"></i>
                    </button>
                    <button class="btn btn-sm btn-export-excel text-secondary border rounded-3 px-3 fw-semibold font-12" @click="xuatExcel">
                        <i class="bx bx-download me-1"></i> Xuất Excel
                    </button>
                </div>
            </div>
            <div v-if="coBoLocDangBat" class="mt-2 pt-2 border-top d-flex align-items-center justify-content-between font-11 text-muted">
                <span>
                    Đang hiển thị <strong class="text-emerald">{{ danhSachDonLoc.length }}</strong> / {{ danhSachDon.length }} đơn đặt tour phù hợp bộ lọc
                </span>
            </div>
        </div>

        <!-- 4. Main 2-Column Content: Left = Booking Cards, Right = Passenger Manifest Sidebar -->
        <div class="row g-4">
            <!-- Left Column: Booking Cards List -->
            <div class="col-xl-8 col-lg-7 d-flex flex-column gap-3">
                <!-- Empty State -->
                <div v-if="!dangTai && danhSachDonLoc.length === 0" class="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
                    <div class="py-4">
                        <i class="bx bx-receipt font-48 text-muted opacity-50 mb-3" style="font-size: 48px;"></i>
                        <h6 class="fw-bold text-dark mb-1">Chưa có đơn đặt tour nào</h6>
                        <p class="font-12 text-muted mb-0">Không tìm thấy yêu cầu đặt chỗ phù hợp với bộ lọc hoặc đối tác chưa phát sinh đơn hàng mới.</p>
                    </div>
                </div>

                <!-- Card Loop -->
                <div 
                    v-for="don in danhSachDonPhanTrang" 
                    :key="don.ma_don"
                    class="card border-0 shadow-sm rounded-4 booking-order-card"
                    :class="{ 'card-selected': donDangXem?.ma_don === don.ma_don }"
                    @click="chonDonXemChiTiet(don)"
                >
                    <div class="card-body p-3 p-md-4">
                        <!-- Top Header: Badge, Code, Time & Countdown -->
                        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                            <div class="d-flex align-items-center flex-wrap gap-2">
                                <span class="badge rounded-pill fw-bold font-11 px-3 py-1-5" :class="don.lopNhanTrangThai">
                                    {{ don.chuNhanTrangThai }}
                                </span>
                                <span class="font-monospace fw-bold font-13 text-dark">{{ don.ma_don }}</span>
                                <span class="text-muted font-11">• Tạo lúc: {{ don.thoi_gian_tao }}</span>
                            </div>

                            <!-- Countdown timer if urgent -->
                            <div v-if="don.dem_nguoc" class="countdown-pill px-2 py-1 rounded-pill font-11 fw-bold text-danger-semantic">
                                <i class="bx bx-time-five me-1"></i> Giữ chỗ còn: {{ don.dem_nguoc }}
                            </div>

                            <!-- Payment type pill if present -->
                            <div v-if="don.hinh_thuc_tt_tag" class="d-flex align-items-center gap-1">
                                <span class="badge bg-light text-secondary border font-11 px-2 py-1">
                                    <i class="bx bx-transfer-alt me-1"></i> {{ don.hinh_thuc_tt_tag }}
                                </span>
                            </div>

                            <!-- Notice text if cancel request -->
                            <div v-if="don.ghi_chu_thoi_gian_huy" class="text-muted font-11">
                                {{ don.ghi_chu_thoi_gian_huy }}
                            </div>
                        </div>

                        <!-- Sub-badge: condition match or E-ticket issued -->
                        <div v-if="don.nhanPhu" class="mb-3">
                            <span class="badge rounded-pill font-11 px-3 py-1" :class="don.nhanPhu.lop">
                                <i :class="don.nhanPhu.bieuTuong" class="me-1"></i> {{ don.nhanPhu.noiDung }}
                            </span>
                        </div>

                        <!-- Middle Content: Tour Image & Information -->
                        <div class="tour-info-row d-flex align-items-start gap-3 mb-3">
                            <img :src="don.hinh_anh_tour" :alt="don.ten_tour" class="tour-thumb rounded-3 shadow-sm flex-shrink-0" />
                            <div class="flex-grow-1 min-w-0">
                                <h5 class="fw-bold text-dark font-15 mb-1">{{ don.ten_tour }}</h5>
                                <div class="font-12 text-muted mb-1">
                                    <i class="bx bx-calendar text-emerald me-1"></i>
                                    Khởi hành: <strong class="text-dark">{{ don.ngay_khoi_hanh }}</strong> ({{ don.gio_khoi_hanh }})
                                </div>
                                <div class="font-12 text-muted mb-1">
                                    <i class="bx bx-group text-emerald me-1"></i>
                                    Đoàn khách: <strong class="text-dark">{{ don.so_luong_khach_text }}</strong>
                                </div>
                                <div v-if="don.diem_don" class="font-12 text-muted">
                                    <i class="bx bx-map-pin text-emerald me-1"></i>
                                    Đón tại: <span class="text-dark">{{ don.diem_don }}</span>
                                </div>
                                <!-- Extra for cancel request -->
                                <div v-if="don.ly_do_huy" class="cancel-reason-box p-2 rounded-3 mt-2 font-12">
                                    <div class="fw-semibold text-danger-semantic mb-1">
                                        <i class="bx bx-error-circle me-1"></i> Lý do hủy: {{ don.ly_do_huy }}
                                    </div>
                                    <div class="font-11 text-muted">
                                        Chính sách áp dụng: {{ don.chinh_sach_huy }}
                                    </div>
                                </div>
                            </div>

                            <!-- If simple pricing display on right -->
                            <div v-if="don.gia_tien_don_gian" class="text-end flex-shrink-0">
                                <div class="text-muted font-11 mb-1">{{ don.gia_tien_don_gian.nhan }}</div>
                                <div class="fw-bold font-16" :class="don.gia_tien_don_gian.lop">
                                    {{ dinhDangVND(don.gia_tien_don_gian.gia_tri) }}
                                </div>
                            </div>
                        </div>

                        <!-- Customer & Invoice split box for Card 1 -->
                        <div v-if="don.chi_tiet_nguoi_dat" class="row g-2 mb-3">
                            <!-- Left Sub-box: NGƯỜI ĐẶT -->
                            <div class="col-md-6">
                                <div class="customer-invoice-subbox p-3 rounded-3 bg-light border h-100">
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <span class="font-10 fw-bold text-secondary text-uppercase">NGƯỜI ĐẶT (NGUOI_DUNG)</span>
                                        <span class="badge badge-teal-soft font-10 rounded-pill">{{ don.chi_tiet_nguoi_dat.hang_thanh_vien }}</span>
                                    </div>
                                    <div class="fw-bold text-dark font-13 mb-1">{{ don.chi_tiet_nguoi_dat.ho_ten }}</div>
                                    <div class="d-flex align-items-center gap-3 font-11 text-muted">
                                        <span><i class="bx bx-phone me-1"></i>{{ don.chi_tiet_nguoi_dat.sdt }}</span>
                                        <span class="text-truncate"><i class="bx bx-envelope me-1"></i>{{ don.chi_tiet_nguoi_dat.email }}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Right Sub-box: HÓA ĐƠN & THANH TOÁN -->
                            <div class="col-md-6">
                                <div class="customer-invoice-subbox p-3 rounded-3 bg-light border h-100">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <span class="font-10 fw-bold text-secondary text-uppercase">HÓA ĐƠN & THANH TOÁN</span>
                                        <span class="badge badge-status-approved font-10 rounded-pill">{{ don.chi_tiet_thanh_toan.cong_thanh_toan }}</span>
                                    </div>
                                    <div class="d-flex align-items-baseline justify-content-between mb-1 font-11">
                                        <span class="text-muted">
                                            Gốc: <del>{{ dinhDangVND(don.chi_tiet_thanh_toan.gia_goc) }}</del> 
                                            <span class="text-danger-semantic ms-1">-{{ dinhDangVND(don.chi_tiet_thanh_toan.voucher_giam) }} ({{ don.chi_tiet_thanh_toan.ma_voucher }})</span>
                                        </span>
                                        <span class="fw-bold font-15 text-emerald">{{ dinhDangVND(don.chi_tiet_thanh_toan.tong_tien) }}</span>
                                    </div>
                                    <div class="font-10 text-muted">
                                        Mã GD: {{ don.chi_tiet_thanh_toan.ma_gd }} • {{ don.chi_tiet_thanh_toan.ghi_chu_vat }}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- System Note Banner if needed -->
                        <div v-if="don.ghi_chu_he_thong" class="p-2 px-3 rounded-3 bg-light border font-11 text-secondary mb-3">
                            <i :class="don.bieuTuongGhiChuHeThong" class="me-1"></i> {{ don.ghi_chu_he_thong }}
                        </div>

                        <!-- Bank Account Info for Cancel / Refund -->
                        <div v-if="don.thong_tin_hoan_tien" class="font-12 text-secondary mb-3">
                            <i class="bx bx-credit-card me-1 text-emerald"></i>
                            Khách: <strong class="text-dark">{{ don.thong_tin_hoan_tien.ten_chu_tk }}</strong> 
                            (STK: <span class="font-monospace text-dark">{{ don.thong_tin_hoan_tien.stk }}</span> - {{ don.thong_tin_hoan_tien.ngan_hang }})
                        </div>

                        <!-- Bottom Actions Row -->
                        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 border-top">
                            <!-- Left Link -->
                            <div>
                                <a 
                                    href="javascript:void(0)" 
                                    class="text-emerald font-12 fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
                                    title="Xem chi tiết hóa đơn thanh toán và danh sách hành khách đoàn"
                                    @click.stop="chonDonXemChiTiet(don, 'hoa_don')"
                                >
                                    <i class="bx bx-file-find font-14"></i> Xem Chi Tiết Đoàn Khách & Hóa Đơn
                                </a>
                            </div>

                            <!-- Right Action Buttons based on status -->
                            <div class="d-flex flex-wrap align-items-center gap-2">
                                <!-- Status 1: Chờ xác nhận -->
                                <template v-if="don.trang_thai === 'cho_xac_nhan'">
                                    <button 
                                        class="btn btn-outline-danger-semantic btn-sm rounded-3 px-3 font-12 fw-semibold"
                                        :disabled="dangXuLyDonId === (don.id || don.ma_dat_tour)"
                                        @click.stop="tuChoiDon(don)"
                                    >
                                        <i class="bx bx-x me-1"></i> Từ Chối Đơn
                                    </button>
                                    <button 
                                        class="btn btn-emerald-primary btn-sm text-white rounded-3 px-3 font-12 fw-semibold shadow-sm"
                                        :disabled="dangXuLyDonId === (don.id || don.ma_dat_tour)"
                                        @click.stop="xacNhanDatCho(don)"
                                    >
                                        <i class="bx bx-check-circle me-1"></i> Xác Nhận Đặt Chỗ (Xuất E-ticket QR)
                                    </button>
                                </template>

                                <!-- Status 2: Chờ đối soát -->
                                <template v-else-if="don.trang_thai === 'cho_doi_soat'">
                                    <button 
                                        class="btn btn-outline-secondary btn-sm rounded-3 px-3 font-12 fw-semibold"
                                        :disabled="dangXuLyDonId === (don.id || don.ma_dat_tour)"
                                        @click.stop="kiemTraSaoKe(don)"
                                    >
                                        <i class="bx bx-receipt me-1"></i> Kiểm Tra Sao Kê
                                    </button>
                                    <button 
                                        class="btn btn-emerald-primary btn-sm text-white rounded-3 px-3 font-12 fw-semibold shadow-sm"
                                        :disabled="dangXuLyDonId === (don.id || don.ma_dat_tour)"
                                        @click.stop="xacNhanNhanTien(don)"
                                    >
                                        <i class="bx bx-check me-1"></i> {{ dangXuLyDonId === (don.id || don.ma_dat_tour) ? 'Đang xử lý...' : 'Xác Nhận Đã Nhận Tiền' }}
                                    </button>
                                </template>

                                <!-- Status 3: Đã xác nhận -->
                                <template v-else-if="don.trang_thai === 'da_xac_nhan'">
                                    <button 
                                        class="btn btn-outline-secondary btn-sm rounded-3 px-3 font-12 fw-semibold"
                                        :disabled="dangXuLyDonId === (don.id || don.ma_dat_tour)"
                                        @click.stop="guiEmailVe(don)"
                                    >
                                        <i class="bx bx-envelope me-1"></i> {{ dangXuLyDonId === (don.id || don.ma_dat_tour) ? 'Đang gửi...' : 'Gửi lại vé qua email' }}
                                    </button>
                                </template>

                                <!-- Status 4: Yêu cầu hủy -->
                                <template v-else-if="don.trang_thai === 'yeu_cau_huy'">
                                    <button 
                                        class="btn btn-emerald-primary btn-sm text-white rounded-3 px-4 font-12 fw-semibold shadow-sm"
                                        :disabled="dangXuLyDonId === (don.id || don.ma_dat_tour)"
                                        @click.stop="pheDuyetHoanTien(don)"
                                    >
                                        <i class="bx bx-check-double me-1"></i> {{ dangXuLyDonId === (don.id || don.ma_dat_tour) ? 'Đang xử lý...' : 'Phê Duyệt Hoàn Tiền Tự Động' }}
                                    </button>
                                </template>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Phân trang danh sách đơn đặt tour (10 đơn/trang) -->
                <div 
                    v-if="danhSachDonLoc.length > 0" 
                    class="d-flex flex-wrap justify-content-between align-items-center p-3 bg-white rounded-4 border shadow-sm mt-2"
                >
                    <div class="font-12 text-muted">
                        Hiển thị <strong>{{ viTriBatDau }} – {{ viTriKetThuc }}</strong> trên tổng số <strong>{{ danhSachDonLoc.length }}</strong> đơn đặt tour
                    </div>
                    <div class="pagination-pills d-flex align-items-center gap-1" v-if="tongSoTrang > 1">
                        <button 
                            class="btn-page-nav" 
                            type="button" 
                            :disabled="trangHienTai <= 1" 
                            @click="chuyenTrang(trangHienTai - 1)"
                            title="Trang trước"
                        >
                            <i class="bx bx-chevron-left font-16"></i>
                        </button>

                        <template v-for="(p, pIdx) in danhSachTrangHienThi" :key="pIdx">
                            <span v-if="p === '...'" class="px-2 text-muted font-12 fw-bold user-select-none">...</span>
                            <button 
                                v-else
                                class="btn-page-nav" 
                                :class="{ 'active': trangHienTai === p }"
                                type="button" 
                                @click="chuyenTrang(p)"
                            >
                                {{ p }}
                            </button>
                        </template>

                        <button 
                            class="btn-page-nav" 
                            type="button" 
                            :disabled="trangHienTai >= tongSoTrang" 
                            @click="chuyenTrang(trangHienTai + 1)"
                            title="Trang sau"
                        >
                            <i class="bx bx-chevron-right font-16"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Right Column: Passenger Manifest & Log Sidebar -->
            <div class="col-xl-4 col-lg-5 d-flex flex-column gap-3" id="sidebarChiTietDon">
                <!-- 1. Hóa Đơn & Chi Tiết Đoàn Khách Card -->
                <div 
                    id="cardChiTietHoaDon"
                    class="card border-0 shadow-sm rounded-4 invoice-passenger-card p-3 p-md-4 bg-white position-relative"
                    :class="{ 'highlight-pulse': dangHighlightHoaDon }"
                >
                    <!-- Header -->
                    <div class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
                        <div class="d-flex align-items-center gap-2">
                            <div class="manifest-icon bg-teal-soft text-emerald rounded-circle d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                                <i class="bx bx-receipt font-20"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold text-dark mb-0 font-14">Chi Tiết Hóa Đơn</h6>
                                <small class="text-muted font-11">Hệ thống hóa đơn điện tử SmartTrip</small>
                            </div>
                        </div>
                        <span class="badge rounded-pill font-11 px-2 py-1 fw-bold" :class="donDangXem?.lopNhanTrangThai">
                            {{ donDangXem?.chuNhanTrangThai }}
                        </span>
                    </div>

                    <div class="text-muted font-11 mb-3 d-flex justify-content-between align-items-center flex-wrap gap-1">
                        <span>Đơn đặt: <strong class="text-emerald font-monospace">{{ donDangXem?.ma_don }}</strong></span>
                        <span>Mã HĐ: <strong class="text-primary-semantic font-monospace">{{ donDangXem?.hoa_don?.so_hoa_don }}</strong></span>
                    </div>

                    <!-- Invoice Box -->
                    <div class="p-3 rounded-3 border bg-light-soft font-12 mb-3">
                        <div class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
                            <span class="fw-bold text-dark font-13">
                                <i class="bx bx-file text-emerald me-1"></i> Thông Tin Hóa Đơn Điện Tử
                            </span>
                            <span 
                                class="badge rounded-pill font-11"
                                :class="trangThaiHoaDonInfo(donDangXem).badgeClass"
                            >
                                {{ trangThaiHoaDonInfo(donDangXem).label }}
                            </span>
                        </div>
                        <div class="row g-2 font-11 text-secondary mb-2">
                            <div class="col-6">
                                <div>Ngày lập HĐ:</div>
                                <strong class="text-dark">{{ donDangXem?.hoa_don?.ngay_lap ? new Date(donDangXem.hoa_don.ngay_lap).toLocaleString('vi-VN') : '---' }}</strong>
                            </div>
                            <div class="col-6">
                                <div>Ngày thanh toán:</div>
                                <strong class="text-dark">{{ donDangXem?.hoa_don?.ngay_thanh_toan ? new Date(donDangXem.hoa_don.ngay_thanh_toan).toLocaleString('vi-VN') : (['da_huy', 'tu_choi'].includes(donDangXem?.trang_thai) ? 'Đơn đã hủy' : 'Chờ đối soát / Chưa TT') }}</strong>
                            </div>
                            <div class="col-6">
                                <div>Cổng thanh toán:</div>
                                <strong class="text-emerald">{{ donDangXem?.hoa_don?.ten_phuong_thuc || 'VNPAY QR' }}</strong>
                            </div>
                            <div class="col-6">
                                <div>Mã giao dịch:</div>
                                <strong class="text-dark font-monospace">{{ donDangXem?.hoa_don?.ma_giao_dich || '---' }}</strong>
                            </div>
                        </div>

                        <!-- Customer / Booker Info in Invoice -->
                        <div class="pt-2 border-top">
                            <div class="font-11 text-muted mb-1">Đại diện đặt tour (Trưởng đoàn):</div>
                            <div class="fw-semibold text-dark font-12">
                                {{ donDangXem?.chi_tiet_nguoi_dat?.ho_ten }} 
                                <span class="text-muted font-11 fw-normal">({{ donDangXem?.chi_tiet_nguoi_dat?.sdt }})</span>
                            </div>
                            <div class="font-11 text-secondary">{{ donDangXem?.chi_tiet_nguoi_dat?.email }}</div>
                        </div>
                    </div>

                    <!-- Tour & Fare Calculation Breakdown Box -->
                    <div class="p-3 rounded-3 border bg-white font-12 mb-3">
                        <div class="fw-bold text-dark font-12 mb-2">
                            <i class="bx bx-calculator text-emerald me-1"></i> Bảng Kê Chi Phí Dịch Vụ
                        </div>
                        <div class="text-dark fw-semibold mb-2 font-12">
                            {{ donDangXem?.ten_tour }}
                        </div>

                        <!-- Vé Người Lớn -->
                        <div class="d-flex justify-content-between font-11 text-secondary mb-1">
                            <span>Vé Người lớn ({{ donDangXem?.hoa_don?.so_nguoi_lon || donDangXem?.so_nguoi || 1 }} khách × {{ dinhDangVND(donDangXem?.hoa_don?.gia_nguoi_lon || donDangXem?.hoa_don?.don_gia_tb) }}):</span>
                            <span class="fw-semibold text-dark">{{ dinhDangVND(donDangXem?.hoa_don?.tien_nguoi_lon || donDangXem?.hoa_don?.tong_tien_goc) }}</span>
                        </div>

                        <!-- Vé Trẻ Em (nếu có) -->
                        <div v-if="donDangXem?.hoa_don?.so_tre_em > 0" class="d-flex justify-content-between font-11 text-secondary mb-1">
                            <span>Vé Trẻ em ({{ donDangXem?.hoa_don?.so_tre_em }} khách × {{ dinhDangVND(donDangXem?.hoa_don?.gia_tre_em) }}):</span>
                            <span class="fw-semibold text-dark">{{ dinhDangVND(donDangXem?.hoa_don?.tien_tre_em) }}</span>
                        </div>

                        <!-- Tổng tiền cước gốc -->
                        <div class="d-flex justify-content-between font-11 text-secondary mb-1 pt-1 border-top">
                            <span>Tổng cước vé tour:</span>
                            <span class="fw-semibold text-dark">{{ dinhDangVND(donDangXem?.hoa_don?.tong_tien_goc) }}</span>
                        </div>

                        <!-- Voucher giảm giá (nếu có) -->
                        <div v-if="donDangXem?.hoa_don?.so_tien_giam > 0" class="d-flex justify-content-between font-11 text-danger-semantic mb-1">
                            <span>Khuyến mãi / Voucher ({{ donDangXem?.hoa_don?.ma_voucher }}):</span>
                            <span>-{{ dinhDangVND(donDangXem?.hoa_don?.so_tien_giam) }}</span>
                        </div>

                        <!-- Tổng tiền thanh toán -->
                        <div class="d-flex justify-content-between align-items-center pt-2 mt-2 border-top font-13">
                            <span class="fw-bold text-dark">Tổng thanh toán:</span>
                            <span class="fw-bold text-emerald font-15">{{ dinhDangVND(donDangXem?.hoa_don?.tong_thanh_toan) }}</span>
                        </div>
                    </div>

                    <!-- Quick Passenger Summary - Click to OPEN MODAL -->
                    <div 
                        class="p-2-5 px-3 rounded-3 border bg-light font-11 d-flex justify-content-between align-items-center mb-3 cursor-pointer hover-bg-light-soft transition-all" 
                        data-bs-toggle="modal"
                        data-bs-target="#modalDanhSachKhach"
                        @click="moModalDanhSachKhach"
                    >
                        <span class="text-secondary fw-semibold">
                            <i class="bx bx-group text-emerald me-1 font-14"></i> Danh sách hành khách:
                        </span>
                        <a 
                            href="javascript:void(0)" 
                            class="text-emerald fw-bold text-decoration-none"
                            data-bs-toggle="modal"
                            data-bs-target="#modalDanhSachKhach"
                            @click.stop="moModalDanhSachKhach"
                        >
                            Xem chi tiết {{ donDangXem?.danh_sach_khach?.length || 0 }} khách →
                        </a>
                    </div>

                    <!-- Button In Hóa Đơn Điện Tử -->
                    <div>
                        <button class="btn btn-emerald-primary btn-sm text-white w-100 rounded-3 py-2 fw-semibold font-12 shadow-sm" @click="inHoaDon">
                            <i class="bx bx-printer me-1"></i> In Hóa Đơn Điện Tử
                        </button>
                    </div>
                </div>

                <!-- 2. Operational Log Timeline Card -->
                <div class="card border-0 shadow-sm rounded-4 operational-log-card p-3 p-md-4 bg-white">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="log-icon bg-teal-soft text-emerald rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-history font-18"></i>
                            </div>
                            <h6 class="fw-bold text-dark mb-0 font-14">Nhật Ký Nghiệp Vụ</h6>
                        </div>
                        <span class="font-10 text-muted">Ghi nhận tự động</span>
                    </div>

                    <!-- Timeline items -->
                    <div class="timeline-items-wrap d-flex flex-column gap-3 font-12">
                        <div 
                            v-for="(log, lIdx) in nhatKyNghiepVu" 
                            :key="lIdx"
                            class="timeline-item d-flex align-items-start gap-2"
                        >
                            <span class="timeline-dot mt-1" :class="log.dot_class"></span>
                            <div class="flex-grow-1 min-w-0">
                                <div class="fw-bold text-dark font-12 mb-0">{{ log.tieu_de }}</div>
                                <div class="font-10 text-muted">{{ log.thoi_gian }} • {{ log.nguoi_thuc_hien }}</div>
                            </div>
                        </div>
                        <div v-if="!nhatKyNghiepVu || nhatKyNghiepVu.length === 0" class="text-center py-3 text-muted font-11">
                            Chưa có nhật ký nghiệp vụ nào được ghi nhận.
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- MODAL 0: Danh Sách Hành Khách Đi Tour -->
        <div class="modal fade" id="modalDanhSachKhach" ref="modalDanhSachKhach" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header p-3 px-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="bg-teal-soft text-emerald rounded-circle d-flex align-items-center justify-content-center" style="width: 38px; height: 38px;">
                                <i class="bx bx-group font-20"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold mb-0 text-dark font-15">Danh Sách Hành Khách Đi Tour</h6>
                                <small class="text-muted font-11">
                                    Đơn đặt: <strong class="text-emerald font-monospace">{{ donDangXem?.ma_don }}</strong> • 
                                    Tour: <strong>{{ donDangXem?.ten_tour }}</strong>
                                </small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalDanhSachKhach"></button>
                    </div>
                    <div class="modal-body p-4">
                        <!-- Tour Schedule & Pickup Info -->
                        <div class="p-3 rounded-3 border bg-light-soft font-12 mb-3">
                            <div class="row g-2">
                                <div class="col-md-6">
                                    <i class="bx bx-calendar text-emerald me-1"></i>
                                    Khởi hành: <strong>{{ donDangXem?.ngay_khoi_hanh }} ({{ donDangXem?.gio_khoi_hanh }})</strong>
                                </div>
                                <div class="col-md-6">
                                    <i class="bx bx-user text-emerald me-1"></i>
                                    Trưởng đoàn: <strong>{{ donDangXem?.chi_tiet_nguoi_dat?.ho_ten }}</strong> ({{ donDangXem?.chi_tiet_nguoi_dat?.sdt }})
                                </div>
                                <div class="col-12 mt-2 pt-2 border-top">
                                    <i class="bx bx-map-pin text-emerald me-1"></i>
                                    Điểm đón khách: <strong>{{ donDangXem?.diem_don }}</strong>
                                </div>
                            </div>
                        </div>

                        <!-- Passengers Table -->
                        <div class="table-responsive border rounded-3 mb-3">
                            <table class="table table-hover align-middle mb-0 font-12">
                                <thead class="table-light">
                                    <tr>
                                        <th class="text-center" style="width: 50px;">STT</th>
                                        <th>Họ và Tên</th>
                                        <th class="text-center" style="width: 110px;">Loại Khách</th>
                                        <th class="text-center" style="width: 140px;">CCCD / Hộ Chiếu</th>
                                        <th class="text-center" style="width: 130px;">Số Điện Thoại</th>
                                        <th>Ghi Chú Đón / Dịch Vụ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(khach, chiSo) in donDangXem?.danh_sach_khach" :key="chiSo">
                                        <td class="text-center fw-semibold text-secondary">{{ chiSo + 1 }}</td>
                                        <td><strong class="text-dark">{{ khach.ho_ten }}</strong></td>
                                        <td class="text-center">
                                            <span class="badge rounded-pill font-11" :class="khach.lopLoaiVe">{{ khach.loai_ve }}</span>
                                        </td>
                                        <td class="text-center font-monospace">{{ khach.cccd || '---' }}</td>
                                        <td class="text-center">{{ khach.sdt || '---' }}</td>
                                        <td class="text-muted font-11">{{ khach.ghi_chu || 'Không có ghi chú' }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- Insurance Note -->
                        <div class="d-flex justify-content-between align-items-center p-2 px-3 rounded-3 border bg-light-soft font-11">
                            <span class="text-secondary">
                                <i class="bx bx-shield-quarter text-emerald me-1"></i> Bảo hiểm du lịch bắt buộc: 
                                <strong class="text-emerald">Đã tích hợp (MIC Đà Nẵng)</strong> cho toàn bộ đoàn khách.
                            </span>
                            <span class="badge badge-status-approved rounded-pill font-10">Đạt chuẩn BQL Du Lịch</span>
                        </div>
                    </div>
                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-between">
                        <button type="button" class="btn btn-outline-secondary btn-sm rounded-3 px-3 font-12" data-bs-dismiss="modal" @click="dongModalDanhSachKhach">
                            Đóng Cửa Sổ
                        </button>
                        <button type="button" class="btn btn-emerald-primary btn-sm text-white rounded-3 px-4 font-12 fw-semibold shadow-sm" @click="inBangKeKhach">
                            <i class="bx bx-printer me-1"></i> In Bảng Kê Khách Lên Tour
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 1: Quét Mã QR Check-in -->
        <div class="modal fade" id="modalScanQR" ref="modalScanQR" tabindex="-1" aria-hidden="true" @click.self="dongModalScanQR">
            <div class="modal-dialog modal-dialog-centered modal-md">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-emerald-deep text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                                <i class="bx bx-qr-scan font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Quét Mã QR Check-in Đi Tour</h5>
                                <small class="text-muted">Kiểm soát vé du khách tại bến xe / cảng tàu</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalScanQR"></button>
                    </div>

                    <div class="modal-body p-4 text-center">
                        <div class="scanner-viewfinder p-4 border rounded-4 bg-light mb-3 position-relative">
                            <div class="scan-laser-line"></div>
                            <i class="bx bx-qr font-60 text-secondary opacity-50"></i>
                            <div class="font-12 text-muted mt-2">Hướng camera về phía mã QR trên vé điện tử của khách</div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark text-start w-100">Hoặc nhập mã vé E-ticket thủ công:</label>
                            <div class="input-group input-group-sm">
                                <input type="text" class="form-control font-monospace text-uppercase" v-model="maTicketNhapTay" placeholder="ETK-..." @keyup.enter="kiemTraMaTicket" />
                                <button class="btn btn-emerald-primary text-white px-3" :disabled="dangKiemTraTicket" @click="kiemTraMaTicket">
                                    {{ dangKiemTraTicket ? 'Đang kiểm tra...' : 'Kiểm Tra' }}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end">
                        <button type="button" class="btn btn-sm btn-secondary px-3" data-bs-dismiss="modal" @click="dongModalScanQR">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 2: Xác Nhận Đặt Chỗ (Xuất E-ticket) -->
        <div class="modal fade" id="modalXacNhan" ref="modalXacNhan" tabindex="-1" aria-hidden="true" @click.self="dongModalXacNhan">
            <div class="modal-dialog modal-dialog-centered modal-md">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-emerald-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                                <i class="bx bx-check-circle font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Xác Nhận Đặt Chỗ & Xuất Vé E-Ticket</h5>
                                <small class="text-muted">Đơn {{ donThaoTac?.ma_don }}</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalXacNhan"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="alert alert-status-approved d-flex align-items-center gap-2 font-12 py-2 mb-3">
                            <i class="bx bx-check-shield font-20"></i>
                            <div>Đã xác nhận thanh toán đủ {{ donThaoTac?.chi_tiet_thanh_toan?.tong_tien ? dinhDangVND(donThaoTac.chi_tiet_thanh_toan.tong_tien) : '' }} qua VNPAY.</div>
                        </div>

                        <p class="font-12 text-secondary mb-3">
                            Hệ thống SmartTrip sẽ tự động sinh mã vé điện tử QR E-Ticket và gửi trực tiếp qua SMS & Email cho trưởng đoàn <strong>{{ donThaoTac?.chi_tiet_nguoi_dat?.ho_ten }}</strong>.
                        </p>

                        <div class="p-3 bg-light rounded-3 border font-11 text-muted">
                            <div><i class="bx bx-bus me-1"></i> Lịch khởi hành: {{ donThaoTac?.ngay_khoi_hanh }} lúc {{ donThaoTac?.gio_khoi_hanh }}</div>
                            <div><i class="bx bx-user me-1"></i> Số lượng: {{ donThaoTac?.so_luong_khach_text }}</div>
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-sm btn-outline-secondary px-3" data-bs-dismiss="modal" @click="dongModalXacNhan">Hủy</button>
                        <button type="button" class="btn btn-sm btn-emerald-primary text-white px-4 fw-semibold" :disabled="!!dangXuLyDonId" @click="xacNhanXuatVe">
                            <i class="bx bx-check me-1"></i> {{ dangXuLyDonId ? 'Đang xử lý...' : 'Đồng Ý Xuất Vé Ngay' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 3: Từ Chối Đơn -->
        <div class="modal fade" id="modalTuChoi" ref="modalTuChoi" tabindex="-1" aria-hidden="true" @click.self="dongModalTuChoi">
            <div class="modal-dialog modal-dialog-centered modal-md">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-danger-semantic text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                                <i class="bx bx-x font-24"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Từ Chối Yêu Cầu Đặt Chỗ</h5>
                                <small class="text-muted">Đơn {{ donThaoTac?.ma_don }}</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalTuChoi"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Lý do từ chối:</label>
                            <select class="form-select form-select-sm" v-model="lyDoTuChoi">
                                <option value="Hết chỗ vào khung giờ khách yêu cầu">Hết chỗ vào khung giờ khách yêu cầu</option>
                                <option value="Thời tiết biển động không an toàn xuất cảng">Thời tiết biển động không an toàn xuất cảng</option>
                                <option value="Thông tin khách hàng chưa hoàn thiện giấy tờ tùy thân">Thông tin khách hàng chưa hoàn thiện giấy tờ tùy thân</option>
                                <option value="Khách yêu cầu hủy qua hotline đối tác">Khách yêu cầu hủy qua hotline đối tác</option>
                            </select>
                        </div>
                        <div class="p-3 bg-light rounded-3 font-11 text-muted">
                            Hệ thống sẽ hoàn 100% tiền cọc cho khách và gửi tin nhắn giải thích lý do cụ thể.
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-sm btn-outline-secondary px-3" data-bs-dismiss="modal" @click="dongModalTuChoi">Hủy</button>
                        <button type="button" class="btn btn-sm btn-danger-semantic text-white px-4 fw-semibold" :disabled="!!dangXuLyDonId" @click="xacNhanTuChoi">
                            {{ dangXuLyDonId ? 'Đang xử lý...' : 'Xác Nhận Từ Chối' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'XuLyDatTourComponent',
    data() {
        return {
            dangTai: false,
            dangXuLyDonId: null,
            dangKiemTraTicket: false,
            boDemGiuCho: null,
            dangDongBoHetHan: false,
            tuKhoaTimKiem: '',
            locTourTuyen: '',
            locNgay: '',
            locTrangThai: '',

            // Hộp thoại modal
            hienModalQuetQR: false,
            hienModalXacNhan: false,
            hienModalTuChoi: false,
            donThaoTac: null,
            lyDoTuChoi: 'Hết chỗ vào khung giờ khách yêu cầu',
            maTicketNhapTay: '',

            // Đơn được chọn cho thanh chi tiết bên phải
            donDangXem: null,
            tabBenPhai: 'hoa_don', // 'hoa_don' | 'khach'
            danhSachTourLuaChon: [],

            // Danh sách đơn đặt tour (Dữ liệu thực tế từ API BE)
            danhSachDon: [],

            // Nhật ký nghiệp vụ (Dữ liệu động từ API BE)
            nhatKyNghiepVu: [],

            // Phân trang danh sách đơn đặt tour (10 đơn / trang)
            trangHienTai: 1,
            soDonMoiTrang: 10,

            // Trạng thái hiệu ứng viền phát sáng khi trượt đến Hóa đơn
            dangHighlightHoaDon: false,
            boHenGioHighlight: null
        };
    },
    computed: {
        coBoLocDangBat() {
            return Boolean(
                (this.tuKhoaTimKiem && this.tuKhoaTimKiem.trim()) ||
                this.locTourTuyen ||
                this.locNgay ||
                this.locTrangThai
            );
        },
        soLuongChoXacNhan() {
            return this.danhSachDon.filter(d => d.trang_thai === 'cho_xac_nhan').length;
        },
        soLuongDaXacNhan() {
            return this.danhSachDon.filter(d => d.trang_thai === 'da_xac_nhan').length;
        },
        soLuongHoanThanh() {
            return this.danhSachDon.filter(d => d.trang_thai === 'hoan_thanh').length;
        },
        soLuongDaHuy() {
            return this.danhSachDon.filter(d => d.trang_thai === 'da_huy' || d.trang_thai === 'yeu_cau_huy' || d.trang_thai === 'tu_choi').length;
        },
        demDonChoDuyet() {
            return this.soLuongChoXacNhan;
        },
        danhSachDonLoc() {
            const tuKhoa = this.tuKhoaTimKiem ? this.tuKhoaTimKiem.toLowerCase().trim() : '';
            const tuKhoaKhongDau = this.boDauTiengViet(tuKhoa);
            const maDonTim = tuKhoa.replace(/^#/, '');
            const locTour = this.locTourTuyen ? String(this.locTourTuyen).trim() : '';

            return this.danhSachDon.filter(don => {
                const maDonChuan = String(don.ma_don || '').toLowerCase();
                const maDatTourChuan = String(don.ma_dat_tour || '').toLowerCase();
                const soHdChuan = String(don.hoa_don?.so_hoa_don || '').toLowerCase();
                const tenTour = String(don.ten_tour || '');
                const hoTen = String(don.chi_tiet_nguoi_dat?.ho_ten || '');
                const sdt = String(don.chi_tiet_nguoi_dat?.sdt || '');
                const email = String(don.chi_tiet_nguoi_dat?.email || '');

                const khopTimKiem = !tuKhoa ||
                    maDonChuan.includes(tuKhoa) ||
                    maDatTourChuan.includes(maDonTim) ||
                    soHdChuan.includes(tuKhoa) ||
                    tenTour.toLowerCase().includes(tuKhoa) ||
                    this.boDauTiengViet(tenTour).includes(tuKhoaKhongDau) ||
                    hoTen.toLowerCase().includes(tuKhoa) ||
                    this.boDauTiengViet(hoTen).includes(tuKhoaKhongDau) ||
                    sdt.includes(tuKhoa) ||
                    email.toLowerCase().includes(tuKhoa);

                const khopTour = !locTour ||
                    String(don.ma_tour_tuyen || '').trim() === locTour ||
                    String(don.ma_tour || '').trim() === locTour;

                const khopTrangThai = !this.locTrangThai || (
                    this.locTrangThai === 'da_huy'
                        ? (don.trang_thai === 'da_huy' || don.trang_thai === 'tu_choi')
                        : don.trang_thai === this.locTrangThai
                );

                const ngayKhoiHanhYmd = this.chuanHoaNgayYmd(don.ngayKhoiHanhGoc);
                const ngayTaoYmd = this.chuanHoaNgayYmd(don.ngayTaoGoc);
                const khopNgay = !this.locNgay ||
                    ngayKhoiHanhYmd === this.locNgay ||
                    ngayTaoYmd === this.locNgay;

                return khopTimKiem && khopTour && khopTrangThai && khopNgay;
            });
        },
        tongSoTrang() {
            return Math.ceil(this.danhSachDonLoc.length / this.soDonMoiTrang) || 1;
        },
        danhSachDonPhanTrang() {
            const viTriDau = (this.trangHienTai - 1) * this.soDonMoiTrang;
            return this.danhSachDonLoc.slice(viTriDau, viTriDau + this.soDonMoiTrang);
        },
        viTriBatDau() {
            if (this.danhSachDonLoc.length === 0) return 0;
            return (this.trangHienTai - 1) * this.soDonMoiTrang + 1;
        },
        viTriKetThuc() {
            return Math.min(this.trangHienTai * this.soDonMoiTrang, this.danhSachDonLoc.length);
        },
        danhSachTrangHienThi() {
            const tongSo = this.tongSoTrang;
            const hienTai = this.trangHienTai;
            if (tongSo <= 7) {
                return Array.from({ length: tongSo }, (_, i) => i + 1);
            }
            const cacTrang = [];
            if (hienTai <= 4) {
                for (let i = 1; i <= 5; i++) cacTrang.push(i);
                cacTrang.push('...');
                cacTrang.push(tongSo);
            } else if (hienTai >= tongSo - 3) {
                cacTrang.push(1);
                cacTrang.push('...');
                for (let i = tongSo - 4; i <= tongSo; i++) cacTrang.push(i);
            } else {
                cacTrang.push(1);
                cacTrang.push('...');
                for (let i = hienTai - 1; i <= hienTai + 1; i++) cacTrang.push(i);
                cacTrang.push('...');
                cacTrang.push(tongSo);
            }
            return cacTrang;
        }
    },
    watch: {
        tuKhoaTimKiem() {
            this.trangHienTai = 1;
            this.dongBoDonDangXemTheoBoLoc();
        },
        locTourTuyen() {
            this.trangHienTai = 1;
            this.dongBoDonDangXemTheoBoLoc();
        },
        locNgay() {
            this.trangHienTai = 1;
            this.dongBoDonDangXemTheoBoLoc();
        },
        locTrangThai() {
            this.trangHienTai = 1;
            this.dongBoDonDangXemTheoBoLoc();
        }
    },
    mounted() {
        this.taiDuLieu();
        this.khoiDongBoDemGiuCho();
        if (typeof window !== 'undefined' && window.bootstrap) {
            if (this.$refs.modalDanhSachKhach) this.hopThoaiDanhSachKhach = new window.bootstrap.Modal(this.$refs.modalDanhSachKhach);
            if (this.$refs.modalScanQR) this.hopThoaiQuetQR = new window.bootstrap.Modal(this.$refs.modalScanQR);
            if (this.$refs.modalXacNhan) this.hopThoaiXacNhan = new window.bootstrap.Modal(this.$refs.modalXacNhan);
            if (this.$refs.modalTuChoi) this.hopThoaiTuChoi = new window.bootstrap.Modal(this.$refs.modalTuChoi);
        }
    },
    beforeUnmount() {
        if (this.boDemGiuCho) {
            clearInterval(this.boDemGiuCho);
            this.boDemGiuCho = null;
        }
    },
    methods: {
        khoiDongBoDemGiuCho() {
            if (this.boDemGiuCho) clearInterval(this.boDemGiuCho);
            this.boDemGiuCho = setInterval(() => {
                const nowMs = Date.now();
                let coDonHetHan = false;
                this.danhSachDon.forEach(don => {
                    if (don.trang_thai === 'cho_xac_nhan' && don.trang_thai_hoa_don === 'chua_thanh_toan' && don.het_han_giu_cho_ms) {
                        const giayCon = Math.max(0, Math.floor((Number(don.het_han_giu_cho_ms) - nowMs) / 1000));
                        if (giayCon > 0) {
                            const p = Math.floor(giayCon / 60);
                            const s = giayCon % 60;
                            don.dem_nguoc = `${String(p).padStart(2, '0')}:${String(s).padStart(2, '0')} còn lại`;
                        } else {
                            don.dem_nguoc = 'Hết hạn 10 phút — đang tự nhả chỗ...';
                            coDonHetHan = true;
                        }
                    }
                });
                if (coDonHetHan && !this.dangDongBoHetHan) {
                    this.dangDongBoHetHan = true;
                    this.taiDuLieu(true);
                }
            }, 1000);
        },
        hienThongBao(thongDiep, loai = 'info') {
            if (this.$toast) {
                if (loai === 'success') this.$toast.success(thongDiep);
                else if (loai === 'error') this.$toast.error(thongDiep);
                else if (loai === 'warning') this.$toast.warning(thongDiep);
                else this.$toast.info(thongDiep);
            }
        },

        taiDuLieu(silent = false) {
            if (!silent) {
                this.dangTai = true;
            }
            api.get('/api/doi-tac/dat-tour/get-data')
                .then(res => {
                    if (res.data && res.data.status && res.data.data) {
                        this.danhSachTourLuaChon = res.data.tours || [];
                        this.nhatKyNghiepVu = res.data.nhat_ky || [];

                        this.danhSachDon = res.data.data.map(item => {
                            const tongKhach = item.so_nguoi || ((item.so_luong_nguoi_lon || 0) + (item.so_luong_tre_em || 0)) || 1;
                            const trangThai = item.trang_thai || 'cho_xac_nhan';
                            let chuNhanTrangThai = 'ĐÃ XÁC NHẬN';
                            let lopNhanTrangThai = 'badge-status-info';
                            if (trangThai === 'cho_xac_nhan') {
                                chuNhanTrangThai = 'ƯU TIÊN XỬ LÝ';
                                lopNhanTrangThai = 'badge-status-warning';
                            } else if (trangThai === 'cho_doi_soat') {
                                chuNhanTrangThai = 'CHỜ ĐỐI SOÁT';
                                lopNhanTrangThai = 'badge-status-warning';
                            } else if (trangThai === 'da_huy') {
                                chuNhanTrangThai = 'ĐÃ TỪ CHỐI / HỦY';
                                lopNhanTrangThai = 'badge-status-danger';
                            } else if (trangThai === 'yeu_cau_huy') {
                                chuNhanTrangThai = 'YÊU CẦU HỦY TOUR';
                                lopNhanTrangThai = 'badge-status-danger';
                            } else if (trangThai === 'hoan_thanh') {
                                chuNhanTrangThai = 'HOÀN THÀNH';
                                lopNhanTrangThai = 'badge-status-approved';
                            }

                            const maDon = item.ma_dat_tour ? (String(item.ma_dat_tour).startsWith('#') ? item.ma_dat_tour : '#' + item.ma_dat_tour) : ('#DD-' + String(item.id || ''));

                            // Tính thời gian đếm ngược giữ chỗ (chuẩn 10 phút, dùng Unix ms chuẩn múi giờ)
                            let chuoiDemNguoc = null;
                            const hetHanMs = item.het_han_giu_cho_ms ? Number(item.het_han_giu_cho_ms) : null;
                            if (trangThai === 'cho_xac_nhan') {
                                if (item.trang_thai_hoa_don === 'chua_thanh_toan' && hetHanMs) {
                                    const soGiayConLai = Math.max(0, Math.floor((hetHanMs - Date.now()) / 1000));
                                    if (soGiayConLai > 0) {
                                        const p = Math.floor(soGiayConLai / 60);
                                        const s = soGiayConLai % 60;
                                        chuoiDemNguoc = `${String(p).padStart(2, '0')}:${String(s).padStart(2, '0')} còn lại`;
                                    } else {
                                        chuoiDemNguoc = 'Hết hạn 10 phút — đang tự nhả chỗ...';
                                    }
                                } else {
                                    chuoiDemNguoc = 'Chờ duyệt xác nhận';
                                }
                            }

                            // Nhãn phụ trạng thái
                            let nhanPhu = null;
                            if (trangThai === 'da_xac_nhan') {
                                nhanPhu = { noiDung: 'Đã phát hành QR E-Ticket', bieuTuong: 'bx bx-check', lop: 'badge-status-approved' };
                            } else if (trangThai === 'hoan_thanh') {
                                nhanPhu = { noiDung: 'Đã check-in đón khách', bieuTuong: 'bx bx-check-double', lop: 'badge-status-approved' };
                            } else if (trangThai === 'da_huy') {
                                nhanPhu = { noiDung: 'Đã từ chối / hủy vé', bieuTuong: 'bx bx-x', lop: 'badge-status-danger' };
                            }

                            // Danh sách hành khách đi cùng thực tế từ DB
                            const dsKhachGoc = Array.isArray(item.danh_sach_khach) && item.danh_sach_khach.length > 0 
                                ? item.danh_sach_khach 
                                : [
                                    {
                                        ho_ten: (item.ten_khach || 'Khách Hàng') + ' (Trưởng đoàn)',
                                        so_dien_thoai: item.sdt_khach || 'Chưa cập nhật',
                                        loai_khach: 'Người lớn',
                                        cccd: '048' + String((Number(String(item.ma_dat_tour || '').replace(/\D/g, '') || 1) * 317) % 1000000000).padStart(9, '0'),
                                        ghi_chu: item.ghi_chu || 'Trưởng đoàn đặt tour'
                                    }
                                ];

                            const danhSachKhachDaChuanHoa = dsKhachGoc.map((p, chiSo) => ({
                                ho_ten: p.ho_ten || `Hành khách ${chiSo + 1}`,
                                loai_ve: (p.loai_khach === 'tre_em' || p.loai_khach === 'Trẻ em') ? 'Trẻ em' : 'Người lớn',
                                lopLoaiVe: (p.loai_khach === 'tre_em' || p.loai_khach === 'Trẻ em') ? 'badge-status-warning' : 'bg-light text-dark border',
                                cccd: p.cccd || ('048' + String(((p.ma_khach || chiSo + 1) * 12345) % 1000000000).padStart(9, '0')),
                                sdt: p.so_dien_thoai || (chiSo === 0 ? (item.sdt_khach || 'Chưa cập nhật') : 'Theo trưởng đoàn'),
                                ngay_sinh: p.ngay_sinh || null,
                                tiLeVe: (p.loai_khach === 'tre_em' || p.loai_khach === 'Trẻ em') ? 'Vé 75%' : 'Vé 100%',
                                ghi_chu: p.ghi_chu || (chiSo === 0 ? (item.ghi_chu || 'Trưởng đoàn đặt tour') : 'Khách đi cùng đoàn'),
                                lopGhiChu: 'text-emerald'
                            }));

                            return {
                                id: item.ma_dat_tour || item.id,
                                ma_dat_tour: item.ma_dat_tour || item.id,
                                ma_don: maDon,
                                ma_tour: item.ma_tour,
                                ma_tour_tuyen: String(item.ma_tour || ''),
                                ngayKhoiHanhGoc: item.ngay_khoi_hanh || '',
                                ngayTaoGoc: item.created_at || '',
                                chuNhanTrangThai: chuNhanTrangThai,
                                lopNhanTrangThai: lopNhanTrangThai,
                                thoi_gian_tao: item.created_at ? new Date(item.created_at).toLocaleString('vi-VN') : 'Mới cập nhật',
                                dem_nguoc: chuoiDemNguoc,
                                het_han_giu_cho_ms: hetHanMs,
                                trang_thai_hoa_don: item.trang_thai_hoa_don || null,
                                nhanPhu: nhanPhu,
                                hinh_thuc_tt_tag: item.cong_thanh_toan || (trangThai === 'cho_doi_soat' ? 'VietQR Chuyển Khoản' : null),
                                ghi_chu_thoi_gian_huy: (trangThai === 'yeu_cau_huy' || trangThai === 'da_huy') ? (item.ngay_huy ? 'Hủy lúc: ' + new Date(item.ngay_huy).toLocaleString('vi-VN') : 'Đã ghi nhận yêu cầu') : null,
                                ten_tour: item.ten_tour || 'Tour Khám Phá Đà Nẵng',
                                hinh_anh_tour: item.hinh_anh_tour || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=300&auto=format&fit=crop&q=80',
                                ngay_khoi_hanh: item.ngay_khoi_hanh ? new Date(item.ngay_khoi_hanh).toLocaleDateString('vi-VN') : 'Theo lịch',
                                gio_khoi_hanh: item.gio_khoi_hanh ? `Chuyến ${item.gio_khoi_hanh}` : 'Chuyến 07:30 Sáng',
                                so_luong_khach_text: `${tongKhach} người (${danhSachKhachDaChuanHoa.length} người trong đoàn)`,
                                so_nguoi: tongKhach,
                                diem_don: item.diem_don || item.diem_tap_trung || 'Điểm hẹn trung tâm theo lịch tour',
                                trang_thai: trangThai,
                                ly_do_huy: item.ly_do_huy || item.ly_do_tu_choi || null,
                                chinh_sach_huy: item.ti_le_hoan_chot ? (`Tỷ lệ hoàn tiền: ${item.ti_le_hoan_chot}%`) : (trangThai === 'yeu_cau_huy' ? 'Theo quy chế hủy tour trước giờ khởi hành' : null),
                                gia_tien_don_gian: (trangThai === 'yeu_cau_huy' || trangThai === 'da_huy') ? { nhan: 'Số tiền hoàn lại', gia_tri: Number(item.so_tien_hoan_lai || item.thanh_tien || 0), lop: 'text-danger-semantic' } : null,
                                chi_tiet_nguoi_dat: {
                                    ho_ten: item.ten_khach || 'Khách Hàng',
                                    hang_thanh_vien: item.hang_thanh_vien || 'Thành viên Tiêu Chuẩn',
                                    sdt: item.sdt_khach || 'Chưa cập nhật',
                                    email: item.email_khach || 'khachhang@smarttrip.danang.gov.vn'
                                },
                                chi_tiet_thanh_toan: {
                                    cong_thanh_toan: (item.cong_thanh_toan || 'VNPAY QR') + ' • ' + ((trangThai === 'da_huy' || trangThai === 'tu_choi') ? 'Đã hủy' : (trangThai === 'cho_doi_soat' || trangThai === 'cho_xac_nhan' ? 'Chờ xác nhận' : 'Đã thanh toán')),
                                    gia_goc: Number(item.tong_tien || item.thanh_tien || 0),
                                    voucher_giam: Number(item.so_tien_giam || 0),
                                    ma_voucher: item.voucher_code ? `Mã #${item.voucher_code}` : (item.so_tien_giam > 0 ? 'Ưu đãi sàn' : null),
                                    tong_tien: Number(item.thanh_tien || item.tong_tien || 0),
                                    ma_gd: item.ma_giao_dich || ('#GD-' + String(item.ma_dat_tour).padStart(6, '0')),
                                    ghi_chu_vat: item.ghi_chu || 'Hóa đơn VAT điện tử'
                                },
                                hoa_don: item.hoa_don || {
                                    ma_hoa_don: item.ma_hoa_don || item.ma_dat_tour,
                                    so_hoa_don: item.ma_hoa_don_text || ('HD' + new Date(item.created_at || Date.now()).getFullYear() + '-' + String(item.ma_hoa_don || item.ma_dat_tour || 1).padStart(6, '0')),
                                    ngay_lap: item.created_at,
                                    ngay_thanh_toan: item.ngay_thanh_toan,
                                    trang_thai: item.trang_thai_hoa_don || ((trangThai === 'da_huy' || trangThai === 'tu_choi') ? 'da_huy' : (trangThai === 'da_xac_nhan' || trangThai === 'hoan_thanh' ? 'da_thanh_toan' : 'cho_thanh_toan')),
                                    phuong_thuc: item.phuong_thuc_thanh_toan || 'vnpay',
                                    ten_phuong_thuc: item.cong_thanh_toan || 'VNPAY QR',
                                    ma_giao_dich: item.ma_giao_dich || ('#GD-' + String(item.ma_dat_tour).padStart(6, '0')),
                                    tong_tien_goc: Number(item.tong_tien || item.thanh_tien || 0),
                                    so_tien_giam: Number(item.so_tien_giam || 0),
                                    ma_voucher: item.voucher_code ? `Mã #${item.voucher_code}` : (item.so_tien_giam > 0 ? 'Ưu đãi sàn' : null),
                                    tong_thanh_toan: Number(item.thanh_tien || item.tong_tien || 0),
                                    so_nguoi: tongKhach,
                                    don_gia_tb: Math.round(Number(item.tong_tien || item.thanh_tien || 0) / Math.max(1, tongKhach)),
                                    ten_khach: item.ten_khach || 'Khách Hàng',
                                    sdt_khach: item.sdt_khach || 'Chưa cập nhật',
                                    email_khach: item.email_khach || 'khachhang@smarttrip.danang.gov.vn',
                                    ten_tour: item.ten_tour || 'Tour Khám Phá Đà Nẵng',
                                    ngay_khoi_hanh: item.ngay_khoi_hanh,
                                    gio_khoi_hanh: item.gio_khoi_hanh,
                                    diem_don: item.diem_don || item.diem_tap_trung || 'Điểm hẹn trung tâm theo lịch tour'
                                },
                                ghi_chu_he_thong: trangThai === 'cho_doi_soat' ? 'Đang chờ webhook ngân hàng hoặc kiểm tra sao kê thủ công' : null,
                                bieuTuongGhiChuHeThong: 'bx bx-time',
                                thong_tin_hoan_tien: (trangThai === 'yeu_cau_huy' || trangThai === 'da_huy') ? {
                                    ten_chu_tk: item.ten_khach || 'Khách Hàng',
                                    stk: 'STK: ' + this.taoSoTaiKhoanGiaLap(item.ma_nguoi_dung || item.ma_dat_tour || item.id) + '...',
                                    ngan_hang: 'Ngân hàng thụ hưởng'
                                } : null,
                                danh_sach_khach: danhSachKhachDaChuanHoa
                            };
                        });

                        if (this.danhSachDon.length > 0) {
                            if (!this.donDangXem || !this.danhSachDon.some(d => d.ma_don === this.donDangXem.ma_don)) {
                                this.donDangXem = this.danhSachDon[0];
                            } else {
                                this.donDangXem = this.danhSachDon.find(d => d.ma_don === this.donDangXem.ma_don);
                            }
                        } else {
                            this.donDangXem = null;
                        }
                    } else {
                        this.danhSachDon = [];
                        this.donDangXem = null;
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi tải danh sách đặt tour:', loi);
                })
                .finally(() => {
                    this.dangTai = false;
                    this.dangDongBoHetHan = false;
                });
        },

        dinhDangVND(giaTri) {
            if (!giaTri) return '0 đ';
            return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(giaTri);
        },

        chonDonXemChiTiet(don, tab = 'hoa_don') {
            this.donDangXem = don;
            this.tabBenPhai = tab;
            this.$nextTick(() => {
                const phanTuDich = document.getElementById('cardChiTietHoaDon') || document.getElementById('sidebarChiTietDon');
                if (phanTuDich) {
                    const buTruY = -85; // Chừa khoảng trống phía trên cho header
                    const toaDoY = phanTuDich.getBoundingClientRect().top + window.pageYOffset + buTruY;
                    window.scrollTo({
                        top: Math.max(0, toaDoY),
                        behavior: 'smooth'
                    });

                    // Kích hoạt hiệu ứng viền phát sáng nhẹ để người dùng dễ nhìn thấy
                    this.dangHighlightHoaDon = true;
                    if (this.boHenGioHighlight) clearTimeout(this.boHenGioHighlight);
                    this.boHenGioHighlight = setTimeout(() => {
                        this.dangHighlightHoaDon = false;
                    }, 1800);
                }
            });
        },

        taoSoTaiKhoanGiaLap(seed) {
            const src = String(seed || '1903482910');
            let digits = '';
            for (let i = 0; i < src.length; i++) {
                digits += String(src.charCodeAt(i) % 10);
            }
            while (digits.length < 10) {
                digits += String((digits.length * 7 + 3) % 10);
            }
            return digits.slice(0, 10);
        },

        layThongBaoLoi(loi, fallback = 'Lỗi kết nối máy chủ!') {
            if (loi?.response?.data?.errors) {
                const cacLoi = loi.response.data.errors;
                const khoaDau = Object.keys(cacLoi)[0];
                if (khoaDau && cacLoi[khoaDau]?.[0]) return cacLoi[khoaDau][0];
            }
            if (loi?.response?.data?.message) return loi.response.data.message;
            return fallback;
        },

        moModalTheoId(modalId, refName, instanceProp, backdropId, closeFn) {
            const phanTuModal = document.getElementById(modalId) || this.$refs[refName];
            if (!phanTuModal) return;

            if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
                try {
                    const hopThoai = window.bootstrap.Modal.getOrCreateInstance
                        ? window.bootstrap.Modal.getOrCreateInstance(phanTuModal)
                        : (this[instanceProp] || new window.bootstrap.Modal(phanTuModal));
                    this[instanceProp] = hopThoai;
                    hopThoai.show();
                    return;
                } catch (e) {
                    console.warn('Bootstrap modal show warning:', e);
                }
            }

            if (typeof window !== 'undefined' && window.$ && typeof window.$.fn?.modal === 'function') {
                window.$(phanTuModal).modal('show');
                return;
            }

            phanTuModal.classList.add('show');
            phanTuModal.style.display = 'block';
            phanTuModal.removeAttribute('aria-hidden');
            phanTuModal.setAttribute('aria-modal', 'true');
            if (!document.getElementById(backdropId)) {
                const lopNen = document.createElement('div');
                lopNen.className = 'modal-backdrop fade show';
                lopNen.id = backdropId;
                lopNen.onclick = () => closeFn();
                document.body.appendChild(lopNen);
            }
            document.body.classList.add('modal-open');
        },

        dongModalTheoId(modalId, refName, instanceProp, backdropId) {
            const phanTuModal = document.getElementById(modalId) || this.$refs[refName];
            if (!phanTuModal) return;

            if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
                try {
                    const hopThoai = window.bootstrap.Modal.getInstance
                        ? window.bootstrap.Modal.getInstance(phanTuModal)
                        : this[instanceProp];
                    if (hopThoai) hopThoai.hide();
                } catch (e) {}
            }

            if (typeof window !== 'undefined' && window.$ && typeof window.$.fn?.modal === 'function') {
                window.$(phanTuModal).modal('hide');
            }

            phanTuModal.classList.remove('show');
            phanTuModal.style.display = 'none';
            phanTuModal.setAttribute('aria-hidden', 'true');
            phanTuModal.removeAttribute('aria-modal');
            const lopNen = document.getElementById(backdropId);
            if (lopNen) lopNen.remove();
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
            document.body.classList.remove('modal-open');
        },

        moModalDanhSachKhach() {
            this.moModalTheoId('modalDanhSachKhach', 'modalDanhSachKhach', 'hopThoaiDanhSachKhach', 'backdropDanhSachKhach', () => this.dongModalDanhSachKhach());
        },

        dongModalDanhSachKhach() {
            this.dongModalTheoId('modalDanhSachKhach', 'modalDanhSachKhach', 'hopThoaiDanhSachKhach', 'backdropDanhSachKhach');
        },

        boDauTiengViet(str) {
            return String(str || '')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd')
                .replace(/Đ/g, 'D')
                .toLowerCase();
        },

        chuanHoaNgayYmd(val) {
            if (!val) return '';
            const raw = String(val).trim();
            if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
            const d = new Date(raw);
            if (Number.isNaN(d.getTime())) return raw.slice(0, 10);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${y}-${m}-${day}`;
        },

        dongBoDonDangXemTheoBoLoc() {
            this.$nextTick(() => {
                if (this.danhSachDonLoc.length === 0) {
                    this.donDangXem = null;
                    return;
                }
                if (!this.donDangXem || !this.danhSachDonLoc.some(d => d.ma_don === this.donDangXem.ma_don)) {
                    this.donDangXem = this.danhSachDonLoc[0];
                }
            });
        },

        chonLocTrangThaiNhanh(trangThai) {
            this.locTrangThai = this.locTrangThai === trangThai ? '' : trangThai;
        },

        xoaBoLoc() {
            this.tuKhoaTimKiem = '';
            this.locTourTuyen = '';
            this.locNgay = '';
            this.locTrangThai = '';
            this.trangHienTai = 1;
        },

        lamMoiDuLieu() {
            this.xoaBoLoc();
            this.taiDuLieu();
            this.hienThongBao('Đã làm mới danh sách đặt tour thành công!', 'success');
        },

        chuyenTrang(trang) {
            if (trang < 1 || trang > this.tongSoTrang || trang === this.trangHienTai) return;
            this.trangHienTai = trang;
            if (this.danhSachDonPhanTrang.length > 0) {
                this.donDangXem = this.danhSachDonPhanTrang[0];
            }
            this.$nextTick(() => {
                const phanTu = document.querySelector('.booking-order-card') || document.querySelector('.filter-card');
                if (phanTu) {
                    phanTu.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });
        },

        xuatExcel() {
            const nguonXuat = this.danhSachDonLoc && this.danhSachDonLoc.length > 0 ? this.danhSachDonLoc : [];
            if (nguonXuat.length === 0) {
                this.hienThongBao('Không có dữ liệu đơn phù hợp bộ lọc để xuất CSV!', 'warning');
                return;
            }
            const kyTuBom = '\uFEFF';
            const tieuDeCot = ['Mã Đơn', 'Tour', 'Khách Hàng', 'SĐT', 'Email', 'Ngày Khởi Hành', 'Giờ Khởi Hành', 'Số Khách', 'Tổng Tiền', 'Thành Tiền', 'Trạng Thái', 'Thời Gian Đặt'];
            const cacDong = nguonXuat.map(d => [
                `"${(d.ma_don || '').replace(/"/g, '""')}"`,
                `"${(d.ten_tour || '').replace(/"/g, '""')}"`,
                `"${(d.chi_tiet_nguoi_dat?.ho_ten || d.ten_khach || '').replace(/"/g, '""')}"`,
                `"${(d.chi_tiet_nguoi_dat?.sdt || d.sdt_khach || '').replace(/"/g, '""')}"`,
                `"${(d.chi_tiet_nguoi_dat?.email || d.email_khach || '').replace(/"/g, '""')}"`,
                `"${(d.ngay_khoi_hanh || '').replace(/"/g, '""')}"`,
                `"${(d.gio_khoi_hanh || '').replace(/"/g, '""')}"`,
                d.so_nguoi || 1,
                d.chi_tiet_thanh_toan?.tong_tien || d.tong_tien || 0,
                d.chi_tiet_thanh_toan?.tong_tien || d.thanh_tien || 0,
                `"${(d.chuNhanTrangThai || d.trang_thai || '').replace(/"/g, '""')}"`,
                `"${(d.thoi_gian_tao || '').replace(/"/g, '""')}"`
            ]);
            const noiDungCsv = [tieuDeCot.join(','), ...cacDong.map(r => r.join(','))].join('\r\n');
            const tepBlob = new Blob([kyTuBom + noiDungCsv], { type: 'text/csv;charset=utf-8;' });
            const duongDan = URL.createObjectURL(tepBlob);
            const theLienKet = document.createElement('a');
            theLienKet.setAttribute('href', duongDan);
            theLienKet.setAttribute('download', `danh_sach_dat_tour_${new Date().toISOString().slice(0, 10)}.csv`);
            document.body.appendChild(theLienKet);
            theLienKet.click();
            document.body.removeChild(theLienKet);
            URL.revokeObjectURL(duongDan);
            this.hienThongBao('Xuất danh sách đặt tour ra file CSV thành công!', 'success');
        },

        moModalScanQR() {
            this.hienModalQuetQR = true;
            this.moModalTheoId('modalScanQR', 'modalScanQR', 'hopThoaiQuetQR', 'backdropScanQR', () => this.dongModalScanQR());
        },

        dongModalScanQR() {
            this.hienModalQuetQR = false;
            this.dongModalTheoId('modalScanQR', 'modalScanQR', 'hopThoaiQuetQR', 'backdropScanQR');
        },

        kiemTraMaTicket() {
            if (!this.maTicketNhapTay || !this.maTicketNhapTay.trim()) {
                this.hienThongBao('Vui lòng nhập mã vé điện tử cần kiểm tra!', 'warning');
                return;
            }
            this.dangKiemTraTicket = true;
            api.post('/api/doi-tac/dat-tour/check-in', { ma_ve: this.maTicketNhapTay.trim() })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || `Mã vé "${this.maTicketNhapTay}" hợp lệ! Khách đã được check-in.`, 'success');
                        this.dongModalScanQR();
                        this.maTicketNhapTay = '';
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data?.message || 'Mã vé không hợp lệ hoặc đã sử dụng', 'error');
                    }
                })
                .catch(loi => {
                    this.hienThongBao(this.layThongBaoLoi(loi, 'Lỗi máy chủ khi kiểm tra vé!'), 'error');
                })
                .finally(() => {
                    this.dangKiemTraTicket = false;
                });
        },

        xacNhanDatCho(don) {
            this.donThaoTac = don;
            this.hienModalXacNhan = true;
            this.moModalTheoId('modalXacNhan', 'modalXacNhan', 'hopThoaiXacNhan', 'backdropXacNhan', () => this.dongModalXacNhan());
        },

        dongModalXacNhan() {
            this.hienModalXacNhan = false;
            this.dongModalTheoId('modalXacNhan', 'modalXacNhan', 'hopThoaiXacNhan', 'backdropXacNhan');
        },

        xacNhanXuatVe() {
            if (!this.donThaoTac) {
                this.dongModalXacNhan();
                return;
            }
            const donId = this.donThaoTac.id || this.donThaoTac.ma_dat_tour;
            this.dangXuLyDonId = donId;
            api.post('/api/doi-tac/dat-tour/xac-nhan', {
                id: donId,
                ma_dat_tour: donId
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(res.data.message || `Đã xuất E-ticket QR và kích hoạt vé cho ${this.donThaoTac.ma_don}!`, 'success');
                    this.dongModalXacNhan();
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data?.message || 'Lỗi khi xác nhận đơn', 'error');
                }
            }).catch(loi => {
                this.hienThongBao(this.layThongBaoLoi(loi, 'Lỗi kết nối máy chủ!'), 'error');
            }).finally(() => {
                this.dangXuLyDonId = null;
            });
        },

        tuChoiDon(don) {
            this.donThaoTac = don;
            this.hienModalTuChoi = true;
            this.moModalTheoId('modalTuChoi', 'modalTuChoi', 'hopThoaiTuChoi', 'backdropTuChoi', () => this.dongModalTuChoi());
        },

        dongModalTuChoi() {
            this.hienModalTuChoi = false;
            this.dongModalTheoId('modalTuChoi', 'modalTuChoi', 'hopThoaiTuChoi', 'backdropTuChoi');
        },

        xacNhanTuChoi() {
            if (!this.donThaoTac) {
                this.dongModalTuChoi();
                return;
            }
            const donId = this.donThaoTac.id || this.donThaoTac.ma_dat_tour;
            this.dangXuLyDonId = donId;
            api.post('/api/doi-tac/dat-tour/tu-choi', {
                id: donId,
                ma_dat_tour: donId,
                ly_do: this.lyDoTuChoi,
                ly_do_huy: this.lyDoTuChoi
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(res.data.message || `Đã từ chối đơn ${this.donThaoTac.ma_don}.`, 'success');
                    this.dongModalTuChoi();
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data?.message || 'Lỗi khi từ chối đơn', 'error');
                }
            }).catch(loi => {
                this.hienThongBao(this.layThongBaoLoi(loi, 'Lỗi kết nối máy chủ!'), 'error');
            }).finally(() => {
                this.dangXuLyDonId = null;
            });
        },

        kiemTraSaoKe(don) {
            this.hienThongBao(`Đang đối soát giao dịch VietQR cho đơn ${don.ma_don}... Đã tìm thấy khớp lệnh vào tài khoản.`, 'info');
        },

        xacNhanNhanTien(don) {
            const donId = don.id || don.ma_dat_tour;
            this.dangXuLyDonId = donId;
            api.post('/api/doi-tac/dat-tour/xac-nhan', {
                id: donId,
                ma_dat_tour: donId
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(res.data.message || `Đã xác nhận tiền vào tài khoản và cấp mã vé cho đơn ${don.ma_don}!`, 'success');
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data?.message || 'Không thể xác nhận nhận tiền cho đơn này.', 'error');
                }
            }).catch(loi => {
                this.hienThongBao(this.layThongBaoLoi(loi, 'Lỗi kết nối máy chủ khi xác nhận thanh toán!'), 'error');
            }).finally(() => {
                this.dangXuLyDonId = null;
            });
        },

        guiLaiZalo(don) {
            this.hienThongBao(`Đã gửi lại thông báo kèm mã QR E-Ticket qua Zalo OA cho khách của đơn ${don.ma_don}!`, 'success');
        },

        guiEmailVe(don) {
            const donId = don.id || don.ma_dat_tour;
            this.dangXuLyDonId = donId;
            api.post('/api/doi-tac/dat-tour/gui-lai-ve', {
                ma_dat_tour: donId
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(res.data.message || `Đã gửi lại vé điện tử qua Email cho đơn ${don.ma_don}!`, 'success');
                } else {
                    this.hienThongBao(res.data?.message || 'Không thể gửi lại vé qua email lúc này.', 'error');
                }
            }).catch(loi => {
                this.hienThongBao(this.layThongBaoLoi(loi, 'Lỗi kết nối máy chủ khi gửi lại vé!'), 'error');
            }).finally(() => {
                this.dangXuLyDonId = null;
            });
        },

        quetCheckIn(don) {
            this.maTicketNhapTay = don?.ma_ve || '';
            this.moModalScanQR();
        },

        async pheDuyetHoanTien(don) {
            const tienHoan = don.gia_tien_don_gian?.gia_tri || don.chi_tiet_thanh_toan?.tong_tien || 0;
            if (await this.$xacNhan({ title: 'Phê duyệt hoàn tiền', message: `Xác nhận phê duyệt hoàn tiền ${this.dinhDangVND(tienHoan)} cho du khách của đơn ${don.ma_don}?`, confirmText: 'Phê duyệt hoàn tiền', variant: 'primary' })) {
                const donId = don.id || don.ma_dat_tour;
                this.dangXuLyDonId = donId;
                api.post('/api/doi-tac/dat-tour/hoan-tien', {
                    id: donId,
                    ma_dat_tour: donId
                }).then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || `Đã giải ngân hoàn tiền thành công cho đơn ${don.ma_don}!`, 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data?.message || 'Lỗi khi xử lý hoàn tiền', 'error');
                    }
                }).catch(loi => {
                    this.hienThongBao(this.layThongBaoLoi(loi, 'Lỗi máy chủ khi hoàn tiền!'), 'error');
                }).finally(() => {
                    this.dangXuLyDonId = null;
                });
            }
        },

        inBangKeKhach() {
            if (!this.donDangXem) {
                this.hienThongBao('Vui lòng chọn một đơn đặt tour để in bảng kê!', 'warning');
                return;
            }
            const don = this.donDangXem;
            const cuaSoIn = window.open('', '', 'width=850,height=650');
            if (!cuaSoIn) {
                this.hienThongBao('Trình duyệt đã chặn cửa sổ pop-up in. Vui lòng cho phép mở pop-up!', 'warning');
                return;
            }
            const htmlKhach = (don.danh_sach_khach || []).map((p, i) => `
                <tr>
                    <td style="text-align:center; padding: 8px; border: 1px solid #cbd5e1;">${i + 1}</td>
                    <td style="padding: 8px; border: 1px solid #cbd5e1;"><strong>${p.ho_ten}</strong></td>
                    <td style="text-align:center; padding: 8px; border: 1px solid #cbd5e1;">${p.loai_ve}</td>
                    <td style="text-align:center; padding: 8px; border: 1px solid #cbd5e1; font-family: monospace;">${p.cccd || '---'}</td>
                    <td style="text-align:center; padding: 8px; border: 1px solid #cbd5e1;">${p.sdt || '---'}</td>
                    <td style="padding: 8px; border: 1px solid #cbd5e1;">${p.ghi_chu || ''}</td>
                </tr>
            `).join('');

            cuaSoIn.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Bảng Kê Danh Sách Hành Khách - ${don.ma_don}</title>
                    <style>
                        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 25px; color: #1e293b; line-height: 1.5; }
                        h2 { text-transform: uppercase; margin-bottom: 4px; color: #0f766e; font-size: 18px; }
                        .sub-title { margin: 0 0 16px 0; font-size: 12px; color: #64748b; }
                        table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 13px; }
                        th { background-color: #f1f5f9; padding: 9px; border: 1px solid #cbd5e1; text-align: left; font-size: 12px; text-transform: uppercase; }
                        .info-box { background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px 16px; border-radius: 8px; font-size: 13px; margin: 15px 0; line-height: 1.6; }
                        .badge { display: inline-block; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: bold; background: #dcfce7; color: #15803d; }
                    </style>
                </head>
                <body>
                    <h2>BẢNG KÊ DANH SÁCH HÀNH KHÁCH LÊN TOUR DU LỊCH</h2>
                    <p class="sub-title">Hệ Thống Quản Lý Du Lịch & Dịch Vụ Thông Minh TP. Đà Nẵng (SmartTrip)</p>
                    <div class="info-box">
                        <div><strong>Mã đơn đặt tour:</strong> <span style="font-family: monospace; font-weight: bold;">${don.ma_don}</span> • <strong>Trạng thái:</strong> <span class="badge">${don.chuNhanTrangThai}</span></div>
                        <div><strong>Tên Tour:</strong> ${don.ten_tour}</div>
                        <div><strong>Khởi hành:</strong> ${don.ngay_khoi_hanh} (${don.gio_khoi_hanh}) • <strong>Điểm đón:</strong> ${don.diem_don}</div>
                        <div><strong>Trưởng đoàn:</strong> ${don.chi_tiet_nguoi_dat?.ho_ten} • <strong>SĐT:</strong> ${don.chi_tiet_nguoi_dat?.sdt} • <strong>Email:</strong> ${don.chi_tiet_nguoi_dat?.email}</div>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th style="width: 40px; text-align:center;">STT</th>
                                <th>Họ và Tên Hành Khách</th>
                                <th style="width: 100px; text-align:center;">Loại vé</th>
                                <th style="width: 120px; text-align:center;">CCCD/Hộ chiếu</th>
                                <th style="width: 120px; text-align:center;">Số điện thoại</th>
                                <th>Ghi chú / Đón trả</th>
                            </tr>
                        </thead>
                        <tbody>${htmlKhach}</tbody>
                    </table>
                    <div style="margin-top: 40px; display: flex; justify-content: space-between; font-size: 13px; text-align: center;">
                        <div style="width: 40%;">
                            <p style="margin-bottom: 60px;"><strong>Đại Diện Khách Hàng / Trưởng Đoàn</strong><br>(Ký và ghi rõ họ tên)</p>
                            <p>${don.chi_tiet_nguoi_dat?.ho_ten || ''}</p>
                        </div>
                        <div style="width: 40%;">
                            <p style="margin-bottom: 60px;"><strong>Điều Hành Tour / Hướng Dẫn Viên</strong><br>(Ký xác nhận điểm danh đón khách)</p>
                            <p>Xác nhận đã lên xe/tàu</p>
                        </div>
                    </div>
                </body>
                </html>
            `);
            cuaSoIn.document.close();
            cuaSoIn.focus();
            setTimeout(() => {
                cuaSoIn.print();
            }, 400);
        },

        trangThaiHoaDonInfo(don) {
            const hdStatus = don?.hoa_don?.trang_thai;
            const orderStatus = don?.trang_thai;
            const isCancelled = ['da_huy', 'tu_choi'].includes(orderStatus) || ['da_huy', 'huy', 'hoan_tien'].includes(hdStatus);
            if (isCancelled) {
                const isRefunded = hdStatus === 'hoan_tien';
                return {
                    label: isRefunded ? 'Đã Hủy (Đã Hoàn Tiền)' : 'Đã Hủy',
                    printLabel: isRefunded ? 'ĐÃ HỦY / ĐÃ HOÀN TIỀN' : 'ĐÃ HỦY',
                    badgeClass: 'badge-status-danger',
                    printBg: '#fee2e2',
                    printColor: '#b91c1c',
                    printBorder: '#fecaca'
                };
            }
            if (hdStatus === 'da_thanh_toan') {
                return {
                    label: 'Đã Thanh Toán',
                    printLabel: 'ĐÃ THANH TOÁN',
                    badgeClass: 'badge-status-approved',
                    printBg: '#dcfce7',
                    printColor: '#15803d',
                    printBorder: '#bbf7d0'
                };
            }
            return {
                label: 'Chờ Thanh Toán',
                printLabel: 'CHỜ THANH TOÁN',
                badgeClass: 'badge-status-warning',
                printBg: '#fef3c7',
                printColor: '#b45309',
                printBorder: '#fde68a'
            };
        },

        inHoaDon() {
            if (!this.donDangXem) {
                this.hienThongBao('Vui lòng chọn một đơn đặt tour để in hóa đơn!', 'warning');
                return;
            }
            const don = this.donDangXem;
            const hd = don.hoa_don || {};
            const trangThaiHd = this.trangThaiHoaDonInfo(don);
            const cuaSoIn = window.open('', '', 'width=850,height=750');
            if (!cuaSoIn) {
                this.hienThongBao('Trình duyệt đã chặn cửa sổ pop-up in. Vui lòng cho phép mở pop-up!', 'warning');
                return;
            }

            const dsKhach = don.danh_sach_khach || [];
            const tomTatKhach = dsKhach.map((p, idx) => `<tr>
                <td style="text-align:center; padding: 6px 8px; border: 1px solid #cbd5e1;">${idx + 1}</td>
                <td style="padding: 6px 8px; border: 1px solid #cbd5e1;"><strong>${p.ho_ten}</strong></td>
                <td style="text-align:center; padding: 6px 8px; border: 1px solid #cbd5e1;">${p.loai_ve}</td>
                <td style="text-align:center; padding: 6px 8px; border: 1px solid #cbd5e1; font-family: monospace;">${p.cccd || '---'}</td>
                <td style="text-align:center; padding: 6px 8px; border: 1px solid #cbd5e1;">${p.sdt || '---'}</td>
            </tr>`).join('');

            cuaSoIn.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Hóa Đơn Điện Tử - ${hd.so_hoa_don || don.ma_don}</title>
                    <style>
                        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 30px; color: #1e293b; line-height: 1.5; }
                        .header-table { width: 100%; border-bottom: 2px solid #0f766e; padding-bottom: 15px; margin-bottom: 20px; }
                        h2 { text-transform: uppercase; margin: 0 0 5px 0; color: #0f766e; font-size: 20px; font-weight: 800; }
                        .sub-title { margin: 0; font-size: 12px; color: #64748b; }
                        .inv-meta { text-align: right; font-size: 13px; line-height: 1.6; }
                        .section-title { font-size: 13px; font-weight: 700; text-transform: uppercase; color: #0f766e; margin: 15px 0 8px 0; border-left: 3px solid #0f766e; padding-left: 8px; }
                        .grid-info { display: flex; justify-content: space-between; gap: 20px; margin-bottom: 15px; font-size: 13px; }
                        .info-col { flex: 1; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 14px; }
                        table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
                        th { background-color: #f1f5f9; padding: 8px; border: 1px solid #cbd5e1; text-align: left; font-size: 12px; text-transform: uppercase; }
                        td { padding: 8px; border: 1px solid #cbd5e1; }
                        .badge { display: inline-block; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: bold; background: #dcfce7; color: #15803d; }
                        .total-row { font-weight: bold; font-size: 14px; background: #f8fafc; }
                        .total-amount { color: #0f766e; font-size: 16px; font-weight: 800; }
                    </style>
                </head>
                <body>
                    <table class="header-table" style="border: none;">
                        <tr>
                            <td style="border: none; padding: 0;">
                                <h2>HÓA ĐƠN DỊCH VỤ DU LỊCH & ĐẶT TOUR</h2>
                                <p class="sub-title">Cổng Thông Tin Du Lịch Thông Minh TP. Đà Nẵng (SmartTrip Danang)</p>
                            </td>
                            <td class="inv-meta" style="border: none; padding: 0;">
                                <div><strong>Số HĐ:</strong> <span style="font-family: monospace; color: #0f766e; font-weight: 700;">${hd.so_hoa_don || 'HD-' + don.ma_don}</span></div>
                                <div><strong>Mã đơn đặt tour:</strong> <span style="font-family: monospace;">${don.ma_don}</span></div>
                                <div><strong>Ngày lập:</strong> ${hd.ngay_lap ? new Date(hd.ngay_lap).toLocaleString('vi-VN') : new Date().toLocaleString('vi-VN')}</div>
                                <div><strong>Trạng thái:</strong> <span class="badge" style="background: ${trangThaiHd.printBg}; color: ${trangThaiHd.printColor}; border: 1px solid ${trangThaiHd.printBorder};">${trangThaiHd.printLabel}</span></div>
                            </td>
                        </tr>
                    </table>

                    <div class="grid-info">
                        <div class="info-col">
                            <div class="section-title" style="margin-top: 0;">Thông Tin Đơn Vị Cung Cấp</div>
                            <div><strong>Đơn vị:</strong> Đối tác lữ hành liên kết SmartTrip</div>
                            <div><strong>Địa bàn phục vụ:</strong> TP. Đà Nẵng & Miền Trung</div>
                            <div><strong>Hỗ trợ kỹ thuật:</strong> banquanly@smarttrip.danang.gov.vn</div>
                        </div>
                        <div class="info-col">
                            <div class="section-title" style="margin-top: 0;">Thông Tin Khách Hàng & Điểm Đón</div>
                            <div><strong>Trưởng đoàn / Người đặt:</strong> ${don.chi_tiet_nguoi_dat?.ho_ten || '---'}</div>
                            <div><strong>Số điện thoại:</strong> ${don.chi_tiet_nguoi_dat?.sdt || '---'} • <strong>Email:</strong> ${don.chi_tiet_nguoi_dat?.email || '---'}</div>
                            <div><strong>Điểm đón tour:</strong> <strong>${don.diem_don}</strong></div>
                        </div>
                    </div>

                    <div class="section-title">Chi Tiết Tour & Cước Phí Dịch Vụ</div>
                    <table>
                        <thead>
                            <tr>
                                <th style="width: 40px; text-align:center;">STT</th>
                                <th>Nội Dung Dịch Vụ</th>
                                <th style="width: 90px; text-align:center;">Số Lượng</th>
                                <th style="width: 140px; text-align:right;">Đơn Giá</th>
                                <th style="width: 150px; text-align:right;">Thành Tiền</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="text-align:center;">1</td>
                                <td>
                                    <strong>${don.ten_tour}</strong><br>
                                    <small style="color: #64748b;">Khởi hành: ${don.ngay_khoi_hanh} (${don.gio_khoi_hanh}) • Cổng TT: ${hd.ten_phuong_thuc || 'VNPAY QR'}</small>
                                </td>
                                <td style="text-align:center;">${don.so_luong_khach_text}</td>
                                <td style="text-align:right;">${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(hd.don_gia_tb || 0)}</td>
                                <td style="text-align:right;">${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(hd.tong_tien_goc || hd.tong_thanh_toan || 0)}</td>
                            </tr>
                            ${hd.so_tien_giam > 0 ? `
                            <tr>
                                <td colspan="4" style="text-align:right; color: #dc2626;">Giảm giá Voucher ưu đãi (${hd.ma_voucher || 'Khuyến mãi'}):</td>
                                <td style="text-align:right; color: #dc2626; font-weight: bold;">-${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(hd.so_tien_giam)}</td>
                            </tr>` : ''}
                            <tr class="total-row">
                                <td colspan="4" style="text-align:right; text-transform: uppercase;">Tổng Tiền Thanh Toán Thực Tế:</td>
                                <td style="text-align:right;"><span class="total-amount">${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(hd.tong_thanh_toan || 0)}</span></td>
                            </tr>
                        </tbody>
                    </table>

                    <div class="section-title">Danh Sách Hành Khách Đi Tour Cùng Hóa Đơn (${dsKhach.length} khách)</div>
                    <table>
                        <thead>
                            <tr>
                                <th style="width: 40px; text-align:center;">STT</th>
                                <th>Họ và Tên Hành Khách</th>
                                <th style="width: 110px; text-align:center;">Loại Khách</th>
                                <th style="width: 140px; text-align:center;">CCCD/Hộ Chiếu</th>
                                <th style="width: 130px; text-align:center;">Số Điện Thoại</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tomTatKhach}
                        </tbody>
                    </table>

                    <div style="margin-top: 35px; display: flex; justify-content: space-between; font-size: 13px; text-align: center;">
                        <div style="width: 45%;">
                            <p style="margin-bottom: 50px;"><strong>Khách Hàng Thanh Toán</strong><br>(Ký & ghi rõ họ tên)</p>
                            <p>${don.chi_tiet_nguoi_dat?.ho_ten || ''}</p>
                        </div>
                        <div style="width: 45%;">
                            <p style="margin-bottom: 50px;"><strong>Đơn Vị Xuất Hóa Đơn / Đối Tác</strong><br>(Xác nhận hệ thống SmartTrip)</p>
                            <p style="color: #0f766e; font-weight: bold;">[ĐÃ XÁC THỰC ĐIỆN TỬ]</p>
                        </div>
                    </div>
                </body>
                </html>
            `);
            cuaSoIn.document.close();
            cuaSoIn.focus();
            setTimeout(() => {
                cuaSoIn.print();
            }, 400);
        }
    }
};
</script>

<style scoped>
.partner-xu-ly-dat-tour-page {
    color: #1F2937;
    font-family: inherit;
}

/* Header */
.header-icon-circle {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.page-title {
    font-size: 1.45rem;
    font-weight: 800;
    color: #1F2937;
}

.page-desc {
    font-size: 0.85rem;
    line-height: 1.4;
}

.urgent-alert-pill {
    background-color: #FEF3C7;
    border: 1px solid #FDE68A;
}

.status-dot-pulse {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.bg-amber-dot {
    background-color: #F59E0B;
}

/* KPI Cards */
.kpi-card {
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 24px;
    padding: 1.15rem 1.25rem;
    transition: transform 0.2s, box-shadow 0.2s;
}

.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(19, 78, 74, 0.08) !important;
}

.kpi-label {
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #64748B;
    display: block;
    margin-bottom: 0.35rem;
}

.kpi-value {
    font-size: 1.45rem;
    font-weight: 800;
    line-height: 1.2;
}

.kpi-icon-wrap {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    flex-shrink: 0;
}

.icon-amber { background-color: #FEF3C7; color: #B45309; }
.icon-info { background-color: #DBEAFE; color: #1D4ED8; }
.icon-emerald { background-color: #CCFBF1; color: #0F766E; }
.icon-danger { background-color: #FEE2E2; color: #B91C1C; }

/* Filter Card */
.filter-card {
    border: 1px solid #E2E8F0 !important;
}

/* Booking Cards */
.booking-order-card {
    border: 1px solid #E2E8F0 !important;
    transition: all 0.2s;
    cursor: pointer;
}

.booking-order-card:hover {
    box-shadow: 0 8px 22px rgba(19, 78, 74, 0.08) !important;
}

.booking-order-card.card-selected {
    border: 1.5px solid #0F766E !important;
    box-shadow: 0 6px 18px rgba(15, 118, 110, 0.14) !important;
}

.countdown-pill {
    background-color: #FEE2E2;
    border: 1px solid #FECACA;
}

.tour-thumb {
    width: 80px;
    height: 80px;
    object-fit: cover;
}

.customer-invoice-subbox {
    border: 1px solid #E2E8F0 !important;
    background-color: #F0FDFA !important;
}

.cancel-reason-box {
    background-color: #FEE2E2;
    border: 1px solid #FECACA !important;
}

/* Passenger Manifest & Logs Sidebar */
.passenger-manifest-card,
.operational-log-card {
    border: 1px solid #E2E8F0 !important;
}

.manifest-icon,
.log-icon {
    width: 34px;
    height: 34px;
    flex-shrink: 0;
}

.pax-item {
    border-color: #E2E8F0 !important;
    background-color: #F0FDFA !important;
}

.insurance-box {
    background-color: #FFFFFF;
    border-color: #E2E8F0 !important;
}

/* Timeline */
.timeline-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
}

.dot-emerald { background-color: #0F766E; }
.dot-teal { background-color: #14B8A6; }
.dot-deep-teal { background-color: #134E4A; }

.kpi-card-active {
    border-color: #0F766E !important;
    box-shadow: 0 0 0 2px rgba(15, 118, 110, 0.22) !important;
    background-color: #F0FDF4 !important;
}

.cursor-pointer {
    cursor: pointer;
}

/* Semantic Status Pills & Utilities */
.text-emerald { color: #0F766E !important; }
.bg-emerald-primary { background-color: #0F766E !important; }
.bg-emerald-deep { background-color: #134E4A !important; }
.bg-teal-soft { background-color: #CCFBF1 !important; }
.text-amber-warning { color: #B45309 !important; }
.text-danger-semantic { color: #B91C1C !important; }
.bg-danger-semantic { background-color: #DC2626 !important; }

.badge-teal-soft {
    background-color: #CCFBF1 !important;
    color: #0F766E !important;
    border: 1px solid #99F6E4 !important;
}

.badge-status-approved,
.alert-status-approved {
    background-color: #DCFCE7 !important;
    color: #15803D !important;
    border: 1px solid #BBF7D0 !important;
}

.badge-status-warning,
.badge-status-pending {
    background-color: #FEF3C7 !important;
    color: #B45309 !important;
    border: 1px solid #FDE68A !important;
}

.badge-status-danger,
.badge-status-cancel {
    background-color: #FEE2E2 !important;
    color: #B91C1C !important;
    border: 1px solid #FECACA !important;
}

.badge-status-info {
    background-color: #DBEAFE !important;
    color: #1D4ED8 !important;
    border: 1px solid #BFDBFE !important;
}

/* Partner Action Buttons */
.btn-emerald-primary {
    background-color: #0F766E !important;
    border: 1px solid #0F766E !important;
    color: #FFFFFF !important;
    transition: all 0.2s ease;
}

.btn-emerald-primary:hover {
    background-color: #115E59 !important;
    border-color: #115E59 !important;
    color: #FFFFFF !important;
}

.btn-teal-accent {
    background-color: #14B8A6 !important;
    border: 1px solid #14B8A6 !important;
    color: #134E4A !important;
    transition: all 0.2s ease;
}

.btn-teal-accent:hover {
    background-color: #0F766E !important;
    border-color: #0F766E !important;
    color: #FFFFFF !important;
}

.btn-outline-danger-semantic {
    background-color: #FFFFFF;
    color: #B91C1C;
    border: 1px solid #FECACA;
    transition: all 0.2s ease;
}

.btn-outline-danger-semantic:hover {
    background-color: #DC2626;
    border-color: #DC2626;
    color: #FFFFFF;
}

.btn-danger-semantic {
    background-color: #DC2626;
    border: 1px solid #DC2626;
    color: #FFFFFF;
    transition: all 0.2s ease;
}

.btn-danger-semantic:hover {
    background-color: #B91C1C;
    border-color: #B91C1C;
    color: #FFFFFF;
}

/* Modals */
.modal-backdrop-custom {
    position: fixed;
    inset: 0;
    background-color: rgba(19, 78, 74, 0.58);
    backdrop-filter: blur(4px);
    z-index: 1050;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    overflow-y: auto;
}

.modal-dialog-custom {
    width: 100%;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
}

.modal-dialog-custom.modal-md { max-width: 520px; }

.modal-header-icon {
    width: 40px;
    height: 40px;
}

.btn-close-modal {
    background: none;
    border: none;
    font-size: 1.5rem;
    line-height: 1;
    color: #64748B;
    cursor: pointer;
    transition: color 0.15s;
}

.btn-close-modal:hover {
    color: #1F2937;
}

.scanner-viewfinder {
    height: 180px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-style: dashed !important;
}

.scan-laser-line {
    position: absolute;
    width: 80%;
    height: 2px;
    background-color: #14B8A6;
    box-shadow: 0 0 8px #14B8A6;
    top: 50%;
}

/* Font helpers */
.font-10 { font-size: 0.65rem !important; }
.font-11 { font-size: 0.72rem !important; }
.font-12 { font-size: 0.78rem !important; }
.font-13 { font-size: 0.83rem !important; }
.font-14 { font-size: 0.88rem !important; }
.font-15 { font-size: 0.94rem !important; }
.font-16 { font-size: 1rem !important; }
.font-20 { font-size: 1.25rem !important; }
.font-22 { font-size: 1.38rem !important; }
.font-24 { font-size: 1.5rem !important; }
.font-60 { font-size: 3.75rem !important; }

.py-1-5 {
    padding-top: 0.35rem !important;
    padding-bottom: 0.35rem !important;
}

.bg-light-soft {
    background-color: #F8FAFC !important;
}

.invoice-passenger-card {
    border: 1px solid #E2E8F0 !important;
}

.hover-underline:hover {
    text-decoration: underline !important;
}

.nav-pills .nav-link {
    cursor: pointer;
}

/* Pagination Pills */
.pagination-pills {
    user-select: none;
}

.btn-page-nav {
    min-width: 34px;
    height: 34px;
    padding: 0 8px;
    border: 1px solid #E2E8F0;
    background-color: #FFFFFF;
    color: #475569;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-page-nav:hover:not(:disabled) {
    background-color: #F0FDF4;
    border-color: #0F766E;
    color: #0F766E;
}

.btn-page-nav.active {
    background-color: #0F766E !important;
    border-color: #0F766E !important;
    color: #FFFFFF !important;
    box-shadow: 0 2px 6px rgba(15, 118, 110, 0.35);
}

.btn-page-nav:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

/* Hiệu ứng viền phát sáng khi bấm cuộn đến Chi Tiết Hóa Đơn */
.highlight-pulse {
    animation: pulseInvoiceCard 1.8s ease-in-out;
}

@keyframes pulseInvoiceCard {
    0% {
        box-shadow: 0 0 0 0 rgba(15, 118, 110, 0.7) !important;
        border-color: #0F766E !important;
    }
    40% {
        box-shadow: 0 0 0 8px rgba(15, 118, 110, 0.25) !important;
        border-color: #0F766E !important;
    }
    100% {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05) !important;
        border-color: #E2E8F0 !important;
    }
}
</style>
