<template>
    <div class="phan-quyen-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border border-pink-subtle" style="background-color: #E6F4F8;">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">DYNAMIC RBAC TRANSFER WORKFLOW</span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-1 font-24">
                    Phân Quyền Chức Năng Theo Chức Vụ
                </h2>
                <p class="text-muted font-13 mb-0" style="max-width: 860px;">
                    Lựa chọn vai trò chức vụ tại thanh điều khiển, trực tiếp cấp phát hoặc thu hồi chức năng thông qua cơ chế 
                    <span class="fw-bold" style="color: #126782;">Chuyển giao 2 Bảng (Dual-Table Transfer)</span>. 
                    Mọi quyền hạn sẽ tự động đồng bộ tức thì với API Gateway và Token Guard.
                </p>
            </div>
            
            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <router-link to="/admin/chuc-vu" class="btn btn-outline-secondary rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-2" style="background-color: #FFFFFF; color: #172B4D; border: 1px solid #E2E8F0;">
                    <i class="bx bx-id-card font-16" style="color: #126782;"></i>
                    <span>Quản Lý Chức Vụ</span>
                </router-link>
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-1.5" @click="moModalSaoChep" style="color: #172B4D; border: 1px solid #E2E8F0;">
                    <i class="bx bx-copy font-16" style="color: #64748B;"></i>
                    <span>Sao Chép Quyền</span>
                </button>
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-1.5" @click="moModalKhoiPhuc" style="color: #172B4D; border: 1px solid #E2E8F0;">
                    <i class="bx bx-reset font-16" style="color: #64748B;"></i>
                    <span>Khôi Phục Mặc Định</span>
                </button> 
            </div>
        </div>

        <!-- 1. Thanh Chọn Chức Vụ (Role Selector Bar) -->
        <div class="card border-0 rounded-4 shadow-xs bg-white mb-4 p-3 p-lg-4">
            <div class="row g-3 align-items-center">
                <!-- Dropdown Select Role -->
                <div class="col-12 col-md-5 col-lg-4">
                    <label class="font-11 text-muted fw-bold text-uppercase tracking-wider mb-1.5 d-flex align-items-center gap-1">
                        <i class="bx bx-id-card font-14" style="color: #126782;"></i>
                        CHỌN CHỨC VỤ CẦN PHÂN QUYỀN
                    </label>
                    <div class="position-relative">
                        <select 
                            class="form-select font-14 fw-bold rounded-3 py-2 ps-3 pe-4 border shadow-xs" 
                            style="background-color: #F5F7FA; color: #172B4D; border-color: #E2E8F0 !important;"
                            v-model="id_chuc_vu_chon"
                            @change="khiDoiChucVu"
                        >
                            <option v-for="role in danhSachChucVu" :key="role.ma_chuc_vu || role.id" :value="role.ma_chuc_vu || role.id">
                                {{ dinhDangTenChucVu(role.ten_chuc_vu) }}
                            </option>
                        </select>
                    </div>
                </div>

                <!-- Role Info Details & Meta -->
                <div class="col-12 col-md-7 col-lg-5">
                    <div class="d-flex align-items-center gap-3 p-2.5 rounded-3 border" style="background-color: #F5FAFC;">
                        <div class="role-icon-box rounded-circle d-flex align-items-center justify-content-center shadow-xs flex-shrink-0"
                            :style="mauHuyHieuChucVu(chucVuHienTai.ten_chuc_vu)">
                            <i class="bx bx-shield-quarter font-20"></i>
                        </div>
                        <div class="flex-grow-1 overflow-hidden">
                            <div class="d-flex align-items-center gap-2 mb-0.5">
                                <span class="fw-bold font-13 text-dark text-truncate">{{ dinhDangTenChucVu(chucVuHienTai.ten_chuc_vu) || 'Chưa chọn chức vụ' }}</span>
                                <span class="badge rounded-pill font-10 fw-bold px-2 py-0.5" 
                                    :style="chucVuHienTai.trang_thai == 1 ? { backgroundColor: '#DCFCE7', color: '#15803D', border: '1px solid #BBF7D0' } : { backgroundColor: '#FEE2E2', color: '#B91C1C', border: '1px solid #FECACA' }">
                                    {{ chucVuHienTai.trang_thai == 1 ? 'Đang hoạt động' : 'Tạm ngưng' }}
                                </span>
                            </div>
                            <small class="text-muted font-11 d-block text-truncate">
                                {{ chucVuHienTai.mo_ta || 'Không có mô tả cho chức vụ này' }}
                            </small>
                        </div>
                    </div>
                </div>

                <!-- Stats summary badge -->
                <div class="col-12 col-lg-3 text-lg-end">
                    <div class="d-inline-flex flex-column align-items-lg-end">
                        <div class="font-11 text-muted fw-semibold mb-1">
                            Quyền hạn hiện tại: <b style="color: #126782;">{{ danhSachQuyenDaCap.length }} / {{ danhSachChucNang.length }} Chức năng</b>
                        </div>
                        <div class="progress rounded-pill" style="height: 8px; width: 180px; background-color: #E2E8F0;">
                            <div 
                                class="progress-bar rounded-pill" 
                                role="progressbar" 
                                :style="{ width: tyLeDaCap + '%', backgroundColor: '#126782' }"
                            ></div>
                        </div>
                        <small class="font-10 text-muted mt-1">Đạt {{ tyLeDaCap }}% độ phủ chức năng</small>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2. Dual-Table Transfer Interface (2 Bảng Chuyển Giao Quyền Hạn) -->
        <div class="row g-3 g-lg-4 mb-4 align-items-stretch">
            
            <!-- BẢNG 1 (BÊN TRÁI): DANH SÁCH CHỨC NĂNG KHẢ DỤNG (CHƯA CẤP) -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 rounded-4 shadow-xs bg-white h-100 d-flex flex-column overflow-hidden">
                    <!-- Table 1 Header -->
                    <div class="p-3 px-4 border-bottom bg-white d-flex flex-wrap justify-content-between align-items-center gap-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="table-header-icon rounded-circle d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; color: #126782; width: 32px; height: 32px;">
                                <i class="bx bx-layer font-16"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold text-dark font-14 mb-0">Danh Sách Chức Năng Hệ Thống</h6>
                                <small class="text-muted font-11">Các quyền khả dụng chưa được cấp cho vai trò này</small>
                            </div>
                        </div>
                        <span class="badge rounded-pill font-11 fw-bold px-2.5 py-1" style="background-color: #E6F4F8; color: #126782;">
                            {{ danhSachKhaDungLoc.length }} khả dụng
                        </span>
                    </div>

                    <!-- Search & Filter Controls for Table 1 -->
                    <div class="p-3 border-bottom" style="background-color: #F5F7FA;">
                        <div class="row g-2">
                            <!-- Search -->
                            <div class="col-12 col-sm-6">
                                <div class="input-group input-group-sm">
                                    <span class="input-group-text bg-white border-end-0 rounded-start-pill text-muted ps-2.5">
                                        <i class="bx bx-search"></i>
                                    </span>
                                    <input 
                                        type="text" 
                                        class="form-control border-start-0 rounded-end-pill font-12 bg-white" 
                                        placeholder="Tìm tên hoặc mô tả chức năng..."
                                        v-model="tu_khoa_kha_dung"
                                    />
                                </div>
                            </div>

                            <!-- Module Group Filter -->
                            <div class="col-12 col-sm-6">
                                <select class="form-select form-select-sm rounded-pill font-12 bg-white border" v-model="loc_nhom_kha_dung">
                                    <option value="">Tất cả nhóm module</option>
                                    <option v-for="g in dsNhomChucNang" :key="g" :value="g">{{ dinhDangTenNhom(g) }}</option>
                                </select>
                            </div>
                        </div>

                        <!-- Multi-select Toolbar for Table 1 -->
                        <div class="d-flex justify-content-between align-items-center mt-2.5 pt-2 border-top font-11 text-muted">
                            <div class="form-check form-check-inline m-0 d-flex align-items-center gap-1.5 cursor-pointer">
                                <input 
                                    class="form-check-input mt-0" 
                                    type="checkbox" 
                                    id="selectAllAvailable"
                                    :checked="daChonTatCaKhaDung"
                                    @change="chonTatCaKhaDung"
                                />
                                <label class="form-check-label cursor-pointer fw-semibold" for="selectAllAvailable">
                                    Chọn tất cả ({{ ds_chon_kha_dung.length }} đã chọn)
                                </label>
                            </div>

                            <div class="d-flex align-items-center gap-1.5">
                                <button 
                                    class="btn btn-sm btn-outline-primary rounded-pill px-2.5 py-1 font-11 fw-bold d-flex align-items-center gap-1"
                                    :disabled="ds_chon_kha_dung.length === 0"
                                    @click="capQuyenDaChon"
                                    title="Cấp các quyền đang tích chọn sang bảng bên phải"
                                >
                                    <span>Cấp đã chọn</span>
                                    <i class="bx bx-right-arrow-alt font-14"></i>
                                </button>
                                <button 
                                    class="btn btn-sm btn-pink-gradient rounded-pill px-2.5 py-1 font-11 fw-bold text-white d-flex align-items-center gap-1"
                                    :disabled="danhSachKhaDungLoc.length === 0"
                                    @click="capTatCa"
                                    title="Cấp toàn bộ chức năng khả dụng sang bảng bên phải"
                                >
                                    <span>Cấp tất cả</span>
                                    <i class="bx bx-chevrons-right font-14"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Table 1 Body -->
                    <div class="table-responsive flex-grow-1" style="max-height: 480px; overflow-y: auto;">
                        <table class="table align-middle mb-0 transfer-table">
                            <thead class="sticky-top bg-light" style="border-bottom: 1px solid #E2E8F0; z-index: 2;">
                                <tr class="font-11 text-muted text-uppercase tracking-wider">
                                    <th style="width: 6%;" class="ps-3 text-center"></th>
                                    <th style="width: 54%;">CHỨC NĂNG HỆ THỐNG</th>
                                    <th style="width: 25%;">NHÓM MODULE</th>
                                    <th style="width: 15%;" class="pe-3 text-end">CẤP</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr 
                                    v-for="item in danhSachKhaDungPhanTrang" 
                                    :key="item.ma_chuc_nang || item.id" 
                                    class="transfer-row cursor-pointer"
                                    :class="{ 'row-selected': ds_chon_kha_dung.includes(item.ma_chuc_nang || item.id) }"
                                    @click="chonBoChonKhaDung(item.ma_chuc_nang || item.id)"
                                >
                                    <!-- Checkbox -->
                                    <td class="ps-3 text-center" @click.stop>
                                        <input 
                                            class="form-check-input mt-0" 
                                            type="checkbox" 
                                            :value="item.ma_chuc_nang || item.id" 
                                            v-model="ds_chon_kha_dung" 
                                        />
                                    </td>

                                    <!-- Name & Description -->
                                    <td>
                                        <div class="fw-bold text-dark font-12 mb-0.5">
                                            <i class="bx bx-code-curly me-1" style="color: #126782;"></i>{{ item.ten_chuc_nang }}
                                        </div>
                                        <div class="font-11 text-muted text-truncate" style="max-width: 260px;" :title="item.mo_ta">
                                            {{ item.mo_ta || 'Chưa có mô tả' }}
                                        </div>
                                    </td>

                                    <!-- Module Tag -->
                                    <td>
                                        <span class="badge rounded-pill font-10 fw-semibold px-2 py-0.5" 
                                            :style="mauHuyHieuNhom(item.nhom_chuc_nang)">
                                            {{ dinhDangTenNhom(item.nhom_chuc_nang) }}
                                        </span>
                                    </td>

                                    <!-- Quick Grant Button (Icon Only) -->
                                    <td class="pe-3 text-end" @click.stop>
                                        <button 
                                            class="btn btn-sm btn-outline-primary rounded-circle btn-action-pill shadow-2xs"
                                            @click="capQuyenMotMuc(item)"
                                            title="Cấp quyền này cho chức vụ"
                                        >
                                            <i class="bx bx-right-arrow-alt font-14"></i>
                                        </button>
                                    </td>
                                </tr>

                                <!-- Empty State for Table 1 -->
                                <tr v-if="danhSachKhaDungLoc.length === 0">
                                    <td colspan="4" class="text-center py-5 text-muted font-12">
                                        <i class="bx bx-check-double font-32 d-block mb-2" style="color: #15803D;"></i>
                                        <span v-if="danhSachKhaDung.length === 0">
                                            Tuyệt vời! Chức vụ này đã được cấp toàn bộ 100% chức năng hệ thống.
                                        </span>
                                        <span v-else>
                                            Không có chức năng nào phù hợp với bộ lọc tìm kiếm.
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Table 1 Pagination Footer -->
                    <div v-if="danhSachKhaDungLoc.length > 0" class="p-2.5 px-3 border-top bg-white font-11 text-muted d-flex flex-wrap justify-content-between align-items-center gap-2">
                        <div>
                            Hiển thị <b>{{ (trang_hien_tai_kd - 1) * so_muc_moi_trang + 1 }} – {{ Math.min(trang_hien_tai_kd * so_muc_moi_trang, danhSachKhaDungLoc.length) }}</b> / <b>{{ danhSachKhaDungLoc.length }}</b>
                        </div>
                        <div class="d-flex align-items-center gap-1">
                            <button class="btn btn-sm btn-icon-round text-muted" :disabled="trang_hien_tai_kd === 1" @click="trang_hien_tai_kd--">
                                <i class="bx bx-chevron-left font-16"></i>
                            </button>
                            <button 
                                v-for="page in dsTrangHienThiKD" 
                                :key="page" 
                                class="btn btn-sm pagination-circle-btn" 
                                :class="{ 'active': trang_hien_tai_kd === page }"
                                @click="trang_hien_tai_kd = page"
                            >
                                {{ page }}
                            </button>
                            <button class="btn btn-sm btn-icon-round text-muted" :disabled="trang_hien_tai_kd >= tongSoTrangKD" @click="trang_hien_tai_kd++">
                                <i class="bx bx-chevron-right font-16"></i>
                            </button>
                        </div>
                    </div>

                    <!-- Table 1 Footer -->
                    <div class="p-2.5 px-3 border-top bg-light font-11 text-muted d-flex justify-content-between align-items-center">
                        <span>Click dòng để chọn nhiều • Click <b>[→]</b> để chuyển sang bảng đã cấp</span>
                        <span class="fw-semibold">{{ danhSachKhaDung.length }} mục chưa cấp</span>
                    </div>
                </div>
            </div>

            <!-- BẢNG 2 (BÊN PHẢI): DANH SÁCH CHỨC NĂNG ĐÃ ĐƯỢC CẤP CHO CHỨC VỤ HIỆN TẠI -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 rounded-4 shadow-xs bg-white h-100 d-flex flex-column overflow-hidden">
                    <!-- Table 2 Header -->
                    <div class="p-3 px-4 border-bottom bg-white d-flex flex-wrap justify-content-between align-items-center gap-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="table-header-icon rounded-circle d-flex align-items-center justify-content-center" style="background-color: #126782; color: #FFFFFF; width: 32px; height: 32px;">
                                <i class="bx bx-shield-quarter font-16"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold text-dark font-14 mb-0">
                                    Chức Năng Đã Cấp: <span style="color: #126782;">{{ dinhDangTenChucVu(chucVuHienTai.ten_chuc_vu) }}</span>
                                </h6>
                                <small class="text-muted font-11">Danh mục quyền hạn người dùng này được phép thao tác</small>
                            </div>
                        </div>
                        <span class="badge rounded-pill font-11 fw-bold px-2.5 py-1 text-white" style="background-color: #126782;">
                            {{ danhSachDaCapLoc.length }} đã cấp
                        </span>
                    </div>

                    <!-- Search & Filter Controls for Table 2 -->
                    <div class="p-3 border-bottom" style="background-color: #F5F7FA;">
                        <div class="row g-2">
                            <!-- Search in Assigned -->
                            <div class="col-12 col-sm-6">
                                <div class="input-group input-group-sm">
                                    <span class="input-group-text bg-white border-end-0 rounded-start-pill text-muted ps-2.5">
                                        <i class="bx bx-search"></i>
                                    </span>
                                    <input 
                                        type="text" 
                                        class="form-control border-start-0 rounded-end-pill font-12 bg-white" 
                                        placeholder="Tìm trong các quyền đã cấp..."
                                        v-model="tu_khoa_da_cap"
                                    />
                                </div>
                            </div>

                            <!-- Module Group Filter -->
                            <div class="col-12 col-sm-6">
                                <select class="form-select form-select-sm rounded-pill font-12 bg-white border" v-model="loc_nhom_da_cap">
                                    <option value="">Tất cả nhóm module</option>
                                    <option v-for="g in dsNhomChucNang" :key="g" :value="g">{{ dinhDangTenNhom(g) }}</option>
                                </select>
                            </div>
                        </div>

                        <!-- Multi-select Toolbar for Table 2 -->
                        <div class="d-flex justify-content-between align-items-center mt-2.5 pt-2 border-top font-11 text-muted">
                            <div class="form-check form-check-inline m-0 d-flex align-items-center gap-1.5 cursor-pointer">
                                <input 
                                    class="form-check-input mt-0" 
                                    type="checkbox" 
                                    id="selectAllAssigned"
                                    :checked="daChonTatCaDaCap"
                                    @change="chonTatCaDaCap"
                                />
                                <label class="form-check-label cursor-pointer fw-semibold" for="selectAllAssigned">
                                    Chọn tất cả ({{ ds_chon_da_cap.length }} đã chọn)
                                </label>
                            </div>

                            <div class="d-flex align-items-center gap-1.5">
                                <button 
                                    class="btn btn-sm btn-outline-danger rounded-pill px-2.5 py-1 font-11 fw-bold d-flex align-items-center gap-1"
                                    :disabled="ds_chon_da_cap.length === 0"
                                    @click="thuHoiQuyenDaChon"
                                    title="Thu hồi các quyền đang tích chọn về bảng bên trái"
                                >
                                    <i class="bx bx-left-arrow-alt font-14"></i>
                                    <span>Thu hồi đã chọn</span>
                                </button>
                                <button 
                                    class="btn btn-sm btn-light border text-danger rounded-pill px-2.5 py-1 font-11 fw-bold d-flex align-items-center gap-1"
                                    :disabled="danhSachDaCapLoc.length === 0"
                                    @click="thuHoiTatCa"
                                    title="Thu hồi toàn bộ chức năng về bảng bên trái"
                                >
                                    <i class="bx bx-chevrons-left font-14"></i>
                                    <span>Thu hồi tất cả</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Table 2 Body -->
                    <div class="table-responsive flex-grow-1" style="max-height: 480px; overflow-y: auto;">
                        <table class="table align-middle mb-0 transfer-table">
                            <thead class="sticky-top bg-light" style="border-bottom: 1px solid #E2E8F0; z-index: 2;">
                                <tr class="font-11 text-muted text-uppercase tracking-wider">
                                    <th style="width: 6%;" class="ps-3 text-center"></th>
                                    <th style="width: 54%;">CHỨC NĂNG ĐÃ CẤP</th>
                                    <th style="width: 25%;">NHÓM MODULE</th>
                                    <th style="width: 15%;" class="pe-3 text-end">THU HỒI</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr 
                                    v-for="item in danhSachDaCapPhanTrang" 
                                    :key="item.ma_chuc_nang || item.id" 
                                    class="transfer-row cursor-pointer"
                                    :class="{ 'row-selected-danger': ds_chon_da_cap.includes(item.ma_chuc_nang || item.id) }"
                                    @click="chonBoChonDaCap(item.ma_chuc_nang || item.id)"
                                >
                                    <!-- Checkbox -->
                                    <td class="ps-3 text-center" @click.stop>
                                        <input 
                                            class="form-check-input mt-0" 
                                            type="checkbox" 
                                            :value="item.ma_chuc_nang || item.id" 
                                            v-model="ds_chon_da_cap" 
                                        />
                                    </td>

                                    <!-- Name & Description -->
                                    <td>
                                        <div class="fw-bold text-dark font-12 mb-0.5">
                                            <i class="bx bx-check-circle me-1" style="color: #15803D;"></i>
                                            {{ item.ten_chuc_nang }}
                                        </div>
                                        <div class="font-11 text-muted text-truncate" style="max-width: 260px;" :title="item.mo_ta || item.mo_ta_chuc_nang">
                                            {{ item.mo_ta || item.mo_ta_chuc_nang || 'Chưa có mô tả' }}
                                        </div>
                                    </td>

                                    <!-- Module Tag -->
                                    <td>
                                        <span class="badge rounded-pill font-10 fw-semibold px-2 py-0.5" 
                                            :style="mauHuyHieuNhom(item.nhom_chuc_nang)">
                                            {{ dinhDangTenNhom(item.nhom_chuc_nang) }}
                                        </span>
                                    </td>

                                    <!-- Quick Revoke Button (Icon Only) -->
                                    <td class="pe-3 text-end" @click.stop>
                                        <button 
                                            class="btn btn-sm btn-outline-danger rounded-circle btn-action-pill shadow-2xs"
                                            @click="thuHoiQuyenMotMuc(item)"
                                            title="Thu hồi quyền này khỏi chức vụ"
                                        >
                                            <i class="bx bx-trash font-14"></i>
                                        </button>
                                    </td>
                                </tr>

                                <!-- Empty State for Table 2 -->
                                <tr v-if="danhSachDaCapLoc.length === 0">
                                    <td colspan="4" class="text-center py-5 text-muted font-12">
                                        <i class="bx bx-shield-x font-32 d-block mb-2" style="color: #B45309;"></i>
                                        <span v-if="danhSachQuyenDaCap.length === 0">
                                            Chức vụ này chưa được cấp bất kỳ quyền hạn nào! Hãy chọn chức năng ở bảng bên trái và bấm <b>[→]</b>.
                                        </span>
                                        <span v-else>
                                            Không có chức năng đã cấp nào khớp với bộ lọc tìm kiếm.
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Table 2 Pagination Footer -->
                    <div v-if="danhSachDaCapLoc.length > 0" class="p-2.5 px-3 border-top bg-white font-11 text-muted d-flex flex-wrap justify-content-between align-items-center gap-2">
                        <div>
                            Hiển thị <b>{{ (trang_hien_tai_dc - 1) * so_muc_moi_trang + 1 }} – {{ Math.min(trang_hien_tai_dc * so_muc_moi_trang, danhSachDaCapLoc.length) }}</b> / <b>{{ danhSachDaCapLoc.length }}</b>
                        </div>
                        <div class="d-flex align-items-center gap-1">
                            <button class="btn btn-sm btn-icon-round text-muted" :disabled="trang_hien_tai_dc === 1" @click="trang_hien_tai_dc--">
                                <i class="bx bx-chevron-left font-16"></i>
                            </button>
                            <button 
                                v-for="page in dsTrangHienThiDC" 
                                :key="page" 
                                class="btn btn-sm pagination-circle-btn" 
                                :class="{ 'active': trang_hien_tai_dc === page }"
                                @click="trang_hien_tai_dc = page"
                            >
                                {{ page }}
                            </button>
                            <button class="btn btn-sm btn-icon-round text-muted" :disabled="trang_hien_tai_dc >= tongSoTrangDC" @click="trang_hien_tai_dc++">
                                <i class="bx bx-chevron-right font-16"></i>
                            </button>
                        </div>
                    </div>

                    <!-- Table 2 Footer -->
                    <div class="p-2.5 px-3 border-top bg-light font-11 text-muted d-flex justify-content-between align-items-center">
                        <span>Click <b>[🗑️]</b> để hủy quyền và trả về bảng chức năng hệ thống</span>
                        <span class="fw-semibold text-dark">{{ danhSachQuyenDaCap.length }} mục đang hoạt động</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal Sao Chép Phân Quyền -->
        <div class="modal fade" id="modalSaoChepQuyen" ref="modalSaoChepQuyen" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="rounded-circle d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 36px; height: 36px;">
                                <i class="bx bx-copy font-20" style="color: #126782;"></i>
                            </div>
                            <h5 class="modal-title font-16 fw-bold text-dark mb-0">Sao Chép Phân Quyền</h5>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4">
                        <p class="text-muted font-12 mb-3">
                            Chọn vai trò chức vụ nguồn có sẵn để sao chép toàn bộ danh sách chức năng sang cho 
                            <strong style="color: #126782;">{{ dinhDangTenChucVu(chucVuHienTai.ten_chuc_vu) }}</strong>:
                        </p>
                        <div class="mb-3">
                            <label class="font-11 fw-bold text-muted text-uppercase mb-1">CHỨC VỤ NGUỒN</label>
                            <select class="form-select font-13 fw-semibold rounded-3" v-model="sao_chep.id_chuc_vu_nguon">
                                <option value="">-- Chọn chức vụ nguồn --</option>
                                <option 
                                    v-for="role in danhSachChucVu.filter(r => (r.ma_chuc_vu || r.id) != id_chuc_vu_chon)" 
                                    :key="role.ma_chuc_vu || role.id" 
                                    :value="role.ma_chuc_vu || role.id"
                                >
                                    {{ dinhDangTenChucVu(role.ten_chuc_vu) }}
                                </option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-3 py-1-5 font-12 fw-semibold" data-bs-dismiss="modal">Đóng</button>
                        <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 py-1-5 font-12 fw-bold" @click="thucHienSaoChep">Xác Nhận Sao Chép</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal Xác Nhận Khôi Phục Mặc Định -->
        <div class="modal fade" id="modalKhoiPhucMacDinh" ref="modalKhoiPhucMacDinh" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="rounded-circle d-flex align-items-center justify-content-center" style="background-color: #FEE2E2; border: 1px solid #FECACA; width: 36px; height: 36px;">
                                <i class="bx bx-error-circle font-20" style="color: #B91C1C;"></i>
                            </div>
                            <h5 class="modal-title font-16 fw-bold text-dark mb-0">Xác Nhận Khôi Phục Mặc Định</h5>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4 text-center">
                        <p class="font-14 text-dark mb-2">
                            Bạn có chắc chắn muốn đặt lại phân quyền mặc định từ hệ thống cho chức vụ:
                        </p>
                        <div class="badge px-3 py-2 font-14 fw-bold rounded-pill mb-3" style="background-color: #102A43; color: #FFFFFF;">
                            {{ chucVuHienTai.ten_chuc_vu }}
                        </div>
                        <p class="font-12 text-muted mb-0">
                            Hành động này sẽ xóa các tùy chỉnh quyền hiện thời và gán lại danh sách quyền ban đầu theo Seeder chuẩn.
                        </p>
                    </div>
                    <div class="modal-footer border-top p-3 px-4 justify-content-center">
                        <button type="button" class="btn btn-outline-secondary rounded-pill px-4 py-1-5 font-12 fw-semibold" data-bs-dismiss="modal">Hủy</button>
                        <button type="button" class="btn btn-danger rounded-pill px-4 py-1-5 font-12 fw-bold" @click="thucHienKhoiPhucMacDinh">Khôi Phục Ngay</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'PhanQuyenRbacComponent',
    data() {
        return {
            dang_tai: false,
            danhSachChucVu: [],
            danhSachChucNang: [],
            danhSachQuyenDaCap: [],

            id_chuc_vu_chon: null,

            // Phân trang cho 2 bảng chuyển giao quyền hạn
            so_muc_moi_trang: 10,
            trang_hien_tai_kd: 1,
            trang_hien_tai_dc: 1,

            // Filter & Search states cho Bảng 1 (Khả dụng)
            tu_khoa_kha_dung: '',
            loc_nhom_kha_dung: '',
            ds_chon_kha_dung: [],

            // Filter & Search states cho Bảng 2 (Đã cấp)
            tu_khoa_da_cap: '',
            loc_nhom_da_cap: '',
            ds_chon_da_cap: [],

            sao_chep: {
                id_chuc_vu_nguon: ''
            },
            doiTuongModalSaoChep: null,
            doiTuongModalKhoiPhuc: null
        };
    },
    computed: {
        chucVuHienTai() {
            if (!this.id_chuc_vu_chon) return {};
            return this.danhSachChucVu.find(r => (r.ma_chuc_vu || r.id) == this.id_chuc_vu_chon) || {};
        },
        dsNhomChucNang() {
            const nhom = new Set();
            this.danhSachChucNang.forEach(fn => {
                if (fn.nhom_chuc_nang) nhom.add(fn.nhom_chuc_nang);
            });
            return Array.from(nhom);
        },
        // Danh sách ID các chức năng đã cấp
        dsIdDaCap() {
            return this.danhSachQuyenDaCap.map(item => String(item.ma_chuc_nang || item.id_chuc_nang || item.id));
        },
        // Danh sách chức năng đã cấp
        danhSachDaCap() {
            return this.danhSachQuyenDaCap.map(item => {
                const maDich = String(item.ma_chuc_nang || item.id_chuc_nang || item.id);
                const thongTinDayDu = this.danhSachChucNang.find(cn => String(cn.ma_chuc_nang || cn.id) === maDich);
                return {
                    ...item,
                    ma_chuc_nang: maDich,
                    ten_chuc_nang: item.ten_chuc_nang || (thongTinDayDu ? thongTinDayDu.ten_chuc_nang : ''),
                    nhom_chuc_nang: item.nhom_chuc_nang || (thongTinDayDu ? thongTinDayDu.nhom_chuc_nang : ''),
                    mo_ta: item.mo_ta_chuc_nang || item.mo_ta || (thongTinDayDu ? thongTinDayDu.mo_ta : '')
                };
            });
        },
        // Danh sách chức năng chưa cấp (Khả dụng)
        danhSachKhaDung() {
            return this.danhSachChucNang.filter(fn => !this.dsIdDaCap.includes(String(fn.ma_chuc_nang || fn.id)));
        },
        // Lọc cho Bảng 1 (Khả dụng)
        danhSachKhaDungLoc() {
            return this.danhSachKhaDung.filter(fn => {
                const khopTuKhoa = !this.tu_khoa_kha_dung || 
                    (fn.ten_chuc_nang && fn.ten_chuc_nang.toLowerCase().includes(this.tu_khoa_kha_dung.toLowerCase())) ||
                    (fn.mo_ta && fn.mo_ta.toLowerCase().includes(this.tu_khoa_kha_dung.toLowerCase()));
                const khopNhom = !this.loc_nhom_kha_dung || fn.nhom_chuc_nang === this.loc_nhom_kha_dung;
                return khopTuKhoa && khopNhom;
            });
        },
        // Lọc cho Bảng 2 (Đã cấp)
        danhSachDaCapLoc() {
            return this.danhSachDaCap.filter(fn => {
                const khopTuKhoa = !this.tu_khoa_da_cap || 
                    (fn.ten_chuc_nang && fn.ten_chuc_nang.toLowerCase().includes(this.tu_khoa_da_cap.toLowerCase())) ||
                    (fn.mo_ta && fn.mo_ta.toLowerCase().includes(this.tu_khoa_da_cap.toLowerCase()));
                const khopNhom = !this.loc_nhom_da_cap || fn.nhom_chuc_nang === this.loc_nhom_da_cap;
                return khopTuKhoa && khopNhom;
            });
        },
        tyLeDaCap() {
            if (this.danhSachChucNang.length === 0) return 0;
            return Math.round((this.danhSachQuyenDaCap.length / this.danhSachChucNang.length) * 100);
        },
        daChonTatCaKhaDung() {
            if (this.danhSachKhaDungLoc.length === 0) return false;
            return this.danhSachKhaDungLoc.every(fn => this.ds_chon_kha_dung.includes(fn.ma_chuc_nang || fn.id));
        },
        danhSachKhaDungPhanTrang() {
            const batDau = (this.trang_hien_tai_kd - 1) * this.so_muc_moi_trang;
            return this.danhSachKhaDungLoc.slice(batDau, batDau + this.so_muc_moi_trang);
        },
        tongSoTrangKD() {
            return Math.ceil(this.danhSachKhaDungLoc.length / this.so_muc_moi_trang) || 1;
        },
        dsTrangHienThiKD() {
            const cacTrang = [];
            const toiDaHienThi = 5;
            let batDau = Math.max(1, this.trang_hien_tai_kd - Math.floor(toiDaHienThi / 2));
            let ketThuc = Math.min(this.tongSoTrangKD, batDau + toiDaHienThi - 1);
            if (ketThuc - batDau + 1 < toiDaHienThi) {
                batDau = Math.max(1, ketThuc - toiDaHienThi + 1);
            }
            for (let i = batDau; i <= ketThuc; i++) {
                cacTrang.push(i);
            }
            return cacTrang;
        },
        danhSachDaCapPhanTrang() {
            const batDau = (this.trang_hien_tai_dc - 1) * this.so_muc_moi_trang;
            return this.danhSachDaCapLoc.slice(batDau, batDau + this.so_muc_moi_trang);
        },
        tongSoTrangDC() {
            return Math.ceil(this.danhSachDaCapLoc.length / this.so_muc_moi_trang) || 1;
        },
        dsTrangHienThiDC() {
            const cacTrang = [];
            const toiDaHienThi = 5;
            let batDau = Math.max(1, this.trang_hien_tai_dc - Math.floor(toiDaHienThi / 2));
            let ketThuc = Math.min(this.tongSoTrangDC, batDau + toiDaHienThi - 1);
            if (ketThuc - batDau + 1 < toiDaHienThi) {
                batDau = Math.max(1, ketThuc - toiDaHienThi + 1);
            }
            for (let i = batDau; i <= ketThuc; i++) {
                cacTrang.push(i);
            }
            return cacTrang;
        },
        daChonTatCaDaCap() {
            if (this.danhSachDaCapLoc.length === 0) return false;
            return this.danhSachDaCapLoc.every(fn => this.ds_chon_da_cap.includes(fn.ma_chuc_nang || fn.id));
        }
    },
    watch: {
        id_chuc_vu_chon() {
            this.trang_hien_tai_kd = 1;
            this.trang_hien_tai_dc = 1;
        },
        tu_khoa_kha_dung() {
            this.trang_hien_tai_kd = 1;
        },
        loc_nhom_kha_dung() {
            this.trang_hien_tai_kd = 1;
        },
        tu_khoa_da_cap() {
            this.trang_hien_tai_dc = 1;
        },
        loc_nhom_da_cap() {
            this.trang_hien_tai_dc = 1;
        }
    },
    mounted() {
        this.layDuLieu();

        if (window.bootstrap) {
            if (this.$refs.modalSaoChepQuyen) {
                this.doiTuongModalSaoChep = new window.bootstrap.Modal(this.$refs.modalSaoChepQuyen);
            }
            if (this.$refs.modalKhoiPhucMacDinh) {
                this.doiTuongModalKhoiPhuc = new window.bootstrap.Modal(this.$refs.modalKhoiPhucMacDinh);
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
            }
        },
        dinhDangTenChucVu(ten) {
            if (!ten) return '';
            const bangTen = {
                'quan_tri_vien': 'Quản Trị Viên (Super Admin)',
                'doi_tac': 'Đối Tác Lữ Hành',
                'du_khach': 'Du Khách',
                'kiem_duyet_vien': 'Kiểm Duyệt Viên',
                'dieu_hanh_tour': 'Điều Hành Tour',
                'cham_soc_khach_hang': 'Chăm Sóc Khách Hàng',
                'ke_toan_tai_chinh': 'Kế Toán Tài Chính',
                'huong_dan_vien': 'Hướng Dẫn Viên',
                'quan_ly_doi_tac': 'Quản Lý Đối Tác',
                'chuyen_vien_marketing': 'Chuyên Viên Marketing'
            };
            return bangTen[ten] || ten;
        },
        dinhDangTenNhom(nhom) {
            if (!nhom) return 'Hệ thống';
            const bangTen = {
                'nguoi_dung': 'Người Dùng & Phân Quyền',
                'tour': 'Quản Lý Tour',
                'dia_diem': 'Địa Điểm & POI',
                'voucher': 'Voucher Khuyến Mãi',
                'danh_gia': 'Đánh Giá Review',
                'bao_cao': 'Báo Cáo & Thống Kê',
                'he_thong': 'Cấu Hình Hệ Thống'
            };
            return bangTen[nhom] || nhom;
        },
        mauHuyHieuNhom(nhom) {
            const bangMau = {
                'nguoi_dung': { backgroundColor: '#102A43', color: '#FFFFFF', border: '1px solid #102A43' },
                'tour': { backgroundColor: '#E6F4F8', color: '#126782', border: '1px solid #BCE2EC' },
                'dia_diem': { backgroundColor: '#E3F7F6', color: '#0E7D82', border: '1px solid #B2EAE7' },
                'voucher': { backgroundColor: '#FEF3C7', color: '#172B4D', border: '1px solid #FFB454' },
                'danh_gia': { backgroundColor: '#FFB454', color: '#172B4D', border: '1px solid #F59E0B' },
                'bao_cao': { backgroundColor: '#DBEAFE', color: '#1D4ED8', border: '1px solid #BFDBFE' },
                'he_thong': { backgroundColor: '#F5F7FA', color: '#172B4D', border: '1px solid #E2E8F0' }
            };
            return bangMau[nhom] || { backgroundColor: '#F5F7FA', color: '#64748B', border: '1px solid #E2E8F0' };
        },
        mauHuyHieuChucVu(tenChucVu) {
            if (!tenChucVu) return { backgroundColor: '#F5F7FA', color: '#64748B', border: '1px solid #E2E8F0' };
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
        layDuLieu() {
            this.dang_tai = true;

            // 1. Tải danh sách Chức Vụ
            const pChucVu = api.get('/api/admin/chuc-vu/get-data');
            // 2. Tải danh sách Chức Năng
            const pChucNang = api.get('/api/admin/chuc-nang/get-data');

            Promise.all([pChucVu, pChucNang])
                .then(([resChucVu, resChucNang]) => {
                    if (resChucVu.data && resChucVu.data.status) {
                        this.danhSachChucVu = resChucVu.data.data || [];
                    }
                    if (resChucNang.data && resChucNang.data.status) {
                        this.danhSachChucNang = resChucNang.data.data || [];
                    }

                    // Xác định vai trò được chọn từ URL param hoặc mặc định là role đầu tiên
                    const idChucVuUrl = this.$route.query.id_quyen || this.$route.query.role_id || this.$route.query.id_chuc_vu;
                    if (idChucVuUrl && this.danhSachChucVu.some(r => (r.ma_chuc_vu || r.id) == idChucVuUrl)) {
                        this.id_chuc_vu_chon = Number(idChucVuUrl);
                    } else if (this.danhSachChucVu.length > 0 && !this.id_chuc_vu_chon) {
                        this.id_chuc_vu_chon = String(this.danhSachChucVu[0].ma_chuc_vu || this.danhSachChucVu[0].id);
                    }

                    if (this.id_chuc_vu_chon) {
                        this.layQuyenDaCap(this.id_chuc_vu_chon);
                    }
                })
                .catch(err => {
                    console.error('Lỗi khi tải dữ liệu phân quyền:', err);
                    this.hienThongBao('Không thể kết nối đến máy chủ để tải dữ liệu!', 'error');
                })
                .finally(() => {
                    this.dang_tai = false;
                });
        },
        layQuyenDaCap(maChucVu) {
            if (!maChucVu) return;
            api.get(`/api/admin/phan-quyen/danh-sach-da-cap?id_chuc_vu=${maChucVu}`)
                .then(res => {
                    if (res.data && res.data.status) {
                        this.danhSachQuyenDaCap = res.data.data || [];
                    } else {
                        this.danhSachQuyenDaCap = [];
                    }
                    this.ds_chon_kha_dung = [];
                    this.ds_chon_da_cap = [];
                })
                .catch(err => {
                    console.error('Lỗi khi tải quyền đã cấp:', err);
                    this.danhSachQuyenDaCap = [];
                });
        },
        khiDoiChucVu() {
            this.ds_chon_kha_dung = [];
            this.ds_chon_da_cap = [];
            this.layQuyenDaCap(this.id_chuc_vu_chon);
        },

        // --- TƯƠNG TÁC BẢNG 1: CHỨC NĂNG KHẢ DỤNG ---
        chonBoChonKhaDung(id) {
            const viTri = this.ds_chon_kha_dung.indexOf(id);
            if (viTri === -1) {
                this.ds_chon_kha_dung.push(id);
            } else {
                this.ds_chon_kha_dung.splice(viTri, 1);
            }
        },
        chonTatCaKhaDung(e) {
            if (e.target.checked) {
                this.ds_chon_kha_dung = this.danhSachKhaDungLoc.map(fn => fn.ma_chuc_nang || fn.id);
            } else {
                this.ds_chon_kha_dung = [];
            }
        },
        capQuyenMotMuc(item) {
            const duLieuGui = {
                id_chuc_vu: this.id_chuc_vu_chon,
                id_chuc_nang: item.ma_chuc_nang || item.id
            };
            api.post('/api/admin/phan-quyen/cap-quyen', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(`Đã cấp quyền "${item.ten_chuc_nang}"!`, 'success');
                        this.layQuyenDaCap(this.id_chuc_vu_chon);
                    } else {
                        this.hienThongBao(res.data.message || 'Cấp quyền thất bại!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    this.hienThongBao('Lỗi máy chủ khi cấp quyền!', 'error');
                });
        },
        capQuyenDaChon() {
            if (this.ds_chon_kha_dung.length === 0) return;
            const duLieuGui = {
                id_chuc_vu: this.id_chuc_vu_chon,
                list_chuc_nang: this.ds_chon_kha_dung
            };
            api.post('/api/admin/phan-quyen/cap-quyen', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Cấp quyền thành công!', 'success');
                        this.layQuyenDaCap(this.id_chuc_vu_chon);
                    } else {
                        this.hienThongBao(res.data.message || 'Cấp quyền thất bại!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    this.hienThongBao('Lỗi khi cấp các quyền đã chọn!', 'error');
                });
        },
        capTatCa() {
            if (this.danhSachKhaDungLoc.length === 0) return;
            const tatCaMa = this.danhSachKhaDungLoc.map(fn => fn.ma_chuc_nang || fn.id);
            const duLieuGui = {
                id_chuc_vu: this.id_chuc_vu_chon,
                list_chuc_nang: tatCaMa
            };
            api.post('/api/admin/phan-quyen/cap-quyen', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(`Đã cấp tất cả ${tatCaMa.length} chức năng!`, 'success');
                        this.layQuyenDaCap(this.id_chuc_vu_chon);
                    } else {
                        this.hienThongBao(res.data.message || 'Cấp tất cả thất bại!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    this.hienThongBao('Lỗi khi cấp tất cả quyền!', 'error');
                });
        },

        // --- TƯƠNG TÁC BẢNG 2: CHỨC NĂNG ĐÃ ĐƯỢC CẤP ---
        chonBoChonDaCap(id) {
            const viTri = this.ds_chon_da_cap.indexOf(id);
            if (viTri === -1) {
                this.ds_chon_da_cap.push(id);
            } else {
                this.ds_chon_da_cap.splice(viTri, 1);
            }
        },
        chonTatCaDaCap(e) {
            if (e.target.checked) {
                this.ds_chon_da_cap = this.danhSachDaCapLoc.map(fn => fn.ma_chuc_nang || fn.id);
            } else {
                this.ds_chon_da_cap = [];
            }
        },
        thuHoiQuyenMotMuc(item) {
            const duLieuGui = {
                id_chuc_vu: this.id_chuc_vu_chon,
                id_chuc_nang: item.ma_chuc_nang || item.id_chuc_nang || item.id
            };
            api.post('/api/admin/phan-quyen/xoa-quyen', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(`Đã thu hồi quyền "${item.ten_chuc_nang}"!`, 'success');
                        this.layQuyenDaCap(this.id_chuc_vu_chon);
                    } else {
                        this.hienThongBao(res.data.message || 'Thu hồi quyền thất bại!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    this.hienThongBao('Lỗi máy chủ khi thu hồi quyền!', 'error');
                });
        },
        thuHoiQuyenDaChon() {
            if (this.ds_chon_da_cap.length === 0) return;
            const duLieuGui = {
                id_chuc_vu: this.id_chuc_vu_chon,
                list_chuc_nang: this.ds_chon_da_cap
            };
            api.post('/api/admin/phan-quyen/xoa-quyen', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Thu hồi quyền thành công!', 'success');
                        this.layQuyenDaCap(this.id_chuc_vu_chon);
                    } else {
                        this.hienThongBao(res.data.message || 'Thu hồi quyền thất bại!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    this.hienThongBao('Lỗi khi thu hồi các quyền đã chọn!', 'error');
                });
        },
        thuHoiTatCa() {
            if (this.danhSachDaCapLoc.length === 0) return;
            const tatCaMa = this.danhSachDaCapLoc.map(fn => fn.ma_chuc_nang || fn.id);
            const duLieuGui = {
                id_chuc_vu: this.id_chuc_vu_chon,
                list_chuc_nang: tatCaMa
            };
            api.post('/api/admin/phan-quyen/xoa-quyen', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(`Đã thu hồi tất cả ${tatCaMa.length} chức năng!`, 'success');
                        this.layQuyenDaCap(this.id_chuc_vu_chon);
                    } else {
                        this.hienThongBao(res.data.message || 'Thu hồi tất cả thất bại!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    this.hienThongBao('Lỗi khi thu hồi toàn bộ quyền!', 'error');
                });
        },

        // --- CÁC THAO TÁC CẤU HÌNH & HỆ THỐNG ---
        moModalSaoChep() {
            this.sao_chep = {
                id_chuc_vu_nguon: ''
            };
            if (this.doiTuongModalSaoChep) {
                this.doiTuongModalSaoChep.show();
            }
        },
        thucHienSaoChep() {
            if (!this.sao_chep.id_chuc_vu_nguon) {
                this.hienThongBao('Vui lòng chọn chức vụ nguồn cần sao chép!', 'warning');
                return;
            }

            const duLieuGui = {
                id_chuc_vu_nguon: this.sao_chep.id_chuc_vu_nguon,
                id_chuc_vu_dich: this.id_chuc_vu_chon
            };

            api.post('/api/admin/phan-quyen/sao-chep', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Sao chép quyền thành công!', 'success');
                        this.layQuyenDaCap(this.id_chuc_vu_chon);
                        if (this.doiTuongModalSaoChep) this.doiTuongModalSaoChep.hide();
                    } else {
                        this.hienThongBao(res.data.message || 'Sao chép quyền thất bại!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    this.hienThongBao('Lỗi máy chủ khi sao chép quyền!', 'error');
                });
        },
        moModalKhoiPhuc() {
            if (this.doiTuongModalKhoiPhuc) {
                this.doiTuongModalKhoiPhuc.show();
            }
        },
        thucHienKhoiPhucMacDinh() {
            const duLieuGui = {
                id_chuc_vu: this.id_chuc_vu_chon
            };
            api.post('/api/admin/phan-quyen/khoi-phuc-mac-dinh', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Đã khôi phục phân quyền mặc định thành công!', 'success');
                        this.layQuyenDaCap(this.id_chuc_vu_chon);
                        if (this.doiTuongModalKhoiPhuc) this.doiTuongModalKhoiPhuc.hide();
                    } else {
                        this.hienThongBao(res.data.message || 'Khôi phục thất bại!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    this.hienThongBao('Lỗi khi khôi phục quyền mặc định!', 'error');
                });
        }
    }
};
</script>

