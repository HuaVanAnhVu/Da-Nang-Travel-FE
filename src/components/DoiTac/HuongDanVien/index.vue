<template>
    <div class="p-3 p-lg-4 huong-dan-vien-page">
        <!-- 1. Page Header & Action Bar -->
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border border-emerald-soft bg-emerald-soft text-emerald font-11 fw-bold text-uppercase tracking-wider">
                    <span class="pulse-dot-emerald"></span>
                    <span>Tour Staff &amp; Guide Operations</span>
                </div>
                <h3 class="fw-bold text-dark mb-1 font-22">Quản Lý Hướng Dẫn Viên &amp; Nhân Sự Tour</h3>
                <p class="text-muted font-13 mb-0" style="max-width: 780px;">
                    Quản lý thẻ hành nghề Sở Du Lịch, phân công tuyến tour, quyền hạn điều hành và hồ sơ hướng dẫn viên cho doanh nghiệp du lịch.
                </p>
            </div>

            <!-- Top Actions -->
            <div class="d-flex flex-wrap align-items-center gap-2">
                <button class="btn btn-outline-secondary rounded-pill px-3 py-2 font-12 fw-semibold shadow-2xs d-flex align-items-center gap-1 bg-white" @click="moModalMaTran">
                    <i class="bx bx-grid-alt font-16 text-emerald"></i>
                    <span>Ma Trận Phân Quyền</span>
                </button>
                <button class="btn btn-outline-secondary rounded-pill px-3 py-2 font-12 fw-semibold shadow-2xs d-flex align-items-center gap-1 bg-white" @click="xuatDanhSach">
                    <i class="bx bx-download font-16 text-muted"></i>
                    <span>Xuất Excel</span>
                </button>
                <button class="btn btn-emerald-primary text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1" @click="moModalThemMoi">
                    <i class="bx bx-plus font-16"></i>
                    <span>Thêm Hướng Dẫn Viên Mới</span>
                </button>
            </div>
        </div>

        <!-- 2. Metric KPI Cards (4 metrics across) -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: Total Staff -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">TỔNG NHÂN SỰ HDV</div>
                            <div class="d-flex align-items-baseline gap-1 mt-1">
                                <span class="font-22 fw-bold text-dark font-mono">{{ thongKe.total || danhSachNhanVien.length }}</span>
                                <span class="text-muted font-11">nhân sự</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-emerald-soft" style="width: 42px; height: 42px;">
                            <i class="bx bx-user-pin font-22 text-emerald"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Đội ngũ hướng dẫn viên thuộc công ty
                    </div>
                </div>
            </div>

            <!-- Metric 2: Active Staff -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">SẴN SÀNG NHẬN TOUR</div>
                            <div class="d-flex align-items-baseline gap-1 mt-1">
                                <span class="font-22 fw-bold text-success font-mono">{{ thongKe.active || demHoatDong }}</span>
                                <span class="text-muted font-11">đang hoạt động</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-success-subtle" style="width: 42px; height: 42px;">
                            <i class="bx bx-check-shield font-22 text-success"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Sẵn sàng điều phối nhận đoàn khách
                    </div>
                </div>
            </div>

            <!-- Metric 3: Lead Tour Guides -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">HDV TRƯỞNG (LEAD GUIDE)</div>
                            <div class="d-flex align-items-baseline gap-1 mt-1">
                                <span class="font-22 fw-bold text-primary font-mono">{{ thongKe.lead_guides || demHdvTruong }}</span>
                                <span class="text-muted font-11">trưởng đoàn</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-primary-subtle" style="width: 42px; height: 42px;">
                            <i class="bx bx-crown font-22 text-primary"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Phụ trách điều hành toàn bộ lịch trình
                    </div>
                </div>
            </div>

            <!-- Metric 4: Tour Dispatchers -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">ĐIỀU PHỐI VIÊN LỮ HÀNH</div>
                            <div class="d-flex align-items-baseline gap-1 mt-1">
                                <span class="font-22 fw-bold font-mono" style="color: #0F766E;">{{ thongKe.dispatchers || demDieuPhoiVien }}</span>
                                <span class="text-muted font-11">điều phối</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #CCFBF1; width: 42px; height: 42px;">
                            <i class="bx bx-compass font-22" style="color: #0F766E;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Quản lý chỗ trống, booking và đối tác
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Filter & Search Bar -->
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white mb-4">
            <div class="row g-2 align-items-center">
                <!-- Search Input -->
                <div class="col-12 col-md-5">
                    <div class="input-group">
                        <span class="input-group-text bg-light border-end-0 text-muted">
                            <i class="bx bx-search"></i>
                        </span>
                        <input 
                            type="text" 
                            class="form-control border-start-0 bg-light font-12" 
                            placeholder="Tìm theo tên, SĐT, số thẻ HDV, tuyến điểm phụ trách..."
                            v-model="tuKhoaTimKiem"
                        />
                    </div>
                </div>

                <!-- Filter by Role -->
                <div class="col-6 col-md-3">
                    <select class="form-select bg-light font-12" v-model="locVaiTro">
                        <option value="all">Tất cả chức danh / vai trò</option>
                        <option value="LEAD TOUR GUIDE">Hướng Dẫn Viên Trưởng</option>
                        <option value="TOUR DISPATCHER">Điều Phối Viên Lữ Hành</option>
                        <option value="LOCAL TOUR GUIDE">Hướng Dẫn Viên Tại Điểm</option>
                        <option value="TOUR GUIDE">Hướng Dẫn Viên Du Lịch</option>
                    </select>
                </div>

                <!-- Filter by Status -->
                <div class="col-6 col-md-2">
                    <select class="form-select bg-light font-12" v-model="locTrangThai">
                        <option value="all">Tất cả trạng thái</option>
                        <option value="active">Đang hoạt động</option>
                        <option value="inactive">Tạm nghỉ / Khóa</option>
                    </select>
                </div>

                <!-- Reset button -->
                <div class="col-12 col-md-2 text-md-end">
                    <button class="btn btn-light border w-100 rounded-3 font-12 py-1-5 text-muted" @click="datLaiBoLoc">
                        <i class="bx bx-reset me-1"></i>Đặt Lại
                    </button>
                </div>
            </div>
        </div>

        <!-- 4. Staff Cards Grid (Image 3 Style) -->
        <div v-if="dangTai" class="text-center py-5">
            <div class="spinner-border text-emerald" role="status">
                <span class="visually-hidden">Đang tải...</span>
            </div>
            <p class="text-muted mt-2 font-13">Đang tải danh sách hướng dẫn viên...</p>
        </div>

        <div v-else-if="danhSachNhanVienDaLoc.length === 0" class="card border-0 shadow-sm rounded-4 p-5 bg-white text-center">
            <i class="bx bx-user-x font-40 text-muted mb-2 d-block"></i>
            <h6 class="text-dark fw-bold mb-1">Không tìm thấy hướng dẫn viên nào phù hợp</h6>
            <p class="text-muted font-12 mb-3">Thử thay đổi từ khóa tìm kiếm hoặc bấm nút "+ Thêm Hướng Dẫn Viên Mới".</p>
            <div>
                <button class="btn btn-emerald-primary text-white rounded-pill px-4 py-1-5 font-12 fw-bold" @click="moModalThemMoi">
                    + Thêm Hướng Dẫn Viên Mới
                </button>
            </div>
        </div>

        <div v-else class="row g-3">
            <div class="col-12 col-md-6 col-xl-4" v-for="nhanVien in danhSachNhanVienDaLoc" :key="nhanVien.id || nhanVien.ma_nhan_vien">
                <div class="sub-account-card p-3 rounded-4 border bg-white h-100 position-relative d-flex flex-column justify-content-between shadow-2xs hover-shadow">
                    <div>
                        <!-- Card Top Badges -->
                        <div class="d-flex align-items-center justify-content-between mb-3">
                            <span class="badge font-9 px-2-5 py-1 rounded-pill fw-bold text-uppercase" :class="nhanVien.lopHuyHieuVaiTro">
                                {{ nhanVien.role_code || 'TOUR GUIDE' }}
                            </span>
                            <div class="d-flex align-items-center gap-1">
                                <span class="status-indicator-dot" :class="nhanVien.is_active ? 'bg-approved-dot' : 'bg-secondary'"></span>
                                <small class="font-10 fw-semibold" :class="nhanVien.is_active ? 'text-success' : 'text-muted'">
                                    {{ nhanVien.is_active ? 'Hoạt động' : 'Tạm khóa' }}
                                </small>
                            </div>
                        </div>

                        <!-- Avatar & Info -->
                        <div class="d-flex align-items-center gap-3 mb-3">
                            <div class="position-relative flex-shrink-0">
                                <img 
                                    :src="nhanVien.avatar || ('https://ui-avatars.com/api/?name=' + encodeURIComponent(nhanVien.ho_ten) + '&background=0f766e&color=fff&size=140')" 
                                    :alt="nhanVien.ho_ten" 
                                    class="sub-avatar rounded-circle border shadow-2xs object-fit-cover" 
                                    @error="$event.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(nhanVien.ho_ten) + '&background=0f766e&color=fff&size=140'"
                                />
                                <span class="avatar-status-badge" :class="nhanVien.is_active ? 'bg-success' : 'bg-secondary'"></span>
                            </div>
                            <div class="min-w-0">
                                <h6 class="fw-bold text-dark mb-0 font-14 text-truncate" :title="nhanVien.ho_ten">{{ nhanVien.ho_ten }}</h6>
                                <div class="font-11 fw-semibold text-truncate" :style="{ color: nhanVien.role_color || '#0F766E' }">
                                    {{ nhanVien.chuc_vu || 'Hướng Dẫn Viên' }}
                                </div>
                                <div class="font-11 text-muted text-truncate font-mono" :title="nhanVien.email">{{ nhanVien.email }}</div>
                            </div>
                        </div>

                        <!-- License card & Contact info Box -->
                        <div class="p-2-5 bg-light-soft rounded-3 mb-2 border">
                            <div class="d-flex justify-content-between align-items-center font-11 mb-1">
                                <span class="text-muted">Số thẻ HDV:</span>
                                <strong class="text-dark font-monospace">{{ nhanVien.so_the_huong_dan_vien || 'Chưa cập nhật' }}</strong>
                            </div>
                            <div class="d-flex justify-content-between align-items-center font-11 mb-1">
                                <span class="text-muted">Hotline/SĐT:</span>
                                <strong class="text-emerald font-mono">{{ nhanVien.so_dien_thoai }}</strong>
                            </div>
                            <div v-if="nhanVien.ngon_ngu" class="d-flex justify-content-between align-items-center font-11 mb-1">
                                <span class="text-muted">Ngôn ngữ:</span>
                                <span class="text-dark fw-medium">{{ nhanVien.ngon_ngu }}</span>
                            </div>
                            <div v-if="nhanVien.chuyen_tuyen" class="font-11 text-muted text-truncate pt-1 border-top mt-1" :title="nhanVien.chuyen_tuyen">
                                <i class="bx bx-navigation text-deep-teal me-1"></i>Tuyến: <span class="text-dark">{{ nhanVien.chuyen_tuyen }}</span>
                            </div>
                        </div>

                        <!-- Permissions Pill List -->
                        <div class="permissions-box p-2 bg-light rounded-3 mb-3">
                            <span class="font-9 fw-bold text-muted text-uppercase d-block mb-1">Quyền Hạn Nghiệp Vụ:</span>
                            <div class="d-flex flex-wrap gap-1">
                                <span class="badge bg-white text-dark border font-10 px-2 py-0-5 rounded-pill" v-for="(quyen, chiSo) in nhanVien.permissions" :key="chiSo">
                                    <i :class="quyen.icon" class="me-1" :style="{ color: quyen.color }"></i> {{ quyen.name }}
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Card Footer with actions -->
                    <div class="d-flex align-items-center justify-content-between pt-2 border-top">
                        <span class="font-10 text-muted">
                            Đăng nhập: <strong class="text-dark">{{ nhanVien.last_login }}</strong>
                        </span>
                        <div class="d-flex align-items-center gap-1">
                            <button class="btn btn-sm btn-icon-round" @click="suaNhanVien(nhanVien)" title="Chỉnh sửa thông tin">
                                <i class="bx bx-edit font-15 text-muted"></i>
                            </button>
                            <button class="btn btn-sm btn-icon-round" @click="doiTrangThaiKhoaNhanVien(nhanVien)" :title="nhanVien.is_active ? 'Tạm khóa HDV' : 'Kích hoạt lại'">
                                <i :class="nhanVien.is_active ? 'bx bx-lock-open text-muted' : 'bx bx-lock text-danger'" class="font-15"></i>
                            </button>
                            <button class="btn btn-sm btn-icon-round" @click="xoaNhanVien(nhanVien)" title="Xóa khỏi danh sách">
                                <i class="bx bx-trash font-15 text-danger"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- MODAL 1: THÊM / CHỈNH SỬA HƯỚNG DẪN VIÊN -->
        <div class="modal fade" id="modalHuongDanVien" tabindex="-1" aria-hidden="true" ref="modalHuongDanVienRef">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="kpi-icon-wrap icon-emerald" style="width: 36px; height: 36px;">
                                <i class="bx bx-user-pin font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">
                                    {{ dangChinhSua ? 'Chỉnh Sửa Hồ Sơ Hướng Dẫn Viên' : 'Thêm Mới Hướng Dẫn Viên & Nhân Sự Tour' }}
                                </h5>
                                <small class="text-muted font-11">Thông tin phục vụ cấp quyền điều hành và thẻ hành nghề du lịch</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Họ và Tên HDV <span class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="bieuMauHdv.ho_ten" placeholder="VD: Đinh Thúy Kiều" />
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Số Điện Thoại / Hotline <span class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-12 font-mono" v-model="bieuMauHdv.so_dien_thoai" placeholder="VD: 0935223344" />
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Email liên hệ / Đăng nhập</label>
                                <input type="email" class="form-control rounded-3 font-12 font-mono" v-model="bieuMauHdv.email" placeholder="VD: thuykieu.guide@gmail.com" />
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Số Thẻ Hành Nghề HDV (Sở Du Lịch)</label>
                                <input type="text" class="form-control rounded-3 font-12 font-mono" v-model="bieuMauHdv.so_the_huong_dan_vien" placeholder="VD: HDV-ND-2024-012 (để trống tự tạo)" />
                            </div>

                            <div class="col-md-4">
                                <label class="form-label font-12 fw-bold text-dark">Vai Trò Nghiệp Vụ</label>
                                <select class="form-select rounded-3 font-12" v-model="bieuMauHdv.loai_the">
                                    <option value="noi_dia">Hướng Dẫn Viên Trưởng (Lead Guide)</option>
                                    <option value="quoc_te">Điều Phối Viên Lữ Hành (Dispatcher)</option>
                                    <option value="tai_diem">Hướng Dẫn Viên Tại Điểm (Local)</option>
                                </select>
                            </div>

                            <div class="col-md-4">
                                <label class="form-label font-12 fw-bold text-dark">Ngôn Ngữ Thuyết Minh</label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="bieuMauHdv.ngon_ngu" placeholder="VD: Tiếng Việt, Tiếng Anh" />
                            </div>

                            <div class="col-md-4">
                                <label class="form-label font-12 fw-bold text-dark">Kinh Nghiệm (Năm)</label>
                                <input type="number" class="form-control rounded-3 font-12 font-mono" v-model.number="bieuMauHdv.kinh_nghiem_nam" min="0" placeholder="VD: 3" />
                            </div>

                            <div class="col-12">
                                <label class="form-label font-12 fw-bold text-dark">Tuyến Điểm Tour Sở Trường / Phụ Trách</label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="bieuMauHdv.chuyen_tuyen" placeholder="VD: Chùa Nam Sơn, Chùa Linh Ứng Bãi Bụt, Chùa Tam Thai, Bà Nà Hills..." />
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Link Ảnh Đại Diện / Ảnh Thẻ</label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="bieuMauHdv.avatar" placeholder="https://..." />
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Trạng Thái Làm Việc</label>
                                <select class="form-select rounded-3 font-12" v-model="bieuMauHdv.trang_thai">
                                    <option :value="1">Hoạt động (Sẵn sàng nhận tour)</option>
                                    <option :value="0">Tạm nghỉ / Đang bận việc</option>
                                </select>
                            </div>

                            <div class="col-12">
                                <label class="form-label font-12 fw-bold text-dark">Ghi Chú Nghiệp Vụ</label>
                                <textarea class="form-control rounded-3 font-12" rows="2" v-model="bieuMauHdv.ghi_chu" placeholder="Kỹ năng chuyên môn, kinh nghiệm thực chiến hoặc ghi chú đặc biệt..."></textarea>
                            </div>
                        </div>
                    </div>

                    <div class="modal-footer border-top p-3 px-4 d-flex justify-content-between">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-12" data-bs-dismiss="modal">Hủy Bỏ</button>
                        <button type="button" class="btn btn-emerald-primary text-white rounded-pill px-4 font-12 fw-bold" @click="luuHuongDanVien" :disabled="dangLuu">
                            <i class="bx bx-save me-1" v-if="!dangLuu"></i>
                            <span class="spinner-border spinner-border-sm me-1" v-else></span>
                            {{ dangChinhSua ? 'Lưu Cập Nhật' : 'Tạo Hướng Dẫn Viên' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL 2: MA TRẬN PHÂN QUYỀN NHÂN VIÊN LỮ HÀNH -->
        <div class="modal fade" id="modalMaTranPhanQuyen" tabindex="-1" aria-hidden="true" ref="modalMaTranRef">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bx bx-grid-alt text-emerald font-20"></i>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Ma Trận Phân Quyền Nhân Viên Lữ Hành</h5>
                                <small class="text-muted font-11">Quy định thẩm quyền tác nghiệp chuẩn theo vai trò tài khoản B2B</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="table-responsive">
                            <table class="table table-bordered align-middle font-12 mb-0">
                                <thead class="table-light">
                                    <tr>
                                        <th style="min-width: 170px;">Chức Năng Nghiệp Vụ</th>
                                        <th class="text-center" style="width: 130px;">HDV Trưởng (Lead)</th>
                                        <th class="text-center" style="width: 130px;">Điều Phối Viên</th>
                                        <th class="text-center" style="width: 130px;">HDV Tại Điểm</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Xem Lịch Khởi Hành &amp; Chỗ Trống</strong></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Quét Mã E-ticket Check-in Khách</strong></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Xử Lý &amp; Xác Nhận Đặt Tour</strong></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-muted"><i class="bx bx-minus font-18"></i></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Thêm &amp; Điều Chỉnh Phương Tiện Tour</strong></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-muted"><i class="bx bx-minus font-18"></i></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Gửi Voucher Giảm Giá Cho Khách</strong></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-success"><i class="bx bx-check-circle font-18"></i></td>
                                        <td class="text-center text-muted"><i class="bx bx-minus font-18"></i></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Chỉnh Sửa Hồ Sơ Doanh Nghiệp</strong></td>
                                        <td class="text-center text-danger"><i class="bx bx-x-circle font-18"></i></td>
                                        <td class="text-center text-danger"><i class="bx bx-x-circle font-18"></i></td>
                                        <td class="text-center text-danger"><i class="bx bx-x-circle font-18"></i></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-emerald-primary text-white rounded-pill px-4 font-12 fw-bold" data-bs-dismiss="modal">Đã Hiểu</button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'DoiTacHuongDanVien',
    data() {
        return {
            dangTai: false,
            dangLuu: false,
            danhSachNhanVien: [],
            thongKe: {
                total: 0,
                active: 0,
                inactive: 0,
                lead_guides: 0,
                dispatchers: 0,
                local_guides: 0,
            },
            tuKhoaTimKiem: '',
            locVaiTro: 'all',
            locTrangThai: 'all',

            // Form state
            dangChinhSua: false,
            bieuMauHdv: {
                id: null,
                ma_nhan_vien: null,
                ho_ten: '',
                so_dien_thoai: '',
                email: '',
                so_the_huong_dan_vien: '',
                loai_the: 'noi_dia',
                ngon_ngu: 'Tiếng Việt',
                kinh_nghiem_nam: 3,
                chuyen_tuyen: '',
                avatar: '',
                trang_thai: 1,
                ghi_chu: '',
            },

            doiTuongModalHdv: null,
            doiTuongModalMaTran: null,
        };
    },
    computed: {
        demHoatDong() {
            return this.danhSachNhanVien.filter(muc => muc.is_active).length;
        },
        demHdvTruong() {
            return this.danhSachNhanVien.filter(muc => muc.role_code === 'LEAD TOUR GUIDE').length;
        },
        demDieuPhoiVien() {
            return this.danhSachNhanVien.filter(muc => muc.role_code === 'TOUR DISPATCHER').length;
        },
        danhSachNhanVienDaLoc() {
            let ketQua = [...this.danhSachNhanVien];

            // 1. Tìm kiếm từ khóa
            if (this.tuKhoaTimKiem && this.tuKhoaTimKiem.trim()) {
                const tuKhoa = this.tuKhoaTimKiem.trim().toLowerCase();
                ketQua = ketQua.filter(muc => 
                    (muc.ho_ten && muc.ho_ten.toLowerCase().includes(tuKhoa)) ||
                    (muc.so_dien_thoai && muc.so_dien_thoai.includes(tuKhoa)) ||
                    (muc.so_the_huong_dan_vien && muc.so_the_huong_dan_vien.toLowerCase().includes(tuKhoa)) ||
                    (muc.email && muc.email.toLowerCase().includes(tuKhoa)) ||
                    (muc.chuyen_tuyen && muc.chuyen_tuyen.toLowerCase().includes(tuKhoa))
                );
            }

            // 2. Lọc vai trò
            if (this.locVaiTro !== 'all') {
                ketQua = ketQua.filter(muc => muc.role_code === this.locVaiTro);
            }

            // 3. Lọc trạng thái
            if (this.locTrangThai === 'active') {
                ketQua = ketQua.filter(muc => muc.is_active);
            } else if (this.locTrangThai === 'inactive') {
                ketQua = ketQua.filter(muc => !muc.is_active);
            }

            return ketQua;
        }
    },
    mounted() {
        this.taiDuLieu();
        if (window.bootstrap) {
            if (this.$refs.modalHuongDanVienRef) {
                this.doiTuongModalHdv = new window.bootstrap.Modal(this.$refs.modalHuongDanVienRef);
            }
            if (this.$refs.modalMaTranRef) {
                this.doiTuongModalMaTran = new window.bootstrap.Modal(this.$refs.modalMaTranRef);
            }
        }
    },
    methods: {
        hienThongBao(thongBao, loai = 'info') {
            if (this.$toast) {
                if (loai === 'success') this.$toast.success(thongBao);
                else if (loai === 'error') this.$toast.error(thongBao);
                else if (loai === 'warning') this.$toast.warning(thongBao);
                else this.$toast.info(thongBao);
            } else {
                console.log(`[${loai.toUpperCase()}] ${thongBao}`);
            }
        },

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/huong-dan-vien/get-data')
                .then(res => {
                    if (res.data && res.data.status) {
                        const duLieuTho = res.data.data || [];
                        this.danhSachNhanVien = duLieuTho.map(nhanVien => {
                            let lopHuyHieu = 'badge-teal-soft text-emerald';
                            if (nhanVien.role_code === 'LEAD TOUR GUIDE') lopHuyHieu = 'badge-status-info text-info-semantic';
                            else if (nhanVien.role_code === 'LOCAL TOUR GUIDE') lopHuyHieu = 'badge-emerald-soft text-success';

                            return {
                                ...nhanVien,
                                lopHuyHieuVaiTro: lopHuyHieu,
                            };
                        });
                        this.thongKe = res.data.stats || {};
                    } else {
                        this.hienThongBao(res.data?.message || 'Không thể tải danh sách hướng dẫn viên!', 'error');
                    }
                })
                .catch(loi => {
                    console.error('Lỗi tải danh sách HDV:', loi);
                    this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        datLaiBoLoc() {
            this.tuKhoaTimKiem = '';
            this.locVaiTro = 'all';
            this.locTrangThai = 'all';
        },

        moModalThemMoi() {
            this.dangChinhSua = false;
            this.bieuMauHdv = {
                id: null,
                ma_nhan_vien: null,
                ho_ten: '',
                so_dien_thoai: '',
                email: '',
                so_the_huong_dan_vien: '',
                loai_the: 'noi_dia',
                ngon_ngu: 'Tiếng Việt',
                kinh_nghiem_nam: 3,
                chuyen_tuyen: '',
                avatar: '',
                trang_thai: 1,
                ghi_chu: '',
            };
            if (this.doiTuongModalHdv) this.doiTuongModalHdv.show();
        },

        suaNhanVien(nhanVien) {
            this.dangChinhSua = true;
            this.bieuMauHdv = {
                id: nhanVien.id || nhanVien.ma_nhan_vien,
                ma_nhan_vien: nhanVien.ma_nhan_vien,
                ho_ten: nhanVien.ho_ten || '',
                so_dien_thoai: nhanVien.so_dien_thoai || '',
                email: nhanVien.email || '',
                so_the_huong_dan_vien: nhanVien.so_the_huong_dan_vien || '',
                loai_the: nhanVien.loai_the || 'noi_dia',
                ngon_ngu: nhanVien.ngon_ngu || 'Tiếng Việt',
                kinh_nghiem_nam: nhanVien.kinh_nghiem_nam || 3,
                chuyen_tuyen: nhanVien.chuyen_tuyen || '',
                avatar: nhanVien.avatar || '',
                trang_thai: nhanVien.is_active ? 1 : 0,
                ghi_chu: nhanVien.ghi_chu || '',
            };
            if (this.doiTuongModalHdv) this.doiTuongModalHdv.show();
        },

        moModalMaTran() {
            if (this.doiTuongModalMaTran) this.doiTuongModalMaTran.show();
        },

        luuHuongDanVien() {
            if (!this.bieuMauHdv.ho_ten || !this.bieuMauHdv.ho_ten.trim()) {
                this.hienThongBao('Vui lòng nhập họ và tên hướng dẫn viên!', 'warning');
                return;
            }
            if (!this.bieuMauHdv.so_dien_thoai || !this.bieuMauHdv.so_dien_thoai.trim()) {
                this.hienThongBao('Vui lòng nhập số điện thoại liên hệ!', 'warning');
                return;
            }

            this.dangLuu = true;
            const duongDanApi = this.dangChinhSua ? '/api/doi-tac/huong-dan-vien/update' : '/api/doi-tac/huong-dan-vien/store';

            api.post(duongDanApi, this.bieuMauHdv)
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Lưu thông tin HDV thành công!', 'success');
                        if (this.doiTuongModalHdv) this.doiTuongModalHdv.hide();
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data?.message || 'Không thể lưu hướng dẫn viên!', 'error');
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi lưu HDV:', loi);
                    this.hienThongBao('Lỗi máy chủ khi lưu thông tin!', 'error');
                })
                .finally(() => {
                    this.dangLuu = false;
                });
        },

        doiTrangThaiKhoaNhanVien(nhanVien) {
            const nhanThaoTac = nhanVien.is_active ? 'tạm khóa' : 'kích hoạt lại';
            api.post('/api/doi-tac/huong-dan-vien/change-status', {
                ma_nhan_vien: nhanVien.ma_nhan_vien || nhanVien.id
            })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || `Đã ${nhanThaoTac} HDV thành công!`, 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data?.message || 'Thao tác thất bại!', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    this.hienThongBao('Lỗi máy chủ khi đổi trạng thái!', 'error');
                });
        },

        async xoaNhanVien(nhanVien) {
            if (!(await this.$xacNhan({ title: 'Xóa hướng dẫn viên', message: `Bạn có chắc chắn muốn xóa hướng dẫn viên "${nhanVien.ho_ten}" khỏi danh sách?`, confirmText: 'Xóa', variant: 'danger' }))) {
                return;
            }

            api.post('/api/doi-tac/huong-dan-vien/delete', {
                ma_nhan_vien: nhanVien.ma_nhan_vien || nhanVien.id
            })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Đã xóa hướng dẫn viên!', 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data?.message || 'Xóa thất bại!', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    this.hienThongBao('Lỗi máy chủ khi xóa HDV!', 'error');
                });
        },

        xuatDanhSach() {
            if (this.danhSachNhanVienDaLoc.length === 0) {
                this.hienThongBao('Không có dữ liệu hướng dẫn viên để xuất file!', 'warning');
                return;
            }

            const tieuDeCot = ['STT', 'Mã HDV', 'Họ Và Tên', 'Chức Vụ', 'Số Thẻ HDV', 'Số Điện Thoại', 'Email', 'Tuyến Điểm', 'Trạng Thái'];
            const cacDong = this.danhSachNhanVienDaLoc.map((muc, chiSo) => [
                chiSo + 1,
                muc.ma_nhan_vien,
                `"${(muc.ho_ten || '').replace(/"/g, '""')}"`,
                `"${(muc.chuc_vu || '').replace(/"/g, '""')}"`,
                `"${(muc.so_the_huong_dan_vien || '').replace(/"/g, '""')}"`,
                `"${(muc.so_dien_thoai || '').replace(/"/g, '""')}"`,
                `"${(muc.email || '').replace(/"/g, '""')}"`,
                `"${(muc.chuyen_tuyen || '').replace(/"/g, '""')}"`,
                muc.is_active ? 'Hoạt động' : 'Tạm khóa'
            ]);

            const noiDungCsv = '\uFEFF' + [tieuDeCot.join(','), ...cacDong.map(dong => dong.join(','))].join('\n');
            const tepCsv = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
            const theLienKet = document.createElement('a');
            theLienKet.href = URL.createObjectURL(tepCsv);
            theLienKet.download = `Danh_Sach_Huong_Dan_Vien_${new Date().toISOString().slice(0, 10)}.csv`;
            theLienKet.click();
            this.hienThongBao('Xuất danh sách hướng dẫn viên thành công!', 'success');
        }
    }
};
</script>

<style scoped>
.text-emerald { color: #0F766E !important; }
.bg-emerald-primary { background-color: #0F766E !important; }
.btn-emerald-primary {
    background-color: #0F766E !important;
    border-color: #0F766E !important;
}
.btn-emerald-primary:hover {
    background-color: #0D655E !important;
}

.bg-emerald-soft {
    background-color: #F0FDFA !important;
}
.border-emerald-soft {
    border-color: #CCFBF1 !important;
}

.pulse-dot-emerald {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #0F766E;
    box-shadow: 0 0 0 0 rgba(15, 118, 110, 0.7);
    animation: pulseEm 1.8s infinite;
}
@keyframes pulseEm {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(15, 118, 110, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0); }
}

.badge-status-info {
    background-color: #E0F2FE !important;
    color: #0369A1 !important;
    border: 1px solid #BAE6FD !important;
}
.badge-teal-soft {
    background-color: #CCFBF1 !important;
    color: #0F766E !important;
    border: 1px solid #99F6E4 !important;
}
.badge-emerald-soft {
    background-color: #DCFCE7 !important;
    color: #15803D !important;
    border: 1px solid #BBF7D0 !important;
}

.text-info-semantic { color: #0369A1 !important; }
.text-deep-teal { color: #115E59 !important; }

.status-indicator-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}
.bg-approved-dot { background-color: #10B981; }

.sub-avatar {
    width: 52px;
    height: 52px;
}
.avatar-status-badge {
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    border: 2px solid #FFFFFF;
}

.bg-light-soft {
    background-color: #F8FAFC;
}

.sub-account-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.sub-account-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(15, 118, 110, 0.08);
}

.btn-icon-round {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: #F8FAFC;
    border: 1px solid #E2E8F0;
    transition: all 0.15s ease;
}
.btn-icon-round:hover {
    background-color: #E2E8F0;
}

.kpi-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(15, 118, 110, 0.08);
}

.font-9 { font-size: 9px; }
.font-10 { font-size: 10px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
.font-13 { font-size: 13px; }
.font-14 { font-size: 14px; }
.font-15 { font-size: 15px; }
.font-16 { font-size: 16px; }
.font-20 { font-size: 20px; }
.font-22 { font-size: 22px; }
.font-40 { font-size: 40px; }

.shadow-2xs {
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}
.shadow-xs {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}
</style>
