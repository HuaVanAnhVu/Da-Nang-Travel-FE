<template>
    <div class="admin-account-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border border-pink-subtle" style="background-color: #E6F4F8;">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">Administrator Account Management</span>

                </div>
                <h2 class="page-title fw-bold text-dark mb-1 font-24">Quản Lý Tài Khoản Quản Trị Viên</h2>
                <p class="text-muted font-13 mb-0" style="max-width: 860px;">
                    Kiểm soát cơ cấu nhân sự điều hành, phân bổ chức vụ RBAC, giám sát phiên làm việc bảo mật và tra cứu lịch sử thao tác hệ thống Da Nang Smart Trip Planner.
                </p>
            </div>

            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-2" :disabled="dang_xuat_file" @click="xuatDanhSach">
                    <span v-if="dang_xuat_file" class="spinner-border spinner-border-sm" style="color: #126782;" role="status" aria-hidden="true"></span>
                    <i v-else class="bx bx-download font-16" style="color: #126782;"></i>
                    <span>{{ dang_xuat_file ? 'Đang Xuất File...' : 'Xuất Danh Sách Nhân Sự' }}</span>
                </button>
                <button class="btn btn-pink-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-xs d-flex align-items-center gap-1" @click="moModalThemAdmin">
                    <i class="bx bx-user-plus font-16"></i>
                    <span>Thêm Mới Quản Trị Viên</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Metrics Cards -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: Tổng Quản Trị Viên -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TỔNG QUẢN TRỊ VIÊN</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ danhSachAdmin.length }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #E6F4F8; color: #126782;">
                                    Tổng nhân sự
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 44px; height: 44px;">
                            <i class="bx bx-id-card font-22" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11 d-flex align-items-center gap-1">
                            <i class="bx bx-group font-13 text-secondary"></i>
                            Phủ các bộ phận vận hành cốt lõi
                        </small>
                    </div>
                </div>
            </div>

            <!-- KPI 2: Đang Hoạt Động -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">HOẠT ĐỘNG</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ danhSachAdmin.filter(d => d.tinh_trang == 1).length }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5 d-flex align-items-center gap-1" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                    <span class="dot-sm" style="background-color: #15803D;"></span> Khả dụng
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DCFCE7; border: 1px solid #BBF7D0; width: 44px; height: 44px;">
                            <i class="bx bx-check-circle font-22" style="color: #15803D;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11 d-flex align-items-center gap-1">
                            <i class="bx bx-desktop font-13 text-secondary"></i>
                            Tài khoản đang sẵn sàng phục vụ
                        </small>
                    </div>
                </div>
            </div>

            <!-- KPI 3: Tài Khoản Tạm Khóa -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TÀI KHOẢN TẠM KHÓA</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #B91C1C;">{{ danhSachAdmin.filter(d => d.tinh_trang == 0).length }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                                    Tạm ngưng
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEE2E2; border: 1px solid #FECACA; width: 44px; height: 44px;">
                            <i class="bx bx-lock-alt font-22" style="color: #B91C1C;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="font-11 d-flex align-items-center gap-1" style="color: #B91C1C;">
                            <i class="bx bx-error font-13"></i>
                            Đã tạm dừng quyền truy cập
                        </small>
                    </div>
                </div>
            </div>

            <!-- KPI 4: Chức Vụ Phân Quyền (Tự động tính từ danhSachAdmin) -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">CHỨC VỤ PHÂN QUYỀN</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #0E7D82;">{{ danhSachChucVuLoc.length }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #E3F7F6; color: #0E7D82;">
                                    Cơ cấu vai trò
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E3F7F6; width: 44px; height: 44px;">
                            <i class="bx bx-shield-quarter font-22" style="color: #0E7D82;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11 d-flex align-items-center gap-1">
                            <i class="bx bx-check-shield font-13" style="color: #15803D;"></i>
                            Đồng bộ từ danh sách nhân sự
                        </small>
                    </div>
                </div>
            </div>
        </div>

        <!-- Search & Filter Controls -->
        <div class="card border-0 rounded-4 shadow-xs bg-white mb-4">
            <div class="card-body p-3">
                <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <div class="d-flex flex-wrap align-items-center gap-2 flex-grow-1" style="max-width: 800px;">
                        <div class="search-input-box position-relative flex-grow-1" style="min-width: 280px;">
                            <i class="bx bx-search position-absolute top-50 translate-middle-y text-muted font-16" style="left: 14px;"></i>
                            <input type="text"
                                class="form-control form-control-sm rounded-pill ps-5 pe-3 font-12 bg-light border-light-subtle"
                                placeholder="Tìm tên, email công vụ, số điện thoại, chức vụ..."
                                v-model="tuKhoaTimKiem" />
                        </div>
                        <!-- Lọc chức vụ: v-for từ danhSachAdmin thông qua computed danhSachChucVuLoc -->
                        <div style="min-width: 180px;">
                            <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="loc_id_chuc_vu">
                                <option value="">-- Tất cả chức vụ --</option>
                                <option v-for="cv in danhSachChucVuLoc" :key="cv.ma_chuc_vu || cv.ten_chuc_vu" :value="cv.ma_chuc_vu || cv.ten_chuc_vu">
                                    {{ cv.ten_chuc_vu }}
                                </option>
                            </select>
                        </div>
                    </div>

                    <div class="d-flex align-items-center gap-2 font-12 text-muted">
                        <span>Hiển thị: <b>{{ danhSachAdminLoc.length }} / {{ danhSachAdmin.length }} nhân sự</b></span>
                        <button class="btn btn-sm btn-icon-round text-muted" @click="tuKhoaTimKiem = ''; loc_id_chuc_vu = ''" title="Làm mới bộ lọc">
                            <i class="bx bx-refresh font-18"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 1 Bảng Duy Nhất: Master Staff Table (Full Width) -->
        <div class="card border-0 rounded-4 shadow-xs bg-white overflow-hidden d-flex flex-column justify-content-between mb-4">
            <div>
                <!-- Table Header Bar -->
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 p-3 px-4 border-bottom bg-white">
                    <div>
                        <h6 class="fw-bold text-dark font-14 mb-0.5">Danh Sách Nhân Viên Quản Trị Hệ Thống</h6>
                        <small class="text-muted font-11">Quản lý cơ cấu nhân sự điều hành, phân quyền vai trò RBAC và trạng thái làm việc</small>
                    </div>
                </div>

                <!-- Table -->
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead style="background-color: #F5F7FA; border-bottom: 1px solid #E2E8F0;">
                            <tr class="font-11 text-muted text-uppercase tracking-wider">
                                <th class="ps-4 py-3 text-center" style="width: 5%;">#</th>
                                <th class="py-3" style="width: 22%;">HỌ VÀ TÊN</th>
                                <th class="py-3" style="width: 18%;">CHỨC VỤ ĐẢM NHIỆM</th>
                                <th class="py-3 text-center" style="width: 21%;">EMAIL CÔNG VỤ</th>
                                <th class="py-3 text-center" style="width: 14%;">SỐ ĐIỆN THOẠI</th>
                                <th class="py-3 text-center" style="width: 10%;">TRẠNG THÁI</th>
                                <th class="py-3 pe-4 text-center" style="width: 10%;">ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(admin, index) in danhSachAdminPhanTrang" :key="admin.id">
                                <!-- Col 1: STT -->
                                <td class="ps-4 py-3 align-middle text-center fw-bold text-muted font-12">
                                    {{ (trang_hien_tai - 1) * so_muc_moi_trang + index + 1 }}
                                </td>

                                <!-- Col 2: Họ và tên -->
                                <td class="py-3 align-middle">
                                    <span class="fw-bold text-dark font-13">{{ admin.ho_ten }}</span>
                                </td>

                                <!-- Col 3: Chức vụ đảm nhiệm (Màu tự động theo chức vụ) -->
                                <td class="py-3 align-middle">
                                    <span class="badge rounded-pill font-11 fw-bold px-3 py-1-5 d-inline-flex align-items-center gap-1 shadow-xs"
                                        :style="mauHuyHieuChucVu(admin.ten_chuc_vu)">
                                        <i class="bx bx-shield font-13"></i> {{ admin.ten_chuc_vu || 'Quản trị viên' }}
                                    </span>
                                </td>

                                <!-- Col 4: Email -->
                                <td class="py-3 align-middle text-center">
                                    <span class="font-12 text-secondary">{{ admin.email }}</span>
                                </td>

                                <!-- Col 5: Số điện thoại -->
                                <td class="py-3 align-middle text-center">
                                    <span class="font-12 fw-semibold text-dark">{{ admin.so_dien_thoai || 'Chưa cập nhật' }}</span>
                                </td>

                                <!-- Col 6: Trạng thái (Nút bấm đổi trạng thái) -->
                                <td class="py-3 text-center align-middle">
                                    <button @click="doiTrangThai(admin)" v-if="admin.tinh_trang == 1"
                                        class="btn btn-sm btn-status-active rounded-pill px-3 font-11 fw-semibold shadow-2xs">
                                        Hoạt động
                                    </button>
                                    <button @click="doiTrangThai(admin)" v-else
                                        class="btn btn-sm btn-status-inactive rounded-pill px-3 font-11 fw-semibold shadow-2xs">
                                        Tạm ngưng
                                    </button>
                                </td>

                                <!-- Col 7: Action (Sửa / Xóa - Chỉ Icon tròn chuẩn chống méo) -->
                                <td class="py-3 pe-4 text-center align-middle">
                                    <div class="d-inline-flex align-items-center justify-content-center gap-2">
                                        <button class="btn btn-sm btn-outline-primary rounded-circle btn-action-pill shadow-2xs"
                                            @click="moModalSuaAdmin(admin)" title="Chỉnh sửa thông tin quản trị viên">
                                            <i class="bx bx-edit font-14"></i>
                                        </button>
                                        <button class="btn btn-sm btn-outline-danger rounded-circle btn-action-pill shadow-2xs"
                                            @click="moModalXoaAdmin(admin)" title="Xóa tài khoản"
                                            :disabled="admin.ma_admin == 1">
                                            <i class="bx bx-trash font-14"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            <tr v-if="danhSachAdminLoc.length === 0">
                                <td colspan="7" class="text-center py-4 text-muted">
                                    <i class='bx bx-search-alt fs-2 d-block mb-2'></i>
                                    Không tìm thấy quản trị viên nào phù hợp với điều kiện tìm kiếm!
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Table Bottom Pagination -->
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 p-3 px-4 border-top font-12 bg-white">
                <div class="text-muted">
                    Hiển thị <b>{{ danhSachAdminLoc.length > 0 ? (trang_hien_tai - 1) * so_muc_moi_trang + 1 : 0 }} – {{ Math.min(trang_hien_tai * so_muc_moi_trang, danhSachAdminLoc.length) }}</b> trên tổng số <b>{{ danhSachAdminLoc.length }}</b> nhân sự quản trị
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

        <!-- MODAL: THÊM MỚI QUẢN TRỊ VIÊN -->
        <div class="modal fade" id="modalThemAdmin" tabindex="-1" aria-hidden="true" ref="modalThemAdmin">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round bg-pink-subtle text-pink">
                                <i class="bx bx-user-plus font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Thêm Mới Quản Trị Viên Nội Bộ</h5>
                                <small class="text-muted font-11">Cấp tài khoản điều hành và thiết lập phân quyền RBAC</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Họ Và Tên <span class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="formTaoAdmin.ho_ten" placeholder="Nhập họ và tên..." />
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Email Công Vụ <span class="text-danger">*</span></label>
                                <input type="email" class="form-control rounded-3 font-13" v-model="formTaoAdmin.email" placeholder="example@smarttrip.danang.gov.vn" />
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Số Điện Thoại</label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="formTaoAdmin.so_dien_thoai" placeholder="0905.xxx.xxx" />
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Mật Khẩu Khởi Tạo <span class="text-danger">*</span></label>
                                <input type="password" class="form-control rounded-3 font-13" v-model="formTaoAdmin.mat_khau" placeholder="Tối thiểu 6 ký tự..." />
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Chức Vụ Đảm Nhiệm <span class="text-danger">*</span></label>
                                <select class="form-select rounded-3 font-13" v-model="formTaoAdmin.ma_chuc_vu">
                                    <option value="">-- Chọn Chức Vụ --</option>
                                    <option v-for="cv in danhSachChucVuLoc" :key="cv.ma_chuc_vu || cv.ten_chuc_vu" :value="cv.ma_chuc_vu">
                                        {{ cv.ten_chuc_vu }}
                                    </option>
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Trạng Thái Hoạt Động</label>
                                <select class="form-select rounded-3 font-13" v-model="formTaoAdmin.tinh_trang">
                                    <option :value="1">Hoạt động</option>
                                    <option :value="0">Tạm ngưng</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Hủy bỏ</button>
                        <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 font-13 fw-bold shadow-sm" @click="themMoiAdmin">
                            Tạo Tài Khoản
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: CẬP NHẬT / SỬA QUẢN TRỊ VIÊN -->
        <div class="modal fade" id="modalSuaAdmin" tabindex="-1" aria-hidden="true" ref="modalSuaAdmin">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round" style="background-color: #E6F4F8; color: #126782;">
                                <i class="bx bx-edit font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Cập Nhật Thông Tin Quản Trị Viên</h5>
                                <small class="text-muted font-11">Chỉnh sửa thông tin nhân sự điều hành và phân quyền RBAC</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Họ Và Tên <span class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="formCapNhatAdmin.ho_ten" placeholder="Nhập họ và tên..." />
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Email Công Vụ <span class="text-danger">*</span></label>
                                <input type="email" class="form-control rounded-3 font-13" v-model="formCapNhatAdmin.email" placeholder="example@smarttrip.danang.gov.vn" />
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Số Điện Thoại</label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="formCapNhatAdmin.so_dien_thoai" placeholder="0905.xxx.xxx" />
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Mật Khẩu Mới (Tùy chọn)</label>
                                <input type="password" class="form-control rounded-3 font-13" v-model="formCapNhatAdmin.mat_khau" placeholder="Để trống nếu không đổi..." />
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Chức Vụ Đảm Nhiệm <span class="text-danger">*</span></label>
                                <select class="form-select rounded-3 font-13" v-model="formCapNhatAdmin.ma_chuc_vu">
                                    <option value="">-- Chọn Chức Vụ --</option>
                                    <option v-for="cv in danhSachChucVuLoc" :key="cv.ma_chuc_vu || cv.ten_chuc_vu" :value="cv.ma_chuc_vu">
                                        {{ cv.ten_chuc_vu }}
                                    </option>
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Trạng Thái Hoạt Động</label>
                                <select class="form-select rounded-3 font-13" v-model="formCapNhatAdmin.tinh_trang">
                                    <option :value="1">Hoạt động</option>
                                    <option :value="0">Tạm ngưng</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Hủy bỏ</button>
                        <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 font-13 fw-bold shadow-sm" @click="capNhatAdmin">
                            Lưu Thay Đổi
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: XÁC NHẬN XÓA QUẢN TRỊ VIÊN -->
        <div class="modal fade" id="modalXoaAdmin" tabindex="-1" aria-hidden="true" ref="modalXoaAdmin">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round" style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                                <i class="bx bx-trash font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Xác Nhận Xóa Quản Trị Viên</h5>
                                <small class="text-muted font-11">Chuyển tài khoản sang trạng thái lưu trữ xóa mềm</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <p class="text-muted mb-2">
                            Bạn có chắc chắn muốn xóa tài khoản quản trị viên sau khỏi danh sách quản lý?
                        </p>
                        <div class="p-3 bg-light rounded-3 mb-3 border">
                            <div class="fw-bold text-dark font-14">{{ formXoaAdmin.ho_ten }}</div>
                            <div class="text-muted font-12">{{ formXoaAdmin.email }}</div>
                        </div>
                        <div class="alert font-12 mb-0 d-flex align-items-center gap-2" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                            <i class="bx bx-error font-18 flex-shrink-0" style="color: #B45309;"></i>
                            <span>Tài khoản sẽ bị hủy toàn bộ phiên làm việc hiện tại và thu hồi quyền đăng nhập quản trị.</span>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Hủy bỏ</button>
                        <button type="button" class="btn btn-danger rounded-pill px-4 font-13 fw-bold shadow-sm" @click="xoaAdmin">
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
    name: 'TaiKhoanAdminComponent',
    data() {
        return {
            dang_xuat_file: false,
            tuKhoaTimKiem: '',
            loc_id_chuc_vu: '',
            so_muc_moi_trang: 10,
            trang_hien_tai: 1,
            danhSachAdmin: [],
            formTaoAdmin: {
                ho_ten: '',
                email: '',
                so_dien_thoai: '',
                mat_khau: '',
                ma_chuc_vu: '',
                tinh_trang: 1
            },
            formCapNhatAdmin: {
                id: '',
                ma_admin: '',
                ho_ten: '',
                email: '',
                so_dien_thoai: '',
                mat_khau: '',
                ma_chuc_vu: '',
                tinh_trang: 1
            },
            formXoaAdmin: {
                id: '',
                ma_admin: '',
                ho_ten: '',
                email: ''
            },

            doiTuongModalThem: null,
            doiTuongModalSua: null,
            doiTuongModalXoa: null,
            ds_chuc_vu: []
        };
    },
    watch: {
        tuKhoaTimKiem() {
            this.trang_hien_tai = 1;
        },
        loc_id_chuc_vu() {
            this.trang_hien_tai = 1;
        }
    },
    computed: {
        danhSachChucVuLoc() {
            if (this.ds_chuc_vu && this.ds_chuc_vu.length > 0) {
                return this.ds_chuc_vu;
            }
            const dsChucVu = [];
            const daCo = new Set();
            (this.danhSachAdmin || []).forEach(admin => {
                const tenChucVu = admin.ten_chuc_vu || (admin.chuc_vu && admin.chuc_vu.ten_chuc_vu);
                const maChucVu = admin.ma_chuc_vu || (admin.chuc_vu && admin.chuc_vu.ma_chuc_vu);
                if (tenChucVu && !daCo.has(tenChucVu)) {
                    daCo.add(tenChucVu);
                    dsChucVu.push({
                        ma_chuc_vu: maChucVu,
                        ten_chuc_vu: tenChucVu
                    });
                }
            });
            return dsChucVu;
        },
        danhSachAdminLoc() {
            let ketQua = this.danhSachAdmin || [];

            // Lọc theo chức vụ
            if (this.loc_id_chuc_vu) {
                ketQua = ketQua.filter(item =>
                    item.ma_chuc_vu == this.loc_id_chuc_vu ||
                    item.ten_chuc_vu == this.loc_id_chuc_vu
                );
            }

            // Lọc theo từ khóa
            if (this.tuKhoaTimKiem) {
                let tuKhoa = this.tuKhoaTimKiem.toLowerCase().trim();
                ketQua = ketQua.filter(item =>
                    (item.ho_ten && String(item.ho_ten).toLowerCase().includes(tuKhoa)) ||
                    (item.email && String(item.email).toLowerCase().includes(tuKhoa)) ||
                    (item.so_dien_thoai && String(item.so_dien_thoai).toLowerCase().includes(tuKhoa)) ||
                    (item.ten_chuc_vu && String(item.ten_chuc_vu).toLowerCase().includes(tuKhoa))
                );
            }

            return ketQua;
        },
        danhSachAdminPhanTrang() {
            const batDau = (this.trang_hien_tai - 1) * this.so_muc_moi_trang;
            return this.danhSachAdminLoc.slice(batDau, batDau + this.so_muc_moi_trang);
        },
        tongSoTrang() {
            return Math.ceil(this.danhSachAdminLoc.length / this.so_muc_moi_trang) || 1;
        },
        dsTrangHienThi() {
            const tong = this.tongSoTrang;
            const hienTai = this.trang_hien_tai;
            const buoc = 2;
            const khoang = [];
            for (let i = Math.max(1, hienTai - buoc); i <= Math.min(tong, hienTai + buoc); i++) {
                khoang.push(i);
            }
            return khoang;
        }
    },
    mounted() {
        this.taiDuLieu();

        if (window.bootstrap) {
            if (this.$refs.modalThemAdmin) {
                this.doiTuongModalThem = new window.bootstrap.Modal(this.$refs.modalThemAdmin);
            }
            if (this.$refs.modalSuaAdmin) {
                this.doiTuongModalSua = new window.bootstrap.Modal(this.$refs.modalSuaAdmin);
            }
            if (this.$refs.modalXoaAdmin) {
                this.doiTuongModalXoa = new window.bootstrap.Modal(this.$refs.modalXoaAdmin);
            }
        }
    },
    methods: {
        taiDuLieu() {
            api.get('/api/admin/tai-khoan-admin/get-data')
                .then(response => {
                    if (response.data.chuc_vus && response.data.chuc_vus.length) {
                        this.ds_chuc_vu = response.data.chuc_vus;
                    }
                    const danhSach = response.data.data || [];
                    // Đồng bộ object chuc_vu dự phòng để đảm bảo tính an toàn
                    danhSach.forEach(admin => {
                        if (!admin.chuc_vu) {
                            admin.chuc_vu = {
                                ma_chuc_vu: admin.ma_chuc_vu,
                                ten_chuc_vu: admin.ten_chuc_vu
                            };
                        }
                    });
                    this.danhSachAdmin = danhSach;
                })
                .catch(error => {
                    console.error('Lỗi khi tải danh sách admin:', error);
                    if (this.$toast) {
                        this.$toast.error('Lỗi khi tải danh sách quản trị viên!');
                    }
                });
        },
        // Tự động gán màu cố định và đồng nhất cho từng chức vụ dựa vào chuỗi hash (thêm chức vụ mới không cần sửa code)
        mauHuyHieuChucVu(tenChucVu) {
            if (!tenChucVu) {
                return {
                    backgroundColor: '#F5F7FA',
                    color: '#64748B',
                    border: '1px solid #E2E8F0'
                };
            }
            const bangMau = [
                { backgroundColor: '#102A43', color: '#FFFFFF', border: '1px solid #102A43' },
                { backgroundColor: '#E6F4F8', color: '#126782', border: '1px solid #BCE2EC' },
                { backgroundColor: '#E3F7F6', color: '#0E7D82', border: '1px solid #B2EAE7' },
                { backgroundColor: '#FEF3C7', color: '#172B4D', border: '1px solid #FFB454' },
                { backgroundColor: '#DBEAFE', color: '#1D4ED8', border: '1px solid #BFDBFE' },
                { backgroundColor: '#126782', color: '#FFFFFF', border: '1px solid #126782' },
                { backgroundColor: '#17BEBB', color: '#172B4D', border: '1px solid #13A7A4' },
                { backgroundColor: '#FFB454', color: '#172B4D', border: '1px solid #F59E0B' }
            ];
            let maBam = 0;
            for (let i = 0; i < tenChucVu.length; i++) {
                maBam = tenChucVu.charCodeAt(i) + ((maBam << 5) - maBam);
            }
            return bangMau[Math.abs(maBam) % bangMau.length];
        },
        doiTrangThai(admin) {
            api.post('/api/admin/tai-khoan-admin/change-status', { id: admin.ma_admin || admin.id })
                .then(res => {
                    if (res.data.status) {
                        if (this.$toast) {
                            this.$toast.success(res.data.message || 'Thay đổi trạng thái thành công!');
                        }
                        this.taiDuLieu();
                    } else {
                        if (this.$toast) {
                            this.$toast.error(res.data.message || 'Đổi trạng thái thất bại!');
                        }
                    }
                })
                .catch(error => {
                    console.error(error);
                    if (this.$toast) {
                        const thongBao = (error.response && error.response.data && error.response.data.message) ? error.response.data.message : 'Không thể kết nối đến máy chủ!';
                        this.$toast.error(thongBao);
                    }
                });
        },
        moModalThemAdmin() {
            this.formTaoAdmin = {
                ho_ten: '',
                email: '',
                so_dien_thoai: '',
                mat_khau: '',
                ma_chuc_vu: '',
                tinh_trang: 1
            };
            if (this.doiTuongModalThem) this.doiTuongModalThem.show();
        },
        themMoiAdmin() {
            api.post('/api/admin/tai-khoan-admin/store', this.formTaoAdmin)
                .then(res => {
                    if (res.data.status) {
                        if (this.$toast) {
                            this.$toast.success(res.data.message || 'Tạo tài khoản thành công!');
                        }
                        this.taiDuLieu();
                        this.formTaoAdmin = {
                            ho_ten: '',
                            email: '',
                            so_dien_thoai: '',
                            mat_khau: '',
                            ma_chuc_vu: '',
                            tinh_trang: 1
                        };
                        if (this.doiTuongModalThem) this.doiTuongModalThem.hide();
                    } else {
                        if (this.$toast) {
                            this.$toast.error(res.data.message || 'Tạo tài khoản thất bại!');
                        }
                    }
                })
                .catch(error => {
                    console.error(error);
                    if (this.$toast) {
                        const thongBao = (error.response && error.response.data && error.response.data.message) ? error.response.data.message : 'Có lỗi xảy ra khi tạo tài khoản!';
                        this.$toast.error(thongBao);
                    }
                });
        },
        moModalSuaAdmin(admin) {
            this.formCapNhatAdmin = {
                id: admin.ma_admin || admin.id,
                ma_admin: admin.ma_admin || admin.id,
                ho_ten: admin.ho_ten,
                email: admin.email,
                so_dien_thoai: admin.so_dien_thoai || '',
                mat_khau: '',
                ma_chuc_vu: admin.ma_chuc_vu || (admin.chuc_vu ? admin.chuc_vu.ma_chuc_vu : ''),
                tinh_trang: admin.tinh_trang ?? 1
            };
            if (this.doiTuongModalSua) {
                this.doiTuongModalSua.show();
            }
        },
        capNhatAdmin() {
            api.post('/api/admin/tai-khoan-admin/update', this.formCapNhatAdmin)
                .then(res => {
                    if (res.data.status) {
                        if (this.$toast) {
                            this.$toast.success(res.data.message || 'Cập nhật tài khoản thành công!');
                        }
                        this.taiDuLieu();
                        if (this.doiTuongModalSua) this.doiTuongModalSua.hide();
                    } else {
                        if (this.$toast) {
                            this.$toast.error(res.data.message || 'Cập nhật thất bại!');
                        }
                    }
                })
                .catch(error => {
                    console.error(error);
                    if (this.$toast) {
                        const thongBao = (error.response && error.response.data && error.response.data.message) ? error.response.data.message : 'Có lỗi xảy ra!';
                        this.$toast.error(thongBao);
                    }
                });
        },
        moModalXoaAdmin(admin) {
            if (admin.ma_admin == 1) {
                if (this.$toast) {
                    this.$toast.warning('Không thể xóa tài khoản Quản trị viên tối cao (Super Admin)!');
                }
                return;
            }
            this.formXoaAdmin = {
                id: admin.ma_admin || admin.id,
                ma_admin: admin.ma_admin || admin.id,
                ho_ten: admin.ho_ten,
                email: admin.email
            };
            if (this.doiTuongModalXoa) {
                this.doiTuongModalXoa.show();
            }
        },
        xoaAdmin() {
            api.post('/api/admin/tai-khoan-admin/delete', this.formXoaAdmin)
                .then(res => {
                    if (res.data.status) {
                        if (this.$toast) {
                            this.$toast.success(res.data.message || 'Xóa tài khoản thành công!');
                        }
                        this.taiDuLieu();
                        if (this.doiTuongModalXoa) this.doiTuongModalXoa.hide();
                    } else {
                        if (this.$toast) {
                            this.$toast.error(res.data.message || 'Xóa thất bại!');
                        }
                    }
                })
                .catch(error => {
                    console.error(error);
                    if (this.$toast) {
                        const thongBao = (error.response && error.response.data && error.response.data.message) ? error.response.data.message : 'Có lỗi xảy ra!';
                        this.$toast.error(thongBao);
                    }
                });
        },
        xuatDanhSach() {
            this.dang_xuat_file = true;
            if (this.$toast) {
                this.$toast.info('Đang kết xuất và tải tệp danh sách nhân sự...');
            }

            const thamSo = {};
            if (this.tuKhoaTimKiem && this.tuKhoaTimKiem.trim() !== '') {
                thamSo.key_search = this.tuKhoaTimKiem.trim();
            }
            if (this.loc_id_chuc_vu && this.loc_id_chuc_vu !== '') {
                thamSo.id_chuc_vu = this.loc_id_chuc_vu;
            }

            api.get('/api/admin/tai-khoan-admin/xuat-danh-sach', {
                params: thamSo,
                responseType: 'blob'
            })
                .then(res => {
                    // Tạo Blob CSV UTF-8 từ StreamedResponse của Laravel
                    const tepBlob = new Blob([res.data], { type: 'text/csv;charset=utf-8;' });
                    const duongDan = window.URL.createObjectURL(tepBlob);
                    const theLienKet = document.createElement('a');
                    theLienKet.href = duongDan;

                    const ngayHienTai = new Date();
                    const chuoiThoiGian = `${ngayHienTai.getFullYear()}_${String(ngayHienTai.getMonth() + 1).padStart(2, '0')}_${String(ngayHienTai.getDate()).padStart(2, '0')}`;
                    theLienKet.setAttribute('download', `danh_sach_nhan_su_admin_${chuoiThoiGian}.csv`);

                    document.body.appendChild(theLienKet);
                    theLienKet.click();
                    document.body.removeChild(theLienKet);
                    window.URL.revokeObjectURL(duongDan);

                    if (this.$toast) {
                        this.$toast.success('Xuất file thành công! Tệp tin đã được tải xuống.');
                    }
                })
                .catch(error => {
                    console.warn('API backend export gặp lỗi, chuyển sang xuất client-side...', error);
                    this.xuatDanhSachTaiMay();
                })
                .finally(() => {
                    this.dang_xuat_file = false;
                });
        },
        xuatDanhSachTaiMay() {
            try {
                const duLieuXuat = this.danhSachAdminLoc && this.danhSachAdminLoc.length > 0 ? this.danhSachAdminLoc : this.danhSachAdmin;
                if (!duLieuXuat || duLieuXuat.length === 0) {
                    if (this.$toast) {
                        this.$toast.warning('Không có dữ liệu nhân sự để xuất file!');
                    }
                    return;
                }

                // Tiêu đề các cột
                const tieuDeCot = ['STT', 'Mã Quản Trị Viên', 'Họ và Tên', 'Chức Vụ Đảm Nhiệm', 'Email Công Vụ', 'Số Điện Thoại', 'Trạng Thái Hoạt Động', 'Ngày Khởi Tạo'];
                const cacDongCsv = [tieuDeCot.join(',')];

                duLieuXuat.forEach((admin, idx) => {
                    const stt = idx + 1;
                    const maAdmin = `"AD${String(admin.ma_admin || admin.id || '').padStart(3, '0')}"`;
                    const hoTen = `"${(admin.ho_ten || '').replace(/"/g, '""')}"`;
                    const chucVu = `"${(admin.ten_chuc_vu || (admin.chuc_vu && admin.chuc_vu.ten_chuc_vu) || 'Quản trị viên').replace(/"/g, '""')}"`;
                    const email = `"${(admin.email || '').replace(/"/g, '""')}"`;
                    const sdt = admin.so_dien_thoai ? `"'${admin.so_dien_thoai}"` : '""';
                    const trangThai = admin.tinh_trang == 1 ? '"Đang hoạt động"' : '"Tạm khóa"';
                    const ngayTao = `"${(admin.created_at || '').slice(0, 19).replace('T', ' ')}"`;

                    cacDongCsv.push([stt, maAdmin, hoTen, chucVu, email, sdt, trangThai, ngayTao].join(','));
                });

                // UTF-8 BOM (\uFEFF) giúp Excel hiển thị đúng tiếng Việt không bị lỗi font
                const noiDungCsv = '\uFEFF' + cacDongCsv.join('\r\n');
                const tepBlob = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
                const duongDan = window.URL.createObjectURL(tepBlob);
                const theLienKet = document.createElement('a');
                theLienKet.href = duongDan;

                const ngayHienTai = new Date();
                const chuoiThoiGian = `${ngayHienTai.getFullYear()}_${String(ngayHienTai.getMonth() + 1).padStart(2, '0')}_${String(ngayHienTai.getDate()).padStart(2, '0')}`;
                theLienKet.setAttribute('download', `danh_sach_nhan_su_admin_${chuoiThoiGian}.csv`);

                document.body.appendChild(theLienKet);
                theLienKet.click();
                document.body.removeChild(theLienKet);
                window.URL.revokeObjectURL(duongDan);

                if (this.$toast) {
                    this.$toast.success('Xuất file thành công! Tệp tin đã được tải xuống.');
                }
            } catch (err) {
                console.error('Lỗi khi xuất file:', err);
                if (this.$toast) {
                    this.$toast.error('Có lỗi xảy ra khi tạo tệp tải về!');
                }
            }
        },
        moModalNhatKy() {
            if (this.$toast) {
                this.$toast.info('Đang mở màn hình tra cứu nhật ký kiểm toán hệ thống...');
            }
        },
        moCuaSoChiTiet(admin) {
            if (this.$toast) {
                this.$toast.info(`Hồ sơ chi tiết & Phân quyền đầy đủ của nhân sự ${admin.ho_ten}`);
            }
        }
    }
}
</script>

<style scoped>
.admin-account-page {
    background-color: #F5F7FA;
    color: #172B4D;
    min-height: 100vh;
}

.text-dark {
    color: #172B4D !important;
}

.text-muted,
.text-secondary {
    color: #64748B !important;
}

.bg-light {
    background-color: #F5F7FA !important;
    color: #172B4D !important;
}

/* Colors & Buttons (Admin Coastal Palette) */
.border-pink-subtle {
    border-color: rgba(18, 103, 130, 0.22) !important;
}

.text-pink {
    color: #126782 !important;
}

.bg-pink {
    background-color: #126782 !important;
}

.bg-pink-subtle {
    background-color: #E6F4F8 !important;
}

.btn-pink-gradient {
    background: #126782;
    border: 1px solid #126782;
    color: #FFFFFF !important;
    transition: all 0.2s ease;
}

.btn-pink-gradient:hover {
    background: #0E5369;
    border-color: #0E5369;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.25);
    color: #FFFFFF !important;
}

.btn-outline-secondary {
    color: #172B4D;
    border-color: #E2E8F0;
}
.btn-outline-secondary:hover {
    background-color: #E6F4F8 !important;
    color: #126782 !important;
    border-color: #17BEBB !important;
}

.btn-outline-primary {
    color: #126782;
    border-color: #126782;
}
.btn-outline-primary:hover {
    background-color: #126782;
    border-color: #126782;
    color: #FFFFFF;
}

.btn-outline-danger {
    color: #DC2626;
    border-color: #FECACA;
}
.btn-outline-danger:hover:not(:disabled) {
    background-color: #DC2626;
    border-color: #DC2626;
    color: #FFFFFF;
}

.btn-danger {
    background-color: #DC2626;
    border-color: #DC2626;
    color: #FFFFFF;
}
.btn-danger:hover {
    background-color: #EF4444;
    border-color: #EF4444;
}

.btn-status-active {
    background-color: #DCFCE7;
    color: #15803D;
    border: 1px solid #BBF7D0;
}
.btn-status-active:hover {
    background-color: #BBF7D0;
    color: #15803D;
}

.btn-status-inactive {
    background-color: #FEE2E2;
    color: #B91C1C;
    border: 1px solid #FECACA;
}
.btn-status-inactive:hover {
    background-color: #FECACA;
    color: #B91C1C;
}

.pulse-dot-pink {
    width: 6px;
    height: 6px;
    background-color: #17BEBB;
    border-radius: 50%;
    display: inline-block;
    box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.45);
    animation: pulse 1.8s infinite;
}

@keyframes pulse {
    0% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.45);
    }

    70% {
        transform: scale(1);
        box-shadow: 0 0 0 6px rgba(23, 190, 187, 0);
    }

    100% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(23, 190, 187, 0);
    }
}

.kpi-card {
    border-color: #E2E8F0 !important;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(16, 42, 67, 0.06) !important;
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
    color: #126782 !important;
}

.icon-round {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.bg-active-row {
    background-color: #F5FAFC !important;
    border-left: 3px solid #126782;
}

.dot-sm {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
}

.font-10 {
    font-size: 10px !important;
}

.font-11 {
    font-size: 11px !important;
}

.font-12 {
    font-size: 12px !important;
}

.font-13 {
    font-size: 13px !important;
}

.font-14 {
    font-size: 14px !important;
}

.font-15 {
    font-size: 15px !important;
}

.font-16 {
    font-size: 16px !important;
}

.font-18 {
    font-size: 18px !important;
}

.font-20 {
    font-size: 20px !important;
}

.font-22 {
    font-size: 22px !important;
}

.font-24 {
    font-size: 24px !important;
}

.font-28 {
    font-size: 28px !important;
}

.px-2-5 {
    padding-left: 0.65rem !important;
    padding-right: 0.65rem !important;
}

.py-1-5 {
    padding-top: 0.35rem !important;
    padding-bottom: 0.35rem !important;
}

.gap-1-5 {
    gap: 0.375rem !important;
}

.shadow-xs {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.shadow-2xs {
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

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
    color: #126782 !important;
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
</style>
