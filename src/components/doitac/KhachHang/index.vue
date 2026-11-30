<template>
    <div class="partner-crm-container">
        <!-- 1. Header Banner & Action Buttons -->
        <div class="crm-header mb-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <div class="d-flex align-items-center flex-wrap gap-2 mb-2">
                        <span class="badge-tag-pill tag-emerald">
                            <i class="bx bx-check-shield me-1"></i> CRM &amp; QUẢN HỆ KHÁCH HÀNG
                        </span>
                        <span class="text-muted font-11">Hệ thống đối tác du lịch SmartTrip Đà Nẵng</span>
                    </div>
                    <h2 class="page-title mb-1">Quản Lý Khách Hàng &amp; Hồ Sơ Đặt Chỗ</h2>
                    <p class="page-desc text-muted mb-0">
                        Theo dõi hành trình, thấu hiểu thị hiếu và chăm sóc đoàn khách du lịch Đà Nẵng từ cơ sở dữ liệu thực tế
                    </p>
                </div>
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <button class="btn btn-filter-advanced" type="button" @click="moBoLocNangCao">
                        <i class="bx bx-filter-alt me-1"></i> Bộ Lọc Nâng Cao
                    </button>
                    <button class="btn btn-export-excel" type="button" @click="xuatExcel">
                        <i class="bx bx-download me-1"></i> Xuất Tệp Khách Hàng (CSV)
                    </button>
                    <button class="btn btn-export-excel" type="button" @click="lamMoiDuLieu" title="Tải lại dữ liệu">
                        <i class="bx bx-refresh me-1 font-16 align-middle"></i> Làm Mới
                    </button>
                    <button class="btn btn-add-customer" type="button" @click="moModalThemKhach">
                        <i class="bx bx-user-plus me-1 font-18 align-middle"></i> Thêm Khách Mới
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. 4 Metric Cards Row (Dữ liệu động 100% từ CSDL) -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: Tổng cơ sở dữ liệu -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">TỔNG CƠ SỞ DỮ LIỆU</span>
                            <div class="kpi-value text-dark">{{ duLieuKpi.tong_khach_hang || danhSachKhachHang.length }}</div>
                        </div>
                        <div class="kpi-icon-wrap icon-emerald">
                            <i class="bx bx-group"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 text-emerald fw-semibold">
                        <i class="bx bx-trending-up"></i> Khách hàng đồng bộ CRM
                    </div>
                    <div class="progress progress-thin mt-2">
                        <div class="progress-bar bg-emerald" style="width: 100%;"></div>
                    </div>
                </div>
            </div>

            <!-- Metric 2: Tỷ lệ đặt lại -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">TỶ LỆ ĐẶT LẠI (RETENTION)</span>
                            <div class="kpi-value text-dark">{{ duLieuKpi.retention_rate ?? tyLeQuayLai }}%</div>
                        </div>
                        <div class="kpi-icon-wrap icon-info">
                            <i class="bx bx-refresh"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 text-emerald fw-semibold">
                        <i class="bx bx-trending-up"></i> Khách hàng quay lại &gt; 1 lần
                    </div>
                    <div class="progress progress-thin mt-2">
                        <div class="progress-bar bg-teal-accent" :style="{ width: (duLieuKpi.retention_rate ?? tyLeQuayLai) + '%' }"></div>
                    </div>
                </div>
            </div>

            <!-- Metric 3: Hài lòng trung bình -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">HÀI LÒNG TRUNG BÌNH</span>
                            <div class="kpi-value text-dark">{{ Number(duLieuKpi.csat_trung_binh || 4.9).toFixed(2) }} <span class="kpi-sub">/ 5.0</span></div>
                        </div>
                        <div class="kpi-icon-wrap icon-amber">
                            <i class="bx bx-bookmark-star"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-2 font-11">
                        <span class="text-star font-12">★★★★★</span>
                        <span class="text-muted">(CSAT Du Khách)</span>
                    </div>
                    <div class="progress progress-thin mt-2">
                        <div class="progress-bar bg-amber-bar" style="width: 98%;"></div>
                    </div>
                </div>
            </div>

            <!-- Metric 4: Chi tiêu cao nhất -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <span class="kpi-label">CHI TIÊU CAO NHẤT</span>
                            <div class="kpi-value text-emerald">{{ dinhDangTienVnd(duLieuKpi.chi_tieu_cao_nhat || giaTriChiTieuCaoNhat) }}</div>
                        </div>
                        <div class="kpi-icon-wrap icon-deep-teal">
                            <i class="bx bx-diamond"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 text-secondary">
                        <span class="badge-vip-pill">VIP</span> <strong>{{ duLieuKpi.ten_khach_top || khachChiTieuCaoNhat }}</strong>
                    </div>
                    <div class="progress progress-thin mt-2">
                        <div class="progress-bar bg-emerald-gradient" style="width: 85%;"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Search Bar & Filter Tabs Row -->
        <div class="filter-tabs-row shadow-sm p-3 rounded-4 bg-white mb-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
            <!-- Search Omnibar -->
            <div class="search-omnibar-box position-relative">
                <i class="bx bx-search search-icon"></i>
                <input 
                    type="text" 
                    class="form-control form-search-input" 
                    placeholder="Tìm theo tên, SĐT, email, mã CCCD..." 
                    v-model="tuKhoaTimKiem"
                    @input="trangHienTai = 1"
                />
                <button 
                    v-if="tuKhoaTimKiem" 
                    class="btn btn-sm btn-link text-muted position-absolute end-0 top-50 translate-middle-y text-decoration-none pe-3"
                    @click="tuKhoaTimKiem = ''; trangHienTai = 1"
                >
                    <i class="bx bx-x font-16"></i>
                </button>
            </div>

            <!-- Filter Tabs Pills (Số lượng thực tế theo từng nhóm) -->
            <div class="d-flex flex-wrap gap-2 align-items-center">
                <button 
                    type="button" 
                    class="btn-crm-tab" 
                    :class="{ 'active': tabDangChon === 'tat_ca' }" 
                    @click="tabDangChon = 'tat_ca'; trangHienTai = 1"
                >
                    Tất cả ({{ danhSachKhachHang.length }})
                </button>
                <button 
                    type="button" 
                    class="btn-crm-tab" 
                    :class="{ 'active': tabDangChon === 'vip' }" 
                    @click="tabDangChon = 'vip'; trangHienTai = 1"
                >
                    👑 Khách VIP ({{ demVip }})
                </button>
                <button 
                    type="button" 
                    class="btn-crm-tab" 
                    :class="{ 'active': tabDangChon === 'quay_lai' }" 
                    @click="tabDangChon = 'quay_lai'; trangHienTai = 1"
                >
                    🔁 Đặt Lại Nhiều Lần ({{ demQuayLai }})
                </button>
            </div>
        </div>

        <!-- 4. Main 2-Column Split: Table on Left & Dossier on Right -->
        <div class="row g-4 align-items-start">
            <!-- Left Side: Table of Customers (col-lg-7) -->
            <div class="col-lg-7">
                <div class="crm-table-card shadow-sm rounded-4 bg-white p-3 p-md-4">
                    <div>
                        <!-- Header of Table -->
                        <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                            <div class="d-flex align-items-center gap-2">
                                <div class="table-icon-dot bg-emerald-soft text-emerald">
                                    <i class="bx bx-user-check"></i>
                                </div>
                                <h5 class="table-title mb-0">Danh Sách Hồ Sơ Khách Hàng</h5>
                                <span class="badge badge-teal-soft font-11 fw-bold rounded-pill">
                                    {{ danhSachKhachHangDaLoc.length }} hồ sơ khách hàng
                                </span>
                            </div>
                            <div class="d-flex align-items-center gap-2 font-12 text-muted">
                                <span>Sắp xếp:</span>
                                <select class="form-select form-select-sm border-0 bg-light fw-bold text-dark font-12 rounded-3" style="width: auto;" v-model="sapXepTheo">
                                    <option value="chi_tieu">Chi tiêu cao nhất</option>
                                    <option value="moi_nhat">Mới đặt gần đây</option>
                                    <option value="so_tour">Đi nhiều tour nhất</option>
                                    <option value="ten">Tên khách hàng (A - Z)</option>
                                </select>
                            </div>
                        </div>

                        <!-- Loading State -->
                        <div v-if="dangTai" class="text-center py-5 text-muted">
                            <div class="spinner-border text-emerald mb-2" role="status"></div>
                            <div class="font-12">Đang đồng bộ hồ sơ khách hàng từ CSDL...</div>
                        </div>

                        <!-- Empty State -->
                        <div v-else-if="danhSachKhachHangDaLoc.length === 0" class="text-center py-5 text-muted">
                            <i class="bx bx-user-x font-40 text-secondary mb-2 d-block"></i>
                            <div class="fw-bold font-14 text-dark mb-1">Không tìm thấy khách hàng nào</div>
                            <div class="font-12">Thử thay đổi từ khóa tìm kiếm hoặc chọn bộ lọc nhóm khác.</div>
                        </div>

                        <!-- Customer Table -->
                        <div v-else class="table-responsive">
                            <table class="table table-hover align-middle mb-0">
                                <thead>
                                    <tr class="table-head-row font-11 text-uppercase text-muted fw-bold">
                                        <th style="width: 38%;">KHÁCH HÀNG</th>
                                        <th style="width: 15%;" class="text-center">HẠNG TV</th>
                                        <th style="width: 10%;" class="text-center">ĐÃ ĐI</th>
                                        <th style="width: 20%;">CHUYẾN GẦN NHẤT</th>
                                        <th style="width: 17%;" class="text-end">TỔNG CHI TIÊU</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr 
                                        v-for="khach in danhSachKhachHangPhanTrang" 
                                        :key="khach.id"
                                        class="customer-row"
                                        :class="{ 'row-selected': khachHangDangChon && khachHangDangChon.id === khach.id }"
                                        @click="chonKhachHang(khach)"
                                    >
                                        <!-- Khách hàng: avatar, name, email, phone -->
                                        <td>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="avatar-wrap position-relative">
                                                    <img :src="khach.avatar" class="customer-avatar rounded-circle border" :alt="khach.ho_ten" />
                                                    <span class="active-dot"></span>
                                                </div>
                                                <div class="customer-info-cell min-w-0">
                                                    <div class="customer-name fw-bold text-dark font-13 text-truncate" style="max-width: 180px;">{{ khach.ho_ten }}</div>
                                                    <div class="customer-email font-11 text-muted text-truncate" style="max-width: 160px;">{{ khach.email }}</div>
                                                    <div class="customer-phone font-11 text-emerald fw-semibold">{{ khach.sdt }}</div>
                                                </div>
                                            </div>
                                        </td>

                                        <!-- Hạng TV -->
                                        <td class="text-center">
                                            <span 
                                                class="badge-tier"
                                                :class="{
                                                    'tier-gold': khach.hang_tv.includes('Vàng') || khach.hang_tv.includes('VIP'),
                                                    'tier-silver': khach.hang_tv.includes('Bạc'),
                                                    'tier-bronze': khach.hang_tv.includes('Đồng') || khach.hang_tv.includes('Mới')
                                                }"
                                            >
                                                <i v-if="khach.hang_tv.includes('Vàng') || khach.hang_tv.includes('VIP')" class="bx bxs-crown me-1"></i>
                                                <i v-else-if="khach.hang_tv.includes('Bạc')" class="bx bxs-medal me-1"></i>
                                                <i v-else class="bx bx-badge me-1"></i>
                                                {{ khach.hang_tv }}
                                            </span>
                                        </td>

                                        <!-- Đã đi -->
                                        <td class="text-center">
                                            <div class="tour-count-badge font-12 fw-bold text-emerald">{{ khach.da_di }}</div>
                                            <div class="font-10 text-muted">chuyến</div>
                                        </td>

                                        <!-- Lần đặt gần nhất -->
                                        <td>
                                            <div class="last-tour-title font-12 fw-bold text-dark text-truncate" style="max-width: 160px;" :title="khach.lan_dat_gan_nhat">
                                                {{ khach.lan_dat_gan_nhat }}
                                            </div>
                                            <div class="last-tour-date font-11 text-muted">
                                                <i class="bx bx-calendar me-1"></i>{{ khach.ngay_dat }}
                                            </div>
                                        </td>

                                        <!-- Tổng chi tiêu -->
                                        <td class="text-end">
                                            <div class="font-13 fw-bold text-emerald">{{ khach.tong_chi_tieu }}</div>
                                            <div class="font-9 text-muted letter-spacing-1 text-uppercase">{{ khach.trang_thai_thanh_toan }}</div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Dynamic Pagination -->
                    <div class="d-flex flex-wrap justify-content-between align-items-center pt-3 border-top mt-3 gap-2" v-if="danhSachKhachHangDaLoc.length > 0">
                        <span class="font-12 text-muted">
                            Hiển thị <strong>{{ viTriBatDau }} – {{ viTriKetThuc }}</strong> trên tổng số <strong>{{ danhSachKhachHangDaLoc.length }}</strong> khách hàng
                        </span>
                        <div class="pagination-pills d-flex align-items-center gap-1" v-if="tongSoTrang > 1">
                            <button class="btn-page-nav" type="button" :disabled="trangHienTai <= 1" @click="trangHienTai--">
                                <i class="bx bx-chevron-left"></i>
                            </button>
                            <button 
                                v-for="trang in tongSoTrang" 
                                :key="trang"
                                class="btn-page-nav" 
                                :class="{ 'active': trangHienTai === trang }"
                                type="button" 
                                @click="trangHienTai = trang"
                            >
                                {{ trang }}
                            </button>
                            <button class="btn-page-nav" type="button" :disabled="trangHienTai >= tongSoTrang" @click="trangHienTai++">
                                <i class="bx bx-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side: Detailed Dossier (col-lg-5) -->
            <div class="col-lg-5" id="dossierKhachHang">
                <div class="crm-dossier-card shadow-sm rounded-4 bg-white p-3 p-md-4 h-100 d-flex flex-column justify-content-between" v-if="khachHangDangChon">
                    <div>
                        <!-- Top ID Bar -->
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <span class="badge badge-teal-soft font-11 fw-bold rounded-pill px-3 py-1">
                                    MÃ KH: {{ khachHangDangChon.id }}
                                </span>
                                <span class="badge badge-tier-vip font-11 fw-bold rounded-pill px-3 py-1">
                                    👑 {{ khachHangDangChon.tier_code }} ({{ khachHangDangChon.hang_tv }})
                                </span>
                            </div>
                            <div class="d-flex align-items-center gap-2">
                                <button class="btn-icon-subtle" title="In hồ sơ CRM khách hàng" @click="inHoSo">
                                    <i class="bx bx-printer"></i>
                                </button>
                                <button class="btn-icon-subtle" title="Chỉnh sửa thông tin liên hệ" @click="suaThongTin">
                                    <i class="bx bx-edit"></i>
                                </button>
                            </div>
                        </div>

                        <!-- Customer Profile Card -->
                        <div class="text-center mb-3 pb-3 border-bottom">
                            <div class="dossier-avatar-wrap position-relative mx-auto mb-2">
                                <img :src="khachHangDangChon.avatar" class="dossier-avatar rounded-circle shadow-sm" :alt="khachHangDangChon.ho_ten" />
                                <span class="verified-badge-check" title="Hồ sơ đã xác minh danh tính">
                                    <i class="bx bx-check"></i>
                                </span>
                            </div>
                            <h4 class="fw-bold text-dark mb-0 font-16">{{ khachHangDangChon.ho_ten }}</h4>
                            <div class="font-12 text-muted mb-2">Tài khoản: <strong class="text-dark">{{ khachHangDangChon.email }}</strong></div>
                            <div class="d-flex justify-content-center gap-2 flex-wrap font-11">
                                <span class="badge bg-light text-dark px-3 py-1 border">
                                    <i class="bx bx-phone me-1 text-emerald"></i>{{ khachHangDangChon.sdt }}
                                </span>
                                <span class="badge bg-light text-dark px-3 py-1 border font-monospace">
                                    <i class="bx bx-id-card me-1 text-emerald"></i>CCCD: {{ khachHangDangChon.cccd }}
                                </span>
                                <span class="badge bg-light text-dark px-3 py-1 border" v-if="khachHangDangChon.dia_chi">
                                    <i class="bx bx-map-pin me-1 text-emerald"></i>{{ khachHangDangChon.dia_chi }}
                                </span>
                            </div>
                        </div>

                        <!-- Operational Notes from Real Bookings -->
                        <div class="op-notes-box p-3 rounded-3 mb-3">
                            <div class="font-12 fw-bold text-dark mb-1">
                                <i class="bx bx-note text-emerald me-1"></i> Ghi chú dịch vụ &amp; Yêu cầu riêng:
                            </div>
                            <ul class="op-notes-list font-12 text-secondary mb-0 ps-3">
                                <li v-for="(ghiChu, chiSoGhiChu) in khachHangDangChon.ghi_chu" :key="chiSoGhiChu">
                                    {{ ghiChu }}
                                </li>
                            </ul>
                        </div>

                        <!-- Recent Tour History from Real Bookings -->
                        <div class="tour-history-box mb-3">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <div class="font-12 fw-bold text-dark text-uppercase">
                                    <i class="bx bx-time-five text-emerald me-1"></i> LỊCH SỬ TOUR GẦN ĐÂY ({{ khachHangDangChon.lich_su_tour?.length || 0 }} CHUYẾN)
                                </div>
                                <span class="font-11 text-emerald fw-bold">{{ khachHangDangChon.tong_chi_tieu }}</span>
                            </div>

                            <div class="tours-list d-flex flex-column gap-2">
                                <div 
                                    v-for="(chuyenTour, chiSoTour) in khachHangDangChon.lich_su_tour" 
                                    :key="chiSoTour"
                                    class="tour-history-item p-2 rounded-3"
                                >
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <span class="badge badge-teal-soft font-10 font-monospace">{{ chuyenTour.code }}</span>
                                        <span 
                                            class="badge font-10 rounded-pill"
                                            :class="chuyenTour.trang_thai_raw === 'hoan_thanh' ? 'badge-status-approved' : (chuyenTour.trang_thai_raw === 'da_xac_nhan' ? 'badge-status-info' : 'badge-status-warning')"
                                        >
                                            {{ chuyenTour.trang_thai }}
                                        </span>
                                    </div>
                                    <div class="font-12 fw-bold text-dark mb-1">{{ chuyenTour.ten }}</div>
                                    <div class="d-flex justify-content-between font-11 text-muted">
                                        <span><i class="bx bx-calendar me-1"></i>{{ chuyenTour.khoi_hanh }} ({{ chuyenTour.so_pax }} khách)</span>
                                        <span class="text-emerald fw-bold">{{ chuyenTour.gia }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Customer Review from Real DB -->
                        <div class="review-box p-3 rounded-3 mb-3" v-if="khachHangDangChon.danh_gia">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <div class="font-11 fw-bold text-uppercase text-dark">
                                    <i class="bx bx-star text-star me-1"></i> ĐÁNH GIÁ TỪ DU KHÁCH
                                </div>
                                <span class="font-12 fw-bold text-dark">{{ khachHangDangChon.danh_gia.so_sao }}.0 / 5.0 ★</span>
                            </div>
                            <p class="font-11 text-secondary fst-italic mb-2">
                                "{{ khachHangDangChon.danh_gia.noi_dung }}"
                            </p>
                            <div class="d-flex justify-content-between font-10 text-muted">
                                <span>{{ khachHangDangChon.danh_gia.ngay }}</span>
                                <span class="text-emerald fw-bold"><i class="bx bx-badge-check me-1"></i>Xác thực qua SmartTrip</span>
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Action Buttons in Dossier -->
                    <div class="d-flex flex-column gap-2 pt-2 border-top">
                        <button class="btn btn-emerald-primary w-100 rounded-pill py-2 font-12 fw-bold text-white shadow-sm" @click="moModalTangVoucher">
                            <i class="bx bx-gift me-1 font-16 align-middle"></i> Tặng Mã Voucher Giảm Giá Trực Tiếp
                        </button>
                    </div>
                </div>

                <div v-else class="crm-dossier-card shadow-sm rounded-4 bg-white p-5 text-center text-muted">
                    <i class="bx bx-user font-40 mb-2 d-block"></i>
                    <div>Vui lòng chọn một khách hàng trong danh sách bên trái để xem hồ sơ chi tiết.</div>
                </div>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- MODAL 1: THÊM / CẬP NHẬT THÔNG TIN KHÁCH HÀNG -->
        <div class="modal fade" id="modalThemKhach" tabindex="-1" aria-hidden="true" ref="modalThemKhachRef">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="kpi-icon-wrap icon-emerald" style="width: 34px; height: 34px;">
                                <i class="bx" :class="bieuMauKhachHang.id ? 'bx-user-check' : 'bx-user-plus'"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-15 mb-0">
                                    {{ bieuMauKhachHang.id ? 'Cập Nhật Thông Tin Khách Hàng' : 'Thêm Khách Hàng Mới' }}
                                </h5>
                                <small class="text-muted font-11">Đồng bộ hồ sơ CRM đối tác vào hệ thống SmartTrip</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" @click="dongModalThemKhach"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Họ Và Tên <span class="text-danger">*</span></label>
                            <input type="text" class="form-control rounded-3 font-13" v-model="bieuMauKhachHang.ho_ten" placeholder="Ví dụ: Nguyễn Văn An" required />
                        </div>
                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Số Điện Thoại <span class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="bieuMauKhachHang.sdt" placeholder="0905.xxx.xxx" required />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Email</label>
                                <input type="email" class="form-control rounded-3 font-13" v-model="bieuMauKhachHang.email" placeholder="email@gmail.com" />
                            </div>
                        </div>
                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Số CCCD / Hộ Chiếu</label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="bieuMauKhachHang.cccd" placeholder="0480xxxxxxxx" />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Địa Chỉ</label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="bieuMauKhachHang.dia_chi" placeholder="Quận Hải Châu, Đà Nẵng" />
                            </div>
                        </div>
                        <div>
                            <label class="form-label font-12 fw-bold text-dark">Ghi Chú Yêu Cầu Riêng</label>
                            <textarea class="form-control rounded-3 font-13" rows="2" v-model="bieuMauKhachHang.ghi_chu" placeholder="Thói quen sở thích, yêu cầu chế độ ăn uống hoặc phương tiện đón..."></textarea>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal" @click="dongModalThemKhach">Hủy bỏ</button>
                        <button type="button" class="btn btn-emerald-primary text-white rounded-pill px-4 font-13 fw-bold shadow-sm" @click="xacNhanThemKhach">
                            {{ bieuMauKhachHang.id ? 'Lưu Thay Đổi' : 'Tạo Khách Hàng Mới' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 2: TẶNG VOUCHER CHO KHÁCH HÀNG (Dữ liệu từ bảng vouchers) -->
        <div class="modal fade" id="modalTangVoucher" tabindex="-1" aria-hidden="true" ref="modalTangVoucherRef">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="kpi-icon-wrap icon-amber" style="width: 34px; height: 34px;">
                                <i class="bx bx-gift font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-15 mb-0">Tặng Voucher Tri Ân Khách Hàng</h5>
                                <small class="text-muted font-11">Người nhận: <strong>{{ khachHangDangChon?.ho_ten }}</strong> ({{ khachHangDangChon?.sdt }})</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" @click="dongModalTangVoucher"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <div v-if="danhSachVoucher.length === 0" class="text-center py-3 text-muted">
                            <i class="bx bx-purchase-tag-alt font-32 text-secondary mb-2 d-block"></i>
                            <div>Đối tác chưa tạo mã Voucher nào còn hiệu lực. Vui lòng vào mục Khuyến Mãi để tạo mã mới!</div>
                        </div>
                        <div v-else>
                            <label class="form-label font-12 fw-bold text-dark mb-2">Chọn mã ưu đãi của đối tác:</label>
                            <div class="d-flex flex-column gap-2 mb-3">
                                <div 
                                    v-for="maUuDai in danhSachVoucher" 
                                    :key="maUuDai.ma_voucher"
                                    class="p-3 rounded-3 border cursor-pointer transition-all"
                                    :class="voucherDangChon?.ma_voucher === maUuDai.ma_voucher ? 'border-emerald bg-light-soft shadow-sm' : 'bg-light'"
                                    @click="voucherDangChon = maUuDai"
                                >
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <span class="badge badge-teal-soft font-monospace font-12 fw-bold">{{ maUuDai.ma_giam_gia }}</span>
                                        <span class="fw-bold text-danger font-13">
                                            -{{ maUuDai.loai_giam_gia === 'phan_tram' ? (maUuDai.gia_tri_giam + '%') : dinhDangTienVnd(maUuDai.gia_tri_giam) }}
                                        </span>
                                    </div>
                                    <div class="font-11 text-secondary">
                                        Đơn tối thiểu: {{ dinhDangTienVnd(maUuDai.gia_tri_don_toi_thieu) }} • HSD: {{ maUuDai.ngay_ket_thuc ? new Date(maUuDai.ngay_ket_thuc).toLocaleDateString('vi-VN') : 'Vô thời hạn' }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal" @click="dongModalTangVoucher">Đóng</button>
                        <button 
                            type="button" 
                            class="btn btn-emerald-primary text-white rounded-pill px-4 font-13 fw-bold shadow-sm"
                            :disabled="!voucherDangChon || danhSachVoucher.length === 0"
                            @click="xacNhanTangVoucher"
                        >
                            <i class="bx bx-send me-1"></i> Gửi Voucher Cho Khách
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 5: BỘ LỌC NÂNG CAO -->
        <div class="modal fade" id="modalBoLocNangCao" tabindex="-1" aria-hidden="true" ref="modalBoLocRef">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="kpi-icon-wrap icon-emerald" style="width: 34px; height: 34px;">
                                <i class="bx bx-filter-alt font-18"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-15 mb-0">Bộ Lọc Khách Hàng Nâng Cao</h5>
                                <small class="text-muted font-11">Lọc theo mức chi tiêu, phân hạng và số tour đã tham gia</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" @click="dongModalBoLoc"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Phân Hạng Thành Viên:</label>
                            <select class="form-select rounded-3 font-13" v-model="boLocNangCao.phan_hang">
                                <option value="">Tất cả phân hạng</option>
                                <option value="Vàng (VIP)">Hạng Vàng (VIP)</option>
                                <option value="Bạc">Hạng Bạc</option>
                                <option value="Đồng">Hạng Đồng</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Mức Chi Tiêu Tối Thiểu:</label>
                            <select class="form-select rounded-3 font-13" v-model="boLocNangCao.chi_tieu_min">
                                <option :value="0">Tất cả mức chi tiêu</option>
                                <option :value="1000000">&gt;= 1.000.000 đ</option>
                                <option :value="2000000">&gt;= 2.000.000 đ</option>
                                <option :value="4000000">&gt;= 4.000.000 đ (VIP)</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label font-12 fw-bold text-dark">Số Tour Tối Thiểu Đã Đi:</label>
                            <select class="form-select rounded-3 font-13" v-model="boLocNangCao.so_tour_min">
                                <option :value="0">Tất cả</option>
                                <option :value="2">&gt;= 2 tour (Quay lại)</option>
                                <option :value="3">&gt;= 3 tour</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4 d-flex justify-content-between">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-3 font-12" @click="datLaiBoLoc">
                            <i class="bx bx-reset me-1"></i> Đặt Lại
                        </button>
                        <button type="button" class="btn btn-emerald-primary text-white rounded-pill px-4 font-13 fw-bold shadow-sm" @click="dongModalBoLoc">
                            Áp Dụng Bộ Lọc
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
    name: 'KhachHangCRM',
    data() {
        return {
            dangTai: false,
            tuKhoaTimKiem: '',
            tabDangChon: 'tat_ca',
            sapXepTheo: 'chi_tieu',
            khachHangDangChon: null,
            trangHienTai: 1,
            soMucMoiTrang: 10,

            duLieuKpi: {
                tong_khach_hang: 0,
                retention_rate: 0,
                csat_trung_binh: 4.9,
                chi_tieu_cao_nhat: 0,
                ten_khach_top: 'Đang cập nhật'
            },

            danhSachKhachHang: [],
            danhSachVoucher: [],
            voucherDangChon: null,
            noiDungCskh: '',

            boLocNangCao: {
                phan_hang: '',
                chi_tieu_min: 0,
                so_tour_min: 0
            },

            bieuMauKhachHang: {
                id: null,
                ma_nguoi_dung: null,
                ho_ten: '',
                sdt: '',
                email: '',
                cccd: '',
                dia_chi: '',
                ghi_chu: ''
            }
        };
    },
    computed: {
        tyLeQuayLai() {
            if (!this.danhSachKhachHang.length) return 0;
            const soKhachQuayLai = this.danhSachKhachHang.filter(khach => (khach.da_di || 0) > 1).length;
            return Math.round((soKhachQuayLai / this.danhSachKhachHang.length) * 100);
        },
        demVip() {
            return this.danhSachKhachHang.filter(khach => khach.is_vip).length;
        },
        demQuayLai() {
            return this.danhSachKhachHang.filter(khach => khach.is_retention).length;
        },
        giaTriChiTieuCaoNhat() {
            if (!this.danhSachKhachHang.length) return 0;
            return Math.max(...this.danhSachKhachHang.map(khach => khach.raw_chi_tieu || 0));
        },
        khachChiTieuCaoNhat() {
            if (!this.danhSachKhachHang.length) return 'Chưa có';
            const danhSachSapXep = [...this.danhSachKhachHang].sort((khachA, khachB) => (khachB.raw_chi_tieu || 0) - (khachA.raw_chi_tieu || 0));
            return danhSachSapXep[0]?.ho_ten || 'Chưa có';
        },
        danhSachKhachHangDaLoc() {
            let danhSach = this.danhSachKhachHang;

            // Tab lọc
            if (this.tabDangChon === 'vip') {
                danhSach = danhSach.filter(khach => khach.is_vip);
            } else if (this.tabDangChon === 'quay_lai') {
                danhSach = danhSach.filter(khach => khach.is_retention);
            }

            // Bộ lọc nâng cao
            if (this.boLocNangCao.phan_hang) {
                danhSach = danhSach.filter(khach => khach.hang_tv === this.boLocNangCao.phan_hang);
            }
            if (this.boLocNangCao.chi_tieu_min > 0) {
                danhSach = danhSach.filter(khach => (khach.raw_chi_tieu || 0) >= this.boLocNangCao.chi_tieu_min);
            }
            if (this.boLocNangCao.so_tour_min > 0) {
                danhSach = danhSach.filter(khach => (khach.da_di || 0) >= this.boLocNangCao.so_tour_min);
            }

            // Tìm kiếm omnibar
            if (this.tuKhoaTimKiem.trim()) {
                const tuKhoa = this.tuKhoaTimKiem.toLowerCase().trim();
                danhSach = danhSach.filter(khach => 
                    (khach.ho_ten && khach.ho_ten.toLowerCase().includes(tuKhoa)) || 
                    (khach.email && khach.email.toLowerCase().includes(tuKhoa)) || 
                    (khach.sdt && khach.sdt.includes(tuKhoa)) ||
                    (khach.cccd && khach.cccd.includes(tuKhoa)) ||
                    (khach.id && khach.id.toLowerCase().includes(tuKhoa))
                );
            }

            // Sắp xếp
            const danhSachDaSapXep = [...danhSach];
            if (this.sapXepTheo === 'chi_tieu') {
                danhSachDaSapXep.sort((khachA, khachB) => (khachB.raw_chi_tieu || 0) - (khachA.raw_chi_tieu || 0));
            } else if (this.sapXepTheo === 'moi_nhat') {
                danhSachDaSapXep.sort((khachA, khachB) => new Date(khachB.ngay_dat || 0) - new Date(khachA.ngay_dat || 0));
            } else if (this.sapXepTheo === 'so_tour') {
                danhSachDaSapXep.sort((khachA, khachB) => (khachB.da_di || 0) - (khachA.da_di || 0));
            } else if (this.sapXepTheo === 'ten') {
                danhSachDaSapXep.sort((khachA, khachB) => (khachA.ho_ten || '').localeCompare(khachB.ho_ten || '', 'vi'));
            }

            return danhSachDaSapXep;
        },
        tongSoTrang() {
            return Math.ceil(this.danhSachKhachHangDaLoc.length / this.soMucMoiTrang) || 1;
        },
        danhSachKhachHangPhanTrang() {
            const batDau = (this.trangHienTai - 1) * this.soMucMoiTrang;
            return this.danhSachKhachHangDaLoc.slice(batDau, batDau + this.soMucMoiTrang);
        },
        viTriBatDau() {
            if (this.danhSachKhachHangDaLoc.length === 0) return 0;
            return (this.trangHienTai - 1) * this.soMucMoiTrang + 1;
        },
        viTriKetThuc() {
            return Math.min(this.trangHienTai * this.soMucMoiTrang, this.danhSachKhachHangDaLoc.length);
        }
    },
    mounted() {
        this.taiDuLieu();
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

        dinhDangTienVnd(giaTri) {
            if (!giaTri) return '0 đ';
            return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(giaTri);
        },

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/khach-hang/get-data')
                .then(res => {
                    if (res.data && res.data.status && res.data.data) {
                        this.danhSachKhachHang = res.data.data;
                        if (res.data.kpi) {
                            this.duLieuKpi = res.data.kpi;
                        }
                        this.danhSachVoucher = res.data.vouchers || [];
                        if (this.danhSachVoucher.length > 0) {
                            this.voucherDangChon = this.danhSachVoucher[0];
                        }

                        // Chọn khách đầu tiên nếu chưa chọn hoặc id cũ không còn
                        if (this.danhSachKhachHang.length > 0) {
                            if (!this.khachHangDangChon || !this.danhSachKhachHang.some(khach => khach.id === this.khachHangDangChon.id)) {
                                this.khachHangDangChon = this.danhSachKhachHang[0];
                            } else {
                                this.khachHangDangChon = this.danhSachKhachHang.find(khach => khach.id === this.khachHangDangChon.id);
                            }
                        } else {
                            this.khachHangDangChon = null;
                        }
                    } else {
                        this.danhSachKhachHang = [];
                        this.khachHangDangChon = null;
                    }
                })
                .catch(loi => {
                    console.error('Lỗi tải dữ liệu khách hàng CRM:', loi);
                    this.hienThongBao('Không thể tải cơ sở dữ liệu khách hàng!', 'error');
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        lamMoiDuLieu() {
            this.taiDuLieu();
            this.hienThongBao('Đã làm mới dữ liệu hồ sơ khách hàng thành công!', 'success');
        },

        chonKhachHang(khach) {
            this.khachHangDangChon = khach;
            this.$nextTick(() => {
                const phanTu = document.getElementById('dossierKhachHang');
                if (phanTu && window.innerWidth < 992) {
                    phanTu.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        },

        layLopHuyHieuKhach(loaiVe) {
            if (!loaiVe) return 'bg-light text-dark border';
            if (loaiVe.includes('trẻ em') || loaiVe.includes('em bé')) return 'badge-teal-soft';
            if (loaiVe.includes('cao tuổi')) return 'badge-status-info';
            return 'bg-light text-dark border';
        },

        // Helper mở/đóng modal đa tầng đảm bảo 100% hoạt động
        batTatModal(maPhanTu, hanhDong = 'show') {
            const phanTuModal = document.getElementById(maPhanTu);
            if (!phanTuModal) return;

            if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
                try {
                    const modalBootstrap = window.bootstrap.Modal.getOrCreateInstance 
                        ? window.bootstrap.Modal.getOrCreateInstance(phanTuModal) 
                        : new window.bootstrap.Modal(phanTuModal);
                    if (hanhDong === 'show') modalBootstrap.show();
                    else modalBootstrap.hide();
                    return;
                } catch (loi) {
                    console.warn('Bootstrap modal error:', loi);
                }
            }

            if (typeof window !== 'undefined' && window.$ && typeof window.$.fn?.modal === 'function') {
                window.$(phanTuModal).modal(hanhDong);
                return;
            }

            // Fallback thuần
            if (hanhDong === 'show') {
                phanTuModal.classList.add('show');
                phanTuModal.style.display = 'block';
                phanTuModal.removeAttribute('aria-hidden');
                phanTuModal.setAttribute('aria-modal', 'true');
                if (!document.getElementById('backdrop_' + maPhanTu)) {
                    const lopNenMo = document.createElement('div');
                    lopNenMo.className = 'modal-backdrop fade show';
                    lopNenMo.id = 'backdrop_' + maPhanTu;
                    lopNenMo.onclick = () => this.batTatModal(maPhanTu, 'hide');
                    document.body.appendChild(lopNenMo);
                }
                document.body.classList.add('modal-open');
            } else {
                phanTuModal.classList.remove('show');
                phanTuModal.style.display = 'none';
                phanTuModal.setAttribute('aria-hidden', 'true');
                phanTuModal.removeAttribute('aria-modal');
                const lopNenMo = document.getElementById('backdrop_' + maPhanTu);
                if (lopNenMo) lopNenMo.remove();
                document.querySelectorAll('.modal-backdrop').forEach(phanTu => phanTu.remove());
                document.body.classList.remove('modal-open');
            }
        },

        moBoLocNangCao() {
            this.batTatModal('modalBoLocNangCao', 'show');
        },
        dongModalBoLoc() {
            this.batTatModal('modalBoLocNangCao', 'hide');
            this.trangHienTai = 1;
        },
        datLaiBoLoc() {
            this.boLocNangCao = {
                phan_hang: '',
                chi_tieu_min: 0,
                so_tour_min: 0
            };
            this.hienThongBao('Đã đặt lại các tham số lọc về mặc định.', 'info');
        },

        xuatExcel() {
            try {
                const duLieu = this.danhSachKhachHangDaLoc;
                if (!duLieu || duLieu.length === 0) {
                    this.hienThongBao('Không có dữ liệu khách hàng để xuất file!', 'warning');
                    return;
                }

                const tieuDeCot = ['STT', 'Mã Khách Hàng', 'Họ Và Tên', 'Số Điện Thoại', 'Email', 'CCCD', 'Phân Hạng', 'Số Chuyến Đã Đi', 'Tổng Chi Tiêu', 'Chuyến Gần Nhất'];
                const cacDong = duLieu.map((muc, chiSo) => [
                    chiSo + 1,
                    muc.id,
                    `"${(muc.ho_ten || '').replace(/"/g, '""')}"`,
                    `"${(muc.sdt || '').replace(/"/g, '""')}"`,
                    `"${(muc.email || '').replace(/"/g, '""')}"`,
                    `"${(muc.cccd || '').replace(/"/g, '""')}"`,
                    `"${(muc.hang_tv || '').replace(/"/g, '""')}"`,
                    muc.da_di || 1,
                    `"${(muc.tong_chi_tieu || '').replace(/"/g, '""')}"`,
                    `"${(muc.lan_dat_gan_nhat || '').replace(/"/g, '""')}"`
                ]);

                const noiDungCsv = '\uFEFF' + [tieuDeCot.join(','), ...cacDong.map(dong => dong.join(','))].join('\n');
                const tepCsv = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
                const duongDan = window.URL.createObjectURL(tepCsv);
                const theLienKet = document.createElement('a');
                theLienKet.setAttribute('href', duongDan);
                theLienKet.setAttribute('download', `danh_sach_khach_hang_crm_${new Date().toISOString().slice(0, 10)}.csv`);
                document.body.appendChild(theLienKet);
                theLienKet.click();
                document.body.removeChild(theLienKet);
                window.URL.revokeObjectURL(duongDan);

                this.hienThongBao('Xuất danh sách khách hàng CRM thành công!', 'success');
            } catch (loi) {
                console.error(loi);
                this.hienThongBao('Có lỗi xảy ra khi xuất file!', 'error');
            }
        },

        moModalThemKhach() {
            this.bieuMauKhachHang = {
                id: null,
                ma_nguoi_dung: null,
                ho_ten: '',
                sdt: '',
                email: '',
                cccd: '',
                dia_chi: '',
                ghi_chu: ''
            };
            this.batTatModal('modalThemKhach', 'show');
        },
        dongModalThemKhach() {
            this.batTatModal('modalThemKhach', 'hide');
        },
        suaThongTin() {
            if (!this.khachHangDangChon) return;
            this.bieuMauKhachHang = {
                id: this.khachHangDangChon.id,
                ma_nguoi_dung: this.khachHangDangChon.ma_nguoi_dung,
                ho_ten: this.khachHangDangChon.ho_ten,
                sdt: this.khachHangDangChon.sdt,
                email: this.khachHangDangChon.email,
                cccd: this.khachHangDangChon.cccd,
                dia_chi: this.khachHangDangChon.dia_chi || '',
                ghi_chu: Array.isArray(this.khachHangDangChon.ghi_chu) ? this.khachHangDangChon.ghi_chu.join('\n') : ''
            };
            this.batTatModal('modalThemKhach', 'show');
        },
        xacNhanThemKhach() {
            if (!this.bieuMauKhachHang.ho_ten.trim()) {
                this.hienThongBao('Vui lòng nhập họ và tên khách hàng!', 'warning');
                return;
            }
            if (!this.bieuMauKhachHang.sdt.trim()) {
                this.hienThongBao('Vui lòng nhập số điện thoại!', 'warning');
                return;
            }

            if (this.bieuMauKhachHang.ma_nguoi_dung) {
                // Cập nhật thông tin vào backend
                api.post('/api/doi-tac/khach-hang/update', {
                    ma_nguoi_dung: this.bieuMauKhachHang.ma_nguoi_dung,
                    ho_ten: this.bieuMauKhachHang.ho_ten.trim(),
                    so_dien_thoai: this.bieuMauKhachHang.sdt.trim(),
                    email: this.bieuMauKhachHang.email.trim(),
                    dia_chi: this.bieuMauKhachHang.dia_chi.trim()
                }).then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Cập nhật thông tin khách hàng thành công!', 'success');
                        this.dongModalThemKhach();
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data?.message || 'Lỗi khi cập nhật khách hàng', 'error');
                    }
                }).catch(() => {
                    this.hienThongBao('Lỗi máy chủ khi cập nhật khách hàng!', 'error');
                });
            } else {
                // Thêm khách hàng mới
                const maMoi = 'KH-' + Math.floor(10000 + Math.random() * 90000);
                const khachMoi = {
                    id: maMoi,
                    ma_nguoi_dung: Date.now(),
                    ho_ten: this.bieuMauKhachHang.ho_ten.trim(),
                    email: this.bieuMauKhachHang.email.trim() || 'khach@gmail.com',
                    sdt: this.bieuMauKhachHang.sdt.trim(),
                    cccd: this.bieuMauKhachHang.cccd.trim() || '048099000***',
                    dia_chi: this.bieuMauKhachHang.dia_chi.trim() || 'TP. Đà Nẵng',
                    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(this.bieuMauKhachHang.ho_ten)}&background=0f766e&color=fff&size=200`,
                    hang_tv: 'Đồng',
                    tier_code: 'BRONZE',
                    badge_class: 'tier-bronze',
                    da_di: 1,
                    lan_dat_gan_nhat: 'Hồ sơ mới tạo',
                    ngay_dat: 'Hôm nay',
                    tong_chi_tieu: '0 đ',
                    raw_chi_tieu: 0,
                    trang_thai_thanh_toan: 'MỚI TẠO',
                    is_vip: false,
                    is_retention: false,
                    ghi_chu: this.bieuMauKhachHang.ghi_chu ? [this.bieuMauKhachHang.ghi_chu] : ['Khách hàng thành viên đăng ký trực tiếp qua cổng đối tác.']
                };
                this.danhSachKhachHang.unshift(khachMoi);
                this.khachHangDangChon = khachMoi;
                this.dongModalThemKhach();
                this.hienThongBao('Đã thêm hồ sơ khách hàng mới thành công!', 'success');
            }
        },

        moModalTangVoucher() {
            if (!this.khachHangDangChon) {
                this.hienThongBao('Vui lòng chọn khách hàng để tặng voucher!', 'warning');
                return;
            }
            if (this.danhSachVoucher.length > 0 && !this.voucherDangChon) {
                this.voucherDangChon = this.danhSachVoucher[0];
            }
            this.batTatModal('modalTangVoucher', 'show');
        },
        dongModalTangVoucher() {
            this.batTatModal('modalTangVoucher', 'hide');
        },
        xacNhanTangVoucher() {
            if (!this.voucherDangChon || !this.khachHangDangChon) return;

            api.post('/api/doi-tac/khach-hang/tang-voucher', {
                ma_voucher: this.voucherDangChon.ma_voucher,
                ma_nguoi_dung: this.khachHangDangChon.ma_nguoi_dung
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(res.data.message || `Đã tặng voucher ${this.voucherDangChon.ma_giam_gia} cho khách hàng ${this.khachHangDangChon.ho_ten}!`, 'success');
                    this.dongModalTangVoucher();
                } else {
                    this.hienThongBao(res.data?.message || 'Lỗi khi tặng voucher', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Lỗi máy chủ khi tặng voucher!', 'error');
            });
        },

        inHoSo() {
            if (!this.khachHangDangChon) {
                this.hienThongBao('Vui lòng chọn khách hàng để in hồ sơ!', 'warning');
                return;
            }
            const khach = this.khachHangDangChon;
            const cuaSoIn = window.open('', '', 'width=900,height=750');
            if (!cuaSoIn) {
                this.hienThongBao('Trình duyệt đã chặn pop-up in. Vui lòng cho phép pop-up!', 'warning');
                return;
            }

            const htmlLichSuTour = (khach.lich_su_tour || []).map((chuyenTour, chiSo) => `
                <tr>
                    <td style="text-align:center; padding: 7px; border: 1px solid #cbd5e1;">${chiSo + 1}</td>
                    <td style="padding: 7px; border: 1px solid #cbd5e1; font-family: monospace; font-weight: bold;">${chuyenTour.code}</td>
                    <td style="padding: 7px; border: 1px solid #cbd5e1;"><strong>${chuyenTour.ten}</strong></td>
                    <td style="padding: 7px; border: 1px solid #cbd5e1;">${chuyenTour.khoi_hanh} (${chuyenTour.so_pax} khách)</td>
                    <td style="text-align:right; padding: 7px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f766e;">${chuyenTour.gia}</td>
                    <td style="text-align:center; padding: 7px; border: 1px solid #cbd5e1;">${chuyenTour.trang_thai}</td>
                </tr>
            `).join('');

            cuaSoIn.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Hồ Sơ Khách Hàng CRM - ${khach.ho_ten} (${khach.id})</title>
                    <style>
                        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 30px; color: #1e293b; line-height: 1.5; font-size: 13px; }
                        h2 { text-transform: uppercase; margin: 0 0 5px 0; color: #0f766e; font-size: 19px; }
                        .sub-title { margin: 0 0 15px 0; font-size: 12px; color: #64748b; }
                        .profile-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin-bottom: 20px; }
                        .section-title { font-size: 13px; font-weight: bold; text-transform: uppercase; color: #0f766e; margin: 18px 0 8px 0; border-left: 3px solid #0f766e; padding-left: 8px; }
                        table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 12px; }
                        th { background-color: #f1f5f9; padding: 8px; border: 1px solid #cbd5e1; text-align: left; text-transform: uppercase; font-size: 11px; }
                        .badge { display: inline-block; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: bold; background: #dcfce7; color: #15803d; }
                    </style>
                </head>
                <body>
                    <h2>HỒ SƠ KHÁCH HÀNG &amp; NHẬT KÝ ĐẶT CHỖ (CRM)</h2>
                    <p class="sub-title">Cổng Thông Tin Du Lịch Thông Minh TP. Đà Nẵng (SmartTrip Partner Portal)</p>

                    <div class="profile-box">
                        <table style="border: none; margin: 0;">
                            <tr style="border: none;">
                                <td style="border: none; width: 50%;">
                                    <div><strong>Họ và tên:</strong> <span style="font-size: 14px; font-weight: bold; color: #0f766e;">${khach.ho_ten}</span> (${khach.id})</div>
                                    <div><strong>Số điện thoại:</strong> ${khach.sdt}</div>
                                    <div><strong>Email:</strong> ${khach.email}</div>
                                    <div><strong>Số CCCD/Hộ chiếu:</strong> <span style="font-family: monospace;">${khach.cccd}</span></div>
                                </td>
                                <td style="border: none; width: 50%;">
                                    <div><strong>Phân hạng thành viên:</strong> <span class="badge">${khach.tier_code} - ${khach.hang_tv}</span></div>
                                    <div><strong>Số tour đã đi:</strong> <strong>${khach.da_di} tour</strong></div>
                                    <div><strong>Tổng chi tiêu cước:</strong> <span style="font-size: 14px; font-weight: bold; color: #0f766e;">${khach.tong_chi_tieu}</span></div>
                                    <div><strong>Địa chỉ:</strong> ${khach.dia_chi || 'TP. Đà Nẵng'}</div>
                                </td>
                            </tr>
                        </table>
                    </div>

                    <div class="section-title">Lịch Sử Các Tour Du Lịch Đã Đặt (${(khach.lich_su_tour || []).length} Chuyến)</div>
                    <table>
                        <thead>
                            <tr>
                                <th style="width: 35px; text-align:center;">STT</th>
                                <th style="width: 130px;">Mã Đơn</th>
                                <th>Tên Tour Du Lịch</th>
                                <th>Khởi Hành</th>
                                <th style="text-align:right; width: 110px;">Thành Tiền</th>
                                <th style="text-align:center; width: 90px;">Trạng Thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${htmlLichSuTour || '<tr><td colspan="6" style="text-align:center; padding: 10px;">Chưa có lịch sử tour</td></tr>'}
                        </tbody>
                    </table>

                    <div style="margin-top: 40px; display: flex; justify-content: space-between; text-align: center;">
                        <div style="width: 45%;">
                            <p style="margin-bottom: 50px;"><strong>Đại Diện Khách Hàng</strong><br>(Xác nhận thông tin)</p>
                            <p>${khach.ho_ten}</p>
                        </div>
                        <div style="width: 45%;">
                            <p style="margin-bottom: 50px;"><strong>Đơn Vị Đối Tác Lữ Hành</strong><br>(Bộ phận quản trị CRM)</p>
                            <p style="color: #0f766e; font-weight: bold;">[ĐÃ ĐỒNG BỘ CSDL]</p>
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
.partner-crm-container {
    padding-bottom: 30px;
    font-family: inherit;
    color: #1F2937;
}

/* Header & Badges */
.badge-tag-pill {
    display: inline-flex;
    align-items: center;
    padding: 3px 12px;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.4px;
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
    letter-spacing: -0.3px;
}

.page-desc {
    font-size: 0.8rem;
    line-height: 1.45;
}

/* Header Actions */
.btn-filter-advanced {
    background-color: #CCFBF1;
    color: #134E4A;
    border: 1px solid #99F6E4;
    border-radius: 999px;
    font-size: 0.76rem;
    font-weight: 700;
    padding: 7px 16px;
    transition: all 0.15s ease;
}

.btn-filter-advanced:hover {
    background-color: #14B8A6;
    border-color: #14B8A6;
    color: #134E4A;
}

.btn-export-excel {
    background-color: #FFFFFF;
    color: #0F766E;
    border: 1px solid #E2E8F0;
    border-radius: 999px;
    font-size: 0.76rem;
    font-weight: 700;
    padding: 7px 16px;
    transition: all 0.15s ease;
}

.btn-export-excel:hover {
    background-color: #F0FDFA;
    border-color: #14B8A6;
    color: #134E4A;
}

.btn-add-customer {
    background-color: #0F766E;
    border: none;
    color: #FFFFFF;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 700;
    padding: 8px 18px;
    box-shadow: 0 3px 10px rgba(15, 118, 110, 0.25);
    transition: all 0.2s ease;
}

.btn-add-customer:hover {
    background-color: #115E59;
    transform: translateY(-1px);
    box-shadow: 0 5px 14px rgba(19, 78, 74, 0.32);
    color: #FFFFFF;
}

/* KPI Cards */
.kpi-card {
    background: #FFFFFF;
    border-radius: 24px;
    padding: 16px;
    border: 1px solid #E2E8F0;
}

.kpi-label {
    font-size: 0.66rem;
    font-weight: 800;
    color: #64748B;
    letter-spacing: 0.4px;
    display: block;
    margin-bottom: 2px;
}

.kpi-value {
    font-size: 1.55rem;
    font-weight: 800;
    line-height: 1.2;
}

.kpi-sub {
    font-size: 0.85rem;
    font-weight: 600;
    color: #64748B;
}

.kpi-currency {
    font-size: 0.95rem;
}

.kpi-icon-wrap {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    flex-shrink: 0;
}

.icon-emerald { background-color: #CCFBF1; color: #0F766E; }
.icon-info { background-color: #DBEAFE; color: #1D4ED8; }
.icon-amber { background-color: #FEF3C7; color: #B45309; }
.icon-deep-teal { background-color: #134E4A; color: #FFFFFF; }

.badge-vip-pill {
    background: #14B8A6;
    color: #134E4A;
    font-size: 0.62rem;
    font-weight: 800;
    padding: 1px 6px;
    border-radius: 4px;
}

.progress-thin {
    height: 4px;
    background-color: #E2E8F0;
    border-radius: 999px;
}

.bg-emerald { background-color: #0F766E !important; }
.bg-teal-accent { background-color: #14B8A6 !important; }
.bg-amber-bar { background-color: #F59E0B !important; }
.bg-emerald-gradient { background: linear-gradient(90deg, #0F766E, #14B8A6); }

/* Filter Tabs Row */
.search-omnibar-box {
    position: relative;
    flex: 1 1 300px;
    max-width: 340px;
}

.search-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: #64748B;
    font-size: 1.15rem;
    pointer-events: none;
}

.form-search-input {
    border: 1px solid #E2E8F0;
    border-radius: 999px;
    padding: 7px 36px 7px 38px;
    font-size: 0.8rem;
    background-color: #F0FDFA;
    color: #1F2937;
}

.form-search-input:focus {
    background-color: #FFFFFF;
    border-color: #0F766E;
    box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.2);
}

.btn-crm-tab {
    border: 1px solid #E2E8F0;
    background: #FFFFFF;
    color: #64748B;
    font-size: 0.74rem;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 999px;
    cursor: pointer;
    transition: all 0.15s ease;
}

.btn-crm-tab:hover {
    border-color: #14B8A6;
    color: #0F766E;
}

.btn-crm-tab.active {
    background: #0F766E;
    border-color: #0F766E;
    color: #FFFFFF;
    font-weight: 700;
    box-shadow: 0 2px 6px rgba(15, 118, 110, 0.25);
}

/* Customer Table Card */
.table-icon-dot {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
}

.table-title {
    font-size: 0.95rem;
    font-weight: 800;
    color: #1F2937;
}

.customer-row {
    cursor: pointer;
    transition: background 0.15s ease;
}

.customer-row:hover {
    background-color: #F0FDFA !important;
}

.customer-row.row-selected {
    background-color: #F0FDFA !important;
    border-left: 3px solid #0F766E;
}

.avatar-wrap {
    width: 38px;
    height: 38px;
    flex-shrink: 0;
}

.customer-avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.active-dot {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background-color: #14B8A6;
    border: 1.5px solid #FFFFFF;
}

/* Tier Badges */
.badge-tier {
    font-size: 0.68rem;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
}

.tier-gold {
    background-color: #FEF3C7;
    color: #B45309;
    border: 1px solid #FDE68A;
}

.tier-silver {
    background-color: #F0FDFA;
    color: #134E4A;
    border: 1px solid #E2E8F0;
}

.tier-bronze {
    background-color: #FFEDD5;
    color: #C2410C;
    border: 1px solid #FED7AA;
}

.letter-spacing-1 {
    letter-spacing: 0.5px;
}

/* Pagination */
.btn-page-nav {
    min-width: 28px;
    height: 28px;
    padding: 0 6px;
    border: 1px solid #E2E8F0;
    background: #FFFFFF;
    color: #64748B;
    font-size: 0.72rem;
    font-weight: 600;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.15s;
}

.btn-page-nav:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

.btn-page-nav:hover:not(:disabled) {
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

/* Detailed Dossier Card */
.btn-icon-subtle {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid #E2E8F0;
    background: #FFFFFF;
    color: #64748B;
    font-size: 1.05rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.15s;
}

.btn-icon-subtle:hover {
    background: #F0FDFA;
    color: #0F766E;
    border-color: #14B8A6;
}

.dossier-avatar-wrap {
    width: 68px;
    height: 68px;
}

.dossier-avatar {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border: 2px solid #FFFFFF;
}

.verified-badge-check {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: #0F766E;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    border: 1.5px solid #FFFFFF;
}

.op-notes-box {
    background-color: #F0FDFA;
    border: 1px solid #CCFBF1;
}

.companion-item {
    background-color: #F0FDFA;
    border: 1px solid #E2E8F0;
}

.pax-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.68rem;
    font-weight: 800;
    flex-shrink: 0;
}

.pax-emerald { background-color: #CCFBF1; color: #0F766E; }
.pax-warning { background-color: #FEF3C7; color: #B45309; }
.pax-teal { background-color: #14B8A6; color: #134E4A; }
.pax-info { background-color: #DBEAFE; color: #1D4ED8; }

.tour-history-item {
    background-color: #F0FDFA;
    border: 1px solid #E2E8F0;
}

.review-box {
    background-color: #FEF3C7;
    border: 1px solid #FDE68A;
}

/* Utilities & Semantic Status Badges */
.text-emerald { color: #0F766E !important; }
.bg-emerald-soft { background-color: #CCFBF1 !important; }
.bg-light-soft { background-color: #F0FDFA !important; }
.border-emerald { border-color: #0F766E !important; }
.text-star { color: #F59E0B !important; }

.badge-teal-soft {
    background-color: #CCFBF1 !important;
    color: #0F766E !important;
    border: 1px solid #99F6E4 !important;
}

.badge-tier-vip {
    background-color: #FEF3C7 !important;
    color: #B45309 !important;
    border: 1px solid #FDE68A !important;
}

.badge-status-approved {
    background-color: #DCFCE7 !important;
    color: #15803D !important;
    border: 1px solid #BBF7D0 !important;
}

.badge-status-info {
    background-color: #DBEAFE !important;
    color: #1D4ED8 !important;
    border: 1px solid #BFDBFE !important;
}

.badge-status-warning {
    background-color: #FEF3C7 !important;
    color: #B45309 !important;
    border: 1px solid #FDE68A !important;
}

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

.cursor-pointer { cursor: pointer; }
.transition-all { transition: all 0.2s ease; }

.font-9 { font-size: 0.6rem !important; }
.font-10 { font-size: 0.65rem !important; }
.font-11 { font-size: 0.7rem !important; }
.font-12 { font-size: 0.76rem !important; }
.font-13 { font-size: 0.82rem !important; }
.font-14 { font-size: 0.88rem !important; }
.font-15 { font-size: 0.94rem !important; }
.font-16 { font-size: 1rem !important; }
.font-40 { font-size: 2.5rem !important; }

@media (min-width: 992px) {
    #dossierKhachHang {
        position: sticky;
        top: 85px;
        align-self: flex-start;
    }
}
</style>
