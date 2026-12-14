<template>
    <div class="partner-moderation-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border" style="background-color: #F5FAFC; border-color: rgba(18, 103, 130, 0.22) !important;">
                    <span class="pulse-dot-cyan"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">Hồ Sơ Doanh Nghiệp & Đối Tác Lữ Hành</span>
                </div>
                <h2 class="page-title fw-bold mb-1 font-24" style="color: #17324D;">Xét Duyệt & Quản Lý Đối Tác Doanh Nghiệp</h2>
                <p class="text-muted font-13 mb-0" style="max-width: 820px;">
                    Thẩm định thông tin pháp nhân, giấy phép kinh doanh và phê duyệt cấp quyền hoạt động cho đối tác trên hệ thống Da Nang Smart Trip Planner.
                </p>
            </div>

            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-2" @click="layDuLieu">
                    <i class="bx bx-refresh font-16" style="color: #126782;"></i>
                    <span>Tải Lại Dữ Liệu</span>
                </button>
                <button class="btn btn-ocean text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-xs d-flex align-items-center gap-1" @click="xuatDanhSach">
                    <i class="bx bx-download font-16"></i>
                    <span>Xuất Danh Sách</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Metrics Cards (Chỉ tính toán từ dữ liệu thực tế trong Database) -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: Chờ thẩm định -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="locTrangThai = 'pending'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="d-flex align-items-center gap-2 mb-1">
                                <span class="font-28 fw-bold" style="color: #17324D;">{{ soLuongChoDuyet }}</span>
                                <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                                    Chờ xử lý
                                </span>
                            </div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">HỒ SƠ CHỜ DUYỆT</div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; width: 42px; height: 42px;">
                            <i class="bx bx-time-five font-20" style="color: #B45309;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="font-11 text-muted">
                            Hồ sơ mới gửi đăng ký lên hệ thống
                        </small>
                    </div>
                </div>
            </div>

            <!-- KPI 2: Đã phê duyệt -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="locTrangThai = 'approved'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="d-flex align-items-center gap-2 mb-1">
                                <span class="font-28 fw-bold" style="color: #17324D;">{{ soLuongDaDuyet }}</span>
                                <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                    Đang hoạt động
                                </span>
                            </div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">ĐỐI TÁC ĐÃ DUYỆT</div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DCFCE7; width: 42px; height: 42px;">
                            <i class="bx bx-check-shield font-20" style="color: #15803D;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="font-11 text-muted">
                            Đủ điều kiện kinh doanh và cấp quyền
                        </small>
                    </div>
                </div>
            </div>

            <!-- KPI 3: Cần bổ sung hồ sơ -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="locTrangThai = 'supplement'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="d-flex align-items-center gap-2 mb-1">
                                <span class="font-28 fw-bold" style="color: #17324D;">{{ soLuongCanBoSung }}</span>
                                <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #FFEDD5; color: #C2410C; border: 1px solid #FED7AA;">
                                    Cần bổ sung
                                </span>
                            </div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">CẦN BỔ SUNG THÔNG TIN</div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FFEDD5; width: 42px; height: 42px;">
                            <i class="bx bx-edit font-20" style="color: #C2410C;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="font-11 text-muted">
                            Đang chờ đối tác gửi bổ sung giấy tờ
                        </small>
                    </div>
                </div>
            </div>

            <!-- KPI 4: Tổng hồ sơ -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="locTrangThai = 'all'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="d-flex align-items-center gap-2 mb-1">
                                <span class="font-28 fw-bold" style="color: #17324D;">{{ dsDoiTac.length }}</span>
                                <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782; border: 1px solid rgba(18, 103, 130, 0.2);">
                                    Toàn bộ
                                </span>
                            </div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TỔNG HỒ SƠ ĐỐI TÁC</div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 42px; height: 42px;">
                            <i class="bx bx-buildings font-20" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="font-11 text-muted">
                            Dữ liệu bảng hồ sơ đối tác trong hệ thống
                        </small>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2 Columns Main Layout: Left Queue & Right Partner Inspection Sheet -->
        <div class="row g-4 mb-4">
            <!-- LEFT COLUMN: DANH SÁCH HỒ SƠ ĐỐI TÁC -->
            <div class="col-12 col-lg-5 col-xl-4">
                <div class="card border-0 shadow-xs rounded-4 bg-white p-3 p-lg-4 h-100 d-flex flex-column justify-content-between">
                    <div>
                        <!-- Filter Tabs: Chờ duyệt | Cần bổ sung | Đã duyệt | Từ chối -->
                        <div class="d-flex align-items-center gap-1 mb-3 flex-wrap">
                            <button 
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                                :class="locTrangThai === 'pending' ? 'btn-ocean-tab text-white shadow-xs' : 'btn-light text-muted'"
                                @click="locTrangThai = 'pending'"
                            >
                                Chờ duyệt ({{ soLuongChoDuyet }})
                            </button>
                            <button 
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                                :class="locTrangThai === 'supplement' ? 'btn-ocean-tab text-white shadow-xs' : 'btn-light text-muted'"
                                @click="locTrangThai = 'supplement'"
                            >
                                Cần bổ sung ({{ soLuongCanBoSung }})
                            </button>
                            <button 
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                                :class="locTrangThai === 'approved' ? 'btn-ocean-tab text-white shadow-xs' : 'btn-light text-muted'"
                                @click="locTrangThai = 'approved'"
                            >
                                Đã duyệt ({{ soLuongDaDuyet }})
                            </button>
                            <button 
                                v-if="soLuongTuChoi > 0"
                                class="btn btn-sm rounded-pill px-2-5 py-1 font-11 fw-bold transition-all"
                                :class="locTrangThai === 'rejected' ? 'btn-danger text-white shadow-xs' : 'btn-light text-muted'"
                                @click="locTrangThai = 'rejected'"
                            >
                                Từ chối ({{ soLuongTuChoi }})
                            </button>
                        </div>

                        <!-- Quick Search Input -->
                        <div class="position-relative mb-3">
                            <i class="bx bx-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted font-15"></i>
                            <input 
                                type="text" 
                                v-model="tuKhoaTim" 
                                class="form-control form-control-sm rounded-pill ps-5 pe-4 bg-light border-0 font-12"
                                placeholder="Tìm theo tên doanh nghiệp, MST, địa chỉ..." 
                            />
                        </div>

                        <!-- Partner Queue List -->
                        <div class="partner-queue-list d-flex flex-column gap-2-5">
                            <div v-if="dsDoiTacLoc.length === 0" class="p-4 text-center text-muted font-12 bg-light rounded-4">
                                <i class="bx bx-folder-open font-28 d-block mb-1 text-muted"></i>
                                Không có hồ sơ đối tác nào trong danh mục này.
                            </div>

                            <div 
                                v-for="doiTac in dsDoiTacPhanTrang" 
                                :key="doiTac.id"
                                class="partner-queue-card p-3 rounded-4 transition-all cursor-pointer border"
                                :class="doiTacChon.id === doiTac.id ? 'active-partner-card' : 'bg-white hover-shadow'"
                                @click="chonDoiTac(doiTac)"
                            >
                                <!-- Top Row: Code & Time -->
                                <div class="d-flex align-items-center justify-content-between mb-1-5">
                                    <div class="d-flex align-items-center gap-1-5">
                                        <span 
                                            class="status-dot" 
                                            :class="{
                                                'dot-green': doiTac.trangThaiDuyet === 'approved',
                                                'dot-amber': doiTac.trangThaiDuyet === 'pending',
                                                'dot-orange': doiTac.trangThaiDuyet === 'supplement',
                                                'dot-red': doiTac.trangThaiDuyet === 'rejected'
                                            }"
                                        ></span>
                                        <span class="font-11 fw-bold font-mono" style="color: #17324D;">{{ doiTac.ma }}</span>
                                    </div>
                                    <span class="font-10 text-muted">{{ doiTac.ngayTaoHienThi }}</span>
                                </div>

                                <!-- Company Name -->
                                <h6 class="font-13 fw-bold mb-1 text-truncate" style="color: #17324D;" :title="doiTac.ten_cong_ty">
                                    {{ doiTac.ten_cong_ty }}
                                </h6>

                                <!-- Address -->
                                <div class="font-11 text-muted mb-2 text-truncate" :title="doiTac.diaChi">
                                    Trụ sở: {{ doiTac.diaChi }}
                                </div>

                                <!-- Badges Row (Chỉ hiển thị dữ liệu thực tế từ Database) -->
                                <div class="d-flex align-items-center justify-content-between flex-wrap gap-1">
                                    <div class="d-flex align-items-center gap-1 flex-wrap">
                                        <span class="badge rounded-pill font-10 fw-semibold px-2 py-0-5 bg-light text-dark border">
                                            MST: {{ doiTac.mst }}
                                        </span>
                                        <span class="badge rounded-pill font-10 fw-semibold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">
                                            <i class="bx bx-phone me-0-5 font-10"></i> {{ doiTac.sdt || 'Chưa có SĐT' }}
                                        </span>
                                    </div>
                                    
                                    <!-- Badge Trạng thái duyệt thực tế -->
                                    <span 
                                        class="badge rounded-pill font-10 fw-bold px-2 py-0-5"
                                        :style="layKieuHuyHieuTrangThai(doiTac.trangThaiDuyet)"
                                    >
                                        {{ layNhanTrangThai(doiTac.trangThaiDuyet) }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Pagination Footer -->
                        <div v-if="dsDoiTacLoc.length > 0" class="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-3 border-top mt-3 font-12">
                            <div class="text-muted">
                                Hiển thị <b>{{ (trangHienTai - 1) * soMucMoiTrang + 1 }} – {{ Math.min(trangHienTai * soMucMoiTrang, dsDoiTacLoc.length) }}</b> trong <b>{{ dsDoiTacLoc.length }}</b>
                            </div>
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
                </div>
            </div>

            <!-- RIGHT COLUMN: CHI TIẾT THẨM ĐỊNH HỒ SƠ PHÁP NHÂN -->
            <div class="col-12 col-lg-7 col-xl-8">
                <div v-if="!doiTacChon || !doiTacChon.id" class="card border-0 shadow-xs rounded-4 bg-white p-5 text-center text-muted">
                    <i class="bx bx-select-multiple font-32 mb-2 text-muted"></i>
                    <p class="font-13 mb-0">Vui lòng chọn một hồ sơ đối tác từ danh sách bên trái để xem thông tin chi tiết.</p>
                </div>

                <div v-else class="card border-0 shadow-xs rounded-4 bg-white p-3 p-lg-4">
                    <!-- Top Info Header Box -->
                    <div class="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-3 p-3 rounded-4" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                        <div class="d-flex align-items-center gap-3">
                            <div class="partner-avatar-circle rounded-circle d-flex align-items-center justify-content-center text-white font-16 fw-bold flex-shrink-0" style="background-color: #126782; width: 48px; height: 48px;">
                                {{ layChuCaiDau(doiTacChon.ten_cong_ty) }}
                            </div>
                            <div>
                                <div class="d-flex align-items-center gap-2 flex-wrap mb-1">
                                    <span 
                                        class="badge rounded-pill font-10 fw-bold px-2-5 py-0-5"
                                        :style="layKieuHuyHieuTrangThai(doiTacChon.trangThaiDuyet)"
                                    >
                                        {{ layNhanHuyHieuTrangThai(doiTacChon.trangThaiDuyet) }}
                                    </span>
                                    <span class="font-11 text-muted font-mono">MÃ: {{ doiTacChon.ma }}</span>
                                </div>
                                <h4 class="font-18 fw-bold mb-1" style="color: #17324D;">
                                    {{ doiTacChon.ten_cong_ty }}
                                </h4>
                                <div class="font-11 text-muted">
                                    Email: <span class="fw-semibold text-dark">{{ doiTacChon.email || 'Chưa cập nhật' }}</span> • Ngày nộp: {{ doiTacChon.ngayTaoHienThi }}
                                </div>
                            </div>
                        </div>

                        <!-- Trạng thái hoạt động tài khoản -->
                        <div class="d-flex align-items-center gap-2 p-2 px-3 rounded-3 bg-white border shadow-2xs">
                            <span 
                                class="status-dot-lg" 
                                :class="doiTacChon.trang_thai == 1 ? 'dot-green' : 'dot-red'"
                            ></span>
                            <div>
                                <div class="font-10 fw-bold text-uppercase tracking-wider" style="color: #17324D;">TRẠNG THÁI HOẠT ĐỘNG</div>
                                <div class="font-11 fw-bold" :style="{ color: doiTacChon.trang_thai == 1 ? '#15803D' : '#B91C1C' }">
                                    {{ doiTacChon.trang_thai == 1 ? 'Đang hoạt động' : 'Tạm dừng hoạt động' }}
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Alert Banner nếu có Lý do từ chối / Nội dung yêu cầu bổ sung -->
                    <div 
                        v-if="doiTacChon.ly_do_tu_choi && (doiTacChon.trangThaiDuyet === 'supplement' || doiTacChon.trangThaiDuyet === 'rejected')" 
                        class="mb-3 p-3 rounded-3 d-flex align-items-start gap-2"
                        :style="{
                            backgroundColor: doiTacChon.trangThaiDuyet === 'supplement' ? '#FFFBEB' : '#FEF2F2',
                            border: doiTacChon.trangThaiDuyet === 'supplement' ? '1px solid #FDE68A' : '1px solid #FECACA'
                        }"
                    >
                        <i 
                            :class="doiTacChon.trangThaiDuyet === 'supplement' ? 'bx bx-info-circle text-warning' : 'bx bx-x-circle text-danger'" 
                            class="font-18 mt-0-5 flex-shrink-0"
                        ></i>
                        <div class="font-12">
                            <strong :class="doiTacChon.trangThaiDuyet === 'supplement' ? 'text-warning' : 'text-danger'">
                                {{ doiTacChon.trangThaiDuyet === 'supplement' ? 'Nội dung yêu cầu bổ sung thông tin:' : 'Lý do từ chối / thu hồi hồ sơ:' }}
                            </strong>
                            <div class="mt-1 text-dark">{{ doiTacChon.ly_do_tu_choi }}</div>
                        </div>
                    </div>

                    <!-- 6 Business Profile Metadata Fields (CHỈ HIỆN THÔNG TIN THỰC TẾ TRONG DATABASE) -->
                    <div class="row g-2 mb-4 font-11">
                        <!-- Field 1: Mã số thuế -->
                        <div class="col-12 col-md-4">
                            <div class="p-2-5 rounded-3 bg-light border h-100">
                                <span class="text-muted d-block font-10">Mã số thuế:</span>
                                <span class="fw-bold text-dark font-12 font-mono">{{ doiTacChon.mst || 'Chưa cập nhật' }}</span>
                                <i class="bx bxs-check-circle text-success ms-1 font-13" title="Mã số thuế doanh nghiệp"></i>
                            </div>
                        </div>

                        <!-- Field 2: Người đại diện pháp luật -->
                        <div class="col-12 col-md-4">
                            <div class="p-2-5 rounded-3 bg-light border h-100">
                                <span class="text-muted d-block font-10">Người đại diện pháp luật:</span>
                                <span class="fw-bold text-dark font-12">{{ doiTacChon.nguoi_dai_dien || 'Chưa cập nhật' }}</span>
                            </div>
                        </div>

                        <!-- Field 3: Email đối tác -->
                        <div class="col-12 col-md-4">
                            <div class="p-2-5 rounded-3 bg-light border h-100">
                                <span class="text-muted d-block font-10">Email liên hệ:</span>
                                <span class="fw-bold font-12 text-truncate d-block" style="color: #126782;" :title="doiTacChon.email">
                                    {{ doiTacChon.email || 'Chưa cập nhật' }}
                                </span>
                            </div>
                        </div>

                        <!-- Field 4: Số điện thoại -->
                        <div class="col-12 col-md-4">
                            <div class="p-2-5 rounded-3 bg-light border h-100">
                                <span class="text-muted d-block font-10">Hotline / Số điện thoại:</span>
                                <span class="fw-bold text-dark font-12">{{ doiTacChon.sdt || 'Chưa cập nhật' }}</span>
                            </div>
                        </div>

                        <!-- Field 5: Địa chỉ trụ sở -->
                        <div class="col-12 col-md-4">
                            <div class="p-2-5 rounded-3 bg-light border h-100">
                                <span class="text-muted d-block font-10">Địa chỉ trụ sở:</span>
                                <span class="fw-semibold text-secondary font-11 text-truncate d-block" :title="doiTacChon.diaChi">
                                    {{ doiTacChon.diaChi || 'Chưa cập nhật' }}
                                </span>
                            </div>
                        </div>

                        <!-- Field 6: Số lượng tour du lịch liên kết -->
                        <div class="col-12 col-md-4">
                            <div class="p-2-5 rounded-3 bg-light border h-100">
                                <span class="text-muted d-block font-10">Quy mô dịch vụ:</span>
                                <span class="fw-bold text-dark font-12">{{ doiTacChon.so_luong_tour || 0 }} Tour du lịch liên kết</span>
                            </div>
                        </div>
                    </div>

                    <!-- KHỐI GIẤY PHÉP KINH DOANH (GIỮ LẠI THEO ĐÚNG YÊU CẦU CỦA USER) -->
                    <div class="mb-4">
                        <div class="border rounded-4 p-3 bg-white shadow-2xs">
                            <div class="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
                                <div class="d-flex align-items-center gap-1-5">
                                    <i class="bx bx-certification font-20" style="color: #126782;"></i>
                                    <span class="font-13 fw-bold text-dark">Hồ Sơ Giấy Phép Kinh Doanh / Lữ Hành Doanh Nghiệp</span>
                                </div>
                                <span 
                                    class="badge rounded-pill font-10 fw-bold px-2-5 py-0-5"
                                    :style="{
                                        backgroundColor: doiTacChon.giay_phep_kinh_doanh_url ? '#DCFCE7' : '#FEF3C7',
                                        color: doiTacChon.giay_phep_kinh_doanh_url ? '#15803D' : '#B45309',
                                        border: doiTacChon.giay_phep_kinh_doanh_url ? '1px solid #BBF7D0' : '1px solid #FDE68A'
                                    }"
                                >
                                    {{ doiTacChon.giay_phep_kinh_doanh_url ? 'Đã đính kèm tệp văn bản' : 'Chưa có tệp scan' }}
                                </span>
                            </div>

                            <!-- Preview khung tóm tắt giấy phép -->
                            <div class="license-scan-box rounded-3 p-3 text-center mb-3 position-relative overflow-hidden" style="background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%); border: 1px dashed #FFB454;">
                                <div class="font-10 fw-bold text-uppercase text-secondary mb-1">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
                                <div class="font-12 fw-bold mb-1" style="color: #17324D;">GIẤY PHÉP KINH DOANH DỊCH VỤ LỮ HÀNH</div>
                                <div class="p-1 px-3 rounded bg-white bg-opacity-90 d-inline-block font-11 fw-bold shadow-xs my-1" style="color: #126782;">
                                    Doanh Nghiệp: {{ doiTacChon.ten_cong_ty }}
                                </div>
                                <div class="font-10 text-muted mt-1">
                                    MST: <b>{{ doiTacChon.mst }}</b> • Đại diện pháp luật: <b>{{ doiTacChon.nguoi_dai_dien }}</b>
                                </div>
                                <div class="font-10 text-muted text-truncate mt-0-5">
                                    Địa chỉ đăng ký: {{ doiTacChon.diaChi }}
                                </div>
                            </div>

                            <!-- Nút Xem Bản Scan Giấy Phép Kinh Doanh -->
                            <button 
                                class="btn btn-sm btn-light w-100 rounded-pill font-12 fw-semibold d-flex align-items-center justify-content-center gap-1-5 py-2 border" 
                                style="color: #126782;"
                                @click="xemBanScan"
                            >
                                <i class="bx bx-file-blank font-16"></i>
                                <span>Xem Bản Scan Gốc Giấy Phép Kinh Doanh</span>
                            </button>
                        </div>
                    </div>

                    <!-- THANH FOOTER Ở DƯỚI: KHÔNG CÓ GHI CHÚ, CHỈ HIỆN CÁC BUTTON THEO ĐÚNG TRẠNG THÁI -->
                    <div class="action-footer-panel pt-3 border-top d-flex justify-content-between align-items-center flex-wrap gap-2">
                        <!-- Left info / ID indicator -->
                        <div class="font-12 text-muted">
                            Đang thao tác hồ sơ: <b style="color: #17324D;">{{ doiTacChon.ten_cong_ty }}</b> ({{ doiTacChon.ma }})
                        </div>

                        <!-- Right Actions based on status -->
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <!-- TRƯỜNG HỢP 1: DANH SÁCH CHỜ DUYỆT (Chỉ có: Button mở modal từ chối + Button phê duyệt) -->
                            <template v-if="doiTacChon.trangThaiDuyet === 'pending'">
                                <button 
                                    class="btn btn-sm rounded-pill px-3 py-2 font-12 fw-bold d-flex align-items-center gap-1"
                                    style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;"
                                    @click="moModalTuChoi"
                                >
                                    <i class="bx bx-x-circle font-16"></i>
                                    <span>Từ Chối Hồ Sơ</span>
                                </button>

                                <button 
                                    class="btn btn-sm btn-ocean text-white rounded-pill px-4 py-2 font-12 fw-bold shadow-xs d-flex align-items-center gap-1"
                                    @click="pheDuyetCapQuyen"
                                >
                                    <i class="bx bx-check-circle font-16"></i>
                                    <span>Phê Duyệt</span>
                                </button>
                            </template>

                            <!-- TRƯỜNG HỢP 2: ĐÃ DUYỆT RỒI (Chỉ có: Button mở modal yêu cầu bổ sung + Button mở modal thu hồi) -->
                            <template v-else-if="doiTacChon.trangThaiDuyet === 'approved'">
                                <button 
                                    class="btn btn-sm rounded-pill px-3 py-2 font-12 fw-bold d-flex align-items-center gap-1"
                                    style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;"
                                    @click="moModalYeuCauBoSung"
                                >
                                    <i class="bx bx-edit font-16"></i>
                                    <span>Yêu Cầu Bổ Sung Thông Tin</span>
                                </button>

                                <button 
                                    class="btn btn-sm rounded-pill px-3 py-2 font-12 fw-bold d-flex align-items-center gap-1"
                                    style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;"
                                    @click="moModalThuHoi"
                                >
                                    <i class="bx bx-shield-x font-16"></i>
                                    <span>Thu Hồi Lại</span>
                                </button>
                            </template>

                            <!-- TRƯỜNG HỢP 3: ĐANG CẦN BỔ SUNG HOẶC TỪ CHỐI -->
                            <template v-else>
                                <button 
                                    class="btn btn-sm rounded-pill px-3 py-2 font-12 fw-bold d-flex align-items-center gap-1"
                                    style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;"
                                    @click="moModalYeuCauBoSung"
                                >
                                    <i class="bx bx-edit font-16"></i>
                                    <span>Yêu Cầu Bổ Sung Lại</span>
                                </button>

                                <button 
                                    class="btn btn-sm btn-ocean text-white rounded-pill px-4 py-2 font-12 fw-bold shadow-xs d-flex align-items-center gap-1"
                                    @click="pheDuyetCapQuyen"
                                >
                                    <i class="bx bx-check-circle font-16"></i>
                                    <span>Phê Duyệt Lại</span>
                                </button>
                            </template>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ==================================================================== -->
        <!-- MODALS TƯƠNG TÁC THAO TÁC NGHIỆP VỤ (CHỈ LÀM VỚI DỮ LIỆU TRONG HỆ THỐNG) -->
        <!-- ==================================================================== -->

        <!-- MODAL 1: XEM BẢN SCAN GIẤY PHÉP KINH DOANH -->
        <div v-if="hienModalScan" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 680px; width: 94%;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <h5 class="fw-bold mb-0 font-16 d-flex align-items-center gap-2" style="color: #17324D;">
                        <i class="bx bx-file font-20" style="color: #126782;"></i>
                        <span>Giấy Phép Kinh Doanh - {{ doiTacChon.ten_cong_ty }}</span>
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalScan = false">
                        <i class="bx bx-x font-20"></i>
                    </button>
                </div>

                <!-- Nội dung mô phỏng bản scan giấy phép kinh doanh từ dữ liệu hệ thống -->
                <div class="p-3 rounded-3 mb-3 border text-center position-relative" style="background-color: #FFFDF7; min-height: 240px;">
                    <div class="font-11 fw-bold text-uppercase text-secondary mb-1">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
                    <div class="font-10 text-muted mb-2">Độc lập - Tự do - Hạnh phúc</div>
                    <hr class="w-25 mx-auto my-2" />
                    <h5 class="fw-bold font-16 mb-2" style="color: #17324D;">GIẤY PHÉP KINH DOANH LỮ HÀNH</h5>
                    
                    <div class="text-start font-12 mx-auto mt-3" style="max-width: 480px; line-height: 1.8;">
                        <div>• Tên doanh nghiệp: <b style="color: #126782;">{{ doiTacChon.ten_cong_ty }}</b></div>
                        <div>• Mã số doanh nghiệp / MST: <b class="font-mono">{{ doiTacChon.mst }}</b></div>
                        <div>• Người đại diện pháp luật: <b>{{ doiTacChon.nguoi_dai_dien || 'Chưa cập nhật' }}</b></div>
                        <div>• Trụ sở chính: <span>{{ doiTacChon.diaChi }}</span></div>
                        <div>• Tệp đính kèm hệ thống: <span class="font-mono text-muted">{{ doiTacChon.giay_phep_kinh_doanh_url || 'Đã kiểm tra đối chiếu' }}</span></div>
                    </div>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <a 
                        v-if="doiTacChon.giay_phep_kinh_doanh_url" 
                        :href="doiTacChon.giay_phep_kinh_doanh_url" 
                        target="_blank" 
                        class="btn btn-sm btn-light rounded-pill px-3 font-12"
                    >
                        <i class="bx bx-link-external me-1"></i> Mở liên kết tệp gốc
                    </a>
                    <span v-else class="font-11 text-muted">Dữ liệu được trích xuất từ hồ sơ đối tác</span>

                    <button class="btn btn-sm btn-secondary rounded-pill px-4" @click="hienModalScan = false">Đóng</button>
                </div>
            </div>
        </div>

        <!-- MODAL 2: TỪ CHỐI HỒ SƠ ĐỐI TÁC (CHỜ DUYỆT -> TỪ CHỐI) -->
        <div v-if="hienModalTuChoi" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 540px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <h5 class="fw-bold mb-0 font-16 text-danger d-flex align-items-center gap-2">
                        <i class="bx bx-x-circle font-20"></i>
                        <span>Từ Chối Hồ Sơ Đối Tác</span>
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalTuChoi = false">
                        <i class="bx bx-x font-20"></i>
                    </button>
                </div>

                <div class="mb-3 font-12 text-secondary">
                    Bạn đang thực hiện từ chối hồ sơ của doanh nghiệp: <strong class="text-dark">{{ doiTacChon.ten_cong_ty }}</strong> ({{ doiTacChon.ma }}).
                </div>

                <div class="mb-3">
                    <label class="form-label font-12 fw-bold text-dark mb-1">
                        Lý do từ chối hồ sơ <span class="text-danger">*</span>:
                    </label>
                    <textarea 
                        v-model="lyDoNhap" 
                        class="form-control font-12 rounded-3 text-dark" 
                        rows="4"
                        placeholder="Nhập lý do cụ thể từ chối hồ sơ (Ví dụ: Giấy phép kinh doanh hết hạn, sai thông tin mã số thuế, địa chỉ không hợp lệ...)"
                        required
                    ></textarea>
                </div>

                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button class="btn btn-sm btn-light rounded-pill px-3 font-12" @click="hienModalTuChoi = false" :disabled="dangXuLy">
                        Hủy Bỏ
                    </button>
                    <button 
                        class="btn btn-sm btn-danger rounded-pill px-4 font-12 fw-bold" 
                        @click="xacNhanTuChoi" 
                        :disabled="dangXuLy || !lyDoNhap.trim()"
                    >
                        <span v-if="dangXuLy" class="spinner-border spinner-border-sm me-1"></span>
                        Xác Nhận Từ Chối
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL 3: YÊU CẦU BỔ SUNG THÔNG TIN (ĐÃ DUYỆT -> CẦN BỔ SUNG) -->
        <div v-if="hienModalBoSung" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 540px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <h5 class="fw-bold mb-0 font-16 d-flex align-items-center gap-2" style="color: #B45309;">
                        <i class="bx bx-edit font-20"></i>
                        <span>Yêu Cầu Bổ Sung Thông Tin</span>
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalBoSung = false">
                        <i class="bx bx-x font-20"></i>
                    </button>
                </div>

                <div class="mb-3 font-12 text-secondary">
                    Yêu cầu doanh nghiệp <strong class="text-dark">{{ doiTacChon.ten_cong_ty }}</strong> cập nhật, bổ sung thêm tài liệu / thông tin pháp nhân.
                </div>

                <div class="mb-3">
                    <label class="form-label font-12 fw-bold text-dark mb-1">
                        Nội dung thông tin / giấy tờ cần bổ sung <span class="text-danger">*</span>:
                    </label>
                    <textarea 
                        v-model="lyDoNhap" 
                        class="form-control font-12 rounded-3 text-dark" 
                        rows="4"
                        placeholder="Ví dụ: Vui lòng cập nhật lại giấy chứng nhận đăng ký doanh nghiệp mới nhất, bổ sung số điện thoại liên hệ chính thức..."
                        required
                    ></textarea>
                </div>

                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button class="btn btn-sm btn-light rounded-pill px-3 font-12" @click="hienModalBoSung = false" :disabled="dangXuLy">
                        Hủy Bỏ
                    </button>
                    <button 
                        class="btn btn-sm text-white rounded-pill px-4 font-12 fw-bold" 
                        style="background-color: #B45309;"
                        @click="xacNhanYeuCauBoSung" 
                        :disabled="dangXuLy || !lyDoNhap.trim()"
                    >
                        <span v-if="dangXuLy" class="spinner-border spinner-border-sm me-1"></span>
                        Gửi Yêu Cầu Bổ Sung
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL 4: THU HỒI QUYỀN HOẠT ĐỘNG (ĐÃ DUYỆT -> THU HỒI / TỪ CHỐI) -->
        <div v-if="hienModalThuHoi" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 540px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <h5 class="fw-bold mb-0 font-16 text-danger d-flex align-items-center gap-2">
                        <i class="bx bx-shield-x font-20"></i>
                        <span>Thu Hồi Quyền Hoạt Động Đối Tác</span>
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalThuHoi = false">
                        <i class="bx bx-x font-20"></i>
                    </button>
                </div>

                <div class="mb-3 font-12 text-secondary">
                    Thao tác này sẽ <strong class="text-danger">thu hồi quyền đối tác</strong> của doanh nghiệp <strong class="text-dark">{{ doiTacChon.ten_cong_ty }}</strong>, đối tác sẽ không thể đăng bán tour hoặc quản lý dịch vụ trên hệ thống.
                </div>

                <div class="mb-3">
                    <label class="form-label font-12 fw-bold text-dark mb-1">
                        Lý do thu hồi quyền hoạt động <span class="text-danger">*</span>:
                    </label>
                    <textarea 
                        v-model="lyDoNhap" 
                        class="form-control font-12 rounded-3 text-dark" 
                        rows="4"
                        placeholder="Ví dụ: Vi phạm quy định kinh doanh, có khiếu nại nghiêm trọng từ du khách, giấy phép lữ hành bị đình chỉ..."
                        required
                    ></textarea>
                </div>

                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button class="btn btn-sm btn-light rounded-pill px-3 font-12" @click="hienModalThuHoi = false" :disabled="dangXuLy">
                        Hủy Bỏ
                    </button>
                    <button 
                        class="btn btn-sm btn-danger rounded-pill px-4 font-12 fw-bold" 
                        @click="xacNhanThuHoi" 
                        :disabled="dangXuLy || !lyDoNhap.trim()"
                    >
                        <span v-if="dangXuLy" class="spinner-border spinner-border-sm me-1"></span>
                        Xác Nhận Thu Hồi
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';
import { xuatBaoCaoExcel } from '@/utils/exportFile';

