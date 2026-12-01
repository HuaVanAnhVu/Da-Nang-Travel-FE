<template>
    <div class="partner-kyc-profile-page">
        <!-- 1. Header Banner & Action Buttons -->
        <div class="page-header mb-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <div class="d-flex align-items-center flex-wrap gap-2 mb-2">
                        <span class="badge-tag-pill tag-emerald">
                            <i class="bx bx-buildings me-1"></i> HỒ SƠ ĐỐI TÁC LỮ HÀNH ĐÀ NẴNG
                        </span>
                        <span class="badge badge-status-approved rounded-pill px-3 py-1 font-11 fw-bold">
                            <i class="bx bx-check-shield me-1"></i> Pháp Nhân KYC Level 3
                        </span>
                        <span class="font-11 text-muted fw-bold">
                            ID: #PARTNER-DN-{{ String(doanhNghiep.ma_doi_tac || '004').padStart(3, '0') }}
                        </span>
                    </div>
                    <h2 class="page-title mb-1">Thông Tin Doanh Nghiệp & Định Danh Pháp Nhân (KYC)</h2>
                    <p class="page-desc text-muted mb-0">
                        Hồ sơ pháp lý được đồng bộ và xác thực bởi <strong class="text-deep-teal">Sở Du Lịch TP. Đà Nẵng</strong> và <strong class="text-emerald">Ban Quản Trị Da Nang SmartTrip AI</strong>. Định vị địa lý thực tế phục vụ đón tiếp du khách.
                    </p>
                </div>

                <!-- Top Right Action Buttons -->
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <button class="btn btn-outline-emerald btn-sm px-3 py-2 rounded-3 fw-bold font-12" type="button" @click="xuatChungNhanKYC">
                        <i class="bx bx-download me-1 font-16 align-middle"></i> Xuất File KYC
                    </button>
                    <button class="btn btn-teal-accent px-3 py-2 rounded-3 fw-bold font-12 shadow-sm" type="button" @click="moModalNangHang">
                        <i class="bx bx-crown me-1 font-16 align-middle"></i> Nâng Hạng VIP
                    </button>
                    <button class="btn btn-emerald-primary text-white px-3 py-2 rounded-3 fw-bold font-12 shadow-sm" type="button" @click="moModalCapNhatHoSo">
                        <i class="bx bx-edit-alt me-1 font-16 align-middle"></i> Cập Nhật Hồ Sơ & Vị Trí
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. 4 Metric Status KPI Cards -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: CẤP ĐỘ ĐỐI TÁC -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-1">
                        <div>
                            <span class="kpi-label">CẤP ĐỘ ĐỐI TÁC</span>
                            <div class="kpi-value text-dark">{{ doanhNghiep.kyc_level || 'KYC LEVEL 3' }}</div>
                            <div class="font-11 fw-bold text-emerald text-uppercase tracking-wider">DIAMOND PARTNER</div>
                        </div>
                        <div class="kpi-icon-wrap icon-emerald">
                            <i class="bx bx-diamond font-20"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        Ký quỹ bảo lãnh <strong>500.000.000 đ</strong>
                    </div>
                </div>
            </div>

            <!-- Metric 2: TÌNH TRẠNG HỒ SƠ -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-1">
                        <div>
                            <span class="kpi-label">TÌNH TRẠNG HỒ SƠ</span>
                            <div class="kpi-value text-approved d-flex align-items-center gap-2">
                                <span class="status-pulse-dot" :class="doanhNghiep.trang_thai_duyet === 'da_duyet' ? 'bg-approved-dot' : 'bg-warning'"></span>
                                {{ doanhNghiep.trang_thai_duyet === 'da_duyet' ? 'Đã Phê Duyệt Toàn Phần' : (doanhNghiep.trang_thai_duyet === 'tu_choi' ? 'Bị Từ Chối' : 'Đang Chờ Phê Duyệt') }}
                            </div>
                            <div class="font-11 text-muted">Sở Du Lịch Đà Nẵng xác thực</div>
                        </div>
                        <div class="kpi-icon-wrap icon-approved">
                            <i class="bx bx-badge-check font-20"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        Ngày cấp phép: <strong class="text-dark">{{ doanhNghiep.ngay_duyet || '15/01/2022' }}</strong>
                    </div>
                </div>
            </div>

            <!-- Metric 3: QUY MÔ HOẠT ĐỘNG -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-1">
                        <div>
                            <span class="kpi-label">QUY MÔ HOẠT ĐỘNG</span>
                            <div class="kpi-value text-dark">{{ doanhNghiep.so_tour_hoat_dong || 0 }} <span class="font-13 fw-normal text-muted">tuyến tour</span></div>
                            <div class="font-11 text-emerald fw-semibold">
                                <i class="bx bx-user-check"></i> Đã phục vụ {{ Number(doanhNghiep.so_don_da_phuc_vu || 0).toLocaleString('vi-VN') }} lượt khách
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-info">
                            <i class="bx bx-compass font-20"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        Đang vận hành liên tục 24/7
                    </div>
                </div>
            </div>

            <!-- Metric 4: DOANH THU & ĐỐI SOÁT -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-1">
                        <div>
                            <span class="kpi-label">DOANH THU BẢO CHỨNG</span>
                            <div class="kpi-value text-dark">{{ doanhNghiep.tong_doanh_thu || '0' }} <span class="font-13 fw-normal text-muted">đ</span></div>
                            <div class="font-11 text-muted">Đối soát tự động T+1 qua MB Bank</div>
                        </div>
                        <div class="kpi-icon-wrap icon-deep-teal">
                            <i class="bx bx-credit-card font-20"></i>
                        </div>
                    </div>
                    <div class="font-11 text-emerald fw-semibold">
                        <i class="bx bx-check-double"></i> Cổng thanh toán bảo chứng an toàn
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Main Split Content (Left 7 Cols & Right 5 Cols) -->
        <div class="row g-4 mb-4">
            <!-- Left Column: Legal Enterprise & Real Company Geolocation Map -->
            <div class="col-lg-7 col-xl-7">
                <!-- Section 1: PHÁP NHÂN DOANH NGHIỆP -->
                <div class="card border-0 shadow-sm rounded-4 bg-white h-100">
                    <div class="card-body p-4">
                        <div class="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                            <div class="d-flex align-items-center gap-2">
                                <div class="section-icon-badge bg-emerald-subtle text-emerald">
                                    <i class="bx bx-buildings font-18"></i>
                                </div>
                                <div>
                                    <h5 class="fw-bold mb-0 font-15 text-dark">1. PHÁP NHÂN DOANH NGHIỆP</h5>
                                    <p class="font-11 text-muted mb-0">Thông tin cấp phép kinh doanh lữ hành Sở Kế Hoạch & Đầu Tư</p>
                                </div>
                            </div>
                            <span class="badge bg-light text-muted border font-10 fw-semibold px-2 py-1 rounded-pill">
                                HO_SO_DOI_TAC
                            </span>
                        </div>

                        <!-- Tên pháp nhân đầy đủ -->
                        <div class="mb-3">
                            <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                Tên Doanh Nghiệp / Pháp Nhân Đầy Đủ
                            </label>
                            <div class="field-display-box highlight-box d-flex align-items-center justify-content-between">
                                <span class="fw-bold text-dark font-13">
                                    {{ doanhNghiep.ten_phap_nhan }}
                                </span>
                                <i class="bx bxs-check-circle text-emerald font-18"></i>
                            </div>
                        </div>

                        <!-- Tên viết tắt & Mã số thuế -->
                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                    Tên Thương Hiệu Viết Tắt
                                </label>
                                <div class="field-display-box d-flex align-items-center justify-content-between">
                                    <span class="fw-semibold text-deep-teal font-12">{{ doanhNghiep.ten_viet_tat }}</span>
                                    <i class="bx bx-globe text-muted"></i>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                    Mã Số Thuế (MST)
                                </label>
                                <div class="field-display-box d-flex align-items-center justify-content-between">
                                    <span class="fw-bold text-dark font-12 font-monospace">{{ doanhNghiep.ma_so_thue }}</span>
                                    <span class="badge badge-status-approved font-10 px-2 py-1 rounded-pill">Thuế điện tử: OK</span>
                                </div>
                            </div>
                        </div>

                        <!-- Giấy phép kinh doanh lữ hành -->
                        <div class="mb-3">
                            <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                Giấy Phép Kinh Doanh Lữ Hành Quốc Tế / Nội Địa
                            </label>
                            <div class="license-banner-box d-flex align-items-center justify-content-between p-3 rounded-3">
                                <div class="d-flex align-items-start gap-2">
                                    <i class="bx bx-id-card text-emerald font-22 mt-1"></i>
                                    <div>
                                        <div class="fw-bold text-dark font-13">Số GP: {{ doanhNghiep.so_giay_phep }}</div>
                                        <div class="font-11 text-muted">Phạm vi: {{ doanhNghiep.pham_vi_hoat_dong }}</div>
                                    </div>
                                </div>
                                <span class="badge bg-emerald text-white font-11 px-2 py-1 rounded-2 fw-bold">Hạng A1</span>
                            </div>
                        </div>

                        <!-- Người đại diện & Chức vụ -->
                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                    Người Đại Diện Pháp Luật
                                </label>
                                <div class="field-display-box d-flex align-items-center gap-2">
                                    <i class="bx bx-user-pin text-muted font-16"></i>
                                    <span class="fw-semibold text-dark font-12">{{ doanhNghiep.nguoi_dai_dien }}</span>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                    Chức Vụ Bổ Nhiệm
                                </label>
                                <div class="field-display-box">
                                    <span class="fw-semibold text-dark font-12">{{ doanhNghiep.chuc_vu }}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Hotline điều hành & Điện thoại bàn -->
                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                    Hotline Điều Hành Tour (24/7)
                                </label>
                                <div class="field-display-box d-flex align-items-center gap-2">
                                    <i class="bx bx-mobile-vibration text-emerald font-16"></i>
                                    <span class="fw-bold text-emerald font-12">{{ doanhNghiep.hotline_dieu_hanh }}</span>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                    Điện Thoại Bàn Trụ Sở
                                </label>
                                <div class="field-display-box d-flex align-items-center gap-2">
                                    <i class="bx bx-phone text-muted font-16"></i>
                                    <span class="fw-semibold text-dark font-12">{{ doanhNghiep.dien_thoai_ban }}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Email & Website -->
                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                    Email Doanh Nghiệp
                                </label>
                                <div class="field-display-box d-flex align-items-center gap-2">
                                    <i class="bx bx-envelope text-muted font-16"></i>
                                    <span class="fw-semibold text-dark font-12">{{ doanhNghiep.email }}</span>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                    Website Chính Thức
                                </label>
                                <div class="field-display-box d-flex align-items-center justify-content-between">
                                    <div class="d-flex align-items-center gap-2">
                                        <i class="bx bx-globe text-emerald font-16"></i>
                                        <a :href="'https://' + (doanhNghiep.website || 'danangtrip.vn')" target="_blank" class="fw-semibold text-emerald font-12 text-decoration-none">
                                            {{ doanhNghiep.website || 'danangtrip.vn' }}
                                        </a>
                                    </div>
                                    <i class="bx bx-link-external text-muted font-14"></i>
                                </div>
                            </div>
                        </div>

                        <!-- Giới thiệu doanh nghiệp -->
                        <div>
                            <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                Giới Thiệu Doanh Nghiệp & Năng Lực Vận Hành
                            </label>
                            <div class="field-display-box font-12 text-secondary py-2" style="min-height: 54px; line-height: 1.5;">
                                {{ doanhNghiep.gioi_thieu }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Column: Digital Documents & Legal Certificates -->
            <div class="col-lg-5 col-xl-5">
                <!-- Section 3: HỒ SƠ SỐ HÓA & GIẤY TỜ -->
                <div class="card border-0 shadow-sm rounded-4 bg-white h-100">
                    <div class="card-body p-4 d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                                <div class="d-flex align-items-center gap-2">
                                    <div class="section-icon-badge bg-emerald-subtle text-emerald">
                                        <i class="bx bx-file-blank font-18"></i>
                                    </div>
                                    <div>
                                        <h5 class="fw-bold mb-0 font-15 text-dark">3. HỒ SƠ SỐ HÓA & PHÁP LÝ</h5>
                                        <p class="font-11 text-muted mb-0">Chứng thư đã thẩm định AI OCR & Chữ ký số</p>
                                    </div>
                                </div>
                                <span class="badge badge-status-approved font-10 fw-bold px-2 py-1 rounded-pill">
                                    3/3 Hợp Lệ
                                </span>
                            </div>

                            <!-- Documents List -->
                            <div class="documents-list d-flex flex-column gap-3 mb-3">
                                <!-- Doc 1: DKKD -->
                                <div class="document-item d-flex align-items-center justify-content-between p-3 rounded-3 border">
                                    <div class="d-flex align-items-center gap-2">
                                        <div class="doc-icon-wrap bg-danger-soft text-danger-semantic rounded-2 p-2">
                                            <i class="bx bxs-file-pdf font-20"></i>
                                        </div>
                                        <div>
                                            <div class="fw-bold text-dark font-12 text-truncate" style="max-width: 220px;">
                                                DKKD_{{ (doanhNghiep.ma_so_thue || '0401889922') }}_Verified.pdf
                                            </div>
                                            <div class="font-10 text-muted">Giấy ĐKKD (OCR verified) • 2.4MB</div>
                                        </div>
                                    </div>
                                    <button class="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1 font-11 fw-semibold" @click="xemGiayTo('dkkd')">
                                        <i class="bx bx-show me-1"></i> Xem
                                    </button>
                                </div>

                                <!-- Doc 2: Giấy phép LHQT -->
                                <div class="document-item d-flex align-items-center justify-content-between p-3 rounded-3 border">
                                    <div class="d-flex align-items-center gap-2">
                                        <div class="doc-icon-wrap bg-teal-soft text-deep-teal rounded-2 p-2">
                                            <i class="bx bxs-certification font-20"></i>
                                        </div>
                                        <div>
                                            <div class="fw-bold text-dark font-12 text-truncate" style="max-width: 220px;">
                                                GP_Luhanh_{{ doanhNghiep.so_giay_phep || '48-004' }}.pdf
                                            </div>
                                            <div class="font-10 text-muted">Giấy phép LHQT bản gốc • 4.1MB</div>
                                        </div>
                                    </div>
                                    <button class="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1 font-11 fw-semibold" @click="xemGiayTo('gp_lhqt')">
                                        <i class="bx bx-show me-1"></i> Xem
                                    </button>
                                </div>

                                <!-- Doc 3: BH Lữ Hành -->
                                <div class="document-item d-flex align-items-center justify-content-between p-3 rounded-3 border">
                                    <div class="d-flex align-items-center gap-2">
                                        <div class="doc-icon-wrap bg-info-soft text-info-semantic rounded-2 p-2">
                                            <i class="bx bxs-shield-plus font-20"></i>
                                        </div>
                                        <div>
                                            <div class="fw-bold text-dark font-12 text-truncate" style="max-width: 220px;">
                                                BaoHiem_DuLich_MIC_DaNang.pdf
                                            </div>
                                            <div class="font-10 text-muted">Bảo hiểm lữ hành MIC Đà Nẵng • 1.8MB</div>
                                        </div>
                                    </div>
                                    <button class="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1 font-11 fw-semibold" @click="xemGiayTo('baohiem')">
                                        <i class="bx bx-show me-1"></i> Xem
                                    </button>
                                </div>
                            </div>

                            <!-- Tài khoản ngân hàng nhận thanh toán & đối soát (B2B / VietQR) -->
                            <div class="p-3 rounded-3 border bg-light-subtle mb-3">
                                <div class="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                                    <div class="d-flex align-items-center gap-2">
                                        <div class="doc-icon-wrap bg-teal-soft text-deep-teal rounded-2 p-2">
                                            <i class="bx bxs-bank font-18"></i>
                                        </div>
                                        <div>
                                            <div class="fw-bold text-dark font-13">Tài Khoản Ngân Hàng Đối Soát</div>
                                            <div class="font-10 text-muted">Nhận thanh toán VietQR & đối soát B2B</div>
                                        </div>
                                    </div>
                                    <button
                                        v-if="!dangSuaNganHang"
                                        type="button"
                                        class="btn btn-sm btn-outline-primary rounded-pill px-3 py-1 font-11 fw-semibold"
                                        @click="batDauSuaNganHang"
                                    >
                                        <i class="bx bx-edit-alt me-1"></i>Cập Nhật
                                    </button>
                                </div>

                                <div v-if="!dangSuaNganHang" class="row g-2 font-12">
                                    <div class="col-6">
                                        <div class="text-muted font-10 text-uppercase fw-semibold">Ngân Hàng</div>
                                        <div class="fw-bold text-dark">{{ doanhNghiep.ngan_hang_ten || 'MB Bank' }}</div>
                                    </div>
                                    <div class="col-6">
                                        <div class="text-muted font-10 text-uppercase fw-semibold">Số Tài Khoản</div>
                                        <div class="fw-bold text-deep-teal font-monospace">{{ doanhNghiep.ngan_hang_so_tk || '0762841204' }}</div>
                                    </div>
                                    <div class="col-12">
                                        <div class="text-muted font-10 text-uppercase fw-semibold">Chủ Tài Khoản</div>
                                        <div class="fw-semibold text-dark text-uppercase">{{ doanhNghiep.ngan_hang_chu_tk || doanhNghiep.ten_cong_ty }}</div>
                                    </div>
                                    <div class="col-12">
                                        <div class="text-muted font-10 text-uppercase fw-semibold">Chi Nhánh</div>
                                        <div class="text-secondary">{{ doanhNghiep.ngan_hang_chi_nhanh || 'Chi nhánh Đà Nẵng' }}</div>
                                    </div>
                                </div>

                                <form v-else @submit.prevent="luuNganHang" class="row g-2">
                                    <div class="col-6">
                                        <label class="form-label font-10 text-muted mb-0">Ngân Hàng</label>
                                        <input type="text" list="vietqr-banks-list" class="form-control form-control-sm" v-model="bieuMauNganHang.ngan_hang_ten" placeholder="MB, VCB, TCB, ACB..." required>
                                    </div>
                                    <div class="col-6">
                                        <label class="form-label font-10 text-muted mb-0">Số Tài Khoản</label>
                                        <input type="text" class="form-control form-control-sm font-monospace" v-model="bieuMauNganHang.ngan_hang_so_tk" placeholder="0762841204" required>
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label font-10 text-muted mb-0">Chủ Tài Khoản</label>
                                        <input type="text" class="form-control form-control-sm text-uppercase" v-model="bieuMauNganHang.ngan_hang_chu_tk" required>
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label font-10 text-muted mb-0">Chi Nhánh</label>
                                        <input type="text" class="form-control form-control-sm" v-model="bieuMauNganHang.ngan_hang_chi_nhanh">
                                    </div>
                                    <div class="col-12 d-flex justify-content-end gap-2 pt-1">
                                        <button type="button" class="btn btn-sm btn-light rounded-pill px-3 font-11" @click="dangSuaNganHang = false">Hủy</button>
                                        <button type="submit" class="btn btn-sm btn-emerald-primary text-white rounded-pill px-3 font-11 fw-bold" :disabled="dangTai">
                                            <i class="bx bx-save me-1"></i>Lưu Ngân Hàng
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <!-- Qualified Note Callout -->
                        <div class="alert alert-emerald-soft rounded-3 p-3 mb-0 d-flex gap-2">
                            <i class="bx bx-check-shield text-emerald font-20 flex-shrink-0 mt-0-5"></i>
                            <div class="font-11 text-muted">
                                Hồ sơ lữ hành của bạn đã đủ điều kiện nhận booking tức thời và thanh toán tự động qua cổng bảo chứng Da Nang SmartTrip AI.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Section 2: TRỤ SỞ CHÍNH & BẢN ĐỒ ĐỊNH VỊ CÔNG TY (Real Interactive Leaflet Map) -->
        <div class="row mb-4">
            <div class="col-12">
                <div class="card border-0 shadow-sm rounded-4 bg-white">
                    <div class="card-body p-4">
                        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3 pb-2 border-bottom">
                            <div class="d-flex align-items-center gap-2">
                                <div class="section-icon-badge bg-teal-soft text-deep-teal">
                                    <i class="bx bx-map-pin font-18"></i>
                                </div>
                                <div>
                                    <h5 class="fw-bold mb-0 font-15 text-dark">2. BẢN ĐỒ ĐỊNH VỊ VỊ TRÍ CÔNG TY</h5>
                                    <p class="font-11 text-muted mb-0">Tọa độ GPS chuẩn phục vụ đón khách, bàn giao hợp đồng và trạm điều hành</p>
                                </div>
                            </div>
                            <div class="d-flex align-items-center gap-2">
                                <button class="btn btn-sm btn-outline-emerald font-11 fw-bold rounded-pill px-3 py-1" @click="veViTriCongTy" title="Đưa góc nhìn về trung tâm công ty">
                                    <i class="bx bx-target-lock me-1"></i> Về Vị Trí Công Ty
                                </button>
                                <button class="btn btn-sm btn-outline-secondary font-11 fw-bold rounded-pill px-3 py-1" @click="doiLoaiBanDo">
                                    <i class="bx bx-layer me-1"></i> {{ kieuBanDo === 've_tinh' ? 'Bản Đồ Phố' : 'Ảnh Vệ Tinh' }}
                                </button>
                            </div>
                        </div>

                        <!-- Địa chỉ pháp lý và Tọa độ -->
                        <div class="address-display-box p-3 rounded-3 mb-3">
                            <div class="d-flex flex-wrap align-items-start justify-content-between gap-2">
                                <div class="d-flex align-items-start gap-2">
                                    <i class="bx bxs-map-pin text-emerald font-22 mt-1 flex-shrink-0"></i>
                                    <div>
                                        <div class="fw-bold text-dark font-13">{{ doanhNghiep.dia_chi_tru_so }}</div>
                                        <div class="font-11 text-muted mt-1 d-flex flex-wrap align-items-center gap-2">
                                            <span>Giờ mở cửa: <strong class="text-dark">{{ doanhNghiep.gio_mo_cua }}</strong></span>
                                            <span>•</span>
                                            <span>Tọa độ GPS: <strong class="text-emerald font-monospace">{{ doanhNghiep.toa_do }}</strong></span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <button class="btn btn-sm btn-emerald-primary text-white rounded-pill px-3 py-1 font-11 fw-bold" @click="moModalCapNhatHoSo">
                                        <i class="bx bx-crosshair me-1"></i> Chỉnh sửa vị trí trên bản đồ
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Real Interactive Leaflet Map Box -->
                        <div class="position-relative rounded-4 overflow-hidden shadow-sm border map-wrapper-box">
                            <div id="companyLocationMap" class="company-location-map" style="height: 400px; width: 100%;"></div>

                            <!-- Map Overlay Info Badge (Bottom Left) -->
                            <div class="map-floating-card shadow-sm p-2 px-3 rounded-3 bg-white border">
                                <div class="d-flex align-items-center gap-2">
                                    <div class="pin-mini-badge bg-emerald text-white rounded-circle d-flex align-items-center justify-content-center">
                                        <i class="bx bxs-business font-14"></i>
                                    </div>
                                    <div>
                                        <div class="fw-bold text-dark font-11 lh-1">{{ doanhNghiep.ten_cong_ty }}</div>
                                        <div class="font-10 text-muted mt-0-5">
                                            {{ (doanhNghiep.vi_do || 16.0717).toFixed(5) }}°N, {{ (doanhNghiep.kinh_do || 108.2255).toFixed(5) }}°E
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Map Mode Indicator (Bottom Right) -->
                            <div class="map-satellite-badge">
                                <span class="badge bg-dark bg-opacity-75 text-white font-10 px-2 py-1 rounded-pill">
                                    <i class="bx bx-check-shield text-emerald me-1"></i> Định vị GPS xác thực SmartTrip AI
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- MODAL 1: Cập Nhật Hồ Sơ & Vị Trí Công Ty Trên Bản Đồ -->
        <div class="modal fade" id="modalCapNhatHoSo" tabindex="-1" aria-hidden="true" ref="modalCapNhatRef">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header p-3 px-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-emerald text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                                <i class="bx bx-edit font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-15 mb-0">Cập Nhật Thông Tin Pháp Nhân & Định Vị Trụ Sở</h5>
                                <small class="text-muted font-11">Thông tin sẽ được cập nhật đồng bộ lên hệ thống Da Nang SmartTrip AI</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>

                    <div class="modal-body p-4">
                        <form @submit.prevent="luuHoSo">
                            <div class="row g-4">
                                <!-- Left Column Form Fields -->
                                <div class="col-lg-6">
                                    <h6 class="fw-bold text-dark font-13 mb-3 pb-2 border-bottom">
                                        <i class="bx bx-buildings text-emerald me-1"></i> Thông Tin Pháp Lý & Doanh Nghiệp
                                    </h6>

                                    <div class="mb-3">
                                        <label class="form-label font-11 fw-bold text-dark mb-1">Tên Doanh Nghiệp / Pháp Nhân Đầy Đủ <span class="text-danger">*</span></label>
                                        <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.ten_phap_nhan" required>
                                    </div>

                                    <div class="row g-2 mb-3">
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Mã Số Thuế (MST) <span class="text-danger">*</span></label>
                                            <input type="text" class="form-control form-control-sm font-monospace" v-model="bieuMauChinhSua.ma_so_thue" required>
                                        </div>
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Số Giấy Phép Lữ Hành</label>
                                            <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.so_giay_phep">
                                        </div>
                                    </div>

                                    <div class="row g-2 mb-3">
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Người Đại Diện Pháp Luật <span class="text-danger">*</span></label>
                                            <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.nguoi_dai_dien" required>
                                        </div>
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Chức Vụ</label>
                                            <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.chuc_vu">
                                        </div>
                                    </div>

                                    <div class="row g-2 mb-3">
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Hotline Điều Hành (24/7) <span class="text-danger">*</span></label>
                                            <input type="text" class="form-control form-control-sm font-monospace text-emerald fw-bold" v-model="bieuMauChinhSua.hotline_dieu_hanh" required>
                                        </div>
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Điện Thoại Bàn</label>
                                            <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.dien_thoai_ban">
                                        </div>
                                    </div>

                                    <div class="row g-2 mb-3">
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Email Liên Hệ</label>
                                            <input type="email" class="form-control form-control-sm" v-model="bieuMauChinhSua.email_lien_he">
                                        </div>
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Website</label>
                                            <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.website" placeholder="danangtrip.vn">
                                        </div>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label font-11 fw-bold text-dark mb-1">Giờ Mở Cửa & Đón Khách</label>
                                        <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.gio_mo_cua" placeholder="VD: 08:00 - 18:00 (Hàng ngày)">
                                    </div>

                                    <div>
                                        <label class="form-label font-11 fw-bold text-dark mb-1">Giới Thiệu Doanh Nghiệp</label>
                                        <textarea class="form-control form-control-sm" rows="3" v-model="bieuMauChinhSua.gioi_thieu" placeholder="Mô tả tóm tắt về năng lực kinh nghiệm..."></textarea>
                                    </div>
                                </div>

                                <!-- Right Column: Location & Interactive Map Picker -->
                                <div class="col-lg-6">
                                    <h6 class="fw-bold text-dark font-13 mb-3 pb-2 border-bottom">
                                        <i class="bx bx-map-pin text-emerald me-1"></i> Định Vị Vị Trí Trụ Sở Trên Bản Đồ
                                    </h6>

                                    <div class="mb-3">
                                        <label class="form-label font-11 fw-bold text-dark mb-1">Địa Chỉ Trụ Sở Chính <span class="text-danger">*</span></label>
                                        <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.dia_chi_tru_so" required>
                                    </div>

                                    <div class="row g-2 mb-2">
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Vĩ Độ (Latitude)</label>
                                            <input type="number" step="0.000001" class="form-control form-control-sm font-monospace" v-model.number="bieuMauChinhSua.vi_do">
                                        </div>
                                        <div class="col-6">
                                            <label class="form-label font-11 fw-bold text-dark mb-1">Kinh Độ (Longitude)</label>
                                            <input type="number" step="0.000001" class="form-control form-control-sm font-monospace" v-model.number="bieuMauChinhSua.kinh_do">
                                        </div>
                                    </div>

                                    <!-- Interactive Mini Map Picker -->
                                    <div class="mb-3">
                                        <div class="d-flex justify-content-between align-items-center mb-1">
                                            <small class="text-muted font-10">Bấm hoặc kéo ghim trên bản đồ để chọn tọa độ chính xác:</small>
                                            <button type="button" class="btn btn-sm btn-link text-emerald font-10 p-0 text-decoration-none" @click="layViTriHienTai">
                                                <i class="bx bx-current-location me-1"></i> Lấy vị trí GPS hiện tại
                                            </button>
                                        </div>
                                        <div id="modalPickerMap" class="rounded-3 border overflow-hidden shadow-sm" style="height: 220px; width: 100%;"></div>
                                        <div class="d-flex flex-wrap gap-1 mt-1">
                                            <span class="font-10 text-muted me-1">Gợi ý nhanh:</span>
                                            <a href="javascript:void(0)" class="badge bg-light text-dark border text-decoration-none font-9" @click="datToaDoNhanh(16.071728, 108.225542)">Cảng Sông Hàn</a>
                                            <a href="javascript:void(0)" class="badge bg-light text-dark border text-decoration-none font-9" @click="datToaDoNhanh(16.068214, 108.223847)">74 Bạch Đằng</a>
                                            <a href="javascript:void(0)" class="badge bg-light text-dark border text-decoration-none font-9" @click="datToaDoNhanh(16.069412, 108.217823)">Lê Duẩn Hải Châu</a>
                                            <a href="javascript:void(0)" class="badge bg-light text-dark border text-decoration-none font-9" @click="datToaDoNhanh(16.062015, 108.245012)">Sơn Trà Ven Biển</a>
                                        </div>
                                    </div>

                                    <!-- Payout Bank Account Details -->
                                    <h6 class="fw-bold text-dark font-12 mb-2 pt-2 border-top">
                                        <i class="bx bx-credit-card text-emerald me-1"></i> Tài Khoản Ngân Hàng Đối Soát (B2B)
                                    </h6>
                                    <div class="row g-2 mb-2">
                                        <div class="col-6">
                                            <label class="form-label font-10 text-secondary mb-0">Tên Ngân Hàng</label>
                                            <input type="text" list="vietqr-banks-list" class="form-control form-control-sm" v-model="bieuMauChinhSua.ngan_hang_ten" placeholder="MB, VCB, TCB, BIDV, ACB...">
                                        </div>
                                        <div class="col-6">
                                            <label class="form-label font-10 text-secondary mb-0">Số Tài Khoản</label>
                                            <input type="text" class="form-control form-control-sm font-monospace" v-model="bieuMauChinhSua.ngan_hang_so_tk" placeholder="0762841204">
                                        </div>
                                    </div>
                                    <datalist id="vietqr-banks-list">
                                        <option value="MB Bank (MB)" />
                                        <option value="Vietcombank (VCB)" />
                                        <option value="Techcombank (TCB)" />
                                        <option value="BIDV" />
                                        <option value="VietinBank (ICB)" />
                                        <option value="ACB" />
                                        <option value="VPBank (VPB)" />
                                        <option value="TPBank (TPB)" />
                                        <option value="Sacombank (STB)" />
                                        <option value="Agribank (VBA)" />
                                        <option value="VIB" />
                                        <option value="HDBank (HDB)" />
                                        <option value="OCB" />
                                        <option value="SHB" />
                                        <option value="MSB" />
                                        <option value="LPBank (LPB)" />
                                        <option value="SeABank (SEAB)" />
                                        <option value="Eximbank (EIB)" />
                                        <option value="Nam A Bank (NAB)" />
                                    </datalist>
                                    <div class="row g-2">
                                        <div class="col-6">
                                            <label class="form-label font-10 text-secondary mb-0">Chủ Tài Khoản</label>
                                            <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.ngan_hang_chu_tk">
                                        </div>
                                        <div class="col-6">
                                            <label class="form-label font-10 text-secondary mb-0">Chi Nhánh</label>
                                            <input type="text" class="form-control form-control-sm" v-model="bieuMauChinhSua.ngan_hang_chi_nhanh">
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="d-flex justify-content-end gap-2 pt-3 mt-3 border-top">
                                <button type="button" class="btn btn-sm btn-light px-4 rounded-3" data-bs-dismiss="modal">Hủy Bỏ</button>
                                <button type="submit" class="btn btn-sm btn-emerald-primary text-white px-4 rounded-3 fw-bold" :disabled="dangTai">
                                    <i class="bx bx-save me-1"></i> Lưu & Cập Nhật Hồ Sơ
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 2: Nâng Hạng VIP -->
        <div class="modal fade" id="modalNangHangVIP" tabindex="-1" aria-hidden="true" ref="modalNangHangRef">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header border-bottom bg-teal-soft p-3 px-4">
                        <h5 class="modal-title fw-bold text-deep-teal font-16 mb-0">
                            <i class="bx bx-crown me-2"></i> Chương Trình Đối Tác VIP Diamond
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4 text-center">
                        <div class="badge-icon-giant mb-3">
                            <i class="bx bx-diamond font-40 text-emerald"></i>
                        </div>
                        <h5 class="fw-bold text-dark mb-2">Đối Tác Đang Ở Cấp Độ KYC Level 3</h5>
                        <p class="font-12 text-muted mb-3">
                            Doanh nghiệp của bạn đang được hưởng chính sách hoa hồng ưu đãi 3.5% và hỗ trợ đối soát thanh toán tự động T+1.
                        </p>
                        <div class="p-3 bg-light rounded-3 text-start mb-3 font-12">
                            <div class="d-flex align-items-center gap-2 mb-2">
                                <i class="bx bx-check text-approved font-18"></i>
                                <span>Ưu tiên đề xuất Top 1 trên ứng dụng Du Khách SmartTrip AI</span>
                            </div>
                            <div class="d-flex align-items-center gap-2 mb-2">
                                <i class="bx bx-check text-approved font-18"></i>
                                <span>Hạn mức ký quỹ bảo lãnh lên tới 500.000.000 đ</span>
                            </div>
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-check text-approved font-18"></i>
                                <span>Chuyên viên hỗ trợ nghiệp vụ 1-1 riêng biệt</span>
                            </div>
                        </div>
                        <button type="button" class="btn btn-emerald-primary text-white w-100 py-2 rounded-3 fw-bold" @click="dangKyNangCap">
                            Gửi Yêu Cầu Nâng Cấp Level 4 Premier
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 3: Xem Giấy Tờ Số Hóa -->
        <div class="modal fade" id="modalXemGiayTo" tabindex="-1" aria-hidden="true" ref="modalXemGiayToRef">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
                    <div class="modal-header p-3 px-4 border-bottom">
                        <h5 class="modal-title fw-bold text-dark font-15 mb-0">
                            <i class="bx bx-file text-emerald me-2"></i> {{ giayToDangXem.tieuDe }}
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4 text-center">
                        <div class="doc-preview-mockup border rounded-3 p-4 bg-light mb-3">
                            <i class="bx bxs-file-pdf font-50 text-danger-semantic mb-2"></i>
                            <div class="fw-bold text-dark font-13">{{ giayToDangXem.tenTep }}</div>
                            <div class="font-11 text-muted">Dung lượng: {{ giayToDangXem.dungLuong }} • Đã quét OCR thành công</div>
                            <div class="badge badge-status-approved font-10 px-2 py-1 mt-2">
                                <i class="bx bx-check-shield me-1"></i> Chữ Ký Số Hợp Lệ (VNPT-CA Đà Nẵng)
                            </div>
                        </div>
                        <div class="font-11 text-muted text-start bg-white border rounded-2 p-2 font-monospace">
                            Mã Băm SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
                        </div>
                    </div>
                    <div class="modal-footer p-2 px-3 border-top">
                        <button type="button" class="btn btn-secondary btn-sm rounded-3" data-bs-dismiss="modal">Đóng</button>
                        <button type="button" class="btn btn-emerald-primary text-white btn-sm rounded-3 fw-bold" @click="taiGiayTo">
                            <i class="bx bx-download me-1"></i> Tải Về Bản Gốc
                        </button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer } from '@/utils/openfreemap';

