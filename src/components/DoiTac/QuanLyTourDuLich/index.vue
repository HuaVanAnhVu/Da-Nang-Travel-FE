<template>
    <div class="partner-quan-ly-tour-page">
        <!-- 1. Header Banner & Action Buttons -->
        <div class="page-header mb-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <div class="d-flex align-items-center flex-wrap gap-2 mb-2">
                        <span class="badge-tag-pill tag-teal">
                            <i class="bx bx-purchase-tag-alt me-1"></i> Dịch Vụ Du Lịch & Vận Hành
                        </span>
                        <span class="text-muted font-11">| Tự động đồng bộ Portal Khách</span>
                    </div>
                    <h2 class="page-title mb-1">Quản Lý Tour Du Lịch & Hành Trình Lữ Hành</h2>
                    <p class="page-desc text-muted mb-0">
                        Đăng tải, hiệu chỉnh, quản lý hiển thị và cấu hình biểu giá cho các tour du lịch tại Đà Nẵng &
                        miền Trung. Kết nối trực tiếp cơ sở dữ liệu đối tác lữ hành.
                    </p>
                </div>
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3 fw-semibold font-12"
                        type="button" @click="xuatExcelBaoCao">
                        <i class="bx bx-download me-1 font-16 align-middle"></i> Xuất Excel Báo Cáo Tour
                    </button>
                    <button class="btn btn-teal-primary text-white px-3 py-2 rounded-3 fw-bold font-12 shadow-sm"
                        type="button" @click="moModalThemTour">
                        <i class="bx bx-plus me-1 font-16 align-middle"></i>Thêm Tour Du Lịch Mới
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. 4 KPI Metric Cards -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: TỔNG TOUR ĐANG QUẢN LÝ -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">TỔNG TOUR ĐANG QUẢN LÝ</span>
                            <div class="kpi-value text-dark">
                                {{ tongSoTour }} <span class="font-13 fw-normal text-muted">Tours</span>
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-teal-primary">
                            <i class="bx bx-trip"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-2 font-11 flex-wrap">
                        <span class="text-approved fw-semibold"><i class="bx bxs-circle font-8 me-1"></i>{{ demMoBan }}
                            Mở bán</span>
                        <span class="text-muted">•</span>
                        <span class="text-pending fw-semibold"><i class="bx bxs-circle font-8 me-1"></i>{{ demChoDuyet
                            }} Chờ duyệt</span>
                        <span class="text-muted">•</span>
                        <span class="text-supplement fw-semibold"><i class="bx bxs-circle font-8 me-1"></i>{{ demCanBoSung
                            }} Cần bổ sung</span>
                        <span class="text-muted">•</span>
                        <span class="text-secondary"><i class="bx bxs-circle font-8 me-1"></i>{{ demTamAn }} Tạm
                            ẩn</span>
                    </div>
                </div>
            </div>

            <!-- Metric 2: LƯỢT KHÁCH ĐĂNG KÝ THÁNG -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">LƯỢT KHÁCH ĐĂNG KÝ THÁNG</span>
                            <div class="kpi-value text-dark">
                                {{ tongKhachDangKy.toLocaleString('vi-VN') }} <span
                                    class="font-13 fw-normal text-muted">Khách</span>
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-teal-mint">
                            <i class="bx bx-group"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 text-teal-primary fw-semibold">
                        <i class="bx bx-trending-up"></i> Cập nhật tự động theo cơ sở dữ liệu
                    </div>
                </div>
            </div>

            <!-- Metric 3: ĐÁNH GIÁ TRUNG BÌNH -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">ĐÁNH GIÁ TRUNG BÌNH</span>
                            <div class="d-flex align-items-center gap-2">
                                <span class="kpi-value text-dark">{{ diemTrungBinh }}</span>
                                <span class="star-amber font-14">
                                    <i class="bx bxs-star"></i><i class="bx bxs-star"></i><i class="bx bxs-star"></i><i
                                        class="bx bxs-star"></i><i class="bx bxs-star-half"></i>
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-wrap icon-amber">
                            <i class="bx bx-star"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        Dựa trên {{ tongLuotDanhGia }}+ lượt đánh giá xác thực
                    </div>
                </div>
            </div>

            <!-- Metric 4: DOANH THU TOUR ƯỚC TÍNH -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">DOANH THU TOUR ƯỚC TÍNH</span>
                            <div class="kpi-value text-teal-primary">{{ dinhDangVND(tongDoanhThuUocTinh) }}</div>
                        </div>
                        <div class="kpi-icon-wrap icon-teal-deep">
                            <i class="bx bx-credit-card"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted">
                        <i class="bx bx-check-double text-approved me-1"></i> Tỷ lệ hoàn thành thanh toán 98.2%
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Search & Filter Bar -->
        <div class="filter-box card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
            <!-- Search row -->
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
                <div class="flex-grow-1" style="max-width: 620px;">
                    <div class="input-group input-group-sm">
                        <span class="input-group-text bg-light border-end-0 text-muted">
                            <i class="bx bx-search font-16"></i>
                        </span>
                        <input type="text" class="form-control border-start-0" v-model="tuKhoaTimKiem"
                            placeholder="Tìm theo tên tour, mã tour (#TOUR-DN-...), điểm đến..." />
                    </div>
                </div>
                <div>
                    <button class="btn btn-outline-teal-soft btn-sm rounded-pill px-3 fw-semibold font-12" type="button"
                        @click="moModalChinhSachHuy">
                        <i class="bx bx-shield-quarter me-1"></i> Chính Sách Hoàn Hủy Tour (chinh_sach_huy_tour)
                    </button>
                </div>
            </div>

            <!-- Filter tabs & selectors row -->
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-2 border-top">
                <!-- Status Tabs -->
                <div class="d-flex flex-wrap align-items-center gap-1">
                    <span class="font-11 fw-bold text-secondary me-2">Trạng thái:</span>
                    <button class="btn btn-sm filter-tab-pill" :class="tabTrangThai === 'tat_ca' ? 'active-pill' : ''"
                        @click="tabTrangThai = 'tat_ca'">
                        Tất cả ({{ tongSoTour }})
                    </button>
                    <button class="btn btn-sm filter-tab-pill" :class="tabTrangThai === 'mo_ban' ? 'active-pill' : ''"
                        @click="tabTrangThai = 'mo_ban'">
                        Đã duyệt – Mở bán ({{ demMoBan }})
                    </button>
                    <button class="btn btn-sm filter-tab-pill"
                        :class="tabTrangThai === 'cho_duyet' ? 'active-pill' : ''" @click="tabTrangThai = 'cho_duyet'">
                        Chờ duyệt admin ({{ demChoDuyet }})
                    </button>
                    <button class="btn btn-sm filter-tab-pill"
                        :class="tabTrangThai === 'can_bo_sung' ? 'active-pill' : ''" @click="tabTrangThai = 'can_bo_sung'">
                        Cần bổ sung ({{ demCanBoSung }})
                    </button>
                    <button class="btn btn-sm filter-tab-pill" :class="tabTrangThai === 'tam_an' ? 'active-pill' : ''"
                        @click="tabTrangThai = 'tam_an'">
                        Tạm ẩn ({{ demTamAn }})
                    </button>
                    <button class="btn btn-sm filter-tab-pill" :class="tabTrangThai === 'tu_choi' ? 'active-pill' : ''"
                        @click="tabTrangThai = 'tu_choi'">
                        Bị từ chối ({{ demTuChoi }})
                    </button>
                </div>

                <!-- Duration & Sorting -->
                <div class="d-flex align-items-center gap-3">
                    <div class="d-flex align-items-center gap-1 font-11">
                        <span class="text-secondary fw-semibold">Thời lượng:</span>
                        <select class="form-select form-select-sm select-subtle" v-model="locThoiLuong">
                            <option value="">Tất cả thời lượng</option>
                            <option value="1_ngay">1 Ngày</option>
                            <option value="nua_ngay">Nửa ngày</option>
                            <option value="3n2d">3 Ngày 2 Đêm</option>
                        </select>
                    </div>

                    <div class="d-flex align-items-center gap-1 font-11">
                        <span class="text-secondary fw-semibold">Sắp xếp:</span>
                        <select class="form-select form-select-sm select-subtle" v-model="sapXep">
                            <option value="moi_nhat">Mới nhất trước</option>
                            <option value="gia_tang">Giá tăng dần</option>
                            <option value="gia_giam">Giá giảm dần</option>
                            <option value="danh_gia_cao">Đánh giá cao nhất</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <!-- 4. Tour Cards List -->
        <div class="tour-cards-container d-flex flex-column gap-3 mb-4">
            <!-- Tour Card Item -->
            <div v-for="tour in danhSachTourHienThi" :key="tour.ma_tour"
                class="card border-0 shadow-sm rounded-4 overflow-hidden tour-item-card bg-white">
                <div class="card-body p-3 p-md-4">
                    <div class="row g-3 align-items-center">
                        <!-- Left Visual & Identity -->
                        <div class="col-12 col-lg-5 col-xl-5 d-flex align-items-center gap-3">
                            <!-- Tour Image with floating code badge -->
                            <div class="tour-image-wrap position-relative flex-shrink-0">
                                <img :src="tour.hinh_anh" :alt="tour.ten_tour"
                                    class="tour-thumbnail rounded-4 shadow-sm" />
                                <span class="tour-code-overlay font-monospace">{{ tour.ma_tour }}</span>
                            </div>

                            <!-- Identity: Badges, Title, Destination -->
                            <div class="flex-grow-1 overflow-hidden" style="min-width: 0;">
                                <div class="d-flex align-items-center flex-wrap gap-1 mb-1">
                                    <span class="badge rounded-pill font-10 px-2 py-1"
                                        :class="tour.lopNhanTrangThai">
                                        {{ tour.chuNhanTrangThai }}
                                    </span>
                                    <span class="badge bg-light text-secondary border rounded-pill font-10 px-2 py-1">
                                        <i class="bx bx-time me-1"></i>{{ tour.chuThoiLuong }}
                                    </span>
                                </div>

                                <div v-if="tour.danh_gia"
                                    class="d-flex align-items-center gap-1 font-11 star-amber mb-1">
                                    <i class="bx bxs-star"></i>
                                    <strong class="text-dark">{{ tour.danh_gia }}</strong>
                                    <span class="text-muted">({{ tour.so_luot_danh_gia }} đánh giá)</span>
                                </div>

                                <h6 class="fw-bold text-dark mb-1 font-14 tour-title-clamp" :title="tour.ten_tour">{{ tour.ten_tour }}</h6>
                                <div class="font-11 text-muted text-truncate" :title="tour.diem_don">
                                    <i class="bx bx-map-pin text-teal-primary me-1"></i>{{ tour.diem_don }}
                                </div>

                                <!-- Review alert for pending / supplement / rejected tour -->
                                <div v-if="tour.thong_bao_kiem_duyet"
                                    class="p-2 rounded-3 border mt-2 font-10"
                                    :class="tour.trang_thai_duyet === 'can_bo_sung' ? 'supplement-review-box' : (tour.trang_thai_duyet === 'tu_choi' ? 'rejected-review-box' : 'pending-review-box')">
                                    <i class="bx me-1" :class="tour.trang_thai_duyet === 'can_bo_sung' ? 'bx-error-circle' : (tour.trang_thai_duyet === 'tu_choi' ? 'bx-x-circle' : 'bx-time-five')"></i>{{ tour.thong_bao_kiem_duyet }}
                                </div>

                                <!-- Hide notice for hidden tour -->
                                <div v-if="tour.thong_bao_an"
                                    class="hidden-notice-box p-1 px-2 rounded-2 border mt-1 font-10 text-muted">
                                    {{ tour.thong_bao_an }}
                                </div>
                            </div>
                        </div>

                        <!-- Middle Column: Pricing Breakdown & Schedule Info -->
                        <div class="col-12 col-lg-4 col-xl-4">
                            <!-- If Standard Multi-tier pricing -->
                            <div v-if="tour.bieu_gia" class="d-flex align-items-center gap-1 gap-sm-2 mb-2 flex-wrap">
                                <div class="price-tier-box p-2 rounded-3 bg-light border text-center flex-fill">
                                    <div class="font-9 fw-bold text-secondary text-uppercase text-truncate">NGƯỜI LỚN</div>
                                    <div class="fw-bold font-12 font-xl-13 text-teal-primary text-nowrap">{{ dinhDangVND(tour.bieu_gia.nguoi_lon) }}</div>
                                </div>
                                <div class="price-tier-box p-2 rounded-3 bg-light border text-center flex-fill">
                                    <div class="font-9 fw-bold text-secondary text-uppercase text-truncate">TRẺ EM (5-11T)</div>
                                    <div class="fw-bold font-12 font-xl-13 text-teal-deep text-nowrap">{{ dinhDangVND(tour.bieu_gia.tre_em) }}</div>
                                </div>
                                <div class="price-tier-box p-2 rounded-3 bg-light border text-center flex-fill">
                                    <div class="font-9 fw-bold text-secondary text-uppercase text-truncate">EM BÉ (&lt;5T)</div>
                                    <div class="fw-bold font-12 font-xl-13 text-nowrap"
                                        :class="tour.bieu_gia.em_be === 0 ? 'text-approved' : 'text-danger-semantic'">
                                        {{ tour.bieu_gia.chuEmBe }}
                                    </div>
                                </div>
                            </div>

                            <!-- If Flat price for hidden/paused tour -->
                            <div v-else-if="tour.gia_co_dinh" class="d-flex align-items-center gap-2 mb-2">
                                <span class="font-11 text-secondary fw-semibold">GIÁ CỐ ĐỊNH:</span>
                                <span class="fw-bold font-15 text-dark text-nowrap">{{ dinhDangVND(tour.gia_co_dinh) }}</span>
                            </div>

                            <!-- Schedule Line -->
                            <div v-if="tour.lich_khoi_hanh"
                                class="font-11 text-secondary d-flex align-items-center gap-1 text-truncate">
                                <i class="bx bx-calendar text-teal-primary font-14 flex-shrink-0"></i>
                                <span class="text-truncate">Lịch: <strong>{{ tour.lich_khoi_hanh }}</strong></span>
                                <span 
                                    v-if="tour.ghi_chu_cho" 
                                    class="text-danger-semantic fw-bold ms-1 flex-shrink-0 lich-khoi-hanh-btn"
                                    role="button"
                                    @click.stop="moModalXemLichKhoiHanh(tour)"
                                    :title="'Bấm để xem danh sách lịch khởi hành của tour này (' + (tour.so_lich_tong || 0) + ' lịch)'"
                                >
                                    ({{ tour.ghi_chu_cho }})
                                    <i class="bx bx-show font-12 ms-0-5 align-middle"></i>
                                </span>
                            </div>
                        </div>

                        <!-- Right Column: Action Buttons -->
                        <div class="col-12 col-lg-3 col-xl-3 text-lg-end">
                            <div class="d-flex align-items-center justify-content-lg-end flex-wrap gap-2">
                                <button
                                    class="btn btn-sm rounded-3 px-2 font-11 fw-semibold"
                                    :class="(tour.trang_thai_duyet === 'can_bo_sung' || tour.trang_thai_duyet === 'tu_choi') ? 'btn-warning text-dark' : 'btn-outline-secondary'"
                                    @click="suaTour(tour)">
                                    <i class="bx bx-send me-1"></i>
                                    {{ (tour.trang_thai_duyet === 'can_bo_sung' || tour.trang_thai_duyet === 'tu_choi') ? 'Bổ sung & Gửi lại' : 'Sửa & Gửi duyệt' }}
                                </button>
                                <button
                                    class="btn btn-sm btn-outline-teal-soft rounded-3 px-2 font-11 fw-semibold shadow-2xs"
                                    @click="xemChiTietTour(tour)">
                                    <i class="bx bx-detail me-1"></i> Chi tiết
                                </button>
                                <button class="btn btn-sm btn-outline-info-teal rounded-3 px-2 font-11 fw-semibold"
                                    @click="xemTuyenBanDo(tour)">
                                    <i class="bx bx-map-alt me-1"></i> Bản Đồ
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 5. Pagination Footer -->
        <div
            class="d-flex flex-wrap align-items-center justify-content-between p-3 bg-white rounded-4 border shadow-sm">
            <span class="font-12 text-muted">
                Hiển thị {{ danhSachTourHienThi.length ? (trangHienTai - 1) * soLuongMoiTrang + 1 : 0 }} – {{
                    (trangHienTai - 1) * soLuongMoiTrang + danhSachTourHienThi.length }} trên tổng số {{
                danhSachTourLoc.length }} tour du lịch
            </span>
            <div class="d-flex align-items-center gap-1" v-if="tongSoTrang > 1">
                <button class="btn-page-nav" :disabled="trangHienTai === 1"
                    @click="chuyenTrang(trangHienTai - 1)">&lt;</button>
                <button v-for="p in tongSoTrang" :key="p" class="btn-page-nav" :class="{ active: trangHienTai === p }"
                    @click="chuyenTrang(p)">
                    {{ p }}
                </button>
                <button class="btn-page-nav" :disabled="trangHienTai === tongSoTrang"
                    @click="chuyenTrang(trangHienTai + 1)">&gt;</button>
            </div>
            <div class="d-flex align-items-center gap-1" v-else>
                <button class="btn-page-nav active" disabled>1</button>
            </div>
        </div>

        <!-- ================= MODALS (Bootstrap 5 Standard) ================= -->

        <!-- MODAL CHI TIẾT TOÀN BỘ TOUR DU LỊCH -->
        <div class="modal fade" id="modalChiTietTour" tabindex="-1" aria-hidden="true" ref="modalChiTietTourRef">
            <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden" v-if="tourDangXemChiTiet">
                    <div
                        class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div
                                class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-info-circle font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Hồ Sơ Chi Tiết Toàn Bộ Tour Du Lịch</h5>
                                <small class="text-muted">{{ tourDangXemChiTiet.ma_tour }} • {{
                                    tourDangXemChiTiet.ten_tour }}</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"
                            @click="dongModalChiTietTour"></button>
                    </div>

                    <div class="modal-body p-4">
                        <!-- Top Banner / Summary Card -->
                        <div class="row g-3 mb-4">
                            <div class="col-md-4">
                                <div class="rounded-3 overflow-hidden border shadow-sm position-relative"
                                    style="height: 170px;">
                                    <img :src="tourDangXemChiTiet.hinh_anh" class="w-100 h-100 object-fit-cover"
                                        :alt="tourDangXemChiTiet.ten_tour" />
                                    <span
                                        class="position-absolute bottom-0 start-0 m-2 badge bg-dark bg-opacity-75 font-11">
                                        {{ tourDangXemChiTiet.ma_tour }}
                                    </span>
                                </div>
                            </div>
                            <div class="col-md-8 d-flex flex-column justify-content-between">
                                <div>
                                    <div class="d-flex align-items-center gap-2 flex-wrap mb-2">
                                        <span class="badge" :class="tourDangXemChiTiet.lopNhanTrangThai">
                                            {{ tourDangXemChiTiet.chuNhanTrangThai }}
                                        </span>
                                        <span class="badge bg-light text-secondary border font-11">
                                            <i class="bx bx-time-five text-teal-primary me-1"></i>{{
                                            tourDangXemChiTiet.chuThoiLuong }}
                                        </span>
                                        <span class="badge bg-light text-dark border font-11">
                                            <i class="bx bxs-star text-warning me-1"></i>{{ tourDangXemChiTiet.danh_gia
                                            }} ({{ tourDangXemChiTiet.so_luot_danh_gia }} đánh giá)
                                        </span>
                                    </div>
                                    <h5 class="fw-bold text-dark mb-2">{{ tourDangXemChiTiet.ten_tour }}</h5>
                                    <div class="font-12 text-secondary d-flex align-items-center gap-1 mb-1">
                                        <i class="bx bx-map-pin text-teal-primary font-14"></i>
                                        <span>Điểm đón/tập trung: <strong>{{ tourDangXemChiTiet.diem_don
                                                }}</strong></span>
                                    </div>
                                    <div class="font-12 text-secondary d-flex align-items-center gap-1">
                                        <i class="bx bx-calendar text-teal-primary font-14"></i>
                                        <span>Lịch khởi hành: <strong>{{ tourDangXemChiTiet.lich_khoi_hanh
                                                }}</strong></span>
                                        <span v-if="tourDangXemChiTiet.ghi_chu_cho"
                                            class="text-danger-semantic fw-bold ms-1 lich-khoi-hanh-btn"
                                            role="button"
                                            @click.stop="moModalXemLichKhoiHanh(tourDangXemChiTiet)"
                                            :title="'Bấm để xem danh sách lịch khởi hành của tour này'">({{ tourDangXemChiTiet.ghi_chu_cho
                                            }}) <i class="bx bx-show font-12 ms-0-5 align-middle"></i></span>
                                    </div>
                                </div>

                                <!-- Alerts if any -->
                                <div v-if="tourDangXemChiTiet.thong_bao_kiem_duyet"
                                    class="py-2 px-3 rounded-3 font-11 mb-0 mt-2"
                                    :class="tourDangXemChiTiet.trang_thai_duyet === 'can_bo_sung' ? 'alert alert-warning' : (tourDangXemChiTiet.trang_thai_duyet === 'tu_choi' ? 'alert alert-danger' : 'alert alert-info')">
                                    <i class="bx bx-info-circle me-1"></i>{{ tourDangXemChiTiet.thong_bao_kiem_duyet }}
                                </div>
                                <div v-if="tourDangXemChiTiet.thong_bao_an && tourDangXemChiTiet.trang_thai_duyet === 'da_duyet'"
                                    class="alert alert-secondary py-1 px-2 font-11 mb-0 mt-2">
                                    <i class="bx bx-hide me-1"></i>{{ tourDangXemChiTiet.thong_bao_an }}
                                </div>
                            </div>
                        </div>

                        <!-- Price Breakdown Matrix -->
                        <div class="card border rounded-3 p-3 bg-light mb-4">
                            <h6 class="font-12 fw-bold text-dark text-uppercase mb-3 d-flex align-items-center gap-1">
                                <i class="bx bx-purchase-tag text-teal-primary"></i> Biểu Phí Dịch Vụ Áp Dụng (VNĐ /
                                Khách)
                            </h6>
                            <div class="row g-2 text-center">
                                <div class="col-4">
                                    <div class="p-2 rounded-3 bg-white border">
                                        <div class="font-10 text-muted fw-bold text-uppercase">Người Lớn (&ge;12T)</div>
                                        <div class="font-15 fw-bold text-teal-primary mt-1">{{
                                            dinhDangVND(tourDangXemChiTiet.bieu_gia?.nguoi_lon) }}</div>
                                        <small class="text-secondary font-9">Bao gồm trọn gói</small>
                                    </div>
                                </div>
                                <div class="col-4">
                                    <div class="p-2 rounded-3 bg-white border">
                                        <div class="font-10 text-muted fw-bold text-uppercase">Trẻ Em (5-11T)</div>
                                        <div class="font-15 fw-bold text-teal-deep mt-1">{{
                                            dinhDangVND(tourDangXemChiTiet.bieu_gia?.tre_em) }}</div>
                                        <small class="text-secondary font-9">70% suất tiêu chuẩn</small>
                                    </div>
                                </div>
                                <div class="col-4">
                                    <div class="p-2 rounded-3 bg-white border">
                                        <div class="font-10 text-muted fw-bold text-uppercase">Em Bé (&lt;5T)</div>
                                        <div class="font-15 fw-bold text-approved mt-1">{{
                                            tourDangXemChiTiet.bieu_gia?.chuEmBe || 'Miễn phí (0đ)' }}</div>
                                        <small class="text-secondary font-9">Ngồi cùng phụ huynh</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Included & Excluded Services -->
                        <div class="row g-3 mb-3 font-12">
                            <div class="col-md-6">
                                <div class="border rounded-3 p-3 bg-white h-100">
                                    <h6 class="font-12 fw-bold text-success mb-2 d-flex align-items-center gap-1">
                                        <i class="bx bx-check-circle font-16"></i> Dịch Vụ Đã Bao Gồm
                                    </h6>
                                    <ul class="list-unstyled mb-0 d-flex flex-column gap-1 text-secondary font-11">
                                        <li><i class="bx bx-check text-success me-1"></i>Xe du lịch chất lượng cao đưa
                                            đón tận nơi</li>
                                        <li><i class="bx bx-check text-success me-1"></i>Hướng dẫn viên nhiệt tình, am
                                            hiểu văn hóa Đà Nẵng</li>
                                        <li><i class="bx bx-check text-success me-1"></i>Vé tham quan toàn bộ danh thắng
                                            trong tuyến</li>
                                        <li><i class="bx bx-check text-success me-1"></i>Bảo hiểm du lịch mức bồi thường
                                            tối đa 50tr/vụ</li>
                                        <li><i class="bx bx-check text-success me-1"></i>Nước suối tinh khiết Lavie
                                            500ml/khách/ngày</li>
                                    </ul>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="border rounded-3 p-3 bg-white h-100">
                                    <h6
                                        class="font-12 fw-bold text-danger-semantic mb-2 d-flex align-items-center gap-1">
                                        <i class="bx bx-x-circle font-16"></i> Chưa Bao Gồm / Phụ Thu
                                    </h6>
                                    <ul class="list-unstyled mb-0 d-flex flex-column gap-1 text-secondary font-11">
                                        <li><i class="bx bx-x text-danger me-1"></i>Chi tiêu mua sắm cá nhân, đồ uống
                                            ngoài thực đơn</li>
                                        <li><i class="bx bx-x text-danger me-1"></i>Thuế GTGT (VAT 8%) khi xuất hóa đơn
                                            đỏ công ty</li>
                                        <li><i class="bx bx-x text-danger me-1"></i>Tiền bồi dưỡng (Tip) tự nguyện cho
                                            HDV và tài xế</li>
                                        <li><i class="bx bx-x text-danger me-1"></i>Phụ thu phòng đơn đối với tour lưu
                                            trú qua đêm</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <!-- Policy Info Badge Link -->
                        <div
                            class="p-2 px-3 rounded-3 bg-teal-soft border border-teal-subtle d-flex align-items-center justify-content-between font-11">
                            <span class="text-secondary">
                                <i class="bx bx-shield-quarter text-teal-primary me-1"></i>
                                <template v-if="tourDangXemChiTiet.chinh_sach_huy && tourDangXemChiTiet.chinh_sach_huy.length > 0">
                                    Áp dụng chính sách riêng của tour: Hoàn {{ Number(tourDangXemChiTiet.chinh_sach_huy[0].ti_le_hoan_tien) }}% trước {{ tourDangXemChiTiet.chinh_sach_huy[0].so_gio_truoc_khoi_hanh }} giờ khởi hành.
                                </template>
                                <template v-else>
                                    Chưa cấu hình quy chế hoàn hủy riêng trong CSDL cho tour này.
                                </template>
                            </span>
                            <a href="javascript:void(0)" class="text-teal-primary fw-bold text-decoration-none"
                                @click="moModalChinhSachHuy(tourDangXemChiTiet)">
                                Xem quy chế hủy
                            </a>
                        </div>
                    </div>

                    <div
                        class="modal-footer p-3 bg-light border-top d-flex flex-wrap justify-content-between align-items-center gap-2">
                        <div>
                            <!-- Button Xóa Tour -->
                            <button type="button"
                                class="btn btn-sm btn-outline-danger-semantic px-3 font-11 fw-semibold"
                                @click="dongModalChiTietTour(); xoaTour(tourDangXemChiTiet)">
                                <i class="bx bx-trash me-1"></i> Xóa Tour
                            </button>
                        </div>
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <!-- Button Tuyến Bản Đồ -->
                            <button type="button" class="btn btn-sm btn-outline-info-teal px-3 font-11 fw-semibold"
                                @click="dongModalChiTietTour(); xemTuyenBanDo(tourDangXemChiTiet)">
                                <i class="bx bx-map-alt me-1"></i> Tuyến Bản Đồ
                            </button>

                            <!-- Button Ẩn / Mở bán lại (Chỉ áp dụng khi tour đã được Admin duyệt) -->
                            <button v-if="tourDangXemChiTiet.trang_thai_duyet === 'da_duyet' && tourDangXemChiTiet.trang_thai === 'mo_ban'" type="button"
                                class="btn btn-sm btn-light border px-3 font-11 text-muted fw-semibold"
                                @click="dongModalChiTietTour(); anTour(tourDangXemChiTiet)">
                                <i class="bx bx-hide me-1"></i> Tạm Ẩn Tour
                            </button>
                            <button v-else-if="tourDangXemChiTiet.trang_thai_duyet === 'da_duyet' && tourDangXemChiTiet.trang_thai === 'tam_an'" type="button"
                                class="btn btn-sm btn-light border text-teal-primary px-3 font-11 fw-semibold"
                                @click="dongModalChiTietTour(); kichHoatMoBanLai(tourDangXemChiTiet)">
                                <i class="bx bx-show me-1"></i> Kích Hoạt Mở Bán Lại
                            </button>

                            <!-- Button Chỉnh sửa & gửi lại kiểm duyệt -->
                            <button type="button"
                                class="btn btn-sm btn-teal-primary text-white px-3 font-11 fw-semibold shadow-sm"
                                @click="dongModalChiTietTour(); suaTour(tourDangXemChiTiet)">
                                <i class="bx bx-send me-1"></i> {{ (tourDangXemChiTiet.trang_thai_duyet === 'can_bo_sung' || tourDangXemChiTiet.trang_thai_duyet === 'tu_choi') ? 'Bổ Sung & Gửi Duyệt Lại' : 'Sửa & Gửi Duyệt Lại' }}
                            </button>

                            <!-- Button Đóng -->
                            <button type="button" class="btn btn-sm btn-secondary px-3 font-11" data-bs-dismiss="modal"
                                @click="dongModalChiTietTour">
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 1: Thêm / Chỉnh Sửa Tour Mới (Chuẩn Thiết Kế Admin & Đầy Đủ Thông Số Tour) -->
        <div class="modal fade" id="modalTour" tabindex="-1" aria-hidden="true" ref="modalTourRef">
            <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light">
                        <div class="d-flex align-items-center gap-2">
                            <div
                                class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-trip font-22"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">
                                    {{ dangChinhSua ? 'Chỉnh Sửa Thông Tin Tour Du Lịch' : 'Thêm Tour Du Lịch Mới' }}
                                </h5>
                                <small class="text-muted font-11">Cấu hình thông số tour, biểu phí đa tầng và tích hợp
                                    thuật toán AI gợi ý lịch trình</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"
                            @click="dongModalTour"></button>
                    </div>

                    <div class="modal-body p-4 font-13">
                        <div v-if="dangChinhSua" class="mb-3">
                            <div v-if="formTour.ly_do_tu_choi && (formTour.trang_thai_duyet === 'can_bo_sung' || formTour.trang_thai_duyet === 'tu_choi')"
                                class="alert mb-2 py-2 px-3 rounded-3 font-12"
                                :class="formTour.trang_thai_duyet === 'can_bo_sung' ? 'alert-warning' : 'alert-danger'">
                                <div class="fw-bold mb-1">
                                    <i class="bx bx-error-circle me-1"></i>
                                    {{ formTour.trang_thai_duyet === 'can_bo_sung' ? 'Nội dung Admin yêu cầu bổ sung / chỉnh sửa:' : 'Lý do Admin từ chối phê duyệt:' }}
                                </div>
                                <div>{{ formTour.ly_do_tu_choi }}</div>
                            </div>
                            <div class="alert alert-info py-2 px-3 rounded-3 font-11 mb-0">
                                <i class="bx bx-shield-quarter me-1"></i>
                                <strong>Lưu ý quy trình kiểm duyệt:</strong> Mọi cập nhật hoặc bổ sung thông tin tour đều phải gửi lại Ban Quản Trị (Admin) kiểm duyệt lại trước khi mở bán trên sàn.
                            </div>
                        </div>
                        <div class="row g-3">
                            <!-- 1. MÃ TOUR & TÊN TOUR -->
                            <div class="col-md-4">
                                <label class="fw-bold mb-1 text-dark">Mã Tour Tuyến <span
                                        class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-13 font-monospace bg-light"
                                    v-model="formTour.ma_tour" placeholder="#TOUR-DN-..." />
                            </div>
                            <div class="col-md-8">
                                <label class="fw-bold mb-1 text-dark">Tên Tour Tuyến <span
                                        class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="formTour.ten_tour"
                                    placeholder="VD: Tour VIP Bà Nà Hills - Cầu Vàng - Buffet Làng Pháp" />
                            </div>

                            <!-- 2. THỜI LƯỢNG TOUR & ĐỊA BÀN TRỌNG TÂM -->
                            <div class="col-md-6">
                                <label class="fw-bold mb-1 text-dark">Thời Lượng Tour <span
                                        class="text-danger">*</span></label>
                                <select class="form-select rounded-3 font-13 mb-1" v-model="formTour.thoi_luong">
                                    <option value="1_ngay">1 Ngày (Trong ngày)</option>
                                    <option value="nua_ngay">Nửa Ngày (Buổi sáng / chiều)</option>
                                    <option value="2n1d">2 Ngày 1 Đêm</option>
                                    <option value="3n2d">3 Ngày 2 Đêm</option>
                                    <option value="4n3d">4 Ngày 3 Đêm</option>
                                </select>
                                <div class="d-flex gap-1 flex-wrap">
                                    <button type="button" class="btn btn-2xs rounded-pill font-10 px-2"
                                        :class="formTour.thoi_luong === 'nua_ngay' ? 'btn-teal-primary text-white fw-bold' : 'btn-light border'"
                                        @click="datThoiLuongNhanh('nua_ngay')">Nửa ngày</button>
                                    <button type="button" class="btn btn-2xs rounded-pill font-10 px-2"
                                        :class="formTour.thoi_luong === '1_ngay' ? 'btn-teal-primary text-white fw-bold' : 'btn-light border'"
                                        @click="datThoiLuongNhanh('1_ngay')">1 Ngày</button>
                                    <button type="button" class="btn btn-2xs rounded-pill font-10 px-2"
                                        :class="formTour.thoi_luong === '2n1d' ? 'btn-teal-primary text-white fw-bold' : 'btn-light border'"
                                        @click="datThoiLuongNhanh('2n1d')">2N1Đ</button>
                                    <button type="button" class="btn btn-2xs rounded-pill font-10 px-2"
                                        :class="formTour.thoi_luong === '3n2d' ? 'btn-teal-primary text-white fw-bold' : 'btn-light border'"
                                        @click="datThoiLuongNhanh('3n2d')">3N2Đ</button>
                                </div>
                            </div>

                            <div class="col-md-6">
                                <label class="fw-bold mb-1 text-dark">Địa Bàn / Quận Huyện Trọng Tâm</label>
                                <select class="form-select rounded-3 font-13 mb-1" v-model="formTour.quan_huyen">
                                    <option value="Quận Sơn Trà">Quận Sơn Trà</option>
                                    <option value="Quận Hải Châu">Quận Hải Châu</option>
                                    <option value="Quận Ngũ Hành Sơn">Quận Ngũ Hành Sơn</option>
                                    <option value="Huyện Hòa Vang">Huyện Hòa Vang (Bà Nà / Suối Mơ)</option>
                                    <option value="Quận Liên Chiểu">Quận Liên Chiểu (Đèo Hải Vân)</option>
                                    <option value="Quận Cẩm Lệ">Quận Cẩm Lệ</option>
                                    <option value="Toàn TP. Đà Nẵng">Toàn TP. Đà Nẵng & Phụ cận</option>
                                </select>
                                <small class="text-muted font-11">Khu vực trọng điểm phục vụ đón khách & tham quan
                                    chính</small>
                            </div>

                            <!-- 3.A: KHI TẠO TOUR MỚI (!dangChinhSua): LỘ TRÌNH ĐIỂM DỪNG & BẢN ĐỒ VẼ ĐƯỜNG ĐI -->
                            <div v-if="!dangChinhSua" class="col-12">
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <label class="fw-bold mb-0 text-dark d-flex align-items-center gap-1 font-13">
                                        <i class="bx bx-map-pin text-teal-primary font-16"></i>
                                        <span>Lộ Trình Điểm Dừng & Tuyến Tham Quan <span class="text-danger">*</span></span>
                                    </label>
                                    <span class="badge bg-light text-teal border font-10">
                                        <i class="bx bx-git-branch me-1"></i> Tự động nối trạm khi chọn điểm
                                    </span>
                                </div>

                                <!-- Danh Sách Các Trạm Dừng (Trạm 1 đón khách, Trạm 2, 3.. dừng chân) -->
                                <div class="d-flex flex-column gap-2 mb-2">
                                    <div v-for="(tram, chiSoTram) in formTour.danhSachDiemDung" :key="tram.id || chiSoTram"
                                        class="border rounded-3 p-2 bg-white shadow-2xs position-relative"
                                        :class="chiSoTram === 0 ? 'border-teal-primary' : 'border-light-subtle'">
                                        <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
                                            <div class="d-flex align-items-center gap-1">
                                                <span class="badge rounded-pill font-10 px-2 py-0-5 d-flex align-items-center gap-1"
                                                    :class="chiSoTram === 0 ? 'bg-teal-primary text-white' : 'bg-light text-dark border'">
                                                    <i :class="chiSoTram === 0 ? 'bx bx-flag font-12' : 'bx bx-map font-12'"></i>
                                                    {{ chiSoTram === 0 ? 'Trạm 1: Điểm đón / Khởi hành' : `Trạm ${chiSoTram + 1}: Điểm tham quan / Dừng chân` }}
                                                </span>
                                                <small v-if="chiSoTram === 0" class="text-danger font-10 fw-bold">* Bắt buộc</small>
                                            </div>

                                            <div class="d-flex align-items-center gap-1">
                                                <span v-if="tram.vi_do && tram.kinh_do" class="font-10 text-muted font-monospace d-none d-sm-inline">
                                                    ({{ Number(tram.vi_do).toFixed(3) }}, {{ Number(tram.kinh_do).toFixed(3) }})
                                                </span>
                                                <button v-if="formTour.danhSachDiemDung.length > 1 && chiSoTram > 0"
                                                    type="button" class="btn btn-2xs btn-outline-danger border-0 p-1"
                                                    @click="xoaTramDung(chiSoTram)" title="Xóa trạm này">
                                                    <i class="bx bx-trash font-14"></i>
                                                </button>
                                                <button v-else-if="tram.ten_diem"
                                                    type="button" class="btn btn-2xs btn-light border-0 p-1 text-muted"
                                                    @click="xoaNoiDungTram(chiSoTram)" title="Xóa chọn lại">
                                                    <i class="bx bx-x font-14"></i>
                                                </button>
                                            </div>
                                        </div>

                                        <!-- Input chọn/tìm kiếm điểm từ Database -->
                                        <div class="position-relative">
                                            <div class="input-group input-group-sm">
                                                <span class="input-group-text bg-light text-teal-primary border-end-0">
                                                    <i class="bx bx-search-alt font-14"></i>
                                                </span>
                                                <input type="text" class="form-control font-12 border-start-0"
                                                    v-model="tram.ten_diem"
                                                    @focus="moGoiYChoTram(chiSoTram)"
                                                    @input="moGoiYChoTram(chiSoTram)"
                                                    :placeholder="chiSoTram === 0 ? 'Tìm hoặc chọn điểm đón (VD: Sân Bay, Novotel, Cầu Rồng...)' : `Nhập hoặc chọn điểm dừng tiếp theo cho trạm ${chiSoTram + 1}...`" />
                                                <button v-if="tram.ten_diem" type="button" class="btn btn-outline-secondary border font-11 px-2"
                                                    @click="xoaNoiDungTram(chiSoTram)" title="Xóa">
                                                    <i class="bx bx-x"></i>
                                                </button>
                                            </div>

                                            <!-- Dropdown gợi ý điểm từ CSDL cho trạm này -->
                                            <div v-if="tram.hien_goi_y && layGoiYChoTram(tram.ten_diem).length"
                                                class="position-absolute start-0 end-0 bg-white border rounded-3 shadow-lg p-1 mt-1"
                                                style="z-index: 1055; max-height: 200px; overflow-y: auto;">
                                                <div class="px-2 py-1 border-bottom d-flex justify-content-between align-items-center bg-light rounded-top">
                                                    <span class="font-10 fw-bold text-teal-primary text-uppercase">
                                                        <i class="bx bx-map-pin me-1"></i> Điểm đến sẵn có ({{ layGoiYChoTram(tram.ten_diem).length }} kết quả)
                                                    </span>
                                                    <button type="button" class="btn btn-2xs text-muted" @click="tram.hien_goi_y = false">
                                                        <i class="bx bx-x font-14"></i>
                                                    </button>
                                                </div>
                                                <div v-for="poi in layGoiYChoTram(tram.ten_diem)" :key="poi.ma_dia_diem"
                                                    class="p-2 border-bottom hover-bg-light cursor-pointer transition-all d-flex align-items-center justify-content-between gap-2"
                                                    @mousedown="chonPoiChoTram(chiSoTram, poi)">
                                                    <div class="d-flex align-items-center gap-2 overflow-hidden">
                                                        <div class="rounded-circle p-1 bg-teal-soft text-teal-primary flex-shrink-0">
                                                            <i class="bx bx-navigation font-12"></i>
                                                        </div>
                                                        <div class="text-truncate">
                                                            <div class="font-12 fw-bold text-dark text-truncate">{{ poi.ten_dia_diem }}</div>
                                                            <small class="text-muted font-10 text-truncate d-block">{{ poi.dia_chi }}</small>
                                                        </div>
                                                    </div>
                                                    <span class="badge bg-light text-secondary border font-9 flex-shrink-0">{{ poi.ten_danh_muc || 'Điểm đến' }}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Gợi Ý Nhanh Chỉ hiển thị ở Trạm 1 -->
                                        <div v-if="chiSoTram === 0" class="d-flex gap-1 flex-wrap mt-1">
                                            <span class="font-10 text-muted align-self-center me-1"><i
                                                    class="bx bx-bulb text-warning"></i> Nhanh:</span>
                                            <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                                @click="datNhanhChoTram(chiSoTram, 'Sân bay Quốc tế Đà Nẵng')">Sân bay Đà Nẵng</button>
                                            <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                                @click="datNhanhChoTram(chiSoTram, 'Bãi Biển Mỹ Khê')">Bãi tắm Mỹ Khê</button>
                                            <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                                @click="datNhanhChoTram(chiSoTram, 'Cầu Rồng Đà Nẵng')">Cầu Rồng</button>
                                            <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                                @click="datNhanhChoTram(chiSoTram, 'Khách sạn Novotel Danang Premier Han River')">Novotel Sông Hàn</button>
                                            <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                                @click="datNhanhChoTram(chiSoTram, 'Bà Nà Hills')">Bà Nà Hills</button>
                                        </div>
                                    </div>
                                </div>

                                <!-- Thanh công cụ thêm trạm thủ công & Đếm trạm -->
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <button type="button" class="btn btn-2xs btn-outline-teal rounded-pill font-11 px-3 d-flex align-items-center gap-1"
                                        @click="themTramDung()">
                                        <i class="bx bx-plus-circle font-14"></i> Thêm điểm dừng tiếp theo
                                    </button>
                                    <span class="font-11 text-muted">
                                        Đã thiết lập: <strong class="text-teal-primary">{{ danhSachDiemDungHopLe.length }}</strong> trạm dừng
                                    </span>
                                </div>

                                <!-- Bản Đồ Lộ Trình Tuyến Điểm & Đường Đi Thực Tế -->
                                <div class="rounded-3 border overflow-hidden position-relative shadow-2xs">
                                    <div id="modalPickupPointMap" style="width: 100%; height: 260px; z-index: 1;"></div>
                                    
                                    <!-- Thống kê lộ trình trên bản đồ -->
                                    <div class="position-absolute bottom-0 start-0 m-2 p-1 px-2 rounded-2 bg-dark bg-opacity-75 text-white font-10 d-flex align-items-center gap-2 z-3">
                                        <span class="d-flex align-items-center gap-1">
                                            <i class="bx bx-trip text-warning"></i>
                                            <span>{{ danhSachDiemDungHopLe.length }} điểm dừng</span>
                                        </span>
                                        <span v-if="quangDuongDiemDon" class="text-white-50">|</span>
                                        <span v-if="quangDuongDiemDon" class="text-teal-300 fw-bold">
                                            <i class="bx bx-navigation text-info me-1"></i>{{ quangDuongDiemDon }}
                                        </span>
                                        <span v-if="thoiLuongDiemDon" class="text-white-50">|</span>
                                        <span v-if="thoiLuongDiemDon" class="text-warning">
                                            <i class="bx bx-time-five me-1"></i>{{ thoiLuongDiemDon }}
                                        </span>
                                    </div>

                                    <!-- Nút hành động bản đồ -->
                                    <div class="position-absolute top-0 end-0 m-2 z-3 d-flex gap-1">
                                        <button type="button" class="btn btn-2xs bg-white text-dark shadow-sm border font-10 py-1 px-2 rounded-2"
                                            @click="dinhViLaiBanDoDiemDon" title="Bao quát toàn tuyến">
                                            <i class="bx bx-crosshair me-1 text-teal-primary"></i> Bao quát lộ trình
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <!-- 3.B: KHI CẬP NHẬT TOUR (dangChinhSua): CHỈ CẬP NHẬT ĐIỂM ĐÓN CƠ BẢN (KHÔNG BAO GỒM TUYẾN ĐƯỜNG ĐI) -->
                            <div v-else class="col-12">
                                <label class="fw-bold mb-1 text-dark d-flex justify-content-between align-items-center">
                                    <span>Điểm Đón / Điểm Tập Trung Khởi Hành <span class="text-danger">*</span></span>
                                    <span class="text-muted font-11"><i class="bx bx-info-circle me-1"></i> Cập nhật thông tin cơ bản</span>
                                </label>
                                
                                <div class="position-relative">
                                    <div class="input-group">
                                        <span class="input-group-text bg-white text-teal-primary border-end-0">
                                            <i class="bx bx-map-pin font-16"></i>
                                        </span>
                                        <input type="text" class="form-control font-13 border-start-0"
                                            v-model="formTour.diem_don"
                                            @focus="hienGoiYDiemDon = true"
                                            @input="hienGoiYDiemDon = true"
                                            placeholder="Nhập hoặc chọn điểm đón khách khởi hành..." />
                                        <button v-if="formTour.diem_don" type="button" class="btn btn-outline-secondary border font-11 px-2"
                                            @click="formTour.diem_don = ''; hienGoiYDiemDon = true;" title="Xóa">
                                            <i class="bx bx-x"></i>
                                        </button>
                                    </div>

                                    <!-- Dropdown Gợi Ý Danh Sách Điểm Từ Database -->
                                    <div v-if="hienGoiYDiemDon && danhSachPoiGoiY.length"
                                        class="position-absolute start-0 end-0 bg-white border rounded-3 shadow-lg p-1 mt-1"
                                        style="z-index: 1055; max-height: 220px; overflow-y: auto;">
                                        <div class="px-2 py-1-5 border-bottom d-flex justify-content-between align-items-center bg-light rounded-top">
                                            <span class="font-10 fw-bold text-teal-primary text-uppercase">
                                                <i class="bx bx-map-pin me-1"></i> Điểm đón có sẵn trong CSDL ({{ danhSachPoiGoiY.length }} kết quả)
                                            </span>
                                            <button type="button" class="btn btn-2xs text-muted" @click="hienGoiYDiemDon = false">
                                                <i class="bx bx-x font-14"></i>
                                            </button>
                                        </div>
                                        <div v-for="poi in danhSachPoiGoiY" :key="poi.ma_dia_diem"
                                            class="p-2 border-bottom hover-bg-light cursor-pointer transition-all d-flex align-items-center justify-content-between gap-2"
                                            @mousedown="chonPoiChoDiemDonEdit(poi)">
                                            <div class="d-flex align-items-center gap-2 overflow-hidden">
                                                <div class="rounded-circle p-1-5 bg-teal-soft text-teal-primary flex-shrink-0">
                                                    <i class="bx bx-navigation font-14"></i>
                                                </div>
                                                <div class="text-truncate">
                                                    <div class="font-12 fw-bold text-dark text-truncate">{{ poi.ten_dia_diem }}</div>
                                                    <small class="text-muted font-10 text-truncate d-block">{{ poi.dia_chi }}</small>
                                                </div>
                                            </div>
                                            <span class="badge bg-light text-secondary border font-9 flex-shrink-0">{{ poi.ten_danh_muc || 'Điểm đến' }}</span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Gợi Ý Nhanh Điểm Đón Phổ Biến -->
                                <div class="d-flex gap-1 flex-wrap mt-1 mb-2">
                                    <span class="font-10 text-muted align-self-center me-1"><i
                                            class="bx bx-bulb text-warning"></i> Nhanh:</span>
                                    <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                        @click="datDiemDonNhanhEdit('Sân bay Quốc tế Đà Nẵng')">Sân bay Đà Nẵng</button>
                                    <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                        @click="datDiemDonNhanhEdit('Bãi Biển Mỹ Khê')">Bãi tắm Mỹ Khê</button>
                                    <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                        @click="datDiemDonNhanhEdit('Cầu Rồng Đà Nẵng')">Cầu Rồng</button>
                                    <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                        @click="datDiemDonNhanhEdit('Khách sạn Novotel Danang Premier Han River')">Novotel Sông Hàn</button>
                                    <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                        @click="datDiemDonNhanhEdit('Bà Nà Hills')">Bà Nà Hills</button>
                                </div>

                                <!-- Hướng dẫn liên kết sang trang Tuyến Điểm để quản lý trạm dừng & bản đồ -->
                                <div class="p-2-5 px-3 rounded-3 bg-light border d-flex align-items-center justify-content-between font-11">
                                    <div class="d-flex align-items-center gap-2 text-secondary">
                                        <i class="bx bx-map-alt text-teal-primary font-16"></i>
                                        <span>Quản lý lộ trình các trạm dừng và tuyến đường đi bản đồ chi tiết của tour:</span>
                                    </div>
                                    <button type="button" class="btn btn-2xs btn-outline-teal fw-semibold rounded-pill px-2-5 text-nowrap"
                                        @click="chuyenSangQuanLyTuyenDiem">
                                        <i class="bx bx-link-external me-1"></i> Quản lý Tuyến Điểm
                                    </button>
                                </div>
                            </div>

                            <!-- 4. HÌNH ẢNH ĐẠI DIỆN TOUR (PHONG CÁCH ADMIN KHO DIA DIEM) -->
                            <div class="col-12">
                                <label class="fw-bold mb-1 d-flex justify-content-between align-items-center text-dark">
                                    <span>Hình Ảnh Đại Diện Tour Tuyến</span>
                                    <span class="text-muted font-11">JPG, PNG, WEBP (Khuyên dùng tỉ lệ 16:9, tối đa
                                        10MB)</span>
                                </label>
                                <div class="p-3 rounded-3 border bg-light">
                                    <div class="row g-3 align-items-center">
                                        <div class="col-12 col-sm-4 text-center">
                                            <div class="position-relative rounded-3 overflow-hidden border bg-white shadow-2xs mx-auto"
                                                style="width: 100%; max-width: 220px; height: 125px;">
                                                <img v-if="formTour.hinh_anh" :src="formTour.hinh_anh"
                                                    class="w-100 h-100 object-fit-cover" alt="Preview ảnh tour" />
                                                <div v-else
                                                    class="w-100 h-100 d-flex flex-column align-items-center justify-content-center text-muted font-11 p-2">
                                                    <i class="bx bx-image-add font-28 mb-1 text-teal-primary"></i>
                                                    <span>Chưa có ảnh đại diện</span>
                                                </div>
                                                <span v-if="formTour.hinh_anh"
                                                    class="position-absolute bottom-0 start-0 m-1 badge bg-dark bg-opacity-75 font-9">
                                                    {{ formTour.ma_tour || 'PREVIEW' }}
                                                </span>
                                            </div>
                                        </div>
                                        <div class="col-12 col-sm-8">
                                            <div class="d-flex flex-wrap gap-2 mb-2">
                                                <label
                                                    class="btn btn-sm btn-outline-teal rounded-pill px-3 font-12 fw-semibold cursor-pointer mb-0">
                                                    <i class="bx bx-upload me-1"></i> Chọn Ảnh Từ Máy
                                                    <input type="file" ref="fileAnhTour" accept="image/*" class="d-none"
                                                        @change="xuLyChonAnhTour" />
                                                </label>
                                                <button v-if="formTour.hinh_anh" type="button"
                                                    class="btn btn-sm btn-outline-danger rounded-pill px-3 font-12 fw-semibold"
                                                    @click="xoaAnhTour">
                                                    <i class="bx bx-trash me-1"></i> Xóa Ảnh
                                                </button>
                                            </div>
                                            <div class="input-group input-group-sm">
                                                <span
                                                    class="input-group-text bg-white border-end-0 text-muted font-11"><i
                                                        class="bx bx-link"></i> Hoặc link ảnh</span>
                                                <input type="text" class="form-control font-12 border-start-0"
                                                    v-model="formTour.hinh_anh"
                                                    placeholder="Dán link ảnh (https://...)" />
                                            </div>
                                            <small class="text-muted font-10 d-block mt-1">Ảnh đại diện chất lượng cao
                                                sẽ được ưu tiên hiển thị trên cổng đề xuất SmartTrip AI</small>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- 5. BIỂU GIÁ TOUR ĐA TẦNG (CHỌN MỨC HAY DÙNG + TỰ TÍNH GIÁ TRẺ EM) -->
                            <div class="col-12">
                                <label class="fw-bold mb-1 text-dark d-flex justify-content-between align-items-center">
                                    <span>Biểu Phí Tour Du Lịch Áp Dụng (VNĐ / Khách) <span
                                            class="text-danger">*</span></span>
                                    <span class="text-muted font-11">Giá trọn gói niêm yết</span>
                                </label>
                                <div class="p-3 rounded-3 border bg-light">
                                    <div class="row g-3">
                                        <!-- Giá Người Lớn -->
                                        <div class="col-md-4">
                                            <label class="font-11 text-dark fw-bold d-block mb-1">NGƯỜI LỚN (&ge;12T)
                                                <span class="text-danger">*</span></label>
                                            <div class="input-group input-group-sm mb-1">
                                                <input type="number"
                                                    class="form-control font-13 fw-bold text-teal-primary rounded-start-3"
                                                    v-model.number="formTour.gia_nguoi_lon" min="0" step="10000"
                                                    @input="tinhGiaTreEmTuDong" />
                                                <span class="input-group-text bg-white font-11">VNĐ</span>
                                            </div>
                                            <div class="d-flex gap-1 flex-wrap">
                                                <button type="button"
                                                    class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                                    @click="datGiaNguoiLonNhanh(550000)">550k</button>
                                                <button type="button"
                                                    class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                                    @click="datGiaNguoiLonNhanh(750000)">750k</button>
                                                <button type="button"
                                                    class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                                    @click="datGiaNguoiLonNhanh(1250000)">1.25M</button>
                                                <button type="button"
                                                    class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                                    @click="datGiaNguoiLonNhanh(2850000)">2.85M</button>
                                            </div>
                                        </div>

                                        <!-- Giá Trẻ Em -->
                                        <div class="col-md-4">
                                            <div class="d-flex justify-content-between align-items-center mb-1">
                                                <label class="font-11 text-dark fw-bold mb-0">TRẺ EM (5-11T)</label>
                                                <button type="button"
                                                    class="btn btn-link p-0 font-10 text-teal-primary text-decoration-none"
                                                    @click="tinhGiaTreEmTuDong">
                                                    <i class="bx bx-calculator"></i> Tính 70%
                                                </button>
                                            </div>
                                            <div class="input-group input-group-sm mb-1">
                                                <input type="number"
                                                    class="form-control font-13 fw-bold text-teal-deep rounded-start-3"
                                                    v-model.number="formTour.gia_tre_em" min="0" step="10000" />
                                                <span class="input-group-text bg-white font-11">VNĐ</span>
                                            </div>
                                            <div class="d-flex gap-1 flex-wrap">
                                                <button type="button"
                                                    class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                                    @click="formTour.gia_tre_em = 0">Miễn phí</button>
                                                <button type="button"
                                                    class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                                    @click="formTour.gia_tre_em = 380000">380k</button>
                                                <button type="button"
                                                    class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                                    @click="formTour.gia_tre_em = 500000">500k</button>
                                                <button type="button"
                                                    class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                                    @click="formTour.gia_tre_em = 850000">850k</button>
                                            </div>
                                        </div>

                                        <!-- Giá Em Bé -->
                                        <div class="col-md-4">
                                            <label class="font-11 text-dark fw-bold d-block mb-1">EM BÉ (&lt;5T)</label>
                                            <div class="input-group input-group-sm mb-1">
                                                <input type="text"
                                                    class="form-control font-12 fw-bold text-approved rounded-start-3"
                                                    v-model="formTour.gia_em_be_text" placeholder="Miễn phí (0đ)" />
                                                <span class="input-group-text bg-white font-11"><i
                                                        class="bx bx-baby"></i></span>
                                            </div>
                                            <div class="d-flex gap-1 flex-wrap">
                                                <button type="button" class="btn btn-2xs rounded-pill font-9 px-1-5"
                                                    :class="formTour.gia_em_be_text === 'Miễn phí (0đ)' ? 'btn-teal-primary text-white fw-bold' : 'btn-light border'"
                                                    @click="formTour.gia_em_be_text = 'Miễn phí (0đ)'; formTour.gia_em_be = 0;">Miễn
                                                    phí (0đ)</button>
                                                <button type="button" class="btn btn-2xs rounded-pill font-9 px-1-5"
                                                    :class="formTour.gia_em_be_text === '100.000 đ' ? 'btn-teal-primary text-white fw-bold' : 'btn-light border'"
                                                    @click="formTour.gia_em_be_text = '100.000 đ'; formTour.gia_em_be = 100000;">100.000đ</button>
                                                <button type="button" class="btn btn-2xs rounded-pill font-9 px-1-5"
                                                    :class="formTour.gia_em_be_text === 'Không nhận' ? 'btn-danger text-white fw-bold' : 'btn-light border'"
                                                    @click="formTour.gia_em_be_text = 'Không nhận'; formTour.gia_em_be = -1;">Không
                                                    nhận</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- 6. LỊCH KHỞI HÀNH ĐỊNH KỲ -->
                            <div class="col-md-6">
                                <label class="fw-bold mb-1 text-dark">Lịch Khởi Hành Định Kỳ <span
                                        class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-13 mb-1"
                                    v-model="formTour.lich_khoi_hanh"
                                    placeholder="VD: Hàng ngày hoặc Thứ 3, Thứ 6 & Chủ Nhật" />
                                <div class="d-flex gap-1 flex-wrap">
                                    <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                        @click="datLichKhoiHanhNhanh('Hàng ngày')">Hàng ngày</button>
                                    <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                        @click="datLichKhoiHanhNhanh('Thứ 3, Thứ 5 & Thứ 7')">Thứ 3, 5, 7</button>
                                    <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                        @click="datLichKhoiHanhNhanh('Thứ 7 & Chủ Nhật')">Thứ 7 & CN</button>
                                    <button type="button" class="btn btn-2xs btn-light border rounded-pill font-10 px-2"
                                        @click="datLichKhoiHanhNhanh('Theo yêu cầu đoàn riêng')">Theo yêu cầu
                                        đoàn</button>
                                </div>
                            </div>

                            <!-- 7. THẺ PHÂN LOẠI SỞ THÍCH (#TAGS - GIỐNG ADMIN KHO DIA DIEM) -->
                            <div class="col-md-6">
                                <div class="d-flex justify-content-between align-items-center mb-1">
                                    <label class="fw-bold mb-0 text-dark">Thẻ Trải Nghiệm (#Tags)</label>
                                    <span class="text-muted font-11">Đã chọn {{ (formTour.cacThe || []).length }}
                                        thẻ</span>
                                </div>
                                <div class="d-flex flex-wrap gap-1 p-2 rounded-3 border bg-light"
                                    style="max-height: 80px; overflow-y: auto;">
                                    <button v-for="t in danhSachTagTour" :key="t" type="button"
                                        class="btn btn-sm rounded-pill font-10 py-0-5 px-2 transition-all d-inline-flex align-items-center gap-1"
                                        :style="daChonTheTour(t) ? 'background-color: #0F766E; color: #FFFFFF; border: 1px solid #0F766E;' : 'background-color: #FFFFFF; color: #334155; border: 1px solid #CBD5E1;'"
                                        @click="chuyenChonTheTour(t)">
                                        <i class="bx"
                                            :class="daChonTheTour(t) ? 'bx-check font-12' : 'bx-plus font-11 text-muted'"></i>
                                        <span>#{{ t }}</span>
                                    </button>
                                </div>
                            </div>

                            <!-- 8. DỊCH VỤ BAO GỒM & KHÔNG BAO GỒM -->
                            <div class="col-md-6">
                                <label class="fw-bold mb-1 text-success d-flex align-items-center gap-1">
                                    <i class="bx bx-check-circle"></i> Dịch Vụ Đã Bao Gồm Trong Tour
                                </label>
                                <textarea class="form-control rounded-3 font-12 mb-1" rows="3"
                                    v-model="formTour.noi_dung_bao_gom"
                                    placeholder="Nhập các dịch vụ đã bao gồm trong giá vé..."></textarea>
                                <div class="d-flex gap-1 flex-wrap">
                                    <button type="button"
                                        class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                        @click="themTienIchBaoGom('Xe du lịch đời mới')">+ Xe đưa đón</button>
                                    <button type="button"
                                        class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                        @click="themTienIchBaoGom('HDV suốt tuyến')">+ HDV</button>
                                    <button type="button"
                                        class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                        @click="themTienIchBaoGom('Vé tham quan các điểm')">+ Vé tham quan</button>
                                    <button type="button"
                                        class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                        @click="themTienIchBaoGom('Bảo hiểm du lịch 50tr')">+ Bảo hiểm 50tr</button>
                                    <button type="button"
                                        class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                        @click="themTienIchBaoGom('Nước suối 500ml/ngày')">+ Nước uống</button>
                                </div>
                            </div>

                            <div class="col-md-6">
                                <label class="fw-bold mb-1 text-danger-semantic d-flex align-items-center gap-1">
                                    <i class="bx bx-x-circle"></i> Dịch Vụ Chưa Bao Gồm / Phụ Thu
                                </label>
                                <textarea class="form-control rounded-3 font-12 mb-1" rows="3"
                                    v-model="formTour.noi_dung_khong_bao_gom"
                                    placeholder="Nhập các chi phí phát sinh, không bao gồm..."></textarea>
                                <div class="d-flex gap-1 flex-wrap">
                                    <button type="button"
                                        class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                        @click="themTienIchKhongBaoGom('Chi phí cá nhân')">+ Chi phí cá nhân</button>
                                    <button type="button"
                                        class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                        @click="themTienIchKhongBaoGom('Thuế VAT (8%)')">+ VAT 8%</button>
                                    <button type="button"
                                        class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                        @click="themTienIchKhongBaoGom('Tiền tip tự nguyện cho HDV & tài xế')">+ Tiền
                                        tip</button>
                                    <button type="button"
                                        class="btn btn-2xs btn-light border rounded-pill font-9 px-1-5"
                                        @click="themTienIchKhongBaoGom('Phụ thu phòng đơn khách sạn')">+ Phòng
                                        đơn</button>
                                </div>
                            </div>

                            <!-- 9. MÔ TẢ TỔNG QUAN HÀNH TRÌNH -->
                            <div class="col-12">
                                <label class="fw-bold mb-1 text-dark">Mô Tả Tổng Quan Hành Trình & Trải Nghiệm Điểm
                                    Đến</label>
                                <textarea class="form-control rounded-3 font-12" rows="3" v-model="formTour.mo_ta"
                                    placeholder="Mô tả tóm tắt điểm nhấn của chuyến đi, trải nghiệm văn hóa, ẩm thực hoặc thiên nhiên..."></textarea>
                            </div>
                        </div>
                    </div>

                    <div
                        class="modal-footer p-3 px-4 bg-light border-top d-flex justify-content-between align-items-center">
                        <button type="button" class="btn btn-sm btn-light border rounded-pill px-4 font-12 fw-semibold"
                            data-bs-dismiss="modal" @click="dongModalTour">
                            Hủy Bỏ
                        </button>
                        <button type="button"
                            class="btn btn-sm btn-teal-primary text-white rounded-pill px-4 font-12 fw-bold shadow-sm d-flex align-items-center gap-1"
                            @click="luuTour">
                            <i class="bx bx-send font-16"></i> {{ dangChinhSua ? 'Gửi Lại Admin Kiểm Duyệt' : 'Gửi Admin Kiểm Duyệt' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 2: Tuyến Bản Đồ & Thời Tiết Đà Nẵng -->
        <div class="modal fade" id="modalOSM" tabindex="-1" aria-hidden="true" ref="modalOSMRef">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div
                        class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div
                                class="modal-header-icon bg-teal-accent text-teal-deep rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-map-alt font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Lộ Trình Tuyến Điểm & Dự Báo Thời Tiết Bản Đồ</h5>
                                <small class="text-muted">{{ tourDangXem?.ten_tour }} ({{ tourDangXem?.ma_tour
                                    }})</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"
                            @click="dongModalBanDo"></button>
                    </div>

                    <div class="modal-body p-4">
                        <!-- Live Da Nang Weather Summary Card -->
                        <div v-if="thoiTietDaNang"
                            class="p-3 mb-3 rounded-3 bg-light border d-flex flex-wrap align-items-center justify-content-between gap-2 font-12">
                            <div class="d-flex align-items-center gap-2">
                                <div class="p-2 bg-teal-soft text-teal-primary rounded-circle">
                                    <i class="bx bx-sun font-20"></i>
                                </div>
                                <div>
                                    <div class="fw-bold text-dark">Thời Tiết Đà Nẵng Hôm Nay: {{
                                        thoiTietDaNang.nhietDo }}°C</div>
                                    <small class="text-muted">{{ thoiTietDaNang.moTa }} • Cảm giác như {{
                                        thoiTietDaNang.camGiacNhu }}°C</small>
                                </div>
                            </div>
                            <div class="d-flex align-items-center gap-3 font-11 text-secondary">
                                <span><i class="bx bx-droplet text-info me-1"></i>Độ ẩm: {{ thoiTietDaNang.doAm
                                    }}%</span>
                                <span><i class="bx bx-wind text-teal-primary me-1"></i>Gió: {{ thoiTietDaNang.tocDoGio
                                    }} km/h</span>
                                <span class="badge badge-soft-approved"><i class="bx bx-check me-1"></i>Lộ trình an
                                    toàn</span>
                            </div>
                        </div>

                        <!-- Leaflet Route Map -->
                        <div id="tourOsmMap"
                            style="height: 320px; width: 100%; border-radius: 16px; margin-bottom: 12px; z-index: 1;">
                        </div>

                        <div class="d-flex flex-wrap gap-2 font-11">
                            <span class="badge bg-light text-dark border p-2"><i
                                    class="bx bx-navigation text-info-semantic me-1"></i> Điểm dừng: {{
                                cacDiemDungDangXem.length || '3' }} trạm</span>
                            <span class="badge bg-light text-dark border p-2"><i
                                    class="bx bx-trip text-teal-primary me-1"></i> Quãng đường thực tế: {{ quangDuongDangXem || '~13.8 km' }}</span>
                            <span v-if="thoiLuongDangXem" class="badge bg-light text-dark border p-2"><i
                                    class="bx bx-time-five text-warning me-1"></i> Thời gian: {{ thoiLuongDangXem }}</span>
                            <span class="badge bg-light text-dark border p-2"><i
                                    class="bx bx-check-shield text-approved me-1"></i> Lộ trình bám sát đường phố thực tế (không cắt ngang)</span>
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end">
                        <button type="button" class="btn btn-sm btn-secondary px-4" data-bs-dismiss="modal"
                            @click="dongModalBanDo">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 3: Chính Sách Hoàn Hủy Tour -->
        <div class="modal fade" id="modalChinhSach" tabindex="-1" aria-hidden="true" ref="modalChinhSachRef">
            <div class="modal-dialog modal-md modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div
                        class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div
                                class="modal-header-icon bg-teal-deep text-white rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-shield-quarter font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Chính Sách Hoàn Hủy Tour Quy Định</h5>
                                <small class="text-muted">Cơ sở dữ liệu: chinh_sach_huy_tour</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"
                            @click="dongModalChinhSach"></button>
                    </div>

                    <div class="modal-body p-4 font-12">
                        <div v-if="chinhSachDangXem.length > 0" class="d-flex flex-column gap-2 mb-3">
                            <div
                                v-for="(cs, idx) in chinhSachDangXem"
                                :key="cs.ma_chinh_sach || idx"
                                class="p-2 px-3 rounded-3 bg-light border d-flex justify-content-between align-items-center">
                                <span>
                                    <template v-if="idx === 0">Hủy trước ≥ {{ cs.so_gio_truoc_khoi_hanh }} giờ:</template>
                                    <template v-else>Hủy từ {{ cs.so_gio_truoc_khoi_hanh }}h đến {{ chinhSachDangXem[idx - 1].so_gio_truoc_khoi_hanh }}h:</template>
                                </span>
                                <strong :class="Number(cs.ti_le_hoan_tien) >= 90 ? 'text-approved' : (Number(cs.ti_le_hoan_tien) >= 50 ? 'text-pending' : 'text-danger-semantic')">
                                    Hoàn tiền {{ Number(cs.ti_le_hoan_tien) }}%
                                </strong>
                            </div>
                            <div
                                class="p-2 px-3 rounded-3 bg-light border d-flex justify-content-between align-items-center">
                                <span>Hủy dưới {{ chinhSachDangXem[chinhSachDangXem.length - 1].so_gio_truoc_khoi_hanh }}h hoặc không đến:</span>
                                <strong class="text-danger-semantic">Không hoàn tiền (0%)</strong>
                            </div>
                        </div>
                        <div v-else class="p-3 rounded-3 bg-light border text-muted mb-3">
                            Vui lòng chọn chi tiết một tour cụ thể để xem chính sách hoàn hủy từ bảng <code>chinh_sach_huy_tours</code>.
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end">
                        <button type="button" class="btn btn-sm btn-secondary px-4" data-bs-dismiss="modal"
                            @click="dongModalChinhSach">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL XEM CHI TIẾT DANH SÁCH LỊCH KHỞI HÀNH CỦA TOUR -->
        <div class="modal fade" id="modalXemLichTour" tabindex="-1" aria-hidden="true" ref="modalXemLichTourRef">
            <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden" v-if="tourDangXemLich">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-calendar-event font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Lịch Khởi Hành Của Tour</h5>
                                <small class="text-muted">{{ tourDangXemLich.ma_tour }} • {{ tourDangXemLich.ten_tour }}</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalXemLichKhoiHanh"></button>
                    </div>

                    <div class="modal-body p-4">
                        <!-- Summary Stats Bar -->
                        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 p-3 bg-light rounded-3 border mb-3">
                            <div class="d-flex align-items-center gap-3">
                                <div>
                                    <div class="font-11 text-muted text-uppercase fw-bold">Tổng số lịch đã tạo</div>
                                    <div class="fw-bold font-18 text-dark">{{ tourDangXemLich.so_lich_tong || danhSachLichCuaTour.length }} đợt</div>
                                </div>
                                <div class="vr"></div>
                                <div>
                                    <div class="font-11 text-muted text-uppercase fw-bold">Lịch đang mở bán</div>
                                    <div class="fw-bold font-18 text-approved">{{ tourDangXemLich.so_lich_khoi_hanh || 0 }} đợt</div>
                                </div>
                            </div>
                            <router-link to="/doitac/lich-khoi-hanh" class="btn btn-sm btn-teal-primary text-white rounded-3 px-3 fw-semibold font-12" @click="dongModalXemLichKhoiHanh">
                                <i class="bx bx-cog me-1"></i> Quản Lý Chi Tiết & Lập Lịch Mới
                            </router-link>
                        </div>

                        <!-- Schedule List Table -->
                        <div class="table-responsive rounded-3 border" v-if="danhSachLichCuaTour.length > 0">
                            <table class="table table-hover align-middle mb-0 font-13">
                                <thead class="table-light font-12 text-secondary">
                                    <tr>
                                        <th class="ps-3">MÃ LỊCH</th>
                                        <th>NGÀY KHỞI HÀNH</th>
                                        <th>GIỜ ĐI</th>
                                        <th>CHỖ CÒN LẠI</th>
                                        <th>TRẠNG THÁI</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="lkh in danhSachLichCuaTour" :key="lkh.ma_lich_khoi_hanh">
                                        <td class="ps-3 font-monospace fw-bold text-dark">
                                            #{{ lkh.ma_lich_khoi_hanh }}
                                        </td>
                                        <td>
                                            <div class="fw-bold text-dark">
                                                <i class="bx bx-calendar text-teal-primary me-1"></i>
                                                {{ dinhDangNgayVN(lkh.ngay_khoi_hanh) }}
                                            </div>
                                            <small class="text-muted" v-if="lkh.ngay_ket_thuc_du_kien && lkh.ngay_ket_thuc_du_kien !== lkh.ngay_khoi_hanh">
                                                Đến: {{ dinhDangNgayVN(lkh.ngay_ket_thuc_du_kien) }}
                                            </small>
                                        </td>
                                        <td>
                                            <span class="badge bg-light text-dark border font-11 px-2 py-1">
                                                <i class="bx bx-time-five me-1 text-teal-primary"></i>{{ lkh.gio_khoi_hanh ? String(lkh.gio_khoi_hanh).slice(0, 5) : '07:30' }}
                                            </span>
                                        </td>
                                        <td>
                                            <span class="fw-bold" :class="lkh.so_cho_con_lai > 0 ? 'text-teal-primary' : 'text-danger-semantic'">
                                                {{ lkh.so_cho_con_lai }} / {{ lkh.tong_so_cho }} chỗ
                                            </span>
                                        </td>
                                        <td>
                                            <span 
                                                class="badge rounded-pill px-2-5 py-1 font-11 fw-semibold"
                                                :class="{
                                                    'badge-soft-approved': lkh.trang_thai === 'mo_ban',
                                                    'badge-soft-info': lkh.trang_thai === 'da_hoan_thanh' || lkh.trang_thai === 'hoan_thanh',
                                                    'badge-soft-secondary': lkh.trang_thai === 'da_dong' || lkh.trang_thai === 0,
                                                    'badge-soft-danger': lkh.trang_thai === 'da_huy'
                                                }"
                                            >
                                                {{
                                                    lkh.trang_thai === 'mo_ban' ? 'Đang mở bán' :
                                                    (lkh.trang_thai === 'da_hoan_thanh' || lkh.trang_thai === 'hoan_thanh' ? 'Đã hoàn thành' :
                                                    (lkh.trang_thai === 'da_dong' ? 'Đã đóng' : 'Đã hủy'))
                                                }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- Empty state if no schedule created yet -->
                        <div class="text-center py-5 bg-light rounded-3 border" v-else>
                            <i class="bx bx-calendar-x text-muted font-48 mb-2"></i>
                            <h6 class="fw-bold text-dark mb-1">Chưa có lịch khởi hành nào</h6>
                            <p class="text-muted font-12 mb-3">Tour này hiện chưa được xếp lịch khởi hành nào trong hệ thống.</p>
                            <router-link to="/doitac/lich-khoi-hanh" class="btn btn-teal-primary btn-sm text-white rounded-3 px-3 font-12 fw-semibold" @click="dongModalXemLichKhoiHanh">
                                <i class="bx bx-plus me-1"></i> Tạo Lịch Khởi Hành Cho Tour Này
                            </router-link>
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top">
                        <button type="button" class="btn btn-secondary btn-sm rounded-3 px-4 font-12 fw-semibold" data-bs-dismiss="modal" @click="dongModalXemLichKhoiHanh">
                            Đóng
                        </button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import api from '@/axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { createOpenFreeMapLayer } from '@/utils/openfreemap';

export default {
    name: 'QuanLyTourDuLichComponent',
    data() {
        return {
            dangTai: false,
            tuKhoaTimKiem: '',
            tabTrangThai: 'tat_ca',
            locThoiLuong: '',
            sapXep: 'moi_nhat',
            trangHienTai: 1,
            soLuongMoiTrang: 10,

            // Đối tượng Bootstrap Modal
            hopThoaiTour: null,
            hopThoaiBanDo: null,
            hopThoaiChinhSach: null,
            hopThoaiChiTietTour: null,
            hopThoaiXemLichTour: null,

            dangChinhSua: false,
            tourDangXem: null,
            tourDangXemChiTiet: null,
            tourDangXemLich: null,
            danhSachLichCuaTour: [],
            chinhSachDangXem: [],
            cacDiemDungDangXem: [],
            banDoTuyen: null,
            duongTuyenBanDo: null,
            quangDuongDangXem: '',
            thoiLuongDangXem: '',

            // Kho POI & Bản đồ điểm đón mini
            danhSachPoiDb: [],
            hienGoiYDiemDon: false,
            banDoDiemDon: null,
            diemDanhDauDon: null,
            nhomDiemDanhDauDon: null,
            duongTuyenDiemDon: null,
            quangDuongDiemDon: '',
            thoiLuongDiemDon: '',

            // Thời tiết Đà Nẵng trực tiếp
            thoiTietDaNang: {
                nhietDo: 28,
                camGiacNhu: 29.5,
                doAm: 78,
                tocDoGio: 12,
                moTa: 'Nắng nhẹ, gió biển mát mẻ'
            },

            danhSachTagTour: [
                'Biển đảo',
                'Sinh thái thiên nhiên',
                'Văn hóa di sản',
                'Check-in sống ảo',
                'Nghỉ dưỡng cao cấp',
                'Ẩm thực địa phương',
                'Gia đình & Trẻ em',
                'Chèo SUP & Thể thao'
            ],

            // Dữ liệu biểu mẫu tour
            formTour: {
                id: null,
                ten_tour: '',
                ma_tour: '',
                thoi_luong: '1_ngay',
                quan_huyen: 'Quận Sơn Trà',
                diem_don: 'Sân bay Quốc tế Đà Nẵng',
                vi_tri_cu_the: 'TP. Đà Nẵng',
                vi_do: 16.0544,
                kinh_do: 108.2022,
                gia_nguoi_lon: 850000,
                gia_tre_em: 595000,
                gia_em_be: 0,
                gia_em_be_text: 'Miễn phí (0đ)',
                hinh_anh: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800',
                lich_khoi_hanh: 'Hàng ngày',
                mo_ta: 'Tour du lịch khám phá di sản, danh lam thắng cảnh Đà Nẵng với lộ trình tối ưu và hướng dẫn viên bản địa chuyên nghiệp.',
                noi_dung_bao_gom: 'Xe du lịch đời mới đưa đón, Hướng dẫn viên suốt tuyến, Vé tham quan các danh thắng, Bảo hiểm du lịch 50tr, Nước suối tinh khiết.',
                noi_dung_khong_bao_gom: 'Chi phí mua sắm cá nhân ngoài chương trình, Thuế VAT (8%), Tiền bồi dưỡng (tip) tự nguyện.',
                cacThe: ['Biển đảo', 'Văn hóa di sản'],
                danhSachDiemDung: [
                    { id: 1, thu_tu: 1, ten_diem: 'Sân bay Quốc tế Đà Nẵng', dia_chi: 'Hòa Thuận Tây, Hải Châu, Đà Nẵng', vi_do: 16.0544, kinh_do: 108.2022, ma_dia_diem: null, la_diem_don: true, hien_goi_y: false },
                    { id: 2, thu_tu: 2, ten_diem: '', dia_chi: '', vi_do: null, kinh_do: null, ma_dia_diem: null, la_diem_don: false, hien_goi_y: false }
                ]
            },

            // Danh sách tour tải từ máy chủ
            danhSachTour: []
        };
    },
    computed: {
        danhSachDiemDungHopLe() {
            return (this.formTour.danhSachDiemDung || []).filter(s => s && s.ten_diem && s.ten_diem.trim() && s.vi_do && s.kinh_do);
        },
        danhSachPoiGoiY() {
            if (!this.danhSachPoiDb || !this.danhSachPoiDb.length) return [];
            const tuKhoa = (this.formTour.diem_don || '').toLowerCase().trim();
            if (!tuKhoa) {
                return this.danhSachPoiDb.slice(0, 8);
            }
            return this.danhSachPoiDb.filter(p => {
                const khopTen = (p.ten_dia_diem || '').toLowerCase().includes(tuKhoa);
                const khopDiaChi = (p.dia_chi || '').toLowerCase().includes(tuKhoa);
                const khopDanhMuc = (p.ten_danh_muc || '').toLowerCase().includes(tuKhoa);
                return khopTen || khopDiaChi || khopDanhMuc;
            }).slice(0, 10);
        },
        tongSoTour() {
            return this.danhSachTour.length;
        },
        demMoBan() {
            return this.danhSachTour.filter(t => t.trang_thai === 'mo_ban').length;
        },
        demChoDuyet() {
            return this.danhSachTour.filter(t => t.trang_thai_duyet === 'cho_duyet').length;
        },
        demCanBoSung() {
            return this.danhSachTour.filter(t => t.trang_thai_duyet === 'can_bo_sung').length;
        },
        demTamAn() {
            return this.danhSachTour.filter(t => t.trang_thai === 'tam_an').length;
        },
        demTuChoi() {
            return this.danhSachTour.filter(t => t.trang_thai_duyet === 'tu_choi').length;
        },
        tongKhachDangKy() {
            return this.danhSachTour.reduce((tong, t) => tong + (Number(t.tong_khach) || 0), 0);
        },
        diemTrungBinh() {
            const coDanhGia = this.danhSachTour.filter(t => Number(t.danh_gia) > 0);
            if (!coDanhGia.length) return '0.0';
            const tb = coDanhGia.reduce((s, t) => s + Number(t.danh_gia), 0) / coDanhGia.length;
            return tb.toFixed(2);
        },
        tongLuotDanhGia() {
            return this.danhSachTour.reduce((tong, t) => tong + (Number(t.so_luot_danh_gia) || 0), 0);
        },
        tongDoanhThuUocTinh() {
            return this.danhSachTour.reduce((tong, t) => tong + (Number(t.doanh_thu_thuc) || 0), 0);
        },
        danhSachTourLoc() {
            return this.danhSachTour.filter(tour => {
                const khopTimKiem = !this.tuKhoaTimKiem ||
                    (tour.ten_tour && tour.ten_tour.toLowerCase().includes(this.tuKhoaTimKiem.toLowerCase())) ||
                    (tour.ma_tour && String(tour.ma_tour).toLowerCase().includes(this.tuKhoaTimKiem.toLowerCase())) ||
                    (tour.diem_don && tour.diem_don.toLowerCase().includes(this.tuKhoaTimKiem.toLowerCase()));

                let khopTab = true;
                if (this.tabTrangThai === 'mo_ban') khopTab = tour.trang_thai === 'mo_ban';
                else if (this.tabTrangThai === 'cho_duyet') khopTab = tour.trang_thai_duyet === 'cho_duyet';
                else if (this.tabTrangThai === 'can_bo_sung') khopTab = tour.trang_thai_duyet === 'can_bo_sung';
                else if (this.tabTrangThai === 'tam_an') khopTab = tour.trang_thai === 'tam_an';
                else if (this.tabTrangThai === 'tu_choi') khopTab = tour.trang_thai_duyet === 'tu_choi';

                const khopThoiLuong = !this.locThoiLuong || tour.thoi_luong === this.locThoiLuong;

                return khopTimKiem && khopTab && khopThoiLuong;
            });
        },
        tongSoTrang() {
            return Math.ceil(this.danhSachTourLoc.length / this.soLuongMoiTrang) || 1;
        },
        danhSachTourHienThi() {
            const viTriBatDau = (this.trangHienTai - 1) * this.soLuongMoiTrang;
            return this.danhSachTourLoc.slice(viTriBatDau, viTriBatDau + this.soLuongMoiTrang);
        }
    },
    watch: {
        tuKhoaTimKiem() { this.trangHienTai = 1; },
        tabTrangThai() { this.trangHienTai = 1; },
        locThoiLuong() { this.trangHienTai = 1; },
        '$route.query.create'(giaTri) {
            if (giaTri === '1') {
                this.$nextTick(() => {
                    this.moModalThemTour();
                });
            }
        },
        '$route.query.q'(giaTri) {
            if (giaTri) {
                this.tuKhoaTimKiem = giaTri;
            }
        }
    },
    mounted() {
        window.addEventListener('mo-modal-tao-tour', this.moModalThemTour);
        if (this.$route.query.create === '1') {
            this.$nextTick(() => {
                setTimeout(() => {
                    this.moModalThemTour();
                }, 300);
            });
        }
        if (this.$route.query.q) {
            this.tuKhoaTimKiem = this.$route.query.q;
        }

        if (window.bootstrap?.Modal) {
            if (this.$refs.modalTourRef) {
                this.hopThoaiTour = new window.bootstrap.Modal(this.$refs.modalTourRef);
                this.$refs.modalTourRef.addEventListener('shown.bs.modal', () => {
                    this.khoiTaoBanDoDiemDon();
                });
            }
            if (this.$refs.modalOSMRef) {
                this.hopThoaiBanDo = new window.bootstrap.Modal(this.$refs.modalOSMRef);
                this.$refs.modalOSMRef.addEventListener('shown.bs.modal', () => {
                    if (this.banDoTuyen) this.banDoTuyen.invalidateSize();
                });
            }
            if (this.$refs.modalChinhSachRef) this.hopThoaiChinhSach = new window.bootstrap.Modal(this.$refs.modalChinhSachRef);
            if (this.$refs.modalChiTietTourRef) this.hopThoaiChiTietTour = new window.bootstrap.Modal(this.$refs.modalChiTietTourRef);
            if (this.$refs.modalXemLichTourRef) this.hopThoaiXemLichTour = new window.bootstrap.Modal(this.$refs.modalXemLichTourRef);
        }
        this.taiDuLieu();
        this.taiDanhSachPoiDb();
        this.taiThoiTietDaNang();
    },
    beforeUnmount() {
        window.removeEventListener('mo-modal-tao-tour', this.moModalThemTour);
        if (this.banDoTuyen) {
            this.banDoTuyen.remove();
            this.banDoTuyen = null;
        }
        if (this.banDoDiemDon) {
            this.banDoDiemDon.remove();
            this.banDoDiemDon = null;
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

        xuLyLoiApi(loi) {
            if (loi.response?.data?.errors) {
                const dsThongDiep = Object.values(loi.response.data.errors).flat();
                dsThongDiep.forEach(msg => this.hienThongBao(msg, 'error'));
            } else if (loi.response?.data?.message) {
                this.hienThongBao(loi.response.data.message, 'error');
            } else {
                this.hienThongBao('Đã xảy ra lỗi, vui lòng thử lại sau!', 'error');
            }
        },

        taiThoiTietDaNang() {
            api.get('/api/thoi-tiet/get-data')
                .then(res => {
                    if (res.data?.success && res.data?.data?.current) {
                        const hienTai = res.data.data.current;
                        this.thoiTietDaNang = {
                            nhietDo: Math.round(hienTai.temperature_2m || 28),
                            camGiacNhu: Math.round(hienTai.apparent_temperature || hienTai.temperature_2m || 29),
                            doAm: hienTai.relative_humidity_2m || 75,
                            tocDoGio: hienTai.wind_speed_10m || 10,
                            moTa: this.layMoTaThoiTiet(hienTai.weather_code)
                        };
                    }
                })
                .catch(() => {
                    // Dự phòng gọi Open-Meteo Đà Nẵng
                    fetch('https://api.open-meteo.com/v1/forecast?latitude=16.0544&longitude=108.2022&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m')
                        .then(r => r.json())
                        .then(duLieu => {
                            if (duLieu?.current) {
                                this.thoiTietDaNang = {
                                    nhietDo: Math.round(duLieu.current.temperature_2m),
                                    camGiacNhu: Math.round(duLieu.current.apparent_temperature),
                                    doAm: duLieu.current.relative_humidity_2m,
                                    tocDoGio: duLieu.current.wind_speed_10m,
                                    moTa: this.layMoTaThoiTiet(duLieu.current.weather_code)
                                };
                            }
                        })
                        .catch(() => { });
                });
        },

        layMoTaThoiTiet(maThoiTiet) {
            if (maThoiTiet === 0) return 'Trời quang, nắng đẹp';
            if (maThoiTiet <= 3) return 'Có mây rải rác, gió nhẹ';
            if (maThoiTiet <= 48) return 'Sương mù nhẹ buổi sáng';
            if (maThoiTiet <= 65) return 'Mưa rào nhẹ, biển êm';
            if (maThoiTiet <= 82) return 'Mưa dông nhiệt đới';
            return 'Khí hậu ven biển Đà Nẵng';
        },

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/tour/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.danhSachTour = res.data.data.map(item => {
                            const stDuyet = String(item.trang_thai_duyet || 'cho_duyet').toLowerCase();
                            const laChoDuyet = stDuyet === 'cho_duyet' || stDuyet === 'pending';
                            const laCanBoSung = stDuyet === 'can_bo_sung' || stDuyet === 'supplement';
                            const laTuChoi = stDuyet === 'tu_choi' || stDuyet === 'rejected';
                            const laDaDuyet = stDuyet === 'da_duyet' || stDuyet === 'approved';

                            let chuNhan = 'Đã duyệt | Đang mở bán';
                            let lopNhan = 'badge-semantic-approved';
                            let khoaTrangThai = 'mo_ban';

                            if (laChoDuyet) {
                                chuNhan = 'Chờ Admin Kiểm Duyệt';
                                lopNhan = 'badge-semantic-pending';
                                khoaTrangThai = 'cho_duyet';
                            } else if (laCanBoSung) {
                                chuNhan = 'Cần Bổ Sung Thông Tin';
                                lopNhan = 'badge-semantic-supplement';
                                khoaTrangThai = 'can_bo_sung';
                            } else if (laTuChoi) {
                                chuNhan = 'Từ Chối Phê Duyệt';
                                lopNhan = 'badge-semantic-rejected';
                                khoaTrangThai = 'tu_choi';
                            } else if (!laDaDuyet || item.trang_thai == 0) {
                                chuNhan = '● Tạm ẩn';
                                lopNhan = 'badge-semantic-muted';
                                khoaTrangThai = 'tam_an';
                            }

                            let thongBaoKiemDuyet = null;
                            if (laChoDuyet) {
                                thongBaoKiemDuyet = 'Đang chờ Admin kiểm duyệt trước khi mở bán (dự kiến 4-8 giờ làm việc)';
                            } else if (laCanBoSung) {
                                thongBaoKiemDuyet = item.ly_do_tu_choi
                                    ? `Yêu cầu bổ sung từ Admin: ${item.ly_do_tu_choi}`
                                    : 'Admin yêu cầu bổ sung thêm thông tin trước khi phê duyệt.';
                            } else if (laTuChoi) {
                                thongBaoKiemDuyet = item.ly_do_tu_choi
                                    ? `Lý do từ chối từ Admin: ${item.ly_do_tu_choi}`
                                    : 'Hồ sơ tour bị từ chối phê duyệt.';
                            }

                            return {
                                id: item.ma_tour,
                                ma_tour: `#TOUR-DN-${String(item.ma_tour).padStart(2, '0')}`,
                                maGoc: item.ma_tour,
                                ten_tour: item.ten_tour,
                                hinh_anh: item.hinh_anh || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=400',
                                mo_ta: item.mo_ta || 'Tour du lịch khám phá di sản, văn hóa và danh thắng Đà Nẵng.',
                                vi_tri_cu_the: item.vi_tri_cu_the || 'TP. Đà Nẵng',
                                quan_huyen: item.vi_tri_cu_the || 'Quận Sơn Trà',
                                noi_dung_bao_gom: item.noi_dung_bao_gom || 'Xe du lịch đời mới, HDV suốt tuyến, vé tham quan, bảo hiểm du lịch, nước suối.',
                                noi_dung_khong_bao_gom: item.noi_dung_khong_bao_gom || 'Chi phí cá nhân ngoài chương trình, thuế VAT 8%, tiền tip.',
                                trang_thai: khoaTrangThai,
                                trang_thai_duyet: stDuyet,
                                ly_do_tu_choi: item.ly_do_tu_choi || '',
                                chuNhanTrangThai: chuNhan,
                                lopNhanTrangThai: lopNhan,
                                thoi_luong: item.so_ngay > 1 ? (item.so_ngay === 2 ? '2n1d' : '3n2d') : '1_ngay',
                                chuThoiLuong: item.so_ngay ? `${item.so_ngay} Ngày` : '1 Ngày',
                                tong_khach: Number(item.tong_khach || 0),
                                doanh_thu_thuc: Number(item.doanh_thu_thuc || 0),
                                danh_gia: Number(item.danh_gia || 0),
                                so_luot_danh_gia: Number(item.so_luot_danh_gia || 0),
                                diem_don: item.diem_tap_trung || 'Chưa cập nhật điểm đón',
                                vi_do: item.vi_do || 16.0544,
                                kinh_do: item.kinh_do || 108.2022,
                                stops: item.stops || [],
                                chinh_sach_huy: Array.isArray(item.chinh_sach_huy) ? item.chinh_sach_huy : [],
                                bieu_gia: {
                                    nguoi_lon: item.gia_nguoi_lon || 0,
                                    tre_em: item.gia_tre_em || 0,
                                    em_be: item.gia_em_be || 0,
                                    chuEmBe: item.gia_em_be > 0 ? `${Number(item.gia_em_be).toLocaleString('vi-VN')} đ` : 'Miễn phí (0đ)'
                                },
                                gia_co_dinh: null,
                                lich_khoi_hanh: item.lich_khoi_hanh_mo_ta || 'Theo lịch khởi hành',
                                cacThe: Array.isArray(item.cac_the) && item.cac_the.length ? item.cac_the : [],
                                so_lich_khoi_hanh: item.so_lich_khoi_hanh || 0,
                                so_lich_tong: item.so_lich_tong || 0,
                                danh_sach_lich_khoi_hanh: item.danh_sach_lich_khoi_hanh || [],
                                ghi_chu_cho: (item.so_lich_khoi_hanh != null && item.so_lich_khoi_hanh > 0)
                                    ? `Có ${item.so_lich_khoi_hanh} lịch khởi hành đang mở`
                                    : (item.so_lich_tong > 0 ? `Có ${item.so_lich_tong} lịch khởi hành (0 lịch đang mở)` : 'Chưa có lịch khởi hành'),
                                thong_bao_kiem_duyet: thongBaoKiemDuyet,
                                thong_bao_an: (laDaDuyet && item.trang_thai == 0) ? 'Đã tạm ẩn khỏi cổng tìm kiếm' : null
                            };
                        });
                    }
                })
                .catch(err => {
                    console.error('Lỗi khi tải danh sách tour:', err);
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        dinhDangVND(giaTri) {
            if (!giaTri) return '0 đ';
            return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(giaTri);
        },

        xuatExcelBaoCao() {
            if (!this.danhSachTour.length) {
                this.hienThongBao('Không có dữ liệu tour để xuất!', 'warning');
                return;
            }

            const tieuDeCot = ['STT', 'Mã Tour', 'Tên Tour Tuyến', 'Điểm Đón', 'Thời Lượng', 'Giá Người Lớn', 'Giá Trẻ Em', 'Trạng Thái Duyệt', 'Trạng Thái Bán', 'Số Khách Đăng Ký'];
            const cacDong = this.danhSachTour.map((item, idx) => [
                idx + 1,
                item.ma_tour,
                item.ten_tour,
                item.diem_don,
                item.chuThoiLuong,
                item.bieu_gia?.nguoi_lon || 750000,
                item.bieu_gia?.tre_em || 450000,
                item.trang_thai_duyet === 'da_duyet' ? 'Đã duyệt' : (item.trang_thai_duyet === 'cho_duyet' ? 'Chờ duyệt' : (item.trang_thai_duyet === 'can_bo_sung' ? 'Cần bổ sung' : 'Từ chối')),
                item.trang_thai === 'mo_ban' ? 'Đang mở bán' : (item.trang_thai === 'tam_an' ? 'Tạm ẩn' : 'Đã đóng'),
                item.so_luot_danh_gia || 0
            ]);

            const noiDungCsv = '\uFEFF' + [
                tieuDeCot.map(h => `"${h}"`).join(','),
                ...cacDong.map(dong => dong.map(o => `"${String(o || '').replace(/"/g, '""')}"`).join(','))
            ].join('\r\n');

            const tepBlob = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
            const duongDanTai = URL.createObjectURL(tepBlob);
            const theLienKet = document.createElement('a');
            theLienKet.setAttribute('href', duongDanTai);
            theLienKet.setAttribute('download', `Bao_Cao_Tour_SmartTrip_${new Date().toISOString().slice(0, 10)}.csv`);
            document.body.appendChild(theLienKet);
            theLienKet.click();
            document.body.removeChild(theLienKet);
            URL.revokeObjectURL(duongDanTai);
            this.hienThongBao('Xuất tệp báo cáo danh mục tour CSV thành công!', 'success');
        },

        laySoNgay(thoiLuong) {
            if (thoiLuong === 'nua_ngay') return 1;
            if (thoiLuong === '1_ngay') return 1;
            if (thoiLuong === '2n1d') return 2;
            if (thoiLuong === '3n2d') return 3;
            if (thoiLuong === '4n3d') return 4;
            return 1;
        },

        taiDanhSachPoiDb() {
            api.get('/api/ban-do/get-data')
                .then(res => {
                    if (res.data?.data) {
                        this.danhSachPoiDb = res.data.data;
                    }
                })
                .catch(err => {
                    console.warn('Lỗi tải danh sách POI:', err);
                });
        },

        layGoiYChoTram(tuKhoa) {
            if (!this.danhSachPoiDb || !this.danhSachPoiDb.length) return [];
            const tuKhoaChuan = (tuKhoa || '').toLowerCase().trim();
            if (!tuKhoaChuan) {
                return this.danhSachPoiDb.slice(0, 8);
            }
            return this.danhSachPoiDb.filter(p => {
                const khopTen = (p.ten_dia_diem || '').toLowerCase().includes(tuKhoaChuan);
                const khopDiaChi = (p.dia_chi || '').toLowerCase().includes(tuKhoaChuan);
                const khopDanhMuc = (p.ten_danh_muc || '').toLowerCase().includes(tuKhoaChuan);
                return khopTen || khopDiaChi || khopDanhMuc;
            }).slice(0, 10);
        },

        moGoiYChoTram(chiSoTram) {
            if (!Array.isArray(this.formTour.danhSachDiemDung)) return;
            this.formTour.danhSachDiemDung.forEach((s, idx) => {
                s.hien_goi_y = (idx === chiSoTram);
            });
        },

        themTramDung() {
            if (!Array.isArray(this.formTour.danhSachDiemDung)) {
                this.formTour.danhSachDiemDung = [];
            }
            const thuTuTiep = this.formTour.danhSachDiemDung.length + 1;
            this.formTour.danhSachDiemDung.push({
                id: Date.now() + Math.random(),
                thu_tu: thuTuTiep,
                ten_diem: '',
                dia_chi: '',
                vi_do: null,
                kinh_do: null,
                ma_dia_diem: null,
                la_diem_don: thuTuTiep === 1,
                hien_goi_y: false
            });
        },

        xoaTramDung(chiSoTram) {
            if (!Array.isArray(this.formTour.danhSachDiemDung)) return;
            this.formTour.danhSachDiemDung.splice(chiSoTram, 1);
            this.formTour.danhSachDiemDung.forEach((s, i) => {
                s.thu_tu = i + 1;
                s.la_diem_don = (i === 0);
            });
            if (this.formTour.danhSachDiemDung.length === 0) {
                this.themTramDung();
            }
            this.capNhatBanDoDiemDon();
        },

        xoaNoiDungTram(chiSoTram) {
            if (!this.formTour.danhSachDiemDung || !this.formTour.danhSachDiemDung[chiSoTram]) return;
            const tram = this.formTour.danhSachDiemDung[chiSoTram];
            tram.ten_diem = '';
            tram.dia_chi = '';
            tram.vi_do = null;
            tram.kinh_do = null;
            tram.ma_dia_diem = null;
            tram.hien_goi_y = false;
            if (chiSoTram === 0) {
                this.formTour.diem_don = '';
            }
            this.capNhatBanDoDiemDon();
        },

        chonPoiChoTram(chiSoTram, poi) {
            if (!poi || !this.formTour.danhSachDiemDung || !this.formTour.danhSachDiemDung[chiSoTram]) return;
            const tram = this.formTour.danhSachDiemDung[chiSoTram];
            tram.ten_diem = poi.ten_dia_diem;
            tram.dia_chi = poi.dia_chi || poi.ten_dia_diem;
            tram.vi_do = parseFloat(poi.vi_do) || 16.0544;
            tram.kinh_do = parseFloat(poi.kinh_do) || 108.2022;
            tram.ma_dia_diem = poi.ma_dia_diem || null;
            tram.hien_goi_y = false;

            if (chiSoTram === 0) {
                this.formTour.diem_don = poi.ten_dia_diem;
                this.formTour.vi_tri_cu_the = poi.dia_chi || poi.ten_dia_diem;
                if (poi.ten_huyen) {
                    this.formTour.quan_huyen = poi.ten_huyen;
                }
                this.formTour.vi_do = tram.vi_do;
                this.formTour.kinh_do = tram.kinh_do;
            }

            // Tự động sinh trạm tiếp theo nếu đây là trạm cuối cùng trong danh sách
            if (chiSoTram === this.formTour.danhSachDiemDung.length - 1) {
                this.themTramDung();
            }

            this.capNhatBanDoDiemDon();
        },

        datNhanhChoTram(chiSoTram, tenDiem) {
            if (!this.formTour.danhSachDiemDung || !this.formTour.danhSachDiemDung[chiSoTram]) return;
            const poi = this.danhSachPoiDb.find(p => p.ten_dia_diem.toLowerCase().includes(tenDiem.toLowerCase()) || tenDiem.toLowerCase().includes(p.ten_dia_diem.toLowerCase()));
            if (poi) {
                this.chonPoiChoTram(chiSoTram, poi);
            } else {
                const tram = this.formTour.danhSachDiemDung[chiSoTram];
                let viDo = 16.0544, kinhDo = 108.2022;
                if (tenDiem.includes('Sân bay')) { viDo = 16.0544; kinhDo = 108.2022; }
                else if (tenDiem.includes('Mỹ Khê') || tenDiem.includes('Biển')) { viDo = 16.0594; kinhDo = 108.2483; }
                else if (tenDiem.includes('Cầu Rồng')) { viDo = 16.0611; kinhDo = 108.2274; }
                else if (tenDiem.includes('Novotel')) { viDo = 16.0772; kinhDo = 108.2241; }
                else if (tenDiem.includes('Bà Nà')) { viDo = 15.9984; kinhDo = 107.9942; }

                tram.ten_diem = tenDiem;
                tram.dia_chi = tenDiem + ', Đà Nẵng';
                tram.vi_do = viDo;
                tram.kinh_do = kinhDo;
                tram.hien_goi_y = false;

                if (chiSoTram === 0) {
                    this.formTour.diem_don = tenDiem;
                    this.formTour.vi_do = viDo;
                    this.formTour.kinh_do = kinhDo;
                }

                if (chiSoTram === this.formTour.danhSachDiemDung.length - 1) {
                    this.themTramDung();
                }

                this.capNhatBanDoDiemDon();
            }
        },

        khoiTaoBanDoDiemDon() {
            this.$nextTick(() => {
                const phanTuBanDo = document.getElementById('modalPickupPointMap');
                if (!phanTuBanDo) return;

                if (!this.banDoDiemDon) {
                    this.banDoDiemDon = L.map('modalPickupPointMap', { zoomControl: true, attributionControl: false }).setView([16.0544, 108.2022], 12);
                    createOpenFreeMapLayer().addTo(this.banDoDiemDon);
                    this.nhomDiemDanhDauDon = L.layerGroup().addTo(this.banDoDiemDon);
                }

                this.capNhatBanDoDiemDon();

                setTimeout(() => {
                    if (this.banDoDiemDon) this.banDoDiemDon.invalidateSize();
                }, 300);
            });
        },

        capNhatBanDoDiemDon() {
            if (!this.banDoDiemDon) return;
            if (!this.nhomDiemDanhDauDon) {
                this.nhomDiemDanhDauDon = L.layerGroup().addTo(this.banDoDiemDon);
            }
            this.nhomDiemDanhDauDon.clearLayers();

            const cacTramHopLe = this.danhSachDiemDungHopLe;
            const dsToaDo = [];

            cacTramHopLe.forEach((tram, idx) => {
                const viDo = parseFloat(tram.vi_do);
                const kinhDo = parseFloat(tram.kinh_do);
                if (isNaN(viDo) || isNaN(kinhDo)) return;
                dsToaDo.push([viDo, kinhDo]);

                const mauNen = idx === 0 ? '#0F766E' : '#0D9488';
                const maHtmlGhim = idx === 0
                    ? `<div style="background-color: ${mauNen}; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; border: 2.5px solid white; box-shadow: 0 3px 8px rgba(0,0,0,0.35);"><i class="bx bxs-flag"></i></div>`
                    : `<div style="background-color: ${mauNen}; color: white; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3); font-weight: bold;">${idx + 1}</div>`;

                const bieuTuongGhim = L.divIcon({
                    className: 'custom-pickup-pin',
                    html: maHtmlGhim,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });

                const diemDanhDau = L.marker([viDo, kinhDo], { draggable: true, icon: bieuTuongGhim }).addTo(this.nhomDiemDanhDauDon);
                diemDanhDau.bindPopup(`<b>Trạm ${idx + 1}: ${tram.ten_diem}</b><br><small>${tram.dia_chi || ''}</small>`);

                diemDanhDau.on('dragend', (e) => {
                    const viTri = e.target.getLatLng();
                    tram.vi_do = Number(viTri.lat.toFixed(6));
                    tram.kinh_do = Number(viTri.lng.toFixed(6));
                    if (idx === 0) {
                        this.formTour.vi_do = tram.vi_do;
                        this.formTour.kinh_do = tram.kinh_do;
                    }
                    this.capNhatBanDoDiemDon();
                });
            });

            if (dsToaDo.length >= 2) {
                this.veLoTrinhChoBanDoDiemDon(dsToaDo);
            } else if (dsToaDo.length === 1) {
                if (this.duongTuyenDiemDon && this.banDoDiemDon) {
                    this.banDoDiemDon.removeLayer(this.duongTuyenDiemDon);
                    this.duongTuyenDiemDon = null;
                }
                this.quangDuongDiemDon = '';
                this.thoiLuongDiemDon = '';
                this.banDoDiemDon.setView(dsToaDo[0], 14);
            } else {
                if (this.duongTuyenDiemDon && this.banDoDiemDon) {
                    this.banDoDiemDon.removeLayer(this.duongTuyenDiemDon);
                    this.duongTuyenDiemDon = null;
                }
                this.quangDuongDiemDon = '';
                this.thoiLuongDiemDon = '';
                this.banDoDiemDon.setView([16.0544, 108.2022], 12);
            }
        },

        async veLoTrinhChoBanDoDiemDon(dsToaDo) {
            if (!dsToaDo || dsToaDo.length < 2) return;
            const chuoiToaDo = dsToaDo.map(pt => `${Number(pt[1]).toFixed(5)},${Number(pt[0]).toFixed(5)}`).join(';');

            let dsToaDoTuyen = null;
            let khoangCachMet = 0;
            let thoiLuongGiay = 0;

            try {
                const res = await api.get('/api/thoi-tiet/osrm-route', { params: { coords: chuoiToaDo } });
                if (res.data?.success && res.data?.data?.coordinates?.length) {
                    dsToaDoTuyen = res.data.data.coordinates;
                    khoangCachMet = res.data.data.distance || 0;
                    thoiLuongGiay = res.data.data.duration || 0;
                }
            } catch (e) {
                console.warn('Backend OSRM route error, fallback sang direct OSRM...', e);
            }

            if (!dsToaDoTuyen || !dsToaDoTuyen.length) {
                try {
                    const duongDanTrucTiep = `https://router.project-osrm.org/route/v1/driving/${chuoiToaDo}?overview=full&geometries=geojson`;
                    const phanHoi = await fetch(duongDanTrucTiep);
                    const duLieu = await phanHoi.json();
                    if (duLieu?.code === 'Ok' && duLieu?.routes?.[0]?.geometry?.coordinates?.length) {
                        dsToaDoTuyen = duLieu.routes[0].geometry.coordinates;
                        khoangCachMet = duLieu.routes[0].distance || 0;
                        thoiLuongGiay = duLieu.routes[0].duration || 0;
                    }
                } catch (err) {
                    console.warn('Direct OSRM route error, fallback...', err);
                }
            }

            let toaDoDuong = [];
            if (dsToaDoTuyen && dsToaDoTuyen.length) {
                toaDoDuong = dsToaDoTuyen.map(c => [c[1], c[0]]);
            } else {
                toaDoDuong = this.taoDuongDiQuaCau(dsToaDo);
            }

            if (this.duongTuyenDiemDon && this.banDoDiemDon) {
                this.banDoDiemDon.removeLayer(this.duongTuyenDiemDon);
                this.duongTuyenDiemDon = null;
            }

            if (this.banDoDiemDon && toaDoDuong.length > 0) {
                this.duongTuyenDiemDon = L.polyline(toaDoDuong, {
                    color: '#0F766E',
                    weight: 4.5,
                    opacity: 0.92,
                    lineJoin: 'round',
                    lineCap: 'round'
                }).addTo(this.banDoDiemDon);

                this.banDoDiemDon.fitBounds(this.duongTuyenDiemDon.getBounds(), { padding: [35, 35] });
            }

            if (khoangCachMet > 0) {
                this.quangDuongDiemDon = (khoangCachMet / 1000).toFixed(1) + ' km';
            }
            if (thoiLuongGiay > 0) {
                const soPhut = Math.round(thoiLuongGiay / 60);
                this.thoiLuongDiemDon = soPhut >= 60 ? `${Math.floor(soPhut / 60)}h ${soPhut % 60}m` : `${soPhut} phút`;
            }
        },

        dinhViLaiBanDoDiemDon() {
            if (!this.banDoDiemDon) return;
            if (this.duongTuyenDiemDon) {
                this.banDoDiemDon.fitBounds(this.duongTuyenDiemDon.getBounds(), { padding: [35, 35] });
            } else if (this.nhomDiemDanhDauDon && this.nhomDiemDanhDauDon.getLayers().length) {
                const nhom = L.featureGroup(this.nhomDiemDanhDauDon.getLayers());
                this.banDoDiemDon.fitBounds(nhom.getBounds(), { padding: [40, 40] });
            } else {
                this.banDoDiemDon.setView([16.0544, 108.2022], 12);
            }
        },

        moModalThemTour() {
            this.dangChinhSua = false;
            this.quangDuongDiemDon = '';
            this.thoiLuongDiemDon = '';
            this.formTour = {
                id: null,
                ten_tour: '',
                ma_tour: `#TOUR-DN-${String(this.danhSachTour.length + 1).padStart(2, '0')}`,
                thoi_luong: '1_ngay',
                quan_huyen: 'Quận Sơn Trà',
                diem_don: 'Sân bay Quốc tế Đà Nẵng',
                vi_tri_cu_the: 'TP. Đà Nẵng',
                vi_do: 16.0544,
                kinh_do: 108.2022,
                gia_nguoi_lon: 850000,
                gia_tre_em: 595000,
                gia_em_be: 0,
                gia_em_be_text: 'Miễn phí (0đ)',
                hinh_anh: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800',
                lich_khoi_hanh: 'Hàng ngày',
                mo_ta: 'Tour du lịch khám phá di sản, danh lam thắng cảnh Đà Nẵng với lộ trình tối ưu và hướng dẫn viên bản địa chuyên nghiệp.',
                noi_dung_bao_gom: 'Xe du lịch đời mới đưa đón, Hướng dẫn viên suốt tuyến, Vé tham quan các danh thắng, Bảo hiểm du lịch 50tr, Nước suối tinh khiết.',
                noi_dung_khong_bao_gom: 'Chi phí mua sắm cá nhân ngoài chương trình, Thuế VAT (8%), Tiền bồi dưỡng (tip) tự nguyện.',
                cacThe: ['Biển đảo', 'Văn hóa di sản'],
                danhSachDiemDung: [
                    { id: 1, thu_tu: 1, ten_diem: 'Sân bay Quốc tế Đà Nẵng', dia_chi: 'Hòa Thuận Tây, Hải Châu, Đà Nẵng', vi_do: 16.0544, kinh_do: 108.2022, ma_dia_diem: null, la_diem_don: true, hien_goi_y: false },
                    { id: 2, thu_tu: 2, ten_diem: '', dia_chi: '', vi_do: null, kinh_do: null, ma_dia_diem: null, la_diem_don: false, hien_goi_y: false }
                ]
            };
            this.hienGoiYDiemDon = false;
            if (this.$refs.fileAnhTour) this.$refs.fileAnhTour.value = '';

            const phanTuModal = this.$refs.modalTourRef || document.getElementById('modalTour');
            if (phanTuModal && window.bootstrap?.Modal) {
                this.hopThoaiTour = window.bootstrap.Modal.getOrCreateInstance(phanTuModal);
                this.hopThoaiTour.show();
            } else if (this.hopThoaiTour) {
                this.hopThoaiTour.show();
            }
            this.$nextTick(() => {
                setTimeout(() => {
                    this.khoiTaoBanDoDiemDon();
                }, 250);
            });
        },

        dongModalTour() {
            const phanTuModal = this.$refs.modalTourRef || document.getElementById('modalTour');
            if (phanTuModal && window.bootstrap?.Modal) {
                const doiTuongModal = window.bootstrap.Modal.getInstance(phanTuModal);
                if (doiTuongModal) doiTuongModal.hide();
            } else if (this.hopThoaiTour) {
                this.hopThoaiTour.hide();
            }
        },

        chuyenSangQuanLyTuyenDiem() {
            this.dongModalTour();
            const maTourChuyen = this.formTour.maGoc || this.formTour.id || this.formTour.ma_tour;
            this.$router.push({
                path: '/doitac/tuyen-diem-tap-trung',
                query: maTourChuyen ? { ma_tour: maTourChuyen } : {}
            });
        },

        suaTour(tour) {
            this.dangChinhSua = true;
            this.formTour = {
                id: tour.maGoc || tour.id,
                maGoc: tour.maGoc || tour.id,
                ten_tour: tour.ten_tour,
                ma_tour: tour.ma_tour,
                thoi_luong: tour.thoi_luong || '1_ngay',
                quan_huyen: tour.quan_huyen || 'Quận Sơn Trà',
                diem_don: tour.diem_don || 'Sân bay Quốc tế Đà Nẵng',
                vi_tri_cu_the: tour.vi_tri_cu_the || tour.diem_don,
                vi_do: tour.vi_do || 16.0544,
                kinh_do: tour.kinh_do || 108.2022,
                gia_nguoi_lon: Math.round(Number(tour.bieu_gia?.nguoi_lon) || 750000),
                gia_tre_em: Math.round(Number(tour.bieu_gia?.tre_em) || 450000),
                gia_em_be: Math.round(Number(tour.bieu_gia?.em_be) || 0),
                gia_em_be_text: tour.bieu_gia?.chuEmBe || 'Miễn phí (0đ)',
                hinh_anh: tour.hinh_anh,
                lich_khoi_hanh: tour.lich_khoi_hanh || 'Hàng ngày',
                mo_ta: tour.mo_ta || '',
                noi_dung_bao_gom: tour.noi_dung_bao_gom || '',
                noi_dung_khong_bao_gom: tour.noi_dung_khong_bao_gom || '',
                trang_thai_duyet: tour.trang_thai_duyet || 'cho_duyet',
                ly_do_tu_choi: tour.ly_do_tu_choi || '',
                cacThe: tour.cacThe && tour.cacThe.length ? [...tour.cacThe] : ['Biển đảo', 'Văn hóa di sản'],
                danhSachDiemDung: []
            };
            this.hienGoiYDiemDon = false;
            if (this.$refs.fileAnhTour) this.$refs.fileAnhTour.value = '';

            const phanTuModal = this.$refs.modalTourRef || document.getElementById('modalTour');
            if (phanTuModal && window.bootstrap?.Modal) {
                this.hopThoaiTour = window.bootstrap.Modal.getOrCreateInstance(phanTuModal);
                this.hopThoaiTour.show();
            } else if (this.hopThoaiTour) {
                this.hopThoaiTour.show();
            }
        },

        chonPoiChoDiemDonEdit(poi) {
            if (!poi) return;
            this.formTour.diem_don = poi.ten_dia_diem;
            this.formTour.vi_tri_cu_the = poi.dia_chi || poi.ten_dia_diem;
            if (poi.ten_huyen) this.formTour.quan_huyen = poi.ten_huyen;
            this.formTour.vi_do = parseFloat(poi.vi_do) || 16.0544;
            this.formTour.kinh_do = parseFloat(poi.kinh_do) || 108.2022;
            this.hienGoiYDiemDon = false;
        },

        datDiemDonNhanhEdit(tenDiem) {
            this.formTour.diem_don = tenDiem;
            this.hienGoiYDiemDon = false;
            const poi = this.danhSachPoiDb.find(p => p.ten_dia_diem.toLowerCase().includes(tenDiem.toLowerCase()) || tenDiem.toLowerCase().includes(p.ten_dia_diem.toLowerCase()));
            if (poi) {
                this.chonPoiChoDiemDonEdit(poi);
            }
        },

        xuLyChonAnhTour(e) {
            const tepTin = e.target.files && e.target.files[0];
            if (!tepTin) return;
            if (tepTin.size > 10 * 1024 * 1024) {
                this.hienThongBao('Kích thước ảnh tối đa là 10MB!', 'warning');
                return;
            }
            const boDocTep = new FileReader();
            boDocTep.onload = (suKien) => {
                this.formTour.hinh_anh = suKien.target.result;
            };
            boDocTep.readAsDataURL(tepTin);
        },

        xoaAnhTour() {
            this.formTour.hinh_anh = '';
            if (this.$refs.fileAnhTour) this.$refs.fileAnhTour.value = '';
        },

        datThoiLuongNhanh(tl) {
            this.formTour.thoi_luong = tl;
        },

        datDiemDonNhanh(diem) {
            this.formTour.diem_don = diem;
            this.hienGoiYDiemDon = false;
            const poi = this.danhSachPoiDb.find(p => p.ten_dia_diem.toLowerCase().includes(diem.toLowerCase()) || diem.toLowerCase().includes(p.ten_dia_diem.toLowerCase()));
            if (poi) {
                this.chonPoiDiemDon(poi);
            } else {
                if (diem.includes('Sân bay')) this.capNhatMarkerDiemDon(16.0544, 108.2022, diem);
                else if (diem.includes('Mỹ Khê') || diem.includes('Biển')) this.capNhatMarkerDiemDon(16.0594, 108.2483, diem);
                else if (diem.includes('Cầu Rồng')) this.capNhatMarkerDiemDon(16.0611, 108.2274, diem);
                else if (diem.includes('Bà Nà')) this.capNhatMarkerDiemDon(15.9984, 107.9942, diem);
                else if (diem.includes('Novotel')) this.capNhatMarkerDiemDon(16.0772, 108.2241, diem);
                else this.capNhatMarkerDiemDon(16.0680, 108.2200, diem);
            }
        },

        datGiaNguoiLonNhanh(gia) {
            this.formTour.gia_nguoi_lon = gia;
            this.tinhGiaTreEmTuDong();
        },

        tinhGiaTreEmTuDong() {
            this.formTour.gia_tre_em = Math.round((Number(this.formTour.gia_nguoi_lon || 0) * 0.7) / 1000) * 1000;
        },

        datLichKhoiHanhNhanh(lich) {
            this.formTour.lich_khoi_hanh = lich;
        },

        chuyenChonTheTour(the) {
            if (!Array.isArray(this.formTour.cacThe)) {
                this.formTour.cacThe = [];
            }
            const chiSo = this.formTour.cacThe.indexOf(the);
            if (chiSo > -1) {
                this.formTour.cacThe.splice(chiSo, 1);
            } else {
                this.formTour.cacThe.push(the);
            }
        },

        daChonTheTour(the) {
            return Array.isArray(this.formTour.cacThe) && this.formTour.cacThe.includes(the);
        },

        themTienIchBaoGom(chuoiTienIch) {
            if (!this.formTour.noi_dung_bao_gom) {
                this.formTour.noi_dung_bao_gom = chuoiTienIch;
            } else if (!this.formTour.noi_dung_bao_gom.includes(chuoiTienIch)) {
                this.formTour.noi_dung_bao_gom += ', ' + chuoiTienIch;
            }
        },

        themTienIchKhongBaoGom(chuoiTienIch) {
            if (!this.formTour.noi_dung_khong_bao_gom) {
                this.formTour.noi_dung_khong_bao_gom = chuoiTienIch;
            } else if (!this.formTour.noi_dung_khong_bao_gom.includes(chuoiTienIch)) {
                this.formTour.noi_dung_khong_bao_gom += ', ' + chuoiTienIch;
            }
        },

        luuTour() {
            if (!this.formTour.ten_tour || !this.formTour.ten_tour.trim()) {
                this.hienThongBao('Vui lòng nhập tên tour du lịch!', 'warning');
                return;
            }

            const duLieuGui = {
                id: this.formTour.id,
                ma_tour: this.formTour.id,
                ten_tour: this.formTour.ten_tour.trim(),
                diem_tap_trung: this.formTour.diem_don,
                vi_tri_cu_the: this.formTour.quan_huyen || this.formTour.diem_don,
                mo_ta: this.formTour.mo_ta,
                gia_nguoi_lon: Number(this.formTour.gia_nguoi_lon) || 0,
                gia_tre_em: Number(this.formTour.gia_tre_em) || 0,
                gia_em_be: Math.max(0, Number(this.formTour.gia_em_be) || 0),
                hinh_anh: this.formTour.hinh_anh,
                so_ngay: this.laySoNgay(this.formTour.thoi_luong),
                noi_dung_bao_gom: this.formTour.noi_dung_bao_gom,
                noi_dung_khong_bao_gom: this.formTour.noi_dung_khong_bao_gom
            };

            // Khi Thêm Mới Tour (!this.dangChinhSua) thì mới gửi kèm danh sách stops lộ trình ban đầu
            if (!this.dangChinhSua) {
                const cacTramHopLe = (this.formTour.danhSachDiemDung || []).filter(s => s && s.ten_diem && s.ten_diem.trim());
                if (cacTramHopLe.length) {
                    duLieuGui.stops = cacTramHopLe.map((st, idx) => ({
                        thu_tu: idx + 1,
                        ten_diem: st.ten_diem.trim(),
                        ten_dia_diem: st.ten_diem.trim(),
                        dia_chi: st.dia_chi || st.ten_diem.trim(),
                        vi_do: st.vi_do || 16.0544,
                        kinh_do: st.kinh_do || 108.2022,
                        ma_dia_diem: st.ma_dia_diem || null
                    }));
                    duLieuGui.diem_tap_trung = cacTramHopLe[0].ten_diem.trim();
                }
            }

            const duongDan = this.dangChinhSua ? '/api/doi-tac/tour/update' : '/api/doi-tac/tour/store';
            api.post(duongDan, duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || (this.dangChinhSua ? 'Đã cập nhật thông tin tour và gửi lại Ban Quản Trị kiểm duyệt!' : 'Tạo tour mới thành công! Hồ sơ đã gửi kiểm duyệt.'), 'success');
                        this.dongModalTour();
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi lưu tour!', 'error');
                    }
                })
                .catch(err => {
                    this.xuLyLoiApi(err);
                });
        },

        xemTuyenBanDo(tour) {
            this.tourDangXem = tour;
            this.quangDuongDangXem = '';
            this.thoiLuongDangXem = '';
            if (this.hopThoaiBanDo) {
                this.hopThoaiBanDo.show();
            }

            // Lấy điểm dừng từ backend /api/doi-tac/tuyen-diem/get-data
            api.get('/api/doi-tac/tuyen-diem/get-data', { params: { ma_tour: tour.maGoc } })
                .then(res => {
                    if (res.data?.status && res.data?.data?.stops?.length) {
                        this.cacDiemDungDangXem = res.data.data.stops;
                    } else {
                        // Dự phòng danh thắng Đà Nẵng phù hợp với tour
                        this.cacDiemDungDangXem = [
                            { thu_tu: 1, ten_dia_diem: tour.diem_don || 'Sân bay Quốc tế Đà Nẵng (Điểm đón)', vi_do: 16.0544, kinh_do: 108.2022 },
                            { thu_tu: 2, ten_dia_diem: 'Cầu Rồng Đà Nẵng', vi_do: 16.0611, kinh_do: 108.2274 },
                            { thu_tu: 3, ten_dia_diem: 'Bãi Biển Mỹ Khê', vi_do: 16.0594, kinh_do: 108.2483 },
                            { thu_tu: 4, ten_dia_diem: 'Chùa Linh Ứng - Bán Đảo Sơn Trà', vi_do: 16.1001, kinh_do: 108.2758 }
                        ];
                    }
                    this.khoiTaoBanDoTuyen();
                })
                .catch(() => {
                    this.cacDiemDungDangXem = [
                        { thu_tu: 1, ten_dia_diem: tour.diem_don || 'Sân bay Quốc tế Đà Nẵng (Điểm đón)', vi_do: 16.0544, kinh_do: 108.2022 },
                        { thu_tu: 2, ten_dia_diem: 'Cầu Rồng Đà Nẵng', vi_do: 16.0611, kinh_do: 108.2274 },
                        { thu_tu: 3, ten_dia_diem: 'Chùa Linh Ứng - Bán Đảo Sơn Trà', vi_do: 16.1001, kinh_do: 108.2758 }
                    ];
                    this.khoiTaoBanDoTuyen();
                });
        },

        khoiTaoBanDoTuyen() {
            this.$nextTick(() => {
                const phanTuBanDo = document.getElementById('tourOsmMap');
                if (!phanTuBanDo) return;

                if (this.banDoTuyen) {
                    this.banDoTuyen.remove();
                    this.banDoTuyen = null;
                }

                this.banDoTuyen = L.map(phanTuBanDo, { zoomControl: true, attributionControl: false }).setView([16.0544, 108.2022], 12);
                createOpenFreeMapLayer().addTo(this.banDoTuyen);

                setTimeout(() => {
                    if (this.banDoTuyen) this.banDoTuyen.invalidateSize();
                }, 250);

                const dsToaDo = [];

                this.cacDiemDungDangXem.forEach((tramDung, idx) => {
                    const viDo = Number(tramDung.vi_do) || (16.0544 + idx * 0.02);
                    const kinhDo = Number(tramDung.kinh_do) || (108.2022 + idx * 0.02);
                    dsToaDo.push([viDo, kinhDo]);

                    const bieuTuongGhim = L.divIcon({
                        className: 'custom-osm-pin',
                        html: `<div style="background-color: #0F766E; color: white; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);">${idx + 1}</div>`,
                        iconSize: [28, 28],
                        iconAnchor: [14, 14]
                    });

                    L.marker([viDo, kinhDo], { icon: bieuTuongGhim })
                        .addTo(this.banDoTuyen)
                        .bindPopup(`<b>Trạm ${idx + 1}: ${tramDung.ten_dia_diem}</b><br>${tramDung.dia_chi || ''}`);
                });

                if (dsToaDo.length > 1) {
                    this.veLoTrinhThucTe(dsToaDo);
                }

                setTimeout(() => {
                    if (this.banDoTuyen) {
                        this.banDoTuyen.invalidateSize();
                    }
                }, 300);
            });
        },

        // Định tuyến thực tế theo mạng lưới giao thông đường bộ (bám sát mặt đường, không cắt ngang)
        async veLoTrinhThucTe(dsToaDo) {
            if (!dsToaDo || dsToaDo.length < 2) return;
            const chuoiToaDo = dsToaDo.map(pt => `${Number(pt[1]).toFixed(5)},${Number(pt[0]).toFixed(5)}`).join(';');

            let dsToaDoTuyen = null;
            let khoangCachMet = 0;
            let thoiLuongGiay = 0;

            // 1. Thử gọi backend proxy OSRM đã có sẵn cache
            try {
                const res = await api.get('/api/thoi-tiet/osrm-route', { params: { coords: chuoiToaDo } });
                if (res.data?.success && res.data?.data?.coordinates?.length) {
                    dsToaDoTuyen = res.data.data.coordinates;
                    khoangCachMet = res.data.data.distance || 0;
                    thoiLuongGiay = res.data.data.duration || 0;
                }
            } catch (e) {
                console.warn('Backend OSRM route error, fallback sang direct OSRM...', e);
            }

            // 2. Dự phòng gọi trực tiếp OSRM Public API
            if (!dsToaDoTuyen || !dsToaDoTuyen.length) {
                try {
                    const duongDanTrucTiep = `https://router.project-osrm.org/route/v1/driving/${chuoiToaDo}?overview=full&geometries=geojson`;
                    const phanHoi = await fetch(duongDanTrucTiep);
                    const duLieu = await phanHoi.json();
                    if (duLieu?.code === 'Ok' && duLieu?.routes?.[0]?.geometry?.coordinates?.length) {
                        dsToaDoTuyen = duLieu.routes[0].geometry.coordinates;
                        khoangCachMet = duLieu.routes[0].distance || 0;
                        thoiLuongGiay = duLieu.routes[0].duration || 0;
                    }
                } catch (err) {
                    console.warn('Direct OSRM route error, dùng fallback qua cầu...', err);
                }
            }

            let toaDoDuong = [];
            if (dsToaDoTuyen && dsToaDoTuyen.length) {
                // Tọa độ GeoJSON là [lng, lat] -> Leaflet dùng [lat, lng]
                toaDoDuong = dsToaDoTuyen.map(c => [c[1], c[0]]);
            } else {
                toaDoDuong = this.taoDuongDiQuaCau(dsToaDo);
            }

            if (this.duongTuyenBanDo && this.banDoTuyen) {
                this.banDoTuyen.removeLayer(this.duongTuyenBanDo);
                this.duongTuyenBanDo = null;
            }

            if (this.banDoTuyen && toaDoDuong.length > 0) {
                this.duongTuyenBanDo = L.polyline(toaDoDuong, {
                    color: '#0F766E',
                    weight: 5,
                    opacity: 0.92,
                    lineJoin: 'round',
                    lineCap: 'round'
                }).addTo(this.banDoTuyen);

                this.banDoTuyen.fitBounds(this.duongTuyenBanDo.getBounds(), { padding: [40, 40] });
            }

            if (khoangCachMet > 0) {
                this.quangDuongDangXem = (khoangCachMet / 1000).toFixed(1) + ' km';
            }
            if (thoiLuongGiay > 0) {
                const soPhut = Math.round(thoiLuongGiay / 60);
                this.thoiLuongDangXem = soPhut >= 60 ? `${Math.floor(soPhut / 60)}h ${soPhut % 60}m` : `${soPhut} phút`;
            }
        },

        // Định tuyến an toàn men theo hệ thống cầu sông Hàn (không cắt ngang mặt nước)
        taoDuongDiQuaCau(dsToaDo) {
            if (!dsToaDo || dsToaDo.length < 2) return dsToaDo || [];
            const ketQua = [];
            const CAU_RONG = { lat: 16.0611, dong: [16.0611, 108.2335], than: [16.0611, 108.2280], tay: [16.0611, 108.2238] };
            const CAU_TRAN_THI_LY = { lat: 16.0505, dong: [16.0505, 108.2340], than: [16.0505, 108.2285], tay: [16.0505, 108.2225] };
            const CAU_SONG_HAN = { lat: 16.0725, dong: [16.0725, 108.2305], than: [16.0725, 108.2260], tay: [16.0725, 108.2228] };

            for (let i = 0; i < dsToaDo.length; i++) {
                ketQua.push(dsToaDo[i]);
                if (i < dsToaDo.length - 1) {
                    const diem1 = dsToaDo[i];
                    const diem2 = dsToaDo[i + 1];
                    const diem1BoTay = diem1[1] < 108.226;
                    const diem2BoTay = diem2[1] < 108.226;
                    if (diem1BoTay !== diem2BoTay) {
                        const viDoGiua = (diem1[0] + diem2[0]) / 2;
                        const danhSachCau = [CAU_SONG_HAN, CAU_RONG, CAU_TRAN_THI_LY];
                        danhSachCau.sort((a, b) => Math.abs(viDoGiua - a.lat) - Math.abs(viDoGiua - b.lat));
                        const cauGanNhat = danhSachCau[0];
                        if (diem1BoTay) {
                            ketQua.push(cauGanNhat.tay, cauGanNhat.than, cauGanNhat.dong);
                        } else {
                            ketQua.push(cauGanNhat.dong, cauGanNhat.than, cauGanNhat.tay);
                        }
                    }
                }
            }
            return ketQua;
        },

        dongModalBanDo() {
            if (this.hopThoaiBanDo) {
                this.hopThoaiBanDo.hide();
            }
        },

        xemChiTietTour(tour) {
            this.tourDangXemChiTiet = tour;
            if (this.hopThoaiChiTietTour) {
                this.hopThoaiChiTietTour.show();
            }
        },

        dongModalChiTietTour() {
            if (this.hopThoaiChiTietTour) {
                this.hopThoaiChiTietTour.hide();
            }
        },

        moModalXemLichKhoiHanh(tour) {
            if (!tour) return;
            this.tourDangXemLich = tour;
            this.danhSachLichCuaTour = tour.danh_sach_lich_khoi_hanh || [];
            if (this.hopThoaiXemLichTour) {
                this.hopThoaiXemLichTour.show();
            }
        },

        dongModalXemLichKhoiHanh() {
            if (this.hopThoaiXemLichTour) {
                this.hopThoaiXemLichTour.hide();
            }
        },

        dinhDangNgayVN(chuoiNgay) {
            if (!chuoiNgay) return '';
            try {
                const parts = String(chuoiNgay).slice(0, 10).split('-');
                if (parts.length === 3) {
                    return `${parts[2]}/${parts[1]}/${parts[0]}`;
                }
                return chuoiNgay;
            } catch {
                return chuoiNgay;
            }
        },

        moModalChinhSachHuy(tour = null) {
            const target = tour && tour.chinh_sach_huy ? tour : this.tourDangXemChiTiet;
            this.chinhSachDangXem = (target && Array.isArray(target.chinh_sach_huy))
                ? [...target.chinh_sach_huy].sort((a, b) => Number(b.so_gio_truoc_khoi_hanh || 0) - Number(a.so_gio_truoc_khoi_hanh || 0))
                : [];
            if (this.hopThoaiChinhSach) {
                this.hopThoaiChinhSach.show();
            }
        },

        dongModalChinhSach() {
            if (this.hopThoaiChinhSach) {
                this.hopThoaiChinhSach.hide();
            }
        },

        async anTour(tour) {
            if (await this.$xacNhan({ title: 'Đổi trạng thái tour', message: `Bạn có chắc muốn đổi trạng thái hiển thị của tour "${tour.ten_tour}"?`, confirmText: 'Đồng ý', variant: 'primary' })) {
                api.post('/api/doi-tac/tour/change-status', { id: tour.maGoc, ma_tour: tour.maGoc })
                    .then(res => {
                        if (res.data.status) {
                            this.hienThongBao(res.data.message || 'Đã đổi trạng thái tour thành công!', 'success');
                        } else {
                            this.hienThongBao(res.data.message || 'Không thể đổi trạng thái tour!', 'warning');
                        }
                        this.taiDuLieu();
                    })
                    .catch(err => {
                        this.xuLyLoiApi(err);
                    });
            }
        },

        kichHoatMoBanLai(tour) {
            this.anTour(tour);
        },

        saoChepTour(tour) {
            this.hienThongBao(`Đã tạo bản sao từ tour ${tour.ma_tour}!`, 'success');
        },

        xemLich(tour) {
            this.$router.push('/doitac/lich-khoi-hanh');
        },

        huyYeuCau(tour) {
            this.xoaTour(tour);
        },

        async xoaTour(tour) {
            if (await this.$xacNhan({ title: 'Xóa tour du lịch', message: `Bạn có chắc muốn xóa tour "${tour.ten_tour}"?`, confirmText: 'Xóa tour', variant: 'danger' })) {
                api.post('/api/doi-tac/tour/delete', { id: tour.maGoc, ma_tour: tour.maGoc })
                    .then(res => {
                        if (res.data.status) {
                            this.hienThongBao(res.data.message || 'Xóa tour thành công!', 'success');
                            this.taiDuLieu();
                        } else {
                            this.hienThongBao(res.data.message || 'Lỗi khi xóa tour', 'error');
                        }
                    })
                    .catch(err => {
                        this.xuLyLoiApi(err);
                    });
            }
        },

        chuyenTrang(trang) {
            if (trang >= 1 && trang <= this.tongSoTrang) {
                this.trangHienTai = trang;
            }
        }
    }
};
</script>

<style scoped>
.partner-quan-ly-tour-page {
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

.tag-teal {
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
    color: #64748B;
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
    box-shadow: 0 8px 20px rgba(19, 78, 74, 0.06) !important;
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

.icon-teal-primary {
    background-color: #CCFBF1;
    color: #0F766E;
}

.icon-teal-mint {
    background-color: #F0FDFA;
    color: #134E4A;
    border: 1px solid #99F6E4;
}

.icon-amber {
    background-color: #FEF3C7;
    color: #B45309;
    border: 1px solid #FDE68A;
}

.icon-teal-deep {
    background-color: #134E4A;
    color: #FFFFFF;
}

/* Filter Box */
.filter-box {
    border: 1px solid #E2E8F0 !important;
}

.filter-tab-pill {
    border: 1px solid #E2E8F0;
    background-color: #FFFFFF;
    color: #64748B;
    font-size: 0.74rem;
    font-weight: 600;
    border-radius: 999px;
    padding: 0.25rem 0.75rem;
    transition: all 0.15s;
}

.filter-tab-pill:hover {
    background-color: #F0FDFA;
    color: #1F2937;
    border-color: #14B8A6;
}

.filter-tab-pill.active-pill {
    background: linear-gradient(135deg, #0F766E 0%, #115E59 100%);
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

/* Tour Items */
.tour-item-card {
    border: 1px solid #E2E8F0 !important;
    transition: all 0.2s ease-in-out;
}

.tour-item-card:hover {
    box-shadow: 0 8px 20px rgba(19, 78, 74, 0.06) !important;
}

.tour-image-wrap {
    width: 90px;
    height: 90px;
}

.tour-thumbnail {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.tour-code-overlay {
    position: absolute;
    bottom: 4px;
    left: 4px;
    background: rgba(19, 78, 74, 0.88);
    color: #FFFFFF;
    font-size: 0.65rem;
    padding: 0.1rem 0.4rem;
    border-radius: 4px;
}

.tour-title-clamp {
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    word-break: break-word;
}

.price-tier-box {
    min-width: 80px;
    padding: 6px 8px !important;
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
}

.pending-review-box {
    background-color: #DBEAFE;
    border-color: #BFDBFE !important;
    color: #1D4ED8;
}

.supplement-review-box {
    background-color: #FFF7ED;
    border-color: #FDBA74 !important;
    color: #C2410C;
}

.rejected-review-box {
    background-color: #FEF2F2;
    border-color: #FECACA !important;
    color: #B91C1C;
}

.hidden-notice-box {
    background-color: #F0FDFA;
    border-color: #E2E8F0 !important;
}

/* Pagination */
.btn-page-nav {
    width: 30px;
    height: 30px;
    border: 1px solid #E2E8F0;
    background: #FFFFFF;
    color: #64748B;
    font-size: 0.75rem;
    font-weight: 600;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.15s;
}

.btn-page-nav:hover {
    background: #F0FDFA;
    border-color: #14B8A6;
    color: #0F766E;
}

.btn-page-nav.active {
    background: #0F766E;
    border-color: #0F766E;
    color: #FFFFFF;
    font-weight: 700;
}

/* Buttons and Badges */
.btn-teal-primary {
    background: linear-gradient(135deg, #0F766E 0%, #115E59 100%);
    color: #FFFFFF;
    border: none;
    transition: all 0.2s;
}

.btn-teal-primary:hover {
    background: linear-gradient(135deg, #115E59 0%, #134E4A 100%);
    color: #FFFFFF;
}

.btn-outline-teal-soft {
    border: 1px solid #14B8A6;
    color: #0F766E;
    background-color: #F0FDFA;
    transition: all 0.15s;
}

.btn-outline-teal-soft:hover {
    background-color: #CCFBF1;
    color: #134E4A;
}

.btn-outline-teal {
    border: 1px solid #0F766E;
    color: #0F766E;
    background-color: #FFFFFF;
    transition: all 0.15s;
}

.btn-outline-teal:hover {
    background-color: #0F766E;
    color: #FFFFFF;
}

.btn-outline-info-teal {
    border: 1px solid #99F6E4;
    color: #0F766E;
    background-color: #F0FDFA;
    transition: all 0.15s;
}

.btn-outline-info-teal:hover {
    background-color: #CCFBF1;
    color: #134E4A;
}

.btn-outline-danger-semantic {
    border: 1px solid #FECACA;
    color: #B91C1C;
    background-color: #FFFFFF;
    transition: all 0.15s;
}

.btn-outline-danger-semantic:hover {
    background-color: #DC2626;
    border-color: #DC2626;
    color: #FFFFFF;
}

/* Semantic Status Pills */
.badge-semantic-approved {
    background-color: #DCFCE7 !important;
    color: #15803D !important;
    border: 1px solid #BBF7D0 !important;
}

.badge-semantic-pending {
    background-color: #FEF3C7 !important;
    color: #B45309 !important;
    border: 1px solid #FDE68A !important;
}

.badge-semantic-supplement {
    background-color: #FFEDD5 !important;
    color: #C2410C !important;
    border: 1px solid #FDBA74 !important;
}

.badge-semantic-rejected {
    background-color: #FEE2E2 !important;
    color: #B91C1C !important;
    border: 1px solid #FECACA !important;
}

.text-supplement {
    color: #C2410C !important;
}

.badge-semantic-muted {
    background-color: #F0FDFA !important;
    color: #64748B !important;
    border: 1px solid #E2E8F0 !important;
}

.text-teal-primary {
    color: #0F766E !important;
}

.bg-teal-primary {
    background-color: #0F766E !important;
}

.bg-teal-light {
    background-color: #CCFBF1 !important;
}

.text-teal-deep {
    color: #134E4A !important;
}

.bg-teal-deep {
    background-color: #134E4A !important;
}

.bg-teal-accent {
    background-color: #14B8A6 !important;
}

.text-approved {
    color: #15803D !important;
}

.text-pending {
    color: #B45309 !important;
}

.text-danger-semantic {
    color: #B91C1C !important;
}

.text-info-semantic {
    color: #1D4ED8 !important;
}

.star-amber {
    color: #F59E0B !important;
}

/* Modals */
.modal-backdrop-custom {
    position: fixed;
    inset: 0;
    background-color: rgba(19, 78, 74, 0.55);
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

.modal-dialog-custom.modal-md {
    max-width: 520px;
}

.modal-dialog-custom.modal-lg {
    max-width: 760px;
}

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
.font-8 {
    font-size: 0.5rem !important;
}

.font-9 {
    font-size: 0.6rem !important;
}

.font-10 {
    font-size: 0.65rem !important;
}

.font-11 {
    font-size: 0.72rem !important;
}

.font-12 {
    font-size: 0.78rem !important;
}

.font-13 {
    font-size: 0.83rem !important;
}

.font-14 {
    font-size: 0.88rem !important;
}

.font-16 {
    font-size: 1rem !important;
}

.font-22 {
    font-size: 1.38rem !important;
}

.font-32 {
    font-size: 2rem !important;
}

.btn-2xs {
    font-size: 0.68rem !important;
    padding: 0.15rem 0.5rem !important;
    line-height: 1.2;
}

.cursor-pointer {
    cursor: pointer;
}

.shadow-2xs {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.py-0-5 {
    padding-top: 0.2rem !important;
    padding-bottom: 0.2rem !important;
}

.transition-all {
    transition: all 0.2s ease;
}

.hover-bg-light:hover {
    background-color: #F1F5F9 !important;
}

.custom-pickup-pin {
    background: transparent !important;
    border: none !important;
}

.custom-osm-pin {
    background: transparent !important;
    border: none !important;
}

:deep(.leaflet-control-attribution),
.leaflet-control-attribution,
:deep(.maplibregl-ctrl-attrib),
.maplibregl-ctrl-attrib,
:deep(.maplibregl-compact),
.maplibregl-compact {
    display: none !important;
    opacity: 0 !important;
    visibility: hidden !important;
    pointer-events: none !important;
    height: 0 !important;
    width: 0 !important;
    overflow: hidden !important;
}
.lich-khoi-hanh-btn {
    cursor: pointer;
    transition: all 0.2s ease;
    padding: 2px 6px;
    border-radius: 6px;
}

.lich-khoi-hanh-btn:hover {
    background-color: #FEE2E2;
    text-decoration: underline;
    transform: translateY(-1px);
}
</style>