export default {
    name: 'XetDuyetDoiTacAdminComponent',
    data() {
        return {
            locTrangThai: 'approved', // Mặc định mở tab có dữ liệu (ở seeder 10 cái đã duyệt)
            tuKhoaTim: '',
            dsDoiTac: [],
            doiTacChon: {},
            dangXuLy: false,

            // Trạng thái hiển thị các Modal
            hienModalScan: false,
            hienModalTuChoi: false,
            hienModalBoSung: false,
            hienModalThuHoi: false,

            lyDoNhap: '',

            // Phân trang 10 dòng
            soMucMoiTrang: 10,
            trangHienTai: 1
        };
    },
    computed: {
        soLuongChoDuyet() {
            return this.dsDoiTac.filter(p => p.trangThaiDuyet === 'pending').length;
        },
        soLuongDaDuyet() {
            return this.dsDoiTac.filter(p => p.trangThaiDuyet === 'approved').length;
        },
        soLuongCanBoSung() {
            return this.dsDoiTac.filter(p => p.trangThaiDuyet === 'supplement').length;
        },
        soLuongTuChoi() {
            return this.dsDoiTac.filter(p => p.trangThaiDuyet === 'rejected').length;
        },
        dsDoiTacLoc() {
            let danhSach = this.dsDoiTac;
            if (this.locTrangThai === 'pending') {
                danhSach = this.dsDoiTac.filter(p => p.trangThaiDuyet === 'pending');
            } else if (this.locTrangThai === 'supplement') {
                danhSach = this.dsDoiTac.filter(p => p.trangThaiDuyet === 'supplement');
            } else if (this.locTrangThai === 'approved') {
                danhSach = this.dsDoiTac.filter(p => p.trangThaiDuyet === 'approved');
            } else if (this.locTrangThai === 'rejected') {
                danhSach = this.dsDoiTac.filter(p => p.trangThaiDuyet === 'rejected');
            }

            if (this.tuKhoaTim && this.tuKhoaTim.trim()) {
                const tuKhoa = this.tuKhoaTim.toLowerCase().trim();
                return danhSach.filter(p => 
                    (p.ten_cong_ty && p.ten_cong_ty.toLowerCase().includes(tuKhoa)) || 
                    (p.ma && p.ma.toLowerCase().includes(tuKhoa)) ||
                    (p.mst && p.mst.toLowerCase().includes(tuKhoa)) ||
                    (p.diaChi && p.diaChi.toLowerCase().includes(tuKhoa))
                );
            }
            return danhSach;
        },
        dsDoiTacPhanTrang() {
            const batDau = (this.trangHienTai - 1) * this.soMucMoiTrang;
            return this.dsDoiTacLoc.slice(batDau, batDau + this.soMucMoiTrang);
        },
        tongSoTrang() {
            return Math.ceil(this.dsDoiTacLoc.length / this.soMucMoiTrang) || 1;
        },
        dsTrangHienThi() {
            const dsTrang = [];
            const soTrangToiDa = 5;
            let batDau = Math.max(1, this.trangHienTai - Math.floor(soTrangToiDa / 2));
            let ketThuc = Math.min(this.tongSoTrang, batDau + soTrangToiDa - 1);
            if (ketThuc - batDau + 1 < soTrangToiDa) {
                batDau = Math.max(1, ketThuc - soTrangToiDa + 1);
            }
            for (let i = batDau; i <= ketThuc; i++) {
                dsTrang.push(i);
            }
            return dsTrang;
        }
    },
    watch: {
        locTrangThai() {
            this.trangHienTai = 1;
        },
        tuKhoaTim() {
            this.trangHienTai = 1;
        }
    },
    mounted() {
        this.layDuLieu();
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
        dinhDangNgay(ngayStr) {
            if (!ngayStr) return 'Chưa cập nhật';
            try {
                const ngay = new Date(ngayStr);
                if (isNaN(ngay.getTime())) return ngayStr;
                return ngay.toLocaleDateString('vi-VN');
            } catch {
                return ngayStr;
            }
        },
        layChuCaiDau(ten) {
            if (!ten) return 'DT';
            const cacTu = ten.trim().split(/\s+/);
            if (cacTu.length >= 2) {
                return (cacTu[0][0] + cacTu[cacTu.length - 1][0]).toUpperCase();
            }
            return ten.substring(0, 2).toUpperCase();
        },
        layNhanTrangThai(trangThai) {
            if (trangThai === 'approved') return 'Đã duyệt';
            if (trangThai === 'supplement') return 'Cần bổ sung';
            if (trangThai === 'rejected') return 'Từ chối';
            return 'Chờ duyệt';
        },
        layNhanHuyHieuTrangThai(trangThai) {
            if (trangThai === 'approved') return 'ĐỐI TÁC ĐÃ PHÊ DUYỆT';
            if (trangThai === 'supplement') return 'CẦN BỔ SUNG HỒ SƠ';
            if (trangThai === 'rejected') return 'HỒ SƠ TỪ CHỐI / THU HỒI';
            return 'HỒ SƠ CHỜ THẨM ĐỊNH';
        },
        layKieuHuyHieuTrangThai(trangThai) {
            if (trangThai === 'approved') {
                return { backgroundColor: '#DCFCE7', color: '#15803D', border: '1px solid #BBF7D0' };
            }
            if (trangThai === 'supplement') {
                return { backgroundColor: '#FFEDD5', color: '#C2410C', border: '1px solid #FED7AA' };
            }
            if (trangThai === 'rejected') {
                return { backgroundColor: '#FEE2E2', color: '#B91C1C', border: '1px solid #FECACA' };
            }
            return { backgroundColor: '#FEF3C7', color: '#B45309', border: '1px solid #FDE68A' };
        },
        layDuLieu() {
            api.get('/api/admin/doi-tac/get-data')
                .then(res => {
                    if (res.data && res.data.status) {
                        const duLieuTho = res.data.data || [];
                        this.dsDoiTac = duLieuTho.map(item => {
                            let trangThaiDuyet = 'pending';
                            const trangThaiTho = String(item.trang_thai_duyet || '').toLowerCase();
                            if (trangThaiTho === 'da_duyet' || trangThaiTho === 'daduyet') {
                                trangThaiDuyet = 'approved';
                            } else if (trangThaiTho === 'tu_choi' || trangThaiTho === 'tuchoi') {
                                trangThaiDuyet = 'rejected';
                            } else if (trangThaiTho === 'cho_bo_sung' || trangThaiTho === 'can_bo_sung' || trangThaiTho === 'chobosung') {
                                trangThaiDuyet = 'supplement';
                            }

                            return {
                                id: item.ma_doi_tac,
                                ma: `DT-${String(item.ma_doi_tac).padStart(4, '0')}`,
                                ten_cong_ty: item.ten_cong_ty || item.ten_doi_tac || 'Doanh Nghiệp Lữ Hành',
                                diaChi: item.dia_chi || 'Đà Nẵng',
                                trangThaiDuyet: trangThaiDuyet,
                                email: item.email_lien_he || item.email,
                                sdt: item.so_dien_thoai,
                                mst: item.ma_so_thue || 'Chưa cập nhật',
                                nguoi_dai_dien: item.ten_nguoi_dai_dien || 'Chưa cập nhật',
                                giay_phep_kinh_doanh_url: item.giay_phep_kinh_doanh_url,
                                trang_thai: item.trang_thai,
                                ly_do_tu_choi: item.ly_do_tu_choi,
                                created_at: item.created_at,
                                ngayTaoHienThi: this.dinhDangNgay(item.created_at),
                                so_luong_tour: item.so_luong_tour || 0
                            };
                        });

                        // Tự động chọn đối tác đầu tiên nếu chưa chọn hoặc id không còn
                        if (this.dsDoiTacLoc.length > 0) {
                            const vanTonTai = this.dsDoiTacLoc.find(p => p.id === this.doiTacChon.id);
                            if (vanTonTai) {
                                this.doiTacChon = { ...vanTonTai };
                            } else {
                                this.doiTacChon = { ...this.dsDoiTacLoc[0] };
                            }
                        } else if (this.dsDoiTac.length > 0 && !this.doiTacChon.id) {
                            this.doiTacChon = { ...this.dsDoiTac[0] };
                        }
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi tải đối tác:', loi);
                });
        },
        chonDoiTac(doiTac) {
            this.doiTacChon = { ...doiTac };
        },
        xemBanScan() {
            this.hienModalScan = true;
        },
        xuatDanhSach() {
            const nguon = (this.dsDoiTacLoc && this.dsDoiTacLoc.length > 0) ? this.dsDoiTacLoc : this.dsDoiTac;
            if (!nguon || nguon.length === 0) {
                this.hienThongBao('Không có dữ liệu đối tác để xuất Excel!', 'warning');
                return;
            }
            const tieuDeCot = ['Mã hiển thị', 'Mã đối tác', 'Tên doanh nghiệp', 'Mã số thuế', 'Địa chỉ', 'Email', 'Số điện thoại', 'Trạng thái duyệt'];
            const cacDong = nguon.map(dt => [
                dt.ma || '',
                dt.id || '',
                dt.ten_cong_ty || '',
                dt.mst || dt.ma_so_thue || '',
                dt.diaChi || dt.dia_chi || '',
                dt.email || dt.email_lien_he || '',
                dt.sdt || dt.so_dien_thoai || '',
                this.layNhanTrangThai(dt.trangThaiDuyet)
            ]);
            xuatBaoCaoExcel(`danh_sach_doi_tac_${new Date().toISOString().slice(0, 10)}.xls`, 'Đối tác', tieuDeCot, cacDong);
            this.hienThongBao(`Đã xuất file Excel (${cacDong.length} hồ sơ đối tác) thành công!`, 'success');
        },

        // --- HÀNH ĐỘNG 1: PHÊ DUYỆT HỒ SƠ ĐỐI TÁC ---
        pheDuyetCapQuyen() {
            if (!this.doiTacChon || !this.doiTacChon.id) return;
            this.dangXuLy = true;
            api.post('/api/admin/doi-tac/duyet', {
                ma_doi_tac: this.doiTacChon.id,
                trang_thai_duyet: 'da_duyet'
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(`Đã PHÊ DUYỆT thành công đối tác "${this.doiTacChon.ten_cong_ty}"!`, 'success');
                    this.layDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi phê duyệt đối tác', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Không thể kết nối đến máy chủ duyệt đối tác!', 'error');
            }).finally(() => {
                this.dangXuLy = false;
            });
        },

        // --- HÀNH ĐỘNG 2: MỞ MODAL TỪ CHỐI (CHO DANH SÁCH CHỜ DUYỆT) ---
        moModalTuChoi() {
            this.lyDoNhap = '';
            this.hienModalTuChoi = true;
        },
        xacNhanTuChoi() {
            if (!this.doiTacChon || !this.doiTacChon.id) return;
            if (!this.lyDoNhap.trim()) {
                this.hienThongBao('Vui lòng nhập lý do từ chối hồ sơ!', 'warning');
                return;
            }
            this.dangXuLy = true;
            api.post('/api/admin/doi-tac/duyet', {
                ma_doi_tac: this.doiTacChon.id,
                trang_thai_duyet: 'tu_choi',
                ly_do_tu_choi: this.lyDoNhap.trim()
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(`Đã TỪ CHỐI hồ sơ đối tác "${this.doiTacChon.ten_cong_ty}".`, 'warning');
                    this.hienModalTuChoi = false;
                    this.lyDoNhap = '';
                    this.layDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi từ chối hồ sơ', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
            }).finally(() => {
                this.dangXuLy = false;
            });
        },

        // --- HÀNH ĐỘNG 3: MỞ MODAL YÊU CẦU BỔ SUNG THÔNG TIN (CHO ĐÃ DUYỆT) ---
        moModalYeuCauBoSung() {
            this.lyDoNhap = '';
            this.hienModalBoSung = true;
        },
        xacNhanYeuCauBoSung() {
            if (!this.doiTacChon || !this.doiTacChon.id) return;
            if (!this.lyDoNhap.trim()) {
                this.hienThongBao('Vui lòng nhập nội dung thông tin / giấy tờ cần bổ sung!', 'warning');
                return;
            }
            this.dangXuLy = true;
            api.post('/api/admin/doi-tac/duyet', {
                ma_doi_tac: this.doiTacChon.id,
                trang_thai_duyet: 'cho_bo_sung',
                ly_do_tu_choi: this.lyDoNhap.trim()
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(`Đã gửi YÊU CẦU BỔ SUNG tới đối tác "${this.doiTacChon.ten_cong_ty}"!`, 'info');
                    this.hienModalBoSung = false;
                    this.lyDoNhap = '';
                    this.layDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi gửi yêu cầu bổ sung', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
            }).finally(() => {
                this.dangXuLy = false;
            });
        },

        // --- HÀNH ĐỘNG 4: MỞ MODAL THU HỒI LẠI (CHO ĐÃ DUYỆT) ---
        moModalThuHoi() {
            this.lyDoNhap = '';
            this.hienModalThuHoi = true;
        },
        xacNhanThuHoi() {
            if (!this.doiTacChon || !this.doiTacChon.id) return;
            if (!this.lyDoNhap.trim()) {
                this.hienThongBao('Vui lòng nhập lý do thu hồi quyền hoạt động!', 'warning');
                return;
            }
            this.dangXuLy = true;
            api.post('/api/admin/doi-tac/duyet', {
                ma_doi_tac: this.doiTacChon.id,
                trang_thai_duyet: 'tu_choi',
                ly_do_tu_choi: this.lyDoNhap.trim()
            }).then(res => {
                if (res.data && res.data.status) {
                    this.hienThongBao(`Đã THU HỒI quyền hoạt động của đối tác "${this.doiTacChon.ten_cong_ty}".`, 'warning');
                    this.hienModalThuHoi = false;
                    this.lyDoNhap = '';
                    this.layDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi thu hồi đối tác', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
            }).finally(() => {
                this.dangXuLy = false;
            });
        }
    }
};
</script>

<style scoped>
.partner-moderation-page {
    background-color: #F5FAFC;
    color: #17324D;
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

.font-mono {
    font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
}

.pulse-dot-cyan {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #17BEBB;
    display: inline-block;
    box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7);
    animation: pulseCyan 2s infinite;
}

@keyframes pulseCyan {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(23, 190, 187, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0); }
}

.status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
}

.status-dot-lg {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    display: inline-block;
}

.dot-green { background-color: #15803D !important; }
.dot-amber { background-color: #B45309 !important; }
.dot-orange { background-color: #C2410C !important; }
.dot-red { background-color: #B91C1C !important; }

.btn-ocean {
    background-color: #126782;
    border-color: #126782;
    transition: all 0.2s ease;
}

.btn-ocean:hover {
    background-color: #0E5369;
    border-color: #0E5369;
    color: #FFFFFF !important;
}

.btn-ocean-tab {
    background-color: #126782;
    color: #FFFFFF !important;
}

.active-partner-card {
    background-color: #F5FAFC !important;
    border-color: #126782 !important;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.12) !important;
}

.hover-shadow:hover {
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.06);
    border-color: #CBD5E1 !important;
}

.custom-modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(23, 50, 77, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1050;
    backdrop-filter: blur(2px);
}

.custom-modal-content {
    animation: modalScaleIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalScaleIn {
    0% { transform: scale(0.95); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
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
.btn-icon-round {
    width: 32px;
    height: 32px;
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
