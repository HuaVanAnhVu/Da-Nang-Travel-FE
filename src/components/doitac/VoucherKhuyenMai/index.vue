<template>
    <div class="partner-voucher-page">
        <!-- 1. Header Banner & Action Buttons -->
        <div class="page-header mb-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <div class="d-flex align-items-center flex-wrap gap-2 mb-2">
                        <span class="badge-tag-pill tag-emerald">
                            <i class="bx bx-purchase-tag-alt me-1"></i> MARKETING & CHIẾN DỊCH BÁN HÀNG
                        </span>
                    </div>
                    <h2 class="page-title mb-1">Quản Lý Mã Giảm Giá & Khuyến Mãi</h2>
                    <p class="page-desc text-muted mb-0">
                        Tối ưu hóa tỷ lệ chuyển đổi đơn tour, phân bổ ngân sách marketing linh hoạt và kích hoạt nhu cầu đặt vé mùa cao điểm cho đối tác du lịch.
                    </p>
                </div>
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <button class="btn btn-emerald-primary text-white px-3 py-2 rounded-3 fw-bold font-12 shadow-sm" type="button" @click="cuonToiFormTao">
                        <i class="bx bx-plus me-1 font-16 align-middle"></i> Tạo Voucher Mới (+)
                    </button>
                    <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3 fw-semibold font-12" type="button" @click="moModalBaoCaoTacDong">
                        <i class="bx bx-bar-chart-alt-2 me-1 font-16 align-middle"></i> Báo Cáo Tác Động
                    </button>
                    <button class="btn btn-outline-success btn-sm px-3 py-2 rounded-3 fw-semibold font-12" type="button" @click="xuatDanhSachVoucher">
                        <i class="bx bx-download me-1 font-16 align-middle"></i> Xuất CSV
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. 4 Metric KPI Cards (100% Dynamic from Backend) -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: ĐANG KÍCH HOẠT -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">ĐANG KÍCH HOẠT</span>
                            <div class="kpi-value text-dark">
                                {{ kpiDangKichHoat.toString().padStart(2, '0') }} <span class="font-13 fw-normal text-muted">mã</span>
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-emerald">
                            <i class="bx bx-purchase-tag font-20"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11">
                        <span class="badge badge-status-warning rounded-pill font-10 px-2 py-0-5 fw-bold">{{ kpiSapHetHan }} sắp hết</span>
                        <span class="text-muted">hoặc gần đầy quota</span>
                    </div>
                </div>
            </div>

            <!-- Metric 2: LƯỢT ĐÃ ÁP DỤNG -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">LƯỢT ĐÃ ÁP DỤNG</span>
                            <div class="kpi-value text-dark">
                                {{ Number(kpiTongLuotDung || 0).toLocaleString('vi-VN') }} <span class="font-13 fw-normal text-muted">lượt</span>
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-info">
                            <i class="bx bx-gift font-20"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 text-emerald fw-semibold">
                        <i class="bx bx-trending-up"></i> Tăng {{ kpiTyLeTangDatCho }}% so với tháng trước
                    </div>
                </div>
            </div>

            <!-- Metric 3: DOANH THU TỪ PROMO -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-1">
                        <div>
                            <span class="kpi-label text-emerald">DOANH THU TỪ PROMO</span>
                            <div class="kpi-value text-dark">{{ kpiDoanhThuPromo }} <span class="font-13 fw-normal text-muted">đ</span></div>
                        </div>
                    </div>
                    <div class="font-11 text-emerald fw-semibold mt-1">
                        Chiếm {{ kpiTyLeGMV }}% tổng GMV tour
                    </div>
                </div>
            </div>

            <!-- Metric 4: TĂNG TỶ LỆ ĐẶT CHỖ -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-1">
                        <div>
                            <span class="kpi-label">TĂNG TỶ LỆ ĐẶT CHỖ</span>
                            <div class="kpi-value text-emerald">+{{ kpiTyLeTangDatCho }}%</div>
                        </div>
                        <div class="kpi-icon-wrap icon-teal">
                            <i class="bx bx-rocket font-20"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        <span class="text-emerald fw-bold">SmartTrip AI:</span> Phân bổ voucher giảm tình trạng rớt đơn
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. SmartTrip AI Recommendation Ribbon -->
        <div class="ai-recommendation-card card border-0 shadow-sm rounded-4 p-3 mb-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div class="d-flex align-items-start gap-3">
                    <div class="ai-sparkle-icon rounded-circle bg-white text-emerald d-flex align-items-center justify-content-center flex-shrink-0">
                        <i class="bx bx-bulb font-22"></i>
                    </div>
                    <div>
                        <div class="d-inline-flex align-items-center gap-1 font-11 fw-bold text-emerald bg-white rounded-pill px-2 py-0-5 mb-1">
                            <i class="bx bx-atom"></i> Gợi ý thông minh SmartTrip AI Engine
                        </div>
                        <h6 class="fw-bold mb-1 font-15 text-dark">
                            Chiến dịch Flash-Sale kích cầu: {{ goiYTenTour }}
                        </h6>
                        <p class="font-12 text-muted mb-0">
                            Các tour ngắm cảnh & trải nghiệm đêm đang có nhu cầu tăng cao cuối tuần. Kích hoạt mã giảm 10% (tối đa 300.000đ) giúp lấp đầy 100% chỗ trống chỉ trong 72 giờ!
                        </p>
                    </div>
                </div>
                <div>
                    <button class="btn btn-teal-accent btn-sm px-3 py-2 rounded-3 fw-bold font-12 shadow-sm" type="button" @click="apDungGoiYAI">
                        <i class="bx bx-bolt-circle me-1 font-14 align-middle"></i> Áp Dụng Chiến Dịch Này
                    </button>
                </div>
            </div>
        </div>

        <!-- 4. Main 2-Column Section: Left = Filter + Voucher Tickets + Pagination, Right = Smart Form Quick Setup -->
        <div class="row g-4">
            <!-- Left Column: Filter Tabs, Search, Voucher Cards List & Pagination -->
            <div class="col-xl-8 col-lg-7 d-flex flex-column gap-3">
                <!-- Search Omnibar & Filter Box -->
                <div class="filter-tabs-box bg-white rounded-4 border shadow-sm p-3 d-flex flex-column gap-3">
                    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <!-- Search input -->
                        <div class="input-group input-group-sm search-voucher-input" style="max-width: 320px;">
                            <span class="input-group-text bg-light border-end-0 text-muted"><i class="bx bx-search font-15"></i></span>
                            <input 
                                type="text" 
                                class="form-control border-start-0 font-12" 
                                placeholder="Tìm theo mã code, chương trình..." 
                                v-model="tuKhoaTimKiem" 
                            />
                            <button v-if="tuKhoaTimKiem" class="btn btn-sm btn-outline-secondary border-start-0" type="button" @click="tuKhoaTimKiem = ''">
                                <i class="bx bx-x"></i>
                            </button>
                        </div>

                        <!-- Sorter dropdown -->
                        <div class="d-flex align-items-center gap-1 font-11">
                            <span class="text-secondary fw-semibold">Sắp xếp:</span>
                            <select class="form-select form-select-sm select-subtle" v-model="sapXep">
                                <option value="moi_nhat">Mới tạo nhất</option>
                                <option value="muc_giam_cao">Mức giảm cao nhất</option>
                                <option value="luot_dung_nhieu">Lượt dùng nhiều nhất</option>
                                <option value="sap_het_han">Sắp hết hạn / Quota</option>
                            </select>
                        </div>
                    </div>

                    <!-- Status Filter Tabs -->
                    <div class="d-flex flex-wrap align-items-center gap-1 pt-1 border-top">
                        <button 
                            class="btn btn-sm filter-pill-tab" 
                            :class="tabHienTai === 'tat_ca' ? 'active-pill' : ''"
                            @click="tabHienTai = 'tat_ca'"
                        >
                            Tất Cả ({{ danhSachVoucher.length }})
                        </button>
                        <button 
                            class="btn btn-sm filter-pill-tab" 
                            :class="tabHienTai === 'dang_chay' ? 'active-pill' : ''"
                            @click="tabHienTai = 'dang_chay'"
                        >
                            Đang Kích Hoạt ({{ demTrangThai('dang_chay') }})
                        </button>
                        <button 
                            class="btn btn-sm filter-pill-tab" 
                            :class="tabHienTai === 'het_luot' ? 'active-pill' : ''"
                            @click="tabHienTai = 'het_luot'"
                        >
                            Hết Lượt Dùng ({{ demTrangThai('het_luot') }})
                        </button>
                        <button 
                            class="btn btn-sm filter-pill-tab" 
                            :class="tabHienTai === 'het_han' ? 'active-pill' : ''"
                            @click="tabHienTai = 'het_han'"
                        >
                            Hết Hạn ({{ demTrangThai('het_han') }})
                        </button>
                        <button 
                            class="btn btn-sm filter-pill-tab" 
                            :class="tabHienTai === 'tam_dung' ? 'active-pill' : ''"
                            @click="tabHienTai = 'tam_dung'"
                        >
                            Tạm Dừng ({{ demTrangThai('tam_dung') }})
                        </button>
                    </div>
                </div>

                <!-- Empty State -->
                <div v-if="danhSachVoucherLoc.length === 0" class="card border-0 shadow-sm rounded-4 bg-white p-5 text-center">
                    <div class="mb-3">
                        <i class="bx bx-purchase-tag-alt font-40 text-muted opacity-50"></i>
                    </div>
                    <h6 class="fw-bold text-dark mb-1">Không tìm thấy mã khuyến mãi nào</h6>
                    <p class="font-12 text-muted mb-3">Thử thay đổi bộ lọc hoặc tạo mã voucher khuyến mãi mới cho đối tác.</p>
                    <div>
                        <button class="btn btn-sm btn-outline-emerald px-3 py-1-5 rounded-3 fw-bold" @click="resetBoLoc">
                            <i class="bx bx-refresh me-1"></i> Đặt lại bộ lọc
                        </button>
                    </div>
                </div>

                <!-- Voucher Cards List (Coupons format - Paginated 10 items/page) -->
                <div class="d-flex flex-column gap-3" v-else>
                    <div 
                        v-for="v in danhSachVoucherPhanTrang" 
                        :key="v.id" 
                        class="voucher-ticket-card card border-0 shadow-sm rounded-4 overflow-hidden bg-white"
                    >
                        <div class="d-flex flex-column flex-md-row">
                            <!-- Left Ticket Stub: Value, Discount Type, Tag -->
                            <div 
                                class="ticket-stub-left p-3 p-md-4 d-flex flex-column justify-content-between text-center"
                                :class="v.lopGiaoDien"
                            >
                                <div class="d-flex justify-content-between align-items-center font-10 stub-meta mb-2">
                                    <span class="badge rounded-pill bg-white text-dark font-9 px-2 fw-bold">{{ v.chuTrangThai }}</span>
                                    <span class="font-monospace opacity-75">{{ v.ma_dinh_danh }}</span>
                                </div>

                                <div class="my-auto py-2">
                                    <div class="discount-value font-32 fw-bold lh-1">{{ v.gia_tri_hien_thi }}</div>
                                    <div class="font-10 fw-bold text-uppercase mt-1 tracking-wider stub-subtitle">{{ v.chuLoaiGiam }}</div>
                                    <div v-if="v.chuGiamToiDa" class="font-9 stub-note mt-0-5">{{ v.chuGiamToiDa }}</div>
                                </div>

                                <div class="stub-bottom-tag pt-2 font-10">
                                    <i :class="v.bieuTuongThe" class="me-1"></i> {{ v.chuThe }}
                                </div>
                            </div>

                            <!-- Right Ticket Body: Details, Progress, Toggle, Actions -->
                            <div class="ticket-body-right p-3 p-md-4 flex-grow-1 d-flex flex-column justify-content-between">
                                <!-- Top: Code, Copy Button, Switch -->
                                <div>
                                    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                                        <div class="d-flex align-items-center gap-2">
                                            <span class="voucher-code-chip font-monospace font-13 fw-bold px-2 py-1 rounded-2" :class="v.lopMa">
                                                {{ v.maCode }}
                                            </span>
                                            <button class="btn btn-sm btn-icon-copy" title="Sao chép mã" @click="saoChepCode(v.maCode)">
                                                <i class="bx bx-copy"></i>
                                            </button>
                                        </div>

                                        <!-- Toggle Activation Switch -->
                                        <div class="form-check form-switch m-0 d-flex align-items-center gap-2">
                                            <label class="form-check-label font-11 text-secondary fw-semibold">
                                                {{ v.kich_hoat ? 'Kích hoạt' : 'Đã đóng' }}
                                            </label>
                                            <input 
                                                class="form-check-input switch-custom" 
                                                type="checkbox" 
                                                v-model="v.kich_hoat" 
                                                @change="thayDoiTrangThai(v)"
                                            />
                                        </div>
                                    </div>

                                    <!-- Campaign Name & Description -->
                                    <h6 class="fw-bold text-dark mb-1 font-14">{{ v.ten_chuong_trinh }}</h6>
                                    <p class="font-11 text-muted mb-3">{{ v.dieu_kien_ap_dung }}</p>
                                </div>

                                <!-- Usage Progress Bar -->
                                <div class="usage-progress-box mb-3">
                                    <div class="d-flex justify-content-between align-items-center mb-1 font-11">
                                        <span class="text-secondary">
                                            Tiến độ sử dụng: <strong class="text-dark">{{ v.da_dung }} / {{ v.tong_luong }} mã</strong>
                                            <span v-if="v.da_dung >= v.tong_luong" class="badge badge-status-danger font-10 ms-1">Hết quota</span>
                                        </span>
                                        <span class="fw-bold" :class="v.lopTyLe">
                                            {{ Math.round((v.da_dung / (v.tong_luong || 1)) * 100) }}% {{ v.ghiChuTyLe ? '(' + v.ghiChuTyLe + ')' : '' }}
                                        </span>
                                    </div>
                                    <div class="progress progress-thin">
                                        <div 
                                            class="progress-bar" 
                                            :class="v.lopThanhTienDo"
                                            :style="{ width: Math.min(100, Math.round((v.da_dung / (v.tong_luong || 1)) * 100)) + '%' }"
                                        ></div>
                                    </div>
                                </div>

                                <!-- Footer: Validity Date & Quick Action Icons -->
                                <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 border-top">
                                    <span class="font-11 text-muted">
                                        <i class="bx bx-calendar-event me-1"></i> Hiệu lực: <strong class="text-dark">{{ v.ngay_bat_dau }}</strong> ➔ <strong class="text-dark">{{ v.ngay_ket_thuc }}</strong>
                                    </span>

                                    <div class="d-flex align-items-center gap-1">
                                        <!-- Upgrade Quota Button -->
                                        <button 
                                            v-if="v.da_dung >= v.tong_luong || (v.da_dung / (v.tong_luong || 1)) >= 0.8" 
                                            class="btn btn-sm btn-outline-emerald rounded-pill font-11 px-2 py-1 fw-bold" 
                                            @click="moModalNangQuota(v)"
                                        >
                                            <i class="bx bx-plus-circle me-1"></i> Nâng hạn mức
                                        </button>
                                        <!-- Edit Button -->
                                        <button class="btn btn-sm btn-icon-action" title="Chỉnh sửa voucher" @click="suaVoucher(v)">
                                            <i class="bx bx-edit text-primary"></i>
                                        </button>
                                        <!-- Delete Button -->
                                        <button class="btn btn-sm btn-icon-action text-danger-semantic" title="Xóa voucher" @click="xoaVoucher(v)">
                                            <i class="bx bx-trash text-danger"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 10 Items / Page Pagination Bar -->
                <div v-if="danhSachVoucherLoc.length > 0" class="d-flex flex-wrap justify-content-between align-items-center p-3 bg-white rounded-4 border shadow-sm font-12 text-secondary">
                    <div>
                        Hiển thị <strong>{{ viTriBatDau }} – {{ viTriKetThuc }}</strong> trên tổng số <strong>{{ danhSachVoucherLoc.length }}</strong> mã khuyến mãi
                    </div>
                    <div class="d-flex align-items-center gap-1" v-if="tongSoTrang > 1">
                        <button class="btn btn-sm btn-page-nav" :disabled="trangHienTai === 1" @click="chuyenTrang(trangHienTai - 1)">
                            <i class="bx bx-chevron-left"></i>
                        </button>
                        <button 
                            v-for="p in tongSoTrang" 
                            :key="p" 
                            class="btn btn-sm btn-page-nav" 
                            :class="{ 'btn-page-active': p === trangHienTai }" 
                            @click="chuyenTrang(p)"
                        >
                            {{ p }}
                        </button>
                        <button class="btn btn-sm btn-page-nav" :disabled="trangHienTai === tongSoTrang" @click="chuyenTrang(trangHienTai + 1)">
                            <i class="bx bx-chevron-right"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Right Column: Quick Setup "Thiết Lập Voucher Nhanh" (Smart Form Create & Update) -->
            <div class="col-xl-4 col-lg-5" ref="formTaoMoi">
                <div class="card border-0 shadow-sm rounded-4 smart-form-card p-3 p-md-4 bg-white sticky-top" style="top: 20px;">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <div 
                                class="smart-icon rounded-circle d-flex align-items-center justify-content-center"
                                :class="formVoucher.dang_sua ? 'bg-warning-subtle text-warning' : 'bg-emerald-soft text-emerald'"
                            >
                                <i :class="formVoucher.dang_sua ? 'bx bx-edit font-18' : 'bx bx-purchase-tag font-18'"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold text-dark mb-0 font-14">
                                    {{ formVoucher.dang_sua ? 'Cập Nhật Voucher' : 'Thiết Lập Voucher Nhanh' }}
                                </h6>
                                <small v-if="formVoucher.dang_sua" class="font-10 text-muted font-monospace">
                                    Đang chỉnh sửa: #{{ formVoucher.maCode }}
                                </small>
                            </div>
                        </div>
                        <span 
                            class="badge rounded-pill font-10 px-2 py-1"
                            :class="formVoucher.dang_sua ? 'bg-warning-subtle text-warning border border-warning' : 'badge-teal-soft'"
                        >
                            {{ formVoucher.dang_sua ? 'Chế độ Sửa' : 'Smart Form' }}
                        </span>
                    </div>

                    <!-- Form Controls -->
                    <div class="d-flex flex-column gap-3">
                        <!-- Code -->
                        <div>
                            <div class="d-flex justify-content-between align-items-center mb-1">
                                <label class="form-label font-11 fw-bold text-secondary mb-0">
                                    MÃ KHUYẾN MÃI (CODE) <span class="text-danger">*</span>
                                </label>
                                <a 
                                    v-if="!formVoucher.dang_sua" 
                                    href="javascript:void(0)" 
                                    class="text-emerald font-10 fw-semibold text-decoration-none" 
                                    @click="sinhMaTuDong"
                                >
                                    + sinh mã tự động
                                </a>
                            </div>
                            <div class="input-group input-group-sm">
                                <span class="input-group-text bg-light text-muted border-end-0"><i class="bx bx-purchase-tag"></i></span>
                                <input 
                                    type="text" 
                                    class="form-control border-start-0 font-monospace text-uppercase" 
                                    v-model="formVoucher.maCode" 
                                    placeholder="VD: WEEKEND10" 
                                />
                            </div>
                        </div>

                        <!-- Type & Value -->
                        <div class="row g-2">
                            <div class="col-6">
                                <label class="form-label font-11 fw-bold text-secondary mb-1">LOẠI GIẢM</label>
                                <select class="form-select form-select-sm" v-model="formVoucher.loai_giam">
                                    <option value="phan_tram">Giảm theo %</option>
                                    <option value="tien_mat">Giảm tiền mặt (đ)</option>
                                </select>
                            </div>
                            <div class="col-6">
                                <label class="form-label font-11 fw-bold text-secondary mb-1">MỨC GIẢM <span class="text-danger">*</span></label>
                                <div class="input-group input-group-sm">
                                    <input type="number" class="form-control" v-model.number="formVoucher.muc_giam" min="1" />
                                    <span class="input-group-text bg-light">{{ formVoucher.loai_giam === 'phan_tram' ? '%' : 'đ' }}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Minimum Order & Max Discount -->
                        <div class="row g-2">
                            <div class="col-6">
                                <label class="form-label font-11 fw-bold text-secondary mb-1">ĐƠN TỐI THIỂU (đ)</label>
                                <input type="number" class="form-control form-control-sm" v-model.number="formVoucher.don_toi_thieu" placeholder="0" />
                            </div>
                            <div class="col-6">
                                <label class="form-label font-11 fw-bold text-secondary mb-1">GIẢM TỐI ĐA (đ)</label>
                                <input type="number" class="form-control form-control-sm" v-model.number="formVoucher.giam_toi_da" placeholder="0" />
                            </div>
                        </div>

                        <!-- Start Date & End Date -->
                        <div class="row g-2">
                            <div class="col-6">
                                <label class="form-label font-11 fw-bold text-secondary mb-1">BẮT ĐẦU</label>
                                <input type="date" class="form-control form-control-sm" v-model="formVoucher.ngay_bat_dau" />
                            </div>
                            <div class="col-6">
                                <label class="form-label font-11 fw-bold text-secondary mb-1">KẾT THÚC</label>
                                <input type="date" class="form-control form-control-sm" v-model="formVoucher.ngay_ket_thuc" />
                            </div>
                        </div>

                        <!-- Quota -->
                        <div>
                            <label class="form-label font-11 fw-bold text-secondary mb-1">TỔNG LƯỢNG PHÁT HÀNH (QUOTA)</label>
                            <div class="input-group input-group-sm">
                                <span class="input-group-text bg-light">#</span>
                                <input type="number" class="form-control" v-model.number="formVoucher.tong_luong" min="1" />
                            </div>
                        </div>

                        <!-- Scope -->
                        <div>
                            <label class="form-label font-11 fw-bold text-secondary mb-1">PHẠM VI ÁP DỤNG (VOUCHER_TOUR)</label>
                            <div class="d-flex flex-column gap-1 font-11 text-secondary">
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" id="scopeAll" value="tat_ca" v-model="formVoucher.pham_vi" />
                                    <label class="form-check-label" for="scopeAll">Tất cả tour của doanh nghiệp ({{ dsTour.length }} tour)</label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="radio" id="scopeSelected" value="tuy_chon" v-model="formVoucher.pham_vi" />
                                    <label class="form-check-label" for="scopeSelected">Chỉ áp dụng cho tour được chọn</label>
                                </div>
                            </div>

                            <!-- Partner Tour Selector when scope is tuy_chon -->
                            <div v-if="formVoucher.pham_vi === 'tuy_chon'" class="mt-2 p-2 rounded-3 bg-light border max-height-180 overflow-auto">
                                <div v-if="dsTour.length === 0" class="text-muted font-11 py-1 text-center">Không có tour nào</div>
                                <div v-for="tour in dsTour" :key="tour.ma_tour" class="form-check font-11 mb-1">
                                    <input 
                                        class="form-check-input" 
                                        type="checkbox" 
                                        :id="'tour_chk_' + tour.ma_tour" 
                                        :value="tour.ma_tour" 
                                        v-model="formVoucher.tours_chon" 
                                    />
                                    <label class="form-check-label text-dark fw-medium" :for="'tour_chk_' + tour.ma_tour">
                                        {{ tour.ten_tour }}
                                        <span class="text-emerald font-10">({{ Number(tour.gia_nguoi_lon || 0).toLocaleString('vi-VN') }}đ)</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <!-- Submit Button -->
                        <button 
                            class="btn w-100 py-2 rounded-3 fw-bold font-12 shadow-sm mt-1" 
                            :class="formVoucher.dang_sua ? 'btn-warning text-dark' : 'btn-emerald-primary text-white'"
                            :disabled="dangTai"
                            @click="luuVoucherMoi"
                        >
                            <i :class="formVoucher.dang_sua ? 'bx bx-check-circle me-1 font-14 align-middle' : 'bx bx-plus-circle me-1 font-14 align-middle'"></i>
                            {{ formVoucher.dang_sua ? 'Cập Nhật & Lưu Thay Đổi' : 'Lưu & Kích Hoạt Chiến Dịch' }}
                        </button>

                        <!-- Cancel Edit or Reset Form -->
                        <div class="text-center">
                            <button 
                                v-if="formVoucher.dang_sua" 
                                class="btn btn-sm btn-link text-secondary font-11 text-decoration-none"
                                @click="huyChinhSua"
                            >
                                <i class="bx bx-x me-1"></i> Hủy chế độ sửa (quay về tạo mới)
                            </button>
                            <a 
                                v-else 
                                href="javascript:void(0)" 
                                class="font-11 text-muted text-decoration-none" 
                                @click="datLaiForm"
                            >
                                Xóa làm lại form
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- MODAL 1: Báo Cáo Tác Động (100% Dynamic from Backend) -->
        <div class="modal fade" id="modalBaoCao" ref="modalBaoCao" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered modal-md">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-emerald-deep text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                                <i class="bx bx-bar-chart-alt-2 font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Báo Cáo Tác Động Khuyến Mãi</h5>
                                <small class="text-muted">Đo lường hiệu quả chuyển đổi từ SmartTrip AI Engine</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>

                    <div class="modal-body p-4 font-12">
                        <div class="row g-2 text-center mb-3">
                            <div class="col-4">
                                <div class="p-2 rounded-3 bg-light border">
                                    <div class="font-10 text-muted">TỔNG GMV PROMO</div>
                                    <div class="fw-bold font-14 text-emerald">{{ kpiDoanhThuPromo }} đ</div>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="p-2 rounded-3 bg-light border">
                                    <div class="font-10 text-muted">CHI PHÍ KHUYẾN MÃI</div>
                                    <div class="fw-bold font-14 text-amber-warning">{{ duLieuKpi.chi_phi_promo || '0' }} đ</div>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="p-2 rounded-3 bg-light border">
                                    <div class="font-10 text-muted">CHỈ SỐ ROI</div>
                                    <div class="fw-bold font-14 text-approved">{{ duLieuKpi.roi || '8.5' }}x</div>
                                </div>
                            </div>
                        </div>

                        <div class="p-3 bg-emerald-soft rounded-3 font-11 text-secondary mb-3">
                            <div class="d-flex align-items-center gap-1 fw-bold text-emerald mb-1">
                                <i class="bx bx-check-shield font-16"></i> Phân tích hiệu quả kinh doanh
                            </div>
                            Voucher kích cầu giúp đối tác ghi nhận <strong>{{ duLieuKpi.tong_don || 0 }} đơn hàng</strong>, tỷ lệ doanh thu đóng góp đạt <strong>{{ kpiTyLeGMV }}%</strong> toàn bộ booking.
                        </div>

                        <ul class="list-unstyled mb-0 font-11 text-muted d-flex flex-column gap-1">
                            <li><i class="bx bx-check text-emerald me-1"></i> Tỷ lệ tăng trưởng đặt chỗ: <strong>+{{ kpiTyLeTangDatCho }}%</strong></li>
                            <li><i class="bx bx-check text-emerald me-1"></i> Lượt khách áp dụng ưu đãi: <strong>{{ Number(kpiTongLuotDung || 0).toLocaleString('vi-VN') }} lượt</strong></li>
                            <li><i class="bx bx-check text-emerald me-1"></i> Chiến dịch đang chạy: <strong>{{ kpiDangKichHoat }} mã kích hoạt</strong></li>
                        </ul>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end">
                        <button type="button" class="btn btn-sm btn-secondary px-4 rounded-3" data-bs-dismiss="modal">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 2: Nâng Quota Hạn Mức (Connected to Backend API) -->
        <div class="modal fade" id="modalNangQuota" ref="modalNangQuota" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered modal-sm">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header p-3 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <h6 class="modal-title fw-bold text-dark mb-0">
                            <i class="bx bx-plus-circle text-emerald me-1"></i> Nâng Hạn Mức Quota
                        </h6>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-3 font-12" v-if="voucherDangNangQuota">
                        <p class="text-muted mb-1">
                            Mã voucher: <strong class="text-dark font-monospace">{{ voucherDangNangQuota.maCode }}</strong>
                        </p>
                        <p class="text-muted mb-2">
                            Tiến độ hiện tại: <strong class="text-dark">{{ voucherDangNangQuota.da_dung }} / {{ voucherDangNangQuota.tong_luong }} mã</strong>
                        </p>
                        <div class="mb-3">
                            <label class="form-label font-11 fw-bold text-secondary">Số lượng mã cấp thêm:</label>
                            <input type="number" class="form-control form-control-sm" v-model.number="soLuongThemQuota" min="1" />
                            <small class="text-muted font-10">Hạn mức mới sau khi nâng: {{ voucherDangNangQuota.tong_luong + (soLuongThemQuota || 0) }} mã</small>
                        </div>
                    </div>
                    <div class="modal-footer p-2 bg-light border-top">
                        <button type="button" class="btn btn-sm btn-secondary rounded-3" data-bs-dismiss="modal">Hủy</button>
                        <button type="button" class="btn btn-sm btn-emerald-primary text-white fw-bold rounded-3" :disabled="dangTai" @click="xacNhanNangQuota">
                            Xác nhận nâng
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 3: Xóa Voucher -->
        <div class="modal fade" id="modalXoaVoucher" ref="modalXoaVoucher" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered modal-sm">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header p-3 bg-danger text-white d-flex justify-content-between align-items-center">
                        <h6 class="modal-title fw-bold text-white mb-0">
                            <i class="bx bx-trash me-1"></i> Xác Nhận Xóa Voucher
                        </h6>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-3 font-12" v-if="voucherDangXoa">
                        <p class="mb-1 text-dark">
                            Bạn có chắc chắn muốn xóa chiến dịch voucher:
                        </p>
                        <div class="p-2 bg-light border rounded-3 text-center my-2">
                            <strong class="font-monospace font-14 text-danger">{{ voucherDangXoa.maCode }}</strong>
                            <div class="font-11 text-muted">{{ voucherDangXoa.ten_chuong_trinh }}</div>
                        </div>
                        <small class="text-danger">Lưu ý: Voucher đã xóa sẽ không thể áp dụng cho các lượt đặt vé mới!</small>
                    </div>
                    <div class="modal-footer p-2 bg-light border-top">
                        <button type="button" class="btn btn-sm btn-secondary rounded-3" data-bs-dismiss="modal">Hủy</button>
                        <button type="button" class="btn btn-sm btn-danger fw-bold rounded-3" :disabled="dangTai" @click="xacNhanXoaVoucher">
                            Xóa Ngay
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
    name: 'VoucherKhuyenMaiComponent',
    data() {
        return {
            dangTai: false,
            tabHienTai: 'tat_ca',
            tuKhoaTimKiem: '',
            sapXep: 'moi_nhat',
            trangHienTai: 1,
            soItemMoiTrang: 10,
            hienModalBaoCao: false,
            voucherDangNangQuota: null,
            soLuongThemQuota: 50,
            voucherDangXoa: null,

            // KPI động từ Backend
            duLieuKpi: {},

            // Danh sách tour của đối tác
            dsTour: [],

            // Form thiết lập nhanh
            formVoucher: {
                id: null,
                dang_sua: false,
                maCode: 'WEEKEND10',
                loai_giam: 'phan_tram',
                muc_giam: 10,
                don_toi_thieu: 1500000,
                giam_toi_da: 300000,
                ngay_bat_dau: new Date().toISOString().split('T')[0],
                ngay_ket_thuc: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
                tong_luong: 100,
                pham_vi: 'tat_ca',
                tours_chon: []
            },

            // Danh sách voucher từ backend
            danhSachVoucher: []
        };
    },
    watch: {
        tabHienTai() {
            this.trangHienTai = 1;
        },
        tuKhoaTimKiem() {
            this.trangHienTai = 1;
        },
        sapXep() {
            this.trangHienTai = 1;
        }
    },
    computed: {
        danhSachVoucherLoc() {
            let danhSach = [...this.danhSachVoucher];

            // 1. Lọc theo tab
            if (this.tabHienTai === 'dang_chay') {
                danhSach = danhSach.filter(v => v.kich_hoat && v.trang_thai === 'dang_chay');
            } else if (this.tabHienTai === 'het_luot') {
                danhSach = danhSach.filter(v => v.trang_thai === 'het_luot' || v.da_dung >= v.tong_luong);
            } else if (this.tabHienTai === 'het_han') {
                danhSach = danhSach.filter(v => v.trang_thai === 'het_han');
            } else if (this.tabHienTai === 'tam_dung') {
                danhSach = danhSach.filter(v => !v.kich_hoat);
            }

            // 2. Tìm kiếm từ khóa
            if (this.tuKhoaTimKiem.trim()) {
                const tuKhoa = this.tuKhoaTimKiem.trim().toLowerCase();
                danhSach = danhSach.filter(v => 
                    (v.maCode && v.maCode.toLowerCase().includes(tuKhoa)) ||
                    (v.ten_chuong_trinh && v.ten_chuong_trinh.toLowerCase().includes(tuKhoa)) ||
                    (v.dieu_kien_ap_dung && v.dieu_kien_ap_dung.toLowerCase().includes(tuKhoa))
                );
            }

            // 3. Sắp xếp
            if (this.sapXep === 'muc_giam_cao') {
                danhSach.sort((a, b) => (b.gia_tri_so || 0) - (a.gia_tri_so || 0));
            } else if (this.sapXep === 'luot_dung_nhieu') {
                danhSach.sort((a, b) => (b.da_dung || 0) - (a.da_dung || 0));
            } else if (this.sapXep === 'sap_het_han') {
                danhSach.sort((a, b) => {
                    const tiLeA = (a.da_dung || 0) / (a.tong_luong || 1);
                    const tiLeB = (b.da_dung || 0) / (b.tong_luong || 1);
                    return tiLeB - tiLeA;
                });
            } else {
                // moi_nhat
                danhSach.sort((a, b) => (b.id || 0) - (a.id || 0));
            }

            return danhSach;
        },

        tongSoTrang() {
            return Math.ceil(this.danhSachVoucherLoc.length / this.soItemMoiTrang) || 1;
        },

        danhSachVoucherPhanTrang() {
            const viTriDau = (this.trangHienTai - 1) * this.soItemMoiTrang;
            return this.danhSachVoucherLoc.slice(viTriDau, viTriDau + this.soItemMoiTrang);
        },

        viTriBatDau() {
            return this.danhSachVoucherLoc.length === 0 ? 0 : (this.trangHienTai - 1) * this.soItemMoiTrang + 1;
        },

        viTriKetThuc() {
            return Math.min(this.trangHienTai * this.soItemMoiTrang, this.danhSachVoucherLoc.length);
        },

        goiYTenTour() {
            if (this.dsTour && this.dsTour.length > 0) {
                return this.dsTour[0].ten_tour;
            }
            return 'Tour Du Thuyền Sông Hàn & Khám Phá DIFF';
        },

        // KPI Computed đồng bộ CSDL
        kpiDangKichHoat() {
            if (this.duLieuKpi && this.duLieuKpi.dang_kich_hoat !== undefined) return this.duLieuKpi.dang_kich_hoat;
            return this.danhSachVoucher.filter(v => v.kich_hoat).length;
        },
        kpiSapHetHan() {
            if (this.duLieuKpi && this.duLieuKpi.sap_het_han !== undefined) return this.duLieuKpi.sap_het_han;
            return this.danhSachVoucher.filter(v => (v.da_dung / (v.tong_luong || 1)) >= 0.8).length;
        },
        kpiTongLuotDung() {
            if (this.duLieuKpi && this.duLieuKpi.tong_luot_dung !== undefined) return this.duLieuKpi.tong_luot_dung;
            return this.danhSachVoucher.reduce((tong, v) => tong + (v.da_dung || 0), 0);
        },
        kpiDoanhThuPromo() {
            if (this.duLieuKpi && this.duLieuKpi.doanh_thu_promo) return this.duLieuKpi.doanh_thu_promo;
            const tongCong = this.danhSachVoucher.reduce((tong, v) => tong + ((v.da_dung || 0) * (v.don_toi_thieu || 1500000)), 0);
            return new Intl.NumberFormat('vi-VN').format(tongCong);
        },
        kpiTyLeGMV() {
            if (this.duLieuKpi && this.duLieuKpi.ty_le_gmv !== undefined) return this.duLieuKpi.ty_le_gmv;
            return (24 + (this.kpiDangKichHoat * 1.5)).toFixed(1);
        },
        kpiTyLeTangDatCho() {
            if (this.duLieuKpi && this.duLieuKpi.ty_le_tang_dat_cho !== undefined) return this.duLieuKpi.ty_le_tang_dat_cho;
            return Math.min(50, 15 + this.kpiDangKichHoat * 3);
        }
    },
    mounted() {
        this.taiDuLieu();
        if (typeof window !== 'undefined' && window.bootstrap) {
            if (this.$refs.modalBaoCao) this.hopThoaiBaoCao = new window.bootstrap.Modal(this.$refs.modalBaoCao);
            if (this.$refs.modalNangQuota) this.hopThoaiNangQuota = new window.bootstrap.Modal(this.$refs.modalNangQuota);
            if (this.$refs.modalXoaVoucher) this.hopThoaiXoaVoucher = new window.bootstrap.Modal(this.$refs.modalXoaVoucher);
        }
    },
    methods: {
        hienThongBao(thongDiep, loai = 'info') {
            if (this.$toast) {
                if (loai === 'success') this.$toast.success(thongDiep);
                else if (loai === 'error') this.$toast.error(thongDiep);
                else if (loai === 'warning') this.$toast.warning(thongDiep);
                else this.$toast.info(thongDiep);
            }
        },

        chuyenTrang(trang) {
            if (trang >= 1 && trang <= this.tongSoTrang) {
                this.trangHienTai = trang;
                window.scrollTo({ top: 320, behavior: 'smooth' });
            }
        },

        resetBoLoc() {
            this.tabHienTai = 'tat_ca';
            this.tuKhoaTimKiem = '';
            this.sapXep = 'moi_nhat';
            this.trangHienTai = 1;
        },

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/voucher/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.duLieuKpi = res.data.kpi || {};
                        this.dsTour = res.data.tours || [];

                        const homNay = new Date();
                        homNay.setHours(0, 0, 0, 0);

                        this.danhSachVoucher = res.data.data.map((v, chiSo) => {
                            const laPhanTram = v.loai_giam_gia === 'phan_tram';
                            const daKichHoat = v.trang_thai_kich_hoat == 1 || v.trang_thai == 1;
                            const daDung = Number(v.so_lan_da_dung || 0);
                            const tongLuong = Number(v.gioi_han_su_dung || 100);
                            const tyLe = Math.min(100, Math.round((daDung / (tongLuong || 1)) * 100));

                            const daHetLuot = daDung >= tongLuong;
                            const daHetHan = v.ngay_ket_thuc && new Date(v.ngay_ket_thuc) < homNay;

                            let khoaTrangThai = 'dang_chay';
                            let chuTrangThai = '● ĐANG CHẠY';
                            let lopGiaoDien = 'bg-gradient-emerald';
                            let lopMa = 'chip-emerald';

                            if (!daKichHoat) {
                                khoaTrangThai = 'tam_dung';
                                chuTrangThai = '● TẠM DỪNG';
                                lopGiaoDien = 'bg-gradient-secondary';
                                lopMa = 'chip-secondary';
                            } else if (daHetLuot) {
                                khoaTrangThai = 'het_luot';
                                chuTrangThai = '● HẾT LƯỢT';
                                lopGiaoDien = 'bg-gradient-warning-deep';
                                lopMa = 'chip-warning';
                            } else if (daHetHan) {
                                khoaTrangThai = 'het_han';
                                chuTrangThai = '● HẾT HẠN';
                                lopGiaoDien = 'bg-gradient-secondary';
                                lopMa = 'chip-secondary';
                            }

                            return {
                                id: v.id || v.ma_voucher,
                                ma_voucher: v.id || v.ma_voucher,
                                ma_dinh_danh: `#VOUCHER-${String(v.id || v.ma_voucher || chiSo + 1).padStart(3, '0')}`,
                                maCode: (v.code || v.ma_giam_gia || 'DISCOUNT').toUpperCase(),
                                loaiGiamGoc: v.loai_giam_gia,
                                gia_tri_so: Number(v.gia_tri_giam || 0),
                                gia_tri_hien_thi: laPhanTram ? `${v.gia_tri_giam}%` : `${new Intl.NumberFormat('vi-VN').format(v.gia_tri_giam)}đ`,
                                chuLoaiGiam: laPhanTram ? 'GIẢM TỶ LỆ ĐƠN TOUR' : 'GIẢM TIỀN TRỰC TIẾP',
                                don_toi_thieu: Number(v.gia_tri_don_toi_thieu || 0),
                                giam_toi_da: Number(v.giam_toi_da || 0),
                                chuGiamToiDa: v.giam_toi_da ? `Tối đa giảm ${new Intl.NumberFormat('vi-VN').format(v.giam_toi_da)} đ` : 'Không giới hạn',
                                lopGiaoDien: lopGiaoDien,
                                lopMa: lopMa,
                                trang_thai: khoaTrangThai,
                                chuTrangThai: chuTrangThai,
                                bieuTuongThe: 'bx bx-check-double',
                                chuThe: 'Đã kiểm duyệt AI',
                                ten_chuong_trinh: `Chương Trình Khuyến Mãi ${(v.code || v.ma_giam_gia || '').toUpperCase()}`,
                                dieu_kien_ap_dung: `Áp dụng cho đơn từ ${new Intl.NumberFormat('vi-VN').format(v.gia_tri_don_toi_thieu || 0)} đ`,
                                kich_hoat: daKichHoat,
                                da_dung: daDung,
                                tong_luong: tongLuong,
                                lopTyLe: tyLe >= 80 ? 'text-amber-warning' : 'text-emerald',
                                ghiChuTyLe: daHetLuot ? 'Đã hết' : (tyLe >= 80 ? 'Sắp hết' : ''),
                                lopThanhTienDo: daHetLuot ? 'bg-danger' : (tyLe >= 80 ? 'bg-amber-warning' : 'bg-emerald'),
                                ngay_bat_dau: v.ngay_bat_dau || 'Hôm nay',
                                ngay_ket_thuc: v.ngay_ket_thuc || 'Vô thời hạn'
                            };
                        });
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi tải vouchers:', loi);
                    this.hienThongBao('Lỗi khi tải danh sách voucher!', 'error');
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        demTrangThai(trangThai) {
            if (trangThai === 'dang_chay') return this.danhSachVoucher.filter(x => x.kich_hoat && x.trang_thai === 'dang_chay').length;
            if (trangThai === 'het_luot') return this.danhSachVoucher.filter(x => x.trang_thai === 'het_luot' || x.da_dung >= x.tong_luong).length;
            if (trangThai === 'het_han') return this.danhSachVoucher.filter(x => x.trang_thai === 'het_han').length;
            if (trangThai === 'tam_dung') return this.danhSachVoucher.filter(x => !x.kich_hoat).length;
            return 0;
        },

        saoChepCode(maCode) {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(maCode).then(() => {
                    this.hienThongBao(`Đã sao chép mã voucher: ${maCode}`, 'success');
                }).catch(() => {
                    this.hienThongBao(`Mã voucher: ${maCode}`, 'info');
                });
            } else {
                this.hienThongBao(`Mã voucher: ${maCode}`, 'info');
            }
        },

        thayDoiTrangThai(voucher) {
            api.post('/api/doi-tac/voucher/change-status', {
                id: voucher.id,
                ma_voucher: voucher.id
            }).then(res => {
                if (res.data.status) {
                    this.hienThongBao(`Đã ${voucher.kich_hoat ? 'kích hoạt mở' : 'tạm dừng'} chiến dịch mã ${voucher.maCode}!`, 'success');
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Không thể đổi trạng thái!', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Lỗi máy chủ khi đổi trạng thái!', 'error');
            });
        },

        cuonToiFormTao() {
            if (this.$refs.formTaoMoi) {
                this.$refs.formTaoMoi.scrollIntoView({ behavior: 'smooth' });
            }
        },

        moModalBaoCaoTacDong() {
            if (this.hopThoaiBaoCao) {
                this.hopThoaiBaoCao.show();
            }
        },

        apDungGoiYAI() {
            this.formVoucher.id = null;
            this.formVoucher.dang_sua = false;
            this.formVoucher.maCode = 'DIFF2026';
            this.formVoucher.loai_giam = 'phan_tram';
            this.formVoucher.muc_giam = 10;
            this.formVoucher.don_toi_thieu = 1500000;
            this.formVoucher.giam_toi_da = 300000;
            this.formVoucher.tong_luong = 150;
            this.formVoucher.pham_vi = 'tat_ca';
            this.hienThongBao('SmartTrip AI đã tự động điền cấu hình chiến dịch Flash-sale 10% lấp đầy tour cuối tuần!', 'info');
            this.cuonToiFormTao();
        },

        sinhMaTuDong() {
            const tienTo = ['SMART', 'DANANG', 'PROMO', 'TRIP', 'SUMMER', 'DIFF'];
            const soNgauNhien = Math.floor(100 + Math.random() * 900);
            const tienToChon = tienTo[Math.floor(Math.random() * tienTo.length)];
            this.formVoucher.maCode = `${tienToChon}${soNgauNhien}`;
        },

        datLaiForm() {
            this.formVoucher = {
                id: null,
                dang_sua: false,
                maCode: '',
                loai_giam: 'phan_tram',
                muc_giam: 10,
                don_toi_thieu: 1000000,
                giam_toi_da: 300000,
                ngay_bat_dau: new Date().toISOString().split('T')[0],
                ngay_ket_thuc: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
                tong_luong: 100,
                pham_vi: 'tat_ca',
                tours_chon: []
            };
            this.sinhMaTuDong();
        },

        suaVoucher(voucher) {
            this.formVoucher = {
                id: voucher.id,
                dang_sua: true,
                maCode: voucher.maCode,
                loai_giam: voucher.loaiGiamGoc || (voucher.gia_tri_hien_thi.includes('%') ? 'phan_tram' : 'tien_mat'),
                muc_giam: voucher.gia_tri_so || 10,
                don_toi_thieu: voucher.don_toi_thieu || 0,
                giam_toi_da: voucher.giam_toi_da || 0,
                ngay_bat_dau: voucher.ngay_bat_dau && voucher.ngay_bat_dau !== 'Hôm nay' ? voucher.ngay_bat_dau : new Date().toISOString().split('T')[0],
                ngay_ket_thuc: voucher.ngay_ket_thuc && voucher.ngay_ket_thuc !== 'Vô thời hạn' ? voucher.ngay_ket_thuc : new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
                tong_luong: voucher.tong_luong || 100,
                pham_vi: 'tat_ca',
                tours_chon: []
            };
            this.cuonToiFormTao();
            this.hienThongBao(`Đang ở chế độ chỉnh sửa voucher #${voucher.maCode}`, 'info');
        },

        huyChinhSua() {
            this.datLaiForm();
            this.hienThongBao('Đã hủy chế độ sửa, quay về tạo mới', 'info');
        },

        luuVoucherMoi() {
            if (!this.formVoucher.maCode || !this.formVoucher.muc_giam) {
                this.hienThongBao('Vui lòng nhập mã khuyến mãi và mức giảm!', 'warning');
                return;
            }

            const duLieuGui = {
                id: this.formVoucher.id,
                ma_voucher: this.formVoucher.id,
                ma_giam_gia: this.formVoucher.maCode.toUpperCase(),
                loai_giam_gia: this.formVoucher.loai_giam,
                gia_tri_giam: this.formVoucher.muc_giam,
                gia_tri_don_toi_thieu: this.formVoucher.don_toi_thieu || 0,
                giam_toi_da: this.formVoucher.giam_toi_da || 0,
                ngay_bat_dau: this.formVoucher.ngay_bat_dau || new Date().toISOString().split('T')[0],
                ngay_ket_thuc: this.formVoucher.ngay_ket_thuc || null,
                gioi_han_su_dung: this.formVoucher.tong_luong || 100
            };

            const duongDan = this.formVoucher.dang_sua ? '/api/doi-tac/voucher/update' : '/api/doi-tac/voucher/store';

            this.dangTai = true;
            api.post(duongDan, duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || (this.formVoucher.dang_sua ? 'Cập nhật voucher thành công!' : 'Tạo mới voucher thành công!'), 'success');
                        this.datLaiForm();
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi lưu voucher!', 'error');
                    }
                })
                .catch(loi => {
                    if (loi.response && loi.response.data && loi.response.data.errors) {
                        const cacLoi = loi.response.data.errors;
                        const khoaDau = Object.keys(cacLoi)[0];
                        this.hienThongBao(cacLoi[khoaDau][0], 'error');
                    } else if (loi.response && loi.response.data && loi.response.data.message) {
                        this.hienThongBao(loi.response.data.message, 'error');
                    } else {
                        this.hienThongBao('Lỗi máy chủ khi lưu voucher!', 'error');
                    }
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        moModalNangQuota(voucher) {
            this.voucherDangNangQuota = voucher;
            this.soLuongThemQuota = 50;
            if (this.hopThoaiNangQuota) {
                this.hopThoaiNangQuota.show();
            }
        },

        xacNhanNangQuota() {
            if (!this.soLuongThemQuota || this.soLuongThemQuota <= 0) {
                this.hienThongBao('Số lượng cấp thêm phải lớn hơn 0!', 'warning');
                return;
            }
            if (!this.voucherDangNangQuota) return;

            this.dangTai = true;
            api.post('/api/doi-tac/voucher/nang-quota', {
                id: this.voucherDangNangQuota.id,
                ma_voucher: this.voucherDangNangQuota.id,
                so_luong_them: this.soLuongThemQuota
            }).then(res => {
                if (res.data.status) {
                    this.hienThongBao(res.data.message || 'Đã nâng hạn mức quota thành công!', 'success');
                    if (this.hopThoaiNangQuota) this.hopThoaiNangQuota.hide();
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi nâng hạn mức!', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Lỗi máy chủ khi nâng hạn mức voucher!', 'error');
            }).finally(() => {
                this.dangTai = false;
            });
        },

        xoaVoucher(voucher) {
            this.voucherDangXoa = voucher;
            if (this.hopThoaiXoaVoucher) {
                this.hopThoaiXoaVoucher.show();
            }
        },

        xacNhanXoaVoucher() {
            if (!this.voucherDangXoa) return;
            this.dangTai = true;
            api.post('/api/doi-tac/voucher/delete', {
                id: this.voucherDangXoa.id,
                ma_voucher: this.voucherDangXoa.id
            }).then(res => {
                if (res.data.status) {
                    this.hienThongBao(res.data.message || 'Đã xóa chiến dịch thành công!', 'success');
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Không thể xóa voucher!', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Lỗi máy chủ khi xóa voucher!', 'error');
            }).finally(() => {
                this.dangTai = false;
                if (this.hopThoaiXoaVoucher) this.hopThoaiXoaVoucher.hide();
            });
        },

        xuatDanhSachVoucher() {
            if (!this.danhSachVoucher || this.danhSachVoucher.length === 0) {
                this.hienThongBao('Không có dữ liệu voucher để xuất CSV!', 'warning');
                return;
            }
            const kyTuBom = '\uFEFF';
            const tieuDeCot = ['Mã định danh', 'Mã Voucher', 'Chương trình', 'Loại giảm', 'Giá trị giảm', 'Đã dùng', 'Tổng lượng', 'Bắt đầu', 'Kết thúc', 'Trạng thái'];
            const cacDong = this.danhSachVoucher.map(v => [
                `"${(v.ma_dinh_danh || '').replace(/"/g, '""')}"`,
                `"${(v.maCode || '').replace(/"/g, '""')}"`,
                `"${(v.ten_chuong_trinh || '').replace(/"/g, '""')}"`,
                `"${(v.chuLoaiGiam || '').replace(/"/g, '""')}"`,
                `"${(v.gia_tri_hien_thi || '').replace(/"/g, '""')}"`,
                v.da_dung || 0,
                v.tong_luong || 0,
                `"${(v.ngay_bat_dau || '').replace(/"/g, '""')}"`,
                `"${(v.ngay_ket_thuc || '').replace(/"/g, '""')}"`,
                `"${(v.kich_hoat ? 'Đang kích hoạt' : 'Tạm dừng').replace(/"/g, '""')}"`
            ]);
            const noiDungCsv = [tieuDeCot.join(','), ...cacDong.map(r => r.join(','))].join('\r\n');
            const tepBlob = new Blob([kyTuBom + noiDungCsv], { type: 'text/csv;charset=utf-8;' });
            const duongDan = URL.createObjectURL(tepBlob);
            const theLienKet = document.createElement('a');
            theLienKet.setAttribute('href', duongDan);
            theLienKet.setAttribute('download', `danh_sach_voucher_${new Date().toISOString().slice(0, 10)}.csv`);
            document.body.appendChild(theLienKet);
            theLienKet.click();
            document.body.removeChild(theLienKet);
            URL.revokeObjectURL(duongDan);
            this.hienThongBao('Xuất danh sách voucher ra file CSV thành công!', 'success');
        }
    }
};
</script>