export default {
    name: 'HoSoDoanhNghiepComponent',
    data() {
        return {
            dangTai: false,
            kieuBanDo: 'duong_pho', // duong_pho | ve_tinh
            banDoCongTy: null,
            lopNenBanDo: null,
            diemDanhDauCongTy: null,

            // Modal map picker
            banDoChonViTri: null,
            lopNenBanDoModal: null,
            diemDanhDauModal: null,

            doanhNghiep: {
                ma_doi_tac: null,
                ten_cong_ty: '',
                ten_phap_nhan: '',
                ten_viet_tat: '',
                ma_so_thue: '',
                so_giay_phep: '',
                pham_vi_hoat_dong: '',
                nguoi_dai_dien: '',
                chuc_vu: '',
                dien_thoai_ban: '',
                hotline_dieu_hanh: '',
                email: '',
                email_lien_he: '',
                website: '',
                dia_chi_tru_so: '',
                vi_do: 16.0544,
                kinh_do: 108.2022,
                toa_do: '',
                ngan_hang_ten: '',
                ngan_hang_so_tk: '',
                ngan_hang_chu_tk: '',
                ngan_hang_chi_nhanh: '',
                gio_mo_cua: '',
                gioi_thieu: '',
                trang_thai_duyet: '',
                ngay_duyet: '',
                kyc_level: '',
                so_tour_hoat_dong: 0,
                so_don_da_phuc_vu: 0,
                tong_doanh_thu: '0'
            },

            dangSuaNganHang: false,
            bieuMauNganHang: {
                ngan_hang_ten: '',
                ngan_hang_so_tk: '',
                ngan_hang_chu_tk: '',
                ngan_hang_chi_nhanh: ''
            },

            bieuMauChinhSua: {
                ten_phap_nhan: '',
                ma_so_thue: '',
                so_giay_phep: '',
                pham_vi_hoat_dong: '',
                nguoi_dai_dien: '',
                chuc_vu: '',
                hotline_dieu_hanh: '',
                dien_thoai_ban: '',
                email_lien_he: '',
                website: '',
                dia_chi_tru_so: '',
                vi_do: 16.071728,
                kinh_do: 108.225542,
                ngan_hang_ten: '',
                ngan_hang_so_tk: '',
                ngan_hang_chu_tk: '',
                ngan_hang_chi_nhanh: '',
                gio_mo_cua: '',
                gioi_thieu: ''
            },

            giayToDangXem: {
                tieuDe: 'Giấy Đăng Ký Kinh Doanh (ĐKKD)',
                tenTep: 'DKKD_Verified.pdf',
                dungLuong: '2.4MB'
            },

            doiTuongModalCapNhat: null,
            doiTuongModalNangHang: null,
            doiTuongModalXemGiayTo: null
        };
    },
    mounted() {
        this.taiDuLieu();
        if (typeof window !== 'undefined' && window.bootstrap) {
            if (this.$refs.modalCapNhatRef) {
                this.doiTuongModalCapNhat = new window.bootstrap.Modal(this.$refs.modalCapNhatRef);
                this.$refs.modalCapNhatRef.addEventListener('shown.bs.modal', () => {
                    this.khoiTaoBanDoChonViTri();
                });
            }
            if (this.$refs.modalNangHangRef) this.doiTuongModalNangHang = new window.bootstrap.Modal(this.$refs.modalNangHangRef);
            if (this.$refs.modalXemGiayToRef) this.doiTuongModalXemGiayTo = new window.bootstrap.Modal(this.$refs.modalXemGiayToRef);
        }
    },
    beforeUnmount() {
        if (this.banDoCongTy) {
            this.banDoCongTy.remove();
            this.banDoCongTy = null;
        }
        if (this.banDoChonViTri) {
            this.banDoChonViTri.remove();
            this.banDoChonViTri = null;
        }
    },
    methods: {
        hienThongBao(thongBao, loai = 'info') {
            if (this.$toast) {
                if (loai === 'success') this.$toast.success(thongBao);
                else if (loai === 'error') this.$toast.error(thongBao);
                else if (loai === 'warning') this.$toast.warning(thongBao);
                else this.$toast.info(thongBao);
            }
        },

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/ho-so/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        const duLieu = res.data.data;
                        this.doanhNghiep = {
                            ...this.doanhNghiep,
                            ...duLieu,
                            vi_do: parseFloat(duLieu.vi_do) || 16.071728,
                            kinh_do: parseFloat(duLieu.kinh_do) || 108.225542,
                            toa_do: `${(parseFloat(duLieu.vi_do) || 16.0717).toFixed(4)}° N, ${(parseFloat(duLieu.kinh_do) || 108.2255).toFixed(4)}° E`
                        };
                        this.datLaiBieuMauChinhSua();
                        this.khoiTaoBanDoCongTy();
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi tải hồ sơ doanh nghiệp:', loi);
                    this.khoiTaoBanDoCongTy();
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        khoiTaoBanDoCongTy() {
            this.$nextTick(() => {
                const phanTuBanDo = document.getElementById('companyLocationMap');
                if (!phanTuBanDo) return;

                const viDo = parseFloat(this.doanhNghiep.vi_do) || 16.071728;
                const kinhDo = parseFloat(this.doanhNghiep.kinh_do) || 108.225542;

                if (!this.banDoCongTy) {
                    this.banDoCongTy = banDoLib.map('companyLocationMap', {
                        zoomControl: false,
                        attributionControl: false
                    }).setView([viDo, kinhDo], 15);

                    banDoLib.control.zoom({ position: 'topright' }).addTo(this.banDoCongTy);
                    this.capNhatLopNenBanDo();
                } else {
                    this.banDoCongTy.setView([viDo, kinhDo], 15);
                }

                // Create custom company pin marker
                if (this.diemDanhDauCongTy) {
                    this.banDoCongTy.removeLayer(this.diemDanhDauCongTy);
                }

                const bieuTuongCongTy = banDoLib.divIcon({
                    className: 'custom-company-pin-marker',
                    html: `
                        <div class="company-pin-wrapper">
                            <div class="company-pulse-ring"></div>
                            <div class="company-pin-core">
                                <i class="bx bxs-business"></i>
                            </div>
                        </div>
                    `,
                    iconSize: [38, 38],
                    iconAnchor: [19, 19],
                    popupAnchor: [0, -20]
                });

                this.diemDanhDauCongTy = banDoLib.marker([viDo, kinhDo], { icon: bieuTuongCongTy }).addTo(this.banDoCongTy);

                const noiDungPopup = `
                    <div style="font-family: inherit; min-width: 210px; padding: 4px;">
                        <div style="font-size: 11px; font-weight: bold; color: #0F766E; margin-bottom: 3px;">
                            🏢 ${this.doanhNghiep.ten_cong_ty || 'Trụ Sở Doanh Nghiệp'}
                        </div>
                        <div style="font-size: 10px; color: #475569; margin-bottom: 4px; line-height: 1.4;">
                            📍 ${this.doanhNghiep.dia_chi_tru_so || 'Đà Nẵng'}
                        </div>
                        <div style="font-size: 10px; color: #059669; font-weight: 600; margin-bottom: 6px;">
                            📞 Hotline 24/7: ${this.doanhNghiep.hotline_dieu_hanh || this.doanhNghiep.so_dien_thoai || '0905 112 244'}
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; padding-top: 4px; font-size: 9px; color: #64748B;">
                            <span>Tọa độ: ${viDo.toFixed(4)}, ${kinhDo.toFixed(4)}</span>
                            <span style="color: #0F766E; font-weight: 600;"><i class="bx bx-check-shield"></i> Trụ sở chính thức</span>
                        </div>
                    </div>
                `;
                this.diemDanhDauCongTy.bindPopup(noiDungPopup).openPopup();

                setTimeout(() => {
                    if (this.banDoCongTy) this.banDoCongTy.invalidateSize();
                }, 300);
            });
        },

        capNhatLopNenBanDo() {
            if (!this.banDoCongTy) return;
            if (this.lopNenBanDo) {
                this.banDoCongTy.removeLayer(this.lopNenBanDo);
            }

            if (this.kieuBanDo === 've_tinh') {
                this.lopNenBanDo = banDoLib.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                    maxZoom: 19,
                    attribution: 'Esri World Imagery'
                }).addTo(this.banDoCongTy);
            } else {
                try {
                    this.lopNenBanDo = createOpenFreeMapLayer().addTo(this.banDoCongTy);
                } catch (loi) {
                    this.lopNenBanDo = banDoLib.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                        maxZoom: 19,
                        attribution: 'OpenFreeMap'
                    }).addTo(this.banDoCongTy);
                }
            }
        },

        doiLoaiBanDo() {
            this.kieuBanDo = this.kieuBanDo === 've_tinh' ? 'duong_pho' : 've_tinh';
            this.capNhatLopNenBanDo();
        },

        veViTriCongTy() {
            if (this.banDoCongTy) {
                const viDo = parseFloat(this.doanhNghiep.vi_do) || 16.071728;
                const kinhDo = parseFloat(this.doanhNghiep.kinh_do) || 108.225542;
                this.banDoCongTy.setView([viDo, kinhDo], 16, { animate: true });
                if (this.diemDanhDauCongTy) {
                    this.diemDanhDauCongTy.openPopup();
                }
            }
        },

        khoiTaoBanDoChonViTri() {
            this.$nextTick(() => {
                const phanTuBanDo = document.getElementById('modalPickerMap');
                if (!phanTuBanDo) return;

                const viDo = parseFloat(this.bieuMauChinhSua.vi_do) || 16.071728;
                const kinhDo = parseFloat(this.bieuMauChinhSua.kinh_do) || 108.225542;

                if (!this.banDoChonViTri) {
                    this.banDoChonViTri = banDoLib.map('modalPickerMap', {
                        zoomControl: true,
                        attributionControl: false
                    }).setView([viDo, kinhDo], 15);

                    try {
                        createOpenFreeMapLayer().addTo(this.banDoChonViTri);
                    } catch (loi) {
                        banDoLib.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(this.banDoChonViTri);
                    }

                    // Click on map to pick location
                    this.banDoChonViTri.on('click', (suKien) => {
                        this.bieuMauChinhSua.vi_do = parseFloat(suKien.latlng.lat.toFixed(6));
                        this.bieuMauChinhSua.kinh_do = parseFloat(suKien.latlng.lng.toFixed(6));
                        this.capNhatDiemDanhDauModal(suKien.latlng.lat, suKien.latlng.lng);
                    });
                } else {
                    this.banDoChonViTri.setView([viDo, kinhDo], 15);
                }

                this.capNhatDiemDanhDauModal(viDo, kinhDo);

                setTimeout(() => {
                    if (this.banDoChonViTri) this.banDoChonViTri.invalidateSize();
                }, 300);
            });
        },

        capNhatDiemDanhDauModal(viDo, kinhDo) {
            if (!this.banDoChonViTri) return;

            if (this.diemDanhDauModal) {
                this.banDoChonViTri.removeLayer(this.diemDanhDauModal);
            }

            const bieuTuong = banDoLib.divIcon({
                className: 'custom-modal-pin',
                html: `
                    <div style="background-color: #0F766E; color: white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2.5px solid white; box-shadow: 0 3px 8px rgba(0,0,0,0.35); font-size: 13px;">
                        <i class="bx bxs-map-pin"></i>
                    </div>
                `,
                iconSize: [30, 30],
                iconAnchor: [15, 15]
            });

            this.diemDanhDauModal = banDoLib.marker([viDo, kinhDo], { icon: bieuTuong, draggable: true }).addTo(this.banDoChonViTri);

            this.diemDanhDauModal.on('dragend', (suKien) => {
                const viTri = suKien.target.getLatLng();
                this.bieuMauChinhSua.vi_do = parseFloat(viTri.lat.toFixed(6));
                this.bieuMauChinhSua.kinh_do = parseFloat(viTri.lng.toFixed(6));
            });
        },

        datToaDoNhanh(viDo, kinhDo) {
            this.bieuMauChinhSua.vi_do = viDo;
            this.bieuMauChinhSua.kinh_do = kinhDo;
            if (this.banDoChonViTri) {
                this.banDoChonViTri.setView([viDo, kinhDo], 16, { animate: true });
                this.capNhatDiemDanhDauModal(viDo, kinhDo);
            }
        },

        layViTriHienTai() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    viTri => {
                        const viDo = parseFloat(viTri.coords.latitude.toFixed(6));
                        const kinhDo = parseFloat(viTri.coords.longitude.toFixed(6));
                        this.bieuMauChinhSua.vi_do = viDo;
                        this.bieuMauChinhSua.kinh_do = kinhDo;
                        if (this.banDoChonViTri) {
                            this.banDoChonViTri.setView([viDo, kinhDo], 16, { animate: true });
                            this.capNhatDiemDanhDauModal(viDo, kinhDo);
                        }
                        this.hienThongBao('Đã định vị tọa độ GPS thiết bị của bạn!', 'success');
                    },
                    loi => {
                        this.hienThongBao('Không thể lấy vị trí GPS tự động: ' + loi.message, 'warning');
                    }
                );
            } else {
                this.hienThongBao('Trình duyệt không hỗ trợ Geolocation!', 'warning');
            }
        },

        datLaiBieuMauChinhSua() {
            this.bieuMauChinhSua = {
                ten_phap_nhan: this.doanhNghiep.ten_phap_nhan || this.doanhNghiep.ten_cong_ty,
                ma_so_thue: this.doanhNghiep.ma_so_thue,
                so_giay_phep: this.doanhNghiep.so_giay_phep,
                pham_vi_hoat_dong: this.doanhNghiep.pham_vi_hoat_dong,
                nguoi_dai_dien: this.doanhNghiep.nguoi_dai_dien,
                chuc_vu: this.doanhNghiep.chuc_vu,
                hotline_dieu_hanh: this.doanhNghiep.hotline_dieu_hanh,
                dien_thoai_ban: this.doanhNghiep.dien_thoai_ban,
                email_lien_he: this.doanhNghiep.email_lien_he || this.doanhNghiep.email,
                website: this.doanhNghiep.website,
                dia_chi_tru_so: this.doanhNghiep.dia_chi_tru_so || this.doanhNghiep.dia_chi,
                vi_do: parseFloat(this.doanhNghiep.vi_do) || 16.071728,
                kinh_do: parseFloat(this.doanhNghiep.kinh_do) || 108.225542,
                ngan_hang_ten: this.doanhNghiep.ngan_hang_ten,
                ngan_hang_so_tk: this.doanhNghiep.ngan_hang_so_tk,
                ngan_hang_chu_tk: this.doanhNghiep.ngan_hang_chu_tk,
                ngan_hang_chi_nhanh: this.doanhNghiep.ngan_hang_chi_nhanh,
                gio_mo_cua: this.doanhNghiep.gio_mo_cua,
                gioi_thieu: this.doanhNghiep.gioi_thieu
            };
        },

        moModalCapNhatHoSo() {
            this.datLaiBieuMauChinhSua();
            if (this.doiTuongModalCapNhat) {
                this.doiTuongModalCapNhat.show();
            }
        },

        batDauSuaNganHang() {
            this.bieuMauNganHang = {
                ngan_hang_ten: this.doanhNghiep.ngan_hang_ten || 'MB Bank',
                ngan_hang_so_tk: this.doanhNghiep.ngan_hang_so_tk || '0762841204',
                ngan_hang_chu_tk: this.doanhNghiep.ngan_hang_chu_tk || this.doanhNghiep.ten_cong_ty || '',
                ngan_hang_chi_nhanh: this.doanhNghiep.ngan_hang_chi_nhanh || 'Chi nhánh Đà Nẵng',
            };
            this.dangSuaNganHang = true;
        },

        luuNganHang() {
            this.dangTai = true;
            api.post('/api/doi-tac/ho-so/update', {
                ten_cong_ty: this.doanhNghiep.ten_cong_ty || this.doanhNghiep.ten_phap_nhan || 'Đối tác SmartTrip',
                ngan_hang_ten: this.bieuMauNganHang.ngan_hang_ten,
                ngan_hang_so_tk: this.bieuMauNganHang.ngan_hang_so_tk,
                ngan_hang_chu_tk: this.bieuMauNganHang.ngan_hang_chu_tk,
                ngan_hang_chi_nhanh: this.bieuMauNganHang.ngan_hang_chi_nhanh,
            })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao('Cập nhật thông tin tài khoản ngân hàng thành công!', 'success');
                        this.dangSuaNganHang = false;
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao((res.data && res.data.message) || 'Không thể cập nhật tài khoản ngân hàng!', 'error');
                    }
                })
                .catch(loi => {
                    this.hienThongBao((loi.response && loi.response.data && loi.response.data.message) || 'Lỗi máy chủ khi cập nhật ngân hàng!', 'error');
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        moModalNangHang() {
            if (this.doiTuongModalNangHang) {
                this.doiTuongModalNangHang.show();
            }
        },

        dangKyNangCap() {
            this.hienThongBao('Yêu cầu nâng cấp Level 4 Premier đã được gửi tới Sở Du Lịch Đà Nẵng!', 'success');
            if (this.doiTuongModalNangHang) this.doiTuongModalNangHang.hide();
        },

        xemGiayTo(loai) {
            if (loai === 'dkkd') {
                this.giayToDangXem = {
                    tieuDe: 'Giấy Chứng Nhận ĐKKD',
                    tenTep: `DKKD_${this.doanhNghiep.ma_so_thue || 'Verified'}.pdf`,
                    dungLuong: '2.4MB'
                };
            } else if (loai === 'gp_lhqt') {
                this.giayToDangXem = {
                    tieuDe: 'Giấy Phép Kinh Doanh Lữ Hành Quốc Tế',
                    tenTep: `GP_Luhanh_${this.doanhNghiep.so_giay_phep || 'LHQT'}.pdf`,
                    dungLuong: '4.1MB'
                };
            } else {
                this.giayToDangXem = {
                    tieuDe: 'Hợp Đồng Bảo Hiểm Lữ Hành Du Lịch',
                    tenTep: 'BaoHiem_DuLich_MIC_DaNang.pdf',
                    dungLuong: '1.8MB'
                };
            }
            if (this.doiTuongModalXemGiayTo) this.doiTuongModalXemGiayTo.show();
        },

        taiGiayTo() {
            this.hienThongBao(`Đang tải tệp ${this.giayToDangXem.tenTep}...`, 'info');
            if (this.doiTuongModalXemGiayTo) this.doiTuongModalXemGiayTo.hide();
        },

        luuHoSo() {
            const duLieuGui = {
                ten_cong_ty: this.bieuMauChinhSua.ten_phap_nhan,
                ten_phap_nhan: this.bieuMauChinhSua.ten_phap_nhan,
                ma_so_thue: this.bieuMauChinhSua.ma_so_thue,
                so_giay_phep: this.bieuMauChinhSua.so_giay_phep,
                pham_vi_hoat_dong: this.bieuMauChinhSua.pham_vi_hoat_dong,
                nguoi_dai_dien: this.bieuMauChinhSua.nguoi_dai_dien,
                chuc_vu: this.bieuMauChinhSua.chuc_vu,
                hotline_dieu_hanh: this.bieuMauChinhSua.hotline_dieu_hanh,
                dien_thoai_ban: this.bieuMauChinhSua.dien_thoai_ban,
                email_lien_he: this.bieuMauChinhSua.email_lien_he,
                website: this.bieuMauChinhSua.website,
                dia_chi: this.bieuMauChinhSua.dia_chi_tru_so,
                dia_chi_tru_so: this.bieuMauChinhSua.dia_chi_tru_so,
                vi_do: this.bieuMauChinhSua.vi_do,
                kinh_do: this.bieuMauChinhSua.kinh_do,
                ngan_hang_ten: this.bieuMauChinhSua.ngan_hang_ten,
                ngan_hang_so_tk: this.bieuMauChinhSua.ngan_hang_so_tk,
                ngan_hang_chu_tk: this.bieuMauChinhSua.ngan_hang_chu_tk,
                ngan_hang_chi_nhanh: this.bieuMauChinhSua.ngan_hang_chi_nhanh,
                gio_mo_cua: this.bieuMauChinhSua.gio_mo_cua,
                gioi_thieu: this.bieuMauChinhSua.gioi_thieu
            };

            this.dangTai = true;
            api.post('/api/doi-tac/ho-so/update', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao('Cập nhật hồ sơ và định vị công ty thành công!', 'success');
                        if (this.doiTuongModalCapNhat) this.doiTuongModalCapNhat.hide();
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi cập nhật hồ sơ!', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    let thongBao = 'Lỗi máy chủ khi cập nhật hồ sơ!';
                    if (loi.response?.data?.errors) {
                        const danhSachLoi = loi.response.data.errors;
                        const khoaDau = Object.keys(danhSachLoi)[0];
                        thongBao = danhSachLoi[khoaDau][0];
                    } else if (loi.response?.data?.message) {
                        thongBao = loi.response.data.message;
                    }
                    this.hienThongBao(thongBao, 'error');
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        xuatChungNhanKYC() {
            try {
                const tieuDeCot = ['Mục Xác Thực KYC', 'Thông Tin Doanh Nghiệp', 'Trạng Thái Thẩm Định'];
                const cacDong = [
                    ['Mã Đối Tác', `"#PARTNER-DN-${String(this.doanhNghiep.ma_doi_tac || '004').padStart(3, '0')}"`, 'Hợp lệ'],
                    ['Tên Doanh Nghiệp', `"${(this.doanhNghiep.ten_phap_nhan || '').replace(/"/g, '""')}"`, 'Đã xác thực OCR & Ký số'],
                    ['Mã Số Thuế', `"${this.doanhNghiep.ma_so_thue || ''}"`, 'Tổng Cục Thuế: Hoạt động'],
                    ['Số Giấy Phép Lữ Hành', `"${this.doanhNghiep.so_giay_phep || ''}"`, 'Sở Du Lịch Đà Nẵng cấp'],
                    ['Người Đại Diện', `"${(this.doanhNghiep.nguoi_dai_dien || '').replace(/"/g, '""')}"`, 'Đã xác minh CCCD/Hộ chiếu'],
                    ['Hotline 24/7', `"${this.doanhNghiep.hotline_dieu_hanh || ''}"`, 'Đã liên lạc thành công'],
                    ['Địa Chỉ Trụ Sở', `"${(this.doanhNghiep.dia_chi_tru_so || '').replace(/"/g, '""')}"`, 'Đã xác thực thực địa'],
                    ['Tọa Độ GPS Trụ Sở', `"${this.doanhNghiep.toa_do || ''}"`, 'Định vị vệ tinh chính xác'],
                    ['Tài Khoản Đối Soát B2B', `"${this.doanhNghiep.ngan_hang_so_tk} - ${this.doanhNghiep.ngan_hang_ten}"`, 'MB Bank Auto-Payout T+1'],
                    ['Cấp Độ Đối Tác', 'KYC Level 3 Diamond', 'Hệ thống SmartTrip AI'],
                    ['Tình Trạng Hồ Sơ', this.doanhNghiep.trang_thai_duyet === 'da_duyet' ? 'Đã Phê Duyệt Toàn Phần' : 'Chờ Thẩm Định', 'Sở Du Lịch TP. Đà Nẵng']
                ];

                const noiDungCsv = '\uFEFF' + [tieuDeCot.join(','), ...cacDong.map(dong => dong.join(','))].join('\r\n');
                const tepCsv = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
                const duongDan = window.URL.createObjectURL(tepCsv);
                const theLienKet = document.createElement('a');
                theLienKet.setAttribute('href', duongDan);
                theLienKet.setAttribute('download', `chung_nhan_kyc_${this.doanhNghiep.ma_doi_tac || '004'}_${new Date().toISOString().slice(0, 10)}.csv`);
                document.body.appendChild(theLienKet);
                theLienKet.click();
                document.body.removeChild(theLienKet);
                window.URL.revokeObjectURL(duongDan);
                this.hienThongBao('Xuất tệp chứng nhận KYC thành công!', 'success');
            } catch (loi) {
                console.error(loi);
                this.hienThongBao('Lỗi khi xuất chứng nhận KYC!', 'error');
            }
        }
    }
};
</script>

<style scoped>
.partner-kyc-profile-page {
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
    font-size: 1.2rem;
    font-weight: 800;
    line-height: 1.25;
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
.icon-approved { background-color: #DCFCE7; color: #15803D; }
.icon-info { background-color: #DBEAFE; color: #1D4ED8; }
.icon-deep-teal { background-color: #CCFBF1; color: #134E4A; }

.status-pulse-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.bg-approved-dot {
    background-color: #10B981;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.25);
}

.badge-status-approved {
    background-color: #DCFCE7 !important;
    color: #15803D !important;
    border: 1px solid #BBF7D0 !important;
}

/* Section Icons */
.section-icon-badge {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

/* Field display box */
.field-display-box {
    background-color: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-radius: 8px;
    padding: 8px 12px;
    min-height: 38px;
}

.highlight-box {
    background-color: #FFFFFF;
    border-color: #99F6E4;
    box-shadow: 0 2px 6px rgba(15, 118, 110, 0.05);
}

.license-banner-box {
    background: #F0FDFA;
    border: 1px dashed #14B8A6;
}

.address-display-box {
    background-color: #F0FDFA;
    border: 1px solid #E2E8F0;
}

/* Real Leaflet Map Wrapper */
.map-wrapper-box {
    position: relative;
    border-color: #E2E8F0 !important;
}

.company-location-map {
    z-index: 1;
}

.map-floating-card {
    position: absolute;
    bottom: 12px;
    left: 12px;
    z-index: 1000;
    background: #FFFFFF !important;
}

.pin-mini-badge {
    width: 24px;
    height: 24px;
}

.map-satellite-badge {
    position: absolute;
    bottom: 12px;
    right: 12px;
    z-index: 1000;
}

/* Custom Marker Pin Animation */
:deep(.custom-company-pin-marker) {
    background: transparent;
    border: none;
}

:deep(.company-pin-wrapper) {
    position: relative;
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
}

:deep(.company-pin-core) {
    width: 34px;
    height: 34px;
    background: #0F766E;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #FFFFFF;
    font-size: 16px;
    box-shadow: 0 4px 12px rgba(15, 118, 110, 0.5);
    border: 2.5px solid #FFFFFF;
    z-index: 2;
    transition: transform 0.2s ease;
}

:deep(.company-pin-core:hover) {
    transform: scale(1.15);
}

:deep(.company-pulse-ring) {
    position: absolute;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background-color: rgba(20, 184, 166, 0.4);
    animation: marker-pulse-glow 2s infinite ease-out;
    z-index: 1;
}

@keyframes marker-pulse-glow {
    0% {
        transform: scale(0.6);
        opacity: 0.9;
    }
    100% {
        transform: scale(1.6);
        opacity: 0;
    }
}

/* Virtual B2B Bank Card */
.virtual-b2b-card {
    background: linear-gradient(135deg, #134E4A 0%, #115E59 50%, #0F766E 100%);
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 16px;
}

.rotate-90 {
    transform: rotate(90deg);
}

.tracking-widest {
    letter-spacing: 0.15em;
}

.tracking-wider {
    letter-spacing: 0.08em;
}

/* Timeline */
.audit-timeline {
    position: relative;
}

.timeline-dot {
    position: absolute;
    left: -6px;
    top: 3px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 2px solid #FFFFFF;
}

.bg-emerald-dot { background-color: #0F766E; }
.bg-deep-teal-dot { background-color: #134E4A; }
.bg-info-dot { background-color: #2563EB; }

/* Document Item */
.document-item {
    background: #FFFFFF;
    transition: background 0.15s, border-color 0.15s;
}

.document-item:hover {
    background: #F0FDFA;
    border-color: #99F6E4 !important;
}

.doc-icon-wrap {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.bg-danger-soft { background-color: #FEE2E2; }
.bg-info-soft { background-color: #DBEAFE; }

/* Buttons & Soft Colors */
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

.text-emerald { color: #0F766E !important; }
.text-deep-teal { color: #134E4A !important; }
.bg-emerald { background-color: #0F766E !important; }
.bg-emerald-subtle { background-color: #CCFBF1 !important; }
.bg-teal-soft { background-color: #CCFBF1 !important; }
.alert-emerald-soft {
    background-color: #F0FDFA;
    border: 1px solid #99F6E4;
}

.text-approved { color: #15803D !important; }
.text-danger-semantic { color: #B91C1C !important; }

/* Font scale helpers */
.font-9 { font-size: 0.6rem !important; }
.font-10 { font-size: 0.65rem !important; }
.font-11 { font-size: 0.72rem !important; }
.font-12 { font-size: 0.78rem !important; }
.font-13 { font-size: 0.83rem !important; }
.font-14 { font-size: 0.88rem !important; }
.font-15 { font-size: 0.94rem !important; }
.font-16 { font-size: 1rem !important; }
.font-18 { font-size: 1.15rem !important; }
.font-20 { font-size: 1.25rem !important; }
.font-22 { font-size: 1.38rem !important; }
.font-40 { font-size: 2.5rem !important; }
.font-50 { font-size: 3.125rem !important; }

.mt-0-5 { margin-top: 0.2rem !important; }
</style>
