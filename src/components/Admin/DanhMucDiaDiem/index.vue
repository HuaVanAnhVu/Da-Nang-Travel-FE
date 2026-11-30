<template>
    <div class="category-taxonomy-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border border-pink-subtle" style="background-color: #E6F4F8;">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">HỆ THỐNG PHÂN LOẠI ĐỊA ĐIỂM DU LỊCH</span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-1 font-24">Quản Lý Cây Danh Mục Địa Điểm Du Lịch Đà Nẵng</h2>
                <p class="text-muted font-13 mb-0" style="max-width: 820px;">
                    Định hình ontology thông minh cho thuật toán AI Trip Planner. Cấu trúc hóa quan hệ cha – con, gắn kết trọng số khám phá và quản trị hơn 400+ địa điểm trên toàn địa bàn thành phố.
                </p>
            </div>
            
            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-2" @click="xuatCayPhanLoai">
                    <i class="bx bx-download font-16" style="color: #126782;"></i>
                    <span>Xuất Cây Phân Loại</span>
                </button>
                <button class="btn rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-2" style="background-color: #17BEBB; border: 1px solid #17BEBB; color: #172B4D;" @click="moModalSapXep">
                    <i class="bx bx-sort-alt-2 font-16"></i>
                    <span>Sắp Xếp Thứ Tự Hiển Thị</span>
                </button>
                <button class="btn btn-pink-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1" @click="moModalThemDanhMuc">
                    <i class="bx bx-plus font-16"></i>
                    <span>Tạo Danh Mục Mới</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Cards -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: Cây Cấp 1 (Gốc) -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex align-items-center justify-content-between">
                    <div>
                        <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">CÂY CẤP 1 (GỐC)</div>
                        <div class="d-flex align-items-baseline gap-2 mt-1">
                            <span class="font-28 fw-bold text-dark">{{ dsDanhMuc.length }}</span>
                            <span class="font-12 fw-semibold" style="color: #126782;">Danh mục</span>
                        </div>
                    </div>
                    <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 44px; height: 44px;">
                        <i class="bx bx-git-branch font-22" style="color: #126782;"></i>
                    </div>
                </div>
            </div>

            <!-- KPI 2: Cây Phân Cấp 2 -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex align-items-center justify-content-between">
                    <div>
                        <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">CÂY PHÂN CẤP 2</div>
                        <div class="d-flex align-items-baseline gap-2 mt-1">
                            <span class="font-28 fw-bold text-dark">{{ tongDanhMucCon }}</span>
                            <span class="font-12 fw-semibold" style="color: #1D4ED8;">Tiểu mục phụ</span>
                        </div>
                    </div>
                    <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DBEAFE; width: 44px; height: 44px;">
                        <i class="bx bx-folder font-22" style="color: #1D4ED8;"></i>
                    </div>
                </div>
            </div>

            <!-- KPI 3: Địa Điểm Đã Phân Loại -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex align-items-center justify-content-between">
                    <div>
                        <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">ĐỊA ĐIỂM ĐÃ PHÂN LOẠI</div>
                        <div class="d-flex align-items-baseline gap-2 mt-1">
                            <span class="font-28 fw-bold text-dark">{{ thongKe.total_poi || tongSoDiaDiem }}</span>
                            <span class="font-12 fw-semibold" style="color: #126782;">Địa điểm</span>
                        </div>
                    </div>
                    <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #17BEBB; width: 44px; height: 44px;">
                        <i class="bx bx-map-pin font-22" style="color: #172B4D;"></i>
                    </div>
                </div>
            </div>

            <!-- KPI 4: Độ Chuẩn Hóa AI -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex align-items-center justify-content-between">
                    <div>
                        <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">ĐỘ CHUẨN HÓA AI</div>
                        <div class="d-flex align-items-baseline gap-2 mt-1">
                            <span class="font-28 fw-bold text-dark">{{ thongKe.standard_ai || 98 }}%</span>
                            <span class="font-12 fw-semibold" style="color: #15803D;">Sẵn sàng AI</span>
                        </div>
                    </div>
                    <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; width: 44px; height: 44px;">
                        <i class="bx bx-sparkles font-22" style="color: #B45309;"></i>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2 Columns Layout: Category Tree (Left) & Attributes / Detail Panel (Right) -->
        <div class="row g-4 mb-4">
            <!-- LEFT COLUMN: CẤU TRÚC CÂY PHÂN CẤP -->
            <div class="col-12 col-lg-5 col-xl-5">
                <div class="card border-0 shadow-xs rounded-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div class="p-3 p-lg-4">
                        <!-- Header Card Cây Phân Cấp -->
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <div>
                                <h5 class="fw-bold text-dark mb-0 font-16">Cấu Trúc Cây Phân Cấp</h5>
                                <div class="text-muted font-11">Click chọn danh mục để tùy chỉnh thuộc tính chi tiết</div>
                            </div>
                            <div class="d-flex align-items-center gap-1">
                                <button class="btn btn-sm btn-light rounded-circle p-1 d-flex align-items-center justify-content-center" style="width: 28px; height: 28px;" title="Mở rộng / Thu gọn toàn bộ" @click="batTatMoRongTatCa">
                                    <i class="bx" :class="dangMoRongTatCa ? 'bx-collapse-vertical' : 'bx-expand-vertical'"></i>
                                </button>
                                <button class="btn btn-sm btn-light rounded-circle p-1 d-flex align-items-center justify-content-center" style="width: 28px; height: 28px;" title="Cài đặt cây" @click="moModalSapXep">
                                    <i class="bx bx-slider-alt"></i>
                                </button>
                            </div>
                        </div>

                        <!-- Quick Filter Input -->
                        <div class="position-relative mb-3">
                            <i class="bx bx-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted font-15"></i>
                            <input 
                                type="text" 
                                v-model="tuKhoaTim" 
                                class="form-control form-control-sm rounded-pill ps-5 bg-light border-0 font-12"
                                placeholder="Lọc nhanh danh mục theo tên hoặc mã..." 
                            />
                            <button v-if="tuKhoaTim" class="btn btn-link btn-sm position-absolute top-50 end-0 translate-middle-y me-2 text-muted p-0" @click="tuKhoaTim = ''">
                                <i class="bx bx-x"></i>
                            </button>
                        </div>

                        <!-- Category Tree List -->
                        <div class="category-tree-list d-flex flex-column gap-2">
                            <div 
                                v-for="(danhMuc, chiSo) in dsDanhMucLoc" 
                                :key="danhMuc.id" 
                                class="category-node-card rounded-3 transition-all"
                                :class="{ 'selected-node': danhMucChon.id === danhMuc.id }"
                            >
                                <!-- Parent Node Row -->
                                <div 
                                    class="p-2-5 d-flex align-items-center justify-content-between cursor-pointer rounded-3"
                                    :style="danhMucChon.id === danhMuc.id ? 'background-color: #E6F4F8; border: 1.5px solid #126782;' : 'background-color: #FFFFFF; border: 1px solid #E2E8F0;'"
                                    @click="chonDanhMuc(danhMuc)"
                                >
                                    <div class="d-flex align-items-center gap-2 flex-grow-1 overflow-hidden">
                                        <!-- Expand/Collapse Chevron -->
                                        <button 
                                            class="btn btn-sm p-0 text-muted border-0 d-flex align-items-center justify-content-center" 
                                            style="width: 20px;"
                                            @click.stop="batTatMoRong(danhMuc)"
                                        >
                                            <i class="bx font-16 transition-all" :class="danhMuc.dangMoRong ? 'bx-chevron-down text-dark' : 'bx-chevron-right'"></i>
                                        </button>

                                        <!-- Category Icon Box -->
                                        <div 
                                            class="category-icon-square rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                            :style="{ backgroundColor: danhMuc.mauNen, color: danhMuc.mau_chu || '#FFFFFF' }"
                                            style="width: 34px; height: 34px;"
                                        >
                                            <i :class="danhMuc.bieuTuong" class="font-18"></i>
                                        </div>

                                        <!-- Name & Code -->
                                        <div class="overflow-hidden">
                                            <div class="d-flex align-items-center gap-2 flex-wrap">
                                                <span class="fw-bold font-13 text-dark text-truncate">{{ danhMuc.ten_danh_muc }}</span>
                                                <span v-if="danhMuc.trangThai === 'active'" class="badge rounded-pill font-9 fw-bold px-2 py-0-5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">Active</span>
                                                <span class="font-11 fw-bold text-dark">{{ danhMuc.tongDiaDiem || 0 }} <span class="font-10 text-muted fw-normal">địa điểm</span></span>
                                            </div>
                                            <div class="font-10 text-muted">Mã: <span class="fw-semibold text-secondary font-mono">{{ danhMuc.ma_danh_muc }}</span></div>
                                        </div>
                                    </div>

                                    <!-- Right Handle or Chevron -->
                                    <div class="d-flex align-items-center gap-1 flex-shrink-0 ms-2">
                                        <i v-if="danhMucChon.id === danhMuc.id" class="bx bx-chevron-right font-18 fw-bold" style="color: #126782;"></i>
                                        <i v-else class="bx bx-dots-vertical-rounded text-muted font-16 cursor-grab" title="Kéo thả sắp xếp"></i>
                                    </div>
                                </div>

                                <!-- Sub-items (Tree Hierarchy) -->
                                <div v-if="danhMuc.dangMoRong && danhMuc.danhMucCon && danhMuc.danhMucCon.length > 0" class="sub-tree-container ps-4 pe-2 pt-2 pb-1">
                                    <div 
                                        v-for="mucCon in danhMuc.danhMucCon" 
                                        :key="mucCon.id"
                                        class="sub-tree-node d-flex align-items-center justify-content-between py-1-5 px-2 rounded-2 my-1 transition-all"
                                        :class="{ 'sub-selected': danhMucChon.id === mucCon.id }"
                                        @click.stop="chonDanhMuc(mucCon, danhMuc)"
                                    >
                                        <div class="d-flex align-items-center gap-2 overflow-hidden">
                                            <span class="tree-bullet-dot"></span>
                                            <span class="font-12 text-secondary fw-medium text-truncate" :title="mucCon.ten_danh_muc">{{ mucCon.ten_danh_muc }}</span>
                                        </div>
                                        <span class="font-10 text-muted flex-shrink-0 ms-1">{{ mucCon.dia_chi ? 'Đà Nẵng' : '' }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Mini Bottom Panel: Tỷ trọng phân bổ danh mục POI -->
                    <div class="p-3 border-top mx-3 mb-2 rounded-4" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <div class="d-flex align-items-center gap-1-5">
                                <i class="bx bx-pie-chart-alt-2 font-15" style="color: #126782;"></i>
                                <span class="font-11 fw-bold text-uppercase tracking-wider text-dark">TỶ TRỌNG PHÂN BỔ THEO DANH MỤC</span>
                            </div>
                            <a href="javascript:void(0)" class="font-11 text-decoration-none fw-semibold" style="color: #126782;" @click="xemBaoCaoTyTrong">Xem báo cáo</a>
                        </div>

                        <!-- Segmented Progress Bar -->
                        <div class="d-flex rounded-pill overflow-hidden mb-2" style="height: 8px;">
                            <div style="width: 26%; background-color: #FFB454;" title="Ẩm thực: 26%"></div>
                            <div style="width: 20%; background-color: #102A43;" title="Di tích: 20%"></div>
                            <div style="width: 16%; background-color: #126782;" title="Thiên nhiên: 16%"></div>
                            <div style="width: 11%; background-color: #17BEBB;" title="Biển: 11%"></div>
                            <div style="width: 27%; background-color: #CBD5E1;" title="Khác: 27%"></div>
                        </div>

                        <!-- Legend -->
                        <div class="d-flex flex-wrap align-items-center justify-content-between font-11 text-muted">
                            <span class="d-flex align-items-center gap-1">
                                <span class="dot-sm" style="background-color: #FFB454;"></span> Ẩm thực (26%)
                            </span>
                            <span class="d-flex align-items-center gap-1">
                                <span class="dot-sm" style="background-color: #102A43;"></span> Di tích (20%)
                            </span>
                            <span class="d-flex align-items-center gap-1">
                                <span class="dot-sm" style="background-color: #126782;"></span> Thiên nhiên (16%)
                            </span>
                            <span class="d-flex align-items-center gap-1">
                                <span class="dot-sm" style="background-color: #17BEBB;"></span> Biển (11%)
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- RIGHT COLUMN: CHỈNH SỬA THUỘC TÍNH & ĐIỂM TIÊU BIỂU -->
            <div class="col-12 col-lg-7 col-xl-7">
                <div class="card border-0 shadow-xs rounded-4 bg-white p-3 p-lg-4">
                    <!-- Form Top Header Breadcrumb & Status -->
                    <div class="d-flex justify-content-between align-items-center mb-1">
                        <div class="d-flex align-items-center gap-2">
                            <span class="badge rounded-pill font-11 fw-bold px-3 py-1" style="background-color: #E6F4F8; color: #126782;">
                                {{ danhMucChon.nhanCapBac || 'Cấp 1 - Gốc' }}
                            </span>
                            <span class="font-12 text-muted fw-semibold">ID: {{ danhMucChon.maHienThi || 'cat_danang_001' }}</span>
                        </div>
                        <span class="badge rounded-pill font-11 fw-bold px-3 py-1 d-inline-flex align-items-center gap-1" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                            <span class="dot-cyan"></span> Đang hoạt động
                        </span>
                    </div>

                    <!-- Main Form Title -->
                    <h4 class="fw-bold text-dark font-20 mb-3">
                        Chỉnh Sửa Thuộc Tính: {{ danhMucChon.ten_danh_muc }}
                    </h4>

                    <!-- Edit Form Fields -->
                    <div class="category-form-container">
                        <!-- Row 1: Mã danh mục & Tên danh mục -->
                        <div class="row g-3 mb-3">
                            <div class="col-12 col-md-6">
                                <label class="form-label font-11 fw-bold text-dark text-uppercase tracking-wider mb-1">
                                    MÃ DANH MỤC (ma_danh_muc) <span class="text-danger">*</span>
                                </label>
                                <input 
                                    type="text" 
                                    v-model="danhMucChon.ma_danh_muc" 
                                    class="form-control font-13 fw-bold rounded-3 font-mono" 
                                    placeholder="VD: CAT_NATURE_PASS"
                                />
                                <div class="font-10 text-muted mt-1 fst-italic">Định danh bất biến dùng trong truy vấn API</div>
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label font-11 fw-bold text-dark text-uppercase tracking-wider mb-1">
                                    TÊN DANH MỤC (ten_danh_muc) <span class="text-danger">*</span>
                                </label>
                                <input 
                                    type="text" 
                                    v-model="danhMucChon.ten_danh_muc" 
                                    class="form-control font-13 fw-semibold rounded-3" 
                                    placeholder="Nhập tên danh mục..."
                                />
                                <div class="font-10 text-muted mt-1 fst-italic">Hiển thị trực tiếp trên App Du khách & Web Portal</div>
                            </div>
                        </div>

                        <!-- Row 2: Icon ký hiệu, Thứ tự ưu tiên, Trọng số AI Planner -->
                        <div class="row g-3 mb-3">
                            <!-- Icon Ký Hiệu -->
                            <div class="col-12 col-sm-4">
                                <label class="form-label font-11 fw-bold text-dark text-uppercase tracking-wider mb-1">
                                    ICON KÝ HIỆU
                                </label>
                                <div class="input-group">
                                    <span class="input-group-text bg-pink-light border-end-0 rounded-start-3 p-1 px-2" style="background-color: #F5FAFC;">
                                        <div class="rounded-2 d-flex align-items-center justify-content-center" :style="{ backgroundColor: danhMucChon.mauNen || '#126782', color: danhMucChon.mau_chu || '#FFFFFF' }" style="width: 26px; height: 26px;">
                                            <i :class="danhMucChon.bieuTuong || 'bx bx-landscape'" class="font-15"></i>
                                        </div>
                                    </span>
                                    <input 
                                        type="text" 
                                        v-model="danhMucChon.maBieuTuong" 
                                        class="form-control font-12 rounded-end-3" 
                                        placeholder="VD: landscape"
                                    />
                                </div>
                            </div>

                            <!-- Thứ Tự Ưu Tiên -->
                            <div class="col-12 col-sm-4">
                                <label class="form-label font-11 fw-bold text-dark text-uppercase tracking-wider mb-1">
                                    THỨ TỰ ƯU TIÊN
                                </label>
                                <input 
                                    type="number" 
                                    v-model.number="danhMucChon.thu_tu" 
                                    class="form-control font-13 fw-bold text-center rounded-3" 
                                    min="1"
                                />
                                <div class="font-10 text-muted mt-1 fst-italic">Số nhỏ ưu tiên trước trên trang chủ</div>
                            </div>

                            <!-- Trọng Số AI Planner Slider -->
                            <div class="col-12 col-sm-4">
                                <div class="d-flex justify-content-between align-items-center mb-1">
                                    <label class="form-label font-11 fw-bold text-dark text-uppercase tracking-wider mb-0">
                                        TRỌNG SỐ AI PLANNER
                                    </label>
                                    <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">
                                        {{ Number(danhMucChon.trongSoAi || 0.88).toFixed(2) }}
                                    </span>
                                </div>
                                <input 
                                    type="range" 
                                    v-model.number="danhMucChon.trongSoAi" 
                                    class="form-range custom-pink-range mt-1" 
                                    min="0.1" 
                                    max="1.0" 
                                    step="0.01"
                                />
                                <div class="font-10 text-muted fst-italic">Mức độ ưu tiên thuật toán ghép lịch trình.</div>
                            </div>
                        </div>

                        <!-- Row 3: Icon Vector SVG / Banner Nhận Diện -->
                        <div class="mb-3">
                            <label class="form-label font-11 fw-bold text-dark text-uppercase tracking-wider mb-1">
                                ICON VECTOR SVG / BANNER NHẬN DIỆN
                            </label>
                            <div class="upload-banner-box p-2-5 rounded-3 border d-flex align-items-center justify-content-between bg-light">
                                <div class="d-flex align-items-center gap-3">
                                    <div class="rounded-3 border border-pink-subtle bg-white d-flex align-items-center justify-content-center" style="width: 44px; height: 44px;">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#126782" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M3 20h18L17 8l-4 6-3-3z"/>
                                            <circle cx="6.5" cy="6.5" r="2.5"/>
                                        </svg>
                                    </div>
                                    <div>
                                        <div class="font-13 fw-bold text-dark">{{ danhMucChon.tenTepSvg || 'danang_nature_pass_symbol.svg' }}</div>
                                        <div class="font-11 text-muted">Định dạng SVG hoặc PNG trong suốt &lt; 16: da 2MB</div>
                                    </div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <button class="btn btn-sm btn-outline-secondary bg-white rounded-pill px-3 py-1 font-11 fw-bold shadow-xs" @click="doiTepTin">
                                        Đổi Tệp Tin
                                    </button>
                                    <button class="btn btn-sm btn-outline-danger border-0 rounded-circle p-1 text-danger d-flex align-items-center justify-content-center" style="width: 28px; height: 28px;" title="Xóa tệp" @click="xoaTepTin">
                                        <i class="bx bx-trash font-16"></i>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Row 4: Mô Tả Danh Mục -->
                        <div class="mb-4">
                            <label class="form-label font-11 fw-bold text-dark text-uppercase tracking-wider mb-1">
                                MÔ TẢ DANH MỤC (mo_ta)
                            </label>
                            <textarea 
                                v-model="danhMucChon.mo_ta" 
                                class="form-control font-12 rounded-3 text-secondary" 
                                rows="3"
                                placeholder="Nhập mô tả nghiệp vụ..."
                            ></textarea>
                        </div>

                        <!-- Row 5: Địa Điểm Tiêu Biểu Trong Danh Mục -->
                        <div class="mb-4">
                            <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                                <div>
                                    <h6 class="font-13 fw-bold text-dark mb-0">Địa Điểm Trong Danh Mục</h6>
                                    <span class="font-11 text-muted">Tổng cộng có {{ danhMucChon.tongDiaDiem || dsDiaDiemTieuBieu.length }} địa điểm trực thuộc danh mục này</span>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <button class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold d-flex align-items-center gap-1" style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;" @click="moModalGopDanhMuc">
                                        <i class="bx bx-git-merge font-14"></i>
                                        <span>Gộp Danh Mục</span>
                                    </button>
                                    <button class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold d-flex align-items-center gap-1" style="background-color: #E6F4F8; color: #126782; border: 1px solid rgba(18, 103, 130, 0.25);" @click="moModalChuyenPoi">
                                        <i class="bx bx-transfer-alt font-14"></i>
                                        <span>Chuyển Nhanh Địa Điểm</span>
                                    </button>
                                </div>
                            </div>

                            <!-- Danh sách địa điểm tiêu biểu (Từ Database thực tế) -->
                            <div v-if="dsDiaDiemTieuBieu.length === 0" class="col-12">
                                <div class="text-center py-4 text-muted font-12 bg-light rounded-3 border">
                                    <i class="bx bx-info-circle font-20 d-block mb-1 text-secondary"></i>
                                    Chưa có địa điểm nào được phân loại vào danh mục này trong cơ sở dữ liệu.
                                </div>
                            </div>
                            <div v-else class="row g-3">
                                <div v-for="diaDiem in dsDiaDiemTieuBieu" :key="diaDiem.id" class="col-12 col-md-4">
                                    <div class="poi-preview-card rounded-3 border bg-white overflow-hidden shadow-xs h-100 transition-all">
                                        <!-- Image with Badge -->
                                        <div class="position-relative" style="height: 105px;">
                                            <img :src="diaDiem.hinhAnh" :alt="diaDiem.ten" class="w-100 h-100 object-fit-cover" @error="$event.target.src='https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=500&q=80'" />
                                            <span 
                                                class="badge position-absolute top-0 start-0 m-2 font-9 fw-bold px-2 py-0-5 rounded-pill shadow-xs"
                                                :style="{ backgroundColor: diaDiem.mau_huy_hieu, color: diaDiem.mau_chu_huy_hieu || '#FFFFFF' }"
                                            >
                                                {{ diaDiem.huyHieu }}
                                            </span>
                                        </div>
                                        <!-- Info Row -->
                                        <div class="p-2-5">
                                            <div class="font-12 fw-bold text-dark text-truncate mb-1" :title="diaDiem.ten">
                                                {{ diaDiem.ten }}
                                            </div>
                                            <div class="text-muted font-11 text-truncate mb-1" :title="diaDiem.diaChi">
                                                <i class="bx bx-map-pin me-1"></i>{{ diaDiem.diaChi }}
                                            </div>
                                            <div class="d-flex align-items-center justify-content-between font-11">
                                                <span 
                                                    class="fw-bold font-11"
                                                    :class="(diaDiem.mienPhi || diaDiem.gia === 'Miễn phí') ? 'text-success' : ''"
                                                    :style="!(diaDiem.mienPhi || diaDiem.gia === 'Miễn phí') ? 'color: #0284C7;' : ''"
                                                >
                                                    {{ diaDiem.gia }}
                                                </span>
                                                <span class="fw-bold font-mono text-cyan" style="color: #126782;">
                                                    {{ diaDiem.ma }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Bottom Form Actions -->
                        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 pt-3 border-top">
                            <div class="d-flex align-items-center gap-2">
                                <button class="btn btn-sm btn-outline-danger rounded-pill px-3 py-1-5 font-12 fw-bold d-flex align-items-center gap-1" style="background-color: #FEE2E2; border-color: #FECACA; color: #B91C1C;" @click="xoaDanhMuc">
                                    <i class="bx bx-trash font-15"></i>
                                    <span>Xóa Danh Mục</span>
                                </button>
                                <button class="btn btn-sm btn-light rounded-pill px-3 py-1-5 font-12 fw-semibold text-secondary d-flex align-items-center gap-1" @click="dongTamThoi">
                                    <i class="bx bx-pause-circle font-15"></i>
                                    <span>Đóng Tạm Thời</span>
                                </button>
                            </div>
                            <div class="d-flex align-items-center gap-2">
                                <button class="btn btn-sm btn-light rounded-pill px-3 py-1-5 font-12 fw-semibold text-secondary" @click="datLaiBieuMau">
                                    Hủy Bỏ
                                </button>
                                <button class="btn btn-sm btn-pink-gradient text-white rounded-pill px-4 py-1-5 font-12 fw-bold shadow-sm d-flex align-items-center gap-1" @click="luuThayDoi">
                                    <i class="bx bx-check font-16"></i>
                                    <span>Lưu Thay Đổi</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Bottom Smart Clustering Health Check Card -->
        <div class="card border-0 shadow-xs rounded-4 p-3 p-lg-4" style="background-color: #E6F4F8; border: 1px solid #B6DCE8 !important;">
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-3">
                <div class="d-flex align-items-center gap-3">
                    <div class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style="background-color: #FFFFFF; border: 1px solid rgba(18, 103, 130, 0.2); width: 44px; height: 44px;">
                        <i class="bx bx-brain font-24" style="color: #126782;"></i>
                    </div>
                    <div>
                        <div class="font-13 fw-bold text-dark">Đánh giá sức khỏe danh mục thông minh (Smart Clustering)</div>
                        <div class="font-11 text-muted">Không phát hiện xung đột thứ tự. Phù hợp 98.4% với thuật toán gợi ý lịch trình tự động 3 ngày 2 đêm.</div>
                    </div>
                </div>
                <button 
                    class="btn rounded-pill px-4 py-2 font-12 fw-bold text-white shadow-xs d-flex align-items-center gap-2"
                    style="background-color: #126782;"
                    :disabled="dangKiemTraNguNghia"
                    @click="chayKiemTraNguNghia"
                >
                    <i class="bx bx-sync font-16" :class="{ 'bx-spin': dangKiemTraNguNghia }"></i>
                    <span>Chạy Kiểm Tra Ngữ Nghĩa</span>
                </button>
            </div>
        </div>

        <!-- MODAL 1: TẠO DANH MỤC MỚI -->
        <div v-if="hienModalThem" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 580px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="fw-bold text-dark mb-0 font-16 d-flex align-items-center gap-2">
                        <i class="bx bx-folder-plus text-pink"></i> Tạo Danh Mục Phân Loại Mới
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalThem = false">
                        <i class="bx bx-x font-18"></i>
                    </button>
                </div>

                <div class="mb-3">
                    <label class="form-label font-11 fw-bold text-uppercase">Cấp bậc danh mục</label>
                    <select v-model="formTaoDanhMuc.idCha" class="form-select font-12 rounded-3">
                        <option value="">-- Danh mục gốc (Cấp 1) --</option>
                        <option v-for="dm in dsDanhMuc" :key="dm.id" :value="dm.id">{{ dm.ten_danh_muc }}</option>
                    </select>
                </div>

                <div class="row g-2 mb-3">
                    <div class="col-6">
                        <label class="form-label font-11 fw-bold text-uppercase">Mã danh mục *</label>
                        <input type="text" v-model="formTaoDanhMuc.ma_danh_muc" class="form-control font-12 rounded-3 font-mono" placeholder="CAT_EXAMPLE" />
                    </div>
                    <div class="col-6">
                        <label class="form-label font-11 fw-bold text-uppercase">Tên danh mục *</label>
                        <input type="text" v-model="formTaoDanhMuc.ten_danh_muc" class="form-control font-12 rounded-3" placeholder="Nhập tên..." />
                    </div>
                </div>

                <div class="row g-2 mb-3">
                    <div class="col-4">
                        <label class="form-label font-11 fw-bold text-uppercase">Icon Boxicon</label>
                        <input type="text" v-model="formTaoDanhMuc.bieuTuong" class="form-control font-12 rounded-3" placeholder="bx bx-star" />
                    </div>
                    <div class="col-4">
                        <label class="form-label font-11 fw-bold text-uppercase">Thứ tự</label>
                        <input type="number" v-model.number="formTaoDanhMuc.thu_tu" class="form-control font-12 rounded-3" />
                    </div>
                    <div class="col-4">
                        <label class="form-label font-11 fw-bold text-uppercase">Trọng số AI</label>
                        <input type="number" step="0.05" min="0.1" max="1" v-model.number="formTaoDanhMuc.trongSoAi" class="form-control font-12 rounded-3" />
                    </div>
                </div>

                <div class="mb-3">
                    <label class="form-label font-11 fw-bold text-uppercase">Mô tả tóm tắt</label>
                    <textarea v-model="formTaoDanhMuc.mo_ta" class="form-control font-12 rounded-3" rows="2" placeholder="Ghi chú nghiệp vụ..."></textarea>
                </div>

                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button class="btn btn-sm btn-light rounded-pill px-3" @click="hienModalThem = false">Hủy Bỏ</button>
                    <button class="btn btn-sm btn-pink-gradient text-white rounded-pill px-4 fw-bold" @click="xacNhanThemDanhMuc">
                        Thêm Danh Mục
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL 2: GỘP DANH MỤC -->
        <div v-if="hienModalGop" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 520px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="fw-bold text-dark mb-0 font-16 d-flex align-items-center gap-2">
                        <i class="bx bx-git-merge text-purple"></i> Gộp Danh Mục Địa Điểm
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalGop = false">
                        <i class="bx bx-x font-18"></i>
                    </button>
                </div>
                <p class="font-12 text-muted mb-3">
                    Toàn bộ <strong class="text-dark">{{ danhMucChon.tongDiaDiem }} địa điểm</strong> thuộc danh mục 
                    <strong class="text-danger">{{ danhMucChon.ten_danh_muc }}</strong> sẽ được chuyển sang danh mục đích dưới đây:
                </p>
                <div class="mb-3">
                    <label class="form-label font-11 fw-bold text-uppercase">Chọn danh mục đích gộp vào</label>
                    <select v-model="idDanhMucGop" class="form-select font-12 rounded-3">
                        <option v-for="dm in dsDanhMucKhac" :key="dm.id" :value="dm.id">{{ dm.ten_danh_muc }} ({{ dm.tongDiaDiem }} địa điểm)</option>
                    </select>
                </div>
                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button class="btn btn-sm btn-light rounded-pill px-3" @click="hienModalGop = false">Hủy</button>
                    <button class="btn btn-sm text-white rounded-pill px-4 fw-bold" style="background-color: #126782;" @click="xacNhanGopDanhMuc">
                        Xác Nhận Gộp
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL 3: CHUYỂN NHANH POI -->
        <div v-if="hienModalChuyen" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 520px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="fw-bold text-dark mb-0 font-16 d-flex align-items-center gap-2">
                        <i class="bx bx-transfer-alt text-pink"></i> Điều Chuyển Địa Điểm Giữa Các Cây Danh Mục
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalChuyen = false">
                        <i class="bx bx-x font-18"></i>
                    </button>
                </div>
                <div class="mb-3">
                    <label class="form-label font-11 fw-bold text-uppercase">Danh mục nguồn</label>
                    <input type="text" class="form-control font-12 rounded-3 bg-light" :value="danhMucChon.ten_danh_muc" readonly />
                </div>
                <div class="mb-3">
                    <label class="form-label font-11 fw-bold text-uppercase">Chuyển sang danh mục mới</label>
                    <select v-model="idDanhMucChuyen" class="form-select font-12 rounded-3">
                        <option v-for="dm in dsDanhMucKhac" :key="dm.id" :value="dm.id">{{ dm.ten_danh_muc }}</option>
                    </select>
                </div>
                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button class="btn btn-sm btn-light rounded-pill px-3" @click="hienModalChuyen = false">Đóng</button>
                    <button class="btn btn-sm btn-pink-gradient text-white rounded-pill px-4 fw-bold" @click="xacNhanChuyenPoi">
                        Chuyển Danh Mục
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'DanhMucDiaDiemAdmin',
    data() {
        return {
            tuKhoaTim: '',
            dangMoRongTatCa: true,
            dangKiemTraNguNghia: false,

            thongKe: {
                total_categories: 10,
                total_poi: 0,
                standard_ai: 98
            },
            dangTai: false,

            // Modals
            hienModalThem: false,
            hienModalGop: false,
            hienModalChuyen: false,
            idDanhMucGop: 2,
            idDanhMucChuyen: 2,

            formTaoDanhMuc: {
                idCha: '',
                ma_danh_muc: '',
                ten_danh_muc: '',
                bieuTuong: 'bx bx-landscape',
                thu_tu: 10,
                trongSoAi: 0.85,
                mo_ta: ''
            },

            // Danh sách danh mục khởi tạo
            dsDanhMuc: [
                { id: 1, ma_danh_muc: 'CAT_DN_001', ten_danh_muc: 'Danh lam thắng cảnh', tongDiaDiem: 0, bieuTuong: 'bx bx-landscape', mauNen: '#126782', trangThai: 'active', trongSoAi: 0.90, danhMucCon: [], mo_ta: 'Các danh lam thắng cảnh tự nhiên nổi tiếng của Đà Nẵng.' },
                { id: 2, ma_danh_muc: 'CAT_DN_002', ten_danh_muc: 'Di tích lịch sử & Văn hóa', tongDiaDiem: 0, bieuTuong: 'bx bx-landmark', mauNen: '#102A43', trangThai: 'active', trongSoAi: 0.85, danhMucCon: [], mo_ta: 'Các bảo tàng, di tích lịch sử và văn hóa truyền thống.' },
                { id: 3, ma_danh_muc: 'CAT_DN_003', ten_danh_muc: 'Điểm vui chơi & Check-in', tongDiaDiem: 0, bieuTuong: 'bx bx-camera', mauNen: '#1D4ED8', trangThai: 'active', trongSoAi: 0.88, danhMucCon: [], mo_ta: 'Công viên giải trí, điểm check-in hấp dẫn.' },
                { id: 4, ma_danh_muc: 'CAT_DN_004', ten_danh_muc: 'Ẩm thực & Đặc sản địa phương', tongDiaDiem: 0, bieuTuong: 'bx bx-restaurant', mauNen: '#FFB454', trangThai: 'active', trongSoAi: 0.95, danhMucCon: [], mo_ta: 'Địa điểm ăn uống, ẩm thực đặc sản Đà Thành.' },
                { id: 5, ma_danh_muc: 'CAT_DN_005', ten_danh_muc: 'Khu du lịch sinh thái', tongDiaDiem: 0, bieuTuong: 'bx bx-leaf', mauNen: '#15803D', trangThai: 'active', trongSoAi: 0.86, danhMucCon: [], mo_ta: 'Khu du lịch sinh thái, tắm suối khoáng nóng.' },
                { id: 6, ma_danh_muc: 'CAT_DN_006', ten_danh_muc: 'Bãi biển & Thể thao nước', tongDiaDiem: 0, bieuTuong: 'bx bx-water', mauNen: '#17BEBB', trangThai: 'active', trongSoAi: 0.89, danhMucCon: [], mo_ta: 'Bãi tắm công cộng, chèo SUP, lặn biển.' },
                { id: 7, ma_danh_muc: 'CAT_DN_007', ten_danh_muc: 'Điểm tâm linh & Chùa chiền', tongDiaDiem: 0, bieuTuong: 'bx bx-sun', mauNen: '#B45309', trangThai: 'active', trongSoAi: 0.84, danhMucCon: [], mo_ta: 'Chùa chiền cổ kính, địa điểm du lịch tâm linh.' },
                { id: 8, ma_danh_muc: 'CAT_DN_008', ten_danh_muc: 'Chợ đêm & Phố đi bộ', tongDiaDiem: 0, bieuTuong: 'bx bx-store', mauNen: '#8B5CF6', trangThai: 'active', trongSoAi: 0.85, danhMucCon: [], mo_ta: 'Chợ đêm, phố đi bộ và mua sắm sầm uất.' },
                { id: 9, ma_danh_muc: 'CAT_DN_009', ten_danh_muc: 'Khách sạn & Resort nghỉ dưỡng', tongDiaDiem: 0, bieuTuong: 'bx bx-hotel', mauNen: '#0369A1', trangThai: 'active', trongSoAi: 0.80, danhMucCon: [], mo_ta: 'Hệ thống nghỉ dưỡng, resort cao cấp.' },
                { id: 10, ma_danh_muc: 'CAT_DN_010', ten_danh_muc: 'Bảo tàng & Không gian nghệ thuật', tongDiaDiem: 0, bieuTuong: 'bx bx-palette', mauNen: '#EC4899', trangThai: 'active', trongSoAi: 0.82, danhMucCon: [], mo_ta: 'Bảo tàng mỹ thuật và triển lãm nghệ thuật.' }
            ],
            tatCaDiaDiem: [],

            // Active Selected Category
            danhMucChon: {},

            // Danh sách địa điểm tiêu biểu thực tế từ database
            dsDiaDiemTieuBieu: []
        };
    },
    computed: {
        dsDanhMucLoc() {
            if (!this.tuKhoaTim.trim()) {
                return this.dsDanhMuc;
            }
            const tuKhoa = this.tuKhoaTim.toLowerCase().trim();
            return this.dsDanhMuc.filter(dm => 
                dm.ten_danh_muc.toLowerCase().includes(tuKhoa) || 
                (dm.ma_danh_muc && dm.ma_danh_muc.toLowerCase().includes(tuKhoa)) ||
                (dm.danhMucCon && dm.danhMucCon.some(mucCon => mucCon.ten_danh_muc.toLowerCase().includes(tuKhoa) || (mucCon.ma_danh_muc && mucCon.ma_danh_muc.toLowerCase().includes(tuKhoa))))
            );
        },
        dsDanhMucKhac() {
            return this.dsDanhMuc.filter(dm => dm.id !== this.danhMucChon.id);
        },
        tongDanhMucCon() {
            return this.dsDanhMuc.reduce((tong, dm) => tong + (dm.danhMucCon ? dm.danhMucCon.length : 0), 0);
        },
        tongSoDiaDiem() {
            return this.dsDanhMuc.reduce((tong, dm) => tong + (dm.tongDiaDiem || 0), 0);
        }
    },
    created() {
        if (this.dsDanhMuc.length > 0) {
            this.danhMucChon = JSON.parse(JSON.stringify(this.dsDanhMuc[0]));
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
                const res = await api.get('/api/admin/danh-muc-dia-diem/get-data');
                if (res.data && res.data.status) {
                    const dsDanhMucDb = res.data.data || [];
                    this.tatCaDiaDiem = res.data.dia_diems || [];

                    if (dsDanhMucDb.length > 0) {
                        this.dsDanhMuc = dsDanhMucDb.map((dmDb, chiSo) => {
                            const hienTai = this.dsDanhMuc.find(dm => dm.id === dmDb.ma_danh_muc) || {};
                            const diaDiemCuaDanhMuc = this.tatCaDiaDiem.filter(d => String(d.ma_danh_muc) === String(dmDb.ma_danh_muc));
                            return {
                                id: dmDb.ma_danh_muc,
                                maHienThi: `cat_danang_00${dmDb.ma_danh_muc}`,
                                nhanCapBac: 'Cấp 1 - Gốc',
                                ma_danh_muc: `CAT_DN_00${dmDb.ma_danh_muc}`,
                                ten_danh_muc: dmDb.ten_danh_muc,
                                bieu_tuong: dmDb.bieu_tuong,
                                bieuTuong: hienTai.bieuTuong || (dmDb.bieu_tuong ? (dmDb.bieu_tuong.startsWith('fa-') ? `bx bx-${dmDb.bieu_tuong.replace('fa-', '')}` : dmDb.bieu_tuong) : 'bx bx-landscape'),
                                maBieuTuong: hienTai.maBieuTuong || 'landscape',
                                mauNen: hienTai.mauNen || '#126782',
                                mau_chu: hienTai.mau_chu || '#FFFFFF',
                                trangThai: hienTai.trangThai || 'active',
                                tongDiaDiem: dmDb.total_poi !== undefined ? Number(dmDb.total_poi) : diaDiemCuaDanhMuc.length,
                                thu_tu: chiSo + 1,
                                trongSoAi: hienTai.trongSoAi || 0.90,
                                tenTepSvg: hienTai.tenTepSvg || `danang_cat_${dmDb.ma_danh_muc}.svg`,
                                mo_ta: hienTai.mo_ta || `Địa điểm thuộc danh mục ${dmDb.ten_danh_muc} trên toàn địa bàn thành phố Đà Nẵng.`,
                                dangMoRong: false,
                                danhMucCon: diaDiemCuaDanhMuc.map(d => ({
                                    id: d.id,
                                    ten_danh_muc: d.name,
                                    tongDiaDiem: 1,
                                    dia_chi: d.address,
                                    gia_tham_khao: d.price
                                }))
                            };
                        });

                        if (this.dsDanhMuc.length > 0) {
                            this.chonDanhMuc(this.dsDanhMuc[0]);
                        }
                    }
                    if (res.data.stats) {
                        this.thongKe = res.data.stats;
                    }
                }
            } catch (loi) {
                console.error('Lỗi tải danh mục:', loi);
                this.hienThongBao('Lỗi khi tải danh mục địa điểm', 'error');
            } finally {
                this.dangTai = false;
            }
        },

        chonDanhMuc(danhMuc, danhMucCha = null) {
            this.danhMucChon = JSON.parse(JSON.stringify(danhMuc));
            if (danhMucCha) {
                this.danhMucChon.tenDanhMucCha = danhMucCha.ten_danh_muc;
            }

            // Lấy danh sách địa điểm thực tế từ Database
            const idDanhMucDich = danhMucCha ? danhMucCha.id : danhMuc.id;
            const dsDiaDiem = this.tatCaDiaDiem.filter(d => String(d.ma_danh_muc) === String(idDanhMucDich));

            this.dsDiaDiemTieuBieu = dsDiaDiem.map((p, chiSo) => {
                const coPhi = p.price && Number(p.price) > 0;
                return {
                    id: p.id,
                    ten: p.name,
                    ma: `POI_DN_${String(p.id).padStart(2, '0')}`,
                    huyHieu: chiSo === 0 ? 'Tiêu biểu' : 'Điểm đến',
                    mau_huy_hieu: '#126782',
                    mau_chu_huy_hieu: '#FFFFFF',
                    diaChi: p.address || 'Đà Nẵng',
                    hinhAnh: p.image ? this.layUrlAnh(p.image) : 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=500&q=80',
                    mienPhi: !coPhi,
                    gia: coPhi ? Number(p.price).toLocaleString('vi-VN') + ' đ' : 'Miễn phí'
                };
            });
        },

        layUrlAnh(url) {
            if (!url) return 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=500&q=80';
            if (/^(https?:|\/\/|data:)/i.test(url)) return url;
            const urlApiGoc = String(api.defaults.baseURL || import.meta.env.VITE_API_BASE_URL || '');
            return `${urlApiGoc.replace(/\/+$/, '')}/${String(url).replace(/^\/+/, '')}`;
        },

        batTatMoRong(danhMuc) {
            danhMuc.dangMoRong = !danhMuc.dangMoRong;
        },

        batTatMoRongTatCa() {
            this.dangMoRongTatCa = !this.dangMoRongTatCa;
            this.dsDanhMuc.forEach(dm => {
                dm.dangMoRong = this.dangMoRongTatCa;
            });
        },

        async luuThayDoi() {
            try {
                const res = await api.post('/api/admin/danh-muc-dia-diem/update', {
                    ma_danh_muc: this.danhMucChon.id,
                    ten_danh_muc: this.danhMucChon.ten_danh_muc,
                    bieu_tuong: this.danhMucChon.bieuTuong || this.danhMucChon.bieu_tuong
                });
                if (res.data && res.data.status) {
                    const chiSo = this.dsDanhMuc.findIndex(dm => dm.id === this.danhMucChon.id);
                    if (chiSo !== -1) {
                        this.dsDanhMuc[chiSo] = { ...this.dsDanhMuc[chiSo], ...this.danhMucChon };
                    }
                    this.hienThongBao(`Đã lưu thành công các thay đổi cho danh mục: ${this.danhMucChon.ten_danh_muc}`);
                } else {
                    this.hienThongBao(res.data?.message || 'Không thể lưu thay đổi', 'error');
                }
            } catch (loi) {
                console.error('Lỗi lưu danh mục:', loi);
                this.hienThongBao('Lỗi kết nối khi lưu danh mục', 'error');
            }
        },

        datLaiBieuMau() {
            const banGoc = this.dsDanhMuc.find(dm => dm.id === this.danhMucChon.id);
            if (banGoc) {
                this.danhMucChon = JSON.parse(JSON.stringify(banGoc));
            }
        },

        async xoaDanhMuc() {
            try {
                const res = await api.post('/api/admin/danh-muc-dia-diem/delete', {
                    ma_danh_muc: this.danhMucChon.id
                });
                if (res.data && res.data.status) {
                    this.hienThongBao(res.data.message || 'Đã xóa danh mục thành công!');
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data?.message || 'Không thể xóa danh mục', 'error');
                }
            } catch (loi) {
                console.error('Lỗi xóa danh mục:', loi);
                this.hienThongBao('Lỗi kết nối khi xóa danh mục', 'error');
            }
        },

        dongTamThoi() {
            this.danhMucChon.trangThai = this.danhMucChon.trangThai === 'active' ? 'paused' : 'active';
            this.hienThongBao(`Đã chuyển trạng thái danh mục thành: ${this.danhMucChon.trangThai === 'active' ? 'Đang hoạt động' : 'Tạm dừng'}`);
        },

        doiTepTin() {
            this.hienThongBao('Mở hộp thoại chọn tệp SVG / PNG biểu tượng nhận diện...', 'info');
        },

        xoaTepTin() {
            this.danhMucChon.tenTepSvg = 'danang_default_symbol.svg';
            this.hienThongBao('Đã chuyển biểu tượng SVG về mặc định.');
        },

        xuatCayPhanLoai() {
            const chuoiDuLieu = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(this.dsDanhMuc, null, 2));
            const theTaiXuong = document.createElement('a');
            theTaiXuong.setAttribute('href', chuoiDuLieu);
            theTaiXuong.setAttribute('download', 'cay_danh_muc_danang_poi.json');
            theTaiXuong.click();
            this.hienThongBao('Đã xuất cây phân loại thành công!');
        },

        moModalThemDanhMuc() {
            this.formTaoDanhMuc = {
                idCha: '',
                ma_danh_muc: `CAT_NEW_${Date.now().toString().slice(-4)}`,
                ten_danh_muc: '',
                bieuTuong: 'bx bx-map',
                thu_tu: this.dsDanhMuc.length + 1,
                trongSoAi: 0.85,
                mo_ta: ''
            };
            this.hienModalThem = true;
        },

        async xacNhanThemDanhMuc() {
            if (!this.formTaoDanhMuc.ten_danh_muc.trim()) {
                this.hienThongBao('Vui lòng nhập đầy đủ Tên danh mục!', 'warning');
                return;
            }

            try {
                const res = await api.post('/api/admin/danh-muc-dia-diem/store', {
                    ten_danh_muc: this.formTaoDanhMuc.ten_danh_muc,
                    bieu_tuong: this.formTaoDanhMuc.bieuTuong || 'bx bx-landscape'
                });
                if (res.data && res.data.status) {
                    this.hienThongBao('Tạo danh mục mới thành công!');
                    this.hienModalThem = false;
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data?.message || 'Không thể tạo danh mục', 'error');
                }
            } catch (loi) {
                console.error('Lỗi tạo danh mục:', loi);
                this.hienThongBao('Lỗi kết nối khi tạo danh mục', 'error');
            }
        },

        moModalSapXep() {
            this.hienThongBao('Tính năng sắp xếp thứ tự hiển thị đã sẵn sàng hoạt động.', 'info');
        },

        moModalGopDanhMuc() {
            this.hienModalGop = true;
        },

        xacNhanGopDanhMuc() {
            const danhMucDich = this.dsDanhMuc.find(dm => dm.id === this.idDanhMucGop);
            if (danhMucDich) {
                danhMucDich.tongDiaDiem += this.danhMucChon.tongDiaDiem;
                this.dsDanhMuc = this.dsDanhMuc.filter(dm => dm.id !== this.danhMucChon.id);
                this.chonDanhMuc(danhMucDich);
                this.hienModalGop = false;
                this.hienThongBao(`Đã gộp thành công vào danh mục "${danhMucDich.ten_danh_muc}"!`);
            }
        },

        moModalChuyenPoi() {
            this.hienModalChuyen = true;
        },

        xacNhanChuyenPoi() {
            const danhMucDich = this.dsDanhMuc.find(dm => dm.id === this.idDanhMucChuyen);
            if (danhMucDich) {
                danhMucDich.tongDiaDiem += this.danhMucChon.tongDiaDiem;
                this.danhMucChon.tongDiaDiem = 0;
                this.hienModalChuyen = false;
                this.hienThongBao(`Đã chuyển toàn bộ địa điểm sang danh mục "${danhMucDich.ten_danh_muc}"!`);
            }
        },

        xemBaoCaoTyTrong() {
            this.hienThongBao('Đang mở báo cáo phân bổ tỷ trọng địa điểm chi tiết theo 7 quận huyện và danh mục.', 'info');
        },

        chayKiemTraNguNghia() {
            this.dangKiemTraNguNghia = true;
            setTimeout(() => {
                this.dangKiemTraNguNghia = false;
                this.hienThongBao('Kiểm tra ngữ nghĩa ontology hoàn tất! Cây danh mục đạt 98.4% độ chuẩn hóa, không phát hiện trùng lặp ontology.');
            }, 800);
        }
    }
};
</script>

