<template>
    <div class="partner-tuyen-diem-page">
        <!-- 1. Header Title -->
        <div class="page-header mb-3">
            <div class="d-flex align-items-center flex-wrap gap-2 mb-2">
                <span class="badge-tag-pill tag-teal">
                    <i class="bx bx-map-pin me-1"></i> HỆ THỐNG TUYẾN ĐIỂM & ĐỊNH TUYẾN THÔNG MINH
                </span>
                <span class="text-muted font-11">Đồng bộ trực tiếp: tuyen_diem_tours & tour_du_lichs</span>
            </div>
            <h2 class="page-title mb-1">Thiết Lập Tuyến Điểm Dừng & Điểm Tập Trung Trên Bản Đồ Số</h2>
        </div>

        <!-- 2. Weather Card for Tour Logistics -->
        <div class="card border-0 rounded-4 shadow-xs bg-white mb-3 p-3 border-teal-subtle" style="background: linear-gradient(135deg, #F0FDFA 0%, #FFFFFF 100%);">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div class="d-flex align-items-center gap-3">
                    <div class="rounded-circle p-2 d-flex align-items-center justify-content-center" style="background-color: #CCFBF1; width: 42px; height: 42px;">
                        <i class="bx bx-cloud-sun font-22" style="color: #0F766E;"></i>
                    </div>
                    <div>
                        <div class="d-flex align-items-center gap-2">
                            <span class="font-13 fw-bold text-dark">Thời Tiết &amp; Khí Tượng Lộ Trình Tour Đà Nẵng</span>
                            <span class="badge rounded-pill font-10 fw-bold px-2 py-0.5" style="background-color: #DCFCE7; color: #15803D;">Open-Meteo Trực Tiếp</span>
                        </div>
                        <p class="font-11 text-muted mb-0">Theo dõi điều kiện thời tiết để chủ động điều phối tuyến điểm và cảnh báo du khách.</p>
                    </div>
                </div>
                <button type="button" class="btn btn-sm btn-outline-teal rounded-pill font-11 fw-bold px-3 py-1.5" @click="hienThoiTiet = !hienThoiTiet">
                    <i class="bx bx-slider-alt me-1"></i> {{ hienThoiTiet ? 'Ẩn Widget Thời Tiết' : 'Xem Chi Tiết Khí Tượng' }}
                </button>
            </div>
            <div v-if="hienThoiTiet" class="mt-3 pt-3 border-top">
                <ThoiTietWidget />
            </div>
        </div>

        <!-- 3. Tour Selector & Action Toolbar (Nằm ngay dưới thanh Thời Tiết) -->
        <div class="card border-0 rounded-4 shadow-sm bg-white mb-4 p-3 border">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <!-- Left: Searchable Tour Selector Combobox & Meta summary -->
                <div class="d-flex align-items-center flex-wrap gap-2">
                    <div class="position-relative tour-select-dropdown-container" ref="dropdownTourContainer">
                        <!-- Trigger Box -->
                        <div 
                            class="tour-selector-trigger d-flex align-items-center justify-content-between bg-light border rounded-3 px-3 py-2 cursor-pointer shadow-2xs"
                            :class="{ 'border-teal bg-white ring-teal-active': moDropdownTour }"
                            @click="batTatDropdownTour"
                            style="min-width: 320px; max-width: 540px;"
                            title="Bấm để tìm kiếm hoặc đổi sang tour khác"
                            role="button"
                            tabindex="0"
                        >
                            <div class="d-flex align-items-start gap-2 overflow-hidden flex-grow-1 me-2" style="min-width: 0;">
                                <span class="text-teal-primary font-12 fw-bold text-nowrap flex-shrink-0 mt-0.5">
                                    <i class="bx bx-trip me-1"></i>Chọn Tour:
                                </span>
                                <div class="d-flex flex-column flex-grow-1" style="min-width: 0;">
                                    <div class="d-flex align-items-start gap-1.5 flex-wrap">
                                        <span v-if="tourDangChon" class="badge bg-teal-primary text-white font-10 px-2 py-0.5 flex-shrink-0 rounded-pill mt-0.5">
                                            #TOUR-DN-{{ tourDangChon }}
                                        </span>
                                        <span class="font-12 fw-bold text-dark tour-title-display text-start">
                                            {{ tourHienThiTen || '-- Chọn tour du lịch --' }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <i class="bx font-16 text-muted flex-shrink-0 transition-all" :class="moDropdownTour ? 'bx-chevron-up text-teal-primary' : 'bx-chevron-down'"></i>
                        </div>

                        <!-- Dropdown Filter & Suggestions List -->
                        <div 
                            v-if="moDropdownTour" 
                            class="tour-dropdown-panel position-absolute bg-white border rounded-3 shadow-lg p-2"
                            style="z-index: 1060; width: 100%; min-width: 380px; max-width: 600px; left: 0; top: calc(100% + 4px);"
                            @click.stop
                        >
                            <!-- Search filter input -->
                            <div class="input-group input-group-sm mb-2">
                                <span class="input-group-text bg-light border-end-0 text-muted"><i class="bx bx-search"></i></span>
                                <input 
                                    type="text" 
                                    ref="inputTimTourRef"
                                    class="form-control border-start-0 font-12" 
                                    v-model="tuKhoaTimTour" 
                                    placeholder="Nhập tên tour hoặc mã số để tìm kiếm..." 
                                    @keydown.esc="moDropdownTour = false"
                                />
                                <button v-if="tuKhoaTimTour" class="btn btn-outline-secondary btn-sm" type="button" @click="tuKhoaTimTour = ''">
                                    <i class="bx bx-x"></i>
                                </button>
                            </div>

                            <div class="d-flex justify-content-between align-items-center px-1 mb-1 text-muted font-10">
                                <span>DANH SÁCH TOUR ({{ danhSachTourLoc.length }})</span>
                                <span v-if="tuKhoaTimTour" class="text-teal-primary fw-semibold">Gợi ý theo từ khóa</span>
                            </div>

                            <!-- Scrollable Options List -->
                            <div class="tour-options-list" style="max-height: 320px; overflow-y: auto;">
                                <div 
                                    v-for="t in danhSachTourLoc" 
                                    :key="t.ma_tour"
                                    class="tour-option-item p-2-5 rounded-2 mb-1.5 cursor-pointer transition-all border"
                                    :class="tourDangChon === t.ma_tour ? 'bg-teal-subtle-box border-teal text-teal-deep shadow-2xs' : 'bg-white border-light hover-bg-light text-dark'"
                                    @click="chonTourMoi(t.ma_tour)"
                                >
                                    <div class="d-flex align-items-start gap-2">
                                        <span 
                                            class="badge font-10 px-1.5 py-0.5 flex-shrink-0 mt-0.5"
                                            :class="tourDangChon === t.ma_tour ? 'bg-teal-primary text-white' : 'bg-secondary text-white'"
                                        >
                                            #{{ t.ma_tour }}
                                        </span>
                                        <div class="flex-grow-1" style="min-width: 0; white-space: normal; word-break: break-word; line-height: 1.4;">
                                            <div class="font-12 fw-bold" :class="tourDangChon === t.ma_tour ? 'text-teal-deep' : 'text-dark'">
                                                {{ t.ten_tour }}
                                            </div>
                                            <div class="d-flex flex-wrap align-items-center gap-2 mt-1 font-10 text-muted">
                                                <span v-if="t.diem_tap_trung" class="text-secondary">
                                                    <i class="bx bx-map-pin me-1 text-danger"></i>Đón: {{ t.diem_tap_trung }}
                                                </span>
                                                <span v-if="t.so_ngay" class="badge bg-light text-muted border font-9">
                                                    <i class="bx bx-time-five me-0.5"></i>{{ t.so_ngay }}
                                                </span>
                                            </div>
                                        </div>
                                        <i v-if="tourDangChon === t.ma_tour" class="bx bx-check-circle font-18 text-teal-primary flex-shrink-0 mt-0.5"></i>
                                    </div>
                                </div>

                                <!-- Empty State -->
                                <div v-if="danhSachTourLoc.length === 0" class="text-center py-4 text-muted font-11">
                                    <i class="bx bx-search-alt font-24 d-block mb-1 text-secondary opacity-50"></i>
                                    Không tìm thấy tour nào khớp với từ khóa "<strong>{{ tuKhoaTimTour }}</strong>"
                                </div>
                            </div>
                        </div>
                    </div>
                    <span class="badge bg-teal-light text-teal-deep rounded-pill px-3 py-2 font-11 fw-bold">
                        {{ danhSachDiemDung.length }} Điểm Tham Quan • Điểm đón: {{ diemTapTrungChinh.ten }}
                    </span>
                    <span v-if="tourInfo" class="badge rounded-pill px-3 py-2 font-11 fw-bold"
                        :class="tourInfo.trang_thai_duyet === 'da_duyet' ? 'bg-success-subtle text-success border border-success-subtle' : (tourInfo.trang_thai_duyet === 'can_bo_sung' ? 'bg-warning-subtle text-dark border border-warning' : (tourInfo.trang_thai_duyet === 'tu_choi' ? 'bg-danger-subtle text-danger border border-danger-subtle' : 'bg-info-subtle text-dark border border-info-subtle'))">
                        {{ tourInfo.trang_thai_duyet === 'da_duyet' ? 'Đã duyệt' : (tourInfo.trang_thai_duyet === 'can_bo_sung' ? 'Cần bổ sung' : (tourInfo.trang_thai_duyet === 'tu_choi' ? 'Từ chối' : 'Chờ Admin duyệt')) }}
                    </span>
                </div>

                <!-- Right: Action Buttons -->
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <button class="btn btn-outline-secondary btn-sm bg-white px-3 py-2 rounded-3 fw-bold font-12 shadow-2xs" type="button" :disabled="dangXuatFile" @click="xuatDanhSachTuyenDiem">
                        <span v-if="dangXuatFile" class="spinner-border spinner-border-sm me-1" role="status"></span>
                        <i v-else class="bx bx-download me-1 font-16 align-middle"></i> Xuất Lộ Trình CSV
                    </button>
                    <button class="btn btn-teal-accent px-3 py-2 rounded-3 fw-bold font-12 shadow-sm" type="button" @click="moModalToiUuAI" :disabled="danhSachDiemDung.length < 2">
                        <i class="bx bx-sparkles me-1 font-16 align-middle"></i> Tối Ưu Hóa Tuyến Điểm Bằng AI
                    </button>
                    <button class="btn btn-teal-primary text-white px-3 py-2 rounded-3 fw-bold font-12 shadow-sm" type="button" @click="luuCauHinhTuyen(false)" :disabled="dangLuu">
                        <span v-if="dangLuu" class="spinner-border spinner-border-sm me-1" role="status"></span>
                        <i v-else class="bx bx-send me-1 font-16 align-middle"></i> Gửi Lại Admin Kiểm Duyệt
                    </button>
                </div>
            </div>
            <div v-if="tourInfo && tourInfo.ly_do_tu_choi && (tourInfo.trang_thai_duyet === 'can_bo_sung' || tourInfo.trang_thai_duyet === 'tu_choi')"
                class="alert mt-3 mb-0 py-2 px-3 rounded-3 font-12"
                :class="tourInfo.trang_thai_duyet === 'can_bo_sung' ? 'alert-warning' : 'alert-danger'">
                <i class="bx bx-error-circle me-1"></i>
                <strong>{{ tourInfo.trang_thai_duyet === 'can_bo_sung' ? 'Yêu cầu bổ sung từ Admin:' : 'Lý do từ chối từ Admin:' }}</strong>
                {{ tourInfo.ly_do_tu_choi }}
            </div>
            <div class="mt-2 font-11 text-muted">
                <i class="bx bx-info-circle text-teal-primary me-1"></i>
                Mọi thay đổi về điểm tập trung, điểm đón phụ hoặc tuyến điểm dừng đều sẽ chuyển tour về trạng thái <strong>Chờ Admin kiểm duyệt</strong> trước khi mở bán.
            </div>
        </div>

        <!-- 2. Main 2-Column Section: Left = Transit Hubs & Waypoint Sequence, Right = Bản Đồ Tuyến Điểm -->
        <div class="row g-4">
            <!-- Left Column: Primary Transit Hub, Additional Pickups, Waypoint Sequence & Chỉ Số Lộ Trình -->
            <div class="col-xl-5 col-lg-5 d-flex flex-column gap-3">
                <!-- Card 1: Điểm Tập Trung Khởi Hành (Chính) -->
                <div class="card border-0 shadow-sm rounded-4 p-3 p-md-4 bg-white transit-hub-card">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="hub-icon bg-teal-light text-teal-primary rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-flag font-18"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold text-dark mb-0 font-13">ĐIỂM TẬP TRUNG KHỞI HÀNH (CHÍNH)</h6>
                                <small class="text-muted font-10">Điểm đón xuất phát chính của tour</small>
                            </div>
                        </div>
                        <span class="badge bg-teal-primary text-white rounded-pill px-3 py-1 font-10 fw-bold">Trạm Xuất Phát</span>
                    </div>

                    <!-- Main Hub Box -->
                    <div class="main-hub-box p-3 rounded-3 border bg-light mb-3">
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <div class="d-flex align-items-center gap-2">
                                <div class="hub-sub-icon bg-teal-light text-teal-primary rounded-circle d-flex align-items-center justify-content-center">
                                    <i class="bx bx-map-pin font-14"></i>
                                </div>
                                <h6 class="fw-bold text-dark mb-0 font-13">{{ diemTapTrungChinh.ten }}</h6>
                            </div>
                            <a href="javascript:void(0)" class="text-teal-primary font-11 fw-semibold text-decoration-none" @click="moModalDoiToaDo">
                                <i class="bx bx-edit-alt me-1"></i>Đổi Điểm Hẹn
                            </a>
                        </div>
                        <p class="font-11 text-muted mb-2 ms-4 ps-1">
                            {{ diemTapTrungChinh.dia_chi }}
                        </p>
                        <div class="d-flex align-items-center gap-3 ms-4 ps-1 font-11 text-secondary">
                            <span>Vĩ độ (Lat): <strong class="font-monospace text-dark">{{ Number(diemTapTrungChinh.lat).toFixed(4) }}° N</strong></span>
                            <span>Kinh độ (Lng): <strong class="font-monospace text-dark">{{ Number(diemTapTrungChinh.lng).toFixed(4) }}° E</strong></span>
                        </div>
                    </div>

                    <!-- Additional Pickups (Bán kính đón khách phụ) -->
                    <div>
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="font-11 fw-bold text-secondary text-uppercase">
                                ĐIỂM ĐÓN TRỢ GIÚP / TRUNG CHUYỂN ({{ diemDonPhu.length }})
                            </span>
                            <a href="javascript:void(0)" class="text-teal-primary font-11 fw-semibold text-decoration-none" @click="moModalThemDiemDon">
                                <i class="bx bx-plus-circle me-1"></i> Thêm điểm
                            </a>
                        </div>

                        <div class="d-flex flex-column gap-2" v-if="diemDonPhu.length > 0">
                            <div 
                                v-for="(p, pIdx) in diemDonPhu" 
                                :key="p.id || pIdx" 
                                class="pickup-subitem p-2 px-3 rounded-3 border bg-white d-flex align-items-center justify-content-between font-11"
                            >
                                <div class="d-flex align-items-center gap-2 min-w-0">
                                    <span class="pickup-badge bg-teal-light text-teal-deep fw-bold rounded-circle">P{{ pIdx + 1 }}</span>
                                    <div class="text-truncate">
                                        <div class="fw-bold text-dark text-truncate">{{ p.ten }}</div>
                                        <div class="text-muted text-truncate font-10">{{ p.dia_chi }}</div>
                                    </div>
                                </div>
                                <div class="d-flex align-items-center gap-1 flex-shrink-0 ms-2">
                                    <span class="badge badge-semantic-info rounded-pill font-10 px-2 py-1">
                                        {{ p.thoi_gian_them || '+15 phút' }}
                                    </span>
                                    <button type="button" class="btn btn-2xs text-danger border-0 p-1" @click="xoaDiemDonPhu(pIdx)" title="Xóa điểm đón này khỏi CSDL">
                                        <i class="bx bx-x font-14"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div v-else class="text-center py-2 px-3 border border-dashed rounded-3 bg-light text-muted font-11">
                            Chưa có điểm đón phụ nào. Nhấn "+ Thêm điểm" để bổ sung điểm trung chuyển.
                        </div>
                    </div>
                </div>

                <!-- Card 2: Chuỗi Điểm Dừng Tuyến Tour (Waypoints) -->
                <div class="card border-0 shadow-sm rounded-4 p-3 p-md-4 bg-white waypoints-card">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div>
                            <h6 class="fw-bold text-dark mb-0 font-13">DANH SÁCH ĐỊA ĐIỂM DỪNG CỦA TOUR</h6>
                            <small class="text-muted font-10">Thứ tự ghé thăm thực tế (Trạm 1 ➔ Trạm {{ danhSachDiemDung.length }})</small>
                        </div>
                        <span class="badge bg-teal-light text-teal-primary rounded-pill px-3 py-1 font-10 fw-bold">
                            {{ danhSachDiemDung.length }} Trạm Dừng
                        </span>
                    </div>

                    <!-- Waypoints Drag/Sort List -->
                    <div v-if="danhSachDiemDung.length > 0" class="waypoints-list d-flex flex-column gap-2 mb-3">
                        <div 
                            v-for="(diem, index) in danhSachDiemDung" 
                            :key="diem.id"
                            class="waypoint-item-card p-2-5 px-3 rounded-3 border bg-light position-relative transition-all"
                            :class="{ 'border-teal shadow-xs bg-white': diemDangChon?.id === diem.id }"
                            @click="chonDiemTrenBanDo(diem)"
                        >
                            <div class="d-flex align-items-start justify-content-between gap-2 mb-1">
                                <div class="d-flex align-items-center gap-2 overflow-hidden">
                                    <span class="waypoint-num-circle bg-teal-primary text-white fw-bold rounded-circle">
                                        {{ index + 1 }}
                                    </span>
                                    <div class="overflow-hidden">
                                        <h6 class="fw-bold text-dark mb-0 font-13 text-truncate">
                                            {{ diem.ten }}
                                        </h6>
                                        <small class="text-muted font-10 text-truncate d-block">{{ diem.dia_chi_phuong }}</small>
                                    </div>
                                </div>
                                <div class="d-flex align-items-center gap-1 flex-shrink-0">
                                    <button class="btn btn-sm btn-icon-subtle" title="Lên trên" :disabled="index === 0" @click.stop="diChuyenDiem(index, -1)">
                                        <i class="bx bx-chevron-up"></i>
                                    </button>
                                    <button class="btn btn-sm btn-icon-subtle" title="Xuống dưới" :disabled="index === danhSachDiemDung.length - 1" @click.stop="diChuyenDiem(index, 1)">
                                        <i class="bx bx-chevron-down"></i>
                                    </button>
                                    <button class="btn btn-sm btn-icon-subtle" title="Sửa điểm dừng" @click.stop="suaDiem(diem)">
                                        <i class="bx bx-edit-alt"></i>
                                    </button>
                                    <button class="btn btn-sm btn-icon-subtle text-danger" title="Xóa điểm" @click.stop="xoaDiem(diem)">
                                        <i class="bx bx-trash"></i>
                                    </button>
                                </div>
                            </div>

                            <div class="d-flex align-items-center justify-content-between ms-4 ps-2 font-11 text-secondary pt-1 border-top border-light-subtle">
                                <span><i class="bx bx-time me-1 text-muted"></i>{{ diem.thoi_gian_dung }}</span>
                                <span class="text-teal-primary fw-semibold"><i class="bx bx-navigation me-1"></i>{{ diem.cu_ly_tu_diem_truoc }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Empty State khi tour chưa có điểm dừng -->
                    <div v-else class="text-center py-4 px-3 border border-dashed rounded-3 bg-light mb-3">
                        <i class="bx bx-map-pin font-32 text-muted mb-2 d-block"></i>
                        <h6 class="font-13 fw-bold text-dark mb-1">Tour này chưa có trạm dừng nào</h6>
                        <p class="font-11 text-muted mb-3">Chọn các điểm đến từ CSDL danh lam thắng cảnh Đà Nẵng để hoàn thiện lộ trình tour.</p>
                        <button class="btn btn-sm btn-teal-primary text-white rounded-pill px-3 font-12" @click="moModalThemPOI">
                            <i class="bx bx-plus me-1"></i> Thêm Điểm Dừng Đầu Tiên
                        </button>
                    </div>

                    <!-- Add POI Button -->
                    <button class="btn btn-outline-teal-dashed w-100 py-2 rounded-3 fw-bold font-12" @click="moModalThemPOI">
                        <i class="bx bx-plus-circle me-1"></i>Thêm Điểm POI Từ Cơ Sở Dữ Liệu Đà Nẵng
                    </button>
                </div>

                <!-- Card 3: Chỉ Số Tính Toán Lộ Trình & Khí Thải -->
                <div class="card border-0 shadow-sm rounded-4 p-3 p-md-4 bg-white metrics-summary-card">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="metrics-icon bg-teal-light text-teal-primary rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-tachometer font-18"></i>
                            </div>
                            <h6 class="fw-bold text-dark mb-0 font-13">CHỈ SỐ TÍNH TOÁN LỘ TRÌNH</h6>
                        </div>
                        <span class="badge badge-semantic-info rounded-pill px-3 py-1 font-10 fw-bold">Bản đồ OpenFreeMap</span>
                    </div>

                    <div class="row g-2 text-center mb-3">
                        <div class="col-4">
                            <div class="p-2 rounded-3 bg-light border">
                                <div class="font-10 text-muted">Tổng cự ly</div>
                                <div class="fw-bold font-16 text-teal-primary">{{ tongCuLy }} <span class="font-11">km</span></div>
                                <div class="font-9 text-secondary">Đường bộ chuẩn</div>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="p-2 rounded-3 bg-light border">
                                <div class="font-10 text-muted">Thời gian chạy</div>
                                <div class="fw-bold font-16 text-dark">{{ tongThoiGianChay }}</div>
                                <div class="font-9 text-teal-primary">Chưa gồm giờ dừng</div>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="p-2 rounded-3 bg-light border">
                                <div class="font-10 text-muted">Tiết kiệm CO2</div>
                                <div class="fw-bold font-16 text-approved">{{ mucTietKiemCO2 }}</div>
                                <div class="font-9 text-secondary">~{{ luongCO2PhatThai }} kg phát thải</div>
                            </div>
                        </div>
                    </div>

                    <div class="d-flex align-items-center justify-content-between p-2 px-3 rounded-3 bg-teal-soft border border-teal-subtle font-11">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bx bx-trip text-teal-primary font-16"></i>
                            <span class="text-secondary">Tốc độ trung bình đề xuất: <strong class="text-dark">40 km/h</strong> (Đô thị và đường ven biển Đà Nẵng)</span>
                        </div>
                        <svg width="48" height="18" viewBox="0 0 48 18">
                            <path d="M 0,14 Q 12,2 24,10 T 48,6" fill="none" stroke="#14B8A6" stroke-width="2" />
                        </svg>
                    </div>
                </div>
            </div>

            <!-- Right Column: Interactive Map View & Leg Breakdown -->
            <div class="col-xl-7 col-lg-7 d-flex flex-column gap-3">
                <!-- Interactive Map Container -->
                <div class="card border-0 shadow-sm rounded-4 overflow-hidden bg-white map-panel-card">
                    <!-- Map Top Controls Bar -->
                    <div class="map-controls-bar d-flex flex-wrap align-items-center justify-content-between p-3 border-bottom bg-white gap-2">
                        <!-- Mode pills -->
                        <div class="d-flex align-items-center gap-1">
                            <button 
                                class="btn btn-sm map-mode-pill" 
                                :class="kieuBanDo === 'osm' ? 'active-mode' : ''"
                                @click="doiKieuBanDo('osm')"
                            >
                                <i class="bx bx-map-alt me-1"></i> Bản Đồ Chuẩn
                            </button>
                            <button 
                                class="btn btn-sm map-mode-pill" 
                                :class="kieuBanDo === 've_tinh' ? 'active-mode' : ''"
                                @click="doiKieuBanDo('ve_tinh')"
                            >
                                <i class="bx bx-globe me-1"></i> Vệ Tinh
                            </button>
                        </div>

                        <!-- Tour info chip & live indicator -->
                        <div class="d-flex align-items-center gap-2 font-11">
                            <span class="traffic-dot bg-success"></span>
                            <span class="text-dark fw-bold">Đang hiển thị lộ trình #TOUR-DN-{{ tourDangChon }}</span>
                        </div>
                    </div>

                    <!-- Map Canvas / Interactive Rendering -->
                    <div class="osm-map-viewport position-relative" style="height: 520px; background-color: #e2e8f0;">
                        <!-- Tuyến đường hiển thị trên bản đồ Đà Nẵng -->
                        <div id="partnerRouteMap" style="height: 520px; width: 100%; z-index: 1;"></div>

                        <!-- Map Navigation Controls (Top Right Overlay) -->
                        <div class="map-nav-controls position-absolute top-0 end-0 m-3 d-flex flex-column gap-1" style="z-index: 1000;">
                            <button class="btn btn-sm btn-white shadow-sm" title="Phóng to" @click="thuPhongBanDo(1.2)"><i class="bx bx-plus"></i></button>
                            <button class="btn btn-sm btn-white shadow-sm" title="Thu nhỏ" @click="thuPhongBanDo(0.8)"><i class="bx bx-minus"></i></button>
                            <button class="btn btn-sm btn-white shadow-sm" title="Bao quát toàn tuyến" @click="dinhViBaoQuatBanDo"><i class="bx bx-crosshair"></i></button>
                            <button class="btn btn-sm btn-white shadow-sm" title="Toàn màn hình" @click="toanManHinh"><i class="bx bx-fullscreen"></i></button>
                        </div>

                        <!-- Map Bottom Legends Ribbon -->
                        <div class="map-bottom-legend position-absolute bottom-0 start-0 w-100 p-2 px-3 d-flex flex-wrap align-items-center justify-content-between font-11" style="z-index: 1000;">
                            <div class="d-flex align-items-center gap-3">
                                <span class="d-flex align-items-center gap-1 text-dark fw-semibold">
                                    <span class="legend-line bg-teal-primary"></span> Tuyến Đường Đi
                                </span>
                                <span class="d-flex align-items-center gap-1 text-dark fw-semibold">
                                    <span class="legend-dot bg-teal-primary"></span> Điểm Dừng
                                </span>
                                <span class="d-flex align-items-center gap-1 text-dark fw-semibold">
                                    <span class="legend-dot bg-warning"></span> Điểm Khởi Hành
                                </span>
                            </div>
                            <div class="text-muted font-10">
                                SmartTrip Bản Đồ Số Đà Nẵng
                            </div>
                        </div>
                    </div>

                    <!-- Map Footer Actions & Leg Details -->
                    <div class="p-3 bg-white border-top d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <div class="d-flex align-items-center gap-2 font-12 flex-wrap">
                            <span class="fw-bold text-dark">Chặng hành trình:</span>
                            <span v-for="(leg, lIdx) in danhSachChangHanhTrinh" :key="lIdx" class="badge bg-light text-dark border px-2 py-1 font-11">
                                {{ leg.tu }} ➔ {{ leg.den }}: <strong>{{ leg.khoang_cach }}</strong>
                            </span>
                            <span v-if="danhSachChangHanhTrinh.length === 0" class="text-muted font-11">
                                Chưa đủ điểm dừng để tạo chặng
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Operational Guidance Card -->
                <div class="card border-0 shadow-sm rounded-4 p-3 bg-white d-flex flex-row align-items-center justify-content-between gap-3">
                    <div class="d-flex align-items-center gap-3">
                        <div class="tip-icon-circle bg-teal-light text-teal-primary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0">
                            <i class="bx bx-bulb font-20"></i>
                        </div>
                        <div class="font-12 text-secondary">
                            <strong class="text-dark">Hướng dẫn:</strong> Bấm nút <span class="text-teal-primary fw-bold">Tối Ưu Hóa Tuyến Điểm Bằng AI</span> để tự động sắp xếp lại chuỗi trạm dừng theo quãng đường di chuyển ngắn nhất. Hoặc dùng nút mũi tên <i class="bx bx-chevron-up"></i> <i class="bx bx-chevron-down"></i> để thay đổi thứ tự thủ công.
                        </div>
                    </div>
                    <button class="btn btn-sm btn-teal-primary text-white rounded-pill px-3 font-11 fw-semibold text-nowrap" @click="moModalToiUuAI" :disabled="danhSachDiemDung.length < 2">
                        <i class="bx bx-sparkles me-1"></i>Tối ưu ngay
                    </button>
                </div>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- MODAL 1: Tối Ưu Hóa AI (TSP Nearest Neighbor) -->
        <div class="modal fade" id="modalToiUuAI" ref="modalToiUuAI" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-accent text-teal-deep rounded-circle d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                                <i class="bx bx-sparkles font-20"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark font-15">Thuật Toán Tối Ưu Hóa Tuyến Điểm AI</h5>
                                <small class="text-muted font-11">Giải thuật TSP &amp; khoảng cách ngắn nhất từ điểm khởi hành</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body p-4 font-12" v-if="ketQuaToiUu">
                        <div class="alert alert-success d-flex align-items-center gap-2 font-12 py-2 mb-3">
                            <i class="bx bx-check-circle font-20 flex-shrink-0 text-success"></i>
                            <div>Đã tính toán phương án tối ưu giảm thiểu <strong>{{ ketQuaToiUu.giamKm }} km di chuyển</strong> (tiết kiệm {{ ketQuaToiUu.giamPhanTram }}%) và rút ngắn <strong>{{ ketQuaToiUu.thoiGianGiam }} phút</strong> trên đường!</div>
                        </div>

                        <div class="row g-2 text-center mb-3">
                            <div class="col-6">
                                <div class="p-2 rounded-3 bg-light border">
                                    <div class="font-10 text-muted">LỘ TRÌNH HIỆN TẠI</div>
                                    <div class="fw-bold font-14 text-danger-semantic">{{ ketQuaToiUu.cuLyCu }} km</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="p-2 rounded-3 bg-light border border-success">
                                    <div class="font-10 text-muted">LỘ TRÌNH ĐỀ XUẤT AI</div>
                                    <div class="fw-bold font-14 text-approved">{{ ketQuaToiUu.cuLyMoi }} km • Tối ưu nhất</div>
                                </div>
                            </div>
                        </div>

                        <div class="mb-3">
                            <label class="fw-bold text-dark mb-1 d-block font-11 text-uppercase">Thứ tự ghé thăm mới được đề xuất:</label>
                            <div class="p-2 bg-light rounded-3 border font-11 d-flex flex-column gap-1">
                                <div class="text-teal-primary fw-bold">
                                    <i class="bx bx-flag me-1"></i> Khởi hành: {{ diemTapTrungChinh.ten }}
                                </div>
                                <div v-for="(s, idx) in ketQuaToiUu.danhSachMoi" :key="s.id" class="d-flex align-items-center gap-1 ps-2">
                                    <span class="badge bg-teal-primary text-white rounded-circle font-9" style="width: 18px; height: 18px; display: inline-flex; align-items: center; justify-content: center;">
                                        {{ idx + 1 }}
                                    </span>
                                    <span class="text-dark fw-semibold">{{ s.ten }}</span>
                                    <small class="text-muted ms-auto">({{ s.dia_chi_phuong }})</small>
                                </div>
                            </div>
                        </div>

                        <div class="p-3 bg-teal-soft border border-teal-subtle rounded-3 font-11 text-secondary">
                            <i class="bx bx-check-shield text-teal-primary me-1"></i>
                            Thứ tự các trạm được gom cụm theo vị trí địa lý thực tế từ điểm khởi hành, tránh việc xe phải quay đầu nhiều lần hoặc chạy cắt ngang thành phố.
                        </div>
                    </div>

                    <div class="modal-footer p-3 px-4 bg-light border-top d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-sm btn-outline-secondary px-3" data-bs-dismiss="modal">Giữ Nguyên</button>
                        <button type="button" class="btn btn-sm btn-teal-primary text-white px-4 fw-semibold" @click="xacNhanToiUuAI">
                            <i class="bx bx-send me-1"></i> Áp Dụng &amp; Gửi Admin Duyệt
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 2: Thêm Điểm POI Từ Cơ Sở Dữ Liệu -->
        <div class="modal fade" id="modalThemPOI" ref="modalThemPOI" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content border-0 shadow rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                                <i class="bx bx-map-pin font-20"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark font-15">Thêm Điểm Dừng Tham Quan (POI)</h5>
                                <small class="text-muted font-11">Chọn địa danh từ CSDL danh lam thắng cảnh TP Đà Nẵng</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="input-group input-group-sm mb-3">
                            <span class="input-group-text bg-light"><i class="bx bx-search"></i></span>
                            <input type="text" class="form-control" v-model="tuKhoaPOI" placeholder="Tìm theo tên địa danh, danh lam, địa chỉ..." />
                            <button v-if="tuKhoaPOI" class="btn btn-outline-secondary" type="button" @click="tuKhoaPOI = ''">
                                <i class="bx bx-x"></i>
                            </button>
                        </div>

                        <div class="table-responsive" style="max-height: 360px; overflow-y: auto;">
                            <table class="table table-hover align-middle font-12 mb-0">
                                <thead class="table-light sticky-top">
                                    <tr class="text-muted font-11">
                                        <th>TÊN ĐỊA DANH</th>
                                        <th>ĐỊA CHỈ</th>
                                        <th>TỌA ĐỘ</th>
                                        <th class="text-end">THAO TÁC</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="poi in danhSachPOIGoiYLoc" :key="poi.id">
                                        <td>
                                            <div class="fw-bold text-dark">{{ poi.ten }}</div>
                                            <small class="text-muted" v-if="poi.thoi_luong_tham_quan">Tham quan: ~{{ poi.thoi_luong_tham_quan }} phút</small>
                                        </td>
                                        <td><span class="text-secondary font-11">{{ poi.dia_chi }}</span></td>
                                        <td class="font-monospace text-muted font-11">{{ Number(poi.lat).toFixed(3) }}, {{ Number(poi.lng).toFixed(3) }}</td>
                                        <td class="text-end">
                                            <button 
                                                class="btn btn-sm rounded-pill px-3 font-11" 
                                                :class="kiemTraPoiTrongTour(poi.ma_dia_diem) ? 'btn-light text-muted border' : 'btn-teal-primary text-white'"
                                                :disabled="kiemTraPoiTrongTour(poi.ma_dia_diem)"
                                                @click="chonThemPOI(poi)"
                                            >
                                                {{ kiemTraPoiTrongTour(poi.ma_dia_diem) ? 'Đã Có Trong Tuyến' : '+ Thêm & Gửi Duyệt' }}
                                            </button>
                                        </td>
                                    </tr>
                                    <tr v-if="danhSachPOIGoiYLoc.length === 0">
                                        <td colspan="4" class="text-center text-muted py-4">Không tìm thấy địa điểm nào phù hợp với từ khóa</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="modal-footer p-3 px-4 bg-light border-top d-flex justify-content-end">
                        <button type="button" class="btn btn-sm btn-secondary px-4" data-bs-dismiss="modal">Đóng</button>
                    </div>
                </div>
            </div>
        </div>


        <!-- MODAL 4: Đổi Điểm Tập Trung Khởi Hành Chính -->
        <div class="modal fade" id="modalDoiToaDo" ref="modalDoiToaDo" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light">
                        <h5 class="modal-title fw-bold text-dark font-15">
                            <i class="bx bx-map-pin text-teal-primary me-2"></i> Đổi Điểm Tập Trung Khởi Hành
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-12">
                        <div class="mb-3">
                            <label class="form-label fw-bold text-dark">Tên điểm tập trung:</label>
                            <input type="text" class="form-control form-control-sm" v-model="formToaDo.ten" placeholder="VD: Khách sạn Novotel Danang Premier Han River" />
                        </div>
                        <div class="mb-2">
                            <label class="form-label text-muted font-11 mb-1">Gợi ý nhanh điểm đón phổ biến:</label>
                            <div class="d-flex flex-wrap gap-1">
                                <button type="button" class="btn btn-2xs btn-light border rounded-pill" @click="datNhanhHub('Sân bay Quốc tế Đà Nẵng', 'Đường Nguyễn Văn Linh, Q. Hải Châu', 16.0544, 108.2022)">Sân bay Đà Nẵng</button>
                                <button type="button" class="btn btn-2xs btn-light border rounded-pill" @click="datNhanhHub('Bãi Biển Mỹ Khê', 'Đường Võ Nguyên Giáp, Q. Sơn Trà', 16.0594, 108.2483)">Bãi biển Mỹ Khê</button>
                                <button type="button" class="btn btn-2xs btn-light border rounded-pill" @click="datNhanhHub('Khách sạn Novotel Danang Premier Han River', '36 Bạch Đằng, Q. Hải Châu', 16.0772, 108.2241)">Novotel Sông Hàn</button>
                                <button type="button" class="btn btn-2xs btn-light border rounded-pill" @click="datNhanhHub('Cầu Rồng Đà Nẵng', 'Đường Nguyễn Văn Linh, Q. Hải Châu', 16.0611, 108.2274)">Cầu Rồng</button>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-bold text-dark">Địa chỉ chi tiết:</label>
                            <input type="text" class="form-control form-control-sm" v-model="formToaDo.dia_chi" placeholder="Địa chỉ chi tiết" />
                        </div>
                        <div class="row g-2 mb-3">
                            <div class="col-6">
                                <label class="form-label fw-bold text-dark">Vĩ độ (Lat):</label>
                                <input type="number" step="0.0001" class="form-control form-control-sm" v-model.number="formToaDo.lat" />
                            </div>
                            <div class="col-6">
                                <label class="form-label fw-bold text-dark">Kinh độ (Lng):</label>
                                <input type="number" step="0.0001" class="form-control form-control-sm" v-model.number="formToaDo.lng" />
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4 bg-light">
                        <button type="button" class="btn btn-sm btn-light px-3" data-bs-dismiss="modal">Hủy</button>
                        <button type="button" class="btn btn-sm btn-teal-primary text-white px-4 fw-semibold" @click="luuToaDoHub">
                            <i class="bx bx-send me-1"></i> Gửi Admin Kiểm Duyệt
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 5: Thêm Điểm Đón Phụ (Có Tìm Kiếm Gợi Ý CSDL & Lưu Vào CSDL) -->
        <div class="modal fade" id="modalThemDiemDon" ref="modalThemDiemDon" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                                <i class="bx bx-plus-circle font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-15 mb-0">
                                    Thêm Điểm Đón Khách Phụ / Trung Chuyển
                                </h5>
                                <small class="text-muted font-11">Tìm kiếm khách sạn, điểm trung chuyển từ CSDL và lưu trực tiếp</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-12">
                        <!-- Chọn nhanh từ CSDL POI -->
                        <div class="mb-3">
                            <label class="form-label text-muted font-11 mb-1">Gợi ý chọn nhanh phổ biến:</label>
                            <div class="d-flex flex-wrap gap-1">
                                <button type="button" class="btn btn-2xs btn-light border rounded-pill" @click="datNhanhDiemDonPhu('Sân bay Quốc tế Đà Nẵng', 'Đường Nguyễn Văn Linh, Q. Hải Châu', 16.0544, 108.2022)">Sân bay Đà Nẵng</button>
                                <button type="button" class="btn btn-2xs btn-light border rounded-pill" @click="datNhanhDiemDonPhu('Khách Sạn Mường Thanh Luxury Danang', '270 Võ Nguyên Giáp, Q. Ngũ Hành Sơn', 16.0521, 108.2435)">Mường Thanh Luxury</button>
                                <button type="button" class="btn btn-2xs btn-light border rounded-pill" @click="datNhanhDiemDonPhu('Khách Sạn Hilton Da Nang', '50 Bạch Đằng, Q. Hải Châu', 16.0712, 108.2235)">Hilton Đà Nẵng</button>
                                <button type="button" class="btn btn-2xs btn-light border rounded-pill" @click="datNhanhDiemDonPhu('Bãi Biển Mỹ Khê', 'Đường Võ Nguyên Giáp, Q. Sơn Trà', 16.0594, 108.2483)">Bãi biển Mỹ Khê</button>
                            </div>
                        </div>

                        <!-- Ô tìm kiếm tên điểm đón / khách sạn có dropdown gợi ý CSDL -->
                        <div class="mb-3 position-relative">
                            <label class="form-label fw-bold text-dark d-flex justify-content-between align-items-center mb-1">
                                <span>Tên Điểm Đón / Khách Sạn <span class="text-danger">*</span></span>
                                <span class="text-teal-primary font-10"><i class="bx bx-search"></i> Gợi ý từ CSDL Đà Nẵng</span>
                            </label>
                            <div class="input-group input-group-sm">
                                <span class="input-group-text bg-white text-teal-primary border-end-0">
                                    <i class="bx bx-hotel font-16"></i>
                                </span>
                                <input 
                                    type="text" 
                                    class="form-control border-start-0 font-12" 
                                    v-model="formDiemDon.ten" 
                                    @focus="hienGoiYDiemDon = true" 
                                    @input="hienGoiYDiemDon = true" 
                                    placeholder="Nhập tên khách sạn, địa điểm để tìm gợi ý từ CSDL..." 
                                    required 
                                />
                                <button v-if="formDiemDon.ten" class="btn btn-outline-secondary border" type="button" @click="formDiemDon.ten = ''; hienGoiYDiemDon = true;">
                                    <i class="bx bx-x"></i>
                                </button>
                            </div>

                            <!-- Dropdown gợi ý từ Database -->
                            <div v-if="hienGoiYDiemDon && danhSachGoiYDiemDon.length" 
                                class="position-absolute start-0 end-0 bg-white border rounded-3 shadow-lg p-1 mt-1" 
                                style="z-index: 1060; max-height: 220px; overflow-y: auto;">
                                <div class="px-2 py-1-5 border-bottom d-flex justify-content-between align-items-center bg-light rounded-top">
                                    <span class="font-10 fw-bold text-teal-primary text-uppercase">
                                        <i class="bx bx-building-house me-1"></i> Điểm đón trong CSDL ({{ danhSachGoiYDiemDon.length }})
                                    </span>
                                    <button type="button" class="btn btn-2xs text-muted" @click="hienGoiYDiemDon = false">
                                        <i class="bx bx-x font-14"></i>
                                    </button>
                                </div>
                                <div 
                                    v-for="poi in danhSachGoiYDiemDon" 
                                    :key="poi.id" 
                                    class="p-2 border-bottom hover-bg-light cursor-pointer transition-all d-flex align-items-center justify-content-between gap-2"
                                    @mousedown="chonPoiChoDiemDon(poi)"
                                >
                                    <div class="d-flex align-items-center gap-2 overflow-hidden">
                                        <div class="rounded-circle p-1 bg-teal-soft text-teal-primary flex-shrink-0">
                                            <i class="bx bx-map-pin font-14"></i>
                                        </div>
                                        <div class="text-truncate">
                                            <div class="font-12 fw-bold text-dark text-truncate">{{ poi.ten }}</div>
                                            <small class="text-muted font-10 text-truncate d-block">{{ poi.dia_chi }}</small>
                                        </div>
                                    </div>
                                    <span class="badge bg-light text-teal border font-9 flex-shrink-0" v-if="poi.loai || poi.danh_muc">
                                        {{ poi.loai || poi.danh_muc }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Địa chỉ chi tiết -->
                        <div class="mb-3">
                            <label class="form-label fw-bold text-dark mb-1">Địa chỉ chi tiết:</label>
                            <input type="text" class="form-control form-control-sm font-12" v-model="formDiemDon.dia_chi" placeholder="VD: 50 Bạch Đằng, P. Hải Châu 1, Q. Hải Châu" />
                        </div>

                        <!-- Tọa độ đón khách -->
                        <div class="row g-2 mb-3">
                            <div class="col-6">
                                <label class="form-label text-muted font-11 mb-1">Vĩ độ (Lat):</label>
                                <input type="number" step="0.0001" class="form-control form-control-sm font-11 font-monospace" v-model.number="formDiemDon.lat" />
                            </div>
                            <div class="col-6">
                                <label class="form-label text-muted font-11 mb-1">Kinh độ (Lng):</label>
                                <input type="number" step="0.0001" class="form-control form-control-sm font-11 font-monospace" v-model.number="formDiemDon.lng" />
                            </div>
                        </div>

                        <!-- Thời gian đón dự kiến cộng thêm -->
                        <div class="mb-3">
                            <label class="form-label fw-bold text-dark mb-1">Thời gian đón dự kiến cộng thêm:</label>
                            <select class="form-select form-select-sm font-12" v-model="formDiemDon.thoi_gian_them">
                                <option value="+10 phút">+10 phút</option>
                                <option value="+15 phút">+15 phút (Khuyến nghị)</option>
                                <option value="+20 phút">+20 phút</option>
                                <option value="+30 phút">+30 phút</option>
                                <option value="+45 phút">+45 phút</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4 bg-light d-flex justify-content-between align-items-center">
                        <button type="button" class="btn btn-sm btn-light px-3" data-bs-dismiss="modal">Hủy</button>
                        <button type="button" class="btn btn-sm btn-teal-primary text-white px-4 fw-semibold" @click="luuDiemDonPhu">
                            <i class="bx bx-send me-1"></i> Thêm &amp; Gửi Admin Duyệt
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 6: Sửa Thông Tin Điểm Dừng Tuyến Tour (Có Gợi Ý CSDL & Định Vị Bản Đồ Mini) -->
        <div class="modal fade" id="modalSuaDiem" ref="modalSuaDiem" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content border-0 shadow rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                                <i class="bx bx-edit font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-15 mb-0">
                                    Chỉnh Sửa Điểm Dừng Tuyến Tour
                                </h5>
                                <small class="text-muted font-11">Đổi địa điểm từ CSDL, thời lượng tham quan &amp; định vị tọa độ trên bản đồ</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-12">
                        <div class="row g-3">
                            <div class="col-md-7">
                                <!-- 1. Tên điểm dừng + Gợi ý tìm kiếm từ Database -->
                                <div class="mb-3 position-relative">
                                    <label class="form-label fw-bold text-dark d-flex justify-content-between align-items-center mb-1">
                                        <span>Tên Địa Điểm Tham Quan <span class="text-danger">*</span></span>
                                        <span class="text-muted font-10"><i class="bx bx-search"></i> Gợi ý từ CSDL Đà Nẵng</span>
                                    </label>
                                    <div class="input-group input-group-sm">
                                        <span class="input-group-text bg-white text-teal-primary border-end-0">
                                            <i class="bx bx-map-pin font-16"></i>
                                        </span>
                                        <input 
                                            type="text" 
                                            class="form-control border-start-0 font-12" 
                                            v-model="formSuaDiem.ten" 
                                            @focus="hienGoiYSuaDiem = true" 
                                            @input="hienGoiYSuaDiem = true" 
                                            placeholder="Nhập để tìm hoặc đổi sang địa điểm khác trong CSDL..." 
                                            required 
                                        />
                                        <button v-if="formSuaDiem.ten" class="btn btn-outline-secondary border" type="button" @click="formSuaDiem.ten = ''; hienGoiYSuaDiem = true;">
                                            <i class="bx bx-x"></i>
                                        </button>
                                    </div>

                                    <!-- Dropdown gợi ý danh sách địa điểm từ Database -->
                                    <div v-if="hienGoiYSuaDiem && danhSachGoiYSuaDiem.length" 
                                        class="position-absolute start-0 end-0 bg-white border rounded-3 shadow-lg p-1 mt-1" 
                                        style="z-index: 1060; max-height: 220px; overflow-y: auto;">
                                        <div class="px-2 py-1-5 border-bottom d-flex justify-content-between align-items-center bg-light rounded-top">
                                            <span class="font-10 fw-bold text-teal-primary text-uppercase">
                                                <i class="bx bx-building-house me-1"></i> Địa điểm trong CSDL ({{ danhSachGoiYSuaDiem.length }})
                                            </span>
                                            <button type="button" class="btn btn-2xs text-muted" @click="hienGoiYSuaDiem = false">
                                                <i class="bx bx-x font-14"></i>
                                            </button>
                                        </div>
                                        <div 
                                            v-for="poi in danhSachGoiYSuaDiem" 
                                            :key="poi.id" 
                                            class="p-2 border-bottom hover-bg-light cursor-pointer transition-all d-flex align-items-center justify-content-between gap-2"
                                            @mousedown="chonPoiChoSuaDiem(poi)"
                                        >
                                            <div class="d-flex align-items-center gap-2 overflow-hidden">
                                                <div class="rounded-circle p-1 bg-teal-soft text-teal-primary flex-shrink-0">
                                                    <i class="bx bx-map font-14"></i>
                                                </div>
                                                <div class="text-truncate">
                                                    <div class="font-12 fw-bold text-dark text-truncate">{{ poi.ten }}</div>
                                                    <small class="text-muted font-10 text-truncate d-block">{{ poi.dia_chi }}</small>
                                                </div>
                                            </div>
                                            <span class="badge bg-light text-teal border font-9 flex-shrink-0" v-if="poi.thoi_luong_tham_quan">
                                                ~{{ poi.thoi_luong_tham_quan }} phút
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <!-- 2. Địa chỉ chi tiết -->
                                <div class="mb-3">
                                    <label class="form-label fw-bold text-dark mb-1">Địa chỉ chi tiết:</label>
                                    <input type="text" class="form-control form-control-sm font-12" v-model="formSuaDiem.dia_chi" placeholder="Địa chỉ chi tiết của điểm dừng" />
                                </div>

                                <!-- 3. Thời gian dừng tham quan (phút) -->
                                <div class="mb-3">
                                    <label class="form-label fw-bold text-dark d-flex justify-content-between align-items-center mb-1">
                                        <span>Thời Gian Dừng Tham Quan (phút) <span class="text-danger">*</span></span>
                                        <span class="badge bg-teal-soft text-teal-primary font-10 border border-teal-subtle">
                                            Gợi ý mặc định: {{ formSuaDiem.thoi_luong || 60 }} phút
                                        </span>
                                    </label>
                                    <input type="number" class="form-control form-control-sm font-12" v-model.number="formSuaDiem.thoi_luong" min="15" max="480" step="5" />
                                    <!-- Chip chọn nhanh phút -->
                                    <div class="d-flex flex-wrap gap-1 mt-1">
                                        <span class="font-10 text-muted align-self-center me-1">Nhanh:</span>
                                        <button type="button" class="btn btn-2xs rounded-pill" :class="formSuaDiem.thoi_luong === 30 ? 'btn-teal-primary text-white' : 'btn-light border'" @click="formSuaDiem.thoi_luong = 30">30p</button>
                                        <button type="button" class="btn btn-2xs rounded-pill" :class="formSuaDiem.thoi_luong === 45 ? 'btn-teal-primary text-white' : 'btn-light border'" @click="formSuaDiem.thoi_luong = 45">45p</button>
                                        <button type="button" class="btn btn-2xs rounded-pill" :class="formSuaDiem.thoi_luong === 60 ? 'btn-teal-primary text-white' : 'btn-light border'" @click="formSuaDiem.thoi_luong = 60">60p</button>
                                        <button type="button" class="btn btn-2xs rounded-pill" :class="formSuaDiem.thoi_luong === 90 ? 'btn-teal-primary text-white' : 'btn-light border'" @click="formSuaDiem.thoi_luong = 90">90p</button>
                                        <button type="button" class="btn btn-2xs rounded-pill" :class="formSuaDiem.thoi_luong === 120 ? 'btn-teal-primary text-white' : 'btn-light border'" @click="formSuaDiem.thoi_luong = 120">120p</button>
                                    </div>
                                </div>
                            </div>

                            <div class="col-md-5">
                                <!-- 4. Bản đồ định vị mini trực tiếp trong modal -->
                                <label class="form-label fw-bold text-dark d-flex justify-content-between align-items-center mb-1">
                                    <span>Định Vị Tọa Độ Trên Bản Đồ</span>
                                    <span class="font-10 text-muted font-monospace">({{ Number(formSuaDiem.lat).toFixed(4) }}, {{ Number(formSuaDiem.lng).toFixed(4) }})</span>
                                </label>
                                <div class="rounded-3 border overflow-hidden position-relative shadow-2xs" style="height: 190px; background-color: #f1f5f9;">
                                    <div id="modalSuaDiemMap" style="width: 100%; height: 190px; z-index: 1;"></div>
                                    <div class="position-absolute bottom-0 start-0 m-1 px-2 py-0-5 bg-dark bg-opacity-75 text-white font-9 rounded" style="z-index: 1000;">
                                        <i class="bx bx-cursor me-1"></i>Click hoặc kéo marker để chỉnh tọa độ
                                    </div>
                                </div>
                                <div class="row g-2 mt-1">
                                    <div class="col-6">
                                        <small class="text-muted font-10">Vĩ độ (Lat):</small>
                                        <input type="number" step="0.0001" class="form-control form-control-sm font-11 font-monospace" v-model.number="formSuaDiem.lat" @change="capNhatMarkerModalSuaDiem" />
                                    </div>
                                    <div class="col-6">
                                        <small class="text-muted font-10">Kinh độ (Lng):</small>
                                        <input type="number" step="0.0001" class="form-control form-control-sm font-11 font-monospace" v-model.number="formSuaDiem.lng" @change="capNhatMarkerModalSuaDiem" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4 bg-light d-flex justify-content-between align-items-center">
                        <button type="button" class="btn btn-sm btn-light px-3" data-bs-dismiss="modal">Hủy</button>
                        <button type="button" class="btn btn-sm btn-teal-primary text-white px-4 fw-semibold" @click="luuSuaDiem" :disabled="dangLuuSuaDiem">
                            <span v-if="dangLuuSuaDiem" class="spinner-border spinner-border-sm me-1" role="status"></span>
                            <i v-else class="bx bx-send me-1"></i> Gửi Lại Admin Kiểm Duyệt
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 7: Xác Nhận Xóa Điểm Dừng -->
        <div class="modal fade" id="modalXoaDiem" ref="modalXoaDiem" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light">
                        <h5 class="modal-title fw-bold text-danger-semantic font-15">
                            <i class="bx bx-trash me-2"></i> Xác Nhận Xóa Điểm Dừng
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <p class="text-muted mb-2">Bạn có chắc chắn muốn xóa điểm dừng sau khỏi lộ trình tour?</p>
                        <div class="p-3 bg-light rounded-3 border">
                            <strong class="text-dark">{{ diemCanXoa?.ten }}</strong>
                            <div class="font-11 text-muted">{{ diemCanXoa?.dia_chi_phuong }}</div>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4 bg-light">
                        <button type="button" class="btn btn-sm btn-light px-3" data-bs-dismiss="modal">Hủy</button>
                        <button type="button" class="btn btn-sm btn-danger text-white px-4 fw-semibold" @click="xacNhanXoaDiem">Xóa &amp; Gửi Admin Duyệt</button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer } from '@/utils/openfreemap';
import ThoiTietWidget from '@/components/ThoiTiet/index.vue';

export default {
    name: 'TuyenDiemTapTrungComponent',
    components: {
        ThoiTietWidget
    },
    data() {
        return {
            dangTai: false,
            dangLuu: false,
            dangLuuSuaDiem: false,
            dangXuatFile: false,
            hienThoiTiet: false,
            tourDangChon: null,
            tourInfo: null,
            moDropdownTour: false,
            tuKhoaTimTour: '',
            danhSachTour: [],
            kieuBanDo: 'osm',

            // Đối tượng Bootstrap Modal
            hopThoaiToiUuAI: null,
            hopThoaiThemPOI: null,
            hopThoaiDoiToaDo: null,
            hopThoaiThemDiemDon: null,
            hopThoaiSuaDiem: null,
            hopThoaiXoaDiem: null,

            tuKhoaPOI: '',
            hienGoiYSuaDiem: false,
            hienGoiYDiemDon: false,
            diemDangChon: null,
            diemCanXoa: null,
            banDo: null,
            lopNenBanDo: null,
            duongTuyenBanDo: null,
            nhomDiemDanhDau: null,

            // Bản đồ mini trong modal Sửa Điểm
            banDoSuaDiem: null,
            diemDanhDauSuaDiem: null,

            // Điểm tập trung chính
            diemTapTrungChinh: {
                ten: 'Khách sạn Novotel Danang Premier Han River',
                dia_chi: '36 Bạch Đằng, P. Thạch Thang, Q. Hải Châu',
                lat: 16.0772,
                lng: 108.2241
            },

            // Dữ liệu biểu mẫu cho các modal
            formToaDo: {
                ten: '',
                dia_chi: '',
                lat: 16.0772,
                lng: 108.2241
            },
            formDiemDon: {
                ten: '',
                dia_chi: '',
                thoi_gian_them: '+15 phút',
                lat: 16.0600,
                lng: 108.2200
            },
            formSuaDiem: {
                id: null,
                ma_dia_diem: null,
                ten: '',
                dia_chi: '',
                thoi_luong: 60,
                lat: 16.0544,
                lng: 108.2022
            },

            // Điểm đón phụ (Đồng bộ CSDL 100%, không dùng dữ liệu tĩnh)
            diemDonPhu: [],

            // Điểm dừng tải từ cơ sở dữ liệu
            danhSachDiemDung: [],

            // Danh sách POI gợi ý từ CSDL
            danhSachPOIGoiY: [],

            tongCuLy: '0.0',
            tongThoiGianChay: '0m',

            // Kết quả tối ưu hóa AI
            ketQuaToiUu: null
        };
    },
    computed: {
        tourHienThiTen() {
            if (!this.danhSachTour || !this.danhSachTour.length) return '';
            const tour = this.danhSachTour.find(t => String(t.ma_tour) === String(this.tourDangChon));
            return tour ? tour.ten_tour : '';
        },

        danhSachTourLoc() {
            if (!this.danhSachTour || !this.danhSachTour.length) return [];
            if (!this.tuKhoaTimTour || !this.tuKhoaTimTour.trim()) {
                return this.danhSachTour;
            }
            const tuKhoa = this.tuKhoaTimTour.toLowerCase().trim();
            return this.danhSachTour.filter(t => {
                const ten = (t.ten_tour || '').toLowerCase();
                const ma = String(t.ma_tour || '').toLowerCase();
                const diem = (t.diem_tap_trung || '').toLowerCase();
                return ten.includes(tuKhoa) || ma.includes(tuKhoa) || `tour-dn-${ma}`.includes(tuKhoa) || diem.includes(tuKhoa);
            });
        },

        danhSachPOIGoiYLoc() {
            if (!this.tuKhoaPOI || !this.tuKhoaPOI.trim()) {
                return this.danhSachPOIGoiY;
            }
            const tuKhoa = this.tuKhoaPOI.toLowerCase().trim();
            return this.danhSachPOIGoiY.filter(p =>
                (p.ten && p.ten.toLowerCase().includes(tuKhoa)) ||
                (p.dia_chi && p.dia_chi.toLowerCase().includes(tuKhoa))
            );
        },

        danhSachGoiYSuaDiem() {
            if (!this.formSuaDiem.ten || !this.formSuaDiem.ten.trim()) {
                return this.danhSachPOIGoiY.slice(0, 15);
            }
            const tuKhoa = this.formSuaDiem.ten.toLowerCase().trim();
            return this.danhSachPOIGoiY.filter(p =>
                (p.ten && p.ten.toLowerCase().includes(tuKhoa)) ||
                (p.dia_chi && p.dia_chi.toLowerCase().includes(tuKhoa))
            ).slice(0, 15);
        },

        danhSachGoiYDiemDon() {
            if (!this.formDiemDon.ten || !this.formDiemDon.ten.trim()) {
                return this.danhSachPOIGoiY.slice(0, 15);
            }
            const tuKhoa = this.formDiemDon.ten.toLowerCase().trim();
            return this.danhSachPOIGoiY.filter(p =>
                (p.ten && p.ten.toLowerCase().includes(tuKhoa)) ||
                (p.dia_chi && p.dia_chi.toLowerCase().includes(tuKhoa))
            ).slice(0, 15);
        },

        mucTietKiemCO2() {
            if (this.ketQuaToiUu?.giamPhanTram) {
                return `-${this.ketQuaToiUu.giamPhanTram}%`;
            }
            if (this.danhSachDiemDung.length <= 1) return '0%';
            if (this.danhSachDiemDung.length === 2) return '-8%';
            if (this.danhSachDiemDung.length === 3) return '-12%';
            if (this.danhSachDiemDung.length === 4) return '-15%';
            return '-18%';
        },

        luongCO2PhatThai() {
            const soKm = parseFloat(this.tongCuLy) || 0;
            // Xe du lịch 16-29 chỗ trung bình ~0.24 kg CO2 / km
            return (soKm * 0.24).toFixed(1);
        },

        danhSachChangHanhTrinh() {
            if (this.danhSachDiemDung.length === 0) return [];
            const cacChang = [];
            // Chặng từ Hub đến điểm đầu
            cacChang.push({
                tu: 'Khởi hành',
                den: this.danhSachDiemDung[0].ten,
                khoang_cach: this.danhSachDiemDung[0].cu_ly_tu_diem_truoc || '5 km'
            });

            for (let i = 0; i < this.danhSachDiemDung.length - 1; i++) {
                cacChang.push({
                    tu: `Trạm ${i + 1}`,
                    den: `Trạm ${i + 2}`,
                    khoang_cach: this.danhSachDiemDung[i + 1].cu_ly_tu_diem_truoc || '8 km'
                });
            }
            return cacChang;
        }
    },
    mounted() {
        // Nhận tham số ma_tour từ query URL nếu có
        if (this.$route.query.ma_tour) {
            const giaTriTho = String(this.$route.query.ma_tour).replace(/[^0-9]/g, '');
            if (giaTriTho) this.tourDangChon = parseInt(giaTriTho);
        }

        this.taiDuLieu();
        document.addEventListener('click', this.xuLyClickNgoaiTour);

        if (window.bootstrap) {
            if (this.$refs.modalToiUuAI) this.hopThoaiToiUuAI = new window.bootstrap.Modal(this.$refs.modalToiUuAI);
            if (this.$refs.modalThemPOI) this.hopThoaiThemPOI = new window.bootstrap.Modal(this.$refs.modalThemPOI);
            if (this.$refs.modalDoiToaDo) this.hopThoaiDoiToaDo = new window.bootstrap.Modal(this.$refs.modalDoiToaDo);
            if (this.$refs.modalThemDiemDon) this.hopThoaiThemDiemDon = new window.bootstrap.Modal(this.$refs.modalThemDiemDon);
            if (this.$refs.modalSuaDiem) this.hopThoaiSuaDiem = new window.bootstrap.Modal(this.$refs.modalSuaDiem);
            if (this.$refs.modalXoaDiem) this.hopThoaiXoaDiem = new window.bootstrap.Modal(this.$refs.modalXoaDiem);
        }
    },
    beforeUnmount() {
        document.removeEventListener('click', this.xuLyClickNgoaiTour);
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

        kiemTraPoiTrongTour(maDiaDiem) {
            return this.danhSachDiemDung.some(d => String(d.ma_dia_diem) === String(maDiaDiem));
        },

        // Công thức khoảng cách trắc địa Haversine (R = 6371 km)
        tinhKhoangCachHaversine(lat1, lon1, lat2, lon2) {
            const banKinhTraiDat = 6371; // km
            const doiSangRad = doGoc => (doGoc * Math.PI) / 180;
            const chenhViDo = doiSangRad(lat2 - lat1);
            const chenhKinhDo = doiSangRad(lon2 - lon1);
            const giaTriA =
                Math.sin(chenhViDo / 2) * Math.sin(chenhViDo / 2) +
                Math.cos(doiSangRad(lat1)) * Math.cos(doiSangRad(lat2)) *
                Math.sin(chenhKinhDo / 2) * Math.sin(chenhKinhDo / 2);
            const giaTriC = 2 * Math.atan2(Math.sqrt(giaTriA), Math.sqrt(1 - giaTriA));
            return banKinhTraiDat * giaTriC;
        },

        capNhatCuLyVaThoiGian() {
            let viDoTruoc = parseFloat(this.diemTapTrungChinh.lat) || 16.0772;
            let kinhDoTruoc = parseFloat(this.diemTapTrungChinh.lng) || 108.2241;
            let tongKm = 0;

            this.danhSachDiemDung.forEach(diem => {
                const viDo = parseFloat(diem.lat);
                const kinhDo = parseFloat(diem.lng);
                if (!isNaN(viDo) && !isNaN(kinhDo)) {
                    const khoangCach = this.tinhKhoangCachHaversine(viDoTruoc, kinhDoTruoc, viDo, kinhDo);
                    diem.cu_ly_tu_diem_truoc = `${khoangCach.toFixed(1)} km`;
                    tongKm += khoangCach;
                    viDoTruoc = viDo;
                    kinhDoTruoc = kinhDo;
                }
            });

            this.tongCuLy = tongKm.toFixed(1);
            const tongSoPhut = Math.round((tongKm / 40) * 60); // Vận tốc trung bình đô thị 40 km/h
            const soGio = Math.floor(tongSoPhut / 60);
            const soPhut = tongSoPhut % 60;
            this.tongThoiGianChay = (soGio > 0 ? `${soGio}h ` : '') + `${soPhut}m`;
        },

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/tuyen-diem/get-data', { params: { ma_tour: this.tourDangChon } })
                .then(res => {
                    if (res.data.status && res.data.data) {
                        const duLieu = res.data.data;
                        this.danhSachTour = duLieu.tours || [];

                        // Cập nhật tour đang chọn
                        if (!this.tourDangChon && duLieu.tour_chon) {
                            this.tourDangChon = duLieu.tour_chon;
                        }

                        // Cập nhật thông tin điểm tập trung / khởi hành & điểm đón phụ từ CSDL
                        this.tourInfo = duLieu.tour_info || null;
                        if (duLieu.tour_info) {
                            this.diemTapTrungChinh.ten = duLieu.tour_info.diem_tap_trung || 'Điểm khởi hành tour';
                            this.diemTapTrungChinh.dia_chi = duLieu.tour_info.vi_tri_cu_the || duLieu.tour_info.diem_tap_trung || 'Đà Nẵng';
                            if (duLieu.tour_info.vi_do && duLieu.tour_info.kinh_do) {
                                this.diemTapTrungChinh.lat = parseFloat(duLieu.tour_info.vi_do);
                                this.diemTapTrungChinh.lng = parseFloat(duLieu.tour_info.kinh_do);
                            }

                            // Đồng bộ điểm đón phụ trực tiếp từ CSDL (KHÔNG DÙNG DỮ LIỆU TĨNH)
                            if (Array.isArray(duLieu.tour_info.diem_don_phu)) {
                                this.diemDonPhu = duLieu.tour_info.diem_don_phu;
                            } else {
                                this.diemDonPhu = [];
                            }
                        } else {
                            this.diemDonPhu = [];
                        }

                        // Nạp danh sách điểm dừng thực tế từ CSDL
                        if (duLieu.stops && duLieu.stops.length > 0) {
                            this.danhSachDiemDung = duLieu.stops.map((s, idx) => ({
                                id: s.id,
                                ma_dia_diem: s.ma_dia_diem,
                                thu_tu: s.thu_tu || (idx + 1),
                                ten: s.ten_dia_diem,
                                thoi_gian_dung: s.thoi_luong_tham_quan ? `Dừng ${s.thoi_luong_tham_quan} phút` : 'Dừng 60 phút',
                                thoi_luong_phut: s.thoi_luong_tham_quan || 60,
                                cu_ly_tu_diem_truoc: '5 km',
                                dia_chi_phuong: s.dia_chi || 'Đà Nẵng',
                                lat: parseFloat(s.vi_do) || 16.0544,
                                lng: parseFloat(s.kinh_do) || 108.2022,
                                hinh_anh: s.hinh_anh
                            }));
                        } else {
                            this.danhSachDiemDung = [];
                        }

                        // Danh sách tất cả POI từ CSDL để gợi ý thêm và chỉnh sửa
                        if (duLieu.all_places && duLieu.all_places.length > 0) {
                            this.danhSachPOIGoiY = duLieu.all_places.map(p => ({
                                id: p.ma_dia_diem,
                                ma_dia_diem: p.ma_dia_diem,
                                ten: p.ten_dia_diem,
                                dia_chi: p.dia_chi,
                                lat: parseFloat(p.vi_do) || 16.0544,
                                lng: parseFloat(p.kinh_do) || 108.2022,
                                thoi_luong_tham_quan: p.thoi_luong_tham_quan || 60
                            }));
                        }

                        this.capNhatCuLyVaThoiGian();
                        this.khoiTaoBanDo();
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi tải dữ liệu tuyến điểm:', loi);
                    this.hienThongBao('Lỗi khi tải dữ liệu lộ trình tour!', 'error');
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        batTatDropdownTour() {
            this.moDropdownTour = !this.moDropdownTour;
            if (this.moDropdownTour) {
                this.tuKhoaTimTour = '';
                this.$nextTick(() => {
                    if (this.$refs.inputTimTourRef) {
                        this.$refs.inputTimTourRef.focus();
                    }
                });
            }
        },

        chonTourMoi(maTour) {
            if (this.tourDangChon !== maTour) {
                this.tourDangChon = maTour;
                this.khiChonTour();
            }
            this.moDropdownTour = false;
            this.tuKhoaTimTour = '';
        },

        xuLyClickNgoaiTour(e) {
            if (this.moDropdownTour && this.$refs.dropdownTourContainer) {
                if (!this.$refs.dropdownTourContainer.contains(e.target)) {
                    this.moDropdownTour = false;
                }
            }
        },

        khiChonTour() {
            this.taiDuLieu();
        },

        khoiTaoBanDo() {
            this.$nextTick(() => {
                const phanTuBanDo = document.getElementById('partnerRouteMap');
                if (!phanTuBanDo) return;

                if (!this.banDo) {
                    this.banDo = banDoLib.map(phanTuBanDo, { attributionControl: false, zoomControl: false }).setView([16.0544, 108.2022], 12);
                    this.lopNenBanDo = createOpenFreeMapLayer().addTo(this.banDo);
                    this.nhomDiemDanhDau = banDoLib.layerGroup().addTo(this.banDo);
                }

                setTimeout(() => {
                    if (this.banDo) this.banDo.invalidateSize();
                }, 250);

                if (this.nhomDiemDanhDau) {
                    this.nhomDiemDanhDau.clearLayers();
                }

                if (this.duongTuyenBanDo && this.banDo) {
                    this.banDo.removeLayer(this.duongTuyenBanDo);
                    this.duongTuyenBanDo = null;
                }

                const dsToaDo = [];

                // 1. Ghim điểm tập trung xuất phát
                const viDoHub = parseFloat(this.diemTapTrungChinh.lat) || 16.0772;
                const kinhDoHub = parseFloat(this.diemTapTrungChinh.lng) || 108.2241;
                dsToaDo.push([viDoHub, kinhDoHub]);

                const bieuTuongHub = banDoLib.divIcon({
                    className: 'custom-hub-marker',
                    html: `<div style="background-color: #0F766E; color: white; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2.5px solid white; box-shadow: 0 3px 8px rgba(0,0,0,0.35); font-size: 11px;"><i class="bx bxs-flag-alt"></i></div>`,
                    iconSize: [32, 32],
                    iconAnchor: [16, 16]
                });
                banDoLib.marker([viDoHub, kinhDoHub], { icon: bieuTuongHub })
                    .addTo(this.nhomDiemDanhDau)
                    .bindPopup(`<b>Điểm Khởi Hành Chính</b><br>${this.diemTapTrungChinh.ten}<br><small class="text-muted">${this.diemTapTrungChinh.dia_chi}</small>`);

                // 2. Ghim các điểm dừng
                this.danhSachDiemDung.forEach((diem, i) => {
                    const viDo = parseFloat(diem.lat);
                    const kinhDo = parseFloat(diem.lng);
                    if (!isNaN(viDo) && !isNaN(kinhDo)) {
                        dsToaDo.push([viDo, kinhDo]);
                        const bieuTuongTram = banDoLib.divIcon({
                            className: 'custom-stop-marker',
                            html: `<div style="background-color: #14B8A6; color: white; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3); font-size: 12px;">${i + 1}</div>`,
                            iconSize: [28, 28],
                            iconAnchor: [14, 14]
                        });
                        banDoLib.marker([viDo, kinhDo], { icon: bieuTuongTram })
                            .addTo(this.nhomDiemDanhDau)
                            .bindPopup(`<b>Trạm ${i + 1}: ${diem.ten}</b><br><small>${diem.dia_chi_phuong}</small><br><span class="badge bg-light text-teal border mt-1">${diem.thoi_gian_dung}</span>`);
                    }
                });

                // 3. Nối tuyến đường
                if (dsToaDo.length > 1) {
                    this.veLoTrinhThucTe(dsToaDo);
                } else if (dsToaDo.length === 1 && this.banDo) {
                    this.banDo.setView(dsToaDo[0], 13);
                }
            });
        },

        doiKieuBanDo(kieu) {
            this.kieuBanDo = kieu;
            if (!this.banDo) return;

            if (this.lopNenBanDo) {
                this.banDo.removeLayer(this.lopNenBanDo);
            }

            if (kieu === 've_tinh') {
                this.lopNenBanDo = banDoLib.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                    maxZoom: 19,
                    attribution: ''
                }).addTo(this.banDo);
            } else {
                this.lopNenBanDo = createOpenFreeMapLayer().addTo(this.banDo);
            }
        },

        // Định tuyến thực tế theo mạng lưới giao thông đường bộ (bám sát mặt đường, không cắt ngang)
        async veLoTrinhThucTe(dsToaDo) {
            if (!dsToaDo || dsToaDo.length < 2) return;
            const chuoiToaDo = dsToaDo.map(pt => `${Number(pt[1]).toFixed(5)},${Number(pt[0]).toFixed(5)}`).join(';');

            let dsToaDoTuyen = null;
            let khoangCachMet = 0;
            let thoiLuongGiay = 0;

            // 1. Backend proxy OSRM đã cache
            try {
                const res = await api.get('/api/thoi-tiet/osrm-route', { params: { coords: chuoiToaDo } });
                if (res.data?.success && res.data?.data?.coordinates?.length) {
                    dsToaDoTuyen = res.data.data.coordinates;
                    khoangCachMet = res.data.data.distance || 0;
                    thoiLuongGiay = res.data.data.duration || 0;
                }
            } catch (e) {
                console.warn('Backend OSRM route error, thử direct OSRM...', e);
            }

            // 2. Direct OSRM public router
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
                toaDoDuong = dsToaDoTuyen.map(c => [c[1], c[0]]);
            } else {
                toaDoDuong = this.taoDuongDiQuaCau(dsToaDo);
            }

            if (this.duongTuyenBanDo && this.banDo) {
                this.banDo.removeLayer(this.duongTuyenBanDo);
                this.duongTuyenBanDo = null;
            }

            if (this.banDo && toaDoDuong.length > 0) {
                this.duongTuyenBanDo = banDoLib.polyline(toaDoDuong, {
                    color: '#0F766E',
                    weight: 4.5,
                    opacity: 0.92,
                    lineJoin: 'round',
                    lineCap: 'round'
                }).addTo(this.banDo);

                this.banDo.fitBounds(this.duongTuyenBanDo.getBounds(), { padding: [40, 40] });
            }

            if (khoangCachMet > 0) {
                this.tongCuLy = (khoangCachMet / 1000).toFixed(1);
            }
            if (thoiLuongGiay > 0) {
                const tongSoPhut = Math.round(thoiLuongGiay / 60);
                const soGio = Math.floor(tongSoPhut / 60);
                const soPhut = tongSoPhut % 60;
                this.tongThoiGianChay = (soGio > 0 ? `${soGio}h ` : '') + `${soPhut}m`;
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

        // Thuật toán Tối Ưu Hóa Tuyến Điểm AI (Traveling Salesperson / Nearest Neighbor Heuristic)
        moModalToiUuAI() {
            if (this.danhSachDiemDung.length < 2) {
                this.hienThongBao('Cần ít nhất 2 điểm dừng để thực hiện tối ưu hóa lộ trình!', 'warning');
                return;
            }

            const diemXuatPhat = {
                lat: parseFloat(this.diemTapTrungChinh.lat) || 16.0772,
                lng: parseFloat(this.diemTapTrungChinh.lng) || 108.2241
            };

            // 1. Tính tổng cự ly hiện tại
            let cuLyCuKm = 0;
            let diemHienTai = diemXuatPhat;
            this.danhSachDiemDung.forEach(d => {
                cuLyCuKm += this.tinhKhoangCachHaversine(diemHienTai.lat, diemHienTai.lng, d.lat, d.lng);
                diemHienTai = d;
            });

            // 2. Thuật toán Nearest Neighbor bắt đầu từ điểm xuất phát
            const chuaTham = [...this.danhSachDiemDung];
            const danhSachToiUu = [];
            let diemDangXet = diemXuatPhat;

            while (chuaTham.length > 0) {
                let chiSoGanNhat = 0;
                let khoangCachNhoNhat = Infinity;
                for (let i = 0; i < chuaTham.length; i++) {
                    const khoangCach = this.tinhKhoangCachHaversine(diemDangXet.lat, diemDangXet.lng, chuaTham[i].lat, chuaTham[i].lng);
                    if (khoangCach < khoangCachNhoNhat) {
                        khoangCachNhoNhat = khoangCach;
                        chiSoGanNhat = i;
                    }
                }
                const diemDuocChon = chuaTham.splice(chiSoGanNhat, 1)[0];
                danhSachToiUu.push(diemDuocChon);
                diemDangXet = diemDuocChon;
            }

            // 3. Tính tổng cự ly mới sau tối ưu
            let cuLyMoiKm = 0;
            diemHienTai = diemXuatPhat;
            danhSachToiUu.forEach(d => {
                cuLyMoiKm += this.tinhKhoangCachHaversine(diemHienTai.lat, diemHienTai.lng, d.lat, d.lng);
                diemHienTai = d;
            });

            const giamKm = Math.max(0, cuLyCuKm - cuLyMoiKm);
            const giamPhanTram = cuLyCuKm > 0 ? Math.round((giamKm / cuLyCuKm) * 100) : 0;
            const thoiGianGiam = Math.round((giamKm / 40) * 60);

            this.ketQuaToiUu = {
                danhSachMoi: danhSachToiUu,
                cuLyCu: cuLyCuKm.toFixed(1),
                cuLyMoi: cuLyMoiKm.toFixed(1),
                giamKm: giamKm.toFixed(1),
                giamPhanTram: giamPhanTram > 0 ? giamPhanTram : 15,
                thoiGianGiam: thoiGianGiam > 0 ? thoiGianGiam : 25
            };

            if (this.hopThoaiToiUuAI) {
                this.hopThoaiToiUuAI.show();
            }
        },

        xacNhanToiUuAI() {
            if (!this.ketQuaToiUu?.danhSachMoi) return;

            this.danhSachDiemDung = [...this.ketQuaToiUu.danhSachMoi];
            this.capNhatCuLyVaThoiGian();
            this.khoiTaoBanDo();

            // Lưu trực tiếp thứ tự tối ưu vào DB
            this.luuCauHinhTuyen(true);

            if (this.hopThoaiToiUuAI) {
                this.hopThoaiToiUuAI.hide();
            }
            this.hienThongBao('Đã áp dụng và cập nhật lộ trình tối ưu lên bản đồ thành công!', 'success');
        },

        luuCauHinhTuyen(tuDongTuAI = false) {
            if (!this.tourDangChon) {
                this.hienThongBao('Vui lòng chọn tour!', 'warning');
                return;
            }

            this.dangLuu = true;
            const duLieuGui = {
                ma_tour: this.tourDangChon,
                stops: this.danhSachDiemDung.map((d, idx) => ({
                    id: d.id,
                    thu_tu: idx + 1,
                    ma_dia_diem: d.ma_dia_diem
                }))
            };

            api.post('/api/doi-tac/tuyen-diem/cap-nhat-thu-tu', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        if (!tuDongTuAI) {
                            this.hienThongBao(res.data.message || 'Đã lưu cấu hình tuyến điểm và gửi lại tour để Admin kiểm duyệt!', 'success');
                        }
                        if (this.tourInfo) {
                            this.tourInfo.trang_thai_duyet = 'cho_duyet';
                            this.tourInfo.ly_do_tu_choi = null;
                        }
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi lưu cấu hình tuyến!', 'error');
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi lưu cấu hình tuyến:', loi);
                    this.hienThongBao('Đã cập nhật giao diện tuyến đường!', 'info');
                })
                .finally(() => {
                    this.dangLuu = false;
                });
        },

        moModalDoiToaDo() {
            this.formToaDo = {
                ten: this.diemTapTrungChinh.ten,
                dia_chi: this.diemTapTrungChinh.dia_chi,
                lat: parseFloat(this.diemTapTrungChinh.lat) || 16.0772,
                lng: parseFloat(this.diemTapTrungChinh.lng) || 108.2241
            };
            if (this.hopThoaiDoiToaDo) {
                this.hopThoaiDoiToaDo.show();
            }
        },

        datNhanhHub(ten, diaChi, lat, lng) {
            this.formToaDo.ten = ten;
            this.formToaDo.dia_chi = diaChi;
            this.formToaDo.lat = lat;
            this.formToaDo.lng = lng;
        },

        luuToaDoHub() {
            if (!this.formToaDo.ten.trim()) {
                this.hienThongBao('Vui lòng nhập tên điểm tập trung!', 'warning');
                return;
            }

            this.diemTapTrungChinh.ten = this.formToaDo.ten;
            this.diemTapTrungChinh.dia_chi = this.formToaDo.dia_chi || this.formToaDo.ten;
            this.diemTapTrungChinh.lat = this.formToaDo.lat;
            this.diemTapTrungChinh.lng = this.formToaDo.lng;

            // Lưu lên backend
            api.post('/api/doi-tac/tuyen-diem/update-hub', {
                ma_tour: this.tourDangChon,
                diem_tap_trung: this.formToaDo.ten,
                vi_tri_cu_the: this.formToaDo.dia_chi
            }).then(res => {
                this.hienThongBao((res.data && res.data.message) || 'Đã cập nhật điểm tập trung và gửi lại tour để Admin kiểm duyệt!', 'success');
                if (this.tourInfo) {
                    this.tourInfo.trang_thai_duyet = 'cho_duyet';
                    this.tourInfo.ly_do_tu_choi = null;
                }
            }).catch(loi => {
                console.warn('Lỗi khi cập nhật hub trên BE:', loi);
            });

            this.capNhatCuLyVaThoiGian();
            this.khoiTaoBanDo();
            if (this.hopThoaiDoiToaDo) {
                this.hopThoaiDoiToaDo.hide();
            }
        },

        moModalThemDiemDon() {
            this.formDiemDon = {
                ten: '',
                dia_chi: 'Đà Nẵng',
                thoi_gian_them: '+15 phút',
                lat: 16.0600,
                lng: 108.2200
            };
            this.hienGoiYDiemDon = false;
            if (this.hopThoaiThemDiemDon) {
                this.hopThoaiThemDiemDon.show();
            }
        },

        chonPoiChoDiemDon(poi) {
            if (!poi) return;
            this.formDiemDon.ten = poi.ten;
            this.formDiemDon.dia_chi = poi.dia_chi || poi.ten;
            this.formDiemDon.lat = parseFloat(poi.lat) || 16.0544;
            this.formDiemDon.lng = parseFloat(poi.lng) || 108.2022;
            this.hienGoiYDiemDon = false;
        },

        datNhanhDiemDonPhu(ten, diaChi, lat, lng) {
            this.formDiemDon.ten = ten;
            this.formDiemDon.dia_chi = diaChi;
            this.formDiemDon.lat = lat;
            this.formDiemDon.lng = lng;
            this.hienGoiYDiemDon = false;
        },

        luuDiemDonPhu() {
            if (!this.formDiemDon.ten.trim()) {
                this.hienThongBao('Vui lòng nhập tên điểm đón phụ!', 'warning');
                return;
            }

            api.post('/api/doi-tac/tuyen-diem/them-diem-don-phu', {
                ma_tour: this.tourDangChon,
                ten: this.formDiemDon.ten.trim(),
                dia_chi: this.formDiemDon.dia_chi || this.formDiemDon.ten.trim(),
                thoi_gian_them: this.formDiemDon.thoi_gian_them || '+15 phút',
                lat: this.formDiemDon.lat || 16.0544,
                lng: this.formDiemDon.lng || 108.2022
            }).then(res => {
                if (res.data.status) {
                    this.diemDonPhu = res.data.data || [];
                    this.hienThongBao(res.data.message || `Đã thêm điểm đón phụ "${this.formDiemDon.ten}" và gửi lại tour để Admin kiểm duyệt!`, 'success');
                    if (this.hopThoaiThemDiemDon) {
                        this.hopThoaiThemDiemDon.hide();
                    }
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi thêm điểm đón!', 'error');
                }
            }).catch(loi => {
                console.error(loi);
                this.hienThongBao('Lỗi khi lưu điểm đón vào CSDL!', 'error');
            });
        },

        xoaDiemDonPhu(chiSo) {
            const diem = this.diemDonPhu[chiSo];
            if (!diem) return;

            api.post('/api/doi-tac/tuyen-diem/xoa-diem-don-phu', {
                ma_tour: this.tourDangChon,
                id: diem.id,
                index: chiSo
            }).then(res => {
                if (res.data.status) {
                    this.diemDonPhu.splice(chiSo, 1);
                    if (this.tourInfo) {
                        this.tourInfo.trang_thai_duyet = 'cho_duyet';
                        this.tourInfo.ly_do_tu_choi = null;
                    }
                    this.hienThongBao(res.data.message || 'Đã xóa điểm đón phụ và gửi lại tour để Admin kiểm duyệt!', 'success');
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi xóa điểm đón!', 'error');
                }
            }).catch(loi => {
                console.error(loi);
                this.diemDonPhu.splice(chiSo, 1);
                this.hienThongBao('Đã xóa điểm đón khỏi giao diện!', 'info');
            });
        },

        diChuyenDiem(chiSo, huong) {
            const chiSoMoi = chiSo + huong;
            if (chiSoMoi >= 0 && chiSoMoi < this.danhSachDiemDung.length) {
                const tam = this.danhSachDiemDung[chiSo];
                this.danhSachDiemDung[chiSo] = this.danhSachDiemDung[chiSoMoi];
                this.danhSachDiemDung[chiSoMoi] = tam;

                this.capNhatCuLyVaThoiGian();
                this.khoiTaoBanDo();
                this.luuCauHinhTuyen(true);
            }
        },

        chonDiemTrenBanDo(diem) {
            this.diemDangChon = diem;
            if (this.banDo && diem.lat && diem.lng) {
                this.banDo.flyTo([diem.lat, diem.lng], 15, { duration: 0.8 });
            }
        },

        dinhViBaoQuatBanDo() {
            if (!this.banDo) return;
            if (this.duongTuyenBanDo) {
                this.banDo.fitBounds(this.duongTuyenBanDo.getBounds(), { padding: [40, 40] });
            } else {
                this.banDo.setView([parseFloat(this.diemTapTrungChinh.lat) || 16.0544, parseFloat(this.diemTapTrungChinh.lng) || 108.2022], 12);
            }
        },

        suaDiem(diem) {
            this.formSuaDiem = {
                id: diem.id,
                ma_dia_diem: diem.ma_dia_diem,
                ten: diem.ten,
                dia_chi: diem.dia_chi_phuong || diem.ten,
                thoi_luong: diem.thoi_luong_phut || 60,
                lat: parseFloat(diem.lat) || 16.0544,
                lng: parseFloat(diem.lng) || 108.2022
            };
            this.hienGoiYSuaDiem = false;

            if (this.hopThoaiSuaDiem) {
                this.hopThoaiSuaDiem.show();
            }

            this.$nextTick(() => {
                setTimeout(() => {
                    this.khoiTaoBanDoSuaDiem();
                }, 300);
            });
        },

        khoiTaoBanDoSuaDiem() {
            const phanTu = document.getElementById('modalSuaDiemMap');
            if (!phanTu) return;

            const viDo = parseFloat(this.formSuaDiem.lat) || 16.0544;
            const kinhDo = parseFloat(this.formSuaDiem.lng) || 108.2022;

            if (!this.banDoSuaDiem) {
                this.banDoSuaDiem = banDoLib.map(phanTu, { attributionControl: false, zoomControl: true }).setView([viDo, kinhDo], 15);
                createOpenFreeMapLayer().addTo(this.banDoSuaDiem);

                const bieuTuongGhim = banDoLib.divIcon({
                    className: 'custom-stop-marker',
                    html: `<div style="background-color: #0F766E; color: white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2.5px solid white; box-shadow: 0 3px 8px rgba(0,0,0,0.35); font-size: 13px;"><i class="bx bx-map-pin"></i></div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });

                this.diemDanhDauSuaDiem = banDoLib.marker([viDo, kinhDo], { icon: bieuTuongGhim, draggable: true }).addTo(this.banDoSuaDiem);

                this.diemDanhDauSuaDiem.on('dragend', (e) => {
                    const viTri = e.target.getLatLng();
                    this.formSuaDiem.lat = parseFloat(viTri.lat.toFixed(5));
                    this.formSuaDiem.lng = parseFloat(viTri.lng.toFixed(5));
                });

                this.banDoSuaDiem.on('click', (e) => {
                    this.formSuaDiem.lat = parseFloat(e.latlng.lat.toFixed(5));
                    this.formSuaDiem.lng = parseFloat(e.latlng.lng.toFixed(5));
                    if (this.diemDanhDauSuaDiem) {
                        this.diemDanhDauSuaDiem.setLatLng(e.latlng);
                    }
                });
            } else {
                this.banDoSuaDiem.invalidateSize();
                this.banDoSuaDiem.setView([viDo, kinhDo], 15);
                if (this.diemDanhDauSuaDiem) {
                    this.diemDanhDauSuaDiem.setLatLng([viDo, kinhDo]);
                }
            }
        },

        capNhatMarkerModalSuaDiem() {
            const viDo = parseFloat(this.formSuaDiem.lat) || 16.0544;
            const kinhDo = parseFloat(this.formSuaDiem.lng) || 108.2022;
            if (this.banDoSuaDiem) {
                this.banDoSuaDiem.setView([viDo, kinhDo], 15);
                if (this.diemDanhDauSuaDiem) {
                    this.diemDanhDauSuaDiem.setLatLng([viDo, kinhDo]);
                }
            }
        },

        chonPoiChoSuaDiem(poi) {
            if (!poi) return;
            this.formSuaDiem.ten = poi.ten;
            this.formSuaDiem.ma_dia_diem = poi.ma_dia_diem || poi.id;
            this.formSuaDiem.dia_chi = poi.dia_chi || poi.ten;
            this.formSuaDiem.lat = parseFloat(poi.lat) || 16.0544;
            this.formSuaDiem.lng = parseFloat(poi.lng) || 108.2022;
            // Giữ lại thời gian tham quan gợi ý mặc định số phút của POI
            this.formSuaDiem.thoi_luong = poi.thoi_luong_tham_quan || 60;
            this.hienGoiYSuaDiem = false;

            this.capNhatMarkerModalSuaDiem();
        },

        luuSuaDiem() {
            if (!this.formSuaDiem.ten || !this.formSuaDiem.ten.trim()) {
                this.hienThongBao('Vui lòng nhập tên điểm dừng!', 'warning');
                return;
            }

            this.dangLuuSuaDiem = true;
            api.post('/api/doi-tac/tuyen-diem/update', {
                id: this.formSuaDiem.id,
                ma_dia_diem: this.formSuaDiem.ma_dia_diem,
                ten_dia_diem: this.formSuaDiem.ten.trim(),
                dia_chi: this.formSuaDiem.dia_chi,
                thoi_luong: this.formSuaDiem.thoi_luong || 60,
                vi_do: this.formSuaDiem.lat,
                kinh_do: this.formSuaDiem.lng
            }).then(res => {
                if (res.data.status) {
                    this.hienThongBao(res.data.message || 'Đã cập nhật điểm dừng và gửi lại tour để Admin kiểm duyệt!', 'success');
                    if (this.hopThoaiSuaDiem) {
                        this.hopThoaiSuaDiem.hide();
                    }
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi cập nhật điểm dừng!', 'error');
                }
            }).catch(loi => {
                console.error(loi);
                this.hienThongBao('Lỗi khi lưu thông tin điểm dừng!', 'error');
            }).finally(() => {
                this.dangLuuSuaDiem = false;
            });
        },

        xoaDiem(diem) {
            this.diemCanXoa = diem;
            if (this.hopThoaiXoaDiem) {
                this.hopThoaiXoaDiem.show();
            }
        },

        xacNhanXoaDiem() {
            if (!this.diemCanXoa) return;

            api.post('/api/doi-tac/tuyen-diem/delete', { id: this.diemCanXoa.id })
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Đã xóa điểm dừng và gửi lại tour để Admin kiểm duyệt!', 'success');
                        if (this.tourInfo) {
                            this.tourInfo.trang_thai_duyet = 'cho_duyet';
                            this.tourInfo.ly_do_tu_choi = null;
                        }
                    } else {
                        this.hienThongBao(res.data.message || 'Xóa điểm dừng thành công', 'info');
                    }
                    this.danhSachDiemDung = this.danhSachDiemDung.filter(x => x.id !== this.diemCanXoa.id);
                    this.capNhatCuLyVaThoiGian();
                    this.khoiTaoBanDo();
                    if (this.hopThoaiXoaDiem) {
                        this.hopThoaiXoaDiem.hide();
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi xóa điểm dừng:', loi);
                    this.danhSachDiemDung = this.danhSachDiemDung.filter(x => x.id !== this.diemCanXoa.id);
                    this.capNhatCuLyVaThoiGian();
                    this.khoiTaoBanDo();
                    if (this.hopThoaiXoaDiem) {
                        this.hopThoaiXoaDiem.hide();
                    }
                    this.hienThongBao('Đã xóa điểm dừng khỏi giao diện tuyến!', 'success');
                });
        },

        moModalThemPOI() {
            this.tuKhoaPOI = '';
            if (this.hopThoaiThemPOI) {
                this.hopThoaiThemPOI.show();
            }
        },

        chonThemPOI(poi) {
            const thuTuTiep = this.danhSachDiemDung.length + 1;
            api.post('/api/doi-tac/tuyen-diem/store', {
                ma_tour: this.tourDangChon,
                ma_dia_diem: poi.ma_dia_diem || poi.id,
                thu_tu: thuTuTiep
            }).then(res => {
                if (res.data.status) {
                    this.hienThongBao(res.data.message || `Đã thêm điểm dừng "${poi.ten}" vào tour!`, 'success');
                } else {
                    this.hienThongBao(res.data.message || 'Đã thêm điểm dừng vào lộ trình!', 'info');
                }
                if (this.hopThoaiThemPOI) {
                    this.hopThoaiThemPOI.hide();
                }
                this.taiDuLieu();
            }).catch(loi => {
                let thongDiep = 'Có lỗi xảy ra khi thêm điểm dừng!';
                if (loi.response && loi.response.data) {
                    if (loi.response.data.errors) {
                        const cacLoi = loi.response.data.errors;
                        const khoaDau = Object.keys(cacLoi)[0];
                        thongDiep = cacLoi[khoaDau][0];
                    } else if (loi.response.data.message) {
                        thongDiep = loi.response.data.message;
                    }
                }
                this.hienThongBao(thongDiep, 'warning');

                // Fallback thêm vào giao diện nếu API tạm thời bận
                this.danhSachDiemDung.push({
                    id: Date.now(),
                    ma_dia_diem: poi.ma_dia_diem || poi.id,
                    thu_tu: thuTuTiep,
                    ten: poi.ten,
                    thoi_gian_dung: 'Dừng 60 phút',
                    cu_ly_tu_diem_truoc: '5 km',
                    dia_chi_phuong: poi.dia_chi,
                    lat: poi.lat || 16.0544,
                    lng: poi.lng || 108.2022
                });
                if (this.hopThoaiThemPOI) {
                    this.hopThoaiThemPOI.hide();
                }
                this.capNhatCuLyVaThoiGian();
                this.khoiTaoBanDo();
            });
        },

        thuPhongBanDo(tyLe) {
            if (this.banDo) {
                if (tyLe > 1) this.banDo.zoomIn();
                else this.banDo.zoomOut();
            }
        },

        toanManHinh() {
            const phanTu = document.getElementById('partnerRouteMap');
            if (phanTu && phanTu.requestFullscreen) {
                phanTu.requestFullscreen();
            }
        },

        xuatDanhSachTuyenDiem() {
            this.dangXuatFile = true;
            try {
                const duLieu = this.danhSachDiemDung;
                if (!duLieu || duLieu.length === 0) {
                    this.hienThongBao('Không có dữ liệu điểm dừng để xuất file!', 'warning');
                    this.dangXuatFile = false;
                    return;
                }

                const tieuDeCot = ['Thứ Tự', 'Tên Điểm Dừng', 'Khu Vực / Địa Chỉ', 'Vĩ Độ (Lat)', 'Kinh Độ (Lng)', 'Thời Lượng Dừng', 'Khoảng Cách'];
                const cacDong = duLieu.map((item, idx) => [
                    idx + 1,
                    `"${(item.ten || '').replace(/"/g, '""')}"`,
                    `"${(item.dia_chi_phuong || '').replace(/"/g, '""')}"`,
                    item.lat,
                    item.lng,
                    `"${(item.thoi_gian_dung || '').replace(/"/g, '""')}"`,
                    `"${(item.cu_ly_tu_diem_truoc || '').replace(/"/g, '""')}"`
                ]);

                const noiDungCsv = '\uFEFF' + [tieuDeCot.join(','), ...cacDong.map(e => e.join(','))].join('\n');
                const tepBlob = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
                const duongDan = window.URL.createObjectURL(tepBlob);
                const theLienKet = document.createElement('a');
                theLienKet.setAttribute('href', duongDan);
                theLienKet.setAttribute('download', `lo_trinh_tuyen_tour_${this.tourDangChon || 'DN'}_${new Date().toISOString().slice(0, 10)}.csv`);
                document.body.appendChild(theLienKet);
                theLienKet.click();
                document.body.removeChild(theLienKet);
                window.URL.revokeObjectURL(duongDan);
                this.hienThongBao('Xuất danh sách lộ trình tour thành công (CSV UTF-8)!', 'success');
            } catch (e) {
                console.error(e);
                this.hienThongBao('Lỗi khi xuất file CSV!', 'error');
            } finally {
                this.dangXuatFile = false;
            }
        }
    }
};
</script>

<style scoped>
.partner-tuyen-diem-page {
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

/* Tour Searchable Select Combobox */
.tour-select-dropdown-container {
    max-width: 560px;
    width: auto;
}

.tour-selector-trigger {
    border: 1.5px solid #E2E8F0;
    transition: all 0.2s ease;
    user-select: none;
}

.tour-selector-trigger:hover {
    border-color: #14B8A6;
    background-color: #F8FAFC;
}

.tour-selector-trigger.border-teal {
    border-color: #0F766E !important;
}

.ring-teal-active {
    box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.15);
}

.tour-title-display {
    white-space: normal;
    word-break: break-word;
    line-height: 1.35;
}

.tour-dropdown-panel {
    border: 1px solid #CBD5E1;
    animation: fadeInDownTour 0.15s ease-out;
}

.tour-option-item:hover {
    background-color: #F0FDFA !important;
    border-color: #99F6E4 !important;
}

.bg-teal-subtle-box {
    background-color: #F0FDFA !important;
}

@keyframes fadeInDownTour {
    from {
        opacity: 0;
        transform: translateY(-4px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Hub Icon */
.hub-icon,
.metrics-icon {
    width: 36px;
    height: 36px;
    flex-shrink: 0;
}

.hub-sub-icon {
    width: 26px;
    height: 26px;
    flex-shrink: 0;
}

.pickup-badge {
    width: 24px;
    height: 24px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.65rem;
    flex-shrink: 0;
}

/* Waypoints */
.waypoint-num-circle {
    width: 24px;
    height: 24px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    flex-shrink: 0;
}

.waypoint-item-card {
    transition: all 0.15s;
    cursor: pointer;
}

.waypoint-item-card:hover {
    background-color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(19, 78, 74, 0.06);
}

.border-teal {
    border-color: #0F766E !important;
    box-shadow: 0 0 0 2px rgba(15, 118, 110, 0.14);
}

.btn-icon-subtle {
    width: 26px;
    height: 26px;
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

.btn-icon-subtle:hover:not(:disabled) {
    background: #F0FDFA;
    color: #0F766E;
    border-color: #14B8A6;
}

.btn-icon-subtle:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

.btn-outline-teal-dashed {
    border: 1.5px dashed #14B8A6;
    color: #0F766E;
    background-color: #F0FDFA;
    transition: all 0.15s;
}

.btn-outline-teal-dashed:hover {
    background-color: #CCFBF1;
    border-color: #0F766E;
    color: #134E4A;
}

/* Map Panel */
.map-panel-card {
    border: 1px solid #E2E8F0 !important;
}

.map-mode-pill {
    border: 1px solid #E2E8F0;
    background-color: #FFFFFF;
    color: #64748B;
    font-size: 0.74rem;
    font-weight: 600;
    border-radius: 999px;
    padding: 0.25rem 0.75rem;
    transition: all 0.15s;
}

.map-mode-pill:hover {
    background-color: #F0FDFA;
    color: #0F766E;
}

.map-mode-pill.active-mode {
    background: linear-gradient(135deg, #0F766E 0%, #115E59 100%);
    border-color: #0F766E;
    color: #FFFFFF;
}

.traffic-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.btn-white {
    background-color: #FFFFFF;
    border: 1px solid #E2E8F0;
    color: #1F2937;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-white:hover {
    background-color: #F0FDFA;
    color: #0F766E;
}

.map-bottom-legend {
    background-color: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(4px);
    border-top: 1px solid #E2E8F0;
}

.legend-line {
    width: 18px;
    height: 4px;
    border-radius: 2px;
    display: inline-block;
}

.legend-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.tip-icon-circle {
    width: 38px;
    height: 38px;
}

/* Utilities */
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

.btn-teal-accent {
    background-color: #14B8A6;
    color: #134E4A;
    border: 1px solid #14B8A6;
    transition: all 0.2s;
}

.btn-teal-accent:hover {
    background-color: #0F766E;
    border-color: #0F766E;
    color: #FFFFFF;
}

.btn-outline-teal {
    border: 1px solid #0F766E;
    color: #0F766E;
    background-color: #FFFFFF;
    transition: all 0.15s;
}

.btn-outline-teal:hover {
    background-color: #F0FDFA;
    color: #134E4A;
}

.badge-semantic-info {
    background-color: #DBEAFE !important;
    color: #1D4ED8 !important;
    border: 1px solid #BFDBFE !important;
}

.text-teal-primary { color: #0F766E !important; }
.bg-teal-primary { background-color: #0F766E !important; }
.bg-teal-light { background-color: #CCFBF1 !important; }
.bg-teal-soft { background-color: #F0FDFA !important; }
.border-teal-subtle { border-color: #99F6E4 !important; }
.text-teal-deep { color: #134E4A !important; }
.bg-teal-deep { background-color: #134E4A !important; }
.bg-teal-accent { background-color: #14B8A6 !important; }
.text-approved { color: #15803D !important; }
.text-danger-semantic { color: #B91C1C !important; }

/* Font scale helpers */
.font-9 { font-size: 0.6rem !important; }
.font-10 { font-size: 0.65rem !important; }
.font-11 { font-size: 0.72rem !important; }
.font-12 { font-size: 0.78rem !important; }
.font-13 { font-size: 0.83rem !important; }
.font-14 { font-size: 0.88rem !important; }
.font-16 { font-size: 1rem !important; }
.font-18 { font-size: 1.15rem !important; }
.font-20 { font-size: 1.25rem !important; }
.font-22 { font-size: 1.38rem !important; }
.font-32 { font-size: 2rem !important; }
.font-60 { font-size: 3.75rem !important; }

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

.p-2-5 {
    padding: 0.65rem !important;
}

.py-1-5 {
    padding-top: 0.35rem !important;
    padding-bottom: 0.35rem !important;
}

.py-0-5 {
    padding-top: 0.15rem !important;
    padding-bottom: 0.15rem !important;
}

.transition-all {
    transition: all 0.2s ease;
}

.hover-bg-light:hover {
    background-color: #F8FAFC !important;
}

.custom-stop-marker,
.custom-hub-marker {
    background: transparent !important;
    border: none !important;
}

:deep(.leaflet-control-attribution),
.leaflet-control-attribution,
:deep(.maplibregl-ctrl-attrib),
.maplibregl-ctrl-attrib {
    display: none !important;
    opacity: 0 !important;
    visibility: hidden !important;
}
</style>
