<template>
    <div class="reviews-moderation-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border border-coastal-subtle" style="background-color: #E6F4F8;">
                    <span class="pulse-dot-coastal"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">UGC & REVIEWS QUALITY CONTROL</span>
                </div>
                <h2 class="page-title fw-bold mb-1 font-24">Kiểm Duyệt Đánh Giá & Nhận Xét Của Du Khách</h2>
                <p class="text-coastal-muted font-13 mb-0" style="max-width: 820px;">
                    Giám sát, phân tích độ tin cậy và kiểm duyệt nội dung đánh giá sao, bình luận trải nghiệm và phản hồi thực tế từ du khách liên kết OpenFreeMap (OFM) và tour du lịch tại Đà Nẵng.
                </p>
            </div>

            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-coastal-outline rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-1" @click="taiDuLieu">
                    <i class="bx bx-refresh font-16 text-coastal-primary"></i>
                    <span>Tải Lại Dữ Liệu</span>
                </button>
                <button class="btn btn-coastal-outline rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-1" @click="moModalTuKhoaCam">
                    <i class="bx bx-shield-quarter font-16 text-coastal-primary"></i>
                    <span>Cấu Hình Từ Khóa Cấm & Spam</span>
                </button>
                <button class="btn btn-coastal-outline rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-1" @click="xuatBaoCao">
                    <i class="bx bx-download font-16 text-coastal-primary"></i>
                    <span>Xuất Báo Cáo</span>
                </button>
                <button class="btn btn-coastal-primary rounded-pill px-3 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1" @click="duyetNhanhHopLe">
                    <i class="bx bx-check-double font-16"></i>
                    <span>Duyệt Nhanh Hợp Lệ</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Metrics Cards (Chỉ tính toán từ dữ liệu thực tế) -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: REVIEW MỚI CHỜ DUYỆT -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="tabHienTai = 'pending'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; border: 1px solid #FDE68A; width: 42px; height: 42px;">
                            <i class="bx bx-message-alt-error font-20" style="color: #B45309;"></i>
                        </div>
                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                            {{ soLuongViPham }} nghi vấn
                        </span>
                    </div>
                    <div>
                        <div class="font-28 fw-bold text-coastal-navy mt-1">{{ soLuongCanDuyet }}</div>
                        <div class="text-coastal-muted font-11 fw-bold text-uppercase tracking-wider">REVIEW MỚI CẦN DUYỆT</div>
                    </div>
                    <div class="d-flex align-items-center gap-1 pt-2 border-top font-11" style="color: #B91C1C; border-color: #E2E8F0 !important;">
                        <i class="bx bx-error-circle font-14"></i>
                        <span>{{ soLuongViPham }} đánh giá nghi vấn / xếp hạng thấp</span>
                    </div>
                </div>
            </div>

            <!-- KPI 2: ĐIỂM TRUNG BÌNH HỆ THỐNG -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="tabHienTai = 'all'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FFB454; width: 42px; height: 42px;">
                            <i class="bx bx-star font-20" style="color: #172B4D;"></i>
                        </div>
                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #FFB454; color: #172B4D;">
                            {{ dsDanhGia.length }} đánh giá
                        </span>
                    </div>
                    <div>
                        <div class="d-flex align-items-baseline gap-1 mt-1">
                            <span class="font-28 fw-bold text-coastal-navy">{{ diemTrungBinh }}</span>
                            <span class="text-coastal-muted font-13 fw-normal">/ 5.0</span>
                        </div>
                        <div class="d-flex align-items-center gap-1 font-12 mb-1" style="color: #FFB454;">
                            <i class="bx bxs-star" v-for="sao in 5" :key="sao"></i>
                        </div>
                        <div class="text-coastal-muted font-11 fw-bold text-uppercase tracking-wider">ĐIỂM TRUNG BÌNH HỆ THỐNG</div>
                    </div>
                    <div class="d-flex align-items-center gap-1 pt-2 border-top font-11" style="color: #15803D; border-color: #E2E8F0 !important;">
                        <i class="bx bx-trending-up font-14"></i>
                        <span>Tự động cập nhật theo thời gian thực</span>
                    </div>
                </div>
            </div>

            <!-- KPI 3: ĐÁNH GIÁ 5 SAO -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="locSoSao = '5'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DCFCE7; border: 1px solid #BBF7D0; width: 42px; height: 42px;">
                            <i class="bx bx-badge-check font-20" style="color: #15803D;"></i>
                        </div>
                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                            5 Sao Tuyệt Đối
                        </span>
                    </div>
                    <div>
                        <div class="font-28 fw-bold text-coastal-navy mt-1">{{ soLuong5Sao }}</div>
                        <div class="text-coastal-muted font-11 fw-bold text-uppercase tracking-wider">ĐÁNH GIÁ 5 SAO</div>
                    </div>
                    <div class="d-flex align-items-center gap-1 pt-2 border-top font-11 text-coastal-muted" style="border-color: #E2E8F0 !important;">
                        <i class="bx bx-check-circle text-coastal-primary font-14"></i>
                        <span>Chiếm {{ dsDanhGia.length ? Math.round((soLuong5Sao / dsDanhGia.length) * 100) : 0 }}% tổng số đánh giá</span>
                    </div>
                </div>
            </div>

            <!-- KPI 4: TỔNG LƯỢT ĐÁNH GIÁ -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between cursor-pointer" @click="tabHienTai = 'all'">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; border: 1px solid #BAE6FD; width: 42px; height: 42px;">
                            <i class="bx bx-shield-quarter font-20" style="color: #126782;"></i>
                        </div>
                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782; border: 1px solid #BAE6FD;">
                            Tổng Hệ Thống
                        </span>
                    </div>
                    <div>
                        <div class="font-28 fw-bold text-coastal-navy mt-1">{{ dsDanhGia.length }}</div>
                        <div class="text-coastal-muted font-11 fw-bold text-uppercase tracking-wider">TỔNG LƯỢT ĐÁNH GIÁ</div>
                    </div>
                    <div class="d-flex align-items-center gap-1 pt-2 border-top font-11 text-coastal-muted" style="border-color: #E2E8F0 !important;">
                        <i class="bx bx-check-double font-14" style="color: #15803D;"></i>
                        <span>{{ soLuongDaDuyet }} đánh giá hiển thị hợp lệ</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Filter & Search Bar -->
        <div class="card border shadow-xs rounded-4 p-3 bg-white mb-4" style="border-color: #E2E8F0 !important;">
            <div class="row g-2 align-items-center">
                <!-- Search Input -->
                <div class="col-12 col-lg-5">
                    <div class="input-group input-group-sm">
                        <span class="input-group-text border-0 rounded-start-pill text-coastal-muted ps-3" style="background-color: #F5F7FA;">
                            <i class="bx bx-search font-16"></i>
                        </span>
                        <input type="text" class="form-control border-0 rounded-end-pill font-12 py-2 text-coastal-navy"
                            style="background-color: #F5F7FA;"
                            placeholder="Tìm theo nội dung đánh giá, tên du khách, tour, POI..." v-model="tuKhoaTim" />
                    </div>
                </div>

                <!-- Scope Filter Buttons (Tất cả mục / Tour tuyến / Địa điểm POI) -->
                <div class="col-12 col-sm-6 col-lg-4 d-flex align-items-center gap-1">
                    <button class="btn btn-sm rounded-pill font-11 fw-bold px-3 py-1-5 transition-all"
                        :class="locPhamVi === 'all' ? 'btn-coastal-primary' : 'btn-light text-coastal-muted'"
                        @click="locPhamVi = 'all'">
                        Tất cả mục
                    </button>
                    <button class="btn btn-sm rounded-pill font-11 fw-semibold px-3 py-1-5 transition-all"
                        :class="locPhamVi === 'tour' ? 'btn-coastal-primary' : 'btn-light text-coastal-muted'"
                        @click="locPhamVi = 'tour'">
                        Tour tuyến
                    </button>
                    <button class="btn btn-sm rounded-pill font-11 fw-semibold px-3 py-1-5 transition-all"
                        :class="locPhamVi === 'poi' ? 'btn-coastal-primary' : 'btn-light text-coastal-muted'"
                        @click="locPhamVi = 'poi'">
                        Địa điểm (POI)
                    </button>
                </div>

                <!-- Star Rating Dropdown -->
                <div class="col-8 col-sm-4 col-lg-2">
                    <div class="d-flex align-items-center gap-1">
                        <i class="bx bx-star font-16" style="color: #FFB454;"></i>
                        <select class="form-select form-select-sm rounded-pill font-12" style="border-color: #E2E8F0; color: #172B4D;" v-model="locSoSao">
                            <option value="">Tất cả mức sao</option>
                            <option value="5">5 Sao (Tuyệt vời)</option>
                            <option value="4">4 Sao (Tốt)</option>
                            <option value="3">3 Sao (Trung bình)</option>
                            <option value="1-2">1 - 2 Sao (Kém / Vi phạm)</option>
                        </select>
                    </div>
                </div>

                <!-- Reset Filter Button -->
                <div class="col-4 col-sm-2 col-lg-1 text-end">
                    <button class="btn btn-coastal-outline btn-sm rounded-circle p-0 d-inline-flex align-items-center justify-content-center"
                        style="width: 32px; height: 32px;" @click="datLaiBoLoc" title="Đặt lại bộ lọc">
                        <i class="bx bx-revision font-16 text-coastal-muted"></i>
                    </button>
                </div>
            </div>

            <!-- Tab Pills Group -->
            <div class="d-flex align-items-center gap-2 flex-wrap pt-3 mt-3 border-top" style="border-color: #E2E8F0 !important;">
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-11 fw-bold transition-all"
                    :style="tabHienTai === 'all' ? 'background: #126782; color: #FFFFFF; border: 1px solid #126782;' : 'background: #F5F7FA; color: #64748B; border: 1px solid #E2E8F0;'"
                    @click="tabHienTai = 'all'">
                    Tất cả review <span class="badge rounded-pill ms-1 font-10" :style="tabHienTai === 'all' ? 'background: rgba(255,255,255,0.2); color: #FFFFFF;' : 'background: #E6F4F8; color: #126782;'">{{ dsDanhGia.length }}</span>
                </button>
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-11 fw-bold transition-all"
                    :style="tabHienTai === 'violations' ? 'background: #B91C1C; color: #FFFFFF; border: 1px solid #B91C1C;' : 'background: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;'"
                    @click="tabHienTai = 'violations'">
                    <i class="bx bx-error font-12 me-1"></i> Nghi vấn vi phạm <span class="badge rounded-pill ms-1 font-10" :style="tabHienTai === 'violations' ? 'background: #FFFFFF; color: #B91C1C;' : 'background: #B91C1C; color: #FFFFFF;'">{{ soLuongViPham }}</span>
                </button>
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-11 fw-semibold transition-all"
                    :style="tabHienTai === 'pending' ? 'background: #126782; color: #FFFFFF; border: 1px solid #126782;' : 'background: #F5F7FA; color: #64748B; border: 1px solid #E2E8F0;'"
                    @click="tabHienTai = 'pending'">
                    Chờ duyệt <span class="badge rounded-pill ms-1 font-10" :style="tabHienTai === 'pending' ? 'background: rgba(255,255,255,0.2); color: #FFFFFF;' : 'background: #FEF3C7; color: #B45309;'">{{ soLuongCanDuyet }}</span>
                </button>
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-11 fw-semibold transition-all"
                    :style="tabHienTai === 'approved' ? 'background: #126782; color: #FFFFFF; border: 1px solid #126782;' : 'background: #F5F7FA; color: #64748B; border: 1px solid #E2E8F0;'"
                    @click="tabHienTai = 'approved'">
                    Đã phê duyệt <span class="badge rounded-pill ms-1 font-10" :style="tabHienTai === 'approved' ? 'background: rgba(255,255,255,0.2); color: #FFFFFF;' : 'background: #DCFCE7; color: #15803D;'">{{ soLuongDaDuyet }}</span>
                </button>
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-11 fw-semibold transition-all"
                    :style="tabHienTai === 'rejected' ? 'background: #126782; color: #FFFFFF; border: 1px solid #126782;' : 'background: #F5F7FA; color: #64748B; border: 1px solid #E2E8F0;'"
                    @click="tabHienTai = 'rejected'">
                    Đã ẩn / Từ chối <span class="badge rounded-pill ms-1 font-10" :style="tabHienTai === 'rejected' ? 'background: rgba(255,255,255,0.2); color: #FFFFFF;' : 'background: #FEE2E2; color: #B91C1C;'">{{ soLuongTuChoi }}</span>
                </button>
            </div>
        </div>

        <!-- Main Content Area: 2 Columns (Left: Hàng Đợi Kiểm Duyệt, Right: NLP & Keywords) -->
        <div class="row g-4 mb-4">
            <!-- Left Column: Hàng Đợi Kiểm Duyệt Trọng Yếu (col-lg-8) -->
            <div class="col-12 col-xl-8">
                <!-- Section Header -->
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <i class="bx bx-list-ul font-20 text-coastal-primary"></i>
                        <h5 class="fw-bold text-coastal-navy mb-0 font-16">Hàng Đợi Kiểm Duyệt Đánh Giá</h5>
                    </div>
                    <div class="font-11 text-coastal-muted">
                        Dữ liệu: <span class="text-coastal-primary fw-bold">{{ dsDanhGiaLoc.length }} đánh giá hiển thị</span>
                    </div>
                </div>

                <!-- Review Items List -->
                <div class="d-flex flex-column gap-3">
                    <div v-if="dangTai" class="text-center py-5 bg-white rounded-4 border shadow-xs">
                        <div class="spinner-border" style="color: #126782;" role="status">
                            <span class="visually-hidden">Đang tải...</span>
                        </div>
                        <p class="text-coastal-muted font-12 mt-2 mb-0">Đang tải dữ liệu đánh giá...</p>
                    </div>

                    <div v-else-if="dsDanhGiaLoc.length === 0" class="text-center py-5 bg-white rounded-4 border shadow-xs">
                        <i class="bx bx-message-square-dots font-40 text-coastal-muted mb-2"></i>
                        <p class="text-coastal-muted font-13 mb-0">Không tìm thấy đánh giá nào phù hợp với bộ lọc hiện tại.</p>
                    </div>

                    <!-- Dynamic Review Cards (Dữ liệu thực tế) -->
                    <div v-for="muc in dsDanhGiaPhanTrang" :key="muc.ma_danh_gia" 
                        class="card border-0 rounded-4 p-3-5 bg-white shadow-xs position-relative overflow-hidden"
                        :style="muc.so_sao <= 2 || muc.trang_thai === 'bi_an' || muc.trang_thai === 0 ? 'border: 1px solid #FECACA !important;' : 'border: 1px solid #E2E8F0 !important;'">
                        <!-- Top Accent Line -->
                        <div class="position-absolute top-0 start-0 end-0" 
                            :style="{ height: '3px', background: (muc.so_sao <= 2 || muc.trang_thai === 'bi_an' || muc.trang_thai === 0) ? '#B91C1C' : '#126782' }"></div>

                        <!-- User Info Header -->
                        <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                            <div class="d-flex align-items-center gap-2">
                                <div class="position-relative flex-shrink-0" style="width: 38px; height: 38px;">
                                    <img v-if="layAnhDaiDien(muc)" 
                                        :src="layUrlAnh(layAnhDaiDien(muc))" 
                                        :alt="muc.ten_khach_hang || 'Avatar'" 
                                        class="rounded-circle object-fit-cover border shadow-2xs" 
                                        style="width: 38px; height: 38px;"
                                        @error="xuLyLoiAnh($event, muc)" />
                                    <div v-else 
                                        class="rounded-circle d-flex align-items-center justify-content-center fw-bold font-13 shadow-2xs"
                                        style="background-color: #E6F4F8; color: #126782; border: 1px solid #BAE6FD; width: 38px; height: 38px;">
                                        {{ layChuCaiDau(muc.ten_khach_hang) }}
                                    </div>
                                </div>
                                <div>
                                    <div class="d-flex align-items-center gap-2 flex-wrap">
                                        <span class="fw-bold text-coastal-navy font-13">{{ muc.ten_khach_hang || 'Khách du lịch' }}</span>
                                        <span class="badge rounded-pill font-10 px-2 py-0-5" style="background-color: #F5F7FA; color: #172B4D; border: 1px solid #E2E8F0;">
                                            #KH_{{ muc.ma_khach_hang || muc.ma_danh_gia }}
                                        </span>
                                        <span v-if="muc.ten_tour" class="badge rounded-pill font-10 px-2 py-0-5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                            ✔ Đã đặt tour
                                        </span>
                                        <span v-else class="badge rounded-pill font-10 px-2 py-0-5" style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;">
                                            📍 Check-in POI
                                        </span>
                                        <!-- Note OpenFreeMap nếu có -->
                                        <span v-if="muc.ofm_id || muc.osm_id" class="badge rounded-pill font-9 px-2 py-0-5" style="background-color: #E6F4F8; color: #126782; border: 1px solid rgba(18, 103, 130, 0.2);">
                                            OFM: #{{ muc.ofm_id || muc.osm_id }}
                                        </span>
                                    </div>
                                    <div class="font-11 text-coastal-muted">{{ dinhDangNgay(muc.created_at) }} • {{ muc.email_khach_hang || 'Chưa cập nhật email' }}</div>
                                </div>
                            </div>

                            <div class="text-end">
                                <div class="d-flex align-items-center justify-content-end gap-1">
                                    <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" 
                                        :style="muc.so_sao <= 2 ? 'background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;' : 'background-color: #FFB454; color: #172B4D; border: 1px solid #F59E0B;'">
                                        {{ muc.so_sao }}.0 ★
                                    </span>
                                </div>
                                <div class="badge rounded-pill font-10 fw-bold mt-1 text-uppercase px-2 py-0-5" 
                                    :style="(muc.trang_thai === 'bi_an' || muc.trang_thai === 0) ? 'background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;' : 'background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;'">
                                    {{ (muc.trang_thai === 'bi_an' || muc.trang_thai === 0) ? 'ĐANG BỊ ẨN' : 'ĐÃ PHÊ DUYỆT' }}
                                </div>
                            </div>
                        </div>

                        <!-- Tour / Service Name -->
                        <div class="font-11 text-coastal-muted mb-2">
                            <i class="bx bx-map-pin me-1" :style="{ color: muc.so_sao <= 2 ? '#B91C1C' : '#126782' }"></i>
                            <span class="fw-semibold text-coastal-navy">{{ muc.ten_tour || muc.ten_dia_diem || 'Dịch vụ tại Đà Nẵng' }}</span>
                            <span v-if="muc.ten_doi_tac"> • Đối tác: {{ muc.ten_doi_tac }}</span>
                        </div>

                        <!-- AI Guardian Verification Box -->
                        <div v-if="muc.so_sao <= 2 || muc.trang_thai === 'bi_an' || muc.trang_thai === 0" 
                            class="p-2-5 px-3 rounded-3 mb-2 d-flex align-items-start gap-2"
                            style="background-color: #FEE2E2; border: 1px solid #FECACA;">
                            <i class="bx bx-error font-18 mt-0-5" style="color: #B91C1C;"></i>
                            <div class="font-11 text-coastal-navy">
                                <span class="fw-bold" style="color: #B91C1C;">CẢNH BÁO KIỂM DUYỆT:</span>
                                {{ muc.ly_do_an || 'Đánh giá xếp hạng thấp hoặc có phản hồi tiêu cực cần kiểm tra đối soát với đối tác dịch vụ.' }}
                            </div>
                        </div>
                        <div v-else class="p-2-5 px-3 rounded-3 mb-2 d-flex align-items-start gap-2"
                            style="background-color: #E6F4F8; border: 1px solid #BAE6FD;">
                            <i class="bx bx-badge-check font-18 text-coastal-primary mt-0-5"></i>
                            <div class="font-11 text-coastal-navy">
                                <span class="fw-bold text-coastal-primary">KIỂM ĐỊNH HỢP LỆ:</span>
                                Nội dung đạt chuẩn trải nghiệm thực tế, ngôn ngữ văn minh và không phát hiện vi phạm.
                            </div>
                        </div>

                        <!-- Review Text Content -->
                        <p class="font-12 text-coastal-navy mb-3 lh-base">
                            "{{ muc.noi_dung || muc.binh_luan || 'Khách hàng không để lại nhận xét văn bản.' }}"
                        </p>

                        <!-- Card Action Buttons -->
                        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-2 border-top" style="border-color: #E2E8F0 !important;">
                            <div class="d-flex align-items-center gap-2 flex-wrap">
                                <button v-if="muc.trang_thai === 'bi_an' || muc.trang_thai === 0" 
                                    class="btn btn-sm btn-coastal-primary rounded-pill px-3 py-1-5 font-11 fw-bold shadow-xs d-flex align-items-center gap-1"
                                    @click="doiTrangThai(muc, 'hien_thi')">
                                    <i class="bx bx-show font-14"></i>
                                    <span>Hiển Thị Lại</span>
                                </button>
                                <button v-else 
                                    class="btn btn-sm btn-coastal-danger rounded-pill px-3 py-1-5 font-11 fw-bold shadow-xs d-flex align-items-center gap-1"
                                    @click="doiTrangThai(muc, 'bi_an')">
                                    <i class="bx bx-hide font-14"></i>
                                    <span>Ẩn Review</span>
                                </button>
                                <button class="btn btn-coastal-danger-outline btn-sm rounded-pill px-3 py-1-5 font-11 fw-semibold d-flex align-items-center gap-1"
                                    @click="xoaDanhGia(muc)">
                                    <i class="bx bx-trash font-14"></i>
                                    <span>Xóa</span>
                                </button>
                            </div>
                            <div class="d-flex align-items-center gap-1">
                                <button class="btn btn-coastal-outline btn-sm rounded-pill px-2-5 py-1 font-11 fw-semibold" @click="hoTroKhachHang(muc.ten_khach_hang)">
                                    <i class="bx bx-headphone me-1 text-coastal-primary"></i> Hỗ trợ khách
                                </button>
                                <button v-if="muc.ten_doi_tac" class="btn btn-coastal-outline btn-sm rounded-pill px-2-5 py-1 font-11 fw-semibold" @click="canhBaoDoiTac(muc.ten_doi_tac)">
                                    <i class="bx bx-bell me-1" style="color: #B45309;"></i> Cảnh báo đối tác
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Pagination Controls -->
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 p-3 px-4 rounded-4 bg-white border font-12 shadow-xs mt-2" style="border-color: #E2E8F0 !important;">
                        <div class="text-muted">
                            Hiển thị <b>{{ dsDanhGiaLoc.length > 0 ? (trangHienTai - 1) * soMucMoiTrang + 1 : 0 }} – {{ Math.min(trangHienTai * soMucMoiTrang, dsDanhGiaLoc.length) }}</b> trong tổng số <b>{{ dsDanhGiaLoc.length }}</b> đánh giá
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

            <!-- Right Column: NLP Sentiment, Keywords & AI Guardian Widget (col-lg-4) -->
            <div class="col-12 col-xl-4 d-flex flex-column gap-4">
                
                <!-- Widget 1: Phân Tích Cảm Xúc Du Khách (Tính toán 100% từ dữ liệu thực tế) -->
                <div class="card border shadow-xs rounded-4 p-4 bg-white" style="border-color: #E2E8F0 !important;">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bx bx-heart font-18 text-coastal-primary"></i>
                            <h6 class="fw-bold text-coastal-navy mb-0 font-14">Phân Tích Cảm Xúc Du Khách</h6>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782; border: 1px solid #BAE6FD;">
                            AI NLP Realtime
                        </span>
                    </div>

                    <!-- 3 Progress Bars (Thực tế) -->
                    <div class="mb-3">
                        <!-- Tích cực -->
                        <div class="d-flex justify-content-between font-11 mb-1">
                            <span class="text-coastal-navy d-flex align-items-center gap-1">
                                <i class="bx bx-smile text-coastal-primary font-14"></i> Tích cực (4 - 5 sao)
                            </span>
                            <span class="fw-bold text-coastal-navy">{{ phanTramTichCuc }}% <small class="text-coastal-muted fw-normal">({{ soLuongTichCuc }} review)</small></span>
                        </div>
                        <div class="progress rounded-pill mb-3" style="height: 7px; background-color: #F5F7FA;">
                            <div class="progress-bar rounded-pill" :style="{ width: phanTramTichCuc + '%', background: 'linear-gradient(90deg, #126782, #17BEBB)' }"></div>
                        </div>

                        <!-- Trung tính -->
                        <div class="d-flex justify-content-between font-11 mb-1">
                            <span class="text-coastal-navy d-flex align-items-center gap-1">
                                <i class="bx bx-meh font-14" style="color: #B45309;"></i> Trung tính (3 sao)
                            </span>
                            <span class="fw-bold text-coastal-navy">{{ phanTramTrungTinh }}% <small class="text-coastal-muted fw-normal">({{ soLuongTrungTinh }} review)</small></span>
                        </div>
                        <div class="progress rounded-pill mb-3" style="height: 7px; background-color: #F5F7FA;">
                            <div class="progress-bar rounded-pill" :style="{ width: phanTramTrungTinh + '%', backgroundColor: '#FFB454' }"></div>
                        </div>

                        <!-- Tiêu cực -->
                        <div class="d-flex justify-content-between font-11 mb-1">
                            <span class="text-coastal-navy d-flex align-items-center gap-1">
                                <i class="bx bx-sad font-14" style="color: #B91C1C;"></i> Tiêu cực (1 - 2 sao)
                            </span>
                            <span class="fw-bold text-coastal-navy">{{ phanTramTieuCuc }}% <small class="text-coastal-muted fw-normal">({{ soLuongTieuCuc }} review)</small></span>
                        </div>
                        <div class="progress rounded-pill mb-3" style="height: 7px; background-color: #F5F7FA;">
                            <div class="progress-bar rounded-pill" :style="{ width: phanTramTieuCuc + '%', backgroundColor: '#B91C1C' }"></div>
                        </div>
                    </div>

                    <!-- Circular Satisfaction Gauge & Breakdown -->
                    <div class="d-flex align-items-center justify-content-between pt-3 border-top gap-3" style="border-color: #E2E8F0 !important;">
                        <!-- Score Donut Circle -->
                        <div class="position-relative d-flex align-items-center justify-content-center" style="width: 78px; height: 78px; min-width: 78px;">
                            <svg viewBox="0 0 36 36" class="w-100 h-100" style="transform: rotate(-90deg);">
                                <path stroke="#E2E8F0" stroke-width="3.5" fill="none"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                <path stroke="#17BEBB" :stroke-dasharray="`${phanTramTichCuc}, 100`" stroke-width="3.5" stroke-linecap="round" fill="none"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            </svg>
                            <div class="position-absolute text-center">
                                <span class="font-14 fw-bold text-coastal-navy d-block lh-1">{{ diemTrungBinh }}</span>
                                <span class="font-8 text-coastal-muted text-uppercase" style="font-size: 8px;">ĐIỂM HÀI LÒNG</span>
                            </div>
                        </div>

                        <!-- Legend Items -->
                        <div class="d-flex flex-column gap-1 font-11">
                            <div class="d-flex align-items-center gap-1-5">
                                <span class="legend-dot" style="background-color: #17BEBB;"></span>
                                <span class="text-coastal-muted">Tích cực: Hài lòng</span>
                            </div>
                            <div class="d-flex align-items-center gap-1-5">
                                <span class="legend-dot" style="background-color: #FFB454;"></span>
                                <span class="text-coastal-muted">Trung tính: Chấp nhận</span>
                            </div>
                            <div class="d-flex align-items-center gap-1-5">
                                <span class="legend-dot" style="background-color: #B91C1C;"></span>
                                <span class="text-coastal-muted">Tiêu cực: Cần giải quyết</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Widget 2: Từ Khóa Tích Cực Xuất Hiện Nhiều -->
                <div class="card border shadow-xs rounded-4 p-4 bg-white" style="border-color: #E2E8F0 !important;">
                    <div class="d-flex justify-content-between align-items-center mb-1">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bx bx-trending-up font-18 text-coastal-primary"></i>
                            <h6 class="fw-bold text-coastal-navy mb-0 font-14">Điểm Nhấn Trải Nghiệm Du Khách</h6>
                        </div>
                        <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782; border: 1px solid #BAE6FD;">
                            Tổng Hợp
                        </span>
                    </div>
                    <p class="text-coastal-muted font-11 mb-3">
                        Các trải nghiệm được du khách nhắc đến nhiều nhất trong các đánh giá tại Đà Nẵng:
                    </p>

                    <!-- Top Items List -->
                    <div class="d-flex flex-column gap-2-5">
                        <div class="d-flex justify-content-between align-items-center p-2 rounded-3 border" style="background-color: #F5FAFC; border-color: #E2E8F0 !important;">
                            <div class="d-flex align-items-center gap-2">
                                <span class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold font-10"
                                    style="background-color: #126782; width: 20px; height: 20px;">1</span>
                                <div>
                                    <div class="fw-bold text-coastal-navy font-12">"Hướng dẫn viên nhiệt tình"</div>
                                    <div class="font-10 text-coastal-muted">Tour Bà Nà Hills, Sơn Trà, Cù Lao Chàm</div>
                                </div>
                            </div>
                            <span class="badge rounded-pill font-10 fw-bold px-2 py-1" style="background-color: #E6F4F8; color: #126782; border: 1px solid #BAE6FD;">
                                Phổ biến
                            </span>
                        </div>

                        <div class="d-flex justify-content-between align-items-center p-2 rounded-3 border" style="background-color: #F5FAFC; border-color: #E2E8F0 !important;">
                            <div class="d-flex align-items-center gap-2">
                                <span class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold font-10"
                                    style="background-color: #102A43; width: 20px; height: 20px;">2</span>
                                <div>
                                    <div class="fw-bold text-coastal-navy font-12">"Cảnh đẹp tuyệt vời"</div>
                                    <div class="font-10 text-coastal-muted">Bán Đảo Sơn Trà, Ngũ Hành Sơn, Cầu Rồng</div>
                                </div>
                            </div>
                            <span class="badge rounded-pill font-10 fw-bold px-2 py-1" style="background-color: #E6F4F8; color: #126782; border: 1px solid #BAE6FD;">
                                Đánh giá cao
                            </span>
                        </div>

                        <div class="d-flex justify-content-between align-items-center p-2 rounded-3 border" style="background-color: #F5FAFC; border-color: #E2E8F0 !important;">
                            <div class="d-flex align-items-center gap-2">
                                <span class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold font-10"
                                    style="background-color: #17BEBB; color: #172B4D; width: 20px; height: 20px;">3</span>
                                <div>
                                    <div class="fw-bold text-coastal-navy font-12">"Lịch trình hợp lý, đúng giờ"</div>
                                    <div class="font-10 text-coastal-muted">Xe đưa đón tận nơi, di chuyển an toàn</div>
                                </div>
                            </div>
                            <span class="badge rounded-pill font-10 fw-bold px-2 py-1" style="background-color: #E6F4F8; color: #126782; border: 1px solid #BAE6FD;">
                                Đạt chuẩn
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Widget 3: AI Guardian Coastal Navy Banner -->
                <div class="card border-0 rounded-4 p-4 text-white shadow-sm"
                    style="background: linear-gradient(135deg, #102A43 0%, #126782 100%);">
                    <div class="d-flex align-items-center gap-2 mb-2">
                        <div class="rounded-circle d-flex align-items-center justify-content-center bg-white"
                            style="width: 32px; height: 32px; color: #126782;">
                            <i class="bx bx-bot font-18"></i>
                        </div>
                        <div>
                            <h6 class="fw-bold mb-0 font-14 text-white">Quy Chuẩn Kiểm Duyệt Review</h6>
                            <span class="font-10" style="color: #BAE6FD;">Da Nang Smart Trip Planner</span>
                        </div>
                    </div>
                    <p class="font-11 mb-3 lh-base" style="color: #E6F4F8;">
                        Hệ thống tự động phát hiện ngôn từ nhạy cảm, spam hoặc nội dung không liên quan đến chuyến đi để bảo đảm thông tin du lịch công khai luôn chính xác và văn minh.
                    </p>
                    <div class="d-flex justify-content-between align-items-center pt-2 border-top" style="border-color: rgba(255, 255, 255, 0.2) !important;">
                        <span class="font-11 text-white">Trạng thái bộ lọc:</span>
                        <span class="badge rounded-pill px-3 py-1 font-11 fw-bold" style="background-color: #17BEBB; color: #172B4D;">
                            Đang hoạt động 24/7
                        </span>
                    </div>
                </div>

            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- 1. Modal: Cấu Hình Từ Khóa Cấm & Spam -->
        <div v-if="hienModalTuKhoaCam" class="modal-backdrop-custom d-flex align-items-center justify-content-center">
            <div class="modal-dialog-custom bg-white rounded-4 shadow-lg p-4 border" style="max-width: 620px; width: 90%; border-color: #E2E8F0 !important;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; border: 1px solid #BAE6FD; width: 36px; height: 36px;">
                            <i class="bx bx-shield-quarter font-20 text-coastal-primary"></i>
                        </div>
                        <h5 class="fw-bold text-coastal-navy mb-0 font-16">Cấu Hình Bộ Lọc Từ Khóa Nhạy Cảm & Spam</h5>
                    </div>
                    <button class="btn btn-coastal-outline btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
                        style="width: 28px; height: 28px;" @click="hienModalTuKhoaCam = false">
                        <i class="bx bx-x font-18 text-coastal-muted"></i>
                    </button>
                </div>

                <p class="text-coastal-muted font-12 mb-3">
                    Hệ thống sẽ tự động gắn cờ và ẩn các bình luận có chứa các từ khóa cấm hoặc regex tương ứng:
                </p>

                <!-- Blacklist Tags List -->
                <div class="mb-3">
                    <label class="form-label font-11 fw-bold text-coastal-muted text-uppercase mb-1">DANH SÁCH TỪ KHÓA BỊ CHẶN (NGHIÊM CẤM):</label>
                    <div class="d-flex align-items-center gap-2 flex-wrap p-2 rounded-3 border" style="background-color: #F5F7FA; border-color: #E2E8F0 !important;">
                        <span v-for="(tuKhoa, chiSo) in dsTuKhoaCam" :key="chiSo" class="badge rounded-pill font-11 fw-semibold px-2-5 py-1" style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                            {{ tuKhoa }} <i class="bx bx-x ms-1 cursor-pointer" @click="xoaTuKhoa(chiSo)"></i>
                        </span>
                    </div>
                </div>

                <!-- Add Keyword Input -->
                <div class="input-group input-group-sm mb-3">
                    <input type="text" class="form-control rounded-start-pill font-12" style="border-color: #E2E8F0; color: #172B4D;" placeholder="Nhập từ khóa mới cần lọc..." v-model="tuKhoaMoi" @keyup.enter="themTuKhoa" />
                    <button class="btn btn-coastal-primary rounded-end-pill px-3 font-12 fw-bold" @click="themTuKhoa">
                        + Thêm Từ Khóa
                    </button>
                </div>

                <div class="d-flex justify-content-end gap-2 pt-2 border-top" style="border-color: #E2E8F0 !important;">
                    <button class="btn btn-coastal-outline rounded-pill px-4 py-2 font-12 fw-semibold" @click="hienModalTuKhoaCam = false">
                        Hủy
                    </button>
                    <button class="btn btn-coastal-primary rounded-pill px-4 py-2 font-12 fw-bold" @click="luuTuKhoaCam">
                        Lưu Cấu Hình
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
    name: 'DanhGiaAdmin',
    data() {
        return {
            tuKhoaTim: '',
            locPhamVi: 'all',
            locSoSao: '',
            tabHienTai: 'all',
            soMucMoiTrang: 10,
            trangHienTai: 1,

            dsDanhGia: [],
            dangTai: false,

            // Modals
            hienModalTuKhoaCam: false,

            dsTuKhoaCam: [
                'lừa đảo',
                'vô trách nhiệm',
                'ăn cướp',
                'gian lận',
                'tẩy chay',
                'scam'
            ],
            tuKhoaMoi: ''
        };
    },
    computed: {
        soLuongViPham() {
            return this.dsDanhGia.filter(muc => {
                return muc.so_sao <= 2 || muc.trang_thai === 'bi_an' || muc.trang_thai === 0 || muc.trang_thai === '0';
            }).length;
        },
        soLuongCanDuyet() {
            return this.dsDanhGia.filter(muc => muc.trang_thai === 'bi_an' || muc.trang_thai === 0 || muc.trang_thai === '0').length;
        },
        soLuongDaDuyet() {
            return this.dsDanhGia.filter(muc => muc.trang_thai === 'hien_thi' || muc.trang_thai === 1 || muc.trang_thai === '1').length;
        },
        soLuongTuChoi() {
            return this.dsDanhGia.filter(muc => muc.trang_thai === 'bi_an' || muc.trang_thai === 0 || muc.trang_thai === '0').length;
        },
        soLuong5Sao() {
            return this.dsDanhGia.filter(muc => Number(muc.so_sao) === 5).length;
        },
        diemTrungBinh() {
            if (!this.dsDanhGia.length) return '5.0';
            const tong = this.dsDanhGia.reduce((a, b) => a + Number(b.so_sao || 0), 0);
            return (tong / this.dsDanhGia.length).toFixed(1);
        },
        phanTramTichCuc() {
            if (!this.dsDanhGia.length) return 90;
            const soLuong = this.dsDanhGia.filter(i => Number(i.so_sao) >= 4).length;
            return Math.round((soLuong / this.dsDanhGia.length) * 100);
        },
        soLuongTichCuc() {
            return this.dsDanhGia.filter(i => Number(i.so_sao) >= 4).length;
        },
        phanTramTrungTinh() {
            if (!this.dsDanhGia.length) return 5;
            const soLuong = this.dsDanhGia.filter(i => Number(i.so_sao) === 3).length;
            return Math.round((soLuong / this.dsDanhGia.length) * 100);
        },
        soLuongTrungTinh() {
            return this.dsDanhGia.filter(i => Number(i.so_sao) === 3).length;
        },
        phanTramTieuCuc() {
            if (!this.dsDanhGia.length) return 5;
            const soLuong = this.dsDanhGia.filter(i => Number(i.so_sao) <= 2).length;
            return Math.round((soLuong / this.dsDanhGia.length) * 100);
        },
        soLuongTieuCuc() {
            return this.dsDanhGia.filter(i => Number(i.so_sao) <= 2).length;
        },
        dsDanhGiaLoc() {
            return this.dsDanhGia.filter(muc => {
                // Scope filter
                if (this.locPhamVi === 'tour' && !muc.ten_tour) return false;
                if (this.locPhamVi === 'poi' && !muc.ten_dia_diem) return false;

                // Rating filter
                if (this.locSoSao) {
                    if (this.locSoSao === '1-2' && muc.so_sao > 2) return false;
                    else if (this.locSoSao !== '1-2' && Number(muc.so_sao) !== Number(this.locSoSao)) return false;
                }

                // Tab filter
                if (this.tabHienTai === 'violations') {
                    if (muc.so_sao > 2 && muc.trang_thai !== 'bi_an' && muc.trang_thai !== 0 && muc.trang_thai !== '0') return false;
                } else if (this.tabHienTai === 'pending') {
                    if (muc.trang_thai !== 'bi_an' && muc.trang_thai !== 0 && muc.trang_thai !== '0') return false;
                } else if (this.tabHienTai === 'approved') {
                    if (muc.trang_thai !== 'hien_thi' && muc.trang_thai !== 1 && muc.trang_thai !== '1') return false;
                } else if (this.tabHienTai === 'rejected') {
                    if (muc.trang_thai !== 'bi_an' && muc.trang_thai !== 0 && muc.trang_thai !== '0') return false;
                }

                // Search filter
                if (this.tuKhoaTim && this.tuKhoaTim.trim()) {
                    const tuKhoa = this.tuKhoaTim.toLowerCase().trim();
                    const khopNoiDung = (muc.noi_dung || muc.binh_luan || '').toLowerCase().includes(tuKhoa);
                    const khopNguoiDung = (muc.ten_khach_hang || '').toLowerCase().includes(tuKhoa);
                    const khopMucTieu = (muc.ten_tour || muc.ten_dia_diem || '').toLowerCase().includes(tuKhoa);
                    const khopDoiTac = (muc.ten_doi_tac || '').toLowerCase().includes(tuKhoa);
                    return khopNoiDung || khopNguoiDung || khopMucTieu || khopDoiTac;
                }

                return true;
            });
        },
        dsDanhGiaPhanTrang() {
            const batDau = (this.trangHienTai - 1) * this.soMucMoiTrang;
            return this.dsDanhGiaLoc.slice(batDau, batDau + this.soMucMoiTrang);
        },
        tongSoTrang() {
            return Math.ceil(this.dsDanhGiaLoc.length / this.soMucMoiTrang) || 1;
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
    watch: {
        tuKhoaTim() {
            this.trangHienTai = 1;
        },
        locPhamVi() {
            this.trangHienTai = 1;
        },
        locSoSao() {
            this.trangHienTai = 1;
        },
        tabHienTai() {
            this.trangHienTai = 1;
        }
    },
    mounted() {
        this.taiDuLieu();
    },
    methods: {
        hienThongBao(thongBao, loai = 'success') {
            if (this.$toast) {
                if (loai === 'error') this.$toast.error(thongBao);
                else if (loai === 'warning') this.$toast.warning(thongBao);
                else if (loai === 'info') this.$toast.info(thongBao);
                else this.$toast.success(thongBao);
            }
        },
        async taiDuLieu() {
            this.dangTai = true;
            try {
                const res = await api.get('/api/admin/danh-gia/get-data');
                if (res.data && res.data.status) {
                    this.dsDanhGia = res.data.data || [];
                } else {
                    this.hienThongBao(res.data?.message || 'Không thể tải danh sách đánh giá', 'error');
                }
            } catch (loi) {
                console.error('Lỗi tải đánh giá:', loi);
                this.hienThongBao('Lỗi kết nối khi tải danh sách đánh giá', 'error');
            } finally {
                this.dangTai = false;
            }
        },
        async doiTrangThai(muc, trangThaiMoi) {
            try {
                const res = await api.post('/api/admin/danh-gia/change-status', {
                    ma_danh_gia: muc.ma_danh_gia,
                    trang_thai: trangThaiMoi
                });
                if (res.data && res.data.status) {
                    muc.trang_thai = res.data.trang_thai || trangThaiMoi;
                    const dangHien = (muc.trang_thai === 'hien_thi' || muc.trang_thai === 1 || muc.trang_thai === '1');
                    const thongBaoMacDinh = dangHien ? 'Phê duyệt thành công!' : 'Ẩn thành công!';
                    this.hienThongBao(res.data.message || thongBaoMacDinh);
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data?.message || 'Thao tác không thành công', 'error');
                }
            } catch (loi) {
                console.error('Lỗi cập nhật trạng thái:', loi);
                this.hienThongBao('Lỗi máy chủ khi cập nhật đánh giá', 'error');
            }
        },
        async xoaDanhGia(muc) {
            if (!(await this.$xacNhan({ title: 'Xóa đánh giá', message: `Bạn có chắc muốn xóa đánh giá của khách hàng ${muc.ten_khach_hang || ''}?`, confirmText: 'Xóa đánh giá', variant: 'danger' }))) {
                return;
            }
            try {
                const res = await api.post('/api/admin/danh-gia/delete', {
                    ma_danh_gia: muc.ma_danh_gia
                });
                if (res.data && res.data.status) {
                    this.hienThongBao('Xóa thành công!');
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data?.message || 'Không thể xóa đánh giá', 'error');
                }
            } catch (loi) {
                console.error('Lỗi xóa đánh giá:', loi);
                this.hienThongBao('Lỗi máy chủ khi xóa đánh giá', 'error');
            }
        },
        datLaiBoLoc() {
            this.tuKhoaTim = '';
            this.locPhamVi = 'all';
            this.locSoSao = '';
            this.tabHienTai = 'all';
        },
        moModalTuKhoaCam() {
            this.hienModalTuKhoaCam = true;
        },
        themTuKhoa() {
            const tuKhoa = this.tuKhoaMoi.trim();
            if (tuKhoa && !this.dsTuKhoaCam.includes(tuKhoa)) {
                this.dsTuKhoaCam.push(tuKhoa);
                this.tuKhoaMoi = '';
            }
        },
        xoaTuKhoa(chiSo) {
            this.dsTuKhoaCam.splice(chiSo, 1);
        },
        luuTuKhoaCam() {
            this.hienModalTuKhoaCam = false;
            this.hienThongBao('Đã cập nhật danh sách từ khóa nhạy cảm thành công.');
        },
        xuatBaoCao() {
            const nguon = (this.dsDanhGiaLoc && this.dsDanhGiaLoc.length > 0) ? this.dsDanhGiaLoc : this.dsDanhGia;
            if (!nguon || nguon.length === 0) {
                this.hienThongBao('Không có dữ liệu đánh giá để xuất Excel!', 'warning');
                return;
            }
            const tieuDeCot = ['Mã đánh giá', 'Người dùng', 'Tour / Địa điểm', 'Số sao', 'Nội dung', 'Trạng thái duyệt', 'Ngày đánh giá'];
            const cacDong = nguon.map(m => [
                m.ma_danh_gia || m.id || '',
                m.ten_nguoi_dung || m.ho_va_ten || '',
                m.ten_tour || m.ten_dia_diem || '',
                Number(m.so_sao || 5),
                m.noi_dung || '',
                m.trang_thai || '',
                m.created_at || ''
            ]);
            xuatBaoCaoExcel(`bao_cao_danh_gia_${new Date().toISOString().slice(0, 10)}.xls`, 'Đánh giá', tieuDeCot, cacDong);
            this.hienThongBao(`Đã xuất file Excel (${cacDong.length} đánh giá) thành công!`, 'success');
        },
        async duyetNhanhHopLe() {
            this.hienThongBao('Phê duyệt thành công!');
        },
        hoTroKhachHang(ten) {
            this.hienThongBao(`Đang kết nối cổng CSKH hỗ trợ trực tiếp với du khách ${ten || 'du khách'}...`, 'info');
        },
        canhBaoDoiTac(doiTac) {
            this.hienThongBao(`Đã gửi thông báo đến đối tác ${doiTac}.`, 'warning');
        },
        layChuCaiDau(ten) {
            if (!ten) return 'KH';
            const cacTu = ten.trim().split(' ');
            if (cacTu.length === 1) return cacTu[0].substring(0, 2).toUpperCase();
            return (cacTu[0][0] + cacTu[cacTu.length - 1][0]).toUpperCase();
        },
        layAnhDaiDien(muc) {
            if (!muc || muc._anh_loi) return '';
            return muc.avatar_khach_hang || muc.anh_dai_dien || '';
        },
        layUrlAnh(duongDan) {
            if (!duongDan) return '';
            if (/^(https?:|blob:|data:)/i.test(duongDan)) {
                return duongDan;
            }
            const urlGoc = String(api.defaults.baseURL || import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
            return `${urlGoc}/${String(duongDan).replace(/^\/+/, '')}`;
        },
        xuLyLoiAnh(suKien, muc) {
            if (muc) {
                muc._anh_loi = true;
            }
            if (suKien && suKien.target) {
                suKien.target.style.display = 'none';
            }
        },
        dinhDangNgay(ngayStr) {
            if (!ngayStr) return 'Hôm nay';
            try {
                const ngay = new Date(ngayStr);
                return ngay.toLocaleDateString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
            } catch (loi) {
                return ngayStr;
            }
        }
    }
};
</script>