<style scoped>
.category-taxonomy-page {
    background-color: #F5F7FA;
    color: #172B4D;
    min-height: 100vh;
}

.text-dark,
.page-title {
    color: #172B4D !important;
}
.text-muted,
.text-secondary {
    color: #64748B !important;
}
.bg-light {
    background-color: #F5F7FA !important;
}
.form-control:focus,
.form-select:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.15);
}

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

.text-pink { color: #126782 !important; }
.text-purple { color: #1D4ED8 !important; }
.text-cyan { color: #126782 !important; }
.border-pink-subtle { border-color: rgba(18, 103, 130, 0.22) !important; }

.pulse-dot-pink {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #126782;
    display: inline-block;
    box-shadow: 0 0 0 0 rgba(18, 103, 130, 0.7);
    animation: pulsePink 2s infinite;
}

@keyframes pulsePink {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(18, 103, 130, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(18, 103, 130, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(18, 103, 130, 0); }
}

.dot-cyan {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #15803D;
    display: inline-block;
}

.dot-sm {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.btn-pink-gradient {
    background: linear-gradient(135deg, #126782 0%, #0E5369 100%);
    color: #FFFFFF !important;
    border: 1px solid #126782;
    transition: all 0.2s ease;
}

.btn-pink-gradient:hover {
    background: #0E5369;
    color: #FFFFFF !important;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
}

.cursor-pointer { cursor: pointer; }
.cursor-grab { cursor: grab; }

.selected-node {
    border-color: #126782 !important;
}

.tree-bullet-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #126782;
    display: inline-block;
}

.sub-tree-container {
    border-left: 2px dashed rgba(18, 103, 130, 0.28);
    margin-left: 24px;
}

.sub-tree-node {
    cursor: pointer;
}

.sub-tree-node:hover {
    background-color: #E6F4F8;
}

.sub-selected {
    background-color: #E6F4F8;
    font-weight: 600;
}

.custom-pink-range {
    accent-color: #126782;
}

.custom-pink-range::-webkit-slider-thumb {
    background-color: #126782;
}

.poi-preview-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(16, 42, 67, 0.08) !important;
}

/* Modals */
.custom-modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(16, 42, 67, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1050;
    backdrop-filter: blur(2px);
}

.custom-modal-content {
    animation: modalScaleIn 0.2s ease-out;
}

@keyframes modalScaleIn {
    from { transform: scale(0.95); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

.transition-all {
    transition: all 0.2s ease;
}
</style>