<style scoped>
.phan-quyen-page {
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

/* Colors in Admin Coastal Ocean Teal (#126782) & Turquoise (#17BEBB) */
.border-pink-subtle {
    border-color: rgba(18, 103, 130, 0.22) !important;
}

.text-pink {
    color: #126782 !important;
}

.bg-pink-subtle {
    background-color: #E6F4F8 !important;
    color: #126782 !important;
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

.btn-outline-secondary:hover {
    background-color: #E6F4F8 !important;
    color: #126782 !important;
    border-color: #17BEBB !important;
}

.btn-outline-primary {
    color: #126782;
    border-color: #126782;
}
.btn-outline-primary:hover:not(:disabled) {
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

.form-check-input:checked {
    background-color: #126782;
    border-color: #126782;
}

.pulse-dot-pink {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #17BEBB;
    display: inline-block;
    box-shadow: 0 0 0 2px rgba(23, 190, 187, 0.25);
}

.role-icon-box {
    width: 40px;
    height: 40px;
}

/* Dual-Table Transfer Styles */
.transfer-table th {
    font-weight: 600;
    font-size: 11px;
    padding-top: 10px;
    padding-bottom: 10px;
}
.transfer-row {
    transition: background-color 0.15s ease;
    border-bottom: 1px solid #E2E8F0;
}
.transfer-row:hover {
    background-color: #F5FAFC;
}
.row-selected {
    background-color: #E6F4F8 !important;
}
.row-selected-danger {
    background-color: #FEE2E2 !important;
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

.icon-round {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.cursor-pointer {
    cursor: pointer;
}

.shadow-xs {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}
.shadow-2xs {
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.font-10 { font-size: 10px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
.font-13 { font-size: 13px; }
.font-14 { font-size: 14px; }
.font-16 { font-size: 16px; }
.font-20 { font-size: 20px; }
.font-22 { font-size: 22px; }
.font-24 { font-size: 24px; }
.font-32 { font-size: 32px; }

.tracking-wider { letter-spacing: 0.05em; }

.text-truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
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
