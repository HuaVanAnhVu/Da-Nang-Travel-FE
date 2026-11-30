<template>
    <div class="user-management-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border" style="background-color: #E6F4F8; border-color: rgba(18, 103, 130, 0.25) !important;">
                    <span class="pulse-dot"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">User Account Management</span>
                </div>
                <h2 class="page-title fw-bold mb-1 font-24" style="color: #172B4D;">Quản Lý Tài Khoản Người Dùng</h2>
                <p class="font-13 mb-0" style="max-width: 820px; color: #64748B;">
                    Quản lý định danh thành viên, thông tin liên hệ, phân cấp thứ hạng tiêu dùng tích lũy và kiểm soát trạng thái hoạt động trên toàn sàn.
                </p>
            </div>

            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-2xs d-flex align-items-center gap-1"
                    @click="xuatDanhSach" :disabled="dang_xuat_file">
                    <i class="bx bx-download font-16" style="color: #126782;"></i>
                    <span>{{ dang_xuat_file ? 'Đang xuất...' : 'Xuất Dữ Liệu' }}</span>
                </button>
                <button class="btn btn-coastal-primary rounded-pill px-4 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1 text-white"
                    @click="moModalThem">
                    <i class="bx bx-user-plus font-16"></i>
                    <span>Thêm Người Dùng Mới</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Metrics Cards -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: Tổng người dùng -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TỔNG NGƯỜI DÙNG</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #172B4D;">{{ danhSachNguoiDung.length }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #E6F4F8; color: #126782; border: 1px solid rgba(18, 103, 130, 0.2);">
                                    Tài khoản
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 44px; height: 44px;">
                            <i class="bx bx-group font-22" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Đã đăng ký trong hệ sinh thái
                    </div>
                </div>
            </div>

            <!-- KPI 2: Đang hoạt động -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">HOẠT ĐỘNG</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #15803D;">{{ tongHoatDong }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                    Khả dụng
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DCFCE7; width: 44px; height: 44px;">
                            <i class="bx bx-check-shield font-22" style="color: #15803D;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Tài khoản hợp lệ đang truy cập
                    </div>
                </div>
            </div>

            <!-- KPI 3: Tạm khóa / Ngưng -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TẠM KHÓA</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #B91C1C;">{{ tongBiKhoa }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                                    Đang khóa
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEE2E2; width: 44px; height: 44px;">
                            <i class="bx bx-lock-alt font-22" style="color: #B91C1C;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Bị tạm ngưng hoặc chưa kích hoạt
                    </div>
                </div>
            </div>

            <!-- KPI 4: Tổng chi tiêu toàn sàn -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TỔNG CHI TIÊU</div>
                            <div class="d-flex align-items-center gap-1 mt-1">
                                <span class="font-22 fw-bold" style="color: #126782;">{{ dinhDangVND(tongChiTieu) }}</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 44px; height: 44px;">
                            <i class="bx bx-wallet font-22" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Tổng tích lũy đơn tour toàn hệ thống
                    </div>
                </div>
            </div>
        </div>

        <!-- Filter & Search Bar -->
        <div class="card border-0 rounded-4 shadow-xs bg-white mb-4 p-3">
            <div class="row g-2 align-items-center">
                <div class="col-12 col-xl-4 col-md-4">
                    <div class="search-input-box position-relative">
                        <i class="bx bx-search position-absolute top-50 translate-middle-y text-muted font-16" style="left: 14px;"></i>
                        <input 
                            type="text" 
                            class="form-control form-control-sm rounded-pill ps-5 pe-3 font-12 bg-light border-light-subtle" 
                            placeholder="Tìm kiếm theo họ tên, email, số điện thoại..."
                            v-model="tuKhoaTimKiem"
                        />
                    </div>
                </div>

                <!-- Bộ lọc vai trò hệ thống -->
                <div class="col-6 col-xl-2 col-md-2">
                    <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="loc_vai_tro">
                        <option value="">-- Tất cả vai trò --</option>
                        <option value="admin">ADMIN</option>
                        <option value="doi_tac">Đại diện của đối tác</option>
                        <option value="du_khach">Du khách</option>
                    </select>
                </div>

                <div class="col-6 col-xl-2 col-md-2">
                    <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="loc_hang">
                        <option value="">-- Tất cả hạng --</option>
                        <option value="diamond">VIP Kim Cương (≥ 30tr)</option>
                        <option value="gold">VIP Vàng (10tr - 30tr)</option>
                        <option value="silver">Thành viên Bạc (2tr - 10tr)</option>
                        <option value="bronze">Thành viên Đồng (&lt; 2tr)</option>
                    </select>
                </div>

                <div class="col-6 col-xl-2 col-md-2">
                    <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="loc_trang_thai">
                        <option value="">-- Trạng thái --</option>
                        <option value="1">Đang hoạt động</option>
                        <option value="0">Tạm khóa</option>
                    </select>
                </div>

                <div class="col-6 col-xl-2 col-md-2 text-end d-flex align-items-center justify-content-end gap-2">
                    <span class="font-12 text-muted">Hiển thị: <b>{{ danhSachNguoiDungLoc.length }} / {{ danhSachNguoiDung.length }}</b></span>
                    <button class="btn btn-sm btn-icon-round text-muted" @click="datLaiBoLoc" title="Làm mới bộ lọc">
                        <i class="bx bx-refresh font-18"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- 1 Bảng Duy Nhất: Master Users Table (Chỉ gồm 7 cột theo đúng yêu cầu) -->
        <div class="card border-0 rounded-4 shadow-xs bg-white overflow-hidden d-flex flex-column justify-content-between mb-4">
            <div>
                <!-- Table Header Bar -->
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 p-3 px-4 border-bottom bg-white">
                    <div>
                        <h6 class="fw-bold text-dark font-14 mb-0.5">Danh Sách Người Dùng &amp; Hạng Thành Viên</h6>
                        <small class="text-muted font-11">Bảng quản lý tài khoản người dùng, thứ hạng chi tiêu và trạng thái tài khoản</small>
                    </div>
                </div>

                <!-- Table Responsive: ĐÚNG 7 CỘT THEO YÊU CẦU: STT, Họ và tên, Email, số điện thoại, Thành viên, trạng thái, ACTION -->
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0 user-table">
                        <thead style="background-color: #F5F7FA; border-bottom: 1px solid #E2E8F0;">
                            <tr class="font-11 text-muted text-uppercase tracking-wide">
                                <!-- Cột 1: STT -->
                                <th class="ps-4 py-3 text-center" style="width: 5%;">#</th>
                                <!-- Cột 2: Họ và tên -->
                                <th class="py-3" style="width: 23%;">HỌ VÀ TÊN</th>
                                <!-- Cột 3: Email -->
                                <th class="py-3" style="width: 20%;">EMAIL</th>
                                <!-- Cột 4: Số điện thoại -->
                                <th class="py-3" style="width: 14%;">SỐ ĐIỆN THOẠI</th>
                                <!-- Cột 5: Thành viên -->
                                <th class="py-3" style="width: 18%;">THÀNH VIÊN</th>
                                <!-- Cột 6: Trạng thái -->
                                <th class="py-3 text-center" style="width: 10%;">TRẠNG THÁI</th>
                                <!-- Cột 7: ACTION -->
                                <th class="py-3 pe-4 text-center" style="width: 10%;">ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(user, index) in danhSachNguoiDungPhanTrang" :key="user.id || user.ma_nguoi_dung" class="table-row-hover">
                                <!-- 1. STT -->
                                <td class="ps-4 py-3 align-middle text-center fw-bold text-muted font-12">
                                    {{ (trang_hien_tai - 1) * so_muc_moi_trang + index + 1 }}
                                </td>

                                <!-- 2. Họ và tên -->
                                <td class="py-3 align-middle">
                                    <div class="d-flex align-items-center gap-2-5">
                                        <div class="user-avatar-wrap position-relative flex-shrink-0">
                                            <img v-if="user.anh_dai_dien" :src="layUrlAnh(user.anh_dai_dien)" alt="avatar" class="user-avatar-img rounded-circle object-fit-cover border" />
                                            <div v-else class="user-avatar-fallback rounded-circle d-flex align-items-center justify-content-center fw-bold text-white font-12"
                                                :style="{ backgroundColor: layMauAvatar(user.ho_va_ten || user.ho_ten) }">
                                                {{ layChuCaiDau(user.ho_va_ten || user.ho_ten) }}
                                            </div>
                                        </div>
                                        <div>
                                            <div class="font-13 fw-bold text-dark d-flex align-items-center gap-1">
                                                <span>{{ user.ho_va_ten || user.ho_ten || 'Chưa đặt tên' }}</span>
                                                <!-- Dấu tích chỉ hiển thị khi tài khoản đã kích hoạt -->
                                                <i v-if="user.is_kich_hoat == 1 || user.is_xac_thuc == 1" 
                                                   class="bx bxs-check-circle text-primary font-14" 
                                                   title="Tài khoản đã kích hoạt"></i>
                                            </div>
                                            <div class="font-11 text-muted d-flex align-items-center gap-1 mt-0.5">
                                                <span class="badge rounded-pill border font-10 px-2 py-0.5"
                                                    :class="{
                                                        'bg-danger-subtle text-danger border-danger-subtle fw-bold': user.vai_tro_he_thong === 'admin' || user.ten_chuc_vu === 'ADMIN',
                                                        'bg-warning-subtle text-warning-emphasis border-warning-subtle fw-bold': user.vai_tro_he_thong === 'doi_tac' || user.ten_chuc_vu === 'Đại diện của đối tác',
                                                        'bg-light text-secondary border': (!user.vai_tro_he_thong || user.vai_tro_he_thong === 'du_khach') && user.ten_chuc_vu !== 'ADMIN' && user.ten_chuc_vu !== 'Đại diện của đối tác'
                                                    }">
                                                    {{ user.ten_chuc_vu || (user.vai_tro_he_thong === 'admin' ? 'ADMIN' : (user.vai_tro_he_thong === 'doi_tac' ? 'Đại diện của đối tác' : 'Du khách')) }}
                                                </span>
                                                <span v-if="user.dia_chi" class="text-truncate" style="max-width: 160px;" :title="user.dia_chi">
                                                    • {{ user.dia_chi }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </td>

                                <!-- 3. Email -->
                                <td class="py-3 align-middle">
                                    <div class="d-flex align-items-center gap-1-5 font-12 text-dark">
                                        <i class="bx bx-envelope text-secondary font-14"></i>
                                        <span class="font-mono">{{ user.email }}</span>
                                    </div>
                                </td>

                                <!-- 4. Số điện thoại -->
                                <td class="py-3 align-middle">
                                    <div class="d-flex align-items-center gap-1-5 font-12">
                                        <i class="bx bx-phone text-secondary font-14"></i>
                                        <span v-if="user.so_dien_thoai" class="font-mono text-dark fw-medium">{{ dinhDangSdt(user.so_dien_thoai) }}</span>
                                        <span v-else class="text-muted fst-italic font-11">Chưa cập nhật</span>
                                    </div>
                                </td>

                                <!-- 5. Thành viên (Xếp hạng theo mức chi tiêu tích lũy thực tế) -->
                                <td class="py-3 align-middle">
                                    <div>
                                        <!-- Badge Hạng -->
                                        <span class="badge rounded-pill font-11 fw-bold px-2-5 py-1 d-inline-flex align-items-center gap-1 border shadow-2xs"
                                            :style="{
                                                backgroundColor: user.bg_hang || '#FFEDD5',
                                                color: user.color_hang || '#C2410C',
                                                borderColor: user.border_hang || '#FED7AA'
                                            }">
                                            <i :class="user.icon_hang || 'bx bx-award'" class="font-12"></i>
                                            <span>Hạng {{ user.ten_hang || 'Đồng' }}</span>
                                        </span>

                                        <!-- Dòng hiển thị chi tiêu & số đơn đặt -->
                                        <div class="mt-1 font-11">
                                            <span class="fw-bold" style="color: #172B4D;">
                                                {{ dinhDangVND(user.tong_chi_tieu) }}
                                            </span>
                                            <span class="text-muted font-10 ms-1">
                                                ({{ user.so_don_dat || 0 }} đơn tour)
                                            </span>
                                        </div>
                                    </div>
                                </td>

                                <!-- 6. Trạng thái (Toggle Hoạt động / Tạm khóa) -->
                                <td class="py-3 text-center align-middle">
                                    <button @click="doiTrangThai(user)" v-if="user.trang_thai == 1 || user.trang_thai === 'hoat_dong'"
                                        class="btn btn-sm rounded-pill px-3 font-11 fw-semibold shadow-2xs"
                                        style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;"
                                        title="Nhấp để tạm khóa tài khoản này">
                                        Hoạt động
                                    </button>
                                    <button @click="doiTrangThai(user)" v-else
                                        class="btn btn-sm rounded-pill px-3 font-11 fw-semibold shadow-2xs"
                                        style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;"
                                        title="Nhấp để kích hoạt lại tài khoản này">
                                        Tạm khóa
                                    </button>
                                </td>

                                <!-- 7. ACTION (Chỉ 1 nút mở Modal Chi tiết người dùng) -->
                                <td class="py-3 pe-4 text-center align-middle text-nowrap">
                                    <button class="btn btn-sm btn-coastal-outline rounded-pill px-3 font-11 fw-semibold shadow-2xs d-inline-flex align-items-center gap-1"
                                        @click="moModalChiTiet(user)" title="Xem chi tiết người dùng">
                                        <i class="bx bx-show font-14"></i>
                                        <span>Chi tiết</span>
                                    </button>
                                </td>
                            </tr>

                            <!-- Empty State -->
                            <tr v-if="danhSachNguoiDungLoc.length === 0">
                                <td colspan="7" class="text-center py-5 text-muted">
                                    <i class="bx bx-search-alt fs-2 d-block mb-2 text-secondary"></i>
                                    <span class="font-13">Không tìm thấy tài khoản người dùng nào phù hợp với bộ lọc</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Table Footer -->
            <div class="p-3 px-4 border-top bg-light d-flex justify-content-between align-items-center flex-wrap gap-2">
                <div class="d-flex align-items-center gap-3 text-muted font-12">
                    <span>
                        Hiển thị <b>{{ danhSachNguoiDungLoc.length > 0 ? (trang_hien_tai - 1) * so_muc_moi_trang + 1 : 0 }} – {{ Math.min(trang_hien_tai * so_muc_moi_trang, danhSachNguoiDungLoc.length) }}</b> trong tổng số <b>{{ danhSachNguoiDungLoc.length }}</b> người dùng
                    </span>
                    <div class="font-11 text-muted d-none d-lg-flex align-items-center gap-2">
                        <span class="d-inline-flex align-items-center gap-1">
                            <span class="tier-dot" style="background-color: #17BEBB;"></span> Kim Cương
                        </span>
                        <span class="d-inline-flex align-items-center gap-1">
                            <span class="tier-dot" style="background-color: #FFB454;"></span> Vàng
                        </span>
                        <span class="d-inline-flex align-items-center gap-1">
                            <span class="tier-dot" style="background-color: #64748B;"></span> Bạc
                        </span>
                        <span class="d-inline-flex align-items-center gap-1">
                            <span class="tier-dot" style="background-color: #C2410C;"></span> Đồng
                        </span>
                    </div>
                </div>

                <!-- Pagination Controls -->
                <div class="d-flex align-items-center gap-1">
                    <button class="btn btn-sm btn-icon-round text-muted" :disabled="trang_hien_tai === 1" @click="trang_hien_tai--">
                        <i class="bx bx-chevron-left font-18"></i>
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
                        <i class="bx bx-chevron-right font-18"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- ==================== MODAL THÊM MỚI NGƯỜI DÙNG ==================== -->
        <div class="modal fade" id="modalThemNguoiDung" tabindex="-1" aria-hidden="true" ref="modalThemNguoiDung">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round" style="background-color: #E6F4F8; color: #126782;">
                                <i class="bx bx-user-plus font-18"></i>
                            </div>
                            <div>
                                <h6 class="modal-title fw-bold text-dark font-15 mb-0">Thêm Mới Tài Khoản Người Dùng</h6>
                                <small class="text-muted font-11">Nhập thông tin cá nhân và thiết lập tài khoản</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Họ và Tên <span class="text-danger">*</span></label>
                            <input type="text" class="form-control rounded-3 font-12" placeholder="Ví dụ: Nguyễn Văn A"
                                v-model="formTaoNguoiDung.ho_va_ten" />
                        </div>

                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Địa Chỉ Email <span class="text-danger">*</span></label>
                            <input type="email" class="form-control rounded-3 font-12" placeholder="nguyenvana@gmail.com"
                                v-model="formTaoNguoiDung.email" />
                        </div>

                        <div class="mb-3">
                            <label class="form-label font-12 fw-bold text-dark">Mật Khẩu Khởi Tạo <span class="text-danger">*</span></label>
                            <input type="password" class="form-control rounded-3 font-12" placeholder="Tối thiểu 6 ký tự..."
                                v-model="formTaoNguoiDung.mat_khau" />
                        </div>

                        <div class="row g-2 mb-3">
                            <div class="col-6">
                                <label class="form-label font-12 fw-bold text-dark">Số Điện Thoại</label>
                                <input type="text" class="form-control rounded-3 font-12" placeholder="0905123456"
                                    v-model="formTaoNguoiDung.so_dien_thoai" />
                            </div>
                            <div class="col-6">
                                <label class="form-label font-12 fw-bold text-dark">Trạng Thái Hoạt Động</label>
                                <select class="form-select rounded-3 font-12" v-model="formTaoNguoiDung.trang_thai">
                                    <option :value="1">Hoạt động</option>
                                    <option :value="0">Tạm khóa</option>
                                </select>
                            </div>
                        </div>

                        <div class="mb-2">
                            <label class="form-label font-12 fw-bold text-dark">Địa Chỉ Thường Trú</label>
                            <input type="text" class="form-control rounded-3 font-12" placeholder="Ví dụ: Hải Châu, Đà Nẵng"
                                v-model="formTaoNguoiDung.dia_chi" />
                        </div>
                    </div>

                    <div class="modal-footer border-top p-3 px-4 bg-light d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-4 font-12 fw-semibold" data-bs-dismiss="modal">
                            Hủy bỏ
                        </button>
                        <button type="button" class="btn btn-coastal-primary rounded-pill px-4 font-12 fw-bold text-white" @click="themMoiNguoiDung">
                            <i class="bx bx-check me-1"></i> Lưu Người Dùng
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- ==================== MODAL CHI TIẾT NGƯỜI DÙNG ==================== -->
        <div class="modal fade" id="modalChiTietNguoiDung" tabindex="-1" aria-hidden="true" ref="modalChiTietNguoiDung">
            <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round" style="background-color: #E6F4F8; color: #126782;">
                                <i class="bx bx-id-card font-18"></i>
                            </div>
                            <div>
                                <h6 class="modal-title fw-bold text-dark font-15 mb-0">Chi Tiết Người Dùng</h6>
                                <small class="text-muted font-11">Toàn bộ thông tin hồ sơ tài khoản #ND-{{ chi_tiet_nguoi_dung.ma_nguoi_dung || chi_tiet_nguoi_dung.id }}</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>

                    <div class="modal-body p-4">
                        <!-- Khối hồ sơ tổng quan & ảnh đại diện -->
                        <div class="p-3 rounded-4 border mb-4 d-flex flex-wrap align-items-center gap-3" style="background-color: #F5FAFC;">
                            <div class="flex-shrink-0">
                                <img v-if="chi_tiet_nguoi_dung.anh_dai_dien"
                                    :src="layUrlAnh(chi_tiet_nguoi_dung.anh_dai_dien)"
                                    alt="Ảnh đại diện người dùng"
                                    class="detail-avatar-img rounded-circle object-fit-cover border shadow-2xs" />
                                <div v-else
                                    class="detail-avatar-fallback rounded-circle d-flex align-items-center justify-content-center fw-bold text-white font-24 shadow-2xs"
                                    :style="{ backgroundColor: layMauAvatar(chi_tiet_nguoi_dung.ho_va_ten || chi_tiet_nguoi_dung.ho_ten) }">
                                    {{ layChuCaiDau(chi_tiet_nguoi_dung.ho_va_ten || chi_tiet_nguoi_dung.ho_ten) }}
                                </div>
                            </div>
                            <div class="flex-grow-1 min-w-0">
                                <div class="d-flex align-items-center gap-2 flex-wrap mb-1">
                                    <h5 class="fw-bold text-dark mb-0 font-16">
                                        {{ chi_tiet_nguoi_dung.ho_va_ten || chi_tiet_nguoi_dung.ho_ten || 'Chưa đặt tên' }}
                                    </h5>
                                    <i v-if="chi_tiet_nguoi_dung.is_kich_hoat == 1 || chi_tiet_nguoi_dung.is_xac_thuc == 1"
                                        class="bx bxs-check-circle text-primary font-16" title="Đã xác thực email"></i>
                                </div>
                                <div class="font-12 text-muted font-mono mb-2">
                                    {{ chi_tiet_nguoi_dung.email || 'Chưa cập nhật email' }}
                                </div>
                                <div class="d-flex flex-wrap align-items-center gap-2">
                                    <!-- Vai trò hệ thống -->
                                    <span class="badge rounded-pill font-11 px-2-5 py-1 border"
                                        :class="{
                                            'bg-danger-subtle text-danger border-danger-subtle fw-bold': chi_tiet_nguoi_dung.vai_tro_he_thong === 'admin' || chi_tiet_nguoi_dung.ten_chuc_vu === 'ADMIN',
                                            'bg-warning-subtle text-warning-emphasis border-warning-subtle fw-bold': chi_tiet_nguoi_dung.vai_tro_he_thong === 'doi_tac' || chi_tiet_nguoi_dung.ten_chuc_vu === 'Đại diện của đối tác',
                                            'bg-light text-secondary border': (!chi_tiet_nguoi_dung.vai_tro_he_thong || chi_tiet_nguoi_dung.vai_tro_he_thong === 'du_khach') && chi_tiet_nguoi_dung.ten_chuc_vu !== 'ADMIN' && chi_tiet_nguoi_dung.ten_chuc_vu !== 'Đại diện của đối tác'
                                        }">
                                        {{ chi_tiet_nguoi_dung.ten_chuc_vu || (chi_tiet_nguoi_dung.vai_tro_he_thong === 'admin' ? 'ADMIN' : (chi_tiet_nguoi_dung.vai_tro_he_thong === 'doi_tac' ? 'Đại diện của đối tác' : 'Du khách')) }}
                                    </span>

                                    <span class="badge rounded-pill font-11 fw-bold px-2-5 py-1 d-inline-flex align-items-center gap-1 border"
                                        :style="{
                                            backgroundColor: chi_tiet_nguoi_dung.bg_hang || '#FFEDD5',
                                            color: chi_tiet_nguoi_dung.color_hang || '#C2410C',
                                            borderColor: chi_tiet_nguoi_dung.border_hang || '#FED7AA'
                                        }">
                                        <i :class="chi_tiet_nguoi_dung.icon_hang || 'bx bx-award'" class="font-12"></i>
                                        <span>Hạng {{ chi_tiet_nguoi_dung.ten_hang || 'Đồng' }}</span>
                                    </span>

                                    <span v-if="chi_tiet_nguoi_dung.trang_thai == 1 || chi_tiet_nguoi_dung.trang_thai === 'hoat_dong'"
                                        class="badge rounded-pill font-11 px-2-5 py-1"
                                        style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                        Hoạt động
                                    </span>
                                    <span v-else
                                        class="badge rounded-pill font-11 px-2-5 py-1"
                                        style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                                        Tạm khóa
                                    </span>

                                    <span v-if="chi_tiet_nguoi_dung.is_kich_hoat == 1 || chi_tiet_nguoi_dung.is_xac_thuc == 1"
                                        class="badge rounded-pill font-11 px-2-5 py-1"
                                        style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;">
                                        Email đã xác thực
                                    </span>
                                    <span v-else
                                        class="badge rounded-pill font-11 px-2-5 py-1"
                                        style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                                        Email chưa xác thực
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Lưới thông tin đầy đủ (Không hiển thị mật khẩu) -->
                        <div class="row g-3">
                            <div class="col-12 col-md-6">
                                <div class="p-3 rounded-3 border bg-white h-100">
                                    <div class="font-11 text-muted fw-semibold text-uppercase mb-1">Mã người dùng</div>
                                    <div class="font-13 fw-bold text-dark font-mono">#ND-{{ chi_tiet_nguoi_dung.ma_nguoi_dung || chi_tiet_nguoi_dung.id }}</div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6">
                                <div class="p-3 rounded-3 border bg-white h-100">
                                    <div class="font-11 text-muted fw-semibold text-uppercase mb-1">Họ và tên</div>
                                    <div class="font-13 fw-bold text-dark">{{ chi_tiet_nguoi_dung.ho_va_ten || chi_tiet_nguoi_dung.ho_ten || 'Chưa cập nhật' }}</div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6">
                                <div class="p-3 rounded-3 border bg-white h-100">
                                    <div class="font-11 text-muted fw-semibold text-uppercase mb-1">Địa chỉ Email</div>
                                    <div class="font-13 text-dark font-mono">{{ chi_tiet_nguoi_dung.email || 'Chưa cập nhật' }}</div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6">
                                <div class="p-3 rounded-3 border bg-white h-100">
                                    <div class="font-11 text-muted fw-semibold text-uppercase mb-1">Số điện thoại</div>
                                    <div class="font-13 text-dark font-mono">{{ chi_tiet_nguoi_dung.so_dien_thoai ? dinhDangSdt(chi_tiet_nguoi_dung.so_dien_thoai) : 'Chưa cập nhật' }}</div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6">
                                <div class="p-3 rounded-3 border bg-white h-100">
                                    <div class="font-11 text-muted fw-semibold text-uppercase mb-1">Ngày sinh</div>
                                    <div class="font-13 text-dark">{{ chi_tiet_nguoi_dung.ngay_sinh ? dinhDangNgay(chi_tiet_nguoi_dung.ngay_sinh) : 'Chưa cập nhật' }}</div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6">
                                <div class="p-3 rounded-3 border bg-white h-100">
                                    <div class="font-11 text-muted fw-semibold text-uppercase mb-1">Tổng chi tiêu &amp; Đơn tour</div>
                                    <div class="font-13 fw-bold text-dark">
                                        {{ dinhDangVND(chi_tiet_nguoi_dung.tong_chi_tieu) }}
                                        <span class="text-muted fw-normal font-11 ms-1">({{ chi_tiet_nguoi_dung.so_don_dat || 0 }} đơn tour)</span>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="p-3 rounded-3 border bg-white">
                                    <div class="font-11 text-muted fw-semibold text-uppercase mb-1">Địa chỉ thường trú</div>
                                    <div class="font-13 text-dark">{{ chi_tiet_nguoi_dung.dia_chi || 'Chưa cập nhật' }}</div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6">
                                <div class="p-3 rounded-3 border bg-white h-100">
                                    <div class="font-11 text-muted fw-semibold text-uppercase mb-1">Ngày tạo tài khoản</div>
                                    <div class="font-12 text-dark">{{ chi_tiet_nguoi_dung.created_at ? dinhDangNgayGio(chi_tiet_nguoi_dung.created_at) : 'Chưa có thông tin' }}</div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6">
                                <div class="p-3 rounded-3 border bg-white h-100">
                                    <div class="font-11 text-muted fw-semibold text-uppercase mb-1">Cập nhật lần cuối</div>
                                    <div class="font-12 text-dark">{{ chi_tiet_nguoi_dung.updated_at ? dinhDangNgayGio(chi_tiet_nguoi_dung.updated_at) : 'Chưa có thông tin' }}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="modal-footer border-top p-3 px-4 bg-light d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-4 font-12 fw-semibold" data-bs-dismiss="modal">
                            Đóng
                        </button>
                        <button type="button" class="btn btn-coastal-primary rounded-pill px-4 font-12 fw-bold text-white" @click="moModalCapNhatTuChiTiet">
                            <i class="bx bx-edit me-1"></i> Cập nhật
                        </button>
                        <button type="button" class="btn btn-coastal-danger rounded-pill px-4 font-12 fw-bold" @click="moModalXoaTuChiTiet">
                            <i class="bx bx-trash me-1"></i> Xóa
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- ==================== MODAL CẬP NHẬT NGƯỜI DÙNG ==================== -->
        <div class="modal fade" id="modalSuaNguoiDung" tabindex="-1" aria-hidden="true" ref="modalSuaNguoiDung">
            <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom p-3 px-4 bg-light">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round" style="background-color: #E6F4F8; color: #126782;">
                                <i class="bx bx-edit font-18"></i>
                            </div>
                            <div>
                                <h6 class="modal-title fw-bold text-dark font-15 mb-0">Cập Nhật Thông Tin Người Dùng</h6>
                                <small class="text-muted font-11">Chỉnh sửa ảnh đại diện, thông tin hồ sơ và trạng thái tài khoản</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>

                    <div class="modal-body p-4">
                        <!-- Khu vực cập nhật ảnh đại diện -->
                        <div class="p-3 rounded-4 border mb-4" style="background-color: #F5FAFC;">
                            <label class="form-label font-12 fw-bold text-dark mb-2">Ảnh Đại Diện</label>
                            <div class="d-flex flex-wrap align-items-center gap-3">
                                <div class="flex-shrink-0">
                                    <img v-if="anhHienThiCapNhat"
                                        :src="anhHienThiCapNhat"
                                        alt="Ảnh đại diện xem trước"
                                        class="detail-avatar-img rounded-circle object-fit-cover border shadow-2xs" />
                                    <div v-else
                                        class="detail-avatar-fallback rounded-circle d-flex align-items-center justify-content-center fw-bold text-white font-24 shadow-2xs"
                                        :style="{ backgroundColor: layMauAvatar(formCapNhatNguoiDung.ho_va_ten) }">
                                        {{ layChuCaiDau(formCapNhatNguoiDung.ho_va_ten) }}
                                    </div>
                                </div>

                                <div class="flex-grow-1 min-w-0">
                                    <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                                        <input type="file"
                                            ref="inputAnhCapNhat"
                                            class="d-none"
                                            accept="image/jpeg,image/png,image/gif,image/webp"
                                            @change="chonAnhCapNhat" />
                                        <button type="button"
                                            class="btn btn-sm btn-coastal-outline rounded-pill px-3 font-11 fw-semibold d-inline-flex align-items-center gap-1"
                                            @click="$refs.inputAnhCapNhat.click()">
                                            <i class="bx bx-upload font-14"></i>
                                            <span>Chọn ảnh từ máy</span>
                                        </button>
                                        <button v-if="anhHienThiCapNhat"
                                            type="button"
                                            class="btn btn-sm btn-coastal-outline-danger rounded-pill px-3 font-11 fw-semibold d-inline-flex align-items-center gap-1"
                                            @click="xoaAnhTamCapNhat">
                                            <i class="bx bx-trash font-14"></i>
                                            <span>Xóa ảnh</span>
                                        </button>
                                    </div>
                                    <input type="text"
                                        class="form-control form-control-sm rounded-3 font-11"
                                        placeholder="Hoặc dán đường dẫn URL ảnh đại diện..."
                                        v-model="formCapNhatNguoiDung.anh_dai_dien"
                                        @input="khiNhapUrlAnh" />
                                    <small class="text-muted font-10 d-block mt-1">
                                        Hỗ trợ JPG, PNG, GIF, WEBP (tối đa 5MB) hoặc nhập trực tiếp URL ảnh.
                                    </small>
                                </div>
                            </div>
                        </div>

                        <div class="row g-3">
                            <div class="col-12 col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Họ và Tên <span class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="formCapNhatNguoiDung.ho_va_ten" />
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Địa Chỉ Email <span class="text-danger">*</span></label>
                                <input type="email" class="form-control rounded-3 font-12" v-model="formCapNhatNguoiDung.email" />
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Số Điện Thoại</label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="formCapNhatNguoiDung.so_dien_thoai" placeholder="0905123456" />
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Ngày Sinh</label>
                                <input type="date" class="form-control rounded-3 font-12" v-model="formCapNhatNguoiDung.ngay_sinh" />
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Trạng Thái Hoạt Động</label>
                                <select class="form-select rounded-3 font-12" v-model="formCapNhatNguoiDung.trang_thai">
                                    <option :value="1">Hoạt động</option>
                                    <option :value="0">Tạm khóa</option>
                                </select>
                            </div>

                            <div class="col-12 col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Xác Thực Email</label>
                                <select class="form-select rounded-3 font-12" v-model="formCapNhatNguoiDung.is_kich_hoat">
                                    <option :value="1">Đã xác thực</option>
                                    <option :value="0">Chưa xác thực</option>
                                </select>
                            </div>

                            <div class="col-12">
                                <label class="form-label font-12 fw-bold text-dark">Địa Chỉ Thường Trú</label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="formCapNhatNguoiDung.dia_chi" placeholder="Ví dụ: Hải Châu, Đà Nẵng" />
                            </div>
                        </div>
                    </div>

                    <div class="modal-footer border-top p-3 px-4 bg-light d-flex justify-content-end gap-2">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-4 font-12 fw-semibold" data-bs-dismiss="modal">
                            Đóng
                        </button>
                        <button type="button" class="btn btn-coastal-primary rounded-pill px-4 font-12 fw-bold text-white" @click="capNhatNguoiDung" :disabled="dang_cap_nhat">
                            <span v-if="dang_cap_nhat" class="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                            <i v-else class="bx bx-check me-1"></i> Lưu Thay Đổi
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- ==================== MODAL XÁC NHẬN XÓA ==================== -->
        <div class="modal fade" id="modalXoaNguoiDung" tabindex="-1" aria-hidden="true" ref="modalXoaNguoiDung">
            <div class="modal-dialog modal-dialog-centered modal-sm">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-body p-4 text-center">
                        <div class="icon-round mx-auto mb-3" style="width: 48px; height: 48px; background-color: #FEE2E2; color: #B91C1C;">
                            <i class="bx bx-trash font-24"></i>
                        </div>
                        <h6 class="fw-bold text-dark font-15 mb-2">Xác Nhận Xóa Tài Khoản?</h6>
                        <p class="text-muted font-12 mb-3">
                            Bạn có chắc chắn muốn xóa người dùng <b class="text-dark">{{ formXoaNguoiDung.ho_va_ten || formXoaNguoiDung.ho_ten }}</b> ({{ formXoaNguoiDung.email }}) khỏi hệ thống?
                        </p>
                        <div class="py-2 px-3 font-11 rounded-3 mb-0 text-start" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                            <i class="bx bx-info-circle me-1"></i> Dữ liệu lịch sử đơn tour đã phát sinh vẫn được lưu trữ theo quy định kế toán.
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 bg-light d-flex justify-content-center gap-2">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-4 font-12 fw-semibold" data-bs-dismiss="modal">
                            Hủy bỏ
                        </button>
                        <button type="button" class="btn btn-coastal-danger rounded-pill px-4 font-12 fw-bold" @click="xoaNguoiDung">
                            Xác Nhận Xóa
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
    name: 'QuanLyNguoiDungAdminComponent',
    data() {
        return {
            dang_xuat_file: false,
            tuKhoaTimKiem: '',
            loc_vai_tro: '',
            loc_hang: '',
            loc_trang_thai: '',
            danhSachNguoiDung: [],

            formTaoNguoiDung: {
                ho_va_ten: '',
                email: '',
                mat_khau: '',
                so_dien_thoai: '',
                dia_chi: '',
                trang_thai: 1
            },
            formCapNhatNguoiDung: {
                id: '',
                ma_nguoi_dung: '',
                ho_va_ten: '',
                email: '',
                so_dien_thoai: '',
                ngay_sinh: '',
                dia_chi: '',
                anh_dai_dien: '',
                trang_thai: 1,
                is_kich_hoat: 1
            },
            chi_tiet_nguoi_dung: {},
            file_anh_cap_nhat: null,
            anh_xem_truoc_cap_nhat: '',
            xoa_anh_cap_nhat: false,
            dang_cap_nhat: false,
            formXoaNguoiDung: {
                id: '',
                ma_nguoi_dung: '',
                ho_va_ten: '',
                ho_ten: '',
                email: ''
            },

            so_muc_moi_trang: 10,
            trang_hien_tai: 1,

            doiTuongModalThem: null,
            doiTuongModalChiTiet: null,
            doiTuongModalSua: null,
            doiTuongModalXoa: null
        };
    },
    computed: {
        anhHienThiCapNhat() {
            if (this.xoa_anh_cap_nhat) return '';
            if (this.anh_xem_truoc_cap_nhat) return this.anh_xem_truoc_cap_nhat;
            return this.formCapNhatNguoiDung.anh_dai_dien ? this.layUrlAnh(this.formCapNhatNguoiDung.anh_dai_dien) : '';
        },
        tongHoatDong() {
            return this.danhSachNguoiDung.filter(u => u.trang_thai == 1 || u.trang_thai === 'hoat_dong').length;
        },
        tongBiKhoa() {
            return this.danhSachNguoiDung.filter(u => u.trang_thai == 0 || u.trang_thai === 'khoa').length;
        },
        tongChiTieu() {
            return this.danhSachNguoiDung.reduce((sum, u) => sum + Number(u.tong_chi_tieu || 0), 0);
        },
        danhSachNguoiDungLoc() {
            let result = this.danhSachNguoiDung || [];

            // Lọc theo vai trò hệ thống (Du khách, ADMIN, Đại diện của đối tác)
            if (this.loc_vai_tro) {
                result = result.filter(item => {
                    const role = item.vai_tro_he_thong || (item.ten_chuc_vu === 'ADMIN' ? 'admin' : (item.ten_chuc_vu === 'Đại diện của đối tác' ? 'doi_tac' : 'du_khach'));
                    return role === this.loc_vai_tro;
                });
            }

            if (this.loc_trang_thai !== '') {
                result = result.filter(item => {
                    const statusVal = (item.trang_thai == 1 || item.trang_thai === 'hoat_dong') ? '1' : '0';
                    return statusVal === String(this.loc_trang_thai);
                });
            }

            if (this.loc_hang) {
                result = result.filter(item => item.hang_thanh_vien === this.loc_hang);
            }

            if (this.tuKhoaTimKiem) {
                const kw = this.tuKhoaTimKiem.toLowerCase().trim();
                result = result.filter(item => {
                    const name = (item.ho_va_ten || item.ho_ten || '').toLowerCase();
                    const email = (item.email || '').toLowerCase();
                    const phone = (item.so_dien_thoai || '').toLowerCase();
                    return name.includes(kw) || email.includes(kw) || phone.includes(kw);
                });
            }

            return result;
        },
        danhSachNguoiDungPhanTrang() {
            const start = (this.trang_hien_tai - 1) * this.so_muc_moi_trang;
            return this.danhSachNguoiDungLoc.slice(start, start + this.so_muc_moi_trang);
        },
        tongSoTrang() {
            return Math.ceil(this.danhSachNguoiDungLoc.length / this.so_muc_moi_trang) || 1;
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
        tuKhoaTimKiem() {
            this.trang_hien_tai = 1;
        },
        loc_vai_tro() {
            this.trang_hien_tai = 1;
        },
        loc_hang() {
            this.trang_hien_tai = 1;
        },
        loc_trang_thai() {
            this.trang_hien_tai = 1;
        }
    },
    mounted() {
        this.taiDuLieu();

        if (window.bootstrap) {
            if (this.$refs.modalThemNguoiDung) {
                this.doiTuongModalThem = new window.bootstrap.Modal(this.$refs.modalThemNguoiDung);
            }
            if (this.$refs.modalChiTietNguoiDung) {
                this.doiTuongModalChiTiet = new window.bootstrap.Modal(this.$refs.modalChiTietNguoiDung);
            }
            if (this.$refs.modalSuaNguoiDung) {
                this.doiTuongModalSua = new window.bootstrap.Modal(this.$refs.modalSuaNguoiDung);
            }
            if (this.$refs.modalXoaNguoiDung) {
                this.doiTuongModalXoa = new window.bootstrap.Modal(this.$refs.modalXoaNguoiDung);
            }
        }
    },
    beforeUnmount() {
        this.giaiPhongAnhXemTruoc();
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
        taiDuLieu() {
            api.get('/api/admin/nguoi-dung/get-data')
                .then(res => {
                    if (res.data.status) {
                        this.danhSachNguoiDung = res.data.data || [];
                    } else {
                        this.hienThongBao(res.data.message || 'Không thể tải danh sách người dùng', 'error');
                    }
                })
                .catch(error => {
                    console.error('Lỗi khi tải danh sách người dùng:', error);
                    this.hienThongBao('Lỗi máy chủ khi tải danh sách người dùng!', 'error');
                });
        },
        datLaiBoLoc() {
            this.tuKhoaTimKiem = '';
            this.loc_vai_tro = '';
            this.loc_hang = '';
            this.loc_trang_thai = '';
        },
        dinhDangVND(value) {
            const num = Number(value || 0);
            return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);
        },
        dinhDangSdt(phone) {
            if (!phone) return '';
            const cleaned = ('' + phone).replace(/\D/g, '');
            if (cleaned.length === 10) {
                return cleaned.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3');
            }
            return phone;
        },
        layUrlAnh(duongDan) {
            if (!duongDan) return '';
            if (/^(https?:|blob:|data:)/i.test(duongDan)) {
                return duongDan;
            }
            const baseUrl = String(api.defaults.baseURL || import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
            return `${baseUrl}/${String(duongDan).replace(/^\/+/, '')}`;
        },
        dinhDangNgay(dateStr) {
            if (!dateStr) return '';
            const raw = String(dateStr).slice(0, 10);
            const parts = raw.split('-');
            if (parts.length === 3) {
                return `${parts[2]}/${parts[1]}/${parts[0]}`;
            }
            return raw;
        },
        dinhDangNgayGio(dateStr) {
            if (!dateStr) return '';
            const date = new Date(dateStr);
            if (Number.isNaN(date.getTime())) return String(dateStr);
            return date.toLocaleString('vi-VN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        },
        giaiPhongAnhXemTruoc() {
            if (this.anh_xem_truoc_cap_nhat && this.anh_xem_truoc_cap_nhat.startsWith('blob:')) {
                URL.revokeObjectURL(this.anh_xem_truoc_cap_nhat);
            }
            this.anh_xem_truoc_cap_nhat = '';
        },
        layChuCaiDau(name) {
            if (!name) return 'U';
            const parts = name.trim().split(' ');
            if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
            return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
        },
        layMauAvatar(name) {
            if (!name) return '#64748B';
            const colors = [
                '#126782', '#102A43', '#0E5369', '#15803D',
                '#1D4ED8', '#B45309', '#B91C1C', '#0E7490'
            ];
            let hash = 0;
            for (let i = 0; i < name.length; i++) {
                hash = name.charCodeAt(i) + ((hash << 5) - hash);
            }
            return colors[Math.abs(hash) % colors.length];
        },

        // --- Thêm Mới ---
        moModalThem() {
            this.formTaoNguoiDung = {
                ho_va_ten: '',
                email: '',
                mat_khau: '',
                so_dien_thoai: '',
                dia_chi: '',
                trang_thai: 1
            };
            if (this.doiTuongModalThem) {
                this.doiTuongModalThem.show();
            }
        },
        themMoiNguoiDung() {
            if (!this.formTaoNguoiDung.ho_va_ten.trim()) {
                this.hienThongBao('Vui lòng nhập họ và tên người dùng!', 'warning');
                return;
            }
            if (!this.formTaoNguoiDung.email.trim()) {
                this.hienThongBao('Vui lòng nhập địa chỉ email!', 'warning');
                return;
            }
            if (!this.formTaoNguoiDung.mat_khau || this.formTaoNguoiDung.mat_khau.length < 6) {
                this.hienThongBao('Mật khẩu phải có ít nhất 6 ký tự!', 'warning');
                return;
            }

            api.post('/api/admin/nguoi-dung/store', this.formTaoNguoiDung)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Thêm mới người dùng thành công!', 'success');
                        this.taiDuLieu();
                        if (this.doiTuongModalThem) this.doiTuongModalThem.hide();
                    } else {
                        this.hienThongBao(res.data.message || 'Thêm người dùng thất bại!', 'error');
                    }
                })
                .catch(error => {
                    console.error(error);
                    let msg = 'Có lỗi xảy ra khi thêm người dùng!';
                    if (error.response && error.response.data) {
                        if (error.response.data.errors) {
                            const errs = error.response.data.errors;
                            const firstKey = Object.keys(errs)[0];
                            msg = errs[firstKey][0];
                        } else if (error.response.data.message) {
                            msg = error.response.data.message;
                        }
                    }
                    this.hienThongBao(msg, 'error');
                });
        },

        // --- Chi Tiết Người Dùng ---
        moModalChiTiet(user) {
            this.chi_tiet_nguoi_dung = { ...user };
            if (this.doiTuongModalChiTiet) {
                this.doiTuongModalChiTiet.show();
            }
        },
        moModalCapNhatTuChiTiet() {
            const nguoiDung = { ...this.chi_tiet_nguoi_dung };
            const modalEl = this.$refs.modalChiTietNguoiDung;
            if (modalEl && this.doiTuongModalChiTiet) {
                modalEl.addEventListener('hidden.bs.modal', () => {
                    this.moModalSua(nguoiDung);
                }, { once: true });
                this.doiTuongModalChiTiet.hide();
            } else {
                this.moModalSua(nguoiDung);
            }
        },
        moModalXoaTuChiTiet() {
            const nguoiDung = { ...this.chi_tiet_nguoi_dung };
            const modalEl = this.$refs.modalChiTietNguoiDung;
            if (modalEl && this.doiTuongModalChiTiet) {
                modalEl.addEventListener('hidden.bs.modal', () => {
                    this.moModalXoa(nguoiDung);
                }, { once: true });
                this.doiTuongModalChiTiet.hide();
            } else {
                this.moModalXoa(nguoiDung);
            }
        },

        // --- Cập Nhật ---
        moModalSua(user) {
            this.giaiPhongAnhXemTruoc();
            this.file_anh_cap_nhat = null;
            this.xoa_anh_cap_nhat = false;
            if (this.$refs.inputAnhCapNhat) {
                this.$refs.inputAnhCapNhat.value = '';
            }

            this.formCapNhatNguoiDung = {
                id: user.id || user.ma_nguoi_dung,
                ma_nguoi_dung: user.id || user.ma_nguoi_dung,
                ho_va_ten: user.ho_va_ten || user.ho_ten || '',
                email: user.email || '',
                so_dien_thoai: user.so_dien_thoai || '',
                ngay_sinh: user.ngay_sinh ? String(user.ngay_sinh).slice(0, 10) : '',
                dia_chi: user.dia_chi || '',
                anh_dai_dien: user.anh_dai_dien || '',
                trang_thai: (user.trang_thai == 1 || user.trang_thai === 'hoat_dong') ? 1 : 0,
                is_kich_hoat: (user.is_kich_hoat == 1 || user.is_xac_thuc == 1) ? 1 : 0
            };
            if (this.doiTuongModalSua) {
                this.doiTuongModalSua.show();
            }
        },
        chonAnhCapNhat(event) {
            const file = event.target.files && event.target.files[0];
            if (!file) return;

            const dinhDangChoPhep = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
            if (!dinhDangChoPhep.includes(file.type)) {
                this.hienThongBao('Chỉ hỗ trợ ảnh định dạng JPG, PNG, GIF hoặc WEBP!', 'warning');
                event.target.value = '';
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                this.hienThongBao('Dung lượng ảnh tối đa là 5MB!', 'warning');
                event.target.value = '';
                return;
            }

            this.giaiPhongAnhXemTruoc();
            this.file_anh_cap_nhat = file;
            this.anh_xem_truoc_cap_nhat = URL.createObjectURL(file);
            this.xoa_anh_cap_nhat = false;
        },
        khiNhapUrlAnh() {
            if (this.file_anh_cap_nhat) {
                this.file_anh_cap_nhat = null;
                this.giaiPhongAnhXemTruoc();
                if (this.$refs.inputAnhCapNhat) {
                    this.$refs.inputAnhCapNhat.value = '';
                }
            }
            this.xoa_anh_cap_nhat = false;
        },
        xoaAnhTamCapNhat() {
            this.giaiPhongAnhXemTruoc();
            this.file_anh_cap_nhat = null;
            this.formCapNhatNguoiDung.anh_dai_dien = '';
            this.xoa_anh_cap_nhat = true;
            if (this.$refs.inputAnhCapNhat) {
                this.$refs.inputAnhCapNhat.value = '';
            }
        },
        capNhatNguoiDung() {
            if (!this.formCapNhatNguoiDung.ho_va_ten.trim()) {
                this.hienThongBao('Vui lòng nhập họ và tên người dùng!', 'warning');
                return;
            }
            if (!this.formCapNhatNguoiDung.email.trim()) {
                this.hienThongBao('Vui lòng nhập địa chỉ email!', 'warning');
                return;
            }

            const formData = new FormData();
            formData.append('id', this.formCapNhatNguoiDung.id);
            formData.append('ma_nguoi_dung', this.formCapNhatNguoiDung.ma_nguoi_dung);
            formData.append('ho_va_ten', this.formCapNhatNguoiDung.ho_va_ten.trim());
            formData.append('email', this.formCapNhatNguoiDung.email.trim());
            formData.append('so_dien_thoai', this.formCapNhatNguoiDung.so_dien_thoai || '');
            formData.append('ngay_sinh', this.formCapNhatNguoiDung.ngay_sinh || '');
            formData.append('dia_chi', this.formCapNhatNguoiDung.dia_chi || '');
            formData.append('trang_thai', String(this.formCapNhatNguoiDung.trang_thai));
            formData.append('is_kich_hoat', String(this.formCapNhatNguoiDung.is_kich_hoat));

            if (this.file_anh_cap_nhat) {
                formData.append('anh_dai_dien', this.file_anh_cap_nhat);
            } else if (this.xoa_anh_cap_nhat) {
                formData.append('xoa_anh_dai_dien', '1');
            } else if (this.formCapNhatNguoiDung.anh_dai_dien && this.formCapNhatNguoiDung.anh_dai_dien.trim()) {
                formData.append('anh_dai_dien', this.formCapNhatNguoiDung.anh_dai_dien.trim());
            }

            this.dang_cap_nhat = true;
            api.post('/api/admin/nguoi-dung/update', formData)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Cập nhật người dùng thành công!', 'success');
                        this.taiDuLieu();
                        this.giaiPhongAnhXemTruoc();
                        this.file_anh_cap_nhat = null;
                        this.xoa_anh_cap_nhat = false;
                        if (this.doiTuongModalSua) this.doiTuongModalSua.hide();
                    } else {
                        this.hienThongBao(res.data.message || 'Cập nhật thất bại!', 'error');
                    }
                })
                .catch(error => {
                    console.error(error);
                    let msg = 'Có lỗi xảy ra khi cập nhật!';
                    if (error.response && error.response.data) {
                        if (error.response.data.errors) {
                            const errs = error.response.data.errors;
                            const firstKey = Object.keys(errs)[0];
                            msg = errs[firstKey][0];
                        } else if (error.response.data.message) {
                            msg = error.response.data.message;
                        }
                    }
                    this.hienThongBao(msg, 'error');
                })
                .finally(() => {
                    this.dang_cap_nhat = false;
                });
        },

        // --- Xóa ---
        moModalXoa(user) {
            this.formXoaNguoiDung = {
                id: user.id || user.ma_nguoi_dung,
                ma_nguoi_dung: user.id || user.ma_nguoi_dung,
                ho_va_ten: user.ho_va_ten || user.ho_ten,
                ho_ten: user.ho_va_ten || user.ho_ten,
                email: user.email
            };
            if (this.doiTuongModalXoa) {
                this.doiTuongModalXoa.show();
            }
        },
        xoaNguoiDung() {
            api.post('/api/admin/nguoi-dung/delete', { id: this.formXoaNguoiDung.id })
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Xóa người dùng thành công!', 'success');
                        this.taiDuLieu();
                        if (this.doiTuongModalXoa) this.doiTuongModalXoa.hide();
                    } else {
                        this.hienThongBao(res.data.message || 'Xóa thất bại!', 'error');
                    }
                })
                .catch(error => {
                    console.error(error);
                    let msg = 'Có lỗi xảy ra khi xóa người dùng!';
                    if (error.response && error.response.data) {
                        if (error.response.data.errors) {
                            const errs = error.response.data.errors;
                            const firstKey = Object.keys(errs)[0];
                            msg = errs[firstKey][0];
                        } else if (error.response.data.message) {
                            msg = error.response.data.message;
                        }
                    }
                    this.hienThongBao(msg, 'error');
                });
        },

        // --- Đổi trạng thái ---
        doiTrangThai(user) {
            api.post('/api/admin/nguoi-dung/change-status', { id: user.id || user.ma_nguoi_dung })
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Đổi trạng thái thành công!', 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Đổi trạng thái thất bại!', 'error');
                    }
                })
                .catch(error => {
                    console.error(error);
                    this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
                });
        },

        // --- Xuất CSV ---
        xuatDanhSach() {
            this.dang_xuat_file = true;
            try {
                const dataRows = this.danhSachNguoiDungLoc && this.danhSachNguoiDungLoc.length > 0 ? this.danhSachNguoiDungLoc : this.danhSachNguoiDung;
                if (!dataRows || dataRows.length === 0) {
                    this.hienThongBao('Không có dữ liệu người dùng để xuất file!', 'warning');
                    return;
                }

                let csvContent = '\uFEFF';
                csvContent += 'STT,Ho va Ten,Email,So Dien Thoai,Hang Thanh Vien,Tong Chi Tieu (VND),So Don Dat,Trang Thai\n';

                dataRows.forEach((item, index) => {
                    const row = [
                        index + 1,
                        `"${(item.ho_va_ten || item.ho_ten || '').replace(/"/g, '""')}"`,
                        `"${(item.email || '').replace(/"/g, '""')}"`,
                        `"${(item.so_dien_thoai || '').replace(/"/g, '""')}"`,
                        `"${(item.ten_hang || 'Đồng').replace(/"/g, '""')}"`,
                        item.tong_chi_tieu || 0,
                        item.so_don_dat || 0,
                        (item.trang_thai == 1 || item.trang_thai === 'hoat_dong') ? 'Hoạt động' : 'Tạm khóa'
                    ];
                    csvContent += row.join(',') + '\n';
                });

                const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.setAttribute('href', url);
                link.setAttribute('download', `danh_sach_nguoi_dung_${new Date().toISOString().slice(0, 10)}.csv`);
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                this.hienThongBao('Xuất file CSV danh sách người dùng thành công!', 'success');
            } catch (err) {
                console.error('Lỗi xuất CSV:', err);
                this.hienThongBao('Lỗi khi xuất file CSV!', 'error');
            } finally {
                this.dang_xuat_file = false;
            }
        }
    }
};
</script>

