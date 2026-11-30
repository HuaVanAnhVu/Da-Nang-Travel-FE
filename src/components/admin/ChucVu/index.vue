<template>
    <div class="chuc-vu-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border border-pink-subtle" style="background-color: #E6F4F8;">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">ROLE & HIERARCHY MANAGEMENT</span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-1 font-24">
                    Quản Lý Vai Trò &amp; Chức Vụ Hệ Thống
                </h2>
                <p class="text-muted font-13 mb-0" style="max-width: 860px;">
                    Thiết lập danh mục các chức danh, định nghĩa vai trò điều hành, kiểm soát trạng thái hoạt động và liên kết phân quyền chức năng trong hệ sinh thái Da Nang Smart Trip Planner.
                </p>
            </div>
            
            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-2" :disabled="dangXuatFile" @click="xuatDanhSach">
                    <span v-if="dangXuatFile" class="spinner-border spinner-border-sm" style="color: #126782;" role="status" aria-hidden="true"></span>
                    <i v-else class="bx bx-download font-16" style="color: #126782;"></i>
                    <span>{{ dangXuatFile ? 'Đang Xuất File...' : 'Xuất Danh Sách (CSV)' }}</span>
                </button>
                <button class="btn btn-pink-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-xs d-flex align-items-center gap-1" @click="moModalThemChucVu">
                    <i class="bx bx-plus font-16"></i>
                    <span>Tạo Chức Vụ Mới</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Metrics Cards -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: Tổng Vai Trò / Chức Vụ -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TỔNG CHỨC VỤ</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ dsChucVu.length }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #E6F4F8; color: #126782;">
                                    Định nghĩa RBAC
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 44px; height: 44px;">
                            <i class="bx bx-id-card font-22" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Cơ cấu thẩm quyền vận hành sàn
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
                                <span class="font-28 fw-bold text-dark">{{ dsChucVu.filter(cv => cv.trang_thai == 1).length }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                    Khả dụng
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DCFCE7; border: 1px solid #BBF7D0; width: 44px; height: 44px;">
                            <i class="bx bx-check-shield font-22" style="color: #15803D;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Đang áp dụng phân quyền
                    </div>
                </div>
            </div>

            <!-- KPI 3: Tạm Ngưng -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TẠM NGƯNG</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #B91C1C;">{{ dsChucVu.filter(cv => cv.trang_thai == 0).length }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                                    Tạm khóa
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEE2E2; border: 1px solid #FECACA; width: 44px; height: 44px;">
                            <i class="bx bx-lock-alt font-22" style="color: #B91C1C;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Chức danh chưa kích hoạt
                    </div>
                </div>
            </div>

            <!-- KPI 4: Nhân Sự Quản Trị Trực Thuộc -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">NHÂN SỰ ĐÃ GÁN</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #0E7D82;">{{ tongNhanSu }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #E3F7F6; color: #0E7D82;">
                                    Cán bộ
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E3F7F6; width: 44px; height: 44px;">
                            <i class="bx bx-group font-22" style="color: #0E7D82;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Đang làm việc trên hệ thống
                    </div>
                </div>
            </div>
        </div>

        <!-- Filter & Search Bar -->
        <div class="card border-0 rounded-4 shadow-xs bg-white mb-4 p-3">
            <div class="row g-2 align-items-center">
                <div class="col-12 col-md-6">
                    <div class="search-input-box position-relative">
                        <i class="bx bx-search position-absolute top-50 translate-middle-y text-muted font-16" style="left: 14px;"></i>
                        <input 
                            type="text" 
                            class="form-control form-control-sm rounded-pill ps-5 pe-3 font-12 bg-light border-light-subtle" 
                            placeholder="Tìm kiếm tên chức vụ, mô tả trách nhiệm..."
                            v-model="tuKhoaTimKiem"
                        />
                    </div>
                </div>

                <div class="col-6 col-md-3">
                    <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="locTrangThai">
                        <option value="">-- Tất cả trạng thái --</option>
                        <option value="1">Đang hoạt động</option>
                        <option value="0">Tạm ngưng</option>
                    </select>
                </div>

                <div class="col-6 col-md-3 text-end d-flex align-items-center justify-content-end gap-2">
                    <span class="font-12 text-muted">Hiển thị: <b>{{ dsChucVuLoc.length }} / {{ dsChucVu.length }}</b></span>
                    <button class="btn btn-sm btn-icon-round text-muted" @click="datLaiBoLoc" title="Làm mới bộ lọc">
                        <i class="bx bx-refresh font-18"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- 1 Bảng Duy Nhất: Master Roles Table (Full Width) -->
        <div class="card border-0 rounded-4 shadow-xs bg-white overflow-hidden d-flex flex-column justify-content-between mb-4">
            <div>
                <!-- Table Header Bar -->
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 p-3 px-4 border-bottom bg-white">
                    <div>
                        <h6 class="fw-bold text-dark font-14 mb-0.5">Danh Sách Vai Trò &amp; Chức Vụ Quản Trị</h6>
                        <small class="text-muted font-11">Bảng thực thể chức vụ, quy định phạm vi thẩm quyền và trạng thái phân quyền RBAC</small>
                    </div>
                </div>

                <!-- Table -->
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0 chuc-vu-table">
                        <thead style="background-color: #F5F7FA; border-bottom: 1px solid #E2E8F0;">
                            <tr class="font-11 text-muted text-uppercase tracking-wide">
                                <th class="ps-4 py-3 text-center" style="width: 6%;">#</th>
                                <th class="py-3" style="width: 26%;">TÊN CHỨC VỤ</th>
                                <th class="py-3" style="width: 40%;">MÔ TẢ</th>
                                <th class="py-3 text-center" style="width: 14%;">TRẠNG THÁI</th>
                                <th class="py-3 pe-4 text-center" style="width: 14%;">ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(chucVu, chiSo) in dsChucVuPhanTrang" :key="chucVu.ma_chuc_vu || chucVu.id" class="table-row-hover">
                                <!-- Col 1: # (STT) -->
                                <td class="ps-4 py-3 align-middle text-center fw-bold text-muted font-12">
                                    {{ (trangHienTai - 1) * soMucMoiTrang + chiSo + 1 }}
                                </td>

                                <!-- Col 2: TÊN CHỨC VỤ -->
                                <td class="py-3 align-middle">
                                    <div class="d-flex align-items-center gap-2">
                                        <span class="badge rounded-pill font-11 fw-bold px-3 py-1-5 d-inline-flex align-items-center gap-1 shadow-xs"
                                            :style="mauHuyHieuChucVu(chucVu.ten_chuc_vu)">
                                            <i class="bx bx-shield font-13"></i> {{ chucVu.ten_chuc_vu }}
                                        </span>
                                    </div>
                                </td>

                                <!-- Col 3: MÔ TẢ -->
                                <td class="py-3 align-middle">
                                    <span class="font-12 text-secondary text-truncate-2" :title="chucVu.mo_ta">
                                        {{ chucVu.mo_ta || 'Chưa có mô tả cho chức vụ này' }}
                                    </span>
                                </td>

                                <!-- Col 4: TRẠNG THÁI -->
                                <td class="py-3 text-center align-middle">
                                    <button @click="doiTrangThai(chucVu)" v-if="chucVu.trang_thai == 1"
                                        class="btn btn-sm btn-status-active rounded-pill px-3 font-11 fw-semibold shadow-2xs"
                                        :title="chucVu.ma_chuc_vu == 1 ? 'Không thể tạm ngưng Super Admin' : 'Nhấp để tạm ngưng'">
                                        Hoạt động
                                    </button>
                                    <button @click="doiTrangThai(chucVu)" v-else
                                        class="btn btn-sm btn-status-inactive rounded-pill px-3 font-11 fw-semibold shadow-2xs"
                                        title="Nhấp để kích hoạt lại">
                                        Tạm ngưng
                                    </button>
                                </td>

                                <!-- Col 5: THAO TÁC (Chỉ icon theo yêu cầu) -->
                                <td class="py-3 pe-4 text-center align-middle text-nowrap">
                                    <div class="d-inline-flex align-items-center justify-content-center gap-2">
                                        <!-- Phân Quyền (Link tới trang phân quyền) -->
                                        <router-link :to="{ path: '/admin/phan-quyen', query: { id_quyen: chucVu.ma_chuc_vu || chucVu.id } }"
                                            class="btn btn-sm btn-outline-secondary rounded-circle btn-action-pill shadow-2xs"
                                            title="Phân quyền cho chức vụ này">
                                            <i class="bx bx-shield-quarter font-14"></i>
                                        </router-link>

                                        <!-- Sửa -->
                                        <button class="btn btn-sm btn-outline-primary rounded-circle btn-action-pill shadow-2xs"
                                            @click="moModalSuaChucVu(chucVu)" title="Chỉnh sửa chức vụ">
                                            <i class="bx bx-edit font-14"></i>
                                        </button>

                                        <!-- Xóa -->
                                        <button class="btn btn-sm btn-outline-danger rounded-circle btn-action-pill shadow-2xs"
                                            @click="moModalXoaChucVu(chucVu)" title="Xóa chức vụ"
                                            :disabled="chucVu.ma_chuc_vu == 1">
                                            <i class="bx bx-trash font-14"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            <tr v-if="dsChucVuLoc.length === 0">
                                <td colspan="5" class="text-center py-5 text-muted">
                                    <i class="bx bx-search-alt fs-2 d-block mb-2 text-secondary"></i>
                                    Không tìm thấy chức vụ nào phù hợp với điều kiện tìm kiếm!
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Table Bottom Pagination -->
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 p-3 px-4 border-top font-12 bg-white">
                <div class="text-muted">
                    Hiển thị <b>{{ dsChucVuLoc.length > 0 ? (trangHienTai - 1) * soMucMoiTrang + 1 : 0 }} – {{ Math.min(trangHienTai * soMucMoiTrang, dsChucVuLoc.length) }}</b> trên tổng số <b>{{ dsChucVuLoc.length }}</b> chức vụ
                </div>

                <!-- Pagination Controls -->
                <div class="d-flex align-items-center gap-1">
                    <button class="btn btn-sm btn-icon-round text-muted" :disabled="trangHienTai === 1" @click="trangHienTai--">
                        <i class="bx bx-chevron-left font-18"></i>
                    </button>
                    <button 
                        v-for="trang in dsTrangHienThi" 
                        :key="trang" 
                        class="btn btn-sm pagination-circle-btn" 
                        :class="{ 'active': trangHienTai === trang }"
                        @click="trangHienTai = trang"
                    >
                        {{ trang }}
                    </button>
                    <button class="btn btn-sm btn-icon-round text-muted" :disabled="trangHienTai >= tongSoTrang" @click="trangHienTai++">
                        <i class="bx bx-chevron-right font-18"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL: THÊM MỚI CHỨC VỤ -->
        <div class="modal fade" id="modalThemChucVu" tabindex="-1" aria-hidden="true" ref="modalThemChucVu">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round bg-pink-subtle text-pink">
                                <i class="bx bx-plus font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Thêm Mới Chức Vụ</h5>
                                <small class="text-muted font-11">Định nghĩa vai trò người dùng trong hệ sinh thái SmartTrip</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <div class="mb-3">
                            <label class="fw-bold mb-1">Tên Chức Vụ <span class="text-danger">*</span></label>
                            <input 
                                type="text" 
                                class="form-control rounded-3 font-13" 
                                v-model="formThemChucVu.ten_chuc_vu" 
                                placeholder="VD: kiem_duyet_tour, quan_ly_voucher..." 
                                required
                            />
                            <small class="text-muted font-11">Định dạng chữ thường hoặc snake_case theo chuẩn phân quyền hệ thống.</small>
                        </div>
                        <div class="mb-3">
                            <label class="fw-bold mb-1">Mô Tả Chức Vụ</label>
                            <textarea 
                                class="form-control rounded-3 font-13" 
                                rows="3" 
                                v-model="formThemChucVu.mo_ta" 
                                placeholder="Mô tả phạm vi quyền hạn và trách nhiệm của vị trí..."
                            ></textarea>
                        </div>
                        <div>
                            <label class="fw-bold mb-1">Trạng Thái Hoạt Động</label>
                            <select class="form-select rounded-3 font-13" v-model="formThemChucVu.trang_thai">
                                <option :value="1">Hoạt động</option>
                                <option :value="0">Tạm ngưng</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Hủy bỏ</button>
                        <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 font-13 fw-bold shadow-sm" @click="themMoiChucVu">
                            Tạo Chức Vụ
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: CẬP NHẬT / SỬA CHỨC VỤ -->
        <div class="modal fade" id="modalSuaChucVu" tabindex="-1" aria-hidden="true" ref="modalSuaChucVu">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round" style="background-color: #E6F4F8; color: #126782;">
                                <i class="bx bx-edit font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Cập Nhật Thông Tin Chức Vụ</h5>
                                <small class="text-muted font-11">Chỉnh sửa tên gọi, mô tả và trạng thái phân quyền</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <div class="mb-3">
                            <label class="fw-bold mb-1">Tên Chức Vụ <span class="text-danger">*</span></label>
                            <input 
                                type="text" 
                                class="form-control rounded-3 font-13" 
                                v-model="formSuaChucVu.ten_chuc_vu" 
                                placeholder="Nhập tên chức vụ..." 
                                required
                            />
                        </div>
                        <div class="mb-3">
                            <label class="fw-bold mb-1">Mô Tả Chức Vụ</label>
                            <textarea 
                                class="form-control rounded-3 font-13" 
                                rows="3" 
                                v-model="formSuaChucVu.mo_ta" 
                                placeholder="Mô tả phạm vi quyền hạn và trách nhiệm của vị trí..."
                            ></textarea>
                        </div>
                        <div>
                            <label class="fw-bold mb-1">Trạng Thái Hoạt Động</label>
                            <select class="form-select rounded-3 font-13" v-model="formSuaChucVu.trang_thai">
                                <option :value="1">Hoạt động</option>
                                <option :value="0">Tạm ngưng</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Hủy bỏ</button>
                        <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 font-13 fw-bold shadow-sm" @click="capNhatChucVu">
                            Lưu Thay Đổi
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: XÁC NHẬN XÓA CHỨC VỤ -->
        <div class="modal fade" id="modalXoaChucVu" tabindex="-1" aria-hidden="true" ref="modalXoaChucVu">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round" style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                                <i class="bx bx-trash font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Xác Nhận Xóa Chức Vụ</h5>
                                <small class="text-muted font-11">Thao tác chuyển chức vụ sang trạng thái xóa mềm</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <p class="text-muted mb-2">
                            Bạn có chắc chắn muốn xóa chức vụ sau khỏi hệ thống?
                        </p>
                        <div class="p-3 bg-light rounded-3 mb-3 border">
                            <div class="fw-bold text-dark font-14">{{ formXoaChucVu.ten_chuc_vu }}</div>
                            <div class="text-muted font-12">{{ formXoaChucVu.mo_ta || 'Không có mô tả' }}</div>
                        </div>
                        <div class="alert font-12 mb-0 d-flex align-items-center gap-2" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                            <i class="bx bx-error font-18 flex-shrink-0" style="color: #B45309;"></i>
                            <span>Lưu ý: Mọi tài khoản nhân sự đang thuộc chức vụ này cần được phân bổ lại vai trò mới trước khi xóa.</span>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Hủy bỏ</button>
                        <button type="button" class="btn btn-danger rounded-pill px-4 font-13 fw-bold shadow-sm" @click="xoaChucVu">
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
    name: 'QuanLyChucVuComponent',
    data() {
        return {
            dangXuatFile: false,
            tuKhoaTimKiem: '',
            locTrangThai: '',
            soMucMoiTrang: 10,
            trangHienTai: 1,
            dsChucVu: [],

            formThemChucVu: {
                ten_chuc_vu: '',
                mo_ta: '',
                trang_thai: 1
            },
            formSuaChucVu: {
                id: '',
                ma_chuc_vu: '',
                ten_chuc_vu: '',
                mo_ta: '',
                trang_thai: 1
            },
            formXoaChucVu: {
                id: '',
                ma_chuc_vu: '',
                ten_chuc_vu: '',
                mo_ta: ''
            },

            doiTuongModalThem: null,
            doiTuongModalSua: null,
            doiTuongModalXoa: null
        };
    },
    watch: {
        tuKhoaTimKiem() {
            this.trangHienTai = 1;
        },
        locTrangThai() {
            this.trangHienTai = 1;
        }
    },
    computed: {
        tongNhanSu() {
            return this.dsChucVu.reduce((tong, chucVu) => tong + Number(chucVu.so_nhan_su || 0), 0);
        },
        dsChucVuLoc() {
            let ketQua = this.dsChucVu || [];

            if (this.locTrangThai !== '') {
                ketQua = ketQua.filter(muc => String(muc.trang_thai) === String(this.locTrangThai));
            }

            if (this.tuKhoaTimKiem) {
                const tuKhoa = this.tuKhoaTimKiem.toLowerCase().trim();
                ketQua = ketQua.filter(muc =>
                    (muc.ten_chuc_vu && String(muc.ten_chuc_vu).toLowerCase().includes(tuKhoa)) ||
                    (muc.mo_ta && String(muc.mo_ta).toLowerCase().includes(tuKhoa))
                );
            }

            return ketQua;
        },
        dsChucVuPhanTrang() {
            const batDau = (this.trangHienTai - 1) * this.soMucMoiTrang;
            return this.dsChucVuLoc.slice(batDau, batDau + this.soMucMoiTrang);
        },
        tongSoTrang() {
            return Math.ceil(this.dsChucVuLoc.length / this.soMucMoiTrang) || 1;
        },
        dsTrangHienThi() {
            const tong = this.tongSoTrang;
            const hienTai = this.trangHienTai;
            const bienDo = 2;
            const dsTrang = [];
            for (let i = Math.max(1, hienTai - bienDo); i <= Math.min(tong, hienTai + bienDo); i++) {
                dsTrang.push(i);
            }
            return dsTrang;
        }
    },
    mounted() {
        this.taiDuLieu();

        if (window.bootstrap) {
            if (this.$refs.modalThemChucVu) {
                this.doiTuongModalThem = new window.bootstrap.Modal(this.$refs.modalThemChucVu);
            }
            if (this.$refs.modalSuaChucVu) {
                this.doiTuongModalSua = new window.bootstrap.Modal(this.$refs.modalSuaChucVu);
            }
            if (this.$refs.modalXoaChucVu) {
                this.doiTuongModalXoa = new window.bootstrap.Modal(this.$refs.modalXoaChucVu);
            }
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
        taiDuLieu() {
            api.get('/api/admin/chuc-vu/get-data')
                .then(phanHoi => {
                    if (phanHoi.data.status) {
                        this.dsChucVu = phanHoi.data.data || [];
                    } else {
                        this.hienThongBao(phanHoi.data.message || 'Không thể tải danh sách chức vụ', 'error');
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi tải danh sách chức vụ:', loi);
                    this.hienThongBao('Lỗi máy chủ khi tải danh sách chức vụ!', 'error');
                });
        },
        mauHuyHieuChucVu(tenChucVu) {
            if (!tenChucVu) {
                return { backgroundColor: '#F5F7FA', color: '#64748B', border: '1px solid #E2E8F0' };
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
            let giaTriBam = 0;
            for (let i = 0; i < tenChucVu.length; i++) {
                giaTriBam = tenChucVu.charCodeAt(i) + ((giaTriBam << 5) - giaTriBam);
            }
            return bangMau[Math.abs(giaTriBam) % bangMau.length];
        },
        datLaiBoLoc() {
            this.tuKhoaTimKiem = '';
            this.locTrangThai = '';
        },
        moModalThemChucVu() {
            this.formThemChucVu = {
                ten_chuc_vu: '',
                mo_ta: '',
                trang_thai: 1
            };
            if (this.doiTuongModalThem) {
                this.doiTuongModalThem.show();
            }
        },
        themMoiChucVu() {
            if (!this.formThemChucVu.ten_chuc_vu.trim()) {
                this.hienThongBao('Vui lòng nhập tên chức vụ!', 'warning');
                return;
            }

            api.post('/api/admin/chuc-vu/store', this.formThemChucVu)
                .then(phanHoi => {
                    if (phanHoi.data.status) {
                        this.hienThongBao(phanHoi.data.message || 'Tạo chức vụ thành công!', 'success');
                        this.taiDuLieu();
                        this.formThemChucVu = { ten_chuc_vu: '', mo_ta: '', trang_thai: 1 };
                        if (this.doiTuongModalThem) this.doiTuongModalThem.hide();
                    } else {
                        this.hienThongBao(phanHoi.data.message || 'Tạo chức vụ thất bại!', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    let thongBaoLoi = 'Có lỗi xảy ra khi tạo chức vụ!';
                    if (loi.response && loi.response.data) {
                        if (loi.response.data.errors) {
                            const dsLoi = loi.response.data.errors;
                            const khoaDau = Object.keys(dsLoi)[0];
                            thongBaoLoi = dsLoi[khoaDau][0];
                        } else if (loi.response.data.message) {
                            thongBaoLoi = loi.response.data.message;
                        }
                    }
                    this.hienThongBao(thongBaoLoi, 'error');
                });
        },
        moModalSuaChucVu(chucVu) {
            this.formSuaChucVu = {
                id: chucVu.ma_chuc_vu || chucVu.id,
                ma_chuc_vu: chucVu.ma_chuc_vu || chucVu.id,
                ten_chuc_vu: chucVu.ten_chuc_vu,
                mo_ta: chucVu.mo_ta || '',
                trang_thai: chucVu.trang_thai ?? 1
            };
            if (this.doiTuongModalSua) {
                this.doiTuongModalSua.show();
            }
        },
        capNhatChucVu() {
            if (!this.formSuaChucVu.ten_chuc_vu.trim()) {
                this.hienThongBao('Vui lòng nhập tên chức vụ!', 'warning');
                return;
            }

            api.post('/api/admin/chuc-vu/update', this.formSuaChucVu)
                .then(phanHoi => {
                    if (phanHoi.data.status) {
                        this.hienThongBao(phanHoi.data.message || 'Cập nhật chức vụ thành công!', 'success');
                        this.taiDuLieu();
                        if (this.doiTuongModalSua) this.doiTuongModalSua.hide();
                    } else {
                        this.hienThongBao(phanHoi.data.message || 'Cập nhật thất bại!', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    let thongBaoLoi = 'Có lỗi xảy ra!';
                    if (loi.response && loi.response.data) {
                        if (loi.response.data.errors) {
                            const dsLoi = loi.response.data.errors;
                            const khoaDau = Object.keys(dsLoi)[0];
                            thongBaoLoi = dsLoi[khoaDau][0];
                        } else if (loi.response.data.message) {
                            thongBaoLoi = loi.response.data.message;
                        }
                    }
                    this.hienThongBao(thongBaoLoi, 'error');
                });
        },
        moModalXoaChucVu(chucVu) {
            if (chucVu.ma_chuc_vu == 1) {
                this.hienThongBao('Không thể xóa chức vụ Quản trị viên tối cao (quan_tri_vien)!', 'warning');
                return;
            }
            this.formXoaChucVu = {
                id: chucVu.ma_chuc_vu || chucVu.id,
                ma_chuc_vu: chucVu.ma_chuc_vu || chucVu.id,
                ten_chuc_vu: chucVu.ten_chuc_vu,
                mo_ta: chucVu.mo_ta
            };
            if (this.doiTuongModalXoa) {
                this.doiTuongModalXoa.show();
            }
        },
        xoaChucVu() {
            api.post('/api/admin/chuc-vu/delete', this.formXoaChucVu)
                .then(phanHoi => {
                    if (phanHoi.data.status) {
                        this.hienThongBao(phanHoi.data.message || 'Xóa chức vụ thành công!', 'success');
                        this.taiDuLieu();
                        if (this.doiTuongModalXoa) this.doiTuongModalXoa.hide();
                    } else {
                        this.hienThongBao(phanHoi.data.message || 'Xóa thất bại!', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    let thongBaoLoi = 'Có lỗi xảy ra!';
                    if (loi.response && loi.response.data) {
                        if (loi.response.data.errors) {
                            const dsLoi = loi.response.data.errors;
                            const khoaDau = Object.keys(dsLoi)[0];
                            thongBaoLoi = dsLoi[khoaDau][0];
                        } else if (loi.response.data.message) {
                            thongBaoLoi = loi.response.data.message;
                        }
                    }
                    this.hienThongBao(thongBaoLoi, 'error');
                });
        },
        doiTrangThai(chucVu) {
            if (chucVu.ma_chuc_vu == 1 && chucVu.trang_thai == 1) {
                this.hienThongBao('Không thể tạm ngưng chức vụ Quản trị viên tối cao (quan_tri_vien)!', 'warning');
                return;
            }
            api.post('/api/admin/chuc-vu/change-status', { id: chucVu.ma_chuc_vu || chucVu.id })
                .then(phanHoi => {
                    if (phanHoi.data.status) {
                        this.hienThongBao(phanHoi.data.message || 'Đổi trạng thái thành công!', 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(phanHoi.data.message || 'Đổi trạng thái thất bại!', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
                });
        },
        xuatDanhSach() {
            this.dangXuatFile = true;
            try {
                const dsDongDuLieu = this.dsChucVuLoc && this.dsChucVuLoc.length > 0 ? this.dsChucVuLoc : this.dsChucVu;
                if (!dsDongDuLieu || dsDongDuLieu.length === 0) {
                    this.hienThongBao('Không có dữ liệu chức vụ để xuất file!', 'warning');
                    return;
                }

                const tieuDeCot = ['STT', 'Mã Chức Vụ', 'Tên Chức Vụ', 'Mô Tả', 'Số Nhân Sự', 'Trạng Thái'];
                const cacDongCsv = [tieuDeCot.join(',')];

                dsDongDuLieu.forEach((muc, chiSo) => {
                    const stt = chiSo + 1;
                    const ma = `"CV${String(muc.ma_chuc_vu || muc.id || '').padStart(2, '0')}"`;
                    const ten = `"${(muc.ten_chuc_vu || '').replace(/"/g, '""')}"`;
                    const moTa = `"${(muc.mo_ta || '').replace(/"/g, '""')}"`;
                    const nhanSu = muc.so_nhan_su || 0;
                    const trangThai = muc.trang_thai == 1 ? '"Đang hoạt động"' : '"Tạm ngưng"';

                    cacDongCsv.push([stt, ma, ten, moTa, nhanSu, trangThai].join(','));
                });

                const noiDungCsv = '\uFEFF' + cacDongCsv.join('\r\n');
                const tepTinBlob = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
                const duongDanTai = window.URL.createObjectURL(tepTinBlob);
                const theLienKet = document.createElement('a');
                theLienKet.href = duongDanTai;

                const hienTai = new Date();
                const chuoiNgay = `${hienTai.getFullYear()}_${String(hienTai.getMonth() + 1).padStart(2, '0')}_${String(hienTai.getDate()).padStart(2, '0')}`;
                theLienKet.setAttribute('download', `danh_sach_chuc_vu_${chuoiNgay}.csv`);

                document.body.appendChild(theLienKet);
                theLienKet.click();
                document.body.removeChild(theLienKet);
                window.URL.revokeObjectURL(duongDanTai);

                this.hienThongBao('Xuất danh sách chức vụ thành công!', 'success');
            } catch (loi) {
                console.error('Lỗi khi xuất file:', loi);
                this.hienThongBao('Có lỗi xảy ra khi xuất file!', 'error');
            } finally {
                this.dangXuatFile = false;
            }
        }
    }
};
</script>

<style scoped>
.chuc-vu-page {
    background-color: #F5F7FA;
    color: #172B4D;
    min-height: 100vh;
}

.chuc-vu-page code {
    color: #126782;
    background-color: #E6F4F8;
    padding: 1px 5px;
    border-radius: 4px;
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

/* Colors & Buttons in Admin Coastal Ocean Teal (#126782) & Turquoise (#17BEBB) */
.border-pink-subtle {
    border-color: rgba(18, 103, 130, 0.22) !important;
}

.text-pink {
    color: #126782 !important;
}

.bg-pink-subtle {
    background-color: #E6F4F8 !important;
}

.btn-pink-gradient {
    background: #126782;
    color: #FFFFFF !important;
    border: 1px solid #126782;
    transition: all 0.2s ease;
}
.btn-pink-gradient:hover {
    background: #0E5369;
    border-color: #0E5369;
    color: #FFFFFF !important;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.25);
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
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #17BEBB;
    display: inline-block;
    box-shadow: 0 0 0 2px rgba(23, 190, 187, 0.25);
}

.kpi-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    border-color: #E2E8F0 !important;
}
.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(16, 42, 67, 0.08);
}

.chuc-vu-table th {
    font-weight: 600;
}
.table-row-hover:hover {
    background-color: #F5FAFC;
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

.icon-round {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.shadow-xs {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}
.shadow-2xs {
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.font-10 { font-size: 10px !important; }
.font-11 { font-size: 11px !important; }
.font-12 { font-size: 12px !important; }
.font-13 { font-size: 13px !important; }
.font-14 { font-size: 14px !important; }
.font-16 { font-size: 16px !important; }
.font-18 { font-size: 18px !important; }
.font-20 { font-size: 20px !important; }
.font-22 { font-size: 22px !important; }
.font-24 { font-size: 24px !important; }
.font-28 { font-size: 28px !important; }

.py-1-5 { padding-top: 6px !important; padding-bottom: 6px !important; }
.tracking-wider { letter-spacing: 0.05em; }

.text-truncate-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
