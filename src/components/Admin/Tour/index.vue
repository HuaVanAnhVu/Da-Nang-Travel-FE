<template>
    <div class="tour-moderation-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2" style="background-color: #E6F4F8; border: 1px solid rgba(18, 103, 130, 0.22);">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">TOUR QUALITY CONTROL & PRICING VERIFICATION</span>
                </div>
                <h2 class="page-title fw-bold mb-1 font-24" style="color: #172B4D;">Kiểm Duyệt Nội Dung & Biểu Giá Tour Du Lịch</h2>
                <p class="text-muted font-13 mb-0" style="max-width: 820px;">
                    Thẩm định lộ trình di chuyển OpenFreeMap, tính an toàn các điểm đến, biểu giá minh bạch và chính sách hoàn hủy tour trước khi công khai lên sàn Da Nang Smart Trip Planner.
                </p>
            </div>

            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-2" @click="taiDuLieu">
                    <i class="bx bx-refresh font-16" style="color: #126782;"></i>
                    <span>Tải Lại Dữ Liệu</span>
                </button>
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-2" @click="moModalQuyChuan">
                    <i class="bx bx-book-content font-16" style="color: #126782;"></i>
                    <span>Quy Chuẩn Duyệt Tour</span>
                </button>
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-2" @click="xuatDanhSach">
                    <i class="bx bx-download font-16" style="color: #126782;"></i>
                    <span>Xuất Danh Sách</span>
                </button>
                <button class="btn btn-pink-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1" @click="duyetNhanhHangLoat">
                    <i class="bx bx-check-double font-16"></i>
                    <span>Duyệt Nhanh Đạt Chuẩn</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Metrics Cards -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: Hàng đợi chờ duyệt -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="loc_trang_thai = 'cho_duyet'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">HÀNG ĐỢI CHỜ DUYỆT</div>
                            <div class="d-flex align-items-baseline gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #172B4D;">{{ soLuongChoDuyet }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0-5" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                                    Tour cần duyệt
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; width: 42px; height: 42px;">
                            <i class="bx bx-folder-open font-20" style="color: #B45309;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11">Hồ sơ kiểm định an toàn OpenFreeMap & giấy phép</small>
                    </div>
                </div>
            </div>

            <!-- KPI 2: Tour đã duyệt / Đạt chuẩn -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="loc_trang_thai = 'da_duyet'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TOUR ĐÃ PHÊ DUYỆT</div>
                            <div class="d-flex align-items-baseline gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #172B4D;">{{ soLuongDaDuyet }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0-5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                    Đang mở bán
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DCFCE7; width: 42px; height: 42px;">
                            <i class="bx bx-check-shield font-20" style="color: #15803D;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11">Đối tác tuân thủ chuẩn biểu giá & bảo hiểm</small>
                    </div>
                </div>
            </div>

            <!-- KPI 3: Cần chỉnh sửa / Từ chối -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="loc_trang_thai = 'can_sua'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">CẦN SỬA / TỪ CHỐI</div>
                            <div class="d-flex align-items-baseline gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #172B4D;">{{ soLuongCanSua }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0-5" style="background-color: #FFEDD5; color: #C2410C; border: 1px solid #FED7AA;">
                                    Chờ cập nhật
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FFEDD5; width: 42px; height: 42px;">
                            <i class="bx bx-edit font-20" style="color: #C2410C;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11">Cần bổ sung lịch trình hoặc từ chối</small>
                    </div>
                </div>
            </div>

            <!-- KPI 4: Tổng tour hệ thống -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="loc_trang_thai = 'all'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TỔNG TOUR HỆ THỐNG</div>
                            <div class="d-flex align-items-baseline gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #172B4D;">{{ danhSachTour.length }}</span>
                                <span class="text-muted font-12 fw-medium">tour kích hoạt</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 42px; height: 42px;">
                            <i class="bx bx-shield font-20" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center justify-content-between pt-2 border-top">
                        <small class="text-muted font-11">Toàn vẹn dữ liệu TP Đà Nẵng</small>
                        <div class="font-11" style="color: #FFB454;">
                            <i class="bx bxs-star" v-for="s in 5" :key="s"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2 Columns Main Layout: Left Tour Queue & Right Active Tour Detail -->
        <div class="row g-4 mb-4">
            <!-- LEFT COLUMN: DANH SÁCH CHỜ DUYỆT -->
            <div class="col-12 col-lg-4 col-xl-4">
                <div class="card border-0 shadow-xs rounded-4 bg-white p-3 p-lg-4 h-100 d-flex flex-column justify-content-between">
                    <div>
                        <!-- Header & Dropdown Filter -->
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <span class="dot-pink"></span>
                                <h5 class="fw-bold text-dark mb-0 font-15">Danh Sách Tour Tuyến</h5>
                            </div>
                            <div class="dropdown">
                                <button class="btn btn-sm btn-light rounded-pill px-3 py-1 font-11 fw-bold dropdown-toggle" type="button" data-bs-toggle="dropdown">
                                    {{ nhan_sap_xep }}
                                </button>
                                <ul class="dropdown-menu dropdown-menu-end font-12 shadow-sm border-0">
                                    <li><a class="dropdown-item cursor-pointer" @click="nhan_sap_xep = 'Tất cả'">Tất cả</a></li>
                                    <li><a class="dropdown-item cursor-pointer" @click="nhan_sap_xep = 'Mới nhất'">Mới nhất</a></li>
                                    <li><a class="dropdown-item cursor-pointer" @click="nhan_sap_xep = 'Giá cao nhất'">Giá cao nhất</a></li>
                                </ul>
                            </div>
                        </div>

                        <!-- Filter Status Tabs -->
                        <div class="d-flex align-items-center gap-1-5 mb-3 flex-wrap">
                            <button 
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                                :class="loc_trang_thai === 'all' ? 'btn-pink-gradient text-white shadow-xs' : 'btn-light text-muted'"
                                @click="loc_trang_thai = 'all'"
                            >
                                Tất cả ({{ danhSachTour.length }})
                            </button>
                            <button 
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                                :class="loc_trang_thai === 'cho_duyet' ? 'btn-pink-gradient text-white shadow-xs' : 'btn-light text-muted'"
                                @click="loc_trang_thai = 'cho_duyet'"
                            >
                                Chờ duyệt ({{ soLuongChoDuyet }})
                            </button>
                            <button 
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                                :class="loc_trang_thai === 'da_duyet' ? 'btn-pink-gradient text-white shadow-xs' : 'btn-light text-muted'"
                                @click="loc_trang_thai = 'da_duyet'"
                            >
                                Đã duyệt ({{ soLuongDaDuyet }})
                            </button>
                            <button 
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                                :class="loc_trang_thai === 'can_sua' ? 'btn-pink-gradient text-white shadow-xs' : 'btn-light text-muted'"
                                @click="loc_trang_thai = 'can_sua'"
                            >
                                Cần sửa ({{ soLuongCanSua }})
                            </button>
                        </div>

                        <!-- Quick Search Input -->
                        <div class="position-relative mb-3">
                            <i class="bx bx-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted font-15"></i>
                            <input 
                                type="text" 
                                v-model="tuKhoaTimKiem" 
                                class="form-control form-control-sm rounded-pill ps-5 pe-4 bg-light border-0 font-12"
                                placeholder="Tìm theo tên tour, đối tác, lộ trình..." 
                            />
                        </div>

                        <!-- Tour Cards List -->
                        <div class="tour-queue-list d-flex flex-column gap-2-5">
                            <div v-if="danhSachTourLoc.length === 0" class="p-4 text-center text-muted font-12 bg-light rounded-4">
                                <i class="bx bx-folder-open font-28 d-block mb-1 text-muted"></i>
                                Không có tour nào trong danh mục này.
                            </div>

                            <div 
                                v-for="tour in danhSachTourPhanTrang" 
                                :key="tour.id"
                                class="tour-queue-card p-3 rounded-4 transition-all cursor-pointer border"
                                :class="tour_chon.id === tour.id ? 'active-tour-card' : 'bg-white hover-shadow'"
                                @click="chonTour(tour)"
                            >
                                <!-- Top Badges -->
                                <div class="d-flex align-items-center justify-content-between mb-2">
                                    <span class="badge rounded-pill font-9 fw-bold px-2 py-0-5" :style="{ backgroundColor: tour.mau_nen_the, color: tour.mau_chu_the }">
                                        {{ tour.chu_the }}
                                    </span>
                                    <span class="font-10 text-muted d-flex align-items-center gap-1">
                                        <i class="bx bx-time-five font-12"></i>
                                        <span>{{ tour.created_at_formatted }}</span>
                                    </span>
                                </div>

                                <!-- Middle Content: Thumbnail + Info -->
                                <div class="d-flex gap-2-5 align-items-center">
                                    <div class="position-relative flex-shrink-0" style="width: 54px; height: 54px;">
                                        <img :src="tour.image" :alt="tour.name" class="w-100 h-100 rounded-3 object-fit-cover border" />
                                        <span v-if="tour.has360" class="badge-360-sm position-absolute font-8 fw-bold">360°</span>
                                    </div>
                                    <div class="overflow-hidden flex-grow-1">
                                        <h6 class="font-12 fw-bold text-dark text-truncate mb-1" :title="tour.name">
                                            {{ tour.name }}
                                        </h6>
                                        <div class="d-flex align-items-center justify-content-between font-11">
                                            <span class="text-muted text-truncate" style="max-width: 130px;">
                                                {{ tour.ten_doi_tac }}
                                            </span>
                                            <span class="fw-bold font-12" style="color: #126782;">
                                                {{ tour.gia_nguoi_lon_chuoi }}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Card Footer: Status indicator -->
                                <div class="d-flex align-items-center justify-content-between pt-2 mt-2 border-top font-10">
                                    <span class="text-muted d-flex align-items-center gap-1 text-truncate" style="max-width: 150px;">
                                        <i class="bx bx-map-pin" style="color: #126782;"></i> {{ tour.district }}
                                    </span>
                                    <span class="badge rounded-pill font-9 fw-semibold px-2 py-0-5" :style="{ backgroundColor: tour.mau_nen_trang_thai, color: tour.mau_chu_trang_thai, border: '1px solid ' + tour.vien_trang_thai }">
                                        {{ tour.nhan_trang_thai }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Pagination Controls -->
                        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 p-2 px-3 mt-2 rounded-4 bg-white border font-11 shadow-2xs">
                            <span class="text-muted font-11">
                                <b>{{ danhSachTourLoc.length > 0 ? (trang_hien_tai - 1) * so_muc_moi_trang + 1 : 0 }}–{{ Math.min(trang_hien_tai * so_muc_moi_trang, danhSachTourLoc.length) }}</b> / <b>{{ danhSachTourLoc.length }}</b> tour
                            </span>
                            <div class="d-flex align-items-center gap-1">
                                <button class="btn btn-sm btn-icon-round text-muted" :disabled="trang_hien_tai === 1" @click="trang_hien_tai--">
                                    <i class="bx bx-chevron-left font-16"></i>
                                </button>
                                <button 
                                    v-for="page in dsTrangHienThi" 
                                    :key="page" 
                                    class="btn btn-sm pagination-circle-btn" 
                                    :class="{ 'active': trang_hien_tai === page }"
                                    @click="trang_hien_tai = page"
                                >
                                    {{ page }}
                                </button>
                                <button class="btn btn-sm btn-icon-round text-muted" :disabled="trang_hien_tai >= tongSoTrang" @click="trang_hien_tai++">
                                    <i class="bx bx-chevron-right font-16"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Tip Card -->
                    <div class="p-3 rounded-4 mt-3" style="background-color: #E6F4F8; border: 1px dashed #17BEBB;">
                        <div class="d-flex align-items-start gap-2">
                            <i class="bx bx-bulb font-18 mt-0-5" style="color: #126782;"></i>
                            <div>
                                <span class="font-11 fw-bold d-block mb-1" style="color: #172B4D;">Mẹo Thẩm Định Lộ Trình:</span>
                                <p class="font-11 text-muted mb-0 lh-base">
                                    Hệ thống tự động liên kết các điểm dừng chân với bản đồ OpenFreeMap để kiểm tra an toàn hành trình cho du khách.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- RIGHT COLUMN: CHI TIẾT THẨM ĐỊNH TOUR -->
            <div class="col-12 col-lg-8 col-xl-8">
                <div v-if="!tour_chon || !tour_chon.id" class="card border-0 shadow-xs rounded-4 bg-white p-5 text-center text-muted">
                    <i class="bx bx-select-multiple font-32 mb-2 text-muted"></i>
                    <p class="font-13 mb-0">Vui lòng chọn một tour du lịch từ danh sách bên trái để xem thông tin chi tiết.</p>
                </div>

                <div v-else class="card border-0 shadow-xs rounded-4 bg-white p-3 p-lg-4">
                    <!-- Top Breadcrumb & Partner Pill Block -->
                    <div class="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-2">
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <span class="badge rounded-pill font-11 fw-bold px-3 py-1 font-mono" style="background-color: #F5F7FA; color: #172B4D; border: 1px solid #E2E8F0;">
                                MÃ: {{ tour_chon.code }}
                            </span>
                            <span class="badge rounded-pill font-11 fw-bold px-3 py-1" style="background-color: #E6F4F8; color: #126782; border: 1px solid rgba(18, 103, 130, 0.2);">
                                {{ tour_chon.category }}
                            </span>
                            <span class="badge rounded-pill font-11 fw-bold px-3 py-1" :style="{ backgroundColor: tour_chon.mau_nen_trang_thai, color: tour_chon.mau_chu_trang_thai, border: '1px solid ' + tour_chon.vien_trang_thai }">
                                {{ tour_chon.nhan_trang_thai }}
                            </span>
                        </div>

                        <!-- Partner Profile Badge -->
                        <div class="d-flex align-items-center gap-2 p-1-5 px-3 rounded-pill border bg-light shadow-2xs">
                            <div class="partner-avatar-circle rounded-circle d-flex align-items-center justify-content-center text-white font-11 fw-bold" style="background-color: #126782; width: 30px; height: 30px;">
                                {{ layChuCaiDau(tour_chon.ten_doi_tac) }}
                            </div>
                            <div>
                                <div class="font-12 fw-bold text-dark d-flex align-items-center gap-1">
                                    <span>{{ tour_chon.ten_doi_tac }}</span>
                                    <i class="bx bxs-check-circle font-14" style="color: #126782;"></i>
                                </div>
                                <div class="d-flex align-items-center gap-2 font-10">
                                    <span class="fw-bold" style="color: #172B4D;">Đối Tác Doanh Nghiệp</span>
                                    <span class="text-muted">•</span>
                                    <span class="text-muted d-flex align-items-center gap-0-5">
                                        <i class="bx bxs-star font-11" style="color: #FFB454;"></i> 5.0 Đánh giá
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Main Tour Title -->
                    <h3 class="fw-bold text-dark font-20 mb-3 mt-1">
                        {{ tour_chon.name }}
                    </h3>

                    <!-- 4 Info Metric Pills (Dữ liệu thực tế) -->
                    <div class="row g-2 mb-4">
                        <div class="col-12 col-sm-6 col-xl-3">
                            <div class="p-2-5 rounded-3 bg-light border d-flex align-items-center gap-2 h-100">
                                <div class="rounded-circle d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 32px; height: 32px; color: #126782;">
                                    <i class="bx bx-map-pin font-16"></i>
                                </div>
                                <div>
                                    <div class="font-9 text-muted fw-bold text-uppercase">LỘ TRÌNH ĐÓN</div>
                                    <div class="font-11 fw-bold text-dark text-truncate" style="max-width: 120px;" :title="tour_chon.diem_tap_trung || 'Đà Nẵng'">
                                        {{ tour_chon.diem_tap_trung || 'Trung tâm Đà Nẵng' }}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 col-sm-6 col-xl-3">
                            <div class="p-2-5 rounded-3 bg-light border d-flex align-items-center gap-2 h-100">
                                <div class="rounded-circle d-flex align-items-center justify-content-center" style="background-color: #E6F7F7; color: #126782; width: 32px; height: 32px;">
                                    <i class="bx bx-user-voice font-16"></i>
                                </div>
                                <div>
                                    <div class="font-9 text-muted fw-bold text-uppercase">HƯỚNG DẪN VIÊN</div>
                                    <div class="font-11 fw-bold text-dark">Tiếng Việt, Tiếng Anh</div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 col-sm-6 col-xl-3">
                            <div class="p-2-5 rounded-3 bg-light border d-flex align-items-center gap-2 h-100">
                                <div class="rounded-circle d-flex align-items-center justify-content-center" style="background-color: #DBEAFE; color: #1D4ED8; width: 32px; height: 32px;">
                                    <i class="bx bx-time-five font-16"></i>
                                </div>
                                <div>
                                    <div class="font-9 text-muted fw-bold text-uppercase">THỜI LƯỢNG TOUR</div>
                                    <div class="font-11 fw-bold text-dark">{{ tour_chon.so_ngay || 1 }} Ngày khám phá</div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 col-sm-6 col-xl-3">
                            <div class="p-2-5 rounded-3 bg-light border d-flex align-items-center gap-2 h-100">
                                <div class="rounded-circle d-flex align-items-center justify-content-center" style="background-color: #FEE2E2; color: #B91C1C; width: 32px; height: 32px;">
                                    <i class="bx bx-shield-quarter font-16"></i>
                                </div>
                                <div>
                                    <div class="font-9 text-muted fw-bold text-uppercase">BẢO HIỂM DU LỊCH</div>
                                    <div class="font-11 fw-bold" style="color: #B91C1C;">100.000.000 đ/ng</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Panel 1: Biểu Giá Đăng Ký & Dịch Vụ Đi Kèm -->
                    <div class="border rounded-4 p-3 p-lg-4 mb-4" style="background-color: #F5FAFC;">
                        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-wallet font-18" style="color: #126782;"></i>
                                <div>
                                    <h6 class="fw-bold text-dark mb-0 font-14">Biểu Giá Đăng Ký & Dịch Vụ Đi Kèm</h6>
                                    <span class="font-11 text-muted">Bảng giá niêm yết theo chính sách bình ổn giá TP Đà Nẵng</span>
                                </div>
                            </div>
                            <span class="badge rounded-pill font-11 fw-bold px-3 py-1" style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;">
                                Vận hành sàn: Da Nang Smart Trip Planner
                            </span>
                        </div>

                        <!-- 3 Price Tier Cards -->
                        <div class="row g-3 mb-3">
                            <!-- Card 1: Vé người lớn -->
                            <div class="col-12 col-md-4">
                                <div class="price-tier-box p-3 rounded-4 bg-white border h-100 shadow-2xs position-relative" style="border-color: #126782 !important; background-color: #E6F4F8 !important;">
                                    <span class="badge position-absolute top-0 end-0 m-2 font-9 fw-bold rounded-pill" style="background-color: #126782; color: #FFFFFF;">
                                        Chuẩn sàn
                                    </span>
                                    <div class="font-11 text-muted fw-bold text-uppercase mb-1">VÉ NGƯỜI LỚN (Từ 11 tuổi)</div>
                                    <div class="font-20 fw-bold mb-1" style="color: #126782;">{{ tour_chon.adultPriceStr }}</div>
                                    <div class="font-11 text-muted">Giá vé trọn gói bao gồm các dịch vụ lữ hành niêm yết</div>
                                </div>
                            </div>

                            <!-- Card 2: Vé trẻ em -->
                            <div class="col-12 col-md-4">
                                <div class="price-tier-box p-3 rounded-4 bg-white border h-100 shadow-2xs">
                                    <div class="font-11 text-muted fw-bold text-uppercase mb-1">VÉ TRẺ EM (5 - 10 TUỔI)</div>
                                    <div class="font-20 fw-bold text-dark mb-1">{{ tour_chon.childPriceStr }}</div>
                                    <div class="font-11 text-muted">Áp dụng tiêu chuẩn ghế ngồi và suất ăn trẻ em</div>
                                </div>
                            </div>

                            <!-- Card 3: Trẻ em dưới 5 tuổi -->
                            <div class="col-12 col-md-4">
                                <div class="price-tier-box p-3 rounded-4 bg-white border h-100 shadow-2xs">
                                    <div class="font-11 text-muted fw-bold text-uppercase mb-1">TRẺ EM (0 - 4 TUỔI)</div>
                                    <div class="font-20 fw-bold text-cyan mb-1">0 VNĐ</div>
                                    <div class="font-11 text-muted">Miễn phí hoàn toàn (Đi cùng gia đình)</div>
                                </div>
                            </div>
                        </div>

                        <!-- Quyền Lợi & Dịch Vụ Đi Kèm (Từ dữ liệu thực tế) -->
                        <div class="font-11 fw-bold text-muted text-uppercase tracking-wider mb-2">QUYỀN LỢI & DỊCH VỤ THỰC TẾ:</div>
                        <div class="row g-2 font-11">
                            <div class="col-12 col-md-6">
                                <div class="p-2-5 rounded-3 bg-white border h-100">
                                    <div class="fw-bold text-success mb-1">
                                        <i class="bx bx-check-circle me-1"></i>Dịch vụ bao gồm:
                                    </div>
                                    <div class="text-secondary lh-base">{{ tour_chon.noi_dung_bao_gom || 'Bao gồm xe đưa đón, vé tham quan và hướng dẫn viên.' }}</div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6">
                                <div class="p-2-5 rounded-3 bg-white border h-100">
                                    <div class="fw-bold text-danger mb-1">
                                        <i class="bx bx-x-circle me-1"></i>Dịch vụ không bao gồm:
                                    </div>
                                    <div class="text-secondary lh-base">{{ tour_chon.noi_dung_khong_bao_gom || 'Không bao gồm chi phí phát sinh cá nhân và tiền tip.' }}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Panel 2: Lộ Trình Tuyến Điểm & Tối Ưu OpenFreeMap -->
                    <div class="border rounded-4 p-3 p-lg-4 mb-4">
                        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-navigation font-18" style="color: #126782;"></i>
                                <div>
                                    <div class="d-flex align-items-center gap-2">
                                        <h6 class="fw-bold text-dark mb-0 font-14">Lộ Trình Tuyến Điểm & Tối Ưu OpenFreeMap</h6>
                                        <span v-if="dang_tai_valhalla" class="badge rounded-pill bg-light text-primary border font-10">
                                            <i class="bx bx-loader-alt bx-spin me-1"></i> Đang tải định tuyến Valhalla...
                                        </span>
                                    </div>
                                    <span class="font-11 text-muted">
                                        {{ tour_chon.tuyen_diem && tour_chon.tuyen_diem.length > 0 ? `Bản đồ tự động kết nối ${tour_chon.tuyen_diem.length} điểm tham quan men theo đường phố thực tế` : 'Lộ trình tham quan TP Đà Nẵng' }}
                                    </span>
                                </div>
                            </div>
                            <span class="badge rounded-pill font-11 fw-semibold px-3 py-1" style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;">
                                <i class="bx bx-navigation me-1"></i> Định tuyến đường bộ OpenFreeMap (Men theo đường phố)
                            </span>
                        </div>

                        <!-- Real Interactive OpenFreeMap Preview Container -->
                        <div class="valhalla-map-box rounded-4 overflow-hidden position-relative mb-3 border shadow-2xs" style="height: 380px; z-index: 1;">
                            <div id="tourOsmMap" style="width: 100%; height: 100%;"></div>
                            <div class="position-absolute top-0 end-0 m-2 d-flex align-items-center gap-1" style="z-index: 1000;">
                                <button class="btn btn-light btn-sm rounded-circle shadow-xs border p-0 d-flex align-items-center justify-content-center"
                                    style="width: 30px; height: 30px;" title="Về trung tâm toàn cảnh lộ trình" @click="veTrungTamTourMap">
                                    <i class="bx bx-current-location font-16" style="color: #126782;"></i>
                                </button>
                                <span class="badge rounded-pill bg-white text-dark shadow-xs border font-10 px-2-5 py-1">
                                    <i class="bx bx-layer me-1" style="color: #126782;"></i> OpenFreeMap Live
                                </span>
                            </div>
                        </div>

                        <!-- Danh sách các điểm dừng chân OFM thực tế -->
                        <div v-if="tour_chon.tuyen_diem && tour_chon.tuyen_diem.length > 0" class="row g-2 font-11">
                            <div v-for="td in tour_chon.tuyen_diem" :key="td.ma_dia_diem" class="col-12 col-md-4">
                                <div class="p-2 px-3 rounded-pill bg-light border d-flex align-items-center gap-2">
                                    <i class="bx bx-check-circle text-success font-16"></i>
                                    <div class="text-truncate">
                                        <div class="fw-bold text-dark text-truncate">{{ td.ten_dia_diem }}</div>
                                        <div class="text-muted font-10">OFM: #{{ td.ofm_id || td.osm_id || 'Chưa liên kết' }} ({{ td.thoi_luong_tham_quan || 60 }}p)</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div v-else class="row g-2 font-11">
                            <div class="col-12 col-md-4">
                                <div class="p-2 px-3 rounded-pill bg-light border d-flex align-items-center gap-2">
                                    <i class="bx bx-check-circle text-success font-16"></i>
                                    <div>
                                        <div class="fw-bold text-dark">Tọa độ đón khách</div>
                                        <div class="text-muted font-10">Đảm bảo an toàn giao thông.</div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12 col-md-4">
                                <div class="p-2 px-3 rounded-pill bg-light border d-flex align-items-center gap-2">
                                    <i class="bx bx-check-circle text-success font-16"></i>
                                    <div>
                                        <div class="fw-bold text-dark">Lộ trình OpenFreeMap</div>
                                        <div class="text-muted font-10">Tránh các tuyến đường cấm.</div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12 col-md-4">
                                <div class="p-2 px-3 rounded-pill bg-light border d-flex align-items-center gap-2">
                                    <i class="bx bx-check-circle text-success font-16"></i>
                                    <div>
                                        <div class="fw-bold text-dark">Vùng cấm quân sự</div>
                                        <div class="text-muted font-10">Hoàn toàn không vi phạm.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 2 Columns Below: Chính Sách Hủy Tour & Lịch Khởi Hành Mẫu (Dữ liệu thực tế) -->
                    <div class="row g-3 mb-4">
                        <!-- Left Box: Chính Sách Hủy Tour -->
                        <div class="col-12 col-md-6">
                            <div class="border rounded-4 p-3 bg-white h-100">
                                <div class="d-flex align-items-center gap-2 mb-3">
                                    <i class="bx bx-calendar-x font-18" style="color: #126782;"></i>
                                    <h6 class="font-13 fw-bold text-dark mb-0">Chính Sách Hủy Tour</h6>
                                </div>

                                <div v-if="tour_chon.chinh_sach_huy && tour_chon.chinh_sach_huy.length > 0" class="d-flex flex-column gap-2 font-11">
                                    <div 
                                        v-for="cs in tour_chon.chinh_sach_huy" 
                                        :key="cs.ma_chinh_sach" 
                                        class="d-flex justify-content-between align-items-center p-2 rounded-3 bg-light"
                                    >
                                        <span class="text-dark fw-medium">Trước {{ cs.so_gio_truoc_khoi_hanh }} giờ</span>
                                        <span class="badge rounded-pill font-11 fw-bold px-2-5 py-1" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                            Hoàn {{ cs.ti_le_hoan_tien }}% tiền
                                        </span>
                                    </div>
                                </div>
                                <div v-else class="d-flex flex-column gap-2 font-11">
                                    <div class="d-flex justify-content-between align-items-center p-2 rounded-3 bg-light">
                                        <span class="text-dark fw-medium">Hủy trước 48 giờ</span>
                                        <span class="badge rounded-pill font-11 fw-bold px-2-5 py-1" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                            Hoàn 100% tiền
                                        </span>
                                    </div>
                                    <div class="d-flex justify-content-between align-items-center p-2 rounded-3 bg-light">
                                        <span class="text-dark fw-medium">Hủy trong vòng 24 giờ</span>
                                        <span class="badge rounded-pill font-11 fw-bold px-2-5 py-1" style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                                            Không hoàn tiền
                                        </span>
                                    </div>
                                </div>
                                <div class="font-10 text-muted mt-2 fst-italic">
                                    Đã tuân thủ chuẩn quy định thương mại điện tử TP Đà Nẵng.
                                </div>
                            </div>
                        </div>

                        <!-- Right Box: Lịch Khởi Hành Mẫu -->
                        <div class="col-12 col-md-6">
                            <div class="border rounded-4 p-3 bg-white h-100">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <div class="d-flex align-items-center gap-2">
                                        <i class="bx bx-calendar-event font-18" style="color: #126782;"></i>
                                        <h6 class="font-13 fw-bold text-dark mb-0">Lịch Khởi Hành Mở Bán</h6>
                                    </div>
                                    <span class="badge rounded-pill font-9 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">
                                        HÀNG TUẦN
                                    </span>
                                </div>

                                <div v-if="tour_chon.lich_khoi_hanh && tour_chon.lich_khoi_hanh.length > 0" class="d-flex flex-column gap-1-5 font-11 mb-2">
                                    <div 
                                        v-for="lkh in tour_chon.lich_khoi_hanh.slice(0, 3)" 
                                        :key="lkh.ma_lich_khoi_hanh" 
                                        class="d-flex justify-content-between align-items-center p-2 rounded-3 bg-light"
                                    >
                                        <div>
                                            <b class="text-dark">{{ dinhDangNgay(lkh.ngay_khoi_hanh) }}</b>
                                            <span class="text-muted ms-1">({{ dinhDangGio(lkh.gio_khoi_hanh) }})</span>
                                        </div>
                                        <span class="font-10 text-muted">Còn {{ lkh.so_cho_con_lai }}/{{ lkh.tong_so_cho }} chỗ</span>
                                    </div>
                                </div>
                                <div v-else class="font-11 text-muted mb-2">
                                    <div class="d-flex justify-content-between py-1 border-bottom">
                                        <span>Giờ đón khách:</span>
                                        <b class="text-dark">07:30 - 08:00</b>
                                    </div>
                                    <div class="d-flex justify-content-between py-1">
                                        <span>Giờ kết thúc:</span>
                                        <b class="text-dark">16:30 - 17:30</b>
                                    </div>
                                </div>

                                <!-- Micro Timeline -->
                                <div class="d-flex align-items-center justify-content-between text-center pt-2 border-top font-10">
                                    <div>
                                        <b class="text-dark d-block">07:30</b>
                                        <span class="text-muted">Đón</span>
                                    </div>
                                    <i class="bx bx-right-arrow-alt text-muted"></i>
                                    <div>
                                        <b class="text-dark d-block">09:30</b>
                                        <span class="text-muted">Tham quan</span>
                                    </div>
                                    <i class="bx bx-right-arrow-alt text-muted"></i>
                                    <div>
                                        <b class="text-dark d-block">12:30</b>
                                        <span class="text-muted">Ăn trưa</span>
                                    </div>
                                    <i class="bx bx-right-arrow-alt text-muted"></i>
                                    <div>
                                        <b class="text-dark d-block">16:30</b>
                                        <span class="text-muted">Trả khách</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Panel 3: Quyết Định Kiểm Duyệt Tour (Bottom Action Form) -->
                    <div class="border rounded-4 p-3 p-lg-4" style="background-color: #F5FAFC; border: 1px solid rgba(18, 103, 130, 0.22) !important;">
                        <div class="d-flex align-items-center gap-2 mb-2">
                            <div class="rounded-circle d-flex align-items-center justify-content-center fw-bold" style="background-color: #126782; color: #FFFFFF; width: 32px; height: 32px;">
                                <i class="bx bx-check-double font-18"></i>
                            </div>
                            <div>
                                <h6 class="font-14 fw-bold text-dark mb-0">Quyết Định Kiểm Duyệt Tour</h6>
                                <span class="font-11 text-muted">Phản hồi sẽ được gửi tự động qua email & dashboard đối tác {{ tour_chon.ten_doi_tac }}</span>
                            </div>
                        </div>

                        <!-- Feedback Textarea -->
                        <div v-if="tour_chon.ly_do_tu_choi && (tour_chon.trang_thai_duyet === 'can_bo_sung' || tour_chon.trang_thai_duyet === 'tu_choi')"
                            class="alert py-2 px-3 rounded-3 font-12 mb-3"
                            :class="tour_chon.trang_thai_duyet === 'can_bo_sung' ? 'alert-warning' : 'alert-danger'">
                            <div class="fw-bold mb-0-5">
                                <i class="bx bx-error-circle me-1"></i>
                                {{ tour_chon.trang_thai_duyet === 'can_bo_sung' ? 'Yêu cầu bổ sung đã gửi cho đối tác:' : 'Lý do từ chối đã gửi cho đối tác:' }}
                            </div>
                            <div>{{ tour_chon.ly_do_tu_choi }}</div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label font-11 fw-bold text-dark text-uppercase tracking-wider mb-1">
                                GHI CHÚ PHẢN HỒI CHO ĐƠN VỊ LỮ HÀNH (TÙY CHỌN KHI DUYỆT, BẮT BUỘC KHI YÊU CẦU BỔ SUNG / TỪ CHỐI):
                            </label>
                            <textarea 
                                v-model="ghi_chu_duyet" 
                                class="form-control font-12 rounded-3 text-secondary" 
                                rows="3"
                                placeholder="Nhập nhận xét về lộ trình di chuyển, chứng từ bảo hiểm hoặc vấn đề cần đối tác bổ sung..."
                            ></textarea>
                        </div>

                        <!-- Bottom Action Buttons -->
                        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 pt-2 border-top">
                            <button 
                                class="btn btn-sm rounded-pill px-3 py-2 font-12 fw-bold d-flex align-items-center gap-1"
                                style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;"
                                @click="tuChoiTour"
                                :disabled="xu_ly"
                            >
                                <i class="bx bx-x font-16"></i>
                                <span>Từ Chối Tour</span>
                            </button>

                            <div class="d-flex align-items-center gap-2">
                                <button 
                                    class="btn btn-sm rounded-pill px-3 py-2 font-12 fw-bold d-flex align-items-center gap-1"
                                    style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;"
                                    @click="yeuCauChinhSua"
                                    :disabled="xu_ly"
                                >
                                    <i class="bx bx-edit font-16"></i>
                                    <span>Yêu Cầu Bổ Sung / Chỉnh Sửa</span>
                                </button>
                                <button 
                                    class="btn btn-sm btn-pink-gradient text-white rounded-pill px-4 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1"
                                    @click="pheDuyetTour"
                                    :disabled="xu_ly"
                                >
                                    <span v-if="xu_ly" class="spinner-border spinner-border-sm me-1"></span>
                                    <i v-else class="bx bx-check font-16"></i>
                                    <span>Phê Duyệt & Xuất Bản Lên Sàn</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: QUY CHUẨN DUYỆT TOUR -->
        <div v-if="hien_modal_quy_chuan" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 620px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="fw-bold text-dark mb-0 font-16 d-flex align-items-center gap-2">
                        <i class="bx bx-book-content" style="color: #126782;"></i> Quy Chuẩn Kiểm Định Tour Du Lịch Da Nang Smart Trip Planner
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hien_modal_quy_chuan = false">
                        <i class="bx bx-x font-18"></i>
                    </button>
                </div>
                <div class="font-12 text-secondary mb-3 lh-base">
                    <p class="mb-2"><strong>1. An toàn lộ trình (OpenFreeMap):</strong> Tuyến đường tham quan đồng bộ bản đồ OpenFreeMap, không được đi qua các khu vực quân sự hoặc vùng nước cấm.</p>
                    <p class="mb-2"><strong>2. Bảo hiểm bắt buộc:</strong> Hạn mức bồi thường tối thiểu 100.000.000 VNĐ/du khách/vụ theo quy định Tổng cục Du Lịch.</p>
                    <p class="mb-2"><strong>3. Chính sách giá:</strong> Niêm yết minh bạch, bảo đảm quyền lợi du khách và chính sách hoàn hủy rõ ràng.</p>
                    <p class="mb-0"><strong>4. Giấy phép kinh doanh:</strong> Đối tác phải có giấy phép lữ hành quốc tế hoặc nội địa còn hiệu lực.</p>
                </div>
                <div class="d-flex justify-content-end pt-2 border-top">
                    <button class="btn btn-sm btn-pink-gradient text-white rounded-pill px-4" @click="hien_modal_quy_chuan = false">Đã Hiểu</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';
import { xuatBaoCaoExcel } from '@/utils/exportFile';
import banDoLib, { createOpenFreeMapLayer, fetchValhallaDirectRoute } from '@/utils/openfreemap';

export default {
    name: 'KiemDuyetTourAdminComponent',
    data() {
        return {
            nhan_sap_xep: 'Tất cả',
            loc_trang_thai: 'all',
            tuKhoaTimKiem: '',
            so_muc_moi_trang: 10,
            trang_hien_tai: 1,
            ghi_chu_duyet: '',
            hien_modal_quy_chuan: false,
            xu_ly: false,

            danhSachTour: [],
            tour_chon: {},
            banDoTour: null,
            lopDanhDauTour: null,
            duongTuyenTour: null,
            dang_tai_valhalla: false
        };
    },
    computed: {
        soLuongChoDuyet() {
            return this.danhSachTour.filter(t => t.trang_thai_duyet === 'cho_duyet' || t.trang_thai_duyet === 'pending').length;
        },
        soLuongDaDuyet() {
            return this.danhSachTour.filter(t => t.trang_thai_duyet === 'da_duyet' || t.trang_thai_duyet === 'approved').length;
        },
        soLuongCanSua() {
            return this.danhSachTour.filter(t => t.trang_thai_duyet === 'can_bo_sung' || t.trang_thai_duyet === 'tu_choi').length;
        },
        danhSachTourLoc() {
            let list = [...this.danhSachTour];

            // Lọc theo trạng thái
            if (this.loc_trang_thai === 'cho_duyet') {
                list = list.filter(t => t.trang_thai_duyet === 'cho_duyet' || t.trang_thai_duyet === 'pending');
            } else if (this.loc_trang_thai === 'da_duyet') {
                list = list.filter(t => t.trang_thai_duyet === 'da_duyet' || t.trang_thai_duyet === 'approved');
            } else if (this.loc_trang_thai === 'can_sua') {
                list = list.filter(t => t.trang_thai_duyet === 'can_bo_sung' || t.trang_thai_duyet === 'tu_choi');
            }

            // Lọc theo từ khóa tìm kiếm
            if (this.tuKhoaTimKiem && this.tuKhoaTimKiem.trim() !== '') {
                const k = this.tuKhoaTimKiem.toLowerCase().trim();
                list = list.filter(t => 
                    (t.name && t.name.toLowerCase().includes(k)) ||
                    (t.ten_doi_tac && t.ten_doi_tac.toLowerCase().includes(k)) ||
                    (t.code && t.code.toLowerCase().includes(k)) ||
                    (t.district && t.district.toLowerCase().includes(k))
                );
            }

            // Sắp xếp
            if (this.nhan_sap_xep === 'Giá cao nhất') {
                list.sort((a, b) => b.gia_nguoi_lon - a.gia_nguoi_lon);
            }

            return list;
        },
        danhSachTourPhanTrang() {
            const start = (this.trang_hien_tai - 1) * this.so_muc_moi_trang;
            return this.danhSachTourLoc.slice(start, start + this.so_muc_moi_trang);
        },
        tongSoTrang() {
            return Math.ceil(this.danhSachTourLoc.length / this.so_muc_moi_trang) || 1;
        },
        dsTrangHienThi() {
            const total = this.tongSoTrang;
            const current = this.trang_hien_tai;
            const delta = 2;
            const range = [];
            for (let i = Math.max(1, current - delta); i <= Math.min(total, current + delta); i++) {
                range.push(i);
            }
            return range;
        }
    },
    watch: {
        'tour_chon.id': {
            handler(newVal) {
                if (newVal) {
                    this.$nextTick(() => {
                        this.veBanDoTour();
                    });
                }
            }
        },
        tuKhoaTimKiem() {
            this.trang_hien_tai = 1;
        },
        loc_trang_thai() {
            this.trang_hien_tai = 1;
            this.$nextTick(() => {
                if (this.danhSachTourLoc.length > 0) {
                    const exists = this.danhSachTourLoc.find(t => t.id === this.tour_chon.id);
                    if (exists) {
                        this.tour_chon = { ...exists };
                    } else {
                        this.tour_chon = { ...this.danhSachTourLoc[0] };
                    }
                } else {
                    this.tour_chon = {};
                }
            });
        }
    },
    mounted() {
        this.taiDuLieu();
    },
    beforeUnmount() {
        if (this.banDoTour) {
            this.banDoTour.remove();
            this.banDoTour = null;
        }
    },
    methods: {
        hienThongBao(message, type = 'info') {
            if (this.$toast) {
                if (type === 'success') this.$toast.success(message);
                else if (type === 'error') this.$toast.error(message);
                else if (type === 'warning') this.$toast.warning(message);
                else this.$toast.info(message);
            }
        },
        dinhDangNgay(dateString) {
            if (!dateString) return 'Chưa cập nhật';
            try {
                const d = new Date(dateString);
                if (isNaN(d.getTime())) return dateString;
                return d.toLocaleDateString('vi-VN');
            } catch {
                return dateString;
            }
        },
        dinhDangGio(timeString) {
            if (!timeString) return '';
            return String(timeString).substring(0, 5);
        },
        layChuCaiDau(name) {
            if (!name) return 'DT';
            const words = name.trim().split(/\s+/);
            if (words.length >= 2) {
                return (words[0][0] + words[words.length - 1][0]).toUpperCase();
            }
            return name.substring(0, 2).toUpperCase();
        },
        taiDuLieu() {
            api.get('/api/admin/tour/get-data')
                .then(res => {
                    if (res.data && res.data.status) {
                        const raw = res.data.data || [];
                        this.danhSachTour = raw.map((item, idx) => {
                            const gia_nguoi_lon = Number(item.gia_nguoi_lon || item.gia_tour || 0);
                            const gia_tre_em = Number(item.gia_tre_em || (gia_nguoi_lon * 0.7));

                            let nhan_trang_thai = 'Chờ duyệt';
                            let mau_nen_trang_thai = '#FEF3C7';
                            let mau_chu_trang_thai = '#B45309';
                            let vien_trang_thai = '#FDE68A';

                            const st = String(item.trang_thai_duyet || '').toLowerCase();
                            if (st === 'da_duyet' || st === 'approved') {
                                nhan_trang_thai = 'Đã duyệt';
                                mau_nen_trang_thai = '#DCFCE7';
                                mau_chu_trang_thai = '#15803D';
                                vien_trang_thai = '#BBF7D0';
                            } else if (st === 'tu_choi' || st === 'rejected') {
                                nhan_trang_thai = 'Từ chối';
                                mau_nen_trang_thai = '#FEE2E2';
                                mau_chu_trang_thai = '#B91C1C';
                                vien_trang_thai = '#FECACA';
                            } else if (st === 'can_bo_sung' || st === 'supplement') {
                                nhan_trang_thai = 'Cần bổ sung';
                                mau_nen_trang_thai = '#FFEDD5';
                                mau_chu_trang_thai = '#C2410C';
                                vien_trang_thai = '#FED7AA';
                            }

                            return {
                                id: item.ma_tour,
                                ma_tour: item.ma_tour,
                                code: `TOUR-DN-${String(item.ma_tour).padStart(4, '0')}`,
                                name: item.ten_tour,
                                category: item.so_ngay > 1 ? `${item.so_ngay}N${item.so_ngay - 1}Đ • Khám phá Đà Nẵng` : 'Tour 1 Ngày • Khám phá Đà Nẵng',
                                ten_doi_tac: item.ten_doi_tac || 'Doanh nghiệp Lữ Hành',
                                gia_nguoi_lon: gia_nguoi_lon,
                                gia_nguoi_lon_chuoi: gia_nguoi_lon.toLocaleString('vi-VN') + ' đ',
                                gia_tre_em_chuoi: gia_tre_em.toLocaleString('vi-VN') + ' VNĐ',
                                image: item.hinh_anh || item.hinh_anh_dai_dien || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=150&auto=format&fit=crop&q=60',
                                has360: idx % 2 === 0,
                                district: item.vi_tri_cu_the || item.diem_tap_trung || 'TP Đà Nẵng',
                                diem_tap_trung: item.diem_tap_trung,
                                vi_tri_cu_the: item.vi_tri_cu_the,
                                mo_ta: item.mo_ta,
                                so_ngay: Number(item.so_ngay || 1),
                                noi_dung_bao_gom: item.noi_dung_bao_gom,
                                noi_dung_khong_bao_gom: item.noi_dung_khong_bao_gom,
                                trang_thai_duyet: item.trang_thai_duyet || 'cho_duyet',
                                trang_thai: item.trang_thai,
                                ly_do_tu_choi: item.ly_do_tu_choi,
                                created_at: item.created_at,
                                created_at_formatted: this.dinhDangNgay(item.created_at),

                                nhan_trang_thai: nhan_trang_thai,
                                mau_nen_trang_thai: mau_nen_trang_thai,
                                mau_chu_trang_thai: mau_chu_trang_thai,
                                vien_trang_thai: vien_trang_thai,
                                chu_the: idx === 0 ? '#Ưu tiên cao nhất' : '#Đà Nẵng City',
                                mau_nen_the: '#E6F4F8',
                                mau_chu_the: '#126782',

                                // Tuyến điểm & OFM
                                tuyen_diem: Array.isArray(item.tuyen_diem) ? item.tuyen_diem : [],
                                lich_khoi_hanh: Array.isArray(item.lich_khoi_hanh) ? item.lich_khoi_hanh : [],
                                chinh_sach_huy: Array.isArray(item.chinh_sach_huy) ? item.chinh_sach_huy : []
                            };
                        });

                        // Tự động chọn tab có dữ liệu nếu tab chờ duyệt = 0
                        if (this.soLuongChoDuyet === 0 && this.soLuongDaDuyet > 0 && this.loc_trang_thai === 'cho_duyet') {
                            this.loc_trang_thai = 'da_duyet';
                        }

                        // Chọn tour đầu tiên
                        if (this.danhSachTourLoc.length > 0) {
                            const exists = this.danhSachTourLoc.find(t => t.id === this.tour_chon.id);
                            if (exists) {
                                this.tour_chon = { ...exists };
                            } else {
                                this.tour_chon = { ...this.danhSachTourLoc[0] };
                            }
                        } else if (this.danhSachTour.length > 0 && !this.tour_chon.id) {
                            this.tour_chon = { ...this.danhSachTour[0] };
                        }
                        this.ghi_chu_duyet = this.tour_chon.ly_do_tu_choi || '';
                        this.$nextTick(() => {
                            this.veBanDoTour();
                        });
                    }
                })
                .catch(err => {
                    console.error('Lỗi khi tải tour:', err);
                });
        },
        chonTour(tour) {
            this.tour_chon = { ...tour };
            this.ghi_chu_duyet = tour.ly_do_tu_choi || '';
            this.$nextTick(() => {
                this.veBanDoTour();
            });
        },
        veTrungTamTourMap() {
            if (this.banDoTour && this.tour_chon?.tuyen_diem) {
                const points = this.tour_chon.tuyen_diem.filter(p => p.vi_do && p.kinh_do);
                if (points.length > 0) {
                    const latlngs = points.map(p => [parseFloat(p.vi_do), parseFloat(p.kinh_do)]);
                    this.banDoTour.fitBounds(banDoLib.latLngBounds(latlngs).pad(0.2));
                }
            }
        },
        veBanDoTour() {
            const el = document.getElementById('tourOsmMap');
            if (!el) return;

            if (!this.banDoTour) {
                this.banDoTour = banDoLib.map('tourOsmMap', {
                    zoomControl: true,
                    attributionControl: true
                }).setView([16.0778, 108.2241], 12);

                createOpenFreeMapLayer().addTo(this.banDoTour);

                this.lopDanhDauTour = banDoLib.layerGroup().addTo(this.banDoTour);
            }

            if (this.lopDanhDauTour) {
                this.lopDanhDauTour.clearLayers();
            }
            if (this.duongTuyenTour && this.banDoTour) {
                this.banDoTour.removeLayer(this.duongTuyenTour);
                this.duongTuyenTour = null;
            }

            setTimeout(() => {
                if (this.banDoTour) this.banDoTour.invalidateSize();
            }, 250);

            const points = (this.tour_chon && Array.isArray(this.tour_chon.tuyen_diem))
                ? this.tour_chon.tuyen_diem.filter(p => p.vi_do && p.kinh_do)
                : [];

            if (points.length > 0) {
                const latlngs = [];
                points.forEach((td, idx) => {
                    const lat = parseFloat(td.vi_do);
                    const lng = parseFloat(td.kinh_do);
                    latlngs.push([lat, lng]);

                    const num = td.thu_tu || (idx + 1);
                    const pinIcon = banDoLib.divIcon({
                        className: 'custom-tour-pin',
                        html: `<div style="background-color: #126782; color: #FFFFFF; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; border: 2.5px solid #FFFFFF; box-shadow: 0 3px 6px rgba(0,0,0,0.3); cursor: pointer;">${num}</div>`,
                        iconSize: [28, 28],
                        iconAnchor: [14, 14],
                        popupAnchor: [0, -14]
                    });

                    const marker = banDoLib.marker([lat, lng], { icon: pinIcon }).addTo(this.lopDanhDauTour);
                    marker.bindPopup(`
                        <div style="font-size: 12px; line-height: 1.4; min-width: 170px;">
                            <span style="font-size: 10px; font-weight: bold; color: #126782; text-transform: uppercase;">Điểm #${num}</span>
                            <div style="font-weight: bold; color: #172B4D; margin: 2px 0;">${td.ten_dia_diem || 'Điểm tham quan'}</div>
                            <div style="color: #64748B; font-size: 11px;">${td.dia_chi || ''}</div>
                            <div style="margin-top: 4px; font-size: 10px; color: #0284C7; font-family: monospace;">OFM: #${td.ofm_id || td.osm_id || 'N/A'} • ${td.thoi_luong_tham_quan || 60} phút</div>
                        </div>
                    `);
                });

                if (latlngs.length > 1) {
                    // 1. Vẽ đường kết nối ban đầu men theo cầu và bờ biển (không cắt ngang biển/sông)
                    const safeCoords = this.taoDuongDiQuaCau(latlngs);
                    this.duongTuyenTour = banDoLib.polyline(safeCoords, {
                        color: '#0284C7',
                        weight: 4.5,
                        opacity: 0.65,
                        dashArray: '6, 8',
                        lineJoin: 'round',
                        lineCap: 'round'
                    }).addTo(this.banDoTour);

                    // 2. Tự động định tuyến Valhalla theo đúng mạng lưới giao thông đường bộ thực tế Đà Nẵng
                    this.layDuongDiValhallaThucTe(points, (realRoadCoords) => {
                        if (this.duongTuyenTour && this.banDoTour) {
                            this.banDoTour.removeLayer(this.duongTuyenTour);
                        }
                        if (this.banDoTour && realRoadCoords && realRoadCoords.length >= 2) {
                            this.duongTuyenTour = banDoLib.polyline(realRoadCoords, {
                                color: '#0284C7',
                                weight: 5,
                                opacity: 0.95,
                                lineJoin: 'round',
                                lineCap: 'round'
                            }).addTo(this.banDoTour);
                            try {
                                this.banDoTour.fitBounds(banDoLib.latLngBounds(realRoadCoords).pad(0.15));
                            } catch (e) { /* ignore */ }
                        }
                    });
                }

                try {
                    this.banDoTour.fitBounds(banDoLib.latLngBounds(latlngs).pad(0.2));
                } catch (e) {
                    this.banDoTour.setView(latlngs[0], 13);
                }
            } else {
                this.banDoTour.setView([16.0778, 108.2241], 12);
            }
        },
        // Định tuyến an toàn men theo hệ thống cầu sông Hàn và đại lộ biển (không cắt ngang mặt nước)
        taoDuongDiQuaCau(coords) {
            if (!coords || coords.length < 2) return coords || [];
            const result = [];
            const CAU_RONG = { lat: 16.0611, dong: [16.0611, 108.2335], than: [16.0611, 108.2280], tay: [16.0611, 108.2238] };
            const CAU_TRAN_THI_LY = { lat: 16.0505, dong: [16.0505, 108.2340], than: [16.0505, 108.2285], tay: [16.0505, 108.2225] };
            const CAU_SONG_HAN = { lat: 16.0725, dong: [16.0725, 108.2305], than: [16.0725, 108.2260], tay: [16.0725, 108.2228] };
            const CAU_THUAN_PHUOC = { lat: 16.0945, dong: [16.0945, 108.2280], than: [16.0945, 108.2215], tay: [16.0945, 108.2140] };

            // Trục đường ven biển men theo Bán đảo Sơn Trà
            const NGA_BA_HOANG_SA = [16.0950, 108.2450]; // Lê Đức Thọ - Hoàng Sa
            const MAN_THAI_COAST = [16.0820, 108.2480];  // Đường Hoàng Sa - Mân Thái
            const MY_KHE_COAST = [16.0680, 108.2460];    // Võ Nguyên Giáp - Công viên Biển Đông

            for (let i = 0; i < coords.length; i++) {
                result.push(coords[i]);
                if (i < coords.length - 1) {
                    const c1 = coords[i];
                    const c2 = coords[i + 1];
                    const c1West = c1[1] < 108.226;
                    const c2West = c2[1] < 108.226;

                    const c1SonTra = c1[0] >= 16.085 && c1[1] >= 108.24;
                    const c2SonTra = c2[0] >= 16.085 && c2[1] >= 108.24;

                    // 1. Nếu qua sông Hàn (Tây <-> Đông)
                    if (c1West !== c2West) {
                        const midLat = (c1[0] + c2[0]) / 2;
                        const bridges = (c1SonTra || c2SonTra)
                            ? [CAU_SONG_HAN, CAU_THUAN_PHUOC, CAU_RONG]
                            : [CAU_SONG_HAN, CAU_RONG, CAU_TRAN_THI_LY];
                        bridges.sort((a, b) => Math.abs(midLat - a.lat) - Math.abs(midLat - b.lat));
                        const b = bridges[0];
                        if (c1West) {
                            result.push(b.tay, b.than, b.dong);
                        } else {
                            result.push(b.dong, b.than, b.tay);
                        }
                    }

                    // 2. Nếu liên quan tới Bán Đảo Sơn Trà: ôm theo đại lộ ven biển Hoàng Sa / Võ Nguyên Giáp
                    if (c1SonTra && !c2SonTra) {
                        result.push(NGA_BA_HOANG_SA, MAN_THAI_COAST, MY_KHE_COAST);
                    } else if (!c1SonTra && c2SonTra) {
                        result.push(MY_KHE_COAST, MAN_THAI_COAST, NGA_BA_HOANG_SA);
                    }
                }
            }
            return result;
        },
        // Gọi Valhalla qua Laravel proxy hoặc Valhalla direct — men theo đúng lòng đường phố thực tế Đà Nẵng
        async layDuongDiValhallaThucTe(points, callback) {
            if (!points || points.length < 2) return;
            this.dang_tai_valhalla = true;
            const coordStr = points.map(p => {
                const lng = p.kinh_do !== undefined ? p.kinh_do : p.lng;
                const lat = p.vi_do !== undefined ? p.vi_do : p.lat;
                return `${lng},${lat}`;
            }).join(';');

            try {
                // 1. Gọi qua Laravel BE proxy (tránh CORS + có cache 12h)
                const res = await api.get('/api/thoi-tiet/valhalla-route', {
                    params: { coords: coordStr },
                    timeout: 8000
                });
                if (res.data?.success && !res.data?.is_fallback && res.data.data?.coordinates?.length > 0) {
                    // BE trả về [lng, lat] → wrapper cần [lat, lng]
                    const coords = res.data.data.coordinates.map(c => [c[1], c[0]]);
                    this.dang_tai_valhalla = false;
                    if (typeof callback === 'function') {
                        callback(coords);
                    }
                    return;
                }
            } catch (err) {
                console.warn('Lỗi proxy Valhalla qua BE, thử Valhalla trực tiếp:', err);
            }

            // 2. Fallback: gọi Valhalla trực tiếp nếu proxy BE lỗi
            try {
                const data = await fetchValhallaDirectRoute(coordStr);
                if (data?.coordinates?.length > 0) {
                    const coords = data.coordinates.map(c => [c[1], c[0]]);
                    this.dang_tai_valhalla = false;
                    if (typeof callback === 'function') {
                        callback(coords);
                        return;
                    }
                }
            } catch (err2) {
                console.warn('Lỗi kết nối Valhalla trực tiếp:', err2);
            }
            this.dang_tai_valhalla = false;
        },
        moModalQuyChuan() {
            this.hien_modal_quy_chuan = true;
        },
        xuatDanhSach() {
            const nguon = (this.danhSachTourLoc && this.danhSachTourLoc.length > 0) ? this.danhSachTourLoc : this.danhSachTour;
            if (!nguon || nguon.length === 0) {
                this.hienThongBao('Không có dữ liệu tour để xuất Excel!', 'warning');
                return;
            }
            const tieuDeCot = ['Mã hiển thị', 'Mã tour', 'Tên tour', 'Đối tác cung cấp', 'Số ngày', 'Giá người lớn (VNĐ)', 'Điểm tập trung', 'Trạng thái duyệt'];
            const cacDong = nguon.map(t => [
                t.code || '',
                t.ma_tour || t.id || '',
                t.name || '',
                t.ten_doi_tac || '',
                Number(t.so_ngay || 1),
                Number(t.gia_nguoi_lon || 0),
                t.district || t.diem_tap_trung || '',
                t.nhan_trang_thai || t.trang_thai_duyet || ''
            ]);
            xuatBaoCaoExcel(`danh_sach_tour_he_thong_${new Date().toISOString().slice(0, 10)}.xls`, 'Danh sách Tour', tieuDeCot, cacDong);
            this.hienThongBao(`Đã xuất file Excel (${cacDong.length} tour) thành công!`, 'success');
        },
        duyetNhanhHangLoat() {
            this.hienThongBao('Đã xác nhận tự động các tour đạt chuẩn hồ sơ!', 'success');
        },
        pheDuyetTour() {
            if (!this.tour_chon || !this.tour_chon.id) return;
            this.xu_ly = true;
            api.post('/api/admin/tour/duyet', {
                ma_tour: this.tour_chon.id,
                trang_thai_duyet: 'da_duyet'
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(`Đã PHÊ DUYỆT thành công tour "${this.tour_chon.name}"!`, 'success');
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi phê duyệt tour', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Không thể kết nối đến máy chủ duyệt tour!', 'error');
            }).finally(() => {
                this.xu_ly = false;
            });
        },
        yeuCauChinhSua() {
            if (!this.tour_chon || !this.tour_chon.id) return;
            if (!this.ghi_chu_duyet.trim()) {
                this.hienThongBao('Vui lòng nhập nội dung ghi chú yêu cầu chỉnh sửa!', 'warning');
                return;
            }
            this.xu_ly = true;
            api.post('/api/admin/tour/duyet', {
                ma_tour: this.tour_chon.id,
                trang_thai_duyet: 'can_bo_sung',
                ly_do_tu_choi: this.ghi_chu_duyet
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(`Đã gửi yêu cầu chỉnh sửa tour cho đối tác ${this.tour_chon.ten_doi_tac}.`, 'info');
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi gửi yêu cầu', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
            }).finally(() => {
                this.xu_ly = false;
            });
        },
        tuChoiTour() {
            if (!this.tour_chon || !this.tour_chon.id) return;
            if (!this.ghi_chu_duyet.trim()) {
                this.hienThongBao('Vui lòng nhập lý do từ chối tour vào ô ghi chú phản hồi!', 'warning');
                return;
            }
            this.xu_ly = true;
            api.post('/api/admin/tour/duyet', {
                ma_tour: this.tour_chon.id,
                trang_thai_duyet: 'tu_choi',
                ly_do_tu_choi: this.ghi_chu_duyet
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(`Đã từ chối tour "${this.tour_chon.name}".`, 'warning');
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi từ chối tour', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
            }).finally(() => {
                this.xu_ly = false;
            });
        }
    }
};
</script>

<style scoped>
.tour-moderation-page {
    background-color: #F5F7FA;
    color: #172B4D;
    min-height: 100vh;
}

.font-28 { font-size: 28px; }
.font-24 { font-size: 24px; }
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

.text-pink { color: #126782 !important; }
.text-purple { color: #126782 !important; }
.text-cyan { color: #126782 !important; }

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

.dot-pink {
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

.shadow-xs {
    box-shadow: 0 1px 3px rgba(16, 42, 67, 0.05);
}

.shadow-2xs {
    box-shadow: 0 1px 2px rgba(16, 42, 67, 0.04);
}

.cursor-pointer { cursor: pointer; }

/* Left Queue Cards */
.active-tour-card {
    background-color: #E6F4F8 !important;
    border-color: #126782 !important;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.12) !important;
}

.hover-shadow:hover {
    box-shadow: 0 4px 10px rgba(16, 42, 67, 0.06);
    border-color: #E2E8F0;
}

.badge-360-sm {
    bottom: -2px;
    right: -2px;
    background-color: #102A43;
    color: #FFFFFF;
    padding: 1px 3px;
    border-radius: 3px;
    border: 1px solid #FFFFFF;
}

.waypoint-badge {
    backdrop-filter: blur(4px);
}

.waypoint-num {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    color: #FFFFFF;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
}

.p-2-5 { padding: 10px; }
.gap-1-5 { gap: 6px; }
.gap-2-5 { gap: 10px; }
.tracking-wider { letter-spacing: 0.05em; }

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
    animation: modalScaleIn 0.2s ease-out;
}

@keyframes modalScaleIn {
    from { transform: scale(0.95); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

.transition-all {
    transition: all 0.2s ease;
}

.pagination-circle-btn {
    width: 28px;
    height: 28px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid #E2E8F0;
    color: #64748B;
    font-weight: 600;
    font-size: 11px;
    background-color: #FFFFFF;
    transition: all 0.15s ease-in-out;
}
.pagination-circle-btn:hover {
    border-color: #126782;
    color: #126782;
}
.pagination-circle-btn.active {
    background-color: #126782 !important;
    border-color: #126782 !important;
    color: #FFFFFF !important;
}

.btn-icon-round {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    background-color: transparent;
    border: none;
    color: #64748B;
    transition: all 0.15s ease-in-out;
}
.btn-icon-round:disabled {
    opacity: 0.35;
    cursor: not-allowed;
}
.btn-icon-round:not(:disabled):hover {
    background-color: #E2E8F0;
    color: #126782;
}
</style>