<style scoped>
.user-management-page {
    background-color: #F5F7FA;
    color: #172B4D;
    min-height: 100vh;
}

.font-28 { font-size: 28px !important; }
.font-24 { font-size: 24px !important; }
.font-22 { font-size: 22px !important; }
.font-18 { font-size: 18px !important; }
.font-16 { font-size: 16px !important; }
.font-15 { font-size: 15px !important; }
.font-14 { font-size: 14px !important; }
.font-13 { font-size: 13px !important; }
.font-12 { font-size: 12px !important; }
.font-11 { font-size: 11px !important; }
.font-10 { font-size: 10px !important; }

.font-mono {
    font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
}

.pulse-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #17BEBB;
    display: inline-block;
    box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7);
    animation: pulseCoastal 2s infinite;
}

@keyframes pulseCoastal {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(23, 190, 187, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0); }
}

.btn-coastal-primary {
    background-color: #126782;
    border: 1px solid #126782;
    color: #FFFFFF;
    transition: all 0.2s ease;
}
.btn-coastal-primary:hover:not(:disabled) {
    background-color: #0E5369;
    border-color: #0E5369;
    color: #FFFFFF;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
}

.btn-coastal-outline {
    background-color: #FFFFFF;
    border: 1px solid #126782;
    color: #126782;
    transition: all 0.2s ease;
}
.btn-coastal-outline:hover {
    background-color: #126782;
    border-color: #126782;
    color: #FFFFFF;
}

.btn-coastal-danger {
    background-color: #FEE2E2;
    border: 1px solid #FECACA;
    color: #B91C1C;
    transition: all 0.2s ease;
}
.btn-coastal-danger:hover {
    background-color: #DC2626;
    border-color: #DC2626;
    color: #FFFFFF;
}

.btn-coastal-outline-danger {
    background-color: #FFFFFF;
    border: 1px solid #FECACA;
    color: #B91C1C;
    transition: all 0.2s ease;
}
.btn-coastal-outline-danger:hover {
    background-color: #DC2626;
    border-color: #DC2626;
    color: #FFFFFF;
}

.shadow-xs { box-shadow: 0 1px 3px rgba(16, 42, 67, 0.05); }
.shadow-2xs { box-shadow: 0 1px 2px rgba(16, 42, 67, 0.04); }

.user-avatar-wrap {
    width: 38px;
    height: 38px;
}

.user-avatar-img,
.user-avatar-fallback {
    width: 38px;
    height: 38px;
}

.detail-avatar-img,
.detail-avatar-fallback {
    width: 84px;
    height: 84px;
}

/* 2 Nút Icon Tròn 32x32px Chuẩn theo ChucVu/index.vue */
.btn-action-pill {
    width: 32px;
    height: 32px;
    min-width: 32px;
    min-height: 32px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50% !important;
    line-height: 1;
    flex-shrink: 0;
    transition: all 0.15s ease-in-out;
}
.btn-action-pill:hover:not(:disabled) {
    transform: translateY(-1px);
}
.btn-action-pill:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

.btn-icon-round {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
}
.btn-icon-round:hover {
    background-color: #E6F4F8;
    color: #126782;
}

.pagination-circle-btn {
    width: 32px;
    height: 32px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid #E2E8F0;
    color: #64748B;
    font-weight: 600;
    font-size: 12px;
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

.icon-round {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.tier-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.p-2-5 { padding: 10px; }
.gap-1-5 { gap: 6px; }
.gap-2-5 { gap: 10px; }
.tracking-wider { letter-spacing: 0.05em; }
.tracking-wide { letter-spacing: 0.025em; }

.table-row-hover:hover {
    background-color: #F5FAFC;
}
</style>