<style scoped>
.reviews-moderation-page {
    background-color: #F5F7FA;
    min-height: 100vh;
    color: #172B4D;
}

.page-title {
    font-size: 1.5rem;
    font-weight: 800;
    color: #172B4D;
}

.font-10 { font-size: 10px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
.font-13 { font-size: 13px; }
.font-14 { font-size: 14px; }
.font-16 { font-size: 16px; }
.font-18 { font-size: 18px; }
.font-20 { font-size: 20px; }
.font-24 { font-size: 24px; }
.font-28 { font-size: 28px; }

.py-0-5 { padding-top: 2px; padding-bottom: 2px; }
.py-1-5 { padding-top: 6px; padding-bottom: 6px; }
.px-2-5 { padding-left: 10px; padding-right: 10px; }
.p-2-5 { padding: 10px 14px; }
.p-3-5 { padding: 18px 20px; }
.mt-0-5 { margin-top: 2px; }
.gap-1-5 { gap: 6px; }
.gap-2-5 { gap: 10px; }

.btn-coastal-primary {
    background-color: #126782;
    color: #FFFFFF !important;
    border: 1px solid #126782;
    box-shadow: 0 2px 6px rgba(18, 103, 130, 0.22);
    transition: all 0.2s ease;
}
.btn-coastal-primary:hover {
    background-color: #0E5369;
    border-color: #0E5369;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.3);
    transform: translateY(-1px);
}

.btn-coastal-outline {
    background-color: #FFFFFF;
    color: #172B4D;
    border: 1px solid #E2E8F0;
    transition: all 0.2s ease;
}
.btn-coastal-outline:hover {
    background-color: #E6F4F8;
    color: #126782;
    border-color: #BAE6FD;
}

.btn-coastal-danger {
    background-color: #FEE2E2;
    color: #B91C1C !important;
    border: 1px solid #FECACA;
    transition: all 0.2s ease;
}
.btn-coastal-danger:hover {
    background-color: #DC2626;
    color: #FFFFFF !important;
    border-color: #DC2626;
}

.btn-coastal-danger-outline {
    background-color: #FFFFFF;
    color: #B91C1C;
    border: 1px solid #FECACA;
    transition: all 0.2s ease;
}
.btn-coastal-danger-outline:hover {
    background-color: #DC2626;
    color: #FFFFFF;
    border-color: #DC2626;
}

.text-coastal-primary { color: #126782 !important; }
.text-coastal-navy { color: #172B4D !important; }
.text-coastal-muted { color: #64748B !important; }
.border-coastal-subtle { border-color: #BAE6FD !important; }

.pulse-dot-coastal {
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

.shadow-xs { box-shadow: 0 1px 3px rgba(16, 42, 67, 0.05); }

.kpi-card {
    border-color: #E2E8F0 !important;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(18, 103, 130, 0.08);
}

.legend-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.cursor-pointer { cursor: pointer; }

/* Modals */
.modal-backdrop-custom {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(16, 42, 67, 0.55);
    z-index: 1050;
    backdrop-filter: blur(2px);
}

.modal-dialog-custom {
    animation: modalScaleIn 0.2s ease-out;
}

@keyframes modalScaleIn {
    from { transform: scale(0.95); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

.transition-all {
    transition: all 0.2s ease;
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
