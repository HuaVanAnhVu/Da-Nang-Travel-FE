<template>
    <div class="danh-muc-tour-page pb-5">
        <!-- 1. Top KYC Partner Verification Banner -->
        <div class="kyc-partner-banner mb-4 p-3 p-md-4 rounded-4 shadow-sm d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div class="d-flex align-items-center gap-3">
                <div class="kyc-icon-circle">
                    <i class="bx bxs-badge-check"></i>
                </div>
                <div>
                    <div class="kyc-banner-title fw-bold text-uppercase">
                        Chứng Nhận Đối Tác Số Hóa
                    </div>
                    <div class="text-secondary small mt-1">
                        100% Đơn vị lữ hành đạt chuẩn KYC Sở Du Lịch Đà Nẵng & Liên minh Lữ hành Miền Trung
                    </div>
                </div>
            </div>
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <span class="badge bg-white text-success border border-success-subtle rounded-pill px-3 py-2 d-flex align-items-center gap-2 shadow-xs">
                    <span class="pulse-indicator"></span>
                    <strong class="text-dark">{{ soLichKhoiHanh }} Lịch khởi hành mở bán</strong>
                </span>
                <button type="button" class="btn btn-kyc-policy btn-sm rounded-pill px-3 py-2 fw-semibold" @click="hienModalKyc = true">
                    <i class="bx bx-shield-quarter me-1"></i>Xem chính sách KYC
                </button>
            </div>
        </div>

        <!-- 2. Header & Stats Row -->
        <div class="row align-items-center mb-4 g-4">
            <div class="col-lg-7">
                <div class="route-tag-pill mb-2 d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill">
                    <i class="bx bx-navigation text-pink"></i>
                    <span>tour_du_lich &gt; tuyen_diem_tour &gt; KYC Verified</span>
                </div>
                <h1 class="page-title fw-bold text-dark mb-2">
                    Danh Mục Tour Du Lịch Đà Nẵng &amp; So Sánh Tuyến
                </h1>
                <p class="text-secondary mb-0 line-clamp-2" style="font-size: 0.95rem;">
                    Tìm kiếm gói tour trọn gói hoặc trong ngày từ các đơn vị lữ hành uy tín đã kiểm duyệt KYC. So sánh đa chiều lịch trình, dịch vụ đính kèm và chính sách hoàn hủy tức thì.
                </p>
            </div>
            <div class="col-lg-5">
                <div class="d-flex gap-2 gap-sm-3 justify-content-lg-end">
                    <div class="stat-box text-center p-3 rounded-4 shadow-sm bg-white flex-fill border">
                        <div class="stat-number fw-bold text-pink">{{ tatCaTour.length }}</div>
                        <div class="stat-label text-muted small fw-semibold text-uppercase">Tour Mở Bán</div>
                    </div>
                    <div class="stat-box text-center p-3 rounded-4 shadow-sm bg-white flex-fill border">
                        <div class="stat-number fw-bold text-indigo">98.6%</div>
                        <div class="stat-label text-muted small fw-semibold text-uppercase">Hài Lòng</div>
                    </div>
                    <div class="stat-box text-center p-3 rounded-4 shadow-sm bg-white flex-fill border">
                        <div class="stat-number fw-bold text-teal">0 đ</div>
                        <div class="stat-label text-muted small fw-semibold text-uppercase">Phí Đổi Trả 24H</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Advanced Search & Filter Bar -->
        <div class="filter-card card border rounded-4 shadow-sm p-4 mb-4 bg-white">
            <div class="search-input-group position-relative mb-3">
                <i class="bx bx-search search-icon position-absolute"></i>
                <input 
                    type="text" 
                    class="form-control search-input rounded-pill ps-5 pe-5 py-2" 
                    placeholder="Tìm theo tên tour, danh thắng (Cầu Rồng, Ngũ Hành Sơn, Bà Nà Hills, Cù Lao Chàm)..."
                    v-model="tuKhoaTimKiem"
                >
                <button v-if="tuKhoaTimKiem" class="btn btn-sm btn-clear position-absolute" @click="tuKhoaTimKiem = ''">
                    <i class="bx bx-x"></i>
                </button>
                <button type="button" class="btn btn-apply-filter rounded-pill px-4 fw-bold text-white position-absolute end-0 top-50 translate-middle-y me-2" @click="apDungBoLoc">
                    <i class="bx bx-filter-alt me-1"></i>Áp Dụng Lọc
                </button>
            </div>

            <!-- Filter rows: Grid 2x2 cân đối toàn chiều rộng -->
            <div class="row g-3 pt-2">
                <!-- Cột 1: Thời gian (Chọn ngày) -->
                <div class="col-lg-6">
                    <div class="filter-box-cell p-3 rounded-4 border h-100 d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <span class="filter-label text-muted small fw-semibold d-flex align-items-center">
                            <i class="bx bx-calendar me-1 text-pink"></i>Thời Gian (Ngày đi):
                        </span>
                        <div class="d-flex flex-wrap align-items-center gap-2">
                            <input
                                type="date"
                                class="form-control form-control-sm rounded-pill px-3"
                                style="width: auto; max-width: 175px; background: #FFFFFF; border-color: #D2E5EE;"
                                v-model="boLocDaChon.ngayDaChon"
                            >
                            <button
                                type="button"
                                class="btn btn-filter-pill btn-sm rounded-pill"
                                :class="{ active: !boLocDaChon.ngayDaChon }"
                                @click="boLocDaChon.ngayDaChon = ''"
                            >
                                Tất cả ngày
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Cột 2: Khoảng giá (Thanh kéo) -->
                <div class="col-lg-6">
                    <div class="filter-box-cell p-3 rounded-4 border h-100 d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <span class="filter-label text-muted small fw-semibold d-flex align-items-center">
                            <i class="bx bx-wallet me-1 text-pink"></i>Khoảng Giá / Khách:
                        </span>
                        <div class="d-flex align-items-center gap-2 flex-grow-1" style="min-width: 220px;">
                            <input
                                type="range"
                                class="form-range custom-price-slider flex-grow-1"
                                min="500000"
                                max="5000000"
                                step="100000"
                                v-model.number="boLocDaChon.giaToiDa"
                            >
                            <span class="badge rounded-pill px-3 py-1 fw-bold flex-shrink-0" style="background: #FFFFFF; color: #126782; border: 1px solid #17BEBB; min-width: 125px;">
                                {{ boLocDaChon.giaToiDa >= 5000000 ? 'Tất cả mức giá' : ('≤ ' + dinhDangVnd(boLocDaChon.giaToiDa)) }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Cột 3: Số người -->
                <div class="col-lg-6">
                    <div class="filter-box-cell p-3 rounded-4 border h-100 d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <span class="filter-label text-muted small fw-semibold d-flex align-items-center">
                            <i class="bx bx-group me-1 text-pink"></i>Số Người:
                        </span>
                        <div class="d-flex flex-wrap align-items-center gap-1">
                            <div class="d-inline-flex align-items-center rounded-pill border bg-white px-2 py-1 gap-1 me-1" style="border-color: #D2E5EE !important;">
                                <button type="button" class="btn btn-sm btn-light rounded-circle p-0 d-flex align-items-center justify-content-center" style="width: 22px; height: 22px;" @click="thayDoiSoNguoi(-1)">
                                    <i class="bx bx-minus"></i>
                                </button>
                                <span class="small fw-bold px-1" style="min-width: 58px; text-align: center;">
                                    {{ boLocDaChon.soNguoi === 0 ? 'Tất cả' : (boLocDaChon.soNguoi + ' người') }}
                                </span>
                                <button type="button" class="btn btn-sm btn-light rounded-circle p-0 d-flex align-items-center justify-content-center" style="width: 22px; height: 22px;" @click="thayDoiSoNguoi(1)">
                                    <i class="bx bx-plus"></i>
                                </button>
                            </div>
                            <button
                                v-for="tuyChon in tuyChonBoLoc.soNguoi"
                                :key="tuyChon.giaTri"
                                type="button"
                                class="btn btn-filter-pill btn-sm rounded-pill"
                                :class="{ active: boLocDaChon.soNguoi === tuyChon.giaTri }"
                                @click="boLocDaChon.soNguoi = tuyChon.giaTri"
                            >
                                {{ tuyChon.nhan }}
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Cột 4: Đánh giá (Khung chọn 1 - 5 sao) -->
                <div class="col-lg-6">
                    <div class="filter-box-cell p-3 rounded-4 border h-100 d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <span class="filter-label text-muted small fw-semibold d-flex align-items-center">
                            <i class="bx bxs-star me-1 text-pink"></i>Đánh Giá Lữ Hành:
                        </span>
                        <div class="rating-star-box d-inline-flex flex-wrap align-items-center gap-1 p-1 rounded-pill border bg-white" style="border-color: #D2E5EE !important;">
                            <button
                                v-for="tuyChon in tuyChonBoLoc.danhGia"
                                :key="tuyChon.giaTri"
                                type="button"
                                class="btn btn-filter-pill btn-sm rounded-pill d-inline-flex align-items-center gap-1"
                                :class="{ active: boLocDaChon.danhGia === tuyChon.giaTri }"
                                @click="boLocDaChon.danhGia = tuyChon.giaTri"
                            >
                                <span>{{ tuyChon.nhan }}</span>
                                <i v-if="tuyChon.giaTri > 0" class="bx bxs-star text-warning" style="font-size: 0.85rem;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 4. Comparison Notice Bar -->
        <div class="comparison-bar rounded-4 p-3 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-3 shadow-sm">
            <div class="d-flex align-items-center gap-3 flex-wrap">
                <div class="compare-badge-icon rounded-3 text-white d-flex align-items-center justify-content-center">
                    <i class="bx bx-git-compare fs-5"></i>
                </div>
                <div>
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <span class="badge bg-white text-pink fw-bold px-2 py-1 border border-pink-subtle">
                            ĐANG SO SÁNH ({{ danhSachSoSanh.length }}/2 TOUR)
                        </span>
                        <span class="text-secondary small">Chỉ chọn 2 tour phù hợp nhất để so sánh</span>
                        <button type="button" class="btn btn-sm btn-outline-info rounded-pill px-2 py-0 small fw-semibold" @click="chonNhanhHaiTourPhuHop">
                            <i class="bx bx-magic-wand me-1"></i>Chọn nhanh 2 tour phù hợp nhất
                        </button>
                    </div>
                    <div class="d-flex gap-2 flex-wrap mt-2">
                        <span 
                            v-for="(tour, chiSo) in danhSachSoSanh" 
                            :key="tour.id"
                            class="compare-chip rounded-pill px-3 py-1 small fw-semibold d-inline-flex align-items-center gap-1"
                            :class="chiSo === 0 ? 'chip-pink' : 'chip-purple'"
                        >
                            Tour {{ chiSo + 1 }}: {{ tour.ten_rut_gon || tour.ten_tour }}
                            <button type="button" class="btn-chip-remove" @click.stop="xoaTourSoSanh(tour.id)">
                                <i class="bx bx-x"></i>
                            </button>
                        </span>
                        <span v-if="danhSachSoSanh.length === 0" class="text-muted small fst-italic py-1">
                            Chưa chọn tour nào. Bấm nút so sánh ở từng tour để đưa vào bảng!
                        </span>
                    </div>
                </div>
            </div>
            <div class="d-flex align-items-center gap-2">
                <button 
                    type="button" 
                    class="btn btn-view-compare rounded-pill px-3 py-2 fw-bold text-white d-flex align-items-center gap-2"
                    @click="cuonDenBangSoSanh"
                >
                    <i class="bx bx-table fs-6"></i>
                    <span>XEM BẢNG SO SÁNH CHI TIẾT</span>
                </button>
                <button 
                    type="button" 
                    class="btn btn-outline-secondary btn-icon-round rounded-circle"
                    title="Lưu bảng so sánh"
                    @click="xuLyLuuSoSanh"
                >
                    <i class="bx bx-bookmark"></i>
                </button>
            </div>
        </div>

        <!-- 5. Side-by-Side Matrix Comparison (Chỉ hiện khi đã lọc hoặc bấm xem so sánh) -->
        <div id="sideBySideMatrix" class="matrix-card card border rounded-4 shadow-sm p-4 mb-5 bg-white" v-if="hienBangSoSanh && tourSoSanh1 && tourSoSanh2">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                <div class="d-flex align-items-center gap-2 text-pink fw-bold small text-uppercase">
                    <i class="bx bx-git-compare"></i>
                    <span>ĐỐI ĐẦU TRỰC DIỆN LỊCH TRÌNH</span>
                </div>
                <button type="button" class="btn btn-sm btn-outline-secondary rounded-pill px-3" @click="hienBangSoSanh = false">
                    <i class="bx bx-x me-1"></i>Đóng bảng so sánh
                </button>
            </div>
            <h2 class="h4 fw-bold text-dark mb-1">
                Bảng Ma Trận So Sánh Đối Đầu (Side-by-Side Matrix)
            </h2>
            <p class="text-secondary small mb-4">
                Phân tích rõ ràng điều kiện dịch vụ bao gồm, nhà tổ chức KYC, và chính sách hoàn hủy từ cơ sở dữ liệu.
            </p>

            <div class="matrix-table-wrapper">
                <table class="table matrix-table align-middle mb-0">
                    <thead>
                        <tr>
                            <th class="col-criteria" style="width: 20%;">
                                <span class="text-muted small fw-semibold">Tiêu chí Đánh giá</span>
                            </th>
                            <th class="col-tour-header" style="width: 40%;">
                                <div class="tour-header-box p-2 p-md-3 rounded-4 position-relative">
                                    <div class="d-flex justify-content-between align-items-start gap-1">
                                        <span class="badge badge-vip rounded-pill px-2 py-1 small fw-bold mb-2">
                                            LỰA CHỌN 1
                                        </span>
                                        <button type="button" class="btn-close-column" @click="xuLyXoaTourSoSanh(0)">
                                            <i class="bx bx-x"></i>
                                        </button>
                                    </div>
                                    <h3 class="h6 fw-bold text-dark mb-1 text-break">
                                        {{ tourSoSanh1.ten_tour }}
                                    </h3>
                                    <div class="small text-pink d-flex align-items-center gap-1 text-break">
                                        <i class="bx bxs-check-shield flex-shrink-0"></i>
                                        <span>{{ tourSoSanh1.nha_to_chuc }}</span>
                                    </div>
                                </div>
                            </th>
                            <th class="col-tour-header" style="width: 40%;">
                                <div class="tour-header-box p-2 p-md-3 rounded-4 position-relative">
                                    <div class="d-flex justify-content-between align-items-start gap-1">
                                        <span class="badge badge-popular rounded-pill px-2 py-1 small fw-bold mb-2">
                                            LỰA CHỌN 2
                                        </span>
                                        <button type="button" class="btn-close-column" @click="xuLyXoaTourSoSanh(1)">
                                            <i class="bx bx-x"></i>
                                        </button>
                                    </div>
                                    <h3 class="h6 fw-bold text-dark mb-1 text-break">
                                        {{ tourSoSanh2.ten_tour }}
                                    </h3>
                                    <div class="small text-purple d-flex align-items-center gap-1 text-break">
                                        <i class="bx bxs-check-shield flex-shrink-0"></i>
                                        <span>{{ tourSoSanh2.nha_to_chuc }}</span>
                                    </div>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <!-- Row 1: Giá & Trẻ em -->
                        <tr>
                            <td class="criteria-cell">
                                <div class="d-flex align-items-center gap-1 gap-md-2 fw-bold text-dark small">
                                    <i class="bx bx-money text-pink fs-5 flex-shrink-0"></i>
                                    <span class="text-break">Giá &amp; Trẻ em</span>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="price-highlight text-pink fw-bold fs-5 mb-1">
                                    {{ dinhDangVnd(tourSoSanh1.gia_ban) }} <span class="fs-6 fw-normal text-muted">/ Khách lớn</span>
                                </div>
                                <div class="text-secondary small mb-1 text-break">
                                    <strong>Trẻ em:</strong> {{ dinhDangVnd(tourSoSanh1.gia_tre_em) }}
                                </div>
                                <div class="text-success small text-break">
                                    <i class="bx bx-check-circle me-1"></i>Em bé: {{ tourSoSanh1.gia_em_be > 0 ? dinhDangVnd(tourSoSanh1.gia_em_be) : 'Miễn phí 100%' }}
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="price-highlight text-purple fw-bold fs-5 mb-1">
                                    {{ dinhDangVnd(tourSoSanh2.gia_ban) }} <span class="fs-6 fw-normal text-muted">/ Khách lớn</span>
                                </div>
                                <div class="text-secondary small mb-1 text-break">
                                    <strong>Trẻ em:</strong> {{ dinhDangVnd(tourSoSanh2.gia_tre_em) }}
                                </div>
                                <div class="text-success small text-break">
                                    <i class="bx bx-check-circle me-1"></i>Em bé: {{ tourSoSanh2.gia_em_be > 0 ? dinhDangVnd(tourSoSanh2.gia_em_be) : 'Miễn phí 100%' }}
                                </div>
                            </td>
                        </tr>

                        <!-- Row 2: Giờ & Thời lượng -->
                        <tr>
                            <td class="criteria-cell">
                                <div class="d-flex align-items-center gap-1 gap-md-2 fw-bold text-dark small">
                                    <i class="bx bx-time text-pink fs-5 flex-shrink-0"></i>
                                    <span class="text-break">Giờ &amp; Điểm đón</span>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="fw-bold text-dark mb-1 text-break">{{ tourSoSanh1.gio_khoi_hanh || '07:30' }} ({{ tourSoSanh1.thoi_luong_khoi_hanh }})</div>
                                <div class="text-secondary small text-break">
                                    {{ tourSoSanh1.diem_tap_trung }}
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="fw-bold text-dark mb-1 text-break">{{ tourSoSanh2.gio_khoi_hanh || '07:30' }} ({{ tourSoSanh2.thoi_luong_khoi_hanh }})</div>
                                <div class="text-secondary small text-break">
                                    {{ tourSoSanh2.diem_tap_trung }}
                                </div>
                            </td>
                        </tr>

                        <!-- Row 3: Tuyến Điểm Tour -->
                        <tr>
                            <td class="criteria-cell">
                                <div class="d-flex align-items-center gap-1 gap-md-2 fw-bold text-dark small">
                                    <i class="bx bx-map-pin text-pink fs-5 flex-shrink-0"></i>
                                    <span class="text-break">Tuyến Điểm Tour</span>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="d-flex flex-wrap gap-1">
                                    <span v-for="(diemDung, chiSoDiem) in (tourSoSanh1.stops || [])" :key="chiSoDiem" class="badge badge-route-pink text-break">{{ diemDung }}</span>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="d-flex flex-wrap gap-1">
                                    <span v-for="(diemDung, chiSoDiem) in (tourSoSanh2.stops || [])" :key="chiSoDiem" class="badge badge-route-purple text-break">{{ diemDung }}</span>
                                </div>
                            </td>
                        </tr>

                        <!-- Row 4: Dịch Vụ Bao Gồm -->
                        <tr>
                            <td class="criteria-cell">
                                <div class="d-flex align-items-center gap-1 gap-md-2 fw-bold text-dark small">
                                    <i class="bx bx-check-shield text-pink fs-5 flex-shrink-0"></i>
                                    <span class="text-break">Dịch Vụ Bao Gồm</span>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <ul class="list-unstyled mb-0 d-flex flex-column gap-1 small">
                                    <li v-for="(dichVu, chiSoDv) in (tourSoSanh1.included || [])" :key="chiSoDv" class="d-flex align-items-start gap-1 gap-md-2">
                                        <i class="bx bx-check-circle text-teal mt-1 flex-shrink-0"></i>
                                        <span class="text-break">{{ dichVu }}</span>
                                    </li>
                                </ul>
                            </td>
                            <td class="tour-data-cell">
                                <ul class="list-unstyled mb-0 d-flex flex-column gap-1 small">
                                    <li v-for="(dichVu, chiSoDv) in (tourSoSanh2.included || [])" :key="chiSoDv" class="d-flex align-items-start gap-1 gap-md-2">
                                        <i class="bx bx-check-circle text-teal mt-1 flex-shrink-0"></i>
                                        <span class="text-break">{{ dichVu }}</span>
                                    </li>
                                </ul>
                            </td>
                        </tr>

                        <!-- Row 5: Chính Sách Hoàn Hủy -->
                        <tr>
                            <td class="criteria-cell">
                                <div class="d-flex align-items-center gap-1 gap-md-2 fw-bold text-dark small">
                                    <i class="bx bx-shield-x text-pink fs-5 flex-shrink-0"></i>
                                    <span class="text-break">Chính Sách Hoàn Hủy</span>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="d-flex flex-column gap-1 small">
                                    <div v-for="(chinhSach, chiSoCs) in (tourSoSanh1.cancel_policies || [])" :key="chiSoCs" :class="chiSoCs === 0 ? 'text-success fw-semibold' : 'text-secondary'">
                                        <i v-if="chiSoCs === 0" class="bx bx-check-circle me-1"></i>{{ chinhSach }}
                                    </div>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="d-flex flex-column gap-1 small">
                                    <div v-for="(chinhSach, chiSoCs) in (tourSoSanh2.cancel_policies || [])" :key="chiSoCs" :class="chiSoCs === 0 ? 'text-success fw-semibold' : 'text-secondary'">
                                        <i v-if="chiSoCs === 0" class="bx bx-check-circle me-1"></i>{{ chinhSach }}
                                    </div>
                                </div>
                            </td>
                        </tr>

                        <!-- Row 6: Đánh Giá & Tỉ Lệ -->
                        <tr>
                            <td class="criteria-cell">
                                <div class="d-flex align-items-center gap-1 gap-md-2 fw-bold text-dark small">
                                    <i class="bx bxs-star text-pink fs-5 flex-shrink-0"></i>
                                    <span class="text-break">Đánh Giá &amp; Tỉ Lệ</span>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="d-flex flex-wrap align-items-baseline gap-2 mb-2">
                                    <span class="fs-4 fw-bold text-dark">{{ tourSoSanh1.diem_danh_gia }}</span>
                                    <div class="text-warning small">
                                        <i class="bx bxs-star" v-for="sao in 5" :key="sao"></i>
                                    </div>
                                    <span class="text-secondary small">{{ tourSoSanh1.luot_dat }}</span>
                                </div>
                                <p class="quote-text small text-muted mb-0 border-start border-3 border-pink ps-2 text-break">
                                    {{ tourSoSanh1.mo_ta }}
                                </p>
                            </td>
                            <td class="tour-data-cell">
                                <div class="d-flex flex-wrap align-items-baseline gap-2 mb-2">
                                    <span class="fs-4 fw-bold text-dark">{{ tourSoSanh2.diem_danh_gia }}</span>
                                    <div class="text-warning small">
                                        <i class="bx bxs-star" v-for="sao in 5" :key="sao"></i>
                                    </div>
                                    <span class="text-secondary small">{{ tourSoSanh2.luot_dat }}</span>
                                </div>
                                <p class="quote-text small text-muted mb-0 border-start border-3 border-purple ps-2 text-break">
                                    {{ tourSoSanh2.mo_ta }}
                                </p>
                            </td>
                        </tr>

                        <!-- Row 7: Bản đồ OpenFreeMap dưới mỗi tour -->
                        <tr>
                            <td class="criteria-cell">
                                <div class="d-flex align-items-center gap-1 gap-md-2 fw-bold text-dark small">
                                    <i class="bx bx-map-alt text-pink fs-5 flex-shrink-0"></i>
                                    <span class="text-break">Bản Đồ Tuyến OpenFreeMap</span>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="rounded-4 overflow-hidden border position-relative" style="height: 200px; border-color: #D2E5EE !important;">
                                    <div id="compareTourMap1" style="width: 100%; height: 100%;"></div>
                                    <span class="badge bg-white text-dark border position-absolute top-0 start-0 m-2 shadow-sm" style="z-index: 400; font-size: 0.7rem;">
                                        <i class="bx bx-map text-teal me-1"></i>OpenFreeMap • {{ (tourSoSanh1.stops_coords || []).length }} điểm
                                    </span>
                                </div>
                            </td>
                            <td class="tour-data-cell">
                                <div class="rounded-4 overflow-hidden border position-relative" style="height: 200px; border-color: #D2E5EE !important;">
                                    <div id="compareTourMap2" style="width: 100%; height: 100%;"></div>
                                    <span class="badge bg-white text-dark border position-absolute top-0 start-0 m-2 shadow-sm" style="z-index: 400; font-size: 0.7rem;">
                                        <i class="bx bx-map text-teal me-1"></i>OpenFreeMap • {{ (tourSoSanh2.stops_coords || []).length }} điểm
                                    </span>
                                </div>
                            </td>
                        </tr>

                        <!-- Row 8: Actions -->
                        <tr class="action-row">
                            <td class="criteria-cell border-0"></td>
                            <td class="tour-data-cell border-0 pt-3">
                                <router-link :to="{ path: '/client/don-dat-thanh-toan', query: { tour_id: tourSoSanh1.id } }" class="btn btn-book-tour-pink w-100 rounded-pill py-2 fw-bold text-white shadow-sm mb-2 text-center text-decoration-none d-block">
                                    Đặt {{ tourSoSanh1.ten_rut_gon }}
                                </router-link>
                                <div class="text-center">
                                    <a href="javascript:void(0)" class="text-pink text-decoration-none small" @click="xuLyXemDanhGia(tourSoSanh1)">
                                        Xem đánh giá tour &gt;
                                    </a>
                                </div>
                            </td>
                            <td class="tour-data-cell border-0 pt-3">
                                <router-link :to="{ path: '/client/don-dat-thanh-toan', query: { tour_id: tourSoSanh2.id } }" class="btn btn-book-tour-purple w-100 rounded-pill py-2 fw-bold shadow-sm mb-2 text-center text-decoration-none d-block">
                                    Đặt {{ tourSoSanh2.ten_rut_gon }}
                                </router-link>
                                <div class="text-center">
                                    <a href="javascript:void(0)" class="text-purple text-decoration-none small" @click="xuLyXemDanhGia(tourSoSanh2)">
                                        Xem đánh giá tour &gt;
                                    </a>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- 6. Featured Tours Section (Danh Mục Tuyến Điểm Đà Nẵng Nổi Bật) -->
        <div class="featured-tours-section mb-5">
            <div class="d-flex flex-wrap align-items-center justify-content-between mb-4 gap-2">
                <div>
                    <div class="d-flex align-items-center gap-2 text-pink fw-semibold small mb-1">
                        <i class="bx bx-compass"></i>
                        <span>lich_khoi_hanh &gt; he_so_dat_tour</span>
                    </div>
                    <h2 class="h3 fw-bold text-dark mb-0">
                        Danh Mục Tuyến Điểm Đà Nẵng Nổi Bật
                    </h2>
                </div>
                <div class="d-flex align-items-center gap-2">
                    <span class="text-secondary small">Sắp xếp theo:</span>
                    <select class="form-select form-select-sm rounded-pill sort-select" v-model="tieuChiSapXep">
                        <option value="featured">Tuyệt đỉnh &amp; Giá tốt nhất</option>
                        <option value="price_asc">Giá từ thấp đến cao</option>
                        <option value="price_desc">Giá từ cao đến thấp</option>
                        <option value="rating">Đánh giá cao nhất</option>
                    </select>
                </div>
            </div>

            <!-- Tour Cards Grid -->
            <div class="row g-4">
                <div 
                    v-for="mucTour in danhSachTourDaLoc" 
                    :key="mucTour.id"
                    class="col-xl-3 col-lg-6 col-md-6"
                >
                    <div class="card tour-card h-100 border-0 rounded-4 shadow-sm overflow-hidden d-flex flex-column">
                        <!-- Card Media -->
                        <div class="position-relative card-media-wrap">
                            <img :src="mucTour.hinh_anh" class="w-100 h-100 object-fit-cover card-img-top" :alt="mucTour.ten_tour">
                            
                            <!-- Badges top -->
                            <div class="media-badges-top position-absolute top-0 start-0 w-100 p-2 d-flex flex-wrap gap-1 justify-content-start">
                                <span class="badge badge-sub-tag rounded-pill px-2 py-1" :class="mucTour.sub_tag_class">
                                    {{ mucTour.sub_tag }}
                                </span>
                            </div>

                            <!-- Remaining seats notice bottom -->
                            <div class="seats-notice-pill position-absolute bottom-0 start-0 m-2 px-2 py-1 rounded-pill small">
                                <span class="pulse-dot-seat me-1"></span>
                                <span>{{ mucTour.con_cho }}</span>
                            </div>
                        </div>

                        <!-- Card Body -->
                        <div class="card-body p-3 d-flex flex-column flex-grow-1">
                            <div class="d-flex justify-content-between align-items-center small text-secondary mb-2">
                                <span class="d-flex align-items-center gap-1">
                                    <i class="bx bx-calendar text-pink"></i>{{ mucTour.thoi_luong_khoi_hanh }}
                                </span>
                                <span class="text-dark fw-bold d-flex align-items-center gap-1">
                                    <i class="bx bxs-star text-warning"></i>{{ mucTour.diem_danh_gia }} <span class="text-muted fw-normal">({{ mucTour.luot_dat }})</span>
                                </span>
                            </div>

                            <h3 class="h6 fw-bold text-dark card-tour-title mb-2">
                                {{ mucTour.ten_tour }}
                            </h3>

                            <p class="text-secondary small card-tour-desc flex-grow-1 mb-3">
                                {{ mucTour.mo_ta }}
                            </p>

                            <!-- Tags -->
                            <div class="d-flex flex-wrap gap-1 mb-3">
                                <span v-for="the in mucTour.tags" :key="the" class="badge badge-card-tag rounded-pill px-2 py-1">
                                    {{ the }}
                                </span>
                            </div>

                            <!-- Card Footer -->
                            <div class="card-tour-footer pt-2 border-top d-flex align-items-end justify-content-between">
                                <div>
                                    <div class="price-subtitle text-muted text-uppercase">Giá trọn gói / khách</div>
                                    <div class="price-current fw-bold" :class="mucTour.price_color_class || 'text-pink'">
                                        {{ dinhDangVnd(mucTour.gia_ban) }}
                                    </div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <!-- Toggle compare button -->
                                    <button 
                                        type="button" 
                                        class="btn btn-compare-toggle rounded-circle"
                                        :class="{ active: daChonSoSanh(mucTour.id) }"
                                        :title="daChonSoSanh(mucTour.id) ? 'Đã chọn so sánh' : 'Chọn so sánh tour này'"
                                        @click="batTatSoSanh(mucTour)"
                                    >
                                        <i class="bx bx-git-compare"></i>
                                    </button>
                                    
                                    <!-- Booking button -->
                                    <router-link 
                                        :to="{ path: '/client/don-dat-thanh-toan', query: { tour_id: mucTour.id } }" 
                                        class="btn btn-booking rounded-pill px-3 py-1 fw-bold text-decoration-none small"
                                        :class="mucTour.btn_color_class || 'btn-pink-gradient'"
                                    >
                                        Xem &amp; Đặt Chỗ
                                    </router-link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 8. Modal: Chính sách KYC -->
        <div class="modal fade" :class="{ show: hienModalKyc }" :style="{ display: hienModalKyc ? 'block' : 'none' }" tabindex="-1" v-if="hienModalKyc">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <div class="d-flex align-items-center gap-2">
                            <div class="kyc-icon-circle-sm">
                                <i class="bx bxs-badge-check"></i>
                            </div>
                            <h5 class="modal-title fw-bold text-dark mb-0">Chính Sách Kiểm Duyệt &amp; Bảo Hiểm Du Khách KYC Đà Nẵng</h5>
                        </div>
                        <button type="button" class="btn-close" @click="hienModalKyc = false"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="alert kyc-modal-alert bg-pink-50 rounded-4 text-pink p-3 mb-3 d-flex align-items-center gap-3">
                            <i class="bx bxs-shield fs-2"></i>
                            <div class="small">
                                <strong>Cam kết vàng từ Ban Quản Lý Du Lịch Đà Nẵng SmartTrip:</strong> Tất cả đối tác lữ hành cung cấp dịch vụ trên nền tảng đều có giấy phép kinh doanh lữ hành nội địa &amp; quốc tế hợp lệ, ký quỹ ngân hàng bảo lãnh khách hàng.
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-6">
                                <div class="p-3 border rounded-3 h-100">
                                    <h6 class="fw-bold text-dark"><i class="bx bx-check-double text-teal me-1"></i>Tiêu chuẩn Đối tác KYC</h6>
                                    <ul class="text-secondary small ps-3 mb-0">
                                        <li>Xác thực số hóa căn cước doanh nghiệp &amp; giấy phép lữ hành.</li>
                                        <li>Bảo hiểm hành trình mức tối thiểu 100 triệu VNĐ / vụ.</li>
                                        <li>Hướng dẫn viên sở hữu thẻ hành nghề thẻ quốc tế hoặc nội địa.</li>
                                    </ul>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="p-3 border rounded-3 h-100">
                                    <h6 class="fw-bold text-dark"><i class="bx bx-refresh text-pink me-1"></i>Chính sách Đổi Trả 24H</h6>
                                    <ul class="text-secondary small ps-3 mb-0">
                                        <li>Miễn phí 100% thay đổi thời gian hoặc chuyển nhượng trước 24H.</li>
                                        <li>Hoàn tiền tự động vào ví số / tài khoản ngân hàng trong 30 phút.</li>
                                        <li>Tổng đài hỗ trợ cứu hộ &amp; khiếu nại khẩn cấp 24/7.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-secondary rounded-pill px-4" @click="hienModalKyc = false">Đóng</button>
                    </div>
                </div>
            </div>
        </div>
        <!-- 9. Modal: Xem Đánh Giá Tour -->
        <div class="modal fade" :class="{ show: hienModalDanhGia }" :style="{ display: hienModalDanhGia ? 'block' : 'none' }" tabindex="-1" v-if="hienModalDanhGia">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-bottom pb-3">
                        <h5 class="modal-title fw-bold text-dark mb-0">
                            <i class="bx bxs-star text-warning me-2"></i>Đánh Giá Tour: {{ tourDangXemDanhGia ? tourDangXemDanhGia.ten_tour : '' }}
                        </h5>
                        <button type="button" class="btn-close" @click="hienModalDanhGia = false"></button>
                    </div>
                    <div class="modal-body p-4" style="max-height: 60vh; overflow-y: auto;">
                        <div v-if="dangTaiDanhGia" class="text-center py-4 text-muted small">
                            <i class="bx bx-loader-alt bx-spin me-1"></i>Đang tải đánh giá từ khách hàng...
                        </div>
                        <div v-else-if="danhSachDanhGia.length === 0" class="text-center py-4 text-muted small">
                            Chưa có đánh giá nào cho tour này.
                        </div>
                        <div v-else class="d-flex flex-column gap-3">
                            <div v-for="danhGia in danhSachDanhGia" :key="danhGia.ma_danh_gia" class="p-3 rounded-4 border bg-light">
                                <div class="d-flex justify-content-between align-items-center mb-1">
                                    <strong class="text-dark small">{{ danhGia.ho_va_ten }}</strong>
                                    <div class="text-warning small">
                                        <i v-for="sao in danhGia.so_sao" :key="sao" class="bx bxs-star"></i>
                                    </div>
                                </div>
                                <p class="text-secondary small mb-0">{{ danhGia.noi_dung }}</p>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-secondary rounded-pill px-4" @click="hienModalDanhGia = false">Đóng</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-backdrop fade show" v-if="hienModalKyc || hienModalDanhGia" @click="hienModalKyc = false; hienModalDanhGia = false"></div>
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer, fetchValhallaDirectRoute } from '@/utils/openfreemap';

export default {
    name: 'DanhMucTourComponent',
    data() {
        return {
            tuKhoaTimKiem: '',
            dangTai: false,
            soLichKhoiHanh: 0,
            hienModalKyc: false,
            hienModalDanhGia: false,
            tourDangXemDanhGia: null,
            danhSachDanhGia: [],
            dangTaiDanhGia: false,
            tieuChiSapXep: 'featured',
            hienBangSoSanh: false,
            banDoSoSanh: { banDo1: null, banDo2: null },
            boLocDaChon: {
                ngayDaChon: '',
                giaToiDa: 5000000,
                soNguoi: 0,
                danhGia: 0
            },
            tuyChonBoLoc: {
                soNguoi: [
                    { nhan: 'Tất cả', giaTri: 0 },
                    { nhan: '1 người', giaTri: 1 },
                    { nhan: '2 người', giaTri: 2 },
                    { nhan: '4 người', giaTri: 4 },
                    { nhan: '6+ người', giaTri: 6 }
                ],
                danhGia: [
                    { nhan: 'Tất cả', giaTri: 0 },
                    { nhan: '1+', giaTri: 1 },
                    { nhan: '2+', giaTri: 2 },
                    { nhan: '3+', giaTri: 3 },
                    { nhan: '4+', giaTri: 4 },
                    { nhan: '5', giaTri: 5 }
                ]
            },
            tatCaTour: [],
            danhSachSoSanh: []
        };
    },
    computed: {
        tourSoSanh1() {
            return this.danhSachSoSanh[0] || null;
        },
        tourSoSanh2() {
            return this.danhSachSoSanh[1] || null;
        },
        danhSachTourDaLoc() {
            let danhSach = [...this.tatCaTour];

            if (this.tuKhoaTimKiem.trim()) {
                const tuKhoa = this.tuKhoaTimKiem.toLowerCase().trim();
                danhSach = danhSach.filter(tour =>
                    (tour.ten_tour || '').toLowerCase().includes(tuKhoa) ||
                    (tour.mo_ta || '').toLowerCase().includes(tuKhoa) ||
                    (tour.nha_to_chuc || '').toLowerCase().includes(tuKhoa) ||
                    (tour.tags || []).some(the => the.toLowerCase().includes(tuKhoa))
                );
            }

            if (this.boLocDaChon.ngayDaChon) {
                const ngayChon = this.boLocDaChon.ngayDaChon;
                danhSach = danhSach.filter(tour =>
                    Array.isArray(tour.departure_dates) && tour.departure_dates.includes(ngayChon)
                );
            }

            if (this.boLocDaChon.giaToiDa < 5000000) {
                danhSach = danhSach.filter(tour => tour.gia_ban <= this.boLocDaChon.giaToiDa);
            }

            if (this.boLocDaChon.soNguoi > 0) {
                const soNguoiYeuCau = this.boLocDaChon.soNguoi;
                danhSach = danhSach.filter(tour => Number(tour.so_cho_con_lai || 0) >= soNguoiYeuCau);
            }

            if (this.boLocDaChon.danhGia > 0) {
                const saoToiThieu = this.boLocDaChon.danhGia;
                danhSach = danhSach.filter(tour => parseFloat(tour.diem_danh_gia || 0) >= saoToiThieu);
            }

            if (this.tieuChiSapXep === 'price_asc') {
                danhSach.sort((a, b) => a.gia_ban - b.gia_ban);
            } else if (this.tieuChiSapXep === 'price_desc') {
                danhSach.sort((a, b) => b.gia_ban - a.gia_ban);
            } else if (this.tieuChiSapXep === 'rating') {
                danhSach.sort((a, b) => parseFloat(b.diem_danh_gia) - parseFloat(a.diem_danh_gia));
            } else {
                danhSach.sort((a, b) => parseFloat(b.diem_danh_gia) - parseFloat(a.diem_danh_gia));
            }

            return danhSach;
        }
    },
    watch: {
        hienBangSoSanh(giaTri) {
            if (giaTri) {
                this.$nextTick(() => setTimeout(() => this.veTatCaBanDoSoSanh(), 120));
            } else {
                this.xoaBanDoSoSanh();
            }
        },
        tourSoSanh1() {
            if (this.hienBangSoSanh) {
                this.$nextTick(() => setTimeout(() => this.veTatCaBanDoSoSanh(), 100));
            }
        },
        tourSoSanh2() {
            if (this.hienBangSoSanh) {
                this.$nextTick(() => setTimeout(() => this.veTatCaBanDoSoSanh(), 100));
            }
        }
    },
    mounted() {
        this.taiDanhSachTour();
    },
    beforeUnmount() {
        this.xoaBanDoSoSanh();
    },
    methods: {
        thayDoiSoNguoi(buocNhay) {
            const giaTriTiep = Math.max(0, Math.min(30, (this.boLocDaChon.soNguoi || 0) + buocNhay));
            this.boLocDaChon.soNguoi = giaTriTiep;
        },
        chonNhanhHaiTourPhuHop() {
            const nguon = this.danhSachTourDaLoc.length > 0 ? this.danhSachTourDaLoc : this.tatCaTour;
            if (nguon.length >= 2) {
                this.danhSachSoSanh = [nguon[0], nguon[1]];
            } else if (nguon.length === 1) {
                this.danhSachSoSanh = [nguon[0]];
            } else {
                this.danhSachSoSanh = [];
            }
        },
        taiDanhSachTour() {
            this.dangTai = true;
            api.get('/api/khach-hang/tour/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.soLichKhoiHanh = res.data.data.departures_count || 0;
                        this.tatCaTour = res.data.data.all_tours || [];
                    }
                })
                .catch(() => {})
                .finally(() => {
                    this.dangTai = false;
                });
        },
        xoaBanDoSoSanh() {
            ['banDo1', 'banDo2'].forEach(khoa => {
                if (this.banDoSoSanh[khoa]) {
                    try { this.banDoSoSanh[khoa].remove(); } catch (e) {}
                    this.banDoSoSanh[khoa] = null;
                }
            });
        },
        veMotBanDoSoSanh(idKhung, khoaBanDo, tour) {
            const phanTu = document.getElementById(idKhung);
            if (!phanTu || !tour) return;

            if (this.banDoSoSanh[khoaBanDo]) {
                try { this.banDoSoSanh[khoaBanDo].remove(); } catch (e) {}
                this.banDoSoSanh[khoaBanDo] = null;
            }

            const danhSachToaDo = (tour.stops_coords || []).filter(c => c.vi_do && c.kinh_do);
            const tam = danhSachToaDo.length > 0 ? [danhSachToaDo[0].vi_do, danhSachToaDo[0].kinh_do] : [16.0612, 108.2278];

            const banDo = banDoLib.map(phanTu, {
                center: tam,
                zoom: 12,
                zoomControl: false,
                attributionControl: false
            });

            // Dùng thuần lớp vector OpenFreeMap (không dùng OpenStreetMap raster)
            try {
                const lopOfm = createOpenFreeMapLayer('https://tiles.openfreemap.org/styles/bright');
                lopOfm.addTo(banDo);
            } catch (e) {
                console.warn('OpenFreeMap vector fallback:', e);
            }

            if (danhSachToaDo.length > 0) {
                const danhSachLatLng = [];
                danhSachToaDo.forEach((diem, chiSo) => {
                    danhSachLatLng.push([diem.vi_do, diem.kinh_do]);
                    const bieuTuong = banDoLib.divIcon({
                        className: 'custom-tour-pin',
                        html: `<div class="tour-compare-pin">${chiSo + 1}</div>`,
                        iconSize: [22, 22],
                        iconAnchor: [11, 11]
                    });
                    banDoLib.marker([diem.vi_do, diem.kinh_do], { icon: bieuTuong })
                        .bindPopup(`<strong style="font-size:12px;">#${chiSo + 1}. ${diem.ten_dia_diem}</strong>`)
                        .addTo(banDo);
                });

                if (danhSachLatLng.length >= 2) {
                    const duongNoiDuPhong = banDoLib.polyline(danhSachLatLng, {
                        color: khoaBanDo === 'banDo1' ? '#126782' : '#17324D',
                        weight: 3,
                        dashArray: '5, 5',
                        opacity: 0.85
                    }).addTo(banDo);

                    const chuoiToaDo = danhSachToaDo.map(c => `${c.kinh_do},${c.vi_do}`).join(';');
                    const veTuyenDuong = (coords) => {
                        if (!coords || coords.length < 2 || !this.banDoSoSanh[khoaBanDo]) return;
                        banDo.removeLayer(duongNoiDuPhong);
                        const toaDoDuong = coords.map(c => [c[1], c[0]]);
                        banDoLib.polyline(toaDoDuong, {
                            color: khoaBanDo === 'banDo1' ? '#126782' : '#17324D',
                            weight: 3.5,
                            opacity: 0.95
                        }).addTo(banDo);
                    };
                    api.get('/api/thoi-tiet/valhalla-route', { params: { coords: chuoiToaDo }, timeout: 6000 })
                        .then(res => {
                            if (res.data?.success && !res.data?.is_fallback && res.data.data?.coordinates?.length > 0) {
                                veTuyenDuong(res.data.data.coordinates);
                                return;
                            }
                            return fetchValhallaDirectRoute(chuoiToaDo).then(d => {
                                if (d?.coordinates?.length > 0) veTuyenDuong(d.coordinates);
                            });
                        })
                        .catch(() => {
                            fetchValhallaDirectRoute(chuoiToaDo).then(d => {
                                if (d?.coordinates?.length > 0) veTuyenDuong(d.coordinates);
                            }).catch(() => {});
                        });
                }

                try {
                    banDo.fitBounds(banDoLib.latLngBounds(danhSachLatLng), { padding: [24, 24], maxZoom: 14 });
                } catch (e) {}
            }

            this.banDoSoSanh[khoaBanDo] = banDo;
            setTimeout(() => {
                try { banDo.invalidateSize(); } catch (e) {}
            }, 120);
        },
        veTatCaBanDoSoSanh() {
            if (this.tourSoSanh1) {
                this.veMotBanDoSoSanh('compareTourMap1', 'banDo1', this.tourSoSanh1);
            }
            if (this.tourSoSanh2) {
                this.veMotBanDoSoSanh('compareTourMap2', 'banDo2', this.tourSoSanh2);
            }
        },
        dinhDangVnd(giaTri) {
            if (!giaTri) return '0 đ';
            return new Intl.NumberFormat('vi-VN').format(giaTri) + ' đ';
        },
        daChonSoSanh(id) {
            return this.danhSachSoSanh.some(x => x.id === id);
        },
        batTatSoSanh(tour) {
            const chiSo = this.danhSachSoSanh.findIndex(x => x.id === tour.id);
            if (chiSo >= 0) {
                this.danhSachSoSanh.splice(chiSo, 1);
            } else {
                if (this.danhSachSoSanh.length >= 2) {
                    const thongBao = 'Chỉ được chọn tối đa 2 tour để so sánh!';
                    if (this.$toast) this.$toast.warning(thongBao);
                    return;
                }
                this.danhSachSoSanh.push(tour);
            }
        },
        xoaTourSoSanh(id) {
            const chiSo = this.danhSachSoSanh.findIndex(x => x.id === id);
            if (chiSo >= 0) {
                this.danhSachSoSanh.splice(chiSo, 1);
            }
        },
        xuLyXoaTourSoSanh(viTri) {
            if (this.danhSachSoSanh.length > viTri) {
                this.danhSachSoSanh.splice(viTri, 1);
            }
        },
        cuonDenBangSoSanh() {
            if (this.danhSachSoSanh.length < 2) {
                const thongBao = this.danhSachSoSanh.length === 0
                    ? 'Vui lòng chọn 2 tour muốn so sánh (hoặc bấm Áp Dụng Lọc) trước khi xem bảng so sánh!'
                    : 'Vui lòng chọn thêm 1 tour nữa để so sánh đủ 2 tour!';
                if (this.$toast) {
                    this.$toast.warning(thongBao);
                }
                return;
            }
            this.hienBangSoSanh = true;
            this.$nextTick(() => {
                setTimeout(() => {
                    this.veTatCaBanDoSoSanh();
                    const phanTu = document.getElementById('sideBySideMatrix');
                    if (phanTu) {
                        phanTu.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 100);
            });
        },
        apDungBoLoc() {
            this.chonNhanhHaiTourPhuHop();
            if (this.danhSachSoSanh.length >= 2) {
                this.cuonDenBangSoSanh();
            } else {
                const thongBao = this.danhSachSoSanh.length === 1
                    ? 'Chỉ tìm thấy 1 tour phù hợp với bộ lọc, cần ít nhất 2 tour để so sánh!'
                    : 'Không tìm thấy tour nào phù hợp với bộ lọc hiện tại!';
                if (this.$toast) this.$toast.warning(thongBao);
            }
        },
        xuLyLuuSoSanh() {
            if (this.danhSachSoSanh.length < 2) {
                const thongBao = 'Vui lòng chọn đủ 2 tour trước khi lưu bảng so sánh!';
                if (this.$toast) this.$toast.warning(thongBao);
                return;
            }
            if (this.$toast) {
                this.$toast.success('Đã lưu bảng so sánh tour hiện tại!');
            }
        },
        xuLyXemDanhGia(tour) {
            if (!tour) return;
            this.tourDangXemDanhGia = tour;
            this.hienModalDanhGia = true;
            this.dangTaiDanhGia = true;
            this.danhSachDanhGia = [];
            api.get('/api/khach-hang/danh-gia/get-data', { params: { ma_tour: tour.id } })
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.danhSachDanhGia = res.data.data.reviews || [];
                    }
                })
                .catch(() => {})
                .finally(() => {
                    this.dangTaiDanhGia = false;
                });
        }
    }
};
</script>

<style scoped>
.danh-muc-tour-page {
    max-width: 100%;
    overflow-x: hidden;
    color: #17324D;
}

/* Coastal Bootstrap Utility Overrides */
.text-dark {
    color: #17324D !important;
}
.text-secondary {
    color: #3C5972 !important;
}
.text-muted {
    color: #5F7A91 !important;
}
.text-warning {
    color: #FFB454 !important;
}
.text-success {
    color: #126782 !important;
}
.border {
    border-color: #D2E5EE !important;
}
.border-top {
    border-top-color: #D2E5EE !important;
}
.border-success-subtle {
    border-color: #17BEBB !important;
}
.border-pink-subtle {
    border-color: #17BEBB !important;
}
.border-pink {
    border-color: #126782 !important;
}
.border-purple {
    border-color: #17324D !important;
}

/* Page Theme Colors */
.text-pink {
    color: #126782 !important;
}
.text-indigo {
    color: #17324D !important;
}
.text-teal {
    color: #126782 !important;
}
.text-purple {
    color: #17324D !important;
}

/* 1. KYC Partner Banner */
.kyc-partner-banner {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
}
.kyc-icon-circle {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
}
.kyc-icon-circle-sm {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
}
.kyc-banner-title {
    color: #126782;
    font-size: 0.85rem;
    letter-spacing: 0.5px;
}
.btn-kyc-policy {
    background: #ffffff;
    border: 1px solid #126782;
    color: #126782;
    transition: all 0.2s;
}
.btn-kyc-policy:hover {
    background: #126782;
    color: #ffffff;
}
.pulse-indicator {
    width: 8px;
    height: 8px;
    background-color: #17BEBB;
    border-radius: 50%;
    display: inline-block;
    box-shadow: 0 0 0 rgba(23, 190, 187, 0.4);
    animation: pulse 1.8s infinite;
}
@keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7); }
    70% { box-shadow: 0 0 0 8px rgba(23, 190, 187, 0); }
    100% { box-shadow: 0 0 0 0 rgba(23, 190, 187, 0); }
}

/* 2. Header & Stats */
.route-tag-pill {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
    font-size: 0.78rem;
    font-weight: 600;
}
.page-title {
    font-size: 1.85rem;
    letter-spacing: -0.5px;
}
.stat-box {
    border-color: #D2E5EE !important;
    min-width: 90px;
    transition: transform 0.2s ease;
}
.stat-box:hover {
    transform: translateY(-2px);
}
.stat-number {
    font-size: 1.7rem;
    line-height: 1.2;
}
.stat-label {
    font-size: 0.68rem;
    letter-spacing: 0.5px;
}

/* 3. Search & Filter Bar */
.filter-card {
    border-color: #D2E5EE !important;
}
.search-icon {
    left: 18px;
    top: 50%;
    transform: translateY(-50%);
    color: #5F7A91;
    font-size: 1.25rem;
}
.search-input {
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #17324D;
    font-size: 0.9rem;
    height: 48px;
}
.search-input:focus {
    background-color: #fff;
    border-color: #126782;
    box-shadow: 0 0 0 3px rgba(18, 103, 130, 0.14);
}
.btn-clear {
    right: 145px;
    top: 50%;
    transform: translateY(-50%);
    color: #5F7A91;
}
.btn-apply-filter {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border: none;
    font-size: 0.85rem;
    padding-top: 8px;
    padding-bottom: 8px;
    box-shadow: 0 4px 10px rgba(18, 103, 130, 0.28);
    transition: all 0.2s;
}
.btn-apply-filter:hover {
    opacity: 0.95;
    transform: translateY(-50%) scale(1.02);
}
.filter-label {
    min-width: 130px;
}
.btn-filter-pill {
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    font-size: 0.8rem;
    padding: 4px 14px;
    font-weight: 500;
    transition: all 0.2s;
}
.btn-filter-pill:hover {
    background-color: #D2E5EE;
    color: #17324D;
}
.btn-filter-pill.active {
    background: #126782;
    color: #fff;
    border-color: #126782;
    font-weight: 600;
}

/* 4. Comparison Bar */
.comparison-bar {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
}
.compare-badge-icon {
    width: 44px;
    height: 44px;
    background: #17324D;
    box-shadow: 0 4px 10px rgba(23, 50, 77, 0.22);
}
.compare-chip {
    border: 1px solid transparent;
}
.chip-pink {
    background: #fff;
    color: #126782;
    border-color: #17BEBB;
}
.chip-purple {
    background: #fff;
    color: #17324D;
    border-color: #FFB454;
}
.btn-chip-remove {
    background: transparent;
    border: none;
    color: #5F7A91;
    padding: 0;
    display: inline-flex;
    align-items: center;
    font-size: 1rem;
    cursor: pointer;
}
.btn-chip-remove:hover {
    color: #ef4444;
}
.btn-view-compare {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border: none;
    font-size: 0.85rem;
    letter-spacing: 0.3px;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
}
.btn-icon-round {
    width: 38px;
    height: 38px;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-color: #D2E5EE;
    color: #5F7A91;
}

/* 5. Matrix Table */
.matrix-card {
    border-color: #D2E5EE !important;
    overflow: hidden;
    width: 100%;
}
.matrix-table-wrapper {
    width: 100%;
    overflow-x: hidden;
}
.matrix-table {
    width: 100% !important;
    table-layout: fixed !important;
    border-collapse: separate;
    border-spacing: 0;
    margin-bottom: 0;
}
.matrix-table th, .matrix-table td {
    padding: 12px 10px;
    border-color: #D2E5EE;
    vertical-align: top;
    word-wrap: break-word;
    overflow-wrap: break-word;
    word-break: break-word;
}
@media (min-width: 992px) {
    .matrix-table th, .matrix-table td {
        padding: 14px 14px;
    }
}
.col-criteria {
    width: 22%;
}
.col-tour-header {
    width: 39%;
}
@media (max-width: 768px) {
    .col-criteria {
        width: 28%;
    }
    .col-tour-header {
        width: 36%;
    }
    .matrix-table th, .matrix-table td {
        padding: 10px 6px;
    }
}
.tour-header-box {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    min-width: 0;
    overflow: hidden;
}
.badge-vip {
    background: #FFB454;
    color: #17324D;
    font-size: 0.68rem;
}
.badge-popular {
    background: #17324D;
    color: #F5FAFC;
    font-size: 0.68rem;
}
.btn-close-column {
    background: transparent;
    border: none;
    color: #5F7A91;
    font-size: 1.25rem;
    padding: 0;
    cursor: pointer;
}
.btn-close-column:hover {
    color: #ef4444;
}
.badge-route-pink {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #17BEBB;
    font-size: 0.72rem;
    font-weight: 500;
    padding: 3px 6px;
    white-space: normal;
    text-align: left;
    line-height: 1.25;
}
.badge-route-purple {
    background: rgba(255, 180, 84, 0.16);
    color: #17324D;
    border: 1px solid #FFB454;
    font-size: 0.72rem;
    font-weight: 500;
    padding: 3px 6px;
    white-space: normal;
    text-align: left;
    line-height: 1.25;
}
.btn-book-tour-pink {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
    border: none;
    font-size: 0.85rem;
    padding: 8px 8px;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
    white-space: normal;
}
.btn-book-tour-pink:hover {
    color: #ffffff;
    opacity: 0.95;
}
.btn-book-tour-purple {
    background: #17324D;
    color: #FFB454;
    border: none;
    font-size: 0.85rem;
    padding: 8px 8px;
    box-shadow: 0 4px 12px rgba(23, 50, 77, 0.24);
    white-space: normal;
}
.btn-book-tour-purple:hover {
    color: #FFB454;
    opacity: 0.95;
}

/* 6. Featured Tours Cards */
.sort-select {
    width: auto;
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
    font-size: 0.85rem;
}
.tour-card {
    border: 1px solid #D2E5EE !important;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.tour-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(23, 50, 77, 0.1) !important;
}
.card-media-wrap {
    height: 200px;
    overflow: hidden;
}
.badge-kyc-verify {
    background: rgba(245, 250, 252, 0.94);
    color: #126782;
    font-weight: 600;
    font-size: 0.7rem;
    backdrop-filter: blur(4px);
}
.badge-purple-sub {
    background: #17324D;
    color: #FFB454;
    font-size: 0.7rem;
}
.badge-blue-sub {
    background: #17BEBB;
    color: #17324D;
    font-size: 0.7rem;
}
.badge-pink-sub {
    background: #FFB454;
    color: #17324D;
    font-size: 0.7rem;
}
.seats-notice-pill {
    background: rgba(23, 50, 77, 0.85);
    color: #F5FAFC;
    backdrop-filter: blur(4px);
    font-size: 0.72rem;
}
.pulse-dot-seat {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #17BEBB;
    display: inline-block;
}
.card-tour-title {
    font-size: 0.95rem;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    height: 2.7em;
}
.card-tour-desc {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: 0.8rem;
    line-height: 1.5;
}
.badge-card-tag {
    background: #F5FAFC;
    color: #3C5972;
    border: 1px solid #D2E5EE;
    font-size: 0.72rem;
    font-weight: 500;
}
.price-subtitle {
    font-size: 0.65rem;
    letter-spacing: 0.4px;
}
.price-current {
    font-size: 1.05rem;
    line-height: 1.2;
}
.btn-compare-toggle {
    width: 34px;
    height: 34px;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #D2E5EE;
    background: #F5FAFC;
    color: #5F7A91;
    font-size: 1rem;
    transition: all 0.2s;
}
.btn-compare-toggle:hover {
    background: #D2E5EE;
    color: #126782;
}
.btn-compare-toggle.active {
    background: #126782;
    color: #fff;
    border-color: #126782;
}
.btn-booking {
    font-size: 0.8rem;
    transition: all 0.2s;
}
.btn-pink-gradient {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
    box-shadow: 0 4px 10px rgba(18, 103, 130, 0.28);
}
.btn-pink-gradient:hover {
    color: #ffffff;
    opacity: 0.94;
}
.btn-cyan-gradient {
    background: #17BEBB;
    color: #17324D;
    box-shadow: 0 4px 10px rgba(23, 190, 187, 0.28);
}
.btn-cyan-gradient:hover {
    color: #17324D;
    opacity: 0.94;
}
.btn-purple-gradient {
    background: #17324D;
    color: #FFB454;
    box-shadow: 0 4px 10px rgba(23, 50, 77, 0.25);
}
.btn-purple-gradient:hover {
    color: #FFB454;
    opacity: 0.94;
}

/* Modal styling */
.bg-pink-50 {
    background-color: #F5FAFC !important;
    border: 1px solid #D2E5EE !important;
}

.custom-price-slider {
    accent-color: #126782;
    cursor: pointer;
}

.filter-box-cell {
    background-color: #F5FAFC;
    border-color: #D2E5EE !important;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.filter-box-cell:hover {
    border-color: #17BEBB !important;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.08);
}

:deep(.tour-compare-pin) {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #126782;
    color: #FFFFFF;
    border: 2px solid #FFFFFF;
    font-size: 11px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}
</style>