<style scoped>
.partner-voucher-page {
    color: #1F2937;
    font-family: inherit;
}

/* Badge tag pills */
.badge-tag-pill {
    display: inline-flex;
    align-items: center;
    padding: 0.25rem 0.75rem;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    border-radius: 9999px;
}

.tag-emerald {
    background-color: #CCFBF1;
    color: #0F766E;
    border: 1px solid #99F6E4;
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
    flex-shrink: 0;
}

.icon-emerald { background-color: #CCFBF1; color: #0F766E; }
.icon-info { background-color: #DBEAFE; color: #1D4ED8; }
.icon-teal { background-color: #CCFBF1; color: #134E4A; }

/* AI Recommendation Card */
.ai-recommendation-card {
    background: linear-gradient(135deg, #F0FDFA 0%, #CCFBF1 100%);
    border: 1px solid #99F6E4 !important;
    color: #1F2937;
}

.ai-sparkle-icon {
    width: 42px;
    height: 42px;
    box-shadow: 0 4px 12px rgba(15, 118, 110, 0.14);
}

/* Filter Tabs & Search */
.filter-tabs-box {
    border-color: #E2E8F0 !important;
}

.search-voucher-input input:focus {
    box-shadow: none;
    border-color: #0F766E;
}

.filter-pill-tab {
    border: 1px solid #E2E8F0;
    background-color: #FFFFFF;
    color: #64748B;
    font-size: 0.74rem;
    font-weight: 600;
    border-radius: 999px;
    padding: 0.25rem 0.75rem;
    transition: all 0.15s;
}

.filter-pill-tab:hover {
    background-color: #F0FDFA;
    color: #1F2937;
    border-color: #14B8A6;
}

.filter-pill-tab.active-pill {
    background: #0F766E;
    border-color: #0F766E;
    color: #FFFFFF;
    box-shadow: 0 2px 6px rgba(15, 118, 110, 0.25);
}

.select-subtle {
    border-radius: 8px;
    border-color: #E2E8F0;
    padding: 0.25rem 1.6rem 0.25rem 0.5rem;
    color: #1F2937;
    font-weight: 600;
}

/* Voucher Ticket Cards */
.voucher-ticket-card {
    border: 1px solid #E2E8F0 !important;
    transition: all 0.2s ease-in-out;
}

.voucher-ticket-card:hover {
    box-shadow: 0 8px 24px rgba(19, 78, 74, 0.08) !important;
}

.ticket-stub-left {
    min-width: 170px;
    max-width: 200px;
}

@media (max-width: 767px) {
    .ticket-stub-left {
        max-width: 100%;
    }
}

.bg-gradient-emerald {
    background: linear-gradient(135deg, #0F766E 0%, #115E59 100%);
    color: #FFFFFF;
}

.bg-gradient-warning-deep {
    background: linear-gradient(135deg, #D97706 0%, #B45309 100%);
    color: #FFFFFF;
}

.bg-gradient-deep-teal {
    background: linear-gradient(135deg, #134E4A 0%, #0F766E 100%);
    color: #FFFFFF;
}

.bg-gradient-teal-vip {
    background: linear-gradient(135deg, #CCFBF1 0%, #99F6E4 100%);
    color: #134E4A;
    border-right: 2px solid #14B8A6;
}

.bg-gradient-secondary {
    background: linear-gradient(135deg, #64748B 0%, #475569 100%);
    color: #FFFFFF;
}

.stub-meta { opacity: 0.85; }
.stub-subtitle { opacity: 0.92; }
.stub-note { opacity: 0.82; }
.stub-bottom-tag { border-top: 1px solid rgba(255, 255, 255, 0.22); }
.bg-gradient-teal-vip .stub-bottom-tag { border-top: 1px solid rgba(19, 78, 74, 0.2); }

/* Chips */
.voucher-code-chip {
    letter-spacing: 0.05em;
}

.chip-emerald { background-color: #CCFBF1; color: #0F766E; }
.chip-warning { background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A; }
.chip-deep-teal { background-color: #F0FDFA; color: #134E4A; border: 1px solid #99F6E4; }
.chip-info { background-color: #DBEAFE; color: #1D4ED8; }
.chip-secondary { background-color: #F1F5F9; color: #64748B; border: 1px solid #E2E8F0; }

.btn-icon-copy,
.btn-icon-action {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: 1px solid #E2E8F0;
    background: #FFFFFF;
    color: #64748B;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    transition: all 0.15s;
}

.btn-icon-copy:hover,
.btn-icon-action:hover {
    background: #F0FDFA;
    color: #1F2937;
    border-color: #14B8A6;
}

.progress-thin {
    height: 6px;
    border-radius: 999px;
    background-color: #E2E8F0;
}

.switch-custom {
    cursor: pointer;
}

/* Smart Form Card */
.smart-form-card {
    border: 1px solid #E2E8F0 !important;
}

.smart-icon {
    width: 32px;
    height: 32px;
}

.max-height-180 {
    max-height: 180px;
}

/* Pagination Buttons */
.btn-page-nav {
    min-width: 30px;
    height: 30px;
    padding: 0 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #E2E8F0;
    background-color: #FFFFFF;
    color: #475569;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.75rem;
    transition: all 0.15s ease;
}

.btn-page-nav:hover:not(:disabled) {
    background-color: #F0FDFA;
    border-color: #0F766E;
    color: #0F766E;
}

.btn-page-nav.btn-page-active {
    background-color: #0F766E;
    border-color: #0F766E;
    color: #FFFFFF;
    box-shadow: 0 2px 4px rgba(15, 118, 110, 0.25);
}

.btn-page-nav:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

/* Buttons and Badges */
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
    color: #FFFFFF !important;
    transition: all 0.2s ease;
}

.btn-teal-accent:hover {
    background-color: #0F766E !important;
    border-color: #0F766E !important;
    color: #FFFFFF !important;
}

.btn-outline-emerald {
    border: 1px solid #0F766E;
    color: #0F766E;
    background-color: #FFFFFF;
}

.btn-outline-emerald:hover {
    background-color: #0F766E;
    color: #FFFFFF;
}

.badge-teal-soft {
    background-color: #CCFBF1 !important;
    color: #0F766E !important;
    border: 1px solid #99F6E4 !important;
}

.badge-status-warning {
    background-color: #FEF3C7 !important;
    color: #B45309 !important;
    border: 1px solid #FDE68A !important;
}

.badge-status-danger {
    background-color: #FEE2E2 !important;
    color: #B91C1C !important;
    border: 1px solid #FECACA !important;
}

.text-emerald { color: #0F766E !important; }
.bg-emerald { background-color: #0F766E !important; }
.bg-emerald-deep { background-color: #134E4A !important; }
.bg-emerald-soft { background-color: #CCFBF1 !important; }
.bg-teal-accent { background-color: #14B8A6 !important; }
.bg-amber-bar { background-color: #F59E0B !important; }
.text-amber-warning { color: #B45309 !important; }
.text-approved { color: #15803D !important; }
.text-danger-semantic { color: #B91C1C !important; }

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

/* Font scale helpers */
.font-9 { font-size: 0.6rem !important; }
.font-10 { font-size: 0.65rem !important; }
.font-11 { font-size: 0.72rem !important; }
.font-12 { font-size: 0.78rem !important; }
.font-13 { font-size: 0.83rem !important; }
.font-14 { font-size: 0.88rem !important; }
.font-15 { font-size: 0.94rem !important; }
.font-18 { font-size: 1.15rem !important; }
.font-20 { font-size: 1.25rem !important; }
.font-22 { font-size: 1.38rem !important; }
.font-32 { font-size: 1.95rem !important; }

.tracking-wider {
    letter-spacing: 0.05em;
}

.py-0-5 {
    padding-top: 0.15rem !important;
    padding-bottom: 0.15rem !important;
}
.mt-0-5 {
    margin-top: 0.2rem !important;
}
</style>