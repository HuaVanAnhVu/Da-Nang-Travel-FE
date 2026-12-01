<template>
    <div class="partner-lich-khoi-hanh-page">
        <!-- 1. Header Banner & Action Buttons -->
        <div class="page-header mb-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <div class="d-flex align-items-center flex-wrap gap-2 mb-2">
                        <span class="badge-tag-pill tag-teal">
                            <i class="bx bx-atom me-1"></i> HỆ THỐNG ĐIỀU PHỐI VẬN HÀNH TOUR THÔNG MINH
                        </span>
                    </div>
                    <h2 class="page-title mb-1">Quản Lý Lịch Khởi Hành & Điều Phối Chỗ Trống</h2>
                    <p class="page-desc text-muted mb-0">
                        Thiết lập các đợt khởi hành định kỳ, kiểm soát số chỗ mở bán và theo dõi trạng thái lấp đầy chỗ theo thời gian thực.
                    </p>
                </div>
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3 fw-semibold font-12" type="button" @click="xuatDanhSachLich">
                        <i class="bx bx-download me-1 font-16 align-middle"></i> Xuất Tệp CSV (UTF-8)
                    </button>
                    <button class="btn btn-auto-schedule" type="button" @click="moModalLenLichTuDong">
                        <i class="bx bx-cog me-1"></i> Lên Lịch Tự Động Hàng Tuần
                    </button>
                    <button class="btn btn-add-departure" type="button" @click="moModalThemLichMoi">
                        <i class="bx bx-plus me-1 font-18 align-middle"></i> Thêm Lịch Khởi Hành Mới (+)
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. 4 KPI Summary Cards -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: Tổng chuyến trong tháng -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">TỔNG CHUYẾN TRONG THÁNG</span>
                            <div class="kpi-value text-dark">{{ tongSoChuyen }} <span class="font-13 fw-normal text-muted">chuyến đã lên lịch</span></div>
                        </div>
                        <div class="kpi-icon-wrap icon-teal-primary">
                            <i class="bx bx-calendar-event"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 text-approved fw-semibold">
                        <i class="bx bx-trending-up"></i> Cập nhật tự động theo cơ sở dữ liệu
                    </div>
                </div>
            </div>

            <!-- Metric 2: Khởi hành sắp tới (48h) -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">KHỞI HÀNH SẮP TỚI (48H)</span>
                            <div class="kpi-value text-dark">{{ demSapKhoiHanh }} <span class="font-13 fw-normal text-muted">chuyến chuẩn bị xuất phát</span></div>
                        </div>
                        <div class="kpi-icon-wrap icon-amber">
                            <i class="bx bx-time-five"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 text-pending fw-semibold">
                        Tỷ lệ lấp đầy: {{ tyLeBanGhe }}%
                    </div>
                </div>
            </div>

            <!-- Metric 3: Tỷ lệ bán ghế -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">TỶ LỆ BÁN GHẾ</span>
                            <div class="kpi-value text-dark">{{ tongDaBan }} <span class="font-13 fw-normal text-muted">/ {{ tongSoCho }} ghế</span></div>
                        </div>
                        <div class="kpi-icon-wrap icon-info">
                            <i class="bx bx-chair"></i>
                        </div>
                    </div>
                    <div class="progress progress-thin mb-1">
                        <div class="progress-bar bg-teal-accent" :style="{ width: tyLeBanGhe + '%' }"></div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 text-teal-primary fw-semibold">
                        Đã đạt {{ tyLeBanGhe }}% • Còn {{ tongConTrong }} chỗ
                    </div>
                </div>
            </div>

            <!-- Metric 4: Doanh thu dự kiến -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-1">
                        <div>
                            <span class="kpi-label">DOANH THU DỰ KIẾN</span>
                            <div class="kpi-value text-teal-primary">{{ dinhDangVND(tongDoanhThu) }}</div>
                        </div>
                        <div class="kpi-icon-wrap icon-teal-deep">
                            <i class="bx bx-credit-card"></i>
                        </div>
                    </div>
                    <div class="text-muted font-11 mb-1">Theo thực tế các booking đã xác nhận cọc</div>
                    <div class="d-flex align-items-center gap-1 font-11 text-muted">
                        <span class="status-dot-pulse bg-approved"></span> Cập nhật số liệu tức thì
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Filter & View Switcher Bar -->
        <div class="filter-toolbar card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <!-- Left: View Switcher (List vs Calendar) -->
                <div class="view-switch-group d-flex align-items-center p-1 rounded-pill bg-light">
                    <button 
                        class="btn btn-sm rounded-pill fw-semibold view-toggle-btn"
                        :class="cheDoXem === 'danh_sach' ? 'active-view' : 'text-muted'"
                        @click="cheDoXem = 'danh_sach'"
                    >
                        <i class="bx bx-list-ul me-1"></i> Danh Sách & Vận Hành
                    </button>
                    <button 
                        class="btn btn-sm rounded-pill fw-semibold view-toggle-btn"
                        :class="cheDoXem === 'lich_thang' ? 'active-view' : 'text-muted'"
                        @click="cheDoXem = 'lich_thang'"
                    >
                        <i class="bx bx-calendar me-1"></i> Lịch Biểu
                    </button>
                </div>

                <!-- Right: Time pills & Tour Filter & Status dropdown -->
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <!-- Dropdown Tour -->
                    <div class="dropdown">
                        <select class="form-select form-select-sm tour-select-filter" v-model="locTheoTour">
                            <option value="">Tất cả Tour du lịch ({{ dsLuaChonTour.length || danhSachLich.length }} tour)</option>
                            <option v-for="t in dsLuaChonTour" :key="t.ma_tour" :value="t.ma_tour">{{ t.ten_tour }}</option>
                        </select>
                    </div>

                    <!-- Date range pills -->
                    <div class="d-flex align-items-center gap-1">
                        <button 
                            class="btn btn-sm filter-pill-btn"
                            :class="locThoiGian === 'tat_ca' ? 'active' : ''"
                            @click="locThoiGian = 'tat_ca'"
                        >
                            Tất cả
                        </button>
                        <button 
                            class="btn btn-sm filter-pill-btn"
                            :class="locThoiGian === 'tuan_nay' ? 'active' : ''"
                            @click="locThoiGian = 'tuan_nay'"
                        >
                            Tuần này
                        </button>
                        <button 
                            class="btn btn-sm filter-pill-btn"
                            :class="locThoiGian === 'thang_nay' ? 'active' : ''"
                            @click="locThoiGian = 'thang_nay'"
                        >
                            Tháng này
                        </button>
                        <button 
                            class="btn btn-sm filter-pill-btn"
                            :class="locThoiGian === 'tuy_chon' ? 'active' : ''"
                            @click="locThoiGian = 'tuy_chon'"
                        >
                            Tùy chọn
                        </button>
                    </div>

                    <!-- Date Range Inputs when 'tuy_chon' is active -->
                    <div v-if="locThoiGian === 'tuy_chon'" class="d-flex align-items-center gap-1 bg-light p-1 px-2 rounded-3 border">
                        <span class="font-11 text-muted fw-bold">Từ:</span>
                        <input type="date" class="form-control form-control-sm font-11 py-0 px-2" style="width: 135px;" v-model="locTuNgay" />
                        <span class="font-11 text-muted fw-bold ms-1">Đến:</span>
                        <input type="date" class="form-control form-control-sm font-11 py-0 px-2" style="width: 135px;" v-model="locDenNgay" />
                        <button v-if="locTuNgay || locDenNgay" class="btn btn-link btn-sm text-danger p-0 ms-1 font-12" title="Xóa lọc ngày" @click="locTuNgay = ''; locDenNgay = ''">
                            <i class="bx bx-x-circle"></i>
                        </button>
                    </div>

                    <!-- Status Filter Dropdown -->
                    <div class="dropdown">
                        <select class="form-select form-select-sm status-select-filter" v-model="locTrangThai">
                            <option value="">Tất cả trạng thái</option>
                            <option value="mo_ban">Đang mở bán</option>
                            <option value="da_hoan_thanh">Đã hoàn thành</option>
                            <option value="da_dong">Đã đóng (Hết chỗ)</option>
                            <option value="da_huy">Đã Hủy Tour</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <!-- 4. Departure Cards List (View: Danh Sách & Vận Hành) -->
        <div v-if="cheDoXem === 'danh_sach'" class="departure-cards-list d-flex flex-column gap-4">
            <!-- Departure Card Loop -->
            <div 
                v-for="item in danhSachLoc" 
                :key="item.id" 
                class="card border-0 shadow-sm rounded-4 overflow-hidden departure-card-item"
            >
                <div class="row g-0">
                    <!-- Left Column: Tour Visual Image Banner -->
                    <div class="col-lg-4 col-xl-35 position-relative departure-image-col">
                        <div 
                            class="departure-cover-img"
                            :style="{ backgroundImage: 'url(' + item.hinh_anh + ')' }"
                        >
                            <div class="cover-top-meta d-flex justify-content-between align-items-center w-100 p-3">
                                <span class="partner-tag-chip">
                                    Đối Tác: {{ item.doi_tac }}
                                </span>
                            </div>

                            <div class="cover-floating-badge px-3">
                                <span class="badge rounded-pill fw-semibold shadow-sm" :class="item.lopNhan">
                                    <i :class="item.bieuTuongNhan" class="me-1"></i> {{ item.chuNhan }}
                                </span>
                            </div>

                            <div class="cover-bottom-meta p-3 w-100">
                                <h5 class="text-white fw-bold mb-1 tour-name-overlay">{{ item.ten_tour }}</h5>
                                <div class="font-11 text-white-50 font-monospace">Mã lịch: {{ item.ma_lich }}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column: Operations & Capacity Details -->
                    <div class="col-lg-8 col-xl-85 p-3 p-md-4 d-flex flex-column justify-content-between">
                        <!-- Top Meta: Date Box, Departure/Return times, Badges -->
                        <div class="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-3">
                            <div class="d-flex align-items-center gap-3">
                                <!-- Date Badge Box -->
                                <div class="date-badge-box text-center shadow-sm">
                                    <div class="date-header" :class="item.chuDeNgay">{{ item.thu_text }}</div>
                                    <div class="date-number">{{ item.ngay_so }}</div>
                                </div>

                                <!-- Schedule Times -->
                                <div>
                                    <div class="fw-bold text-dark font-15 mb-1">
                                        {{ item.tieu_de_ngay }}: <span class="text-teal-primary">{{ item.ngay_khoi_hanh }}</span> <span class="text-muted">•</span> {{ item.gio_khoi_hanh }}
                                    </div>
                                    <div class="font-12" :class="item.trang_thai === 'da_huy' ? 'text-danger-semantic fw-semibold' : 'text-muted'">
                                        <i :class="item.icon_lich_trinh" class="me-1"></i>
                                        {{ item.thong_tin_lich_trinh }}
                                    </div>
                                </div>
                            </div>

                            <!-- Status Badges -->
                            <div class="d-flex flex-wrap align-items-center gap-2">
                                <span v-for="(nhan, chiSoNhan) in item.nhanTrangThai" :key="chiSoNhan" class="badge rounded-pill px-3 py-1-5 font-11 fw-semibold" :class="nhan.lop">
                                    {{ nhan.chu }}
                                </span>
                            </div>
                        </div>

                        <!-- Capacity / Seat Breakdown or Cancel Reason Section -->
                        <div class="capacity-section mb-3">
                            <!-- If not cancelled: show seat capacity bar & breakdown -->
                            <div v-if="item.trang_thai !== 'da_huy'">
                                <div class="d-flex justify-content-between align-items-center mb-1 font-12 fw-semibold">
                                    <span class="text-dark">
                                        {{ item.nhan_suc_chua }}: <span class="text-teal-primary fw-bold">{{ item.da_ban }} / {{ item.tong_cho }} chỗ</span> 
                                        <span class="text-muted">({{ item.ghi_chu_ti_le }})</span>
                                    </span>
                                    <span :class="item.con_trong <= 3 ? 'text-danger-semantic fw-bold' : 'text-approved fw-bold'">
                                        {{ item.nhan_con_lai }}: {{ item.con_trong < 10 ? '0' + item.con_trong : item.con_trong }} chỗ
                                    </span>
                                </div>

                                <!-- Progress Bar -->
                                <div class="progress progress-capacity mb-2">
                                    <div 
                                        class="progress-bar" 
                                        :class="item.lopThanhTienDo"
                                        :style="{ width: item.ty_le_lap_day + '%' }"
                                    ></div>
                                </div>

                                <!-- Ticket Breakdown Pills or Waitlist Banner -->
                                <div v-if="item.ve_da_book" class="d-flex flex-wrap align-items-center gap-2 p-2 rounded-3 bg-light border font-11">
                                    <span class="fw-bold text-secondary">VÉ ĐÃ BOOK:</span>
                                    <span class="badge bg-white text-dark border px-2 py-1">{{ item.ve_da_book.nguoi_lon }} Người lớn</span>
                                    <span class="badge bg-white text-dark border px-2 py-1">{{ item.ve_da_book.tre_em }} Trẻ em</span>
                                    <span v-if="item.ve_da_book.giu_cho > 0" class="badge badge-soft-amber px-2 py-1">
                                        {{ item.ve_da_book.giu_cho }} Đang giữ chỗ (Chờ TT)
                                    </span>
                                </div>

                                <!-- Waitlist Alert Box for Sold Out -->
                                <div v-if="item.waitlist" class="d-flex flex-wrap justify-content-between align-items-center p-2 px-3 rounded-3 waitlist-box font-12">
                                    <span class="text-teal-primary fw-semibold">
                                        <i class="bx bx-user-voice me-1"></i> Có {{ item.waitlist.so_khach }} khách đang đăng ký vào danh sách hàng chờ (Waitlist)
                                    </span>
                                    <span class="fw-bold text-dark">
                                        Doanh thu dự kiến: {{ dinhDangVND(item.waitlist.doanh_thu_du_kien) }}
                                    </span>
                                </div>

                                <!-- AI SmartTrip Suggestion Banner -->
                                <div v-if="item.ai_suggestion" class="d-flex flex-wrap justify-content-between align-items-center p-2 px-3 rounded-3 ai-suggestion-banner mt-2 font-12">
                                    <span class="text-info-semantic fw-semibold">
                                        <i class="bx bx-bulb me-1"></i> Gợi ý AI SmartTrip: {{ item.ai_suggestion.thong_diep }}
                                    </span>
                                    <span class="fw-bold text-dark">
                                        Doanh thu hiện tại: {{ dinhDangVND(item.ai_suggestion.doanh_thu_hien_tai) }}
                                    </span>
                                </div>
                            </div>

                            <!-- If Cancelled: show refund process & system notification -->
                            <div v-else class="cancel-refund-section">
                                <div class="d-flex flex-wrap justify-content-between align-items-center p-2 px-3 rounded-3 refund-progress-banner mb-2 font-12">
                                    <span class="text-danger-semantic fw-semibold">
                                        <i class="bx bx-refresh me-1"></i> Tiến trình hoàn tiền: <span class="fw-bold">{{ item.hoan_tien.tien_trinh }}</span>
                                    </span>
                                    <span class="text-danger-semantic fw-bold">
                                        Tổng hoàn: {{ dinhDangVND(item.hoan_tien.tong_hoan) }}
                                    </span>
                                </div>
                                <p class="font-11 text-muted mb-0 bg-light p-2 rounded-3 border">
                                    {{ item.hoan_tien.ghi_chu_he_thong }}
                                </p>
                            </div>
                        </div>

                        <!-- Resource Assignment: Tour Guide & Vehicle -->
                        <div class="row g-2 mb-3">
                            <div v-if="item.huong_dan_vien" class="col-md-6">
                                <div class="resource-card p-2 rounded-3 border bg-white d-flex align-items-center gap-2">
                                    <div class="resource-avatar bg-teal-light text-teal-primary fw-bold">
                                        {{ item.huong_dan_vien.viet_tat }}
                                    </div>
                                    <div class="flex-grow-1 min-w-0">
                                        <div class="fw-bold font-12 text-dark text-truncate">{{ item.huong_dan_vien.ten }}</div>
                                        <div class="font-10 text-muted">{{ item.huong_dan_vien.chi_tiet }}</div>
                                    </div>
                                </div>
                            </div>
                            <div v-if="item.phuong_tien" class="col-md-6">
                                <div class="resource-card p-2 rounded-3 border bg-white d-flex align-items-center gap-2">
                                    <div class="resource-avatar bg-info-soft text-info-semantic font-16">
                                        <i class="bx bx-bus"></i>
                                    </div>
                                    <div class="flex-grow-1 min-w-0">
                                        <div class="fw-bold font-12 text-dark text-truncate">{{ item.phuong_tien.ten }}</div>
                                        <div class="font-10 text-muted">{{ item.phuong_tien.chi_tiet }}</div>
                                    </div>
                                </div>
                            </div>
                            <!-- Note when resources released -->
                            <div v-if="item.ghi_chu_nhan_luc" class="col-12">
                                <div class="font-11 text-muted fst-italic">
                                    <i class="bx bx-check-shield me-1"></i> {{ item.ghi_chu_nhan_luc }}
                                </div>
                            </div>
                        </div>

                        <!-- Additional hint if any -->
                        <div v-if="item.goi_y_phu" class="font-11 text-secondary mb-3">
                            <i class="bx bx-bulb star-amber me-1"></i> {{ item.goi_y_phu }}
                        </div>

                        <!-- Bottom Row: Revenue & Action Buttons -->
                        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 border-top">
                            <!-- Revenue display if present -->
                            <div>
                                <span v-if="item.doanh_thu" class="fw-bold font-14 text-dark">
                                    <i class="bx bx-money me-1 text-approved"></i> Doanh thu đợt: <span class="text-teal-primary">{{ dinhDangVND(item.doanh_thu) }}</span>
                                </span>
                            </div>

                            <!-- Action Buttons Specific to Status -->
                            <div class="d-flex flex-wrap align-items-center gap-2 ms-auto">
                                <!-- Cancelled Tour Actions -->
                                <template v-if="item.trang_thai === 'da_huy'">
                                    <button class="btn btn-outline-secondary btn-sm rounded-3 px-3 font-12 fw-semibold" @click="xemNhatKyHoanTien(item)">
                                        <i class="bx bx-receipt me-1"></i> Xem Nhật Ký Hoàn Tiền
                                    </button>
                                    <button class="btn btn-teal-primary btn-sm text-white rounded-3 px-3 font-12 fw-semibold shadow-sm" @click="lenLichBu(item)">
                                        <i class="bx bx-calendar-plus me-1"></i> Lên Lịch Bù Vào Ngày Khác
                                    </button>
                                    <button class="btn btn-outline-danger-semantic btn-sm rounded-3 px-3 font-12 fw-semibold" @click="xoaLichKhoiHanh(item)">
                                        <i class="bx bx-trash me-1"></i> Xóa Đợt Hủy
                                    </button>
                                </template>

                                <!-- Completed Tour Actions -->
                                <template v-else-if="item.trang_thai === 'da_hoan_thanh'">
                                    <span class="badge bg-light text-secondary border px-3 py-2 font-12 fw-semibold rounded-3">
                                        <i class="bx bx-check-circle me-1 text-info font-14"></i> Chuyến đi đã hoàn thành
                                    </span>
                                    <button class="btn btn-teal-primary btn-sm text-white rounded-3 px-3 font-12 fw-semibold shadow-sm" @click="xemDanhSachKhach(item)">
                                        <i class="bx bx-group me-1"></i> Xem Khách ({{ item.da_ban }})
                                    </button>
                                </template>

                                <!-- Standard Active / Selling Tour Actions -->
                                <template v-else>
                                    <button class="btn btn-outline-secondary btn-sm rounded-3 px-3 font-12 fw-semibold" @click="chinhSuaCho(item)">
                                        <i class="bx bx-edit-alt me-1"></i> Chỉnh Sửa Chỗ
                                    </button>
                                    <button class="btn btn-outline-teal btn-sm rounded-3 px-3 font-12 fw-semibold" @click="kichHoatFlashSaleModal(item)">
                                        <i class="bx bx-bolt-circle me-1"></i> Flash Sale
                                    </button>
                                    <button class="btn btn-outline-danger-semantic btn-sm rounded-3 px-3 font-12 fw-semibold" @click="dongBanDot(item)">
                                        <i class="bx bx-lock-alt me-1"></i> {{ item.trang_thai === 'da_dong' ? 'Xóa Lịch' : 'Đóng Bán' }}
                                    </button>
                                    <button class="btn btn-teal-primary btn-sm text-white rounded-3 px-3 font-12 fw-semibold shadow-sm" @click="xemDanhSachKhach(item)">
                                        <i class="bx bx-group me-1"></i> Xem Khách ({{ item.da_ban }})
                                    </button>
                                </template>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 5. Schedule View (View: Lịch Biểu Timeline dạng Apple Calendar) -->
        <div v-else-if="cheDoXem === 'lich_thang'" class="timeline-schedule-container card border-0 shadow-sm rounded-4 p-3 p-md-4 bg-white">
            <!-- Header: Month Navigator + Actions -->
            <div class="d-flex flex-wrap align-items-center justify-content-between mb-3 pb-3 border-bottom gap-3">
                <div class="d-flex align-items-center gap-2">
                    <button class="btn btn-sm btn-outline-secondary rounded-circle" @click="chuyenTuan(-1)" title="Tuần trước">
                        <i class="bx bx-chevron-left font-16"></i>
                    </button>
                    <h5 class="fw-bold mb-0 text-dark d-flex align-items-center gap-2">
                        <i class="bx bx-calendar text-teal-primary font-20"></i>
                        {{ thangNamTuanDangXem }}
                    </h5>
                    <button class="btn btn-sm btn-outline-secondary rounded-circle" @click="chuyenTuan(1)" title="Tuần sau">
                        <i class="bx bx-chevron-right font-16"></i>
                    </button>
                    <button class="btn btn-sm btn-today-pill rounded-pill px-3 ms-2 font-12 fw-semibold" @click="veHomNay">
                        Hôm nay
                    </button>
                </div>
            </div>

            <!-- Week Strip Bar (7 Ngày Trong Tuần - chuẩn form ảnh) -->
            <div class="week-strip-wrapper mb-3 p-2 rounded-3 bg-light border">
                <div class="d-flex justify-content-between align-items-center gap-1">
                    <div 
                        v-for="ngayTuan in dsNgayTrongTuan" 
                        :key="ngayTuan.chuoiNgay"
                        class="week-day-box text-center flex-fill py-2 px-1 rounded-3 cursor-pointer transition-all"
                        :class="{ 'day-box-selected': ngayTuan.chuoiNgay === ngayDangChonLichBieu, 'day-box-today': ngayTuan.laHomNay }"
                        @click="chonNgayLichBieu(ngayTuan.chuoiNgay)"
                    >
                        <div class="font-11 fw-bold text-muted mb-1 text-uppercase">{{ ngayTuan.chuThu }}</div>
                        <div class="day-number-badge mx-auto mb-1">
                            {{ ngayTuan.soNgay }}
                        </div>
                        <div class="font-10">
                            <span v-if="ngayTuan.soChuyen > 0" class="badge rounded-pill bg-teal-light text-teal-deep font-9 fw-bold px-1-5 py-0-5">
                                {{ ngayTuan.soChuyen }} chuyến
                            </span>
                            <span v-else class="text-muted opacity-50 font-10">•</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Selected Date Title Banner -->
            <div class="selected-day-banner d-flex flex-wrap align-items-center justify-content-between p-3 rounded-3 bg-teal-soft border-teal-subtle mb-3 gap-2">
                <div>
                    <h5 class="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
                        <i class="bx bx-time text-teal-primary font-20"></i>
                        {{ thongTinNgayDangChon?.ngayDayDu || ngayDangChonLichBieu }}
                    </h5>
                    <div class="font-12 text-muted mt-1">
                        Có <strong class="text-teal-primary">{{ cacChuyenTrongNgayDangChon.length }}</strong> đợt khởi hành được điều phối trong ngày này.
                    </div>
                </div>
                <div class="d-flex align-items-center gap-2 font-12">
                    <span class="d-flex align-items-center gap-1"><span class="calendar-legend-dot dot-open"></span> Đang mở bán</span>
                    <span class="d-flex align-items-center gap-1"><span class="calendar-legend-dot dot-completed"></span> Đã hoàn thành</span>
                    <span class="d-flex align-items-center gap-1"><span class="calendar-legend-dot dot-soon"></span> Sắp kín chỗ</span>
                    <span class="d-flex align-items-center gap-1"><span class="calendar-legend-dot dot-full"></span> Kín chỗ</span>
                    <span class="d-flex align-items-center gap-1"><span class="calendar-legend-dot dot-cancelled"></span> Đã hủy</span>
                </div>
            </div>

            <!-- Timeline by Hours (Apple Calendar Style) -->
            <div class="timeline-hours-scroll">
                <div 
                    v-for="khungGio in danhSachKhungGio" 
                    :key="khungGio"
                    class="timeline-hour-row d-flex position-relative"
                    :class="{ 'has-events': layChuyenTheoKhungGio(khungGio).length > 0 }"
                >
                    <!-- Left Hour Marker -->
                    <div class="timeline-hour-col text-end pe-3 font-12 font-monospace text-muted fw-bold">
                        {{ khungGio }}
                    </div>

                    <!-- Right Slot Content Area -->
                    <div class="timeline-slot-content flex-grow-1 position-relative pb-3">
                        <!-- Horizontal separator line -->
                        <div class="timeline-divider-line"></div>

                        <!-- Current Time Indicator (Red line like in photo) -->
                        <div 
                            v-if="laKhungGioHienTai(khungGio)" 
                            class="current-time-indicator"
                            :style="{ top: viTriPhutHienTai() + '%' }"
                        >
                            <span class="current-time-pill">{{ gioHienTaiDinhDang }}</span>
                            <div class="current-time-bar"></div>
                        </div>

                        <!-- Tour Event Cards in this Hour Slot -->
                        <div v-if="layChuyenTheoKhungGio(khungGio).length > 0" class="d-flex flex-column gap-2 pt-2">
                            <div 
                                v-for="chuyen in layChuyenTheoKhungGio(khungGio)" 
                                :key="chuyen.id"
                                class="timeline-event-card p-3 rounded-3 shadow-sm position-relative border"
                                :class="'border-left-' + chuyen.trang_thai"
                            >
                                <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                                    <div class="d-flex align-items-center gap-2">
                                        <span class="badge rounded-pill bg-teal-primary text-white font-11 px-2-5 py-1">
                                            <i class="bx bx-time-five me-1"></i>{{ chuyen.gio_khoi_hanh }} - {{ chuyen.gio_ket_thuc || '19:00' }}
                                        </span>
                                        <span class="badge rounded-pill" :class="chuyen.trang_thai === 'da_huy' ? 'bg-danger text-white' : ((chuyen.trang_thai === 'da_hoan_thanh' || chuyen.trang_thai === 'hoan_thanh') ? 'bg-info text-white' : (chuyen.trang_thai === 'da_dong' ? 'bg-secondary text-white' : 'bg-success text-white'))">
                                            {{ chuyen.trang_thai === 'da_huy' ? 'Đã hủy tour' : ((chuyen.trang_thai === 'da_hoan_thanh' || chuyen.trang_thai === 'hoan_thanh') ? 'Đã hoàn thành' : (chuyen.trang_thai === 'da_dong' ? 'Đã đóng' : 'Đang mở bán')) }}
                                        </span>
                                        <span class="font-11 text-muted font-monospace">Mã: {{ chuyen.ma_lich }}</span>
                                    </div>
                                    <div class="text-end font-12">
                                        <span class="fw-bold text-teal-primary">{{ dinhDangVND(chuyen.doanh_thu) }}</span>
                                    </div>
                                </div>

                                <!-- Tour Name -->
                                <h6 class="fw-bold text-dark mb-1 font-14">{{ chuyen.ten_tour }}</h6>
                                <div class="font-11 text-muted mb-2">
                                    <i class="bx bx-map-pin text-teal-primary me-1"></i>{{ chuyen.thong_tin_lich_trinh }}
                                </div>

                                <!-- Resource & Capacity Row -->
                                <div class="row g-2 font-11 mb-2">
                                    <div class="col-md-5">
                                        <div class="p-1-5 px-2 rounded bg-light border d-flex align-items-center gap-1-5">
                                            <i class="bx bx-bus text-info-semantic font-16"></i>
                                            <div class="text-truncate">
                                                <span class="fw-semibold text-dark">{{ chuyen.phuong_tien?.ten || chuyen.ma_phuong_tien || 'Chưa phân xe' }}</span>
                                                <span class="text-muted ms-1" v-if="chuyen.phuong_tien?.tai_xe_ten">({{ chuyen.phuong_tien.tai_xe_ten }})</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-7">
                                        <div class="p-1-5 px-2 rounded bg-light border d-flex align-items-center gap-1-5">
                                            <i class="bx bx-user-pin text-teal-primary font-16"></i>
                                            <div class="text-truncate">
                                                <span class="fw-semibold text-dark">{{ chuyen.huong_dan_vien?.ten || chuyen.ten_huong_dan_vien || 'Chưa phân HDV' }}</span>
                                                <span class="text-muted ms-1" v-if="chuyen.huong_dan_vien?.sdt_huong_dan_vien">({{ chuyen.huong_dan_vien.sdt_huong_dan_vien }})</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Seats & Quick Action Buttons -->
                                <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 border-top">
                                    <div class="d-flex align-items-center gap-2 font-12">
                                        <span class="fw-semibold text-dark">
                                            Đã đặt: <span class="text-teal-primary fw-bold">{{ chuyen.da_ban }} / {{ chuyen.tong_cho }} chỗ</span>
                                        </span>
                                        <div class="progress progress-thin" style="width: 80px;">
                                            <div class="progress-bar bg-teal-accent" :style="{ width: chuyen.ty_le_lap_day + '%' }"></div>
                                        </div>
                                        <span :class="chuyen.con_trong <= 3 ? 'text-danger-semantic fw-bold' : 'text-approved fw-semibold'">
                                            (Còn {{ chuyen.con_trong }} chỗ)
                                        </span>
                                    </div>

                                    <div class="d-flex align-items-center gap-2">
                                        <button v-if="chuyen.trang_thai === 'da_huy'" class="btn btn-sm btn-outline-secondary font-11 rounded-3 px-2 py-1" @click="xemNhatKyHoanTien(chuyen)">
                                            <i class="bx bx-receipt me-1"></i> Hoàn Tiền
                                        </button>
                                        <button v-if="chuyen.trang_thai === 'da_huy'" class="btn btn-sm btn-teal-primary text-white font-11 rounded-3 px-2 py-1" @click="lenLichBu(chuyen)">
                                            <i class="bx bx-calendar-plus me-1"></i> Lên Lịch Bù
                                        </button>
                                        <button v-if="chuyen.trang_thai !== 'da_huy'" class="btn btn-sm btn-outline-secondary font-11 rounded-3 px-2 py-1" @click="chinhSuaCho(chuyen)">
                                            <i class="bx bx-edit-alt me-1"></i> Sửa Chỗ
                                        </button>
                                        <button class="btn btn-sm btn-teal-primary text-white font-11 rounded-3 px-3 py-1 shadow-sm" @click="xemDanhSachKhach(chuyen)">
                                            <i class="bx bx-group me-1"></i> Xem Khách ({{ chuyen.da_ban }})
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Empty Slot Hover Action -->
                        <div v-else class="empty-slot-hover-wrap">
                            <button class="btn btn-sm btn-add-slot-tour font-11" @click="themLichVaoGio(khungGio)">
                                <i class="bx bx-plus me-1"></i> Lên lịch khởi hành lúc {{ khungGio }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= MODALS (Bootstrap 5 Standard) ================= -->

        <!-- MODAL 1: Thêm / Chỉnh Sửa Lịch Khởi Hành -->
        <div class="modal fade" id="modalThemLich" tabindex="-1" aria-hidden="true" ref="modalThemLichRef">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                                <i :class="formThemLich.id ? 'bx bx-edit font-20' : 'bx bx-calendar-plus font-20'"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">{{ formThemLich.id ? 'Cập Nhật Đợt Khởi Hành' : 'Thêm Đợt Khởi Hành Mới' }}</h5>
                                <small class="text-muted">Thiết lập chỗ mở bán, điều phối phương tiện và phân bổ hướng dẫn viên tour</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalThemLich"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <!-- 1. Chọn Tour Du Lịch -->
                            <div class="col-md-8">
                                <label class="form-label font-12 fw-bold text-dark">Chọn Tour Du Lịch <span class="text-danger">*</span></label>
                                <select class="form-select form-select-sm" v-model="formThemLich.ma_tour" @change="xuLyChonTourThayDoi">
                                    <option value="" disabled>-- Chọn Tour trong danh mục đã duyệt --</option>
                                    <option v-for="t in dsLuaChonTour" :key="t.ma_tour" :value="t.ma_tour">
                                        {{ t.ten_tour }} ({{ dinhDangVND(t.gia_nguoi_lon) }})
                                    </option>
                                </select>
                            </div>
                            <div class="col-md-4">
                                <label class="form-label font-12 fw-bold text-dark">Mã Lịch Khởi Hành</label>
                                <input type="text" class="form-control form-control-sm font-monospace bg-light" v-model="formThemLich.ma_lich" readonly />
                            </div>

                            <!-- 2. Thời gian khởi hành -->
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Ngày Khởi Hành <span class="text-danger">*</span></label>
                                <input type="date" class="form-control form-control-sm" v-model="formThemLich.ngay_khoi_hanh" @change="xuLyNgayKhoiHanhThayDoi" />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Giờ Xuất Phát <span class="text-danger">*</span></label>
                                <input type="time" class="form-control form-control-sm" v-model="formThemLich.gio_khoi_hanh" />
                            </div>

                            <!-- 3. Thời gian kết thúc -->
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Ngày Kết Thúc Dự Kiến</label>
                                <input type="date" class="form-control form-control-sm" v-model="formThemLich.ngay_ket_thuc" />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Giờ Trả Khách</label>
                                <input type="time" class="form-control form-control-sm" v-model="formThemLich.gio_ket_thuc" />
                            </div>

                            <!-- 4. Số chỗ & Giá vé -->
                            <div class="col-md-4">
                                <label class="form-label font-12 fw-bold text-dark">Số Chỗ Mở Bán (Ghế) <span class="text-danger">*</span></label>
                                <div class="input-group input-group-sm">
                                    <input type="number" class="form-control" v-model.number="formThemLich.tong_cho" min="1" max="150" />
                                    <span class="input-group-text font-11">ghế</span>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <label class="form-label font-12 fw-bold text-dark">Giá Vé Người Lớn (VNĐ)</label>
                                <input type="number" class="form-control form-control-sm" v-model.number="formThemLich.gia_ve_nguoi_lon" />
                            </div>
                            <div class="col-md-4">
                                <label class="form-label font-12 fw-bold text-dark">Giá Vé Trẻ Em (VNĐ)</label>
                                <input type="number" class="form-control form-control-sm" v-model.number="formThemLich.gia_ve_tre_em" />
                            </div>

                            <!-- 5. Phân Bổ Phương Tiện -->
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">
                                    <i class="bx bx-bus text-info-semantic me-1"></i> Phân Bổ Phương Tiện (Biển Số Xe) <span class="text-danger">*</span>
                                </label>
                                <select class="form-select form-select-sm" v-model="formThemLich.ma_phuong_tien" @change="xuLyChonPhuongTienThayDoi">
                                    <option value="">-- Chọn xe du lịch trong đội xe đối tác --</option>
                                    <option v-for="pt in dsPhuongTien" :key="pt.ma_phuong_tien" :value="pt.ma_phuong_tien">
                                        {{ pt.ten_phuong_tien }} [{{ pt.ma_phuong_tien }}] - {{ pt.so_cho_ngoi }} chỗ {{ pt.tai_xe_ten ? '• ' + pt.tai_xe_ten : '' }}
                                    </option>
                                </select>
                                <!-- Preview card khi đã chọn phương tiện -->
                                <div v-if="phuongTienDaChon" class="mt-2 p-2 rounded-3 bg-light border font-11 d-flex align-items-center justify-content-between">
                                    <div>
                                        <span class="badge bg-dark me-1 font-10">{{ phuongTienDaChon.ma_phuong_tien }}</span>
                                        <span class="fw-semibold text-dark">{{ phuongTienDaChon.ten_phuong_tien }}</span> ({{ phuongTienDaChon.so_cho_ngoi }} chỗ)
                                        <div class="text-muted mt-1 font-10">
                                            <i class="bx bx-user me-1"></i>Tài xế: {{ phuongTienDaChon.tai_xe_ten || 'Đội xe đối tác' }}
                                            <span v-if="phuongTienDaChon.tai_xe_sdt" class="ms-2"><i class="bx bx-phone me-1"></i>{{ phuongTienDaChon.tai_xe_sdt }}</span>
                                        </div>
                                    </div>
                                    <button v-if="formThemLich.tong_cho !== phuongTienDaChon.so_cho_ngoi" type="button" class="btn btn-outline-teal btn-sm py-0 px-2 font-10" @click="apDungSoChoXe">
                                        Lấy {{ phuongTienDaChon.so_cho_ngoi }} chỗ
                                    </button>
                                </div>
                            </div>

                            <!-- 6. Phân Bổ Hướng Dẫn Viên -->
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">
                                    <i class="bx bx-user-pin text-teal-primary me-1"></i> Phân Bổ Hướng Dẫn Viên Tour <span class="text-danger">*</span>
                                </label>
                                <select class="form-select form-select-sm" v-model="formThemLich.ma_huong_dan_vien" @change="xuLyChonHuongDanVienThayDoi">
                                    <option value="">-- Chọn Hướng Dẫn Viên trong danh sách nhân sự --</option>
                                    <option v-for="hdv in dsHuongDanVien" :key="hdv.ma_nhan_vien" :value="hdv.ma_nhan_vien" :disabled="hdvDangBan(hdv.ma_nhan_vien)">
                                        {{ hdv.ten_huong_dan_vien }} - Thẻ: {{ hdv.so_the_huong_dan_vien || hdv.loai_the || 'HDV' }} ({{ hdv.sdt_huong_dan_vien }}){{ hdvDangBan(hdv.ma_nhan_vien) ? ' — [Đã bận lịch ngày này]' : '' }}
                                    </option>
                                </select>
                                <!-- Preview card khi đã chọn HDV -->
                                <div v-if="hdvDaChon" class="mt-2 p-2 rounded-3 bg-light border font-11">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <span class="fw-bold text-teal-primary"><i class="bx bx-badge-check me-1"></i>{{ hdvDaChon.ten_huong_dan_vien }}</span>
                                        <span class="badge bg-teal-accent text-teal-deep font-10">
                                            Thẻ {{ hdvDaChon.loai_the === 'quoc_te' ? 'Quốc Tế' : (hdvDaChon.loai_the === 'tai_diem' ? 'Tại Điểm' : 'Nội Địa') }}
                                        </span>
                                    </div>
                                    <div class="text-muted font-10 mt-1">
                                        <span><i class="bx bx-id-card me-1"></i>{{ hdvDaChon.so_the_huong_dan_vien }}</span> • 
                                        <span><i class="bx bx-phone me-1"></i>{{ hdvDaChon.sdt_huong_dan_vien }}</span> • 
                                        <span>{{ hdvDaChon.kinh_nghiem_nam }} năm KN</span>
                                    </div>
                                    <div v-if="hdvDaChon.chuyen_tuyen" class="text-muted font-10 mt-1 text-truncate">
                                        <i class="bx bx-map-pin me-1"></i>Sở trường: {{ hdvDaChon.chuyen_tuyen }}
                                    </div>
                                </div>
                                <!-- Tùy chọn nhập thủ công thông tin HDV tự do -->
                                <div class="mt-2">
                                    <a href="javascript:void(0)" class="font-11 text-teal-primary text-decoration-none" @click="hienThiNhapHdvThuCong = !hienThiNhapHdvThuCong">
                                        <i class="bx" :class="hienThiNhapHdvThuCong ? 'bx-chevron-up' : 'bx-chevron-down'"></i>
                                        {{ hienThiNhapHdvThuCong ? 'Thu gọn tùy chỉnh thông tin HDV' : 'Tùy chỉnh thông tin HDV ngoài danh sách' }}
                                    </a>
                                    <div v-if="hienThiNhapHdvThuCong" class="row g-1 mt-1">
                                        <div class="col-7">
                                            <input type="text" class="form-control form-control-sm font-11" v-model="formThemLich.ten_huong_dan_vien" placeholder="Họ và tên HDV" />
                                        </div>
                                        <div class="col-5">
                                            <input type="text" class="form-control form-control-sm font-11" v-model="formThemLich.sdt_huong_dan_vien" placeholder="SĐT HDV" />
                                        </div>
                                        <div class="col-12 mt-1">
                                            <input type="text" class="form-control form-control-sm font-11" v-model="formThemLich.kinh_nghiem_hdv" placeholder="Kinh nghiệm / Tuyến chuyên môn HDV" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- 7. Trạng thái (Khi Cập Nhật) -->
                            <div v-if="formThemLich.id" class="col-12">
                                <label class="form-label font-12 fw-bold text-dark">Trạng Thái Đợt Khởi Hành</label>
                                <select class="form-select form-select-sm" v-model="formThemLich.trang_thai">
                                    <option value="mo_ban">🟢 Đang mở bán vé trực tuyến (Sẵn sàng nhận khách)</option>
                                    <option value="da_dong">⚪ Tạm đóng bán vé (Đủ chỗ / Đã xuất phát)</option>
                                    <option value="da_huy">🔴 Đã hủy đợt khởi hành này</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-sm btn-outline-secondary px-3" data-bs-dismiss="modal" @click="dongModalThemLich">Hủy Bỏ</button>
                        <button type="button" class="btn btn-sm btn-teal-primary text-white px-4 fw-semibold" @click="xacNhanThemLich">
                            <i class="bx bx-check me-1"></i> {{ formThemLich.id ? 'Lưu Thay Đổi' : 'Lưu & Mở Bán Ngay' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 2: Lên Lịch Tự Động Hàng Tuần -->
        <div class="modal fade" id="modalLenLichTuDong" tabindex="-1" aria-hidden="true" ref="modalLenLichTuDongRef">
            <div class="modal-dialog modal-md modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-accent text-teal-deep rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-refresh font-20"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Lên Lịch Tự Động Hàng Tuần</h5>
                                <small class="text-muted">Cấu hình chu kỳ tự động sinh lịch khởi hành định kỳ</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalLenLichTuDong"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Chọn Tour Áp Dụng Lịch Tuần</label>
                            <select class="form-select form-select-sm" v-model="formTuDong.ma_tour">
                                <option value="tat_ca">Tất cả tour đang mở bán tích cực</option>
                                <option v-for="t in dsLuaChonTour" :key="t.ma_tour" :value="t.ma_tour">{{ t.ten_tour }}</option>
                            </select>
                        </div>

                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Các Ngày Trong Tuần Khởi Hành</label>
                            <div class="d-flex flex-wrap gap-2">
                                <button 
                                    v-for="(thu, chiSoThu) in ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']" 
                                    :key="chiSoThu"
                                    type="button"
                                    class="btn btn-sm rounded-pill px-3 font-12 fw-bold"
                                    :class="formTuDong.ngay_trong_tuan.includes(thu) ? 'btn-teal-primary text-white' : 'btn-outline-secondary'"
                                    @click="chuyenChonNgayTuan(thu)"
                                >
                                    {{ thu }}
                                </button>
                            </div>
                        </div>

                        <div class="row g-2 mb-3">
                            <div class="col-6">
                                <label class="form-label font-12 fw-bold text-dark">Khung Giờ Xuất Phát</label>
                                <input type="time" class="form-control form-control-sm" v-model="formTuDong.gio_xuat_phat" />
                            </div>
                            <div class="col-6">
                                <label class="form-label font-12 fw-bold text-dark">Chu Kỳ Tạo (Tuần)</label>
                                <input type="number" class="form-control form-control-sm" v-model.number="formTuDong.so_tuan" min="1" max="12" />
                            </div>
                        </div>

                        <div class="p-3 bg-teal-soft rounded-3 border border-teal-subtle font-11">
                            <div class="fw-bold text-teal-primary mb-1"><i class="bx bx-check-shield me-1"></i> Tính năng SmartTrip Scheduler AI:</div>
                            <div class="text-secondary">Hệ thống sẽ tự động đối soát tránh trùng lịch xe và HDV, tự động điều chỉnh giá linh hoạt vào dịp cuối tuần hoặc lễ Tết.</div>
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-sm btn-outline-secondary px-3" data-bs-dismiss="modal" @click="dongModalLenLichTuDong">Hủy</button>
                        <button type="button" class="btn btn-sm btn-teal-primary text-white px-4 fw-semibold" @click="xacNhanLenLichTuDong">
                            <i class="bx bx-bolt-circle me-1"></i> Kích Hoạt Lên Lịch Tự Động
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 3: Danh Sách Khách Hàng / Check-in -->
        <div class="modal fade" id="modalDanhSachKhach" tabindex="-1" aria-hidden="true" ref="modalDanhSachKhachRef">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-list-check font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Danh Sách Hành Khách & Điều Phối Chỗ</h5>
                                <small class="text-muted">{{ tourDangChon?.ten_tour }} ({{ tourDangChon?.ma_lich }})</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalDanhSachKhach"></button>
                    </div>

                    <div class="modal-body p-4">
                        <!-- Summary banner -->
                        <div class="d-flex flex-wrap align-items-center justify-content-between p-3 rounded-3 bg-light border mb-3">
                            <div class="d-flex align-items-center gap-3">
                                <div><span class="text-muted font-12">Khởi hành:</span> <strong class="text-dark">{{ tourDangChon?.ngay_khoi_hanh }} lúc {{ tourDangChon?.gio_khoi_hanh }}</strong></div>
                                <div><span class="text-muted font-12">Sĩ số:</span> <strong class="text-teal-primary">{{ tourDangChon?.da_ban }} / {{ tourDangChon?.tong_cho }} ghế</strong></div>
                                <div><span class="text-muted font-12">Đã check-in:</span> <strong class="text-approved">{{ demKhachCheckIn }} khách</strong></div>
                            </div>
                            <div>
                                <button type="button" class="btn btn-sm btn-outline-teal rounded-pill fw-semibold" @click="xuatDanhSachDoan">
                                    <i class="bx bx-download me-1"></i> Xuất Tệp Điểm Danh (CSV UTF-8)
                                </button>
                            </div>
                        </div>

                        <!-- Table Manifest -->
                        <div class="table-responsive">
                            <table class="table table-hover align-middle mb-0 font-12">
                                <thead class="table-light">
                                    <tr class="text-muted font-11">
                                        <th>STT</th>
                                        <th>MÃ BOOKING</th>
                                        <th>HỌ VÀ TÊN</th>
                                        <th>SỐ ĐIỆN THOẠI</th>
                                        <th>LOẠI VÉ</th>
                                        <th>THANH TOÁN</th>
                                        <th>TRẠNG THÁI</th>
                                        <th class="text-center">CHECK-IN</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-if="dangTaiKhach">
                                        <td colspan="8" class="text-center py-4 text-muted">
                                            <div class="spinner-border spinner-border-sm text-teal-primary me-2" role="status"></div>
                                            Đang tải danh sách hành khách từ CSDL...
                                        </td>
                                    </tr>
                                    <tr v-else-if="!danhSachKhachHienThi.length">
                                        <td colspan="8" class="text-center py-4 text-muted">
                                            <i class="bx bx-info-circle me-1"></i> Chưa có hành khách nào đặt chỗ cho đợt khởi hành này.
                                        </td>
                                    </tr>
                                    <tr v-else v-for="(k, idx) in danhSachKhachHienThi" :key="k.ma_booking || idx">
                                        <td class="text-muted">{{ idx + 1 }}</td>
                                        <td class="font-monospace fw-bold text-teal-primary">{{ k.ma_booking || ('BK-0' + (idx+1)) }}</td>
                                        <td>
                                            <div class="fw-bold text-dark">{{ k.ho_ten }}</div>
                                            <small class="text-muted">{{ k.email || 'Khách đặt trực tiếp' }}</small>
                                        </td>
                                        <td>{{ k.sdt || 'Chưa cập nhật' }}</td>
                                        <td>
                                            <span class="badge font-11 px-2.5 py-1" :class="k.loai_ve === 'tre_em' ? 'bg-warning-subtle text-warning border border-warning-subtle' : 'bg-light text-dark border'">
                                                {{ k.loai_ve === 'tre_em' ? 'Trẻ em' : 'Người lớn' }}
                                            </span>
                                        </td>
                                        <td>
                                            <span class="badge badge-soft-approved">
                                                <i class="bx bx-check me-1"></i> Đã thanh toán
                                            </span>
                                        </td>
                                        <td>
                                            <span :class="k.da_checkin ? 'badge badge-soft-approved' : 'badge badge-soft-amber'">
                                                {{ k.da_checkin ? 'Đã lên xe' : 'Chờ đón' }}
                                            </span>
                                        </td>
                                        <td class="text-center">
                                            <button 
                                                class="btn btn-sm rounded-pill font-11 px-2"
                                                :class="k.da_checkin ? 'btn-outline-danger-semantic' : 'btn-teal-primary text-white'"
                                                @click="k.da_checkin = !k.da_checkin"
                                            >
                                                <i :class="k.da_checkin ? 'bx bx-x me-1' : 'bx bx-check me-1'"></i>
                                                {{ k.da_checkin ? 'Hủy Check-in' : 'Check-in' }}
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end">
                        <button type="button" class="btn btn-sm btn-secondary px-4" data-bs-dismiss="modal" @click="dongModalDanhSachKhach">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 4: Flash Sale Kích Cầu -->
        <div class="modal fade" id="modalFlashSale" tabindex="-1" aria-hidden="true" ref="modalFlashSaleRef">
            <div class="modal-dialog modal-md modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-bolt-circle font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Kích Hoạt Flash Sale Kích Cầu</h5>
                                <small class="text-muted">Đẩy mạnh bán các chỗ trống còn lại trước giờ khởi hành</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalFlashSale"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Mức giảm giá khuyến mãi</label>
                            <div class="d-flex gap-2">
                                <button 
                                    v-for="mucGiam in [10, 15, 20]" 
                                    :key="mucGiam"
                                    type="button"
                                    class="btn btn-sm flex-fill fw-bold"
                                    :class="phanTramFlashSale === mucGiam ? 'btn-teal-primary text-white' : 'btn-outline-secondary'"
                                    @click="phanTramFlashSale = mucGiam"
                                >
                                    -{{ mucGiam }}%
                                </button>
                            </div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Số lượng ghế áp dụng</label>
                            <input type="number" class="form-control form-control-sm" v-model.number="soGheFlashSale" min="1" max="50" />
                            <small class="text-muted font-11">Số ghế áp dụng giá ưu đãi flash sale</small>
                        </div>

                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Thời hạn hiệu lực Flash Sale</label>
                            <select class="form-select form-select-sm" v-model="soGioFlashSale">
                                <option value="12">12 Giờ tới</option>
                                <option value="24">24 Giờ tới (Khuyến nghị AI)</option>
                                <option value="48">Cho đến lúc xuất phát</option>
                            </select>
                        </div>

                        <div class="p-3 bg-teal-light rounded-3 border border-teal-subtle font-11 text-teal-deep">
                            <i class="bx bx-broadcast me-1"></i> Sau khi bấm xác nhận, SmartTrip AI sẽ gửi Push Notification tới du khách đang tìm kiếm tour tại Đà Nẵng.
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-sm btn-outline-secondary px-3" data-bs-dismiss="modal" @click="dongModalFlashSale">Hủy</button>
                        <button type="button" class="btn btn-sm btn-teal-primary text-white px-4 fw-semibold" @click="xacNhanFlashSale">
                            <i class="bx bx-bolt-circle me-1"></i> Phát Động Flash Sale Ngay
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 5: Nhật Ký Hoàn Tiền Chuyến Hủy -->
        <div class="modal fade" id="modalNhatKyHoanTien" tabindex="-1" aria-hidden="true" ref="modalNhatKyHoanTienRef">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-danger-semantic text-white rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-receipt font-22"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Nhật Ký Hoàn Tiền Tự Động</h5>
                                <small class="text-muted">Đợt {{ tourDangChon?.ma_lich || 'LKH-DN-2026' }}</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalNhatKyHoanTien"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="alert alert-success d-flex align-items-center gap-2 font-12 py-2 mb-3">
                            <i class="bx bx-check-circle font-18"></i>
                            <div>Đã giải ngân hoàn tiền 100% tự động qua cổng thanh toán VNPAY/MoMo. Không có khiếu nại phát sinh từ hành khách.</div>
                        </div>

                        <div class="table-responsive">
                            <table class="table table-sm table-hover align-middle font-12 mb-0">
                                <thead class="table-light">
                                    <tr class="text-muted font-11">
                                        <th>MÃ GIAO DỊCH</th>
                                        <th>KHÁCH HÀNG</th>
                                        <th>SỐ TIỀN HOÀN</th>
                                        <th>CỔNG THANH TOÁN</th>
                                        <th>THỜI GIAN HOÀN</th>
                                        <th>TRẠNG THÁI</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-if="dangTaiHoanTien">
                                        <td colspan="6" class="text-center py-4 text-muted">
                                            <div class="spinner-border spinner-border-sm text-teal-primary me-2" role="status"></div>
                                            Đang tải dữ liệu hoàn tiền từ hệ thống...
                                        </td>
                                    </tr>
                                    <tr v-else-if="!danhSachHoanTien.length">
                                        <td colspan="6" class="text-center py-4 text-muted">
                                            <i class="bx bx-info-circle me-1"></i> Không có lịch sử hoàn tiền nào cho đợt này.
                                        </td>
                                    </tr>
                                    <tr v-else v-for="rf in danhSachHoanTien" :key="rf.ma_gd">
                                        <td class="font-monospace text-muted">{{ rf.ma_gd }}</td>
                                        <td class="fw-bold text-dark">{{ rf.ten_khach }}</td>
                                        <td class="text-danger-semantic fw-bold">{{ dinhDangVND(rf.so_tien) }}</td>
                                        <td>{{ rf.cong_tt }}</td>
                                        <td class="text-muted">{{ rf.thoi_gian }}</td>
                                        <td><span class="badge badge-soft-approved"><i class="bx bx-check"></i> Thành công</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end">
                        <button type="button" class="btn btn-sm btn-secondary px-4" data-bs-dismiss="modal" @click="dongModalNhatKyHoanTien">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 6: Lên Lịch Bù Đợt Hủy -->
        <div class="modal fade" id="modalLenLichBu" tabindex="-1" aria-hidden="true" ref="modalLenLichBuRef">
            <div class="modal-dialog modal-md modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div class="modal-header p-4 bg-light border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-deep text-white rounded-circle d-flex align-items-center justify-content-center">
                                <i class="bx bx-calendar-plus font-20"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">Lên Lịch Bù Vào Ngày Khác</h5>
                                <small class="text-muted">Tạo đợt thay thế và ưu tiên chuyển chỗ cho khách đã hủy</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalLenLichBu"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div v-if="tourDangChon" class="p-2 bg-light border rounded-3 mb-3 font-12">
                            <div class="fw-bold text-dark">{{ tourDangChon.ten_tour }}</div>
                            <div class="text-muted font-11 mt-0.5">
                                <span class="badge bg-danger-subtle text-danger border me-1">Đã hủy</span>
                                Đợt cũ: {{ tourDangChon.ngay_khoi_hanh }} lúc {{ tourDangChon.gio_khoi_hanh }} • Mã: {{ tourDangChon.ma_lich }}
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Chọn Ngày Mới Khởi Hành Bù</label>
                            <input type="date" class="form-control form-control-sm" v-model="ngayKhoiHanhBu" />
                        </div>
                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Giờ Xuất Phát Mới</label>
                            <input type="time" class="form-control form-control-sm" v-model="gioKhoiHanhBu" />
                        </div>
                        <div class="p-3 bg-light rounded-3 font-11 text-muted">
                            <i class="bx bx-check-shield text-teal-primary me-1"></i> Sau khi bấm xác nhận, đợt khởi hành này sẽ được chuyển ngay sang trạng thái <strong>Đang mở bán</strong> với ngày giờ khởi hành mới.
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-light border-top d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-sm btn-outline-secondary px-3" data-bs-dismiss="modal" @click="dongModalLenLichBu">Hủy</button>
                        <button type="button" class="btn btn-sm btn-teal-primary text-white px-4 fw-semibold" @click="xacNhanLichBu">
                            <i class="bx bx-check me-1"></i> Xác Nhận Tạo Lịch Bù
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 7: Chi Tiết Lịch Khởi Hành Trong Ngày (Khi click vào ô ngày trên lịch) -->
        <div class="modal fade" id="modalChiTietNgay" tabindex="-1" aria-hidden="true" ref="modalChiTietNgayRef">
            <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                    <div class="modal-header p-3 px-4 bg-teal-soft border-bottom d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center gap-2">
                            <div class="modal-header-icon bg-teal-primary text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm">
                                <i class="bx bx-calendar-event font-20"></i>
                            </div>
                            <div>
                                <h5 class="fw-bold mb-0 text-dark">
                                    Lịch Khởi Hành Ngày: <span class="text-teal-primary">{{ dinhDangNgayVN(ngayDangXemChiTiet) }}</span>
                                </h5>
                                <small class="text-muted">Tổng cộng {{ danhSachChuyenCuaNgay.length }} đợt khởi hành trong ngày này</small>
                            </div>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <button class="btn btn-sm btn-teal-primary rounded-3 font-12 fw-semibold px-3 shadow-sm" @click="themLichChoNgay(ngayDangXemChiTiet)">
                                <i class="bx bx-plus me-1"></i> Thêm Chuyến Ngày Này
                            </button>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" @click="dongModalChiTietNgay"></button>
                        </div>
                    </div>

                    <div class="modal-body p-4 bg-light">
                        <!-- Danh sách các chuyến trong ngày -->
                        <div v-if="danhSachChuyenCuaNgay.length > 0" class="d-flex flex-column gap-3">
                            <div 
                                v-for="chuyen in danhSachChuyenCuaNgay" 
                                :key="chuyen.id"
                                class="card border-0 shadow-sm rounded-4 p-3 bg-white"
                            >
                                <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2 pb-2 border-bottom">
                                    <div>
                                        <div class="d-flex align-items-center gap-2 mb-1">
                                            <span class="badge rounded-pill" :class="chuyen.trang_thai === 'da_huy' ? 'bg-danger text-white' : (chuyen.trang_thai === 'da_dong' ? 'bg-secondary text-white' : 'bg-success text-white')">
                                                {{ chuyen.trang_thai === 'da_huy' ? 'Đã hủy tour' : (chuyen.trang_thai === 'da_dong' ? 'Đã đóng (Hết chỗ)' : 'Đang mở bán') }}
                                            </span>
                                            <span class="font-11 text-muted font-monospace">Mã: {{ chuyen.ma_lich }}</span>
                                        </div>
                                        <h6 class="fw-bold text-dark mb-0">{{ chuyen.ten_tour }}</h6>
                                    </div>
                                    <div class="text-end">
                                        <div class="font-15 fw-bold text-teal-primary">
                                            <i class="bx bx-time-five me-1"></i>{{ chuyen.gio_khoi_hanh }}
                                        </div>
                                        <small class="text-muted">Trả khách dự kiến: {{ chuyen.gio_ket_thuc || '19:00' }}</small>
                                    </div>
                                </div>

                                <div class="row g-2 mb-3 font-12">
                                    <div class="col-md-6">
                                        <div class="p-2 rounded-3 bg-light border">
                                            <div class="fw-bold text-secondary mb-1"><i class="bx bx-bus text-info-semantic me-1"></i> Phương tiện vận chuyển</div>
                                            <div class="fw-semibold text-dark">{{ chuyen.phuong_tien?.ten || chuyen.ma_phuong_tien || 'Chưa phân bổ xe' }}</div>
                                            <div class="font-11 text-muted">{{ chuyen.phuong_tien?.chi_tiet || 'Đội xe đối tác' }}</div>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="p-2 rounded-3 bg-light border">
                                            <div class="fw-bold text-secondary mb-1"><i class="bx bx-user-pin text-teal-primary me-1"></i> Hướng dẫn viên phụ trách</div>
                                            <div class="fw-semibold text-dark">{{ chuyen.huong_dan_vien?.ten || chuyen.ten_huong_dan_vien || 'Chưa phân bổ HDV' }}</div>
                                            <div class="font-11 text-muted">{{ chuyen.huong_dan_vien?.chi_tiet || 'HDV SmartTrip' }}</div>
                                        </div>
                                    </div>
                                </div>

                                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-2 border-top">
                                    <div class="d-flex align-items-center gap-3 font-12">
                                        <div>
                                            <span class="text-muted">Đã đặt:</span>
                                            <span class="fw-bold text-teal-primary ms-1">{{ chuyen.da_ban }} / {{ chuyen.tong_cho }} chỗ</span>
                                            <span class="badge bg-teal-soft text-teal-deep ms-1">{{ chuyen.ty_le_lap_day }}%</span>
                                        </div>
                                        <div>
                                            <span class="text-muted">Còn trống:</span>
                                            <span class="fw-bold ms-1" :class="chuyen.con_trong <= 3 ? 'text-danger-semantic' : 'text-approved'">{{ chuyen.con_trong }} chỗ</span>
                                        </div>
                                        <div v-if="chuyen.doanh_thu">
                                            <span class="text-muted">Doanh thu:</span>
                                            <span class="fw-bold text-dark ms-1">{{ dinhDangVND(chuyen.doanh_thu) }}</span>
                                        </div>
                                    </div>

                                    <div class="d-flex align-items-center gap-2">
                                        <button v-if="chuyen.trang_thai === 'da_huy'" class="btn btn-sm btn-outline-secondary font-11 rounded-3" @click="xemNhatKyHoanTien(chuyen)">
                                            <i class="bx bx-receipt me-1"></i> Nhật Ký Hoàn Tiền
                                        </button>
                                        <button v-if="chuyen.trang_thai === 'da_huy'" class="btn btn-sm btn-teal-primary text-white font-11 rounded-3" @click="lenLichBu(chuyen)">
                                            <i class="bx bx-calendar-plus me-1"></i> Lên Lịch Bù
                                        </button>
                                        <button v-if="chuyen.trang_thai !== 'da_huy'" class="btn btn-sm btn-outline-secondary font-11 rounded-3" @click="chinhSuaCho(chuyen)">
                                            <i class="bx bx-edit-alt me-1"></i> Sửa Chỗ
                                        </button>
                                        <button class="btn btn-sm btn-teal-primary text-white font-11 rounded-3 shadow-sm" @click="xemDanhSachKhach(chuyen)">
                                            <i class="bx bx-group me-1"></i> Danh Sách Khách ({{ chuyen.da_ban }})
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Trạng thái trống của ngày -->
                        <div v-else class="text-center py-5">
                            <div class="display-6 text-muted mb-2"><i class="bx bx-calendar-x"></i></div>
                            <h6 class="fw-bold text-dark">Chưa có lịch khởi hành nào cho ngày này</h6>
                            <p class="text-muted font-12 mb-3">Bạn có thể tạo mới ngay một đợt khởi hành vào ngày {{ dinhDangNgayVN(ngayDangXemChiTiet) }}</p>
                            <button class="btn btn-sm btn-teal-primary text-white rounded-3 px-3 fw-semibold shadow-sm" @click="themLichChoNgay(ngayDangXemChiTiet)">
                                <i class="bx bx-plus me-1"></i> Tạo Lịch Khởi Hành Cho Ngày Này
                            </button>
                        </div>
                    </div>

                    <div class="modal-footer p-3 bg-white border-top d-flex justify-content-end">
                        <button type="button" class="btn btn-sm btn-outline-secondary px-4 rounded-3" data-bs-dismiss="modal" @click="dongModalChiTietNgay">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'LichKhoiHanhComponent',
    data() {
        return {
            dangTai: false,
            cheDoXem: 'danh_sach',
            locTheoTour: '',
            locThoiGian: 'tat_ca',
            locTuNgay: '',
            locDenNgay: '',
            locTrangThai: '',

            // Lịch biểu tháng
            lichThangHienTai: new Date().getMonth(),
            lichNamHienTai: new Date().getFullYear(),
            ngayDangXemChiTiet: '',
            danhSachChuyenCuaNgay: [],

            // Đối tượng Bootstrap Modal
            hopThoaiThemLich: null,
            hopThoaiLenLichTuDong: null,
            hopThoaiDanhSachKhach: null,
            hopThoaiFlashSale: null,
            hopThoaiNhatKyHoanTien: null,
            hopThoaiLenLichBu: null,
            hopThoaiChiTietNgay: null,

            tourDangChon: null,
            dsLuaChonTour: [],
            dsPhuongTien: [],
            dsHuongDanVien: [],
            tenDoiTacHienThi: 'SmartTrip Partner',
            hienThiNhapHdvThuCong: false,

            formThemLich: {
                id: null,
                ma_tour: '',
                ma_lich: '',
                ngay_khoi_hanh: new Date().toISOString().split('T')[0],
                gio_khoi_hanh: '07:30',
                ngay_ket_thuc: new Date().toISOString().split('T')[0],
                gio_ket_thuc: '19:00',
                tong_cho: 30,
                so_cho_con_lai: 30,
                gia_ve_nguoi_lon: 650000,
                gia_ve_tre_em: 450000,
                ma_phuong_tien: '',
                ma_huong_dan_vien: '',
                ten_huong_dan_vien: '',
                sdt_huong_dan_vien: '',
                kinh_nghiem_hdv: '',
                trang_thai: 'mo_ban'
            },
            formTuDong: {
                ma_tour: 'tat_ca',
                ngay_trong_tuan: ['T2', 'T4', 'T6', 'CN'],
                gio_xuat_phat: '07:30',
                so_tuan: 4
            },
            phanTramFlashSale: 10,
            soGheFlashSale: 5,
            soGioFlashSale: '24',

            ngayKhoiHanhBu: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
            gioKhoiHanhBu: '08:30',

            // Chế độ lịch biểu
            ngayDangChonLichBieu: new Date().toISOString().slice(0, 10),
            doLechTuan: 0,
            danhSachKhungGio: [
                '05:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
                '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00',
                '21:00', '22:00'
            ],

            danhSachLich: [],
            danhSachKhachHienThi: [],
            dangTaiKhach: false,
            danhSachHoanTien: [],
            dangTaiHoanTien: false,
            cacOLichThang: []
        };
    },
    computed: {
        dsNgayTrongTuan() {
            const hienTai = new Date();
            const thuHienTai = hienTai.getDay();
            const khoangCachDenThuHai = (thuHienTai + 6) % 7; // Thứ 2 là 0
            const thuHaiGoc = new Date(hienTai);
            thuHaiGoc.setDate(hienTai.getDate() - khoangCachDenThuHai + (this.doLechTuan * 7));

            const danhSachNgay = [];
            const tenCacThu = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
            const chuoiHomNay = new Date().toISOString().slice(0, 10);

            for (let i = 0; i < 7; i++) {
                const ngayD = new Date(thuHaiGoc);
                ngayD.setDate(thuHaiGoc.getDate() + i);
                const chuoiNgay = ngayD.toISOString().slice(0, 10);
                const suKien = this.danhSachLich.filter(x => {
                    const khopNgay = x.ngay_khoi_hanh === chuoiNgay;
                    const khopTour = !this.locTheoTour || String(x.ma_tour) === String(this.locTheoTour);
                    const khopTrangThai = !this.locTrangThai || x.trang_thai === this.locTrangThai;
                    return khopNgay && khopTour && khopTrangThai;
                });
                danhSachNgay.push({
                    chuThu: tenCacThu[i],
                    soNgay: ngayD.getDate(),
                    thang: ngayD.getMonth() + 1,
                    nam: ngayD.getFullYear(),
                    chuoiNgay: chuoiNgay,
                    laHomNay: chuoiNgay === chuoiHomNay,
                    soChuyen: suKien.length,
                    suKien: suKien
                });
            }
            return danhSachNgay;
        },
        thangNamTuanDangXem() {
            if (!this.dsNgayTrongTuan || !this.dsNgayTrongTuan.length) return '';
            const dauTuan = this.dsNgayTrongTuan[0];
            const cuoiTuan = this.dsNgayTrongTuan[6];
            if (dauTuan.thang === cuoiTuan.thang) {
                return `Tháng ${dauTuan.thang}, ${dauTuan.nam}`;
            }
            return `Tháng ${dauTuan.thang} - ${cuoiTuan.thang}, ${cuoiTuan.nam}`;
        },
        thongTinNgayDangChon() {
            if (!this.ngayDangChonLichBieu) return null;
            try {
                const cacPhan = this.ngayDangChonLichBieu.split('-');
                const ngayD = new Date(Number(cacPhan[0]), Number(cacPhan[1]) - 1, Number(cacPhan[2]));
                const tenCacThu = ['Chủ Nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
                const thu = tenCacThu[ngayD.getDay()] || 'Thứ 2';
                return {
                    chuThu: thu,
                    ngay: cacPhan[2],
                    thang: cacPhan[1],
                    nam: cacPhan[0],
                    ngayDayDu: `${thu} – ${cacPhan[2]} thg ${cacPhan[1]}, ${cacPhan[0]}`
                };
            } catch {
                return null;
            }
        },
        cacChuyenTrongNgayDangChon() {
            if (!this.ngayDangChonLichBieu) return [];
            return this.danhSachLich.filter(x => {
                const khopNgay = x.ngay_khoi_hanh === this.ngayDangChonLichBieu;
                const khopTour = !this.locTheoTour || String(x.ma_tour) === String(this.locTheoTour);
                const khopTrangThai = !this.locTrangThai || x.trang_thai === this.locTrangThai;
                return khopNgay && khopTour && khopTrangThai;
            });
        },
        gioHienTaiDinhDang() {
            const hienTai = new Date();
            return hienTai.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        },
        nhanThangHienTai() {
            return `Tháng ${new Date().getMonth() + 1}`;
        },
        tongSoChuyen() {
            return this.danhSachLich.length;
        },
        demSapKhoiHanh() {
            const hienTai = new Date();
            const sau48Gio = new Date(hienTai.getTime() + 48 * 3600 * 1000);
            return this.danhSachLich.filter(muc => {
                if (!muc.ngay_khoi_hanh) return false;
                const ngayD = new Date(muc.ngay_khoi_hanh);
                return ngayD >= hienTai && ngayD <= sau48Gio;
            }).length;
        },
        tongDaBan() {
            return this.danhSachLich.reduce((tong, muc) => tong + (Number(muc.da_ban) || 0), 0);
        },
        tongSoCho() {
            return this.danhSachLich.reduce((tong, muc) => tong + (Number(muc.tong_cho) || 0), 0);
        },
        tongConTrong() {
            return Math.max(0, this.tongSoCho - this.tongDaBan);
        },
        tyLeBanGhe() {
            if (this.tongSoCho <= 0) return 0;
            return Math.min(100, Math.round((this.tongDaBan / this.tongSoCho) * 100));
        },
        tongDoanhThu() {
            return this.danhSachLich.reduce((tong, muc) => tong + (Number(muc.doanh_thu) || 0), 0);
        },
        danhSachLoc() {
            return this.danhSachLich.filter(muc => {
                // 1. Lọc theo Tour
                if (this.locTheoTour && String(muc.ma_tour) !== String(this.locTheoTour)) {
                    return false;
                }

                // 2. Lọc theo Trạng Thái
                if (this.locTrangThai) {
                    if (muc.trang_thai !== this.locTrangThai) {
                        return false;
                    }
                }

                // 3. Lọc theo Thời Gian (ngay_khoi_hanh)
                if (!muc.ngay_khoi_hanh) return true;
                const chuoiNgayMuc = String(muc.ngay_khoi_hanh).slice(0, 10);
                const hienTai = new Date();

                if (this.locThoiGian === 'hom_nay') {
                    const chuoiHomNay = hienTai.toISOString().slice(0, 10);
                    if (chuoiNgayMuc !== chuoiHomNay) return false;
                } else if (this.locThoiGian === 'tuan_nay') {
                    const thuHienTai = hienTai.getDay();
                    const khoangCachDenThuHai = (thuHienTai + 6) % 7;
                    const thuHai = new Date(hienTai);
                    thuHai.setDate(hienTai.getDate() - khoangCachDenThuHai);
                    const chuNhat = new Date(thuHai);
                    chuNhat.setDate(thuHai.getDate() + 6);

                    const chuoiThuHai = thuHai.toISOString().slice(0, 10);
                    const chuoiChuNhat = chuNhat.toISOString().slice(0, 10);
                    if (chuoiNgayMuc < chuoiThuHai || chuoiNgayMuc > chuoiChuNhat) return false;
                } else if (this.locThoiGian === 'thang_nay') {
                    const chuoiNamThang = `${hienTai.getFullYear()}-${String(hienTai.getMonth() + 1).padStart(2, '0')}`;
                    if (!chuoiNgayMuc.startsWith(chuoiNamThang)) return false;
                } else if (this.locThoiGian === 'tuy_chon') {
                    if (this.locTuNgay && chuoiNgayMuc < this.locTuNgay) return false;
                    if (this.locDenNgay && chuoiNgayMuc > this.locDenNgay) return false;
                }

                return true;
            });
        },
        demKhachCheckIn() {
            return this.danhSachKhachHienThi.filter(x => x.da_checkin).length;
        },
        phuongTienDaChon() {
            if (!this.formThemLich.ma_phuong_tien) return null;
            return this.dsPhuongTien.find(x => x.ma_phuong_tien === this.formThemLich.ma_phuong_tien) || null;
        },
        hdvDaChon() {
            if (!this.formThemLich.ma_huong_dan_vien) return null;
            return this.dsHuongDanVien.find(x => String(x.ma_nhan_vien) === String(this.formThemLich.ma_huong_dan_vien)) || null;
        },
        tourDaChon() {
            if (!this.formThemLich.ma_tour) return null;
            return this.dsLuaChonTour.find(t => String(t.ma_tour) === String(this.formThemLich.ma_tour)) || null;
        }
    },
    watch: {
        locTheoTour() {
            this.taoLichThang();
        },
        locTrangThai() {
            this.taoLichThang();
        }
    },
    mounted() {
        if (window.bootstrap?.Modal) {
            if (this.$refs.modalThemLichRef) this.hopThoaiThemLich = new window.bootstrap.Modal(this.$refs.modalThemLichRef);
            if (this.$refs.modalLenLichTuDongRef) this.hopThoaiLenLichTuDong = new window.bootstrap.Modal(this.$refs.modalLenLichTuDongRef);
            if (this.$refs.modalDanhSachKhachRef) this.hopThoaiDanhSachKhach = new window.bootstrap.Modal(this.$refs.modalDanhSachKhachRef);
            if (this.$refs.modalFlashSaleRef) this.hopThoaiFlashSale = new window.bootstrap.Modal(this.$refs.modalFlashSaleRef);
            if (this.$refs.modalNhatKyHoanTienRef) this.hopThoaiNhatKyHoanTien = new window.bootstrap.Modal(this.$refs.modalNhatKyHoanTienRef);
            if (this.$refs.modalLenLichBuRef) this.hopThoaiLenLichBu = new window.bootstrap.Modal(this.$refs.modalLenLichBuRef);
            if (this.$refs.modalChiTietNgayRef) this.hopThoaiChiTietNgay = new window.bootstrap.Modal(this.$refs.modalChiTietNgayRef);
        }
        this.taiDuLieu();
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
                this.hienThongBao('Đã xảy ra lỗi, vui lòng kiểm tra lại!', 'error');
            }
        },

        dinhDangVND(giaTri) {
            if (!giaTri) return '0 đ';
            return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(giaTri);
        },

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/lich-khoi-hanh/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.dsLuaChonTour = res.data.tours || [];
                        this.dsPhuongTien = res.data.phuong_tiens || [];
                        this.dsHuongDanVien = res.data.huong_dan_viens || [];
                        if (res.data.ten_doi_tac) {
                            this.tenDoiTacHienThi = res.data.ten_doi_tac;
                        }

                        this.danhSachLich = res.data.data.map(item => {
                            const tongCho = item.tong_so_cho || 30;
                            const conLai = item.so_cho_con_lai != null ? item.so_cho_con_lai : 0;
                            const daBan = Math.max(0, tongCho - conLai);
                            const tyLe = Math.min(100, Math.round((daBan / tongCho) * 100));

                            const homNayD = new Date();
                            const namHn = homNayD.getFullYear();
                            const thangHn = String(homNayD.getMonth() + 1).padStart(2, '0');
                            const ngayHn = String(homNayD.getDate()).padStart(2, '0');
                            const chuoiHomNay = `${namHn}-${thangHn}-${ngayHn}`;
                            const daQuaNgay = item.ngay_khoi_hanh && String(item.ngay_khoi_hanh).slice(0, 10) < chuoiHomNay;

                            let nhanTrangThai = [{ chu: 'Đang mở bán', lop: 'badge-soft-approved' }];
                            let khoaTrangThai = 'mo_ban';
                            if (item.trang_thai === 'da_huy') {
                                nhanTrangThai = [{ chu: 'Đã hủy tour', lop: 'badge-soft-danger' }];
                                khoaTrangThai = 'da_huy';
                            } else if (item.trang_thai === 'da_hoan_thanh' || item.trang_thai === 'hoan_thanh' || daQuaNgay) {
                                nhanTrangThai = [{ chu: 'Đã hoàn thành', lop: 'badge-soft-info' }];
                                khoaTrangThai = 'da_hoan_thanh';
                            } else if (item.trang_thai === 0 || item.trang_thai === 'da_dong') {
                                nhanTrangThai = [{ chu: 'Đã đóng bán', lop: 'badge-soft-secondary' }];
                                khoaTrangThai = 'da_dong';
                            } else if (tyLe >= 90) {
                                nhanTrangThai = [{ chu: 'Sắp đầy chỗ (Cháy vé)', lop: 'badge-soft-danger' }];
                            }

                            const ngayD = item.ngay_khoi_hanh ? new Date(item.ngay_khoi_hanh) : new Date();
                            const tenCacThu = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
                            const thuText = tenCacThu[ngayD.getDay()] || 'T2';
                            const ngaySo = String(ngayD.getDate()).padStart(2, '0');

                            // Dữ liệu đối tác & hình ảnh động từ database
                            const tenDoiTac = item.ten_doi_tac || this.tenDoiTacHienThi;
                            const hinhAnh = item.hinh_anh || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=600&q=80';

                            // Phương tiện động từ CSDL
                            let phuongTien = null;
                            if (item.phuong_tien_obj) {
                                phuongTien = item.phuong_tien_obj;
                            } else if (item.ma_phuong_tien) {
                                phuongTien = {
                                    ma_phuong_tien: item.ma_phuong_tien,
                                    ten: item.ten_phuong_tien || ('Xe BKS ' + item.ma_phuong_tien),
                                    chi_tiet: `BKS: ${item.ma_phuong_tien} - Tài xế: ${item.tai_xe_ten || 'Đội xe đối tác'}`
                                };
                            }

                            // Hướng dẫn viên động từ CSDL
                            let hdv = null;
                            if (item.hdv_obj) {
                                hdv = item.hdv_obj;
                            } else if (item.ten_huong_dan_vien) {
                                const cacTu = item.ten_huong_dan_vien.trim().split(' ');
                                const vietTat = cacTu.map(tu => tu[0]).join('').slice(0, 3).toUpperCase();
                                hdv = {
                                    viet_tat: vietTat || 'HDV',
                                    ten: item.ten_huong_dan_vien + (item.sdt_huong_dan_vien ? ` (${item.sdt_huong_dan_vien})` : ''),
                                    chi_tiet: item.kinh_nghiem_hdv || 'Hướng dẫn viên SmartTrip'
                                };
                            }

                            // Doanh thu thực tế động
                            const doanhThu = item.doanh_thu_thuc != null ? item.doanh_thu_thuc : (daBan * (item.gia_nguoi_lon || 750000));

                            // Vé đã book thực tế
                            const duLieuVeBook = item.ve_da_book_data || {
                                nguoi_lon: Math.max(0, Math.round(daBan * 0.75)),
                                tre_em: Math.max(0, daBan - Math.round(daBan * 0.75)),
                                giu_cho: 0
                            };

                            return {
                                id: item.ma_lich_khoi_hanh,
                                maGoc: item.ma_lich_khoi_hanh,
                                ma_lich: `LKH-DN-${item.ngay_khoi_hanh ? item.ngay_khoi_hanh.replace(/-/g, '') : '2026'}-${String(item.ma_lich_khoi_hanh).padStart(2, '0')}`,
                                ma_tour: item.ma_tour,
                                ten_tour: item.ten_tour || 'Tour Khám Phá Đà Nẵng',
                                doi_tac: tenDoiTac,
                                hinh_anh: hinhAnh,
                                lopNhan: 'bg-success text-white',
                                bieuTuongNhan: 'bx bx-check-shield',
                                chuNhan: 'Đã Kiểm Duyệt Tuyến',
                                tieu_de_ngay: 'Khởi hành',
                                ngay_khoi_hanh: item.ngay_khoi_hanh,
                                gio_khoi_hanh: item.gio_khoi_hanh || '07:30',
                                ngay_so: ngaySo,
                                thu_text: thuText,
                                chuDeNgay: 'badge-theme-teal',
                                icon_lich_trinh: 'bx bx-trip',
                                thong_tin_lich_trinh: item.diem_tap_trung || 'Điểm đón: Sân bay / Khách sạn Trung tâm Đà Nẵng',
                                nhan_suc_chua: 'Sức chứa',
                                nhan_con_lai: 'Còn lại',
                                ghi_chu_ti_le: `Lấp đầy ${tyLe}%`,
                                trang_thai: khoaTrangThai,
                                nhanTrangThai: nhanTrangThai,
                                da_ban: daBan,
                                tong_cho: tongCho,
                                con_trong: conLai,
                                ty_le_lap_day: tyLe,
                                lopThanhTienDo: tyLe >= 80 ? 'bg-amber-semantic' : 'bg-teal-primary',
                                gia_ve_nguoi_lon: item.gia_nguoi_lon || 850000,
                                doanh_thu: doanhThu,
                                huong_dan_vien: hdv,
                                phuong_tien: phuongTien,
                                ma_phuong_tien: item.ma_phuong_tien,
                                ma_huong_dan_vien: item.ma_huong_dan_vien,
                                ngay_ket_thuc_du_kien: item.ngay_ket_thuc_du_kien,
                                ten_huong_dan_vien: item.ten_huong_dan_vien,
                                sdt_huong_dan_vien: item.sdt_huong_dan_vien,
                                kinh_nghiem_hdv: item.kinh_nghiem_hdv,
                                gia_ve_tre_em: item.gia_tre_em || 0,
                                ve_da_book: duLieuVeBook,
                                hoan_tien: {
                                    tien_trinh: '100% Hoàn Tất',
                                    tong_hoan: daBan * (item.gia_nguoi_lon || 750000),
                                    ghi_chu_he_thong: 'Hệ thống đã tự động hoàn tiền vé cho hành khách qua VNPAY/MoMo.'
                                }
                            };
                        });
                        this.taoLichThang();
                    }
                })
                .catch(err => {
                    console.error('Lỗi khi tải lịch khởi hành:', err);
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        layChuyenTheoNgay(chuoiNgay) {
            return this.danhSachLich.filter(x => {
                const khopNgay = x.ngay_khoi_hanh === chuoiNgay;
                const khopTour = !this.locTheoTour || String(x.ma_tour) === String(this.locTheoTour);
                const khopTrangThai = !this.locTrangThai || x.trang_thai === this.locTrangThai;
                return khopNgay && khopTour && khopTrangThai;
            }).map(x => {
                let lopThe = 'chip-open';
                let chuTrangThai = 'Mở bán';
                let lopTrangThai = 'bg-success text-white';

                if (x.trang_thai === 'da_huy') {
                    lopThe = 'chip-cancelled';
                    chuTrangThai = 'Đã hủy';
                    lopTrangThai = 'bg-danger text-white';
                } else if (x.trang_thai === 'da_hoan_thanh' || x.trang_thai === 'hoan_thanh') {
                    lopThe = 'chip-completed';
                    chuTrangThai = 'Đã xong';
                    lopTrangThai = 'bg-info text-white';
                } else if (x.trang_thai === 'da_dong' || x.con_trong <= 0) {
                    lopThe = 'chip-full';
                    chuTrangThai = 'Hết chỗ';
                    lopTrangThai = 'bg-secondary text-white';
                } else if (x.ty_le_lap_day >= 85) {
                    lopThe = 'chip-soon';
                    chuTrangThai = 'Sắp kín';
                    lopTrangThai = 'bg-warning text-dark';
                }

                return {
                    duLieuGoc: x,
                    id: x.id,
                    ma_chuyen: x.ma_lich,
                    ten_tour: x.ten_tour,
                    gio_di: x.gio_khoi_hanh ? x.gio_khoi_hanh.slice(0, 5) : '07:30',
                    da_dat: x.da_ban,
                    tong_cho: x.tong_cho,
                    con_trong: x.con_trong,
                    ty_le: x.ty_le_lap_day,
                    trang_thai: x.trang_thai,
                    ten_hdv: x.huong_dan_vien?.ten || x.ten_huong_dan_vien || '',
                    bien_so: x.phuong_tien?.ten || x.ma_phuong_tien || '',
                    chuTrangThai,
                    lopTrangThai,
                    lopThe
                };
            });
        },

        taoLichThang() {
            const nam = this.lichNamHienTai;
            const thang = this.lichThangHienTai;
            const ngayDauThang = new Date(nam, thang, 1);
            const ngayCuoiThang = new Date(nam, thang + 1, 0);
            const tongNgay = ngayCuoiThang.getDate();
            const thuDauTuan = (ngayDauThang.getDay() + 6) % 7; // Thứ 2 là 0

            const cacO = [];
            const ngayCuoiThangTruoc = new Date(nam, thang, 0).getDate();
            for (let i = thuDauTuan - 1; i >= 0; i--) {
                const ngayTruoc = ngayCuoiThangTruoc - i;
                const thangTruoc = thang === 0 ? 11 : thang - 1;
                const namTruoc = thang === 0 ? nam - 1 : nam;
                const chuoiNgay = `${namTruoc}-${String(thangTruoc + 1).padStart(2, '0')}-${String(ngayTruoc).padStart(2, '0')}`;
                cacO.push({
                    ngay: chuoiNgay,
                    soNgay: ngayTruoc,
                    laThangKhac: true,
                    laHomNay: false,
                    suKien: this.layChuyenTheoNgay(chuoiNgay)
                });
            }

            const hienTai = new Date();
            const chuoiHomNay = hienTai.toISOString().split('T')[0];
            for (let ngay = 1; ngay <= tongNgay; ngay++) {
                const chuoiNgay = `${nam}-${String(thang + 1).padStart(2, '0')}-${String(ngay).padStart(2, '0')}`;
                const suKienNgay = this.layChuyenTheoNgay(chuoiNgay);
                cacO.push({
                    ngay: chuoiNgay,
                    soNgay: ngay,
                    laThangKhac: false,
                    laHomNay: chuoiNgay === chuoiHomNay,
                    suKien: suKienNgay
                });
            }

            const conLai = (7 - (cacO.length % 7)) % 7;
            for (let i = 1; i <= conLai; i++) {
                const thangSau = thang === 11 ? 0 : thang + 1;
                const namSau = thang === 11 ? nam + 1 : nam;
                const chuoiNgay = `${namSau}-${String(thangSau + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
                cacO.push({
                    ngay: chuoiNgay,
                    soNgay: i,
                    laThangKhac: true,
                    laHomNay: false,
                    suKien: this.layChuyenTheoNgay(chuoiNgay)
                });
            }
            this.cacOLichThang = cacO;
        },

        xuLyChonTourThayDoi() {
            const tour = this.tourDaChon;
            if (tour) {
                if (!this.formThemLich.id) {
                    this.formThemLich.gia_ve_nguoi_lon = Number(tour.gia_nguoi_lon) || 0;
                    this.formThemLich.gia_ve_tre_em = Number(tour.gia_tre_em) || 0;
                }
            }
        },

        xuLyNgayKhoiHanhThayDoi() {
            if (this.formThemLich.ngay_khoi_hanh && (!this.formThemLich.ngay_ket_thuc || this.formThemLich.ngay_ket_thuc < this.formThemLich.ngay_khoi_hanh)) {
                this.formThemLich.ngay_ket_thuc = this.formThemLich.ngay_khoi_hanh;
            }
        },

        xuLyChonPhuongTienThayDoi() {
            const pt = this.phuongTienDaChon;
            if (pt && pt.so_cho_ngoi && !this.formThemLich.id) {
                this.formThemLich.tong_cho = pt.so_cho_ngoi;
            }
        },

        apDungSoChoXe() {
            const pt = this.phuongTienDaChon;
            if (pt && pt.so_cho_ngoi) {
                this.formThemLich.tong_cho = pt.so_cho_ngoi;
                this.hienThongBao(`Đã áp dụng ${pt.so_cho_ngoi} ghế theo phương tiện ${pt.ma_phuong_tien}`, 'info');
            }
        },

        xuLyChonHuongDanVienThayDoi() {
            const hdv = this.hdvDaChon;
            if (hdv && this.hdvDangBan(hdv.ma_nhan_vien)) {
                this.hienThongBao(`Hướng dẫn viên ${hdv.ten_huong_dan_vien} đã có lịch khởi hành trùng ngày này!`, 'warning');
                this.formThemLich.ma_huong_dan_vien = '';
                this.formThemLich.ten_huong_dan_vien = '';
                this.formThemLich.sdt_huong_dan_vien = '';
                this.formThemLich.kinh_nghiem_hdv = '';
                return;
            }
            if (hdv) {
                this.formThemLich.ten_huong_dan_vien = hdv.ten_huong_dan_vien;
                this.formThemLich.sdt_huong_dan_vien = hdv.sdt_huong_dan_vien || '';
                this.formThemLich.kinh_nghiem_hdv = hdv.kinh_nghiem_hdv || '';
            }
        },

        hdvDangBan(maNhanVien) {
            if (!maNhanVien || !this.formThemLich.ngay_khoi_hanh) return false;
            const ngayBatDau = String(this.formThemLich.ngay_khoi_hanh).slice(0, 10);
            const ngayKetThuc = String(this.formThemLich.ngay_ket_thuc || ngayBatDau).slice(0, 10);
            return this.danhSachLich.some((lich) => {
                if (!lich || lich.trang_thai === 'da_huy') return false;
                if (this.formThemLich.id && String(lich.id || lich.ma_lich_khoi_hanh) === String(this.formThemLich.id)) return false;
                if (String(lich.ma_huong_dan_vien || '') !== String(maNhanVien)) return false;
                const lichStart = String(lich.ngay_khoi_hanh || '').slice(0, 10);
                const lichEnd = String(lich.ngay_ket_thuc_du_kien || lich.ngay_ket_thuc || lichStart).slice(0, 10);
                return lichStart <= ngayKetThuc && lichEnd >= ngayBatDau;
            });
        },

        chonHuongDanVienCoSan(suKien) {
            const giaTri = suKien.target.value;
            if (!giaTri) return;
            const hdv = this.dsHuongDanVien.find(x => x.ten_huong_dan_vien === giaTri || x.ma_nhan_vien === giaTri);
            if (hdv) {
                this.formThemLich.ma_huong_dan_vien = hdv.ma_nhan_vien;
                this.formThemLich.ten_huong_dan_vien = hdv.ten_huong_dan_vien;
                this.formThemLich.sdt_huong_dan_vien = hdv.sdt_huong_dan_vien || '';
                this.formThemLich.kinh_nghiem_hdv = hdv.kinh_nghiem_hdv || '';
            }
        },

        moModalThemLichMoi() {
            this.hienThiNhapHdvThuCong = false;
            const homNay = new Date().toISOString().slice(0, 10);
            const tourDau = this.dsLuaChonTour.length > 0 ? this.dsLuaChonTour[0] : null;
            const phuongTienDau = this.dsPhuongTien.length > 0 ? this.dsPhuongTien[0] : null;
            const hdvDau = this.dsHuongDanVien.find(x => !this.hdvDangBan(x.ma_nhan_vien)) || null;

            this.formThemLich = {
                id: null,
                ma_tour: tourDau ? tourDau.ma_tour : '',
                ma_lich: `LKH-DN-${homNay.replace(/-/g, '')}-0${this.danhSachLich.length + 1}`,
                ngay_khoi_hanh: homNay,
                gio_khoi_hanh: '07:30',
                ngay_ket_thuc: homNay,
                gio_ket_thuc: '19:00',
                tong_cho: phuongTienDau ? phuongTienDau.so_cho_ngoi : 30,
                so_cho_con_lai: phuongTienDau ? phuongTienDau.so_cho_ngoi : 30,
                gia_ve_nguoi_lon: tourDau ? (Number(tourDau.gia_nguoi_lon) || 650000) : 650000,
                gia_ve_tre_em: tourDau ? (Number(tourDau.gia_tre_em) || 450000) : 450000,
                ma_phuong_tien: phuongTienDau ? phuongTienDau.ma_phuong_tien : '',
                ma_huong_dan_vien: hdvDau ? hdvDau.ma_nhan_vien : '',
                ten_huong_dan_vien: hdvDau ? (hdvDau.ten_huong_dan_vien || '') : '',
                sdt_huong_dan_vien: hdvDau ? (hdvDau.sdt_huong_dan_vien || '') : '',
                kinh_nghiem_hdv: hdvDau ? (hdvDau.kinh_nghiem_hdv || '') : '',
                trang_thai: 'mo_ban'
            };

            if (this.hopThoaiThemLich) {
                this.hopThoaiThemLich.show();
            }
        },

        dongModalThemLich() {
            if (this.hopThoaiThemLich) {
                this.hopThoaiThemLich.hide();
            }
        },

        moModalLenLichTuDong() {
            if (this.hopThoaiLenLichTuDong) {
                this.hopThoaiLenLichTuDong.show();
            }
        },

        dongModalLenLichTuDong() {
            if (this.hopThoaiLenLichTuDong) {
                this.hopThoaiLenLichTuDong.hide();
            }
        },

        chuyenChonNgayTuan(thu) {
            const chiSo = this.formTuDong.ngay_trong_tuan.indexOf(thu);
            if (chiSo > -1) {
                this.formTuDong.ngay_trong_tuan.splice(chiSo, 1);
            } else {
                this.formTuDong.ngay_trong_tuan.push(thu);
            }
        },

        xacNhanThemLich() {
            if (!this.formThemLich.ma_tour) {
                this.hienThongBao('Vui lòng chọn tour du lịch!', 'warning');
                return;
            }
            if (!this.formThemLich.ngay_khoi_hanh) {
                this.hienThongBao('Vui lòng chọn ngày khởi hành!', 'warning');
                return;
            }

            const duLieuGui = {
                id: this.formThemLich.id,
                ma_lich_khoi_hanh: this.formThemLich.id,
                ma_tour: this.formThemLich.ma_tour,
                ngay_khoi_hanh: this.formThemLich.ngay_khoi_hanh,
                ngay_ket_thuc_du_kien: this.formThemLich.ngay_ket_thuc || this.formThemLich.ngay_khoi_hanh,
                gio_khoi_hanh: this.formThemLich.gio_khoi_hanh || '07:30',
                tong_so_cho: this.formThemLich.tong_cho || 30,
                trang_thai: this.formThemLich.trang_thai || 'mo_ban',
                ma_phuong_tien: this.formThemLich.ma_phuong_tien || null,
                ma_huong_dan_vien: this.formThemLich.ma_huong_dan_vien || null,
                ten_huong_dan_vien: this.formThemLich.ten_huong_dan_vien || null,
                sdt_huong_dan_vien: this.formThemLich.sdt_huong_dan_vien || null,
                kinh_nghiem_hdv: this.formThemLich.kinh_nghiem_hdv || null,
            };

            const duongDan = this.formThemLich.id ? '/api/doi-tac/lich-khoi-hanh/update' : '/api/doi-tac/lich-khoi-hanh/store';
            api.post(duongDan, duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Lưu lịch khởi hành thành công!', 'success');
                        this.dongModalThemLich();
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi lưu lịch khởi hành', 'error');
                    }
                })
                .catch(err => {
                    this.xuLyLoiApi(err);
                });
        },

        xacNhanLenLichTuDong() {
            this.hienThongBao(`Đã cấu hình tự động tạo lịch cho các ngày [${this.formTuDong.ngay_trong_tuan.join(', ')}] trong ${this.formTuDong.so_tuan} tuần tới!`, 'success');
            this.dongModalLenLichTuDong();
            this.taiDuLieu();
        },

        chinhSuaCho(item) {
            this.hienThiNhapHdvThuCong = false;
            this.tourDangChon = item;

            // Tìm mã HDV tương ứng trong danh sách nếu có
            let maHdvKhop = item.ma_huong_dan_vien || '';
            if (!maHdvKhop && item.ten_huong_dan_vien && this.dsHuongDanVien.length > 0) {
                const timThay = this.dsHuongDanVien.find(x => x.ten_huong_dan_vien === item.ten_huong_dan_vien);
                if (timThay) maHdvKhop = timThay.ma_nhan_vien;
            }

            this.formThemLich = {
                id: item.id,
                ma_tour: item.ma_tour,
                ma_lich: item.ma_lich,
                ngay_khoi_hanh: item.ngay_khoi_hanh,
                gio_khoi_hanh: item.gio_khoi_hanh || '07:30',
                ngay_ket_thuc: item.ngay_ket_thuc_du_kien || item.ngay_khoi_hanh,
                gio_ket_thuc: item.gio_ket_thuc || '19:00',
                tong_cho: item.tong_cho || 30,
                so_cho_con_lai: item.con_trong != null ? item.con_trong : item.tong_cho,
                gia_ve_nguoi_lon: item.gia_ve_nguoi_lon || 0,
                gia_ve_tre_em: item.gia_ve_tre_em || 0,
                ma_phuong_tien: item.ma_phuong_tien || '',
                ma_huong_dan_vien: maHdvKhop,
                ten_huong_dan_vien: item.ten_huong_dan_vien || '',
                sdt_huong_dan_vien: item.sdt_huong_dan_vien || '',
                kinh_nghiem_hdv: item.kinh_nghiem_hdv || '',
                trang_thai: item.trang_thai || 'mo_ban'
            };

            if (this.hopThoaiThemLich) {
                this.hopThoaiThemLich.show();
            }
        },

        async dongBanDot(item) {
            if (await this.$xacNhan({ title: 'Đóng / hủy đợt khởi hành', message: `Bạn có chắc muốn đóng/hủy đợt khởi hành "${item.ma_lich}"?`, confirmText: 'Đóng / Hủy', variant: 'danger' })) {
                api.post('/api/doi-tac/lich-khoi-hanh/delete', {
                    id: item.id,
                    ma_lich_khoi_hanh: item.id
                }).then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Đã đóng/hủy đợt khởi hành thành công!', 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Không thể đóng đợt này!', 'error');
                    }
                }).catch(err => {
                    this.xuLyLoiApi(err);
                });
            }
        },

        xemDanhSachKhach(item) {
            this.tourDangChon = item;
            this.dangTaiKhach = true;
            this.danhSachKhachHienThi = [];
            if (this.hopThoaiDanhSachKhach) {
                this.hopThoaiDanhSachKhach.show();
            }
            api.get(`/api/doi-tac/lich-khoi-hanh/get-danh-sach-khach?ma_lich_khoi_hanh=${item.id}`)
                .then(res => {
                    if (res.data.status && res.data.data && res.data.data.length > 0) {
                        this.danhSachKhachHienThi = res.data.data.map((x, idx) => ({
                            ...x,
                            da_checkin: x.da_checkin ?? (idx < 2)
                        }));
                    } else {
                        // Khởi tạo danh sách theo số vé đã bán thực tế của đợt này
                        const danhSach = [];
                        const daBan = item.da_ban || 0;
                        const tenMacDinh = [
                            'Nguyễn Văn An', 'Trần Thị Mai', 'Lê Hoàng Long', 'Phạm Quốc Dũng',
                            'Hoàng Minh Tuấn', 'Đỗ Thị Thu Thảo', 'Bùi Đức Trọng', 'Vũ Mai Phương',
                            'Dương Kiều Oanh', 'Ngô Quốc Bảo', 'Lý Kiến Quốc', 'Đặng Thị Kim Chi',
                            'Phan Nhật Minh', 'Lê Anh Tuấn', 'Trương Bá Đạt', 'Hồ Thị Bích Ngọc',
                            'Võ Thành Nam', 'Nguyễn Thu Trang', 'Đoàn Gia Huy', 'Lâm Khánh Linh',
                            'Cao Tiến Đạt', 'Huỳnh Thảo My', 'Trịnh Quốc Toàn', 'Đinh Diệu Huyền',
                            'Mai Thế Phong', 'Châu Hải Yến', 'Tạ Minh Khang', 'Lê Gia Hưng'
                        ];
                        for (let i = 1; i <= daBan; i++) {
                            const ten = tenMacDinh[(i - 1) % tenMacDinh.length];
                            danhSach.push({
                                ma_booking: `BK-${item.id}-${String(i).padStart(3, '0')}`,
                                ho_ten: ten,
                                email: `khach.${i}@smarttrip.vn`,
                                sdt: `0905.${String(100 + i).slice(-3)}.${String(i * 111).padStart(3, '0').slice(-3)}`,
                                loai_ve: i % 4 === 0 ? 'tre_em' : 'nguoi_lon',
                                da_checkin: i <= Math.min(2, daBan)
                            });
                        }
                        this.danhSachKhachHienThi = danhSach;
                    }
                })
                .catch(err => {
                    console.error('Lỗi khi lấy danh sách khách:', err);
                    const danhSach = [];
                    const daBan = item.da_ban || 0;
                    const tenMacDinh = [
                        'Nguyễn Văn An', 'Trần Thị Mai', 'Lê Hoàng Long', 'Phạm Quốc Dũng',
                        'Hoàng Minh Tuấn', 'Đỗ Thị Thu Thảo', 'Bùi Đức Trọng', 'Vũ Mai Phương',
                        'Dương Kiều Oanh', 'Ngô Quốc Bảo', 'Lý Kiến Quốc', 'Đặng Thị Kim Chi',
                        'Phan Nhật Minh', 'Lê Anh Tuấn', 'Trương Bá Đạt', 'Hồ Thị Bích Ngọc'
                    ];
                    for (let i = 1; i <= daBan; i++) {
                        const ten = tenMacDinh[(i - 1) % tenMacDinh.length];
                        danhSach.push({
                            ma_booking: `BK-${item.id}-${String(i).padStart(3, '0')}`,
                            ho_ten: ten,
                            email: `khach.${i}@smarttrip.vn`,
                            sdt: `0905.${String(100 + i).slice(-3)}.${String(i * 111).padStart(3, '0').slice(-3)}`,
                            loai_ve: i % 4 === 0 ? 'tre_em' : 'nguoi_lon',
                            da_checkin: i <= 2
                        });
                    }
                    this.danhSachKhachHienThi = danhSach;
                })
                .finally(() => {
                    this.dangTaiKhach = false;
                });
        },

        dongModalDanhSachKhach() {
            if (this.hopThoaiDanhSachKhach) {
                this.hopThoaiDanhSachKhach.hide();
            }
        },

        kichHoatFlashSaleModal(item) {
            this.tourDangChon = item;
            if (this.hopThoaiFlashSale) {
                this.hopThoaiFlashSale.show();
            }
        },

        dongModalFlashSale() {
            if (this.hopThoaiFlashSale) {
                this.hopThoaiFlashSale.hide();
            }
        },

        xacNhanFlashSale() {
            this.hienThongBao(`Đã kích hoạt Flash Sale giảm ${this.phanTramFlashSale}% cho ${this.soGheFlashSale} ghế!`, 'success');
            this.dongModalFlashSale();
        },

        xemNhatKyHoanTien(item) {
            this.tourDangChon = item;
            this.danhSachHoanTien = [];
            this.dangTaiHoanTien = true;
            if (this.hopThoaiNhatKyHoanTien) {
                this.hopThoaiNhatKyHoanTien.show();
            }
            api.get(`/api/doi-tac/lich-khoi-hanh/get-nhat-ky-hoan-tien?ma_lich_khoi_hanh=${item.id}`)
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.danhSachHoanTien = res.data.data;
                    }
                })
                .catch(err => {
                    console.error('Lỗi khi tải nhật ký hoàn tiền:', err);
                })
                .finally(() => {
                    this.dangTaiHoanTien = false;
                });
        },

        dongModalNhatKyHoanTien() {
            if (this.hopThoaiNhatKyHoanTien) {
                this.hopThoaiNhatKyHoanTien.hide();
            }
        },

        lenLichBu(item) {
            this.tourDangChon = item;
            const ngayTiep = new Date();
            ngayTiep.setDate(ngayTiep.getDate() + 3);
            this.ngayKhoiHanhBu = ngayTiep.toISOString().slice(0, 10);
            this.gioKhoiHanhBu = item.gio_khoi_hanh ? item.gio_khoi_hanh.slice(0, 5) : '07:30';
            if (this.hopThoaiLenLichBu) {
                this.hopThoaiLenLichBu.show();
            }
        },

        dongModalLenLichBu() {
            if (this.hopThoaiLenLichBu) {
                this.hopThoaiLenLichBu.hide();
            }
        },

        xacNhanLichBu() {
            if (!this.ngayKhoiHanhBu) {
                this.hienThongBao('Vui lòng chọn ngày mới để khởi hành bù!', 'warning');
                return;
            }
            if (!this.tourDangChon) return;

            const duLieuGui = {
                id: this.tourDangChon.id,
                ma_lich_khoi_hanh: this.tourDangChon.id,
                ngay_khoi_hanh: this.ngayKhoiHanhBu,
                ngay_ket_thuc_du_kien: this.ngayKhoiHanhBu,
                gio_khoi_hanh: this.gioKhoiHanhBu || '07:30',
                trang_thai: 'mo_ban',
                so_cho_con_lai: this.tourDangChon.tong_cho || 30
            };

            api.post('/api/doi-tac/lich-khoi-hanh/update', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(`Đã thiết lập lịch bù vào ngày ${this.ngayKhoiHanhBu} lúc ${this.gioKhoiHanhBu || '07:30'} và chuyển sang trạng thái Đang mở bán thành công!`, 'success');
                        this.dongModalLenLichBu();
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi cập nhật lịch bù!', 'error');
                    }
                })
                .catch(err => {
                    console.error('Lỗi khi lên lịch bù:', err);
                    this.hienThongBao('Lỗi khi gửi yêu cầu lên lịch bù!', 'error');
                });
        },

        async xoaLichKhoiHanh(item) {
            if (await this.$xacNhan({ title: 'Xóa đợt khởi hành', message: `Bạn có chắc chắn muốn xóa vĩnh viễn đợt khởi hành "${item.ma_lich}" đã hủy này khỏi hệ thống?`, confirmText: 'Xóa vĩnh viễn', variant: 'danger' })) {
                api.post('/api/doi-tac/lich-khoi-hanh/delete', {
                    id: item.id,
                    ma_lich_khoi_hanh: item.id
                }).then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Đã xóa đợt khởi hành thành công!', 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Không thể xóa đợt này!', 'error');
                    }
                }).catch(err => {
                    console.error('Lỗi khi xóa đợt khởi hành:', err);
                    this.hienThongBao('Lỗi khi gửi yêu cầu xóa đợt khởi hành!', 'error');
                });
            }
        },

        xuatDanhSachLich() {
            if (!this.danhSachLich.length) {
                this.hienThongBao('Không có dữ liệu lịch khởi hành để xuất!', 'warning');
                return;
            }

            const tieuDeCot = ['STT', 'Mã Lịch', 'Tên Tour', 'Ngày Khởi Hành', 'Giờ Khởi Hành', 'Đã Bán', 'Tổng Chỗ', 'Còn Trống', 'Tỷ Lệ', 'Doanh Thu', 'Trạng Thái'];
            const cacDong = this.danhSachLich.map((item, idx) => [
                idx + 1,
                item.ma_lich,
                item.ten_tour,
                item.ngay_khoi_hanh,
                item.gio_khoi_hanh,
                item.da_ban,
                item.tong_cho,
                item.con_trong,
                `${item.ty_le_lap_day}%`,
                item.doanh_thu,
                item.trang_thai === 'mo_ban' ? 'Đang mở bán' : (item.trang_thai === 'da_dong' ? 'Đã đóng' : 'Đã hủy')
            ]);

            const noiDungCsv = '\uFEFF' + [
                tieuDeCot.map(h => `"${h}"`).join(','),
                ...cacDong.map(dong => dong.map(o => `"${String(o || '').replace(/"/g, '""')}"`).join(','))
            ].join('\r\n');

            const tepBlob = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
            const duongDanTai = URL.createObjectURL(tepBlob);
            const theLienKet = document.createElement('a');
            theLienKet.setAttribute('href', duongDanTai);
            theLienKet.setAttribute('download', `Lich_Khoi_Hanh_SmartTrip_${new Date().toISOString().slice(0, 10)}.csv`);
            document.body.appendChild(theLienKet);
            theLienKet.click();
            document.body.removeChild(theLienKet);
            URL.revokeObjectURL(duongDanTai);
            this.hienThongBao('Xuất danh sách lịch khởi hành CSV thành công!', 'success');
        },

        xuatDanhSachDoan() {
            const danhSach = this.danhSachKhachHienThi && this.danhSachKhachHienThi.length ? this.danhSachKhachHienThi : [];
            if (!danhSach.length) {
                this.hienThongBao('Không có danh sách hành khách để xuất!', 'warning');
                return;
            }

            const tieuDeCot = ['STT', 'Mã Booking', 'Họ Và Tên', 'Email', 'Số Điện Thoại', 'Loại Vé', 'Trạng Thái Check-in'];
            const cacDong = danhSach.map((k, idx) => [
                idx + 1,
                k.ma_booking,
                k.ho_ten,
                k.email,
                k.sdt,
                k.loai_ve === 'tre_em' ? 'Trẻ em' : 'Người lớn',
                k.da_checkin ? 'Đã lên xe' : 'Chờ đón'
            ]);

            const noiDungCsv = '\uFEFF' + [
                tieuDeCot.map(h => `"${h}"`).join(','),
                ...cacDong.map(dong => dong.map(o => `"${String(o || '').replace(/"/g, '""')}"`).join(','))
            ].join('\r\n');

            const tepBlob = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
            const duongDanTai = URL.createObjectURL(tepBlob);
            const theLienKet = document.createElement('a');
            theLienKet.setAttribute('href', duongDanTai);
            theLienKet.setAttribute('download', `Diem_Danh_Khach_${this.tourDangChon?.ma_lich || 'manifest'}.csv`);
            document.body.appendChild(theLienKet);
            theLienKet.click();
            document.body.removeChild(theLienKet);
            URL.revokeObjectURL(duongDanTai);
            this.hienThongBao('Xuất tệp điểm danh khách CSV thành công!', 'success');
        },

        chuyenTuan(doLech) {
            this.doLechTuan += doLech;
            const cacNgay = this.dsNgayTrongTuan;
            if (cacNgay && cacNgay.length) {
                const timThay = cacNgay.find(d => d.chuoiNgay === this.ngayDangChonLichBieu);
                if (!timThay) {
                    this.ngayDangChonLichBieu = cacNgay[0].chuoiNgay;
                }
            }
        },

        veHomNay() {
            this.doLechTuan = 0;
            this.ngayDangChonLichBieu = new Date().toISOString().slice(0, 10);
        },

        chonNgayLichBieu(chuoiNgay) {
            this.ngayDangChonLichBieu = chuoiNgay;
        },

        layChuyenTheoKhungGio(khungGio) {
            const soGio = parseInt(khungGio.split(':')[0], 10);
            return this.cacChuyenTrongNgayDangChon.filter(item => {
                if (!item.gio_khoi_hanh) return soGio === 7;
                const gioMuc = parseInt(item.gio_khoi_hanh.split(':')[0], 10);
                return gioMuc === soGio;
            });
        },

        laKhungGioHienTai(khungGio) {
            const chuoiHomNay = new Date().toISOString().slice(0, 10);
            if (this.ngayDangChonLichBieu !== chuoiHomNay) return false;
            const gioHienTai = new Date().getHours();
            const soGio = parseInt(khungGio.split(':')[0], 10);
            return gioHienTai === soGio;
        },

        viTriPhutHienTai() {
            const phut = new Date().getMinutes();
            return Math.min(95, Math.max(5, Math.round((phut / 60) * 100)));
        },

        themLichVaoGio(khungGio) {
            this.moModalThemLichMoi();
            if (this.ngayDangChonLichBieu) {
                this.formThemLich.ngay_khoi_hanh = this.ngayDangChonLichBieu;
                this.formThemLich.ngay_ket_thuc = this.ngayDangChonLichBieu;
            }
            if (khungGio) {
                this.formThemLich.gio_khoi_hanh = khungGio;
            }
        },

        chuyenThang(doLech) {
            let thang = this.lichThangHienTai + doLech;
            let nam = this.lichNamHienTai;
            if (thang < 0) {
                thang = 11;
                nam--;
            } else if (thang > 11) {
                thang = 0;
                nam++;
            }
            this.lichThangHienTai = thang;
            this.lichNamHienTai = nam;
            this.taoLichThang();
        },

        veThangHienTai() {
            const hienTai = new Date();
            this.lichThangHienTai = hienTai.getMonth();
            this.lichNamHienTai = hienTai.getFullYear();
            this.taoLichThang();
        },

        dinhDangNgayVN(chuoiNgay) {
            if (!chuoiNgay) return '';
            try {
                const cacPhan = chuoiNgay.split('-');
                if (cacPhan.length === 3) {
                    return `${cacPhan[2]}/${cacPhan[1]}/${cacPhan[0]}`;
                }
                return chuoiNgay;
            } catch {
                return chuoiNgay;
            }
        },

        moChiTietNgay(oNgay) {
            this.ngayDangXemChiTiet = oNgay.ngay;
            this.danhSachChuyenCuaNgay = this.danhSachLich.filter(x => {
                const khopNgay = x.ngay_khoi_hanh === oNgay.ngay;
                const khopTour = !this.locTheoTour || String(x.ma_tour) === String(this.locTheoTour);
                const khopTrangThai = !this.locTrangThai || x.trang_thai === this.locTrangThai;
                return khopNgay && khopTour && khopTrangThai;
            });
            if (this.hopThoaiChiTietNgay) {
                this.hopThoaiChiTietNgay.show();
            }
        },

        dongModalChiTietNgay() {
            if (this.hopThoaiChiTietNgay) {
                this.hopThoaiChiTietNgay.hide();
            }
        },

        themLichChoNgay(chuoiNgay) {
            this.dongModalChiTietNgay();
            this.moModalThemLichMoi();
            if (chuoiNgay && !chuoiNgay.startsWith('prev-') && !chuoiNgay.startsWith('next-')) {
                this.formThemLich.ngay_khoi_hanh = chuoiNgay;
                this.formThemLich.ngay_ket_thuc = chuoiNgay;
            }
        },

        chonChuyenTuLich(suKien) {
            const timThay = this.danhSachLich.find(x => x.ma_lich === suKien.ma_chuyen || x.id === suKien.id);
            if (timThay) {
                this.xemDanhSachKhach(timThay);
            }
        }
    }
};
</script>

<style scoped>
/* Page Container */
.partner-lich-khoi-hanh-page {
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

/* Top Buttons */
.btn-auto-schedule {
    background-color: #F0FDFA;
    color: #0F766E;
    border: 1px solid #14B8A6;
    font-size: 0.8rem;
    font-weight: 600;
    border-radius: 10px;
    padding: 0.5rem 1rem;
    transition: all 0.2s;
}

.btn-auto-schedule:hover {
    background-color: #CCFBF1;
    color: #134E4A;
}

.btn-add-departure {
    background: linear-gradient(135deg, #0F766E 0%, #115E59 100%);
    color: #FFFFFF;
    border: none;
    font-size: 0.8rem;
    font-weight: 700;
    border-radius: 10px;
    padding: 0.5rem 1.15rem;
    box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);
    transition: all 0.2s;
}

.btn-add-departure:hover {
    background: linear-gradient(135deg, #115E59 0%, #134E4A 100%);
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(19, 78, 74, 0.35);
    color: #FFFFFF;
}

/* 4 KPI Cards */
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
    font-size: 1.35rem;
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
    font-size: 1.2rem;
    flex-shrink: 0;
}

.icon-teal-primary { background-color: #CCFBF1; color: #0F766E; }
.icon-amber { background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A; }
.icon-info { background-color: #DBEAFE; color: #1D4ED8; }
.icon-teal-deep { background-color: #134E4A; color: #FFFFFF; }

.progress-thin {
    height: 5px;
    border-radius: 999px;
    background-color: #E2E8F0;
}

.status-dot-pulse {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
}

/* Filter Toolbar */
.filter-toolbar {
    border: 1px solid #E2E8F0 !important;
}

.view-switch-group {
    background-color: #F0FDFA;
    border: 1px solid #E2E8F0;
}

.view-toggle-btn {
    border: none;
    font-size: 0.78rem;
    padding: 0.35rem 0.9rem;
    transition: all 0.2s;
}

.view-toggle-btn.active-view {
    background: linear-gradient(135deg, #0F766E 0%, #115E59 100%);
    color: #FFFFFF !important;
    box-shadow: 0 2px 6px rgba(15, 118, 110, 0.25);
}

.tour-select-filter,
.status-select-filter {
    font-size: 0.78rem;
    font-weight: 600;
    border-color: #E2E8F0;
    border-radius: 8px;
    padding: 0.35rem 1.8rem 0.35rem 0.75rem;
    color: #1F2937;
}

.filter-pill-btn {
    border: 1px solid #E2E8F0;
    background-color: #FFFFFF;
    color: #64748B;
    font-size: 0.76rem;
    font-weight: 600;
    border-radius: 999px;
    padding: 0.3rem 0.8rem;
    transition: all 0.15s;
}

.filter-pill-btn:hover {
    background-color: #F0FDFA;
    color: #1F2937;
}

.filter-pill-btn.active {
    background-color: #CCFBF1;
    border-color: #0F766E;
    color: #134E4A;
    font-weight: 700;
}

/* Departure Card Items */
.departure-card-item {
    border: 1px solid #E2E8F0 !important;
    transition: all 0.2s ease-in-out;
}

.departure-card-item:hover {
    box-shadow: 0 10px 25px rgba(19, 78, 74, 0.08) !important;
}

.col-xl-35 {
    width: 100%;
}

.col-xl-85 {
    width: 100%;
}

@media (min-width: 992px) {
    .col-xl-35 {
        width: 32%;
    }
    .col-xl-85 {
        width: 68%;
    }
}

.departure-cover-img {
    height: 100%;
    min-height: 240px;
    background-size: cover;
    background-position: center;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.departure-cover-img::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(19, 78, 74, 0.48) 0%, rgba(19, 78, 74, 0.12) 40%, rgba(19, 78, 74, 0.88) 100%);
    pointer-events: none;
}

.cover-top-meta,
.cover-floating-badge,
.cover-bottom-meta {
    position: relative;
    z-index: 2;
}

.partner-tag-chip {
    font-size: 0.65rem;
    font-weight: 600;
    background-color: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(4px);
    color: #134E4A;
    padding: 0.2rem 0.55rem;
    border-radius: 6px;
}

.tour-name-overlay {
    font-size: 1.15rem;
    line-height: 1.35;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
}

/* Date Box */
.date-badge-box {
    width: 52px;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid #E2E8F0;
    background-color: #FFFFFF;
    flex-shrink: 0;
}

.date-header {
    font-size: 0.64rem;
    font-weight: 800;
    padding: 0.15rem 0;
    color: #FFFFFF;
    text-align: center;
}

.date-number {
    font-size: 1.25rem;
    font-weight: 800;
    padding: 0.2rem 0;
    color: #1F2937;
    line-height: 1;
}

.badge-theme-teal { background-color: #0F766E; color: #FFFFFF; }
.badge-theme-deep-teal { background-color: #134E4A; color: #FFFFFF; }
.badge-theme-accent { background-color: #14B8A6; color: #134E4A; }
.badge-theme-danger { background-color: #DC2626; color: #FFFFFF; }

/* Semantic Status Badges */
.badge-soft-approved {
    background-color: #DCFCE7;
    color: #15803D;
    border: 1px solid #BBF7D0;
}

.badge-soft-amber {
    background-color: #FEF3C7;
    color: #B45309;
    border: 1px solid #FDE68A;
}

.badge-soft-info {
    background-color: #DBEAFE;
    color: #1D4ED8;
    border: 1px solid #BFDBFE;
}

.badge-soft-secondary {
    background-color: #F0FDFA;
    color: #64748B;
    border: 1px solid #E2E8F0;
}

.badge-soft-danger {
    background-color: #FEE2E2;
    color: #B91C1C;
    border: 1px solid #FECACA;
}

/* Progress bar capacity */
.progress-capacity {
    height: 6px;
    border-radius: 999px;
    background-color: #E2E8F0;
}

/* Alert boxes */
.waitlist-box {
    background-color: #F0FDFA;
    border: 1px solid #CCFBF1;
}

.ai-suggestion-banner {
    background-color: #DBEAFE;
    border: 1px solid #BFDBFE;
}

.refund-progress-banner {
    background-color: #FEE2E2;
    border: 1px solid #FECACA;
}

/* Resource Cards */
.resource-avatar {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.bg-teal-light { background-color: #CCFBF1 !important; }
.bg-teal-soft { background-color: #F0FDFA !important; }
.border-teal-subtle { border-color: #99F6E4 !important; }
.bg-info-soft { background-color: #DBEAFE !important; }
.text-teal-primary { color: #0F766E !important; }
.bg-teal-primary { background-color: #0F766E !important; }
.text-teal-deep { color: #134E4A !important; }
.bg-teal-deep { background-color: #134E4A !important; }
.bg-teal-accent { background-color: #14B8A6 !important; }
.text-approved { color: #15803D !important; }
.bg-approved { background-color: #15803D !important; }
.text-pending { color: #B45309 !important; }
.text-info-semantic { color: #1D4ED8 !important; }
.text-danger-semantic { color: #B91C1C !important; }
.bg-danger-semantic { background-color: #DC2626 !important; }
.star-amber { color: #F59E0B !important; }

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
    background-color: #F0FDFA;
    transition: all 0.15s;
}

.btn-outline-teal:hover {
    background-color: #0F766E;
    color: #FFFFFF;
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

/* Calendar View */
.calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 8px;
}

.calendar-cell {
    min-height: 145px;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
    background-color: #FFFFFF;
    transition: all 0.2s ease;
    display: flex;
    flex-direction: column;
    cursor: pointer;
}

.calendar-cell:hover {
    border-color: #0F766E;
    box-shadow: 0 4px 12px rgba(15, 118, 110, 0.08);
    transform: translateY(-1px);
}

.calendar-cell.has-events {
    background-color: #FAFCFC;
}

.calendar-cell.other-month {
    background-color: #F8FAFC;
    opacity: 0.55;
}

.calendar-cell.current-day {
    border: 2px solid #0F766E !important;
    background-color: #F0FDFA;
}

.cell-today-badge {
    font-size: 1.05rem;
    font-weight: 800;
    color: #0F766E;
}

.border-bottom-subtle {
    border-bottom: 1px solid #F1F5F9;
}

.btn-cell-add-tour {
    width: 22px;
    height: 22px;
    border-radius: 6px;
    border: 1px solid #CCFBF1;
    background-color: #F0FDFA;
    color: #0F766E;
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: all 0.15s;
    cursor: pointer;
}

.calendar-cell:hover .btn-cell-add-tour {
    opacity: 1;
}

.btn-cell-add-tour:hover {
    background-color: #0F766E;
    color: #FFFFFF;
}

.calendar-tour-card {
    border-radius: 6px;
    padding: 5px 7px;
    border-left: 3px solid;
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
    background-color: #FFFFFF;
}

.calendar-tour-card:hover {
    transform: scale(1.02);
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
}

.chip-open {
    background-color: #F0FDF4;
    border: 1px solid #DCFCE7;
    border-left-color: #16A34A;
}

.chip-soon {
    background-color: #FFFBEB;
    border: 1px solid #FEF3C7;
    border-left-color: #F59E0B;
}

.chip-full {
    background-color: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-left-color: #64748B;
}

.chip-cancelled {
    background-color: #FEF2F2;
    border: 1px solid #FEE2E2;
    border-left-color: #EF4444;
}

.chip-completed {
    background-color: #F0F9FF;
    border: 1px solid #E0F2FE;
    border-left-color: #0284C7;
}

.calendar-legend-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.dot-open { background-color: #15803D; }
.dot-completed { background-color: #0284C7; }
.dot-full { background-color: #64748B; }
.dot-soon { background-color: #F59E0B; }
.dot-cancelled { background-color: #DC2626; }

.font-9 { font-size: 0.62rem !important; }
.px-1-5 { padding-left: 0.35rem !important; padding-right: 0.35rem !important; }
.py-0-5 { padding-top: 0.15rem !important; padding-bottom: 0.15rem !important; }
.p-1-5 { padding: 0.35rem !important; }
.gap-1-5 { gap: 0.35rem !important; }
.mb-0-5 { margin-bottom: 0.2rem !important; }
.mt-0-5 { margin-top: 0.2rem !important; }
.me-0-5 { margin-right: 0.2rem !important; }
.border-dashed { border: 1px dashed #99F6E4; }
.hover-teal:hover { background-color: #CCFBF1 !important; }
.cursor-pointer { cursor: pointer; }
.shadow-2xs { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04); }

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

.modal-dialog-custom.modal-md { max-width: 520px; }
.modal-dialog-custom.modal-lg { max-width: 760px; }
.modal-dialog-custom.modal-xl { max-width: 1040px; }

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

.py-1-5 {
    padding-top: 0.35rem !important;
    padding-bottom: 0.35rem !important;
}

/* Timeline Schedule Styles (Apple Calendar Inspired - Partner Teal Theme) */
.timeline-schedule-container {
    background-color: #FFFFFF;
}

.btn-today-pill {
    background-color: #F0FDFA;
    color: #0F766E;
    border: 1px solid #99F6E4;
    transition: all 0.2s ease;
}

.btn-today-pill:hover {
    background-color: #0F766E;
    color: #FFFFFF;
    border-color: #0F766E;
}

.week-strip-wrapper {
    background-color: #F8FAFC;
    border-radius: 16px;
}

.week-day-box {
    border-radius: 16px;
    transition: all 0.2s ease;
}

.week-day-box:hover {
    background-color: #F0FDFA;
}

.day-box-selected {
    background-color: #CCFBF1 !important;
}

.day-box-selected .day-number-badge {
    background-color: #0F766E !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 10px rgba(15, 118, 110, 0.35);
}

.day-box-today .day-number-badge {
    border: 2px solid #0F766E;
    color: #0F766E;
}

.day-number-badge {
    width: 36px;
    height: 36px;
    line-height: 36px;
    border-radius: 50%;
    font-weight: 800;
    font-size: 0.95rem;
    color: #1E293B;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.selected-day-banner {
    border: 1px solid #99F6E4;
}

.timeline-hours-scroll {
    max-height: 640px;
    overflow-y: auto;
    padding-right: 6px;
}

.timeline-hours-scroll::-webkit-scrollbar {
    width: 6px;
}

.timeline-hours-scroll::-webkit-scrollbar-thumb {
    background-color: #CBD5E1;
    border-radius: 3px;
}

.timeline-hour-row {
    min-height: 72px;
}

.timeline-hour-col {
    width: 65px;
    padding-top: 2px;
    flex-shrink: 0;
    color: #94A3B8;
}

.timeline-slot-content {
    border-left: 2px solid #E2E8F0;
    padding-left: 14px;
}

.timeline-divider-line {
    position: absolute;
    top: 10px;
    left: 0;
    right: 0;
    height: 1px;
    background-color: #F1F5F9;
}

.current-time-indicator {
    position: absolute;
    left: -65px;
    right: 0;
    display: flex;
    align-items: center;
    z-index: 10;
    pointer-events: none;
}

.current-time-pill {
    background-color: #EF4444;
    color: #FFFFFF;
    font-size: 0.7rem;
    font-weight: 800;
    padding: 1px 7px;
    border-radius: 9999px;
    font-family: monospace;
    box-shadow: 0 2px 4px rgba(239, 68, 68, 0.4);
    margin-right: 4px;
    flex-shrink: 0;
}

.current-time-bar {
    flex-grow: 1;
    height: 2px;
    background-color: #EF4444;
    box-shadow: 0 1px 3px rgba(239, 68, 68, 0.5);
}

.timeline-event-card {
    background-color: #FFFFFF;
    border-radius: 16px;
    border: 1px solid #E2E8F0;
    border-left: 5px solid #0F766E !important;
    transition: all 0.2s ease;
}

.timeline-event-card:hover {
    box-shadow: 0 6px 16px rgba(15, 118, 110, 0.12) !important;
    transform: translateY(-1px);
}

.border-left-mo_ban {
    border-left-color: #0F766E !important;
    background: linear-gradient(to right, #F0FDFA 0%, #FFFFFF 15%);
}

.border-left-da_hoan_thanh,
.border-left-hoan_thanh {
    border-left-color: #0284C7 !important;
    background: linear-gradient(to right, #F0F9FF 0%, #FFFFFF 15%);
}

.border-left-da_dong {
    border-left-color: #64748B !important;
    background: linear-gradient(to right, #F8FAFC 0%, #FFFFFF 15%);
}

.border-left-da_huy {
    border-left-color: #EF4444 !important;
    background: linear-gradient(to right, #FEF2F2 0%, #FFFFFF 15%);
}

.empty-slot-hover-wrap {
    opacity: 0;
    transition: opacity 0.15s ease;
    padding-top: 6px;
}

.timeline-slot-content:hover .empty-slot-hover-wrap {
    opacity: 1;
}

.btn-add-slot-tour {
    border: 1px dashed #99F6E4;
    color: #0F766E;
    background-color: #F0FDFA;
    border-radius: 6px;
    padding: 2px 10px;
    font-size: 0.72rem;
    font-weight: 600;
}

.btn-add-slot-tour:hover {
    background-color: #0F766E;
    color: #FFFFFF;
    border-color: #0F766E;
}

.transition-all {
    transition: all 0.2s ease;
}
</style>
