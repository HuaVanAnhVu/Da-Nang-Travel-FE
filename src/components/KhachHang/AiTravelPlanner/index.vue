<template>
    <div class="ai-planner-wrapper">
        <!-- 1. TOP BANNER GRADIENT (HỆ THỐNG TỐI ƯU HÓA TUYẾN ĐIỂM ĐA MỤC TIÊU) -->
        <div class="ai-hero-banner">
            <div class="row align-items-center">
                <div class="col-lg-8 pe-lg-4">
                    <div class="d-inline-flex align-items-center gap-2 hero-tag-pill mb-3">
                        <i class="bx bx-cog font-14"></i>
                        <span>HỆ THỐNG TỐI ƯU HÓA TUYẾN ĐA MỤC TIÊU (OpenFreeMap + GA)</span>
                    </div>
                    <h1 class="hero-title mb-3">
                        Khởi Tạo Lịch Trình Đà Nẵng Cá Nhân Hóa Bằng Thuật Toán AI
                    </h1>
                    <p class="hero-desc mb-0">
                        Ứng dụng mô hình tối ưu hóa không gian & thời gian thực: Giảm thiểu quãng đường di chuyển (qua bảng <u>ma_tran_khoang_cach</u>), cực đại hóa chỉ số thỏa mãn sở thích và cân đối chặt chẽ <strong>ngân sách dự kiến</strong> của du khách.
                    </p>
                </div>
                <div class="col-lg-4 mt-3 mt-lg-0">
                    <div class="d-flex flex-column gap-3 align-items-lg-end">
                        <div class="hero-stat-card">
                            <div class="stat-icon-circle pink-glow">
                                <i class="bx bx-atom"></i>
                            </div>
                            <div class="stat-text">
                                <div class="stat-label">MA TRẬN ĐIỂM ĐẾN</div>
                                <div class="stat-value">{{ danhSachDiaDiem.length }} POI Đà Nẵng</div>
                            </div>
                        </div>
                        <div class="hero-stat-card">
                            <div class="stat-icon-circle cyan-glow">
                                <i class="bx bx-trending-up"></i>
                            </div>
                            <div class="stat-text">
                                <div class="stat-label">CHẤT LƯỢNG LỘ TRÌNH</div>
                                <div class="stat-value cyan-text">{{ ketQuaToiUu ? (ketQuaToiUu.fitness_tong_the + '% Fit Score') : 'OpenFreeMap + GA' }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2. MAIN 2-COLUMN WORKSPACE -->
        <div class="row g-4 mt-1">
            <!-- LEFT COLUMN: 4 STEPS CONFIGURATION -->
            <div class="col-xl-8 col-lg-7">
                <!-- ================= BƯỚC 1: THỜI GIAN & ĐỐI TƯỢNG ================= -->
                <div class="step-card mb-4">
                    <div class="step-header d-flex align-items-center justify-content-between mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="step-num">1</div>
                            <h5 class="step-title mb-0">Thời Gian & Đối Tượng Chuyến Đi</h5>
                        </div>
                        <span class="step-badge-code">Bảng 'lich_trinh'</span>
                    </div>

                    <!-- Row 1: Dates & Duration -->
                    <div class="row g-3 mb-2">
                        <div class="col-md-4">
                            <label class="field-label mb-1">
                                <i class="bx bx-calendar text-danger me-1"></i>NGÀY KHỞI HÀNH
                            </label>
                            <div class="input-date-wrap">
                                <input type="date" class="form-control date-input" :class="{ 'is-invalid border-danger': !!loiNgayThang }" v-model="bieuMau.ngay_khoi_hanh" @change="khiDoiNgay">
                            </div>
                        </div>
                        <div class="col-md-4">
                            <label class="field-label mb-1">
                                <i class="bx bx-calendar text-danger me-1"></i>NGÀY KẾT THÚC
                            </label>
                            <div class="input-date-wrap">
                                <input type="date" class="form-control date-input" :class="{ 'is-invalid border-danger': !!loiNgayThang }" v-model="bieuMau.ngay_ket_thuc" @change="khiDoiNgay">
                            </div>
                        </div>
                        <div class="col-md-4">
                            <label class="field-label mb-1">
                                <i class="bx bx-time text-danger me-1"></i>TỔNG THỜI GIAN
                            </label>
                            <div class="duration-pill" :class="{ 'duration-pill-error': !!loiNgayThang && bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc }">
                                <i class="bx me-1" :class="(loiNgayThang && bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc) ? 'bx-error-circle' : (bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc ? 'bx-check-circle' : 'bx-calendar')"></i>{{ (loiNgayThang && bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc) ? 'Ngày không hợp lệ' : chuoiThoiLuong }}
                            </div>
                        </div>
                    </div>
                    <!-- Thông báo lỗi ngày đi / ngày kết thúc -->
                    <div v-if="loiNgayThang && bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc" class="alert alert-danger py-2 px-3 rounded-3 font-12 fw-semibold d-flex align-items-center gap-2 mb-4">
                        <i class="bx bx-error-circle font-18"></i>
                        <span>{{ loiNgayThang }}</span>
                    </div>
                    <div v-else class="mb-3"></div>

                    <!-- Row 2: Members / Group Type -->
                    <div class="mb-4">
                        <label class="field-label mb-2">
                            <i class="bx bx-group text-danger me-1"></i>SỐ LƯỢNG &amp; THÀNH VIÊN ĐI CÙNG
                        </label>
                        <div class="row g-2">
                            <div class="col-6 col-md-3" v-for="nhom in loaiNhomDi" :key="nhom.ma">
                                <div 
                                    class="selection-box group-box text-center" 
                                    :class="{ 'active': bieuMau.thanh_vien === nhom.ma }"
                                    @click="chonLoaiNhom(nhom)"
                                >
                                    <div class="selection-icon mb-1">
                                        <i :class="nhom.bieuTuong"></i>
                                    </div>
                                    <div class="selection-text">{{ nhom.nhan }}</div>
                                </div>
                            </div>
                        </div>

                        <!-- Khung sổ xuống khi chọn 'Khác' -->
                        <div v-if="bieuMau.thanh_vien === 'other'" class="other-group-drawer mt-3 p-3 rounded-3">
                            <div class="row g-3 align-items-center">
                                <div class="col-md-5">
                                    <label class="field-label mb-1">PHÂN LOẠI NHÓM CỤ THỂ</label>
                                    <select class="form-select form-select-sm" v-model="bieuMau.loai_nhom_khac" @change="khiDoiNhomKhac">
                                        <option value="family_kids">Gia đình có con nhỏ</option>
                                        <option value="large_group">Nhóm người / Đoàn riêng</option>
                                    </select>
                                </div>
                                <div class="col-6 col-md-3">
                                    <label class="field-label mb-1">NGƯỜI LỚN</label>
                                    <div class="input-group input-group-sm">
                                        <button type="button" class="btn btn-outline-secondary" @click="thayDoiSoNguoiLon(-1)">-</button>
                                        <input type="number" min="1" max="50" class="form-control text-center fw-bold" v-model.number="bieuMau.so_nguoi_lon" @input="gioiHanSoKhach">
                                        <button type="button" class="btn btn-outline-secondary" @click="thayDoiSoNguoiLon(1)">+</button>
                                    </div>
                                </div>
                                <div class="col-6 col-md-4">
                                    <label class="field-label mb-1">TRẺ EM</label>
                                    <div class="input-group input-group-sm">
                                        <button type="button" class="btn btn-outline-secondary" @click="thayDoiSoTreEm(-1)">-</button>
                                        <input type="number" min="0" max="30" class="form-control text-center fw-bold" v-model.number="bieuMau.so_tre_em" @input="gioiHanSoKhach">
                                        <button type="button" class="btn btn-outline-secondary" @click="thayDoiSoTreEm(1)">+</button>
                                    </div>
                                </div>
                            </div>
                            <div class="mt-2 font-12 fw-semibold text-primary">
                                <i class="bx bx-user-check me-1"></i>Tổng cộng: {{ tongSoKhach }} khách ({{ bieuMau.so_nguoi_lon }} người lớn, {{ bieuMau.so_tre_em }} trẻ em)
                            </div>
                        </div>
                    </div>

                    <!-- Row 3: Main Transport -->
                    <div>
                        <div class="d-flex align-items-center justify-content-between mb-2">
                            <label class="field-label mb-0">
                                <i class="bx bx-navigation text-danger me-1"></i>PHƯƠNG TIỆN DI CHUYỂN CHÍNH (ẢNH HƯỞNG VẬN TỐC BẢN ĐỒ OPENFREEMAP)
                            </label>
                            <span class="speed-hint">Hệ số vận tốc: {{ goiYVanToc }}</span>
                        </div>
                        <div class="row g-2">
                            <div class="col-md-4" v-for="phuongTien in loaiPhuongTien" :key="phuongTien.ma">
                                <div 
                                    class="selection-box transport-box d-flex align-items-center gap-3"
                                    :class="{ 'active': bieuMau.phuong_tien === phuongTien.ma }"
                                    @click="bieuMau.phuong_tien = phuongTien.ma"
                                >
                                    <div class="radio-indicator">
                                        <div class="radio-dot" v-if="bieuMau.phuong_tien === phuongTien.ma"></div>
                                    </div>
                                    <div class="transport-icon-box">
                                        <i :class="phuongTien.bieuTuong"></i>
                                    </div>
                                    <div class="transport-info">
                                        <div class="transport-title">{{ phuongTien.tieuDe }}</div>
                                        <div class="transport-sub">{{ phuongTien.moTa }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ================= BƯỚC 2: NGÂN SÁCH & NHỊP ĐỘ ================= -->
                <div class="step-card mb-4">
                    <div class="step-header d-flex align-items-center justify-content-between mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="step-num">2</div>
                            <h5 class="step-title mb-0">Ngân Sách & Nhịp Độ Lịch Trình</h5>
                        </div>
                        <span class="step-badge-code">Tham số ràng buộc hàm mục tiêu</span>
                    </div>

                    <!-- Budget slider có nấc (notches) -->
                    <div class="budget-section mb-4">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <div>
                                <div class="field-label mb-0">NGÂN SÁCH DỰ KIẾN / NGƯỜI</div>
                                <div class="field-sub">Vé tham quan, ăn uống đặc sản, dịch vụ vui chơi</div>
                            </div>
                            <div class="text-end">
                                <div class="budget-big-number">{{ dinhDangTienVND(bieuMau.ngan_sach) }}</div>
                                <div class="budget-tier-tag">{{ nhanMucNganSach }}</div>
                            </div>
                        </div>
                        
                        <div class="stepped-slider-container my-3">
                            <div class="slider-track-wrap">
                                <input 
                                    type="range" 
                                    class="custom-stepped-slider" 
                                    min="1000000" 
                                    max="15000000" 
                                    step="500000" 
                                    v-model.number="bieuMau.ngan_sach"
                                    :style="{ background: nenThanhTruotNganSach }"
                                    list="budget-notches"
                                >
                                <datalist id="budget-notches">
                                    <option v-for="moc in mocNganSach" :key="moc.giaTri" :value="moc.giaTri"></option>
                                </datalist>

                                <!-- Các vạch nấc tròn (notch marks) có thể click trực tiếp, kéo tới đâu sáng tới đó -->
                                <div class="slider-notch-marks">
                                    <div 
                                        v-for="moc in mocNganSach" 
                                        :key="moc.giaTri" 
                                        class="notch-item"
                                        :class="{ 
                                            'active': Number(bieuMau.ngan_sach) >= moc.giaTri, 
                                            'current': Number(bieuMau.ngan_sach) === moc.giaTri 
                                        }"
                                        :style="{ left: ((moc.giaTri - 1000000) / 14000000 * 100) + '%' }"
                                        @click="bieuMau.ngan_sach = moc.giaTri"
                                        :title="moc.nhan + ' (' + moc.phanKhuc + ')'"
                                    >
                                        <div class="notch-pin"></div>
                                        <span class="notch-label">{{ moc.nhan }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="d-flex justify-content-between slider-labels mt-4 pt-2">
                            <span>Tiết kiệm (1.000.000đ)</span>
                            <span class="fw-bold text-dark">Tiêu chuẩn (5.000.000đ)</span>
                            <span>Sang trọng (15.000.000đ)</span>
                        </div>
                    </div>

                    <!-- Pace selection -->
                    <div>
                        <label class="field-label mb-2">
                            <i class="bx bx-pulse text-danger me-1"></i>NHỊP ĐỘ THAM QUAN (MẬT ĐỘ POI PHÂN BỔ TRONG NGÀY)
                        </label>
                        <div class="row g-2">
                            <div class="col-md-4" v-for="nhipDo in nhipDoChuyenDi" :key="nhipDo.ma">
                                <div 
                                    class="selection-box pace-box"
                                    :class="{ 'active': bieuMau.nhip_do === nhipDo.ma }"
                                    @click="bieuMau.nhip_do = nhipDo.ma"
                                >
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <span class="pace-name">{{ nhipDo.ten }}</span>
                                        <span class="pace-density-pill" :class="{ 'active-pill': bieuMau.nhip_do === nhipDo.ma }">{{ nhipDo.matDo }}</span>
                                    </div>
                                    <p class="pace-desc mb-0">{{ nhipDo.moTa }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ================= BƯỚC 3: TRỌNG SỐ SỞ THÍCH ================= -->
                <div class="step-card mb-4">
                    <div class="step-header d-flex align-items-center justify-content-between mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="step-num">3</div>
                            <h5 class="step-title mb-0">Trọng Số Sở Thích Du Khách ('the_so_thich')</h5>
                        </div>
                        <span class="badge-rec-pink">
                            <i class="bx bx-check-square me-1"></i>Đã chọn {{ danhSachIdSoThich.length }}/{{ danhSachSoThich.length }} thẻ
                        </span>
                    </div>
                    <p class="field-sub mb-3">
                        Chọn các danh mục sở thích ưu tiên từ cơ sở dữ liệu hệ thống để thuật toán tính điểm tương đồng cho lộ trình của bạn:
                    </p>

                    <div v-if="dangTaiKhoiTao" class="text-muted font-12 py-2">
                        <span class="spinner-border spinner-border-sm me-2"></span>Đang tải danh sách thẻ sở thích từ cơ sở dữ liệu...
                    </div>
                    <div v-else class="d-flex flex-wrap gap-2">
                        <button 
                            v-for="the in danhSachSoThich" 
                            :key="the.ma"
                            type="button" 
                            class="pref-chip"
                            :class="[the.lopMau, { 'selected': daChonSoThich(the.ma) }]"
                            @click="batTatSoThich(the.ma)"
                        >
                            <span class="chip-text">{{ the.nhan }}</span>
                            <i :class="daChonSoThich(the.ma) ? 'bx bx-check-circle chip-icon' : 'bx bx-plus chip-icon'"></i>
                        </button>
                    </div>
                </div>

                <!-- ================= BƯỚC 4: CHỌN ĐỊA ĐIỂM MUỐN ĐI & BẢN ĐỒ THỰC TẾ ================= -->
                <div class="step-card mb-4">
                    <div class="step-header d-flex align-items-center justify-content-between mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="step-num">4</div>
                            <h5 class="step-title mb-0">Địa Điểm Muốn Đi &amp; Bản Đồ Đà Nẵng</h5>
                        </div>
                    </div>

                    <p class="field-sub mb-3">
                        Tìm và chọn địa điểm bạn muốn ghé thăm từ dữ liệu hệ thống (chọn xong <strong>Địa điểm 1</strong> sẽ tự động mở ô chọn <strong>Địa điểm 2</strong>...):
                    </p>

                    <div class="d-flex flex-column gap-2 mb-3">
                        <div v-for="(oChon, chiSo) in danhSachOChonDiaDiem" :key="chiSo" class="poi-cascade-row position-relative">
                            <label class="field-label mb-1 d-flex align-items-center justify-content-between">
                                <span>
                                    <i class="bx bx-map-pin text-danger me-1"></i>ĐỊA ĐIỂM MUỐN ĐI {{ chiSo + 1 }}
                                </span>
                                <span v-if="oChon.ma_dia_diem" class="text-primary font-11 fw-bold">
                                    <i class="bx bx-check-circle me-1"></i>Đã chọn
                                </span>
                            </label>
                            <div class="input-group">
                                <span class="input-group-text bg-light border-end-0 fw-bold text-primary font-12">#{{ chiSo + 1 }}</span>
                                <input
                                    type="text"
                                    class="form-control border-start-0"
                                    v-model="oChon.tuKhoaTim"
                                    :placeholder="`Nhập tên hoặc địa chỉ để tìm lọc Địa điểm ${chiSo + 1} trong hệ thống...`"
                                    @focus="oChon.dangMo = true"
                                    @input="khiNhapTimDiaDiem(chiSo)"
                                    @blur="dongDanhSachGoiYTre(chiSo)"
                                />
                                <button v-if="oChon.ma_dia_diem || danhSachOChonDiaDiem.length > 1" type="button"
                                    class="btn btn-outline-secondary"
                                    @click="xoaOChonDiaDiem(chiSo)"
                                    title="Xóa địa điểm này">
                                    <i class="bx bx-x font-18"></i>
                                </button>
                            </div>

                            <!-- Dropdown gợi ý lọc từ Database -->
                            <div v-if="oChon.dangMo" class="poi-search-dropdown shadow-lg rounded-3 bg-white border mt-1">
                                <div v-if="locDiaDiemChoO(chiSo).length === 0" class="p-3 text-muted font-12 text-center">
                                    Không tìm thấy địa điểm phù hợp trong hệ thống
                                </div>
                                <button
                                    v-for="diaDiem in locDiaDiemChoO(chiSo)"
                                    :key="diaDiem.ma_dia_diem"
                                    type="button"
                                    class="poi-dropdown-item w-100 text-start border-0 bg-transparent px-3 py-2 d-flex align-items-center justify-content-between gap-2"
                                    @mousedown.prevent="chonDiaDiemChoO(chiSo, diaDiem)"
                                >
                                    <div class="min-w-0">
                                        <div class="fw-bold font-13 text-dark text-truncate">{{ diaDiem.ten_dia_diem }}</div>
                                        <div class="font-11 text-muted text-truncate">{{ diaDiem.dia_chi || 'Đà Nẵng' }}</div>
                                    </div>
                                    <span class="badge bg-light text-primary border font-10 flex-shrink-0">
                                        {{ diaDiem.gia_tham_khao > 0 ? dinhDangTienVND(diaDiem.gia_tham_khao) : 'Miễn phí' }}
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Real Leaflet OpenFreeMap Preview & Route -->
                    <div class="ofm-map-preview-card">
                        <div class="map-visual-box" style="height: 310px;">
                            <div id="clientPlannerMap" style="width: 100%; height: 100%; z-index: 1;"></div>
                            <!-- Bottom Map Anchor Bar -->
                            <div class="map-anchor-bar" style="z-index: 1000;">
                                <i class="bx bx-navigation font-16 text-gold"></i>
                                <span v-if="danhSachDoiTuongDiaDiemChon.length > 0">
                                    Đã ghim <strong>{{ danhSachDoiTuongDiaDiemChon.length }} địa điểm muốn đi</strong> trên bản đồ (Điểm 1: {{ danhSachDoiTuongDiaDiemChon[0].ten_dia_diem }})
                                </span>
                                <span v-else>
                                    Bản đồ Đà Nẵng thực tế — Chọn địa điểm muốn đi phía trên để ghim tọa độ
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ================= BOTTOM ACTION BAR ================= -->
                <div class="d-flex flex-wrap align-items-center gap-3 mt-4 mb-4">
                    <button 
                        type="button" 
                        class="btn-run-algorithm flex-grow-1" 
                        @click="chayThuatToanToiUu" 
                        :disabled="dangChayThuatToan || !!loiNgayThang"
                    >
                        <i v-if="!dangChayThuatToan" class="bx bx-rocket font-20 me-2"></i>
                        <span v-else class="spinner-border spinner-border-sm me-2" role="status"></span>
                        <span>{{ dangChayThuatToan ? 'ĐANG TỐI ƯU HÓA LỘ TRÌNH (OPENFREEMAP + GA)...' : 'CHẠY THUẬT TOÁN TỐI ƯU (OPENFREEMAP + GA)' }}</span>
                    </button>

                    <button
                        type="button"
                        class="btn btn-outline-primary rounded-pill px-4 py-2 fw-bold d-inline-flex align-items-center gap-2"
                        style="min-height: 48px;"
                        @click="goiYDiaDiemVaTourAi(false)"
                        :disabled="dangGoiYAi || !!loiNgayThang"
                    >
                        <span v-if="dangGoiYAi" class="spinner-border spinner-border-sm" role="status"></span>
                        <i v-else class="bx bx-sparkles font-18"></i>
                        <span>{{ dangGoiYAi ? 'AI ĐANG PHÂN TÍCH...' : 'Gợi Ý Địa Điểm & Tour AI' }}</span>
                    </button>

                    <button type="button" class="btn-save-preset" @click="apDungCauHinhMau">
                        <i class="bx bx-bookmark font-18 me-1"></i>
                        <span>Áp Dụng Cấu Hình Đã Lưu</span>
                    </button>
                </div>
            </div>

            <!-- RIGHT COLUMN: SIMULATION, SAMPLES, WEATHER -->
            <div class="col-xl-4 col-lg-5">
                <!-- ================= CARD 1: TRẠNG THÁI & KẾT QUẢ TỐI ƯU HÓA LỘ TRÌNH ================= -->
                <div class="side-card mb-4">
                    <div class="d-flex align-items-center justify-content-between mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <span class="dot-status-green"></span>
                            <span class="engine-ready-text">{{ dangChayThuatToan ? 'ĐANG TÍNH TOÁN...' : (ketQuaToiUu ? 'ĐÃ TỐI ƯU XONG' : 'ĐÀ NẴNG AI ENGINE READY') }}</span>
                        </div>
                    </div>

                    <h5 class="side-card-title mb-4">Tối Ưu Hóa Lộ Trình AI</h5>

                    <!-- Big Doughnut Gauge (Chỉ hiển thị % thật sau khi chạy) -->
                    <div class="gauge-center-wrapper">
                        <div class="radial-gauge-container" :style="{ background: mauNenDongHoDo }">
                            <div class="gauge-inner-circle">
                                <div class="gauge-number" :class="{ 'text-muted': !ketQuaToiUu }">
                                    {{ ketQuaToiUu ? (ketQuaToiUu.fitness_tong_the + '%') : (dangChayThuatToan ? '...' : '--') }}
                                </div>
                                <div class="gauge-label">{{ ketQuaToiUu ? 'ĐỘ PHÙ HỢP' : (dangChayThuatToan ? 'ĐANG TỐI ƯU' : 'CHƯA CHẠY') }}</div>
                            </div>
                        </div>
                    </div>

                    <div class="d-flex justify-content-center gap-4 my-3 gauge-sub-metrics">
                        <div class="d-flex align-items-center gap-1 font-12">
                            <span class="dot-stat pink-bg"></span>
                            <span class="text-muted">Điểm dừng</span>
                            <strong class="text-dark">{{ ketQuaToiUu ? (ketQuaToiUu.tong_so_diem + ' điểm') : (danhSachIdDiaDiemChon.length > 0 ? (danhSachIdDiaDiemChon.length + ' đã chọn') : '--') }}</strong>
                        </div>
                        <div class="d-flex align-items-center gap-1 font-12">
                            <span class="dot-stat cyan-bg"></span>
                            <span class="text-muted">Thời gian giải</span>
                            <strong class="text-dark">{{ ketQuaToiUu ? (ketQuaToiUu.thoi_gian_tinh_ms + 'ms') : '--' }}</strong>
                        </div>
                    </div>

                    <hr class="divider-subtle my-3">

                    <!-- Checklist Pipeline (Phản ánh đúng trạng thái thực tế) -->
                    <div class="pipeline-checklist">
                        <div class="pipeline-title mb-2">TIẾN TRÌNH XỬ LÝ DỮ LIỆU:</div>
                        <div class="pipeline-item" :class="(danhSachIdSoThich.length > 0 || danhSachIdDiaDiemChon.length > 0 || !!ketQuaToiUu) ? 'done' : 'pending'">
                            <i class="bx" :class="(danhSachIdSoThich.length > 0 || danhSachIdDiaDiemChon.length > 0 || !!ketQuaToiUu) ? 'bx-check-circle' : 'bx-radio-circle'"></i>
                            <span>Chọn sở thích (<u>the_so_thich</u>) &amp; điểm muốn đi</span>
                        </div>
                        <div class="pipeline-item" :class="ketQuaToiUu ? 'done' : 'pending'">
                            <i class="bx" :class="ketQuaToiUu ? 'bx-check-circle' : 'bx-radio-circle'"></i>
                            <span>Truy vấn ma trận khoảng cách <u>Bản đồ OpenFreeMap</u></span>
                        </div>
                        <div class="pipeline-item" :class="ketQuaToiUu ? 'done' : 'pending'">
                            <i class="bx" :class="ketQuaToiUu ? 'bx-check-circle' : 'bx-radio-circle'"></i>
                            <span>Phân bổ khung giờ mở cửa &amp; nhịp độ</span>
                        </div>
                        <div class="pipeline-item" :class="ketQuaToiUu ? 'done' : 'pending'">
                            <i class="bx" :class="ketQuaToiUu ? 'bx-check-circle' : 'bx-radio-circle'"></i>
                            <span>Xuất kết quả lộ trình tối ưu</span>
                        </div>
                    </div>
                </div>

                <!-- ================= CARD 2: TÓM TẮT LỘ TRÌNH THEO NGÀY (CHỈ HIỆN SAU KHI CHẠY) ================= -->
                <div class="side-card mb-4">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bx bx-time-five text-purple font-16"></i>
                            <span class="sample-label">TÓM TẮT LỘ TRÌNH THEO NGÀY</span>
                        </div>
                        <span class="badge-hot-pink">{{ ketQuaToiUu ? chuoiThoiLuong : 'Chờ chạy' }}</span>
                    </div>

                    <div v-if="!ketQuaToiUu" class="text-center py-4 px-2 rounded-3 bg-light border border-dashed">
                        <i class="bx bx-map-alt font-28 text-muted mb-2 d-block"></i>
                        <div class="fw-bold font-13 text-dark mb-1">Chưa có lộ trình được tạo</div>
                        <p class="font-12 text-muted mb-0">
                            Hãy chọn thời gian, ngân sách, sở thích, địa điểm muốn đi và bấm <strong>Chạy Thuật Toán Tối Ưu</strong> để xem tóm tắt lộ trình từng ngày tại đây.
                        </p>
                    </div>

                    <template v-else>
                        <h6 class="sample-tour-title mb-1">
                            Hành Trình Đà Nẵng ({{ chuoiThoiLuong }} • {{ tongSoKhach }} khách)
                        </h6>
                        <p class="sample-tour-desc mb-3">
                            Dự toán vé tham quan: <strong>{{ ketQuaToiUu.tong_chi_phi_format }} đ</strong> (Ngân sách {{ dinhDangTienVND(bieuMau.ngan_sach) }}).
                        </p>

                        <div class="day-segments-list mb-3">
                            <div class="day-segment-row" v-for="nhomNgay in tomTatTheoNgay" :key="nhomNgay.ngay">
                                <span class="segment-text text-truncate" :title="nhomNgay.tenCacDiem">
                                    <strong>{{ nhomNgay.ngay }}:</strong> {{ nhomNgay.tenCacDiem }}
                                </span>
                                <span class="poi-counter-badge">{{ nhomNgay.soDiem }} POI</span>
                            </div>
                        </div>

                        <button type="button" class="btn-load-sample-wizard" @click="cuonXuongKetQua">
                            <i class="bx bx-down-arrow-alt me-1 font-16"></i>
                            <span>Xem &amp; Lưu Lịch Trình Chi Tiết</span>
                        </button>
                    </template>
                </div>

                <!-- ================= CARD 3: THỜI TIẾT ĐÀ NẴNG ================= -->
                <div class="weather-widget-card">
                    <div class="d-flex align-items-center gap-3">
                        <div class="weather-sun-icon">
                            <i class="bx bx-sun"></i>
                        </div>
                        <div>
                            <div class="weather-headline">Thời Tiết Đà Nẵng: {{ thongTinThoiTiet.nhietDo }}°C - {{ thongTinThoiTiet.nhan }}</div>
                            <div class="weather-sub">{{ thongTinThoiTiet.moTaPhu }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= KHU VỰC HIỂN THỊ GỢI Ý ĐỊA ĐIỂM & TOUR TỪ AI ================= -->
        <div ref="khungGoiYAi" class="ai-recommendations-wrapper mt-4" v-if="dangGoiYAi || goiYAiKetQua">
            <!-- Loading State -->
            <div v-if="dangGoiYAi" class="ai-loading-box text-center">
                <div class="ai-spinner-container mx-auto mb-3">
                    <div class="ai-pulse-wave"></div>
                    <div class="ai-pulse-core">
                        <i class="bx bx-bot"></i>
                    </div>
                </div>
                <h5 class="fw-bold text-navy mb-2">Trợ Lý AI SmartTrip Đang Phân Tích Dữ Liệu...</h5>
                <p class="text-muted max-w-600 mx-auto mb-0 font-13">
                    Đang đối chiếu ngân sách, sở thích và thời gian chuyến đi của bạn với danh sách địa điểm &amp; tour thực tế trong Database để đề xuất lựa chọn tối ưu nhất.
                </p>
            </div>

            <!-- AI Results -->
            <div v-else-if="goiYAiKetQua">
                <!-- AI Dashboard Hero -->
                <div class="ai-dashboard-hero p-4 p-lg-5 text-white">
                    <div class="row align-items-center g-4">
                        <div class="col-lg-8">
                            <div class="d-inline-flex align-items-center gap-2 hero-tag-pill mb-3">
                                <i class="bx bx-sparkles text-warning font-16"></i>
                                <span>PHÂN TÍCH &amp; GỢI Ý TỪ AI ({{ goiYAiModel || 'SmartTrip AI' }})</span>
                            </div>
                            <h3 class="text-white fw-bold mb-2">
                                Đề Xuất Địa Điểm &amp; Tour Phù Hợp Cho Chuyến Đi {{ chuoiThoiLuong }}
                            </h3>
                            <p class="hero-overview-text mb-3">
                                {{ goiYAiKetQua.tong_quan }}
                            </p>
                            <div v-if="goiYAiKetQua.loi_khuyen_ai && goiYAiKetQua.loi_khuyen_ai.length" class="ai-tips-card">
                                <div class="tips-header fw-bold mb-2 d-flex align-items-center gap-2">
                                    <i class="bx bx-bulb font-18"></i>
                                    <span>Lời Khuyên Cá Nhân Hóa Từ AI</span>
                                </div>
                                <ul class="tips-list mb-0 ps-3">
                                    <li v-for="(khuyen, i) in goiYAiKetQua.loi_khuyen_ai" :key="i">{{ khuyen }}</li>
                                </ul>
                            </div>
                        </div>
                        <div class="col-lg-4">
                            <div class="stat-glass-card">
                                <div class="stat-glass-icon"><i class="bx bx-map-pin"></i></div>
                                <div>
                                    <div class="stat-glass-label">ĐỊA ĐIỂM AI ĐỀ XUẤT</div>
                                    <div class="stat-glass-val">{{ (goiYAiKetQua.diem_den_de_xuat || []).length }} điểm nổi bật</div>
                                </div>
                            </div>
                            <div class="stat-glass-card">
                                <div class="stat-glass-icon"><i class="bx bx-briefcase-alt-2"></i></div>
                                <div>
                                    <div class="stat-glass-label">TOUR TRONG HỆ THỐNG</div>
                                    <div class="stat-glass-val">{{ (goiYAiKetQua.db_tours || []).length }} tour khớp ngân sách</div>
                                </div>
                            </div>
                            <div class="stat-glass-card mb-0">
                                <div class="stat-glass-icon"><i class="bx bx-wallet"></i></div>
                                <div>
                                    <div class="stat-glass-label">NGÂN SÁCH DỰ KIẾN</div>
                                    <div class="stat-glass-val">{{ dinhDangTienVND(bieuMau.ngan_sach) }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Content Sections -->
                <div class="p-4 p-lg-5 d-flex flex-column gap-4">
                    <!-- 1. Địa điểm AI đề xuất -->
                    <div v-if="goiYAiKetQua.diem_den_de_xuat && goiYAiKetQua.diem_den_de_xuat.length">
                        <div class="d-flex align-items-center gap-2 mb-3">
                            <div class="section-icon-badge"><i class="bx bx-compass"></i></div>
                            <div>
                                <h5 class="section-title mb-0">Địa Điểm Tham Quan AI Gợi Ý</h5>
                                <div class="section-sub">Lựa chọn dựa trên sở thích, nhịp độ và thời gian chuyến đi của bạn</div>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-md-4" v-for="(diem, idx) in goiYAiKetQua.diem_den_de_xuat" :key="idx">
                                <div class="ai-poi-card h-100 d-flex flex-column">
                                    <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
                                        <span class="poi-idx-badge">Gợi ý #{{ idx + 1 }}</span>
                                        <span v-if="diem.thoi_diem_ly_tuong" class="poi-time-pill">
                                            <i class="bx bx-time-five me-1"></i>{{ diem.thoi_diem_ly_tuong }}
                                        </span>
                                    </div>
                                    <h6 class="poi-card-title mb-1">{{ diem.ten }}</h6>
                                    <div v-if="diem.dia_chi" class="font-11 text-muted mb-2">
                                        <i class="bx bx-map-pin text-teal me-1"></i>{{ diem.dia_chi }}
                                    </div>
                                    <p class="poi-reason-text mb-3 flex-grow-1">{{ diem.ly_do }}</p>
                                    <div class="d-flex align-items-center justify-content-between pt-2 border-top gap-2 flex-wrap">
                                        <span class="font-12 fw-bold text-primary">{{ diem.chi_phi_du_kien || 'Theo vé niêm yết' }}</span>
                                        <div class="d-flex align-items-center gap-1">
                                            <button
                                                type="button"
                                                class="btn btn-sm btn-outline-primary rounded-pill px-2 py-1 font-11 fw-semibold"
                                                @click="themDiaDiemTuGoiY(diem)"
                                                title="Thêm vào danh sách điểm muốn đi ở Bước 4"
                                            >
                                                <i class="bx bx-plus me-1"></i>Chọn điểm
                                            </button>
                                            <router-link
                                                v-if="diem.ma_dia_diem"
                                                :to="`/client/chi-tiet-danh-gia?id=${diem.ma_dia_diem}`"
                                                class="btn btn-sm btn-light border rounded-pill px-2 py-1 font-11 fw-semibold text-decoration-none"
                                            >
                                                Chi tiết
                                            </router-link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 2. Tour du lịch phù hợp từ Database -->
                    <div v-if="(goiYAiKetQua.db_tours && goiYAiKetQua.db_tours.length) || (goiYAiKetQua.tour_phu_hop && goiYAiKetQua.tour_phu_hop.length)">
                        <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <div class="section-icon-badge"><i class="bx bx-package"></i></div>
                                <div>
                                    <h5 class="section-title mb-0">Tour Du Lịch Đề Xuất Từ Cơ Sở Dữ Liệu</h5>
                                    <div class="section-sub">Các gói tour đang mở bán phù hợp với ngân sách {{ dinhDangTienVND(bieuMau.ngan_sach) }}</div>
                                </div>
                            </div>
                            <router-link to="/client/danh-muc-tour" class="font-12 fw-bold text-primary text-decoration-none">
                                Xem tất cả tour <i class="bx bx-right-arrow-alt"></i>
                            </router-link>
                        </div>

                        <div v-if="goiYAiKetQua.tour_phu_hop && goiYAiKetQua.tour_phu_hop.length" class="p-3 rounded-3 bg-light border mb-3 font-12">
                            <div class="fw-bold text-navy mb-1"><i class="bx bx-analyse text-primary me-1"></i>Đánh giá tour phù hợp từ AI:</div>
                            <div v-for="(tp, ti) in goiYAiKetQua.tour_phu_hop" :key="ti" class="text-secondary">
                                • <strong>{{ tp.ten_tour }}</strong> ({{ tp.gia }}) — {{ tp.ly_do }}
                            </div>
                        </div>

                        <div class="row g-3" v-if="goiYAiKetQua.db_tours && goiYAiKetQua.db_tours.length">
                            <div class="col-md-6 col-lg-3" v-for="t in goiYAiKetQua.db_tours" :key="t.ma_tour || t.id">
                                <div class="db-tour-card h-100">
                                    <div class="tour-img-wrap">
                                        <img :src="t.hinh_anh || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b'" :alt="t.ten_tour" class="tour-cover-img">
                                        <span class="tour-days-badge">{{ t.so_ngay || 1 }} Ngày</span>
                                    </div>
                                    <div class="p-3 d-flex flex-column flex-grow-1">
                                        <h6 class="db-tour-title line-clamp-2 mb-2">{{ t.ten_tour }}</h6>
                                        <p class="font-12 text-muted line-clamp-2 mb-3 flex-grow-1">{{ t.mo_ta }}</p>
                                        <div class="d-flex align-items-center justify-content-between pt-2 border-top gap-2">
                                            <span class="db-tour-price">{{ dinhDangTienVND(t.gia_tour) }}</span>
                                            <router-link
                                                :to="`/client/don-dat-thanh-toan?tour_id=${t.ma_tour || t.id}`"
                                                class="btn btn-sm btn-primary rounded-pill px-3 font-11 fw-bold text-decoration-none"
                                            >
                                                Đặt Tour
                                            </router-link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 3. Phân bổ ngân sách AI gợi ý -->
                    <div v-if="goiYAiKetQua.phan_bo_ngan_sach">
                        <div class="d-flex align-items-center gap-2 mb-3">
                            <div class="section-icon-badge"><i class="bx bx-pie-chart-alt-2"></i></div>
                            <div>
                                <h5 class="section-title mb-0">Phân Bổ Ngân Sách Đề Xuất</h5>
                                <div class="section-sub">Dự trù chi tiêu hợp lý cho toàn bộ chuyến đi</div>
                            </div>
                        </div>
                        <div class="row g-3">
                            <div class="col-6 col-md-4 col-xl" v-for="(muc, khoa) in goiYAiKetQua.phan_bo_ngan_sach" :key="khoa">
                                <div class="budget-cat-card h-100">
                                    <div class="cat-icon-wrap" :class="khoa === 'an_uong' ? 'cat-food' : (khoa === 've_tham_quan' ? 'cat-ticket' : (khoa === 'luu_tru' ? 'cat-hotel' : 'cat-transport'))">
                                        <i class="bx" :class="khoa === 'an_uong' ? 'bx-restaurant' : (khoa === 've_tham_quan' ? 'bx-purchase-tag' : (khoa === 'luu_tru' ? 'bx-hotel' : 'bx-trip'))"></i>
                                    </div>
                                    <div class="cat-label text-uppercase">
                                        {{ khoa === 'an_uong' ? 'Ăn uống' : (khoa === 've_tham_quan' ? 'Vé tham quan' : (khoa === 'luu_tru' ? 'Lưu trú' : (khoa === 'di_chuyen' ? 'Di chuyển' : 'Dự phòng'))) }}
                                        ({{ muc.phan_tram }}%)
                                    </div>
                                    <div class="cat-val">{{ muc.so_tien }}</div>
                                    <div class="cat-desc">{{ muc.ghi_chu }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= LOADING TRẠNG THÁI CHẠY THUẬT TOÁN ================= -->
        <div ref="khungTaiThuatToan" class="optimal-loading-box mt-4 p-5 rounded-4 bg-white text-center shadow-sm border" v-if="dangChayThuatToan">
            <div class="spinner-border text-primary mb-3" style="width: 3rem; height: 3rem;" role="status"></div>
            <h4 class="fw-bold text-navy mb-2">Đang Chạy Thuật Toán Tối Ưu (OpenFreeMap + GA)...</h4>
            <p class="text-muted max-w-600 mx-auto mb-3 font-13">
                Hệ thống đang truy vấn ma trận khoảng cách bản đồ OpenFreeMap, giải bài toán Pareto đa mục tiêu cân bằng giữa sở thích, thời gian, thời tiết và ngân sách dự kiến của bạn.
            </p>
            <div class="d-flex align-items-center justify-content-center gap-2 flex-wrap">
                <span class="badge bg-light text-primary border px-3 py-2 rounded-pill font-12"><i class="bx bx-check me-1"></i>Truy vấn OpenFreeMap</span>
                <span class="badge bg-light text-success border px-3 py-2 rounded-pill font-12"><i class="bx bx-check me-1"></i>Quần thể Genetic Algorithm</span>
                <span class="badge bg-light text-warning border px-3 py-2 rounded-pill font-12"><i class="bx bx-check me-1"></i>Phân bổ nhịp độ theo ngày</span>
            </div>
        </div>

        <!-- ================= KẾT QUẢ SINH LỊCH TRÌNH TỐI ƯU OPENFREEMAP + GA (SINH TRỰC TIẾP TRÊN TRANG NÀY) ================= -->
        <div ref="khungKetQuaToiUu" class="optimal-result-wrapper mt-4 pt-2" v-if="ketQuaToiUu && !dangChayThuatToan">
            <!-- TOP HERO SUMMARY CARD -->
            <div class="optimal-hero-card p-4 p-lg-5 text-white rounded-4 shadow-sm mb-4">
                <div class="row align-items-center g-4">
                    <div class="col-lg-7">
                        <div class="d-inline-flex align-items-center gap-2 hero-tag-pill mb-3">
                            <i class="bx bx-check-shield text-teal font-16"></i>
                            <span>TỐI ƯU OPENFREEMAP + GA HOÀN TẤT ({{ ketQuaToiUu.thoi_gian_tinh_ms }}ms)</span>
                        </div>
                        <h2 class="text-white fw-bold mb-2">
                            Lộ Trình Du Lịch Đà Nẵng {{ ketQuaToiUu.so_ngay }} Ngày ({{ tongSoKhach }} Khách)
                        </h2>
                        <p class="hero-overview-text mb-3" style="color: #CBD5E1; font-size: 14px;">
                            Khởi hành từ <strong>{{ ketQuaToiUu.diem_xuat_phat?.ten_dia_diem || 'Trung tâm Đà Nẵng' }}</strong>. Lộ trình gồm <strong>{{ ketQuaToiUu.tong_so_diem }} điểm dừng</strong> từ Database hệ thống, được tối ưu hóa thứ tự ghé thăm bằng thuật toán di truyền Genetic Algorithm kết hợp ma trận thời gian thực Valhalla.
                        </p>
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <span class="badge rounded-pill px-3 py-2 font-12" style="background: rgba(255, 255, 255, 0.15); border: 1px solid rgba(255, 255, 255, 0.2);">
                                <i class="bx bx-navigation text-gold me-1"></i>Vận tốc: {{ goiYVanToc }}
                            </span>
                            <span class="badge rounded-pill px-3 py-2 font-12" style="background: rgba(255, 255, 255, 0.15); border: 1px solid rgba(255, 255, 255, 0.2);">
                                <i class="bx bx-pulse text-gold me-1"></i>Nhịp độ: {{ bieuMau.nhip_do === 'thong_tha' ? 'Thong thả' : (bieuMau.nhip_do === 'day_dac' ? 'Dày đặc' : 'Vừa phải') }}
                            </span>
                            <span v-if="ketQuaToiUu.thoi_tiet_ap_dung" class="badge rounded-pill px-3 py-2 font-12" style="background: rgba(255, 255, 255, 0.15); border: 1px solid rgba(255, 255, 255, 0.2);">
                                <i class="bx bx-sun text-warning me-1"></i>{{ ketQuaToiUu.thoi_tiet_ap_dung.nhiet_do }}°C - {{ ketQuaToiUu.thoi_tiet_ap_dung.trang_thai }}
                            </span>
                        </div>
                    </div>

                    <div class="col-lg-5">
                        <div class="row g-3">
                            <div class="col-6">
                                <div class="metric-glass-box text-center p-3 rounded-3">
                                    <div class="font-11 text-uppercase text-muted-light mb-1">ĐỘ PHÙ HỢP AI</div>
                                    <div class="font-26 fw-bold text-gold">{{ ketQuaToiUu.fitness_tong_the }}%</div>
                                    <div class="font-10 text-muted-light mt-1">Hàm mục tiêu Pareto</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="metric-glass-box text-center p-3 rounded-3">
                                    <div class="font-11 text-uppercase text-muted-light mb-1">DỰ TOÁN VÉ</div>
                                    <div class="font-22 fw-bold text-white">{{ ketQuaToiUu.tong_chi_phi_format }} đ</div>
                                    <div class="font-10 text-muted-light mt-1">Cho {{ tongSoKhach }} khách</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="metric-glass-box text-center p-3 rounded-3">
                                    <div class="font-11 text-uppercase text-muted-light mb-1">TỔNG ĐIỂM DỪNG</div>
                                    <div class="font-22 fw-bold text-teal">{{ ketQuaToiUu.tong_so_diem }} POI</div>
                                    <div class="font-10 text-muted-light mt-1">Từ Database hệ thống</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="metric-glass-box text-center p-3 rounded-3">
                                    <div class="font-11 text-uppercase text-muted-light mb-1">NGÂN SÁCH ĐẶT RA</div>
                                    <div class="font-18 fw-bold text-white">{{ dinhDangTienVND(bieuMau.ngan_sach) }}</div>
                                    <div class="font-10 mt-1" :class="ketQuaToiUu.trong_ngan_sach ? 'text-teal' : 'text-warning'">
                                        {{ ketQuaToiUu.trong_ngan_sach ? '✓ Nằm trong ngân sách' : '⚠ Vượt ngân sách' }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- CHỖ NGHỈ NGƠI AI ĐỀ XUẤT TỪ DATABASE -->
            <div v-if="khachSanHienTai" class="hotel-recommend-card p-4 rounded-4 bg-white border shadow-sm mb-4">
                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="section-icon-badge" style="background: #F3E8FF; color: #7E22CE;"><i class="bx bx-hotel"></i></div>
                        <div>
                            <h5 class="fw-bold mb-0 text-navy">Chỗ Nghỉ Ngơi &amp; Lưu Trú Tối Ưu Tọa Độ</h5>
                            <span class="text-muted font-12">Khách sạn đề xuất gần tâm cụm điểm tham quan và phù hợp ngân sách từ Database</span>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <span v-if="khachSanHienTai.khoang_cach_km !== undefined" class="badge rounded-pill px-3 py-2 font-12 fw-semibold" style="background: #E0F2FE; color: #0369A1;">
                            <i class="bx bx-navigation me-1"></i>Cách cụm tham quan ~{{ khachSanHienTai.khoang_cach_km }} km
                        </span>
                        <span class="badge rounded-pill px-3 py-2 font-12 fw-bold" style="background: #EDE9FE; color: #6D28D9;">
                            Độ phù hợp: {{ khachSanHienTai.fitness_score }}%
                        </span>
                    </div>
                </div>
                <div class="row align-items-center g-3">
                    <div class="col-md-3">
                        <img :src="khachSanHienTai.hinh_anh" :alt="khachSanHienTai.ten_khach_san" class="rounded-3 w-100 object-fit-cover shadow-sm" style="height: 132px;">
                    </div>
                    <div class="col-md-5">
                        <h6 class="fw-bold font-16 text-dark mb-1">{{ khachSanHienTai.ten_khach_san }}</h6>
                        <div class="font-12 text-muted mb-2">
                            <i class="bx bx-map-pin text-danger me-1"></i>{{ khachSanHienTai.dia_chi }}
                        </div>
                        <p class="font-12 text-secondary mb-2">
                            <i class="bx bx-info-circle text-primary me-1"></i>{{ khachSanHienTai.ly_do_goi_y }}
                        </p>
                        <div class="d-flex flex-wrap gap-2">
                            <a
                                v-if="khachSanHienTai.link_dat_phong"
                                :href="khachSanHienTai.link_dat_phong"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="btn btn-sm btn-hotel-external rounded-pill px-3 py-1-5 font-12 fw-bold text-white text-decoration-none d-inline-flex align-items-center gap-1"
                            >
                                <i class="bx bx-link-external"></i>
                                <span>Trang khách sạn / Đặt phòng</span>
                            </a>
                            <router-link
                                v-if="khachSanHienTai.ma_dia_diem"
                                :to="{ path: '/client/chi-tiet-danh-gia', query: { id: khachSanHienTai.ma_dia_diem } }"
                                class="btn btn-sm btn-outline-primary rounded-pill px-3 py-1-5 font-12 fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
                            >
                                <i class="bx bx-show"></i>
                                <span>Chi tiết &amp; Đánh giá</span>
                            </router-link>
                        </div>
                    </div>
                    <div class="col-md-4 text-md-end">
                        <div class="font-11 text-muted">Giá phòng tham khảo:</div>
                        <div class="font-18 fw-bold text-primary mb-2">{{ khachSanHienTai.gia_phong_format }}/đêm</div>
                        <span class="badge bg-light text-dark border px-2 py-1 font-11">
                            <i class="bx bxs-star text-warning me-1"></i>{{ khachSanHienTai.avg_rating }} ({{ khachSanHienTai.so_danh_gia }} đánh giá)
                        </span>
                    </div>
                </div>

                <!-- GỢI Ý THÊM CÁC KHÁCH SẠN Ở GẦN -->
                <div v-if="danhSachKhachSanGan.length > 0" class="border-top pt-3 mt-4">
                    <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                        <div class="d-flex align-items-center flex-wrap gap-2 min-w-0">
                            <i class="bx bx-building-house text-primary font-18 flex-shrink-0"></i>
                            <span class="fw-bold font-14 text-navy">Gợi ý thêm khách sạn ở gần ({{ danhSachKhachSanGan.length }})</span>
                            <span class="text-muted font-11">Sắp xếp theo khoảng cách gần cụm điểm tham quan</span>
                        </div>
                        <button
                            v-if="danhSachKhachSanGan.length > 4"
                            type="button"
                            class="btn btn-sm btn-light rounded-pill px-3 font-11 fw-semibold"
                            @click="hienTatCaKhachSanGan = !hienTatCaKhachSanGan"
                        >
                            {{ hienTatCaKhachSanGan ? 'Thu gọn' : `Xem thêm ${danhSachKhachSanGan.length - 4} khách sạn` }}
                        </button>
                    </div>

                    <div class="row g-3">
                        <div v-for="ks in danhSachKhachSanGanHienThi" :key="ks.ma_dia_diem" class="col-md-6">
                            <div class="nearby-hotel-item p-3 rounded-3 border bg-light-subtle h-100 d-flex gap-3 align-items-start">
                                <img :src="ks.hinh_anh" :alt="ks.ten_khach_san" class="rounded-3 object-fit-cover flex-shrink-0 border" style="width: 92px; height: 84px;">
                                <div class="flex-grow-1 min-w-0">
                                    <div class="d-flex align-items-start justify-content-between gap-2 mb-1">
                                        <h6 class="fw-bold font-13 text-dark mb-0 text-truncate" :title="ks.ten_khach_san">{{ ks.ten_khach_san }}</h6>
                                        <span class="badge rounded-pill font-10 fw-semibold flex-shrink-0" style="background: #E0F2FE; color: #0369A1;">
                                            ~{{ ks.khoang_cach_km }} km
                                        </span>
                                    </div>
                                    <div class="font-11 text-muted text-truncate mb-1" :title="ks.dia_chi">
                                        <i class="bx bx-map-pin text-danger me-1"></i>{{ ks.dia_chi }}
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                                        <span class="font-12 fw-bold text-primary">{{ ks.gia_phong_format }}/đêm</span>
                                        <span class="font-11 text-secondary">
                                            <i class="bx bxs-star text-warning me-1"></i>{{ ks.avg_rating }} • Phù hợp {{ ks.fitness_score }}%
                                        </span>
                                    </div>
                                    <div class="d-flex align-items-center flex-wrap gap-1-5">
                                        <button
                                            type="button"
                                            class="btn btn-xs btn-outline-secondary bg-white rounded-pill px-2-5 py-1 font-11 fw-semibold"
                                            @click="chonKhachSanGoiY(ks)"
                                        >
                                            <i class="bx bx-check-circle me-1"></i>Chọn chỗ nghỉ
                                        </button>
                                        <a
                                            v-if="ks.link_dat_phong"
                                            :href="ks.link_dat_phong"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="btn btn-xs btn-hotel-external rounded-pill px-2-5 py-1 font-11 fw-bold text-white text-decoration-none d-inline-flex align-items-center gap-1"
                                        >
                                            <i class="bx bx-link-external"></i>
                                            <span>Trang khách sạn</span>
                                        </a>
                                        <router-link
                                            v-if="ks.ma_dia_diem"
                                            :to="{ path: '/client/chi-tiet-danh-gia', query: { id: ks.ma_dia_diem } }"
                                            class="btn btn-xs btn-light border rounded-pill px-2-5 py-1 font-11 fw-semibold text-dark text-decoration-none"
                                        >
                                            Chi tiết
                                        </router-link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- TABS CHỌN NGÀY & TIMELINE CHI TIẾT -->
            <div class="card border-0 rounded-4 shadow-sm bg-white p-4 p-lg-4 mb-4">
                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="section-icon-badge"><i class="bx bx-calendar"></i></div>
                        <div>
                            <h5 class="fw-bold mb-0 text-navy">Lịch Trình Chi Tiết Từng Ngày</h5>
                            <span class="text-muted font-12">Thứ tự các điểm dừng đã được giải toán tối ưu OpenFreeMap theo cung đường ngắn nhất</span>
                        </div>
                    </div>
                </div>

                <!-- TABS BAR -->
                <div class="day-tabs-bar mb-4">
                    <button 
                        type="button" 
                        class="day-tab-btn"
                        :class="{ 'active': tabKetQuaDangChon === 'all' }"
                        @click="tabKetQuaDangChon = 'all'"
                    >
                        <span class="tab-day-num">Toàn bộ lộ trình</span>
                        <span class="tab-day-sub">{{ ketQuaToiUu.tong_so_diem }} Điểm dừng</span>
                    </button>
                    <button 
                        v-for="(nhomNgay, chiSoNgay) in ketQuaTheoNgay" 
                        :key="chiSoNgay" 
                        type="button" 
                        class="day-tab-btn"
                        :class="{ 'active': tabKetQuaDangChon === chiSoNgay }"
                        @click="tabKetQuaDangChon = chiSoNgay"
                    >
                        <span class="tab-day-num">{{ nhomNgay.ngay }}</span>
                        <span class="tab-day-sub">{{ nhomNgay.danhSachDiemDung.length }} Điểm đến</span>
                    </button>
                </div>

                <!-- STOPS LIST -->
                <div class="timeline-stops-container">
                    <div v-for="ngayMuc in danhSachNgayHienThi" :key="ngayMuc.ngay" class="day-stops-block mb-4">
                        <div class="day-block-header d-flex align-items-center justify-content-between flex-wrap gap-2 p-3 rounded-3 mb-3" style="background: #F8FAFC; border-left: 4px solid #126782;">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-calendar-star text-primary font-18"></i>
                                <strong class="font-14 text-dark">{{ ngayMuc.ngay }}:</strong>
                                <span class="font-13 text-secondary text-truncate d-none d-md-inline" style="max-width: 500px;">{{ ngayMuc.danhSachDiemDung.map(diemDung => diemDung.ten_dia_diem).join(' ➔ ') }}</span>
                            </div>
                            <span class="badge bg-white text-dark border px-2 py-1 font-11 rounded-pill">
                                {{ ngayMuc.danhSachDiemDung.length }} POI • Dự toán vé: {{ dinhDangTienVND(ngayMuc.tongChiPhi) }}
                            </span>
                        </div>

                        <div class="row g-3">
                            <div class="col-md-6 col-lg-4" v-for="diemDung in ngayMuc.danhSachDiemDung" :key="diemDung.buoc">
                                <div class="stop-detail-card h-100 p-3 rounded-3 border bg-white shadow-sm d-flex flex-column justify-content-between">
                                    <div>
                                        <div class="d-flex align-items-start justify-content-between mb-2">
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="stop-badge-circle" :style="{ background: diemDung.mau_huy_hieu || '#126782' }">
                                                    {{ diemDung.buoc }}
                                                </div>
                                                <span class="badge bg-light text-dark border font-11">
                                                    <i class="bx bx-time me-1"></i>{{ diemDung.khung_gio }}
                                                </span>
                                            </div>
                                            <span class="badge font-10 px-2 py-1 rounded-pill" style="background: #E0F2FE; color: #0284C7; font-weight: 700;">
                                                Phù hợp {{ diemDung.fitness_score }}%
                                            </span>
                                        </div>

                                        <div class="d-flex gap-3 mb-2">
                                            <img :src="diemDung.hinh_anh" :alt="diemDung.ten_dia_diem" class="rounded-3 object-fit-cover flex-shrink-0" style="width: 76px; height: 60px;">
                                            <div class="min-w-0 flex-grow-1">
                                                <h6 class="fw-bold font-13 text-dark text-truncate mb-1" :title="diemDung.ten_dia_diem">{{ diemDung.ten_dia_diem }}</h6>
                                                <div class="font-11 text-muted text-truncate mb-1" :title="diemDung.dia_chi">
                                                    <i class="bx bx-map-pin text-danger me-1"></i>{{ diemDung.dia_chi || 'Đà Nẵng' }}
                                                </div>
                                                <div v-if="diemDung.khop_the" class="font-10 text-primary fw-semibold text-truncate">
                                                    {{ diemDung.khop_the }}
                                                </div>
                                            </div>
                                        </div>

                                        <p class="font-11 text-secondary line-clamp-2 mb-2">
                                            {{ diemDung.mo_ta || diemDung.mo_ta_vi_tri }}
                                        </p>
                                    </div>

                                    <div class="d-flex align-items-center justify-content-between pt-2 border-top mt-auto">
                                        <div class="font-11 text-muted">
                                            Vé: <strong class="text-dark">{{ diemDung.gia_moi_nguoi > 0 ? dinhDangTienVND(diemDung.gia_moi_nguoi) : 'Miễn phí' }}</strong>
                                        </div>
                                        <div class="font-11 text-primary fw-bold" v-if="diemDung.tong_gia > 0">
                                            Tổng nhóm: {{ dinhDangTienVND(diemDung.tong_gia) }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ================= CHÂN KẾT QUẢ: BUTTON LƯU VÀO LỊCH TRÌNH TỐI ƯU ================= -->
                <div class="save-footer-box p-4 rounded-4 mt-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
                    style="background: linear-gradient(135deg, #F0FDF4 0%, #E0F2FE 100%); border: 1.5px solid #BAE6FD;">
                    <div>
                        <h5 class="fw-bold text-navy mb-1">
                            <i class="bx bx-check-double text-success me-1"></i>
                            Bạn Hài Lòng Với Gợi Ý Lịch Trình Này?
                        </h5>
                        <p class="mb-0 text-muted font-13">
                            Lưu ngay vào danh sách lịch trình cá nhân của bạn để đồng bộ chỉ đường GPS, chỉnh sửa và chia sẻ với bạn bè.
                        </p>
                        <div v-if="lichTrinhDaLuu" class="mt-2 text-success fw-bold font-13">
                            <i class="bx bx-check-circle me-1"></i>Đã lưu thành công vào hồ sơ cá nhân! (Mã: #LT-{{ lichTrinhDaLuu.ma_lich_trinh }})
                        </div>
                    </div>

                    <div class="d-flex align-items-center gap-3">
                        <button 
                            type="button" 
                            class="btn-save-optimal-itinerary"
                            @click="luuLichTrinhToiUu"
                            :disabled="dangLuuLichTrinh"
                        >
                            <i v-if="!dangLuuLichTrinh" class="bx bx-bookmark-alt font-20 me-2"></i>
                            <span v-else class="spinner-border spinner-border-sm me-2" role="status"></span>
                            <span>{{ dangLuuLichTrinh ? 'ĐANG LƯU HỒ SƠ...' : (lichTrinhDaLuu ? '✓ ĐÃ LƯU VÀO LỊCH TRÌNH' : '💾 LƯU VÀO LỊCH TRÌNH TỐI ƯU') }}</span>
                        </button>

                        <button 
                            type="button" 
                            class="btn btn-outline-primary rounded-pill px-4 py-2 fw-bold font-13" 
                            @click="moChiTietLichTrinhToiUu"
                            :disabled="dangLuuLichTrinh"
                        >
                            <i class="bx bx-map-alt me-1 font-16"></i>
                            <span v-if="lichTrinhDaLuu">Xem Chi Tiết Lịch Trình (#LT-{{ lichTrinhDaLuu.ma_lich_trinh }})</span>
                            <span v-else>Lưu &amp; Xem Chi Tiết Lịch Trình</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer } from '@/utils/openfreemap';

export default {
    name: 'AiTravelPlannerComponent',
    data() {
        const homNay = new Date();
        const ngayBatDau = new Date(homNay.getTime() + 86400000);
        const ngayKetThuc = new Date(homNay.getTime() + 3 * 86400000);
        const dinhDangNgay = ngay => ngay.toISOString().slice(0, 10);

        return {
            dangTaiKhoiTao: false,
            dangChayThuatToan: false,
            dangGoiYAi: false,
            goiYAiKetQua: null,
            goiYAiModel: '',
            dangLuuLichTrinh: false,
            lichTrinhDaLuu: null,
            ketQuaToiUu: null,
            khachSanDangChon: null,
            hienTatCaKhachSanGan: false,
            tabKetQuaDangChon: 'all',
            thongTinThoiTiet: {
                nhietDo: 28,
                nhan: 'Nắng ấm',
                moTaPhu: 'Thuận lợi cho các hoạt động tắm biển và tham quan ngoài trời.'
            },
            bieuMau: {
                ngay_khoi_hanh: '',
                ngay_ket_thuc: '',
                thanh_vien: 'couple', // 'solo', 'couple', 'friends', 'other'
                loai_nhom_khac: 'family_kids', // 'family_kids', 'large_group'
                so_nguoi_lon: 2,
                so_tre_em: 0,
                phuong_tien: 'bike',  // 'bike', 'car', 'walk'
                ngan_sach: 5000000,
                nhip_do: 'vua_phai',  // 'thong_tha', 'vua_phai', 'day_dac'
                ma_diem_xuat_phat: null
            },
            loaiNhomDi: [
                { ma: 'solo', nhan: 'Đi 1 mình', bieuTuong: 'bx bx-user', soNguoiLon: 1, soTreEm: 0 },
                { ma: 'couple', nhan: 'Cặp đôi (2 người)', bieuTuong: 'bx bxs-heart', soNguoiLon: 2, soTreEm: 0 },
                { ma: 'friends', nhan: 'Nhóm bạn (3-5)', bieuTuong: 'bx bxs-group', soNguoiLon: 4, soTreEm: 0 },
                { ma: 'other', nhan: 'Khác', bieuTuong: 'bx bx-customize', soNguoiLon: 2, soTreEm: 1 }
            ],
            loaiPhuongTien: [
                { ma: 'bike', tieuDe: 'Xe máy tự lái', moTa: 'Linh hoạt, tối ưu hẻm phố', bieuTuong: 'bx bx-cycling', vanToc: '35 km/h' },
                { ma: 'car', tieuDe: 'Ô tô / Taxi Grab', moTa: 'Thoải mái, tránh nắng mưa', bieuTuong: 'bx bx-car', vanToc: '45 km/h' },
                { ma: 'walk', tieuDe: 'Đi bộ & Xe đạp', moTa: 'Chậm rãi khu phố cổ / biển', bieuTuong: 'bx bx-walk', vanToc: '6 km/h' }
            ],
            nhipDoChuyenDi: [
                { ma: 'thong_tha', ten: 'Thong Thả', matDo: '2 điểm/ngày', moTa: 'Nghỉ ngơi nhiều, thích hợp nghỉ dưỡng, cafe ngắm biển.' },
                { ma: 'vua_phai', ten: 'Vừa Phải (Đề Xuất)', matDo: '3 điểm/ngày', moTa: 'Cân bằng hoàn hảo giữa check-in, ẩm thực và thư giãn.' },
                { ma: 'day_dac', ten: 'Dày Đặc', matDo: '4 điểm/ngày', moTa: 'Khám phá tối đa, dành cho du khách trẻ thích trải nghiệm nhanh.' }
            ],
            danhSachIdSoThich: [],
            danhSachSoThich: [],
            danhSachDiaDiem: [],
            danhSachOChonDiaDiem: [
                { tuKhoaTim: '', ma_dia_diem: '', dangMo: false }
            ],
            mocNganSach: [
                { giaTri: 1000000, nhan: '1.000.000đ', phanKhuc: 'Tiết kiệm' },
                { giaTri: 3000000, nhan: '3.000.000đ', phanKhuc: 'Kinh tế' },
                { giaTri: 5000000, nhan: '5.000.000đ', phanKhuc: 'Tiêu chuẩn' },
                { giaTri: 7500000, nhan: '7.500.000đ', phanKhuc: 'Phổ biến' },
                { giaTri: 10000000, nhan: '10.000.000đ', phanKhuc: 'Cao cấp' },
                { giaTri: 12500000, nhan: '12.500.000đ', phanKhuc: 'Thượng hạng' },
                { giaTri: 15000000, nhan: '15.000.000đ', phanKhuc: 'Sang trọng' }
            ],
            banDoKhachHang: null,
            lopDanhDauBanDo: null,
            duongNoiBanDo: null
        };
    },
    computed: {
        loiNgayThang() {
            if (!this.bieuMau.ngay_khoi_hanh || !this.bieuMau.ngay_ket_thuc) {
                return 'Vui lòng chọn đầy đủ ngày khởi hành và ngày kết thúc!';
            }
            const ngayDau = new Date(this.bieuMau.ngay_khoi_hanh);
            const ngayCuoi = new Date(this.bieuMau.ngay_ket_thuc);
            if (Number.isNaN(ngayDau.getTime()) || Number.isNaN(ngayCuoi.getTime())) {
                return 'Ngày khởi hành hoặc ngày kết thúc không hợp lệ!';
            }
            if (ngayCuoi < ngayDau) {
                return 'Ngày kết thúc không thể trước ngày khởi hành! Vui lòng chọn lại.';
            }
            const soNgay = Math.round((ngayCuoi - ngayDau) / (1000 * 60 * 60 * 24)) + 1;
            if (soNgay > 14) {
                return 'Chuyến đi tối đa 14 ngày! Vui lòng thu gọn khoảng thời gian.';
            }
            return '';
        },
        soNgayChuyenDi() {
            if (this.loiNgayThang) return 1;
            const ngayDau = new Date(this.bieuMau.ngay_khoi_hanh);
            const ngayCuoi = new Date(this.bieuMau.ngay_ket_thuc);
            const chenhLech = Math.round((ngayCuoi - ngayDau) / (1000 * 60 * 60 * 24)) + 1;
            return Math.max(1, Math.min(14, chenhLech));
        },
        chuoiThoiLuong() {
            if (!this.bieuMau.ngay_khoi_hanh || !this.bieuMau.ngay_ket_thuc) {
                return 'Chưa chọn ngày';
            }
            const soNgay = this.soNgayChuyenDi;
            if (soNgay <= 1) return '1 Ngày (Trong ngày)';
            return `${soNgay} Ngày ${soNgay - 1} Đêm`;
        },
        goiYVanToc() {
            const phuongTienTimThay = this.loaiPhuongTien.find(phuongTien => phuongTien.ma === this.bieuMau.phuong_tien);
            return phuongTienTimThay ? phuongTienTimThay.vanToc : '35 km/h';
        },
        tongSoKhach() {
            return Math.max(1, Number(this.bieuMau.so_nguoi_lon || 1) + Number(this.bieuMau.so_tre_em || 0));
        },
        danhSachIdDiaDiemChon() {
            return this.danhSachOChonDiaDiem
                .map(oChon => String(oChon.ma_dia_diem))
                .filter(maDiaDiem => maDiaDiem > 0);
        },
        danhSachDoiTuongDiaDiemChon() {
            return this.danhSachIdDiaDiemChon
                .map(maDiaDiem => this.danhSachDiaDiem.find(diaDiem => String(diaDiem.ma_dia_diem) === maDiaDiem))
                .filter(Boolean);
        },
        phanTramNganSach() {
            const giaTri = Number(this.bieuMau.ngan_sach || 1000000);
            const phanTram = ((giaTri - 1000000) / 14000000) * 100;
            return Math.max(0, Math.min(100, phanTram));
        },
        nenThanhTruotNganSach() {
            const phanTram = this.phanTramNganSach;
            return `linear-gradient(to right, #126782 0%, #17BEBB ${phanTram}%, #D2E5EE ${phanTram}%, #D2E5EE 100%)`;
        },
        nhanMucNganSach() {
            const giaTri = Number(this.bieuMau.ngan_sach);
            if (giaTri <= 2000000) return 'MỨC TIẾT KIỆM';
            if (giaTri <= 4000000) return 'MỨC KINH TẾ';
            if (giaTri <= 7000000) return 'MỨC TRUNG BÌNH KHÁ';
            if (giaTri <= 11000000) return 'MỨC TIÊU CHUẨN CAO';
            return 'MỨC SANG TRỌNG / VIP';
        },
        mauNenDongHoDo() {
            if (!this.ketQuaToiUu) {
                return 'conic-gradient(#E2E8F0 0% 100%)';
            }
            const diem = Math.min(100, Math.max(0, Number(this.ketQuaToiUu.fitness_tong_the || 0)));
            const mocGiua = Math.round(diem * 0.6);
            return `conic-gradient(#126782 0% ${mocGiua}%, #17BEBB ${mocGiua}% ${diem}%, #D2E5EE ${diem}% 100%)`;
        },
        tomTatTheoNgay() {
            if (!this.ketQuaToiUu || !Array.isArray(this.ketQuaToiUu.ds_diem_dung)) return [];
            const banDoNgay = {};
            this.ketQuaToiUu.ds_diem_dung.forEach(diemDung => {
                const ngay = diemDung.ngay || 'Ngày 1';
                if (!banDoNgay[ngay]) banDoNgay[ngay] = [];
                banDoNgay[ngay].push(diemDung.ten_dia_diem);
            });
            return Object.keys(banDoNgay).map(ngay => ({
                ngay: ngay,
                soDiem: banDoNgay[ngay].length,
                tenCacDiem: banDoNgay[ngay].join(' - ')
            }));
        },
        ketQuaTheoNgay() {
            if (!this.ketQuaToiUu || !Array.isArray(this.ketQuaToiUu.ds_diem_dung)) return [];
            const banDoNgay = {};
            this.ketQuaToiUu.ds_diem_dung.forEach(diemDung => {
                const ngay = diemDung.ngay || 'Ngày 1';
                if (!banDoNgay[ngay]) {
                    banDoNgay[ngay] = {
                        ngay: ngay,
                        danhSachDiemDung: [],
                        tongChiPhi: 0
                    };
                }
                banDoNgay[ngay].danhSachDiemDung.push(diemDung);
                banDoNgay[ngay].tongChiPhi += (Number(diemDung.tong_gia) || 0);
            });
            return Object.values(banDoNgay);
        },
        danhSachNgayHienThi() {
            if (this.tabKetQuaDangChon === 'all') {
                return this.ketQuaTheoNgay;
            }
            const chiSo = Number(this.tabKetQuaDangChon);
            if (this.ketQuaTheoNgay[chiSo]) {
                return [this.ketQuaTheoNgay[chiSo]];
            }
            return this.ketQuaTheoNgay;
        },
        khachSanHienTai() {
            if (!this.ketQuaToiUu) return null;
            return this.khachSanDangChon || this.ketQuaToiUu.khach_san_chon || null;
        },
        danhSachKhachSanGan() {
            if (!this.ketQuaToiUu) return [];
            const nguon = Array.isArray(this.ketQuaToiUu.khach_san_gan_nhat) && this.ketQuaToiUu.khach_san_gan_nhat.length
                ? this.ketQuaToiUu.khach_san_gan_nhat
                : (this.ketQuaToiUu.goi_y_khach_san || []);
            const maDangChon = this.khachSanHienTai ? String(this.khachSanHienTai.ma_dia_diem) : '';
            return [...nguon]
                .filter(ks => ks && String(ks.ma_dia_diem) !== maDangChon)
                .sort((a, b) => Number(a.khoang_cach_km || 0) - Number(b.khoang_cach_km || 0));
        },
        danhSachKhachSanGanHienThi() {
            if (this.hienTatCaKhachSanGan) {
                return this.danhSachKhachSanGan;
            }
            return this.danhSachKhachSanGan.slice(0, 4);
        }
    },
    mounted() {
        this.taiDuLieuKhoiTao();
        this.$nextTick(() => {
            this.khoiTaoBanDo();
        });
    },
    beforeUnmount() {
        if (this.banDoKhachHang) {
            this.banDoKhachHang.remove();
            this.banDoKhachHang = null;
        }
    },
    methods: {
        khiDoiNgay() {
            if (this.loiNgayThang && this.$toast) {
                this.$toast.error(this.loiNgayThang);
            }
        },
        chonLoaiNhom(nhom) {
            this.bieuMau.thanh_vien = nhom.ma;
            if (nhom.ma === 'other') {
                if (this.bieuMau.loai_nhom_khac === 'family_kids') {
                    this.bieuMau.so_nguoi_lon = 2;
                    this.bieuMau.so_tre_em = 1;
                } else {
                    this.bieuMau.so_nguoi_lon = 6;
                    this.bieuMau.so_tre_em = 0;
                }
            } else {
                this.bieuMau.so_nguoi_lon = nhom.soNguoiLon;
                this.bieuMau.so_tre_em = nhom.soTreEm;
            }
        },
        khiDoiNhomKhac() {
            if (this.bieuMau.loai_nhom_khac === 'family_kids') {
                this.bieuMau.so_nguoi_lon = 2;
                this.bieuMau.so_tre_em = 1;
            } else {
                this.bieuMau.so_nguoi_lon = 6;
                this.bieuMau.so_tre_em = 0;
            }
        },
        thayDoiSoNguoiLon(thayDoi) {
            const giaTriTiep = Number(this.bieuMau.so_nguoi_lon || 1) + thayDoi;
            this.bieuMau.so_nguoi_lon = Math.max(1, Math.min(50, giaTriTiep));
        },
        thayDoiSoTreEm(thayDoi) {
            const giaTriTiep = Number(this.bieuMau.so_tre_em || 0) + thayDoi;
            this.bieuMau.so_tre_em = Math.max(0, Math.min(30, giaTriTiep));
        },
        gioiHanSoKhach() {
            this.bieuMau.so_nguoi_lon = Math.max(1, Math.min(50, Number(this.bieuMau.so_nguoi_lon || 1)));
            this.bieuMau.so_tre_em = Math.max(0, Math.min(30, Number(this.bieuMau.so_tre_em || 0)));
        },
        async taiDuLieuKhoiTao() {
            this.dangTaiKhoiTao = true;
            const danhSachLopMau = ['chip-rose', 'chip-indigo', 'chip-teal', 'chip-magenta', 'chip-outline-purple', 'chip-outline-blue', 'chip-outline-pink', 'chip-outline-violet', 'chip-outline-cyan'];
            try {
                const phanHoi = await api.get('/api/khach-hang/ai/init');
                if (phanHoi.data && phanHoi.data.status) {
                    const danhSachThe = phanHoi.data.the_so_thichs || [];
                    this.danhSachSoThich = danhSachThe.map((the, chiSo) => ({
                        ma: the.ma_the,
                        nhan: the.ten_the,
                        lopMau: danhSachLopMau[chiSo % danhSachLopMau.length]
                    }));
                    // Không chọn sẵn mặc định để khách hàng tự chọn
                    this.danhSachIdSoThich = [];

                    const danhSachDiem = phanHoi.data.dia_diems || [];
                    this.danhSachDiaDiem = danhSachDiem;

                    const thoiTiet = phanHoi.data.thoi_tiet_da_nang;
                    if (thoiTiet) {
                        this.thongTinThoiTiet = {
                            nhietDo: thoiTiet.nhiet_do ?? 28,
                            nhan: thoiTiet.trang_thai || 'Nắng ấm',
                            moTaPhu: thoiTiet.khuyen_nghi_ai || 'Thuận lợi cho các hoạt động tham quan Đà Nẵng.'
                        };
                    }
                }
            } catch (loi) {
                console.warn('Lỗi tải dữ liệu khởi tạo AI:', loi);
            } finally {
                this.dangTaiKhoiTao = false;
                this.apDungThamSoTuTrangChu();
            }
        },
        apDungThamSoTuTrangChu() {
            const truyVan = this.$route && this.$route.query ? this.$route.query : {};
            if (!truyVan.destination && !truyVan.duration && !truyVan.budget && !truyVan.guests && !truyVan.hobby) return;

            // 1. Thời gian (số ngày)
            if (truyVan.duration) {
                const khopSoNgay = String(truyVan.duration).match(/(\d+)/);
                const soNgay = khopSoNgay ? Math.max(1, Math.min(14, parseInt(khopSoNgay[1], 10))) : 3;
                const ngayBatDauMacDinh = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
                if (!this.bieuMau.ngay_khoi_hanh) {
                    this.bieuMau.ngay_khoi_hanh = ngayBatDauMacDinh;
                }
                const ngayKhoiHanh = new Date(this.bieuMau.ngay_khoi_hanh);
                if (!Number.isNaN(ngayKhoiHanh.getTime())) {
                    ngayKhoiHanh.setDate(ngayKhoiHanh.getDate() + (soNgay - 1));
                    this.bieuMau.ngay_ket_thuc = ngayKhoiHanh.toISOString().slice(0, 10);
                }
            }

            // 2. Ngân sách
            if (truyVan.budget) {
                const chuoiNganSach = String(truyVan.budget).toLowerCase();
                if (chuoiNganSach.includes('dưới 3')) {
                    this.bieuMau.ngan_sach = 2500000;
                } else if (chuoiNganSach.includes('3.000.000') || chuoiNganSach.includes('3tr - 5tr')) {
                    this.bieuMau.ngan_sach = 4000000;
                } else if (chuoiNganSach.includes('5.000.000') || chuoiNganSach.includes('5tr - 10tr')) {
                    this.bieuMau.ngan_sach = 7500000;
                } else if (chuoiNganSach.includes('trên 10')) {
                    this.bieuMau.ngan_sach = 12000000;
                } else {
                    const chiSoTien = parseInt(chuoiNganSach.replace(/[^\d]/g, ''), 10);
                    if (!Number.isNaN(chiSoTien) && chiSoTien > 0) {
                        const giaTriChuanHoa = chiSoTien < 1000 ? chiSoTien * 1000000 : (chiSoTien < 100000 ? chiSoTien * 1000 : chiSoTien);
                        this.bieuMau.ngan_sach = Math.max(1000000, Math.min(15000000, giaTriChuanHoa));
                    }
                }
            }

            // 3. Số khách & loại nhóm
            if (truyVan.guests) {
                const chuoiKhach = String(truyVan.guests).toLowerCase();
                if (chuoiKhach.includes('solo') || chuoiKhach.startsWith('1 ')) {
                    this.bieuMau.so_nguoi_lon = 1;
                    this.bieuMau.loai_nhom = 'solo';
                } else if (chuoiKhach.includes('cặp đôi') || chuoiKhach.startsWith('2 ')) {
                    this.bieuMau.so_nguoi_lon = 2;
                    this.bieuMau.loai_nhom = 'couple';
                } else if (chuoiKhach.includes('3 - 4') || chuoiKhach.includes('gia đình')) {
                    this.bieuMau.so_nguoi_lon = 4;
                    this.bieuMau.loai_nhom = 'family';
                } else if (chuoiKhach.includes('5 - 10') || chuoiKhach.includes('đoàn')) {
                    this.bieuMau.so_nguoi_lon = 6;
                    this.bieuMau.loai_nhom = 'friends';
                } else {
                    const khopSoKhach = chuoiKhach.match(/(\d+)/);
                    if (khopSoKhach) {
                        const soLuong = Math.max(1, Math.min(50, parseInt(khopSoKhach[1], 10)));
                        this.bieuMau.so_nguoi_lon = soLuong;
                        this.bieuMau.loai_nhom = soLuong === 1 ? 'solo' : (soLuong === 2 ? 'couple' : (soLuong <= 5 ? 'family' : 'friends'));
                    }
                }
            }

            // 4. Điểm đến mong muốn
            if (truyVan.destination && String(truyVan.destination).trim() !== 'Đà Nẵng' && this.danhSachDiaDiem.length > 0) {
                const diemDenThuong = String(truyVan.destination).toLowerCase();
                const danhSachTuKhoa = diemDenThuong.split(/&|-|,/).map(chuoi => chuoi.trim()).filter(Boolean);
                const diemTimThay = this.danhSachDiaDiem.find(diaDiem => {
                    const tenDiaDiem = (diaDiem.ten_dia_diem || '').toLowerCase();
                    return tenDiaDiem.includes(diemDenThuong) || danhSachTuKhoa.some(tuKhoa => tuKhoa.length >= 3 && tenDiaDiem.includes(tuKhoa));
                });
                if (diemTimThay) {
                    this.danhSachOChonDiaDiem = [
                        { tuKhoaTim: diemTimThay.ten_dia_diem, ma_dia_diem: diemTimThay.ma_dia_diem, dangMo: false },
                        { tuKhoaTim: '', ma_dia_diem: '', dangMo: false }
                    ];
                    this.$nextTick(() => this.capNhatDiemTrenBanDo());
                }
            }

            // 5. Sở thích
            if (truyVan.hobby && !String(truyVan.hobby).toLowerCase().includes('tất cả') && this.danhSachSoThich.length > 0) {
                const soThichThuong = String(truyVan.hobby).toLowerCase();
                const nhomTuKhoa = [
                    ['check-in', 'sống ảo'],
                    ['ẩm thực', 'đặc sản', 'chợ đêm'],
                    ['biển', 'thể thao', 'nghỉ dưỡng'],
                    ['văn hóa', 'di sản', 'lịch sử'],
                    ['giải trí', 'bar', 'về đêm'],
                    ['sinh thái', 'thiên nhiên', 'núi rừng']
                ];
                const nhomKhop = nhomTuKhoa.find(nhom => nhom.some(tuKhoa => soThichThuong.includes(tuKhoa))) || [soThichThuong];
                const danhSachTheKhop = this.danhSachSoThich
                    .filter(the => nhomKhop.some(tuKhoa => (the.nhan || '').toLowerCase().includes(tuKhoa)))
                    .map(the => the.ma);
                if (danhSachTheKhop.length > 0) {
                    this.danhSachIdSoThich = [...new Set([...this.danhSachIdSoThich, ...danhSachTheKhop])];
                }
            }
        },
        taiSoThichDaLuu() {
            const coToken = localStorage.getItem('xs');
            if (!coToken) {
                if (this.$toast) {
                    this.$toast.info('Vui lòng đăng nhập để đồng bộ sở thích đã lưu từ hồ sơ cá nhân.');
                }
                return;
            }
            api.get('/api/khach-hang/so-thich/get-data')
                .then(res => {
                    if (res.data && res.data.status && res.data.data && Array.isArray(res.data.data.tags)) {
                        const danhSachUuTien = res.data.data.tags
                            .filter(the => Number(the.muc_do_uu_tien || 0) >= 4)
                            .map(the => the.ma_the);
                        this.danhSachIdSoThich = danhSachUuTien;
                        if (this.$toast) {
                            this.$toast.success(`Đã áp dụng ${danhSachUuTien.length} sở thích từ hồ sơ cá nhân của bạn!`);
                        }
                    }
                })
                .catch(() => {});
        },
        dinhDangTienVND(giaTri) {
            if (!giaTri) return '0 đ';
            return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(giaTri);
        },
        daChonSoThich(maThe) {
            return this.danhSachIdSoThich.includes(maThe);
        },
        batTatSoThich(maThe) {
            const chiSo = this.danhSachIdSoThich.indexOf(maThe);
            if (chiSo > -1) {
                this.danhSachIdSoThich.splice(chiSo, 1);
            } else {
                this.danhSachIdSoThich.push(maThe);
            }
        },
        locDiaDiemChoO(chiSo) {
            const oChon = this.danhSachOChonDiaDiem[chiSo];
            const tuKhoa = (oChon?.tuKhoaTim || '').trim().toLowerCase();
            const dsIdDaChonOChonKhac = new Set(
                this.danhSachOChonDiaDiem
                    .filter((_, chiSoKhac) => chiSoKhac !== chiSo)
                    .map(o => String(o.ma_dia_diem))
                    .filter(maDiaDiem => maDiaDiem > 0)
            );
            return this.danhSachDiaDiem
                .filter(diaDiem => !dsIdDaChonOChonKhac.has(String(diaDiem.ma_dia_diem)))
                .filter(diaDiem => {
                    if (!tuKhoa) return true;
                    const ten = (diaDiem.ten_dia_diem || '').toLowerCase();
                    const diaChi = (diaDiem.dia_chi || '').toLowerCase();
                    const danhMuc = (diaDiem.ten_danh_muc || '').toLowerCase();
                    return ten.includes(tuKhoa) || diaChi.includes(tuKhoa) || danhMuc.includes(tuKhoa);
                })
                .slice(0, 12);
        },
        khiNhapTimDiaDiem(chiSo) {
            const oChon = this.danhSachOChonDiaDiem[chiSo];
            if (oChon) {
                oChon.dangMo = true;
                if (oChon.ma_dia_diem) {
                    const diemKhop = this.danhSachDiaDiem.find(diaDiem => String(diaDiem.ma_dia_diem) === String(oChon.ma_dia_diem));
                    if (!diemKhop || diemKhop.ten_dia_diem !== oChon.tuKhoaTim) {
                        oChon.ma_dia_diem = '';
                        this.capNhatDiemTrenBanDo();
                    }
                }
            }
        },
        chonDiaDiemChoO(chiSo, diaDiem) {
            const oChon = this.danhSachOChonDiaDiem[chiSo];
            if (!oChon) return;
            oChon.ma_dia_diem = diaDiem.ma_dia_diem;
            oChon.tuKhoaTim = diaDiem.ten_dia_diem;
            oChon.dangMo = false;

            // Khi chọn xong ô hiện tại, tự động sổ thêm ô tiếp theo nếu đây là ô cuối cùng (tối đa 8 điểm)
            if (chiSo === this.danhSachOChonDiaDiem.length - 1 && this.danhSachOChonDiaDiem.length < 8) {
                this.danhSachOChonDiaDiem.push({ tuKhoaTim: '', ma_dia_diem: '', dangMo: false });
            }
            this.capNhatDiemTrenBanDo();
        },
        xoaOChonDiaDiem(chiSo) {
            if (this.danhSachOChonDiaDiem.length <= 1) {
                this.danhSachOChonDiaDiem[0] = { tuKhoaTim: '', ma_dia_diem: '', dangMo: false };
            } else {
                this.danhSachOChonDiaDiem.splice(chiSo, 1);
                const oCuoi = this.danhSachOChonDiaDiem[this.danhSachOChonDiaDiem.length - 1];
                if (oCuoi && oCuoi.ma_dia_diem && this.danhSachOChonDiaDiem.length < 8) {
                    this.danhSachOChonDiaDiem.push({ tuKhoaTim: '', ma_dia_diem: '', dangMo: false });
                }
            }
            this.capNhatDiemTrenBanDo();
        },
        dongDanhSachGoiYTre(chiSo) {
            setTimeout(() => {
                if (this.danhSachOChonDiaDiem[chiSo]) {
                    this.danhSachOChonDiaDiem[chiSo].dangMo = false;
                }
            }, 160);
        },
        khoiTaoBanDo() {
            const phanTuBanDo = document.getElementById('clientPlannerMap');
            if (!phanTuBanDo) return;
            if (this.banDoKhachHang) {
                this.banDoKhachHang.remove();
                this.banDoKhachHang = null;
            }
            this.banDoKhachHang = banDoLib.map('clientPlannerMap', { zoomControl: true }).setView([16.0544, 108.2022], 12);
            // 1. Lớp nền OpenStreetMap tiêu chuẩn (100% miễn phí, không có watermark API key)
            banDoLib.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; OpenFreeMap'
            }).addTo(this.banDoKhachHang);

            // 2. Phủ lớp vector OpenFreeMap chính thức
            try {
                const lopOfm = createOpenFreeMapLayer('https://tiles.openfreemap.org/styles/bright');
                lopOfm.addTo(this.banDoKhachHang);
            } catch (loi) {
                console.warn('Lỗi nạp vector OpenFreeMap, hiển thị OSM:', loi);
            }

            this.lopDanhDauBanDo = banDoLib.layerGroup().addTo(this.banDoKhachHang);
            this.capNhatDiemTrenBanDo();

            setTimeout(() => {
                if (this.banDoKhachHang) this.banDoKhachHang.invalidateSize();
            }, 250);
        },
        capNhatDiemTrenBanDo() {
            if (!this.banDoKhachHang || !this.lopDanhDauBanDo) return;
            this.lopDanhDauBanDo.clearLayers();
            if (this.duongNoiBanDo) {
                this.banDoKhachHang.removeLayer(this.duongNoiBanDo);
                this.duongNoiBanDo = null;
            }

            const danhSachDaChon = this.danhSachDoiTuongDiaDiemChon.filter(diem => diem.vi_do && diem.kinh_do);
            if (danhSachDaChon.length === 0) {
                this.banDoKhachHang.setView([16.0544, 108.2022], 12);
                return;
            }

            const danhSachToaDo = [];
            danhSachDaChon.forEach((diaDiem, chiSo) => {
                const viDo = Number(diaDiem.vi_do);
                const kinhDo = Number(diaDiem.kinh_do);
                danhSachToaDo.push([viDo, kinhDo]);
                const bieuTuongGhim = banDoLib.divIcon({
                    className: 'custom-origin-pin',
                    html: `<div style="width: 30px; height: 30px; border-radius: 50%; background: #126782; color: #FFFFFF; border: 2.5px solid #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px; box-shadow: 0 3px 10px rgba(0,0,0,0.35);">${chiSo + 1}</div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });
                banDoLib.marker([viDo, kinhDo], { icon: bieuTuongGhim })
                    .bindPopup(`<strong>Địa điểm ${chiSo + 1}: ${diaDiem.ten_dia_diem}</strong><br><small>${diaDiem.dia_chi || ''}</small>`)
                    .addTo(this.lopDanhDauBanDo);
            });

            if (danhSachToaDo.length === 1) {
                this.banDoKhachHang.setView(danhSachToaDo[0], 13);
            } else {
                this.banDoKhachHang.fitBounds(banDoLib.latLngBounds(danhSachToaDo).pad(0.2));
            }
        },
        async veTuyenDuongTrenBanDo(diemXuatPhat, danhSachDiemDung) {
            if (!this.banDoKhachHang || !this.lopDanhDauBanDo) return;
            this.lopDanhDauBanDo.clearLayers();
            if (this.duongNoiBanDo) {
                this.banDoKhachHang.removeLayer(this.duongNoiBanDo);
                this.duongNoiBanDo = null;
            }

            const danhSachDiemTuyen = [];
            if (diemXuatPhat && diemXuatPhat.vi_do && diemXuatPhat.kinh_do) {
                const viDoXuatPhat = Number(diemXuatPhat.vi_do);
                const kinhDoXuatPhat = Number(diemXuatPhat.kinh_do);
                danhSachDiemTuyen.push({ viDo: viDoXuatPhat, kinhDo: kinhDoXuatPhat });
                const bieuTuongXuatPhat = banDoLib.divIcon({
                    className: 'custom-origin-pin',
                    html: `<div style="width: 30px; height: 30px; border-radius: 50%; background: #102A43; color: #FFFFFF; border: 3px solid #FFB454; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 11px; box-shadow: 0 3px 8px rgba(0,0,0,0.3);">0</div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });
                banDoLib.marker([viDoXuatPhat, kinhDoXuatPhat], { icon: bieuTuongXuatPhat })
                    .bindPopup(`<strong>Xuất phát: ${diemXuatPhat.ten_dia_diem}</strong>`)
                    .addTo(this.lopDanhDauBanDo);
            }

            (danhSachDiemDung || []).forEach(diemDung => {
                if (!diemDung.vi_do || !diemDung.kinh_do) return;
                const viDoDung = Number(diemDung.vi_do);
                const kinhDoDung = Number(diemDung.kinh_do);
                danhSachDiemTuyen.push({ viDo: viDoDung, kinhDo: kinhDoDung });
                const bieuTuongDiemDung = banDoLib.divIcon({
                    className: 'custom-stop-pin',
                    html: `<div style="width: 28px; height: 28px; border-radius: 50%; background: ${diemDung.mau_huy_hieu || '#126782'}; color: #FFFFFF; border: 2px solid #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.3);">${diemDung.buoc}</div>`,
                    iconSize: [28, 28],
                    iconAnchor: [14, 14]
                });
                banDoLib.marker([viDoDung, kinhDoDung], { icon: bieuTuongDiemDung })
                    .bindPopup(`<strong>#${diemDung.buoc}: ${diemDung.ten_dia_diem}</strong><br><small>${diemDung.ngay} • ${diemDung.khung_gio}</small>`)
                    .addTo(this.lopDanhDauBanDo);
            });

            if (this.khachSanHienTai && this.khachSanHienTai.vi_do && this.khachSanHienTai.kinh_do) {
                const ks = this.khachSanHienTai;
                const bieuTuongKhachSan = banDoLib.divIcon({
                    className: 'custom-hotel-pin',
                    html: `<div style="width: 30px; height: 30px; border-radius: 50%; background: #7C3AED; color: #FFFFFF; border: 2px solid #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 14px; box-shadow: 0 3px 8px rgba(109, 40, 217, 0.45);"><i class="bx bxs-hotel"></i></div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });
                const linkKsHtml = ks.link_dat_phong
                    ? `<div class="mt-1"><a href="${ks.link_dat_phong}" target="_blank" rel="noopener noreferrer" style="color:#6D28D9;font-weight:700;text-decoration:none;">Trang khách sạn / Đặt phòng ↗</a></div>`
                    : '';
                banDoLib.marker([Number(ks.vi_do), Number(ks.kinh_do)], { icon: bieuTuongKhachSan })
                    .bindPopup(`<strong>🏨 ${ks.ten_khach_san}</strong><br><small>${ks.dia_chi || ''}</small><br><small>Cách cụm tham quan ~${ks.khoang_cach_km} km • ${ks.gia_phong_format}/đêm</small>${linkKsHtml}`)
                    .addTo(this.lopDanhDauBanDo);
            }

            if (danhSachDiemTuyen.length >= 2) {
                const danhSachToaDo = danhSachDiemTuyen.map(diem => [diem.viDo, diem.kinhDo]);
                this.banDoKhachHang.fitBounds(banDoLib.latLngBounds(danhSachToaDo).pad(0.15));
                try {
                    const chuoiToaDo = danhSachDiemTuyen.map(diem => `${diem.kinhDo},${diem.viDo}`).join(';');
                    const phanHoi = await api.get('/api/thoi-tiet/valhalla-route', { params: { coords: chuoiToaDo }, timeout: 8000 });
                    if (phanHoi.data?.success && phanHoi.data.data?.coordinates?.length > 0) {
                        const toaDoDuongBo = phanHoi.data.data.coordinates.map(toaDo => [toaDo[1], toaDo[0]]);
                        this.duongNoiBanDo = banDoLib.polyline(toaDoDuongBo, { color: '#126782', weight: 4.5, opacity: 0.9 }).addTo(this.banDoKhachHang);
                        return;
                    }
                } catch (loi) {}
                this.duongNoiBanDo = banDoLib.polyline(danhSachToaDo, { color: '#126782', weight: 3.5, dashArray: '6, 6' }).addTo(this.banDoKhachHang);
            }
        },
        async chayThuatToanToiUu() {
            if (this.loiNgayThang) {
                if (this.$toast) this.$toast.error(this.loiNgayThang);
                return;
            }
            this.dangChayThuatToan = true;
            this.lichTrinhDaLuu = null;
            this.khachSanDangChon = null;
            this.hienTatCaKhachSanGan = false;
            this.tabKetQuaDangChon = 'all';

            const nhanSoThichDaChon = this.danhSachSoThich
                .filter(the => this.danhSachIdSoThich.includes(the.ma))
                .map(the => the.nhan);

            const duLieuGui = {
                ngay_khoi_hanh: this.bieuMau.ngay_khoi_hanh,
                ngay_ket_thuc: this.bieuMau.ngay_ket_thuc,
                so_ngay: this.soNgayChuyenDi,
                so_nguoi_lon: this.bieuMau.so_nguoi_lon,
                so_tre_em: this.bieuMau.so_tre_em,
                ngan_sach: this.bieuMau.ngan_sach,
                phuong_tien: this.bieuMau.phuong_tien,
                nhip_do: this.bieuMau.nhip_do,
                selected_poi_ids: this.danhSachIdDiaDiemChon,
                ma_diem_xuat_phat: this.danhSachIdDiaDiemChon[0] || null,
                the_so_thich: nhanSoThichDaChon
            };

            this.$nextTick(() => {
                if (this.$refs.khungTaiThuatToan) {
                    this.$refs.khungTaiThuatToan.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });

            // Đồng thời lấy gợi ý địa điểm & tour từ AI cho cấu hình đầu vào hiện tại
            this.goiYDiaDiemVaTourAi(true);

            try {
                const phanHoi = await api.post('/api/khach-hang/ai/chay-thuat-toan', duLieuGui, { timeout: 25000 });
                if (phanHoi.data && phanHoi.data.status) {
                    this.ketQuaToiUu = phanHoi.data;
                    await this.veTuyenDuongTrenBanDo(phanHoi.data.diem_xuat_phat, phanHoi.data.ds_diem_dung);
                    if (this.$toast) {
                        this.$toast.success(`Đã tối ưu lộ trình ${phanHoi.data.tong_so_diem} điểm dừng (Độ phù hợp ${phanHoi.data.fitness_tong_the}/100)!`);
                    }
                    this.$nextTick(() => {
                        this.cuonXuongKetQua();
                    });
                } else {
                    if (this.$toast) {
                        this.$toast.error(phanHoi.data?.message || 'Không thể chạy thuật toán tối ưu lúc này.');
                    }
                }
            } catch (loi) {
                const thongBao = loi.response?.data?.message || 'Lỗi kết nối máy chủ thuật toán tối ưu! Vui lòng thử lại sau giây lát.';
                if (this.$toast) {
                    this.$toast.error(thongBao);
                }
            } finally {
                this.dangChayThuatToan = false;
            }
        },
        async goiYDiaDiemVaTourAi(tuDong = false) {
            if (this.loiNgayThang) {
                if (!tuDong && this.$toast) {
                    this.$toast.warning(this.loiNgayThang);
                }
                return;
            }
            if (this.dangGoiYAi) return;
            this.dangGoiYAi = true;

            const nhanSoThichDaChon = this.danhSachSoThich
                .filter(the => this.danhSachIdSoThich.includes(the.ma))
                .map(the => the.nhan);

            const diemDau = this.danhSachDoiTuongDiaDiemChon[0];

            try {
                const phanHoi = await api.post('/api/ai/goi-y-lich-trinh', {
                    ngay_khoi_hanh: this.bieuMau.ngay_khoi_hanh,
                    ngay_ket_thuc: this.bieuMau.ngay_ket_thuc,
                    thanh_vien: this.bieuMau.thanh_vien,
                    phuong_tien: this.bieuMau.phuong_tien,
                    ngan_sach: this.bieuMau.ngan_sach,
                    nhip_do: this.bieuMau.nhip_do,
                    the_so_thich: nhanSoThichDaChon,
                    diem_don: diemDau ? diemDau.ten_dia_diem : 'Trung tâm TP. Đà Nẵng',
                    dia_chi_ks: diemDau ? (diemDau.dia_chi || 'Đà Nẵng') : 'Khu vực ven biển Mỹ Khê'
                }, { timeout: 25000 });

                if (phanHoi.data && phanHoi.data.status && phanHoi.data.data) {
                    this.goiYAiKetQua = phanHoi.data.data;
                    this.goiYAiModel = phanHoi.data.model || phanHoi.data.provider || 'SmartTrip AI';
                    if (!tuDong) {
                        if (this.$toast) {
                            this.$toast.success('Đã tạo gợi ý địa điểm & tour từ AI!');
                        }
                        this.$nextTick(() => {
                            if (this.$refs.khungGoiYAi) {
                                this.$refs.khungGoiYAi.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                        });
                    }
                } else if (!tuDong && this.$toast) {
                    this.$toast.error(phanHoi.data?.message || 'Không thể lấy gợi ý AI lúc này.');
                }
            } catch (loi) {
                if (!tuDong && this.$toast) {
                    this.$toast.error(loi.response?.data?.message || 'Không thể kết nối tới trợ lý AI.');
                }
            } finally {
                this.dangGoiYAi = false;
            }
        },
        themDiaDiemTuGoiY(diemGoiY) {
            const tenTim = String(diemGoiY?.ten || '').toLowerCase();
            const khopDb = this.danhSachDiaDiem.find(d =>
                (diemGoiY.ma_dia_diem && String(d.ma_dia_diem) === String(diemGoiY.ma_dia_diem)) ||
                (tenTim && String(d.ten_dia_diem || '').toLowerCase().includes(tenTim))
            );
            if (!khopDb) {
                if (this.$toast) {
                    this.$toast.info(`Đã ghi nhận địa điểm "${diemGoiY?.ten || ''}" từ gợi ý AI.`);
                }
                return;
            }
            const daCo = this.danhSachOChonDiaDiem.some(o => String(o.ma_dia_diem) === String(khopDb.ma_dia_diem));
            if (daCo) {
                if (this.$toast) {
                    this.$toast.info(`"${khopDb.ten_dia_diem}" đã có trong danh sách điểm muốn đi.`);
                }
                return;
            }
            const oTrongIdx = this.danhSachOChonDiaDiem.findIndex(o => !o.ma_dia_diem);
            if (oTrongIdx > -1) {
                this.chonDiaDiemChoO(oTrongIdx, khopDb);
            } else if (this.danhSachOChonDiaDiem.length < 8) {
                this.danhSachOChonDiaDiem.push({ tuKhoaTim: '', ma_dia_diem: '', dangMo: false });
                this.chonDiaDiemChoO(this.danhSachOChonDiaDiem.length - 1, khopDb);
            } else {
                if (this.$toast) this.$toast.warning('Bạn đã chọn tối đa 8 địa điểm muốn đi!');
                return;
            }
            if (this.$toast) {
                this.$toast.success(`Đã thêm "${khopDb.ten_dia_diem}" vào lộ trình!`);
            }
        },
        cuonXuongKetQua() {
            this.$nextTick(() => {
                if (this.$refs.khungKetQuaToiUu) {
                    this.$refs.khungKetQuaToiUu.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        },
        async luuLichTrinhToiUu() {
            if (!this.ketQuaToiUu || !this.ketQuaToiUu.ds_diem_dung?.length) {
                if (this.$toast) this.$toast.warning('Chưa có dữ liệu lộ trình tối ưu để lưu!');
                return;
            }

            const maXacThuc = localStorage.getItem('xs');

            if (!maXacThuc) {
                if (this.$toast) {
                    this.$toast.warning('Vui lòng đăng nhập tài khoản để lưu lịch trình vào hồ sơ cá nhân!');
                }
                setTimeout(() => {
                    this.$router.push('/dang-nhap');
                }, 1200);
                return;
            }

            this.dangLuuLichTrinh = true;
            try {
                const banDoTheoNgay = {};
                this.ketQuaToiUu.ds_diem_dung.forEach(diemDung => {
                    const chuoiNgay = diemDung.ngay || 'Ngày 1';
                    const khopSo = chuoiNgay.match(/\d+/);
                    const soNgay = khopSo ? parseInt(khopSo[0], 10) : 1;
                    if (!banDoTheoNgay[soNgay]) banDoTheoNgay[soNgay] = [];
                    banDoTheoNgay[soNgay].push(diemDung);
                });

                const duLieuNgayGui = Object.keys(banDoTheoNgay).map(soNgay => ({
                    ngay_thu_may: Number(soNgay),
                    stops: banDoTheoNgay[soNgay].map((diem, chiSo) => {
                        const cacPhanGio = (diem.khung_gio || '08:00 - 10:30').split('-');
                        return {
                            ma_dia_diem: diem.ma_dia_diem || 1,
                            thu_tu: chiSo + 1,
                            gio_den: (cacPhanGio[0] || '08:00').trim(),
                            gio_roi: (cacPhanGio[1] || '10:30').trim(),
                            khoang_cach_km: Number(diem.dist_km || 3.5),
                            thoi_gian_di_chuyen_phut: 20,
                            chi_phi_uoc_tinh: Number(diem.tong_gia || 0),
                            khoa_diem: false,
                            ghi_chu: diem.khop_the || 'Lộ trình tối ưu OpenFreeMap + GA'
                        };
                    })
                }));

                const duLieuGui = {
                    ten_lich_trinh: `Lịch trình Đà Nẵng ${this.soNgayChuyenDi}N${Math.max(1, this.soNgayChuyenDi - 1)}Đ (${this.tongSoKhach} khách) - OpenFreeMap`,
                    ngay_bat_dau: this.bieuMau.ngay_khoi_hanh,
                    ngay_ket_thuc: this.bieuMau.ngay_ket_thuc,
                    so_ngay: this.soNgayChuyenDi,
                    ngan_sach: this.bieuMau.ngan_sach,
                    so_nguoi: this.tongSoKhach,
                    phuong_tien: this.bieuMau.phuong_tien,
                    nhip_do: this.bieuMau.nhip_do,
                    tong_chi_phi_du_kien: this.ketQuaToiUu.tong_chi_phi || 0,
                    ti_le_phu_hop: this.ketQuaToiUu.fitness_tong_the || 90,
                    days: duLieuNgayGui
                };

                const phanHoi = await api.post('/api/khach-hang/lich-trinh/luu', duLieuGui);
                if (phanHoi.data && (phanHoi.data.status == 1 || phanHoi.data.status == true)) {
                    this.lichTrinhDaLuu = phanHoi.data.data;
                    if (this.$toast) {
                        this.$toast.success(phanHoi.data.message || 'Đã lưu lịch trình thành công vào hồ sơ cá nhân!');
                    }
                } else {
                    if (this.$toast) {
                        this.$toast.error(phanHoi.data?.message || 'Không thể lưu lịch trình lúc này.');
                    }
                }
            } catch (loi) {
                if (loi.response && (loi.response.status === 401 || loi.response.status === 403)) {
                    if (this.$toast) {
                        this.$toast.warning('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!');
                    }
                    this.$router.push('/dang-nhap');
                } else {
                    if (this.$toast) {
                        this.$toast.error('Có lỗi xảy ra khi kết nối máy chủ để lưu lịch trình!');
                    }
                }
            } finally {
                this.dangLuuLichTrinh = false;
            }
        },
        async moChiTietLichTrinhToiUu() {
            if (this.lichTrinhDaLuu && this.lichTrinhDaLuu.ma_lich_trinh) {
                this.$router.push({
                    path: '/client/lich-trinh-toi-uu',
                    query: { id: this.lichTrinhDaLuu.ma_lich_trinh }
                });
                return;
            }

            // Nếu chưa lưu, tự động gọi lưu lịch trình vào database trước rồi chuyển trang
            await this.luuLichTrinhToiUu();
            if (this.lichTrinhDaLuu && this.lichTrinhDaLuu.ma_lich_trinh) {
                this.$router.push({
                    path: '/client/lich-trinh-toi-uu',
                    query: { id: this.lichTrinhDaLuu.ma_lich_trinh }
                });
            }
        },
        async chonKhachSanGoiY(khachSan) {
            if (!khachSan) return;
            this.khachSanDangChon = khachSan;
            if (this.ketQuaToiUu) {
                await this.veTuyenDuongTrenBanDo(this.ketQuaToiUu.diem_xuat_phat, this.ketQuaToiUu.ds_diem_dung);
            }
            if (this.banDoKhachHang && khachSan.vi_do && khachSan.kinh_do) {
                this.banDoKhachHang.setView([Number(khachSan.vi_do), Number(khachSan.kinh_do)], 14, { animate: true });
            }
            if (this.$toast) {
                this.$toast.success(`Đã chọn chỗ nghỉ: ${khachSan.ten_khach_san}`);
            }
        },
        apDungCauHinhMau() {
            this.taiSoThichDaLuu();
        },
        napLichTrinhMau() {
            const homNay = new Date();
            const ngayBatDau = new Date(homNay.getTime() + 86400000);
            const ngayKetThuc = new Date(homNay.getTime() + 3 * 86400000);
            this.bieuMau.ngay_khoi_hanh = ngayBatDau.toISOString().slice(0, 10);
            this.bieuMau.ngay_ket_thuc = ngayKetThuc.toISOString().slice(0, 10);
            this.bieuMau.ngan_sach = 5000000;
            this.bieuMau.thanh_vien = 'couple';
            this.bieuMau.so_nguoi_lon = 2;
            this.bieuMau.so_tre_em = 0;
            this.bieuMau.nhip_do = 'vua_phai';
            this.danhSachIdSoThich = this.danhSachSoThich.slice(0, 4).map(the => the.ma);
            if (this.$toast) {
                this.$toast.success('Đã nạp thông số mẫu 3N2Đ vào Wizard thành công!');
            }
        }
    }
};
</script>

<style scoped>
.ai-planner-wrapper {
    font-family: inherit;
    color: #17324D;
}

.ai-planner-wrapper .text-danger,
.ai-planner-wrapper .text-primary {
    color: #126782 !important;
}

.ai-planner-wrapper .text-dark,
.ai-planner-wrapper .text-purple {
    color: #17324D !important;
}

.ai-planner-wrapper .text-muted {
    color: #5F7A91 !important;
}

.ai-planner-wrapper .text-gold {
    color: #FFB454 !important;
}

.ai-planner-wrapper .form-control,
.ai-planner-wrapper .form-select {
    border: 1.5px solid #D2E5EE;
    color: #17324D;
    border-radius: 10px;
}

.ai-planner-wrapper .form-control:focus,
.ai-planner-wrapper .form-select:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.2);
}

/* ================= 1. HERO BANNER ================= */
.ai-hero-banner {
    background: linear-gradient(135deg, #17324D 0%, #126782 55%, #17BEBB 100%);
    border-radius: 24px;
    padding: 28px 32px;
    box-shadow: 0 10px 30px rgba(18, 103, 130, 0.25);
}

.hero-tag-pill {
    background: rgba(245, 250, 252, 0.16);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(245, 250, 252, 0.32);
    color: #F5FAFC;
    font-size: 0.72rem;
    font-weight: 700;
    padding: 4px 14px;
    border-radius: 999px;
    letter-spacing: 0.5px;
}

.hero-title {
    font-size: 1.65rem;
    font-weight: 800;
    line-height: 1.25;
    color: #FFFFFF;
    letter-spacing: -0.3px;
}

.hero-desc {
    font-size: 0.82rem;
    line-height: 1.6;
    color: rgba(245, 250, 252, 0.92);
}

.hero-stat-card {
    background: rgba(23, 50, 77, 0.45);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(245, 250, 252, 0.28);
    border-radius: 16px;
    padding: 10px 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 230px;
}

.stat-icon-circle {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    flex-shrink: 0;
}

.stat-icon-circle.pink-glow {
    background: #F5FAFC;
    color: #126782;
}

.stat-icon-circle.cyan-glow {
    background: #17BEBB;
    color: #17324D;
}

.stat-label {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    color: rgba(245, 250, 252, 0.82);
}

.stat-value {
    font-size: 0.95rem;
    font-weight: 800;
    color: #FFFFFF;
}

.stat-value.cyan-text {
    color: #FFB454;
}

/* ================= 2. STEP CARD CONTAINER ================= */
.step-card {
    background: #FFFFFF;
    border-radius: 24px;
    padding: 24px 26px;
    box-shadow: 0 2px 12px rgba(23, 50, 77, 0.05);
    border: 1px solid #D2E5EE;
}

.step-num {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #F5FAFC;
    color: #126782;
    border: 1.5px solid #D2E5EE;
    font-weight: 800;
    font-size: 0.85rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.step-title {
    font-size: 1rem;
    font-weight: 700;
    color: #17324D;
}

.step-badge-code {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 2px 10px;
    border-radius: 999px;
    font-family: monospace;
}

.field-label {
    font-size: 0.72rem;
    font-weight: 700;
    color: #3C5972;
    letter-spacing: 0.3px;
    display: flex;
    align-items: center;
}

.field-sub {
    font-size: 0.75rem;
    color: #5F7A91;
}

/* Date Input & Duration */
.input-date-wrap {
    position: relative;
}

.date-input {
    background: #FFFFFF;
    border: 1.5px solid #D2E5EE;
    border-radius: 10px;
    padding: 8px 12px;
    font-size: 0.85rem;
    font-weight: 600;
    color: #17324D;
}

.date-icon {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #5F7A91;
    pointer-events: none;
}

.duration-pill {
    background: #F5FAFC;
    color: #17324D;
    border: 1.5px solid #17BEBB;
    border-radius: 10px;
    padding: 8px 12px;
    font-size: 0.85rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
}

.duration-pill-error {
    background: #FEF2F2 !important;
    color: #DC2626 !important;
    border-color: #FCA5A5 !important;
}

.other-group-drawer {
    background: #F5FAFC;
    border: 1.5px dashed #17BEBB;
}

.poi-search-dropdown {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    max-height: 240px;
    overflow-y: auto;
    z-index: 1200;
}

.poi-dropdown-item:hover {
    background-color: #F0FDFA !important;
}

/* Group Selection */
.selection-box {
    border: 1.5px solid #D2E5EE;
    background: #FFFFFF;
    border-radius: 16px;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    user-select: none;
}

.group-box {
    padding: 14px 10px;
    background: #F5FAFC;
    border-color: #D2E5EE;
}

.group-box:hover {
    border-color: #17BEBB;
}

.group-box.active {
    background: #126782 !important;
    border-color: #126782 !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.32);
}

.group-box.active .selection-icon,
.group-box.active .selection-text {
    color: #FFFFFF !important;
}

.selection-icon {
    font-size: 1.35rem;
    color: #126782;
}

.selection-text {
    font-size: 0.78rem;
    font-weight: 700;
    color: #17324D;
}

/* Transport Selection */
.speed-hint {
    font-size: 0.72rem;
    font-weight: 700;
    color: #126782;
}

.transport-box {
    padding: 10px 12px;
    background: #F5FAFC;
    border-color: #D2E5EE;
}

.transport-box:hover {
    border-color: #17BEBB;
}

.transport-box.active {
    background: rgba(23, 190, 187, 0.12) !important;
    border-color: #126782 !important;
}

.radio-indicator {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 2px solid #D2E5EE;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.transport-box.active .radio-indicator {
    border-color: #126782;
}

.radio-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #126782;
}

.transport-icon-box {
    font-size: 1.4rem;
    color: #126782;
}

.transport-title {
    font-size: 0.82rem;
    font-weight: 700;
    color: #17324D;
}

.transport-sub {
    font-size: 0.68rem;
    color: #5F7A91;
}

/* Budget Slider */
.budget-big-number {
    font-size: 1.25rem;
    font-weight: 800;
    color: #126782;
    line-height: 1.2;
}

.budget-tier-tag {
    font-size: 0.65rem;
    font-weight: 700;
    color: #5F7A91;
}

/* Stepped Budget Slider with Notches */
.stepped-slider-container {
    position: relative;
    padding: 10px 0 20px;
}

.slider-track-wrap {
    position: relative;
    width: 100%;
}

.custom-stepped-slider {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 8px;
    border-radius: 999px;
    background: linear-gradient(to right, #126782 0%, #17BEBB 50%, #D2E5EE 50%, #D2E5EE 100%);
    outline: none;
    cursor: pointer;
    position: relative;
    z-index: 2;
    margin: 0;
}

.custom-stepped-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #126782;
    border: 3px solid #FFFFFF;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.45);
    cursor: grab;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.custom-stepped-slider::-webkit-slider-thumb:hover {
    transform: scale(1.18);
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.65);
}

.custom-stepped-slider::-moz-range-thumb {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #126782;
    border: 3px solid #FFFFFF;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.45);
    cursor: grab;
}

/* Notch marks container */
.slider-notch-marks {
    position: absolute;
    top: 4px;
    left: 0;
    right: 0;
    height: 0;
    pointer-events: none;
    z-index: 1;
}

.notch-item {
    position: absolute;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: auto;
    cursor: pointer;
}

.notch-pin {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #D2E5EE;
    border: 2.5px solid #FFFFFF;
    box-shadow: 0 1px 3px rgba(23, 50, 77, 0.14);
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.notch-item:hover .notch-pin {
    transform: scale(1.3);
    background: #17BEBB;
}

.notch-item.active .notch-pin {
    background: #126782;
}

.notch-item.current .notch-pin {
    transform: scale(1.4);
    background: #17324D;
    box-shadow: 0 0 0 3px rgba(23, 190, 187, 0.35);
}

.notch-label {
    font-size: 0.65rem;
    font-weight: 600;
    color: #5F7A91;
    margin-top: 10px;
    white-space: nowrap;
    transition: all 0.2s;
    user-select: none;
}

.notch-item.active .notch-label {
    color: #3C5972;
}

.notch-item.current .notch-label {
    color: #126782;
    font-weight: 800;
}

.slider-labels {
    font-size: 0.72rem;
    color: #5F7A91;
}

/* Pace Selection */
.pace-box {
    padding: 12px 14px;
    background: #FFFFFF;
    border: 1.5px solid #D2E5EE;
}

.pace-box:hover {
    border-color: #17BEBB;
}

.pace-box.active {
    background: #F5FAFC !important;
    border-color: #126782 !important;
    box-shadow: 0 3px 10px rgba(18, 103, 130, 0.1);
}

.pace-name {
    font-size: 0.82rem;
    font-weight: 700;
    color: #17324D;
}

.pace-density-pill {
    background: #F5FAFC;
    color: #3C5972;
    border: 1px solid #D2E5EE;
    font-size: 0.65rem;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 6px;
}

.pace-density-pill.active-pill {
    background: #126782;
    border-color: #126782;
    color: #FFFFFF;
}

.pace-desc {
    font-size: 0.7rem;
    color: #5F7A91;
    line-height: 1.35;
}

/* Preference Chips (Tag Sở Thích) */
.badge-rec-pink {
    background: #FFB454;
    color: #17324D;
    border: 1px solid #FFB454;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 2px 10px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
}

.pref-chip {
    padding: 7px 14px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 600;
    border: 1.5px solid transparent;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: all 0.15s ease;
}

/* Coastal chip variants */
.chip-rose {
    background: #126782;
    color: #FFFFFF;
}

.chip-indigo {
    background: #17324D;
    color: #F5FAFC;
}

.chip-teal {
    background: #17BEBB;
    color: #17324D;
    font-weight: 700;
}

.chip-magenta {
    background: #FFB454;
    color: #17324D;
    font-weight: 700;
}

.chip-outline-purple {
    background: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
}

.chip-outline-blue {
    background: #F5FAFC;
    border-color: #126782;
    color: #126782;
}

.chip-outline-pink {
    background: #F5FAFC;
    border-color: #FFB454;
    color: #17324D;
}

.chip-outline-violet {
    background: #F5FAFC;
    border-color: #17324D;
    color: #17324D;
}

.chip-outline-cyan {
    background: #F5FAFC;
    border-color: #17BEBB;
    color: #126782;
}

.pref-chip[class*="chip-outline"].selected {
    background: #126782;
    border-color: #126782;
    color: #FFFFFF;
}

.pref-chip:not(.selected):not([class*="chip-outline"]) {
    background: #F5FAFC;
    border-color: #D2E5EE;
    color: #3C5972;
}

.chip-icon {
    font-size: 1rem;
}

/* Step 4 Map Preview */
.ofm-map-preview-card {
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid #D2E5EE;
    position: relative;
    background: #D2E5EE;
}

.map-visual-box {
    position: relative;
    height: 180px;
    width: 100%;
}

.map-svg-art {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.map-anchor-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(23, 50, 77, 0.88);
    backdrop-filter: blur(4px);
    color: #F5FAFC;
    padding: 6px 14px;
    font-size: 0.75rem;
    display: flex;
    align-items: center;
    gap: 8px;
}

/* Bottom Actions */
.btn-run-algorithm {
    flex: 1 1 auto;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    border: none;
    border-radius: 999px;
    padding: 14px 28px;
    font-size: 0.95rem;
    font-weight: 800;
    letter-spacing: 0.4px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    box-shadow: 0 8px 24px rgba(18, 103, 130, 0.35);
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
}

.btn-run-algorithm:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 28px rgba(18, 103, 130, 0.48);
}

.btn-save-preset {
    background: #F5FAFC;
    color: #17324D;
    border: 1.5px solid #17324D;
    border-radius: 999px;
    padding: 14px 24px;
    font-size: 0.85rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;
}

.btn-save-preset:hover {
    background: #17324D;
    color: #F5FAFC;
}

/* ================= 3. RIGHT SIDEBAR CARDS ================= */
.side-card {
    background: #FFFFFF;
    border-radius: 24px;
    padding: 22px;
    border: 1px solid #D2E5EE;
    box-shadow: 0 2px 12px rgba(23, 50, 77, 0.05);
}

.dot-status-green {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #17BEBB;
    box-shadow: 0 0 0 3px rgba(23, 190, 187, 0.28);
}

.engine-ready-text {
    font-size: 0.68rem;
    font-weight: 800;
    color: #126782;
    letter-spacing: 0.5px;
}

.badge-version {
    background: #F5FAFC;
    color: #17324D;
    border: 1px solid #D2E5EE;
    font-size: 0.65rem;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 6px;
}

.side-card-title {
    font-size: 0.95rem;
    font-weight: 800;
    color: #17324D;
}

/* Doughnut Circle Gauge */
.gauge-center-wrapper {
    display: flex;
    justify-content: center;
    margin: 10px 0;
}

.radial-gauge-container {
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: conic-gradient(#126782 0% 60%, #17BEBB 60% 96.4%, #D2E5EE 96.4% 100%);
    padding: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.gauge-inner-circle {
    width: 100%;
    height: 100%;
    background: #FFFFFF;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(23, 50, 77, 0.06);
}

.gauge-number {
    font-size: 1.35rem;
    font-weight: 800;
    color: #17324D;
    line-height: 1;
}

.gauge-label {
    font-size: 0.62rem;
    font-weight: 700;
    color: #5F7A91;
    margin-top: 3px;
}

.dot-stat {
    width: 7px;
    height: 7px;
    border-radius: 50%;
}

.dot-stat.pink-bg {
    background: #126782;
}

.dot-stat.cyan-bg {
    background: #17BEBB;
}

.divider-subtle {
    border-color: #D2E5EE;
}

/* Pipeline Checklist */
.pipeline-title {
    font-size: 0.68rem;
    font-weight: 800;
    color: #5F7A91;
    letter-spacing: 0.5px;
}

.pipeline-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.75rem;
    margin-bottom: 6px;
    color: #3C5972;
}

.pipeline-item.done i {
    color: #17BEBB;
    font-size: 0.95rem;
}

.pipeline-item.pending i {
    color: #5F7A91;
    font-size: 0.95rem;
}

.pipeline-item u {
    font-family: monospace;
    color: #126782;
    font-weight: 600;
}

/* Sample Tour Card */
.sample-label {
    font-size: 0.68rem;
    font-weight: 800;
    color: #17324D;
    letter-spacing: 0.4px;
}

.badge-hot-pink {
    background: #FFB454;
    color: #17324D;
    font-size: 0.62rem;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 999px;
}

.sample-tour-title {
    font-size: 0.88rem;
    font-weight: 800;
    color: #17324D;
    line-height: 1.35;
}

.sample-tour-desc {
    font-size: 0.72rem;
    color: #5F7A91;
    line-height: 1.45;
}

.day-segments-list {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    border-radius: 16px;
    padding: 8px 12px;
}

.day-segment-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px 0;
    border-bottom: 1px solid #D2E5EE;
    font-size: 0.72rem;
}

.day-segment-row:last-child {
    border-bottom: none;
}

.segment-text {
    font-weight: 600;
    color: #3C5972;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding-right: 8px;
}

.poi-counter-badge {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    color: #126782;
    font-size: 0.65rem;
    font-weight: 800;
    padding: 2px 6px;
    border-radius: 6px;
    flex-shrink: 0;
}

.poi-counter-badge.highlight {
    background: #FFB454;
    border-color: #FFB454;
    color: #17324D;
}

.btn-load-sample-wizard {
    width: 100%;
    background: #FFFFFF;
    border: 1.5px solid #D2E5EE;
    border-radius: 999px;
    padding: 8px 14px;
    font-size: 0.78rem;
    font-weight: 700;
    color: #17324D;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.15s;
}

.btn-load-sample-wizard:hover {
    background: #F5FAFC;
    border-color: #126782;
    color: #126782;
}

/* Weather Widget Card */
.weather-widget-card {
    background: linear-gradient(135deg, #F5FAFC 0%, rgba(23, 190, 187, 0.14) 100%);
    border-radius: 16px;
    padding: 16px 18px;
    border: 1px solid #D2E5EE;
}

.weather-sun-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: #FFB454;
    color: #17324D;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
    flex-shrink: 0;
}

.weather-headline {
    font-size: 0.8rem;
    font-weight: 800;
    color: #17324D;
}

.weather-sub {
    font-size: 0.7rem;
    color: #3C5972;
    margin-top: 2px;
}

.font-12 {
    font-size: 12px;
}

.font-14 {
    font-size: 14px;
}

.font-16 {
    font-size: 16px;
}

.font-18 {
    font-size: 18px;
}

.font-20 {
    font-size: 20px;
}

/* ==========================================================================
   AI RECOMMENDATIONS & TOUR SUGGESTION PANEL STYLES
   ========================================================================== */
.btn-get-ai-recommendation {
    background: linear-gradient(135deg, #126782 0%, #17324D 100%);
    color: #FFFFFF;
    border: 1.5px solid rgba(255, 180, 84, 0.6);
    border-radius: 12px;
    padding: 12px 24px;
    font-size: 14px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    box-shadow: 0 4px 18px rgba(18, 103, 130, 0.35);
    transition: all 0.25s ease;
}

.btn-get-ai-recommendation:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(18, 103, 130, 0.5);
    border-color: #FFB454;
}

.btn-get-ai-recommendation:disabled {
    opacity: 0.8;
    cursor: wait;
}

/* AI RECOMMENDATIONS WRAPPER */
.ai-recommendations-wrapper {
    background: #FFFFFF;
    border: 1.5px solid #D2E5EE;
    border-radius: 24px;
    box-shadow: 0 16px 40px rgba(23, 50, 77, 0.08);
    overflow: hidden;
}

/* AI LOADING ANIMATION */
.ai-loading-box {
    padding: 60px 20px;
    background: #F8FBFC;
}

.ai-spinner-container {
    position: relative;
    width: 76px;
    height: 76px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.ai-pulse-wave {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: rgba(18, 103, 130, 0.15);
    animation: wavePulse 1.8s infinite cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

@keyframes wavePulse {
    0% { transform: scale(0.6); opacity: 1; }
    100% { transform: scale(1.6); opacity: 0; }
}

.ai-pulse-core {
    width: 54px;
    height: 54px;
    border-radius: 50%;
    background: linear-gradient(135deg, #126782, #17324D);
    color: #FFB454;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    position: relative;
    z-index: 2;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.35);
}

.max-w-600 {
    max-width: 600px;
}

.text-navy {
    color: #17324D !important;
}

.text-teal {
    color: #17BEBB !important;
}

/* DASHBOARD HERO */
.ai-dashboard-hero {
    background: linear-gradient(135deg, #126782 0%, #17324D 100%);
    position: relative;
}

.hero-overview-text {
    color: #E2EEF2;
    font-size: 15px;
    line-height: 1.6;
}

.ai-tips-card {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 14px;
    padding: 14px 18px;
    color: #FFFFFF;
    font-size: 13.5px;
}

.tips-header {
    color: #FFB454;
}

.tips-list li {
    margin-bottom: 4px;
}

/* STAT GLASS CARDS */
.stat-glass-card {
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 14px;
    padding: 14px 18px;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 14px;
    color: #FFFFFF;
}

.stat-glass-icon {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.18);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    color: #FFB454;
}

.stat-glass-label {
    font-size: 11px;
    font-weight: 700;
    color: #D2E5EE;
    letter-spacing: 0.5px;
}

.stat-glass-val {
    font-size: 16px;
    font-weight: 800;
    color: #FFFFFF;
}

/* SECTION TITLES */
.section-icon-badge {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: #E2EEF2;
    color: #126782;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
}

.section-title {
    font-size: 18px;
    font-weight: 700;
    color: #17324D;
}

.section-sub {
    font-size: 12.5px;
    color: #5F7A91;
}

/* BUDGET BREAKDOWN */
.budget-cat-card {
    background: #F8FBFC;
    border: 1.5px solid #D2E5EE;
    border-radius: 16px;
    padding: 16px;
    transition: all 0.2s ease;
}

.budget-cat-card:hover {
    border-color: #126782;
    background: #FFFFFF;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.1);
}

.cat-icon-wrap {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    margin-bottom: 10px;
}

.cat-food { background: #FFF3E0; color: #E65100; }
.cat-ticket { background: #E0F2F1; color: #00796B; }
.cat-hotel { background: #E8EAF6; color: #3949AB; }
.cat-transport { background: #FCE4EC; color: #C2185B; }

.cat-label {
    font-size: 11px;
    font-weight: 700;
    color: #5F7A91;
    letter-spacing: 0.5px;
}

.cat-val {
    font-size: 17px;
    font-weight: 800;
    color: #17324D;
    margin: 4px 0;
}

.cat-desc {
    font-size: 11.5px;
    color: #8C9BA5;
}

/* POI CARDS */
.ai-poi-card {
    background: #FFFFFF;
    border: 1.5px solid #D2E5EE;
    border-radius: 16px;
    padding: 16px;
    transition: all 0.2s ease;
}

.ai-poi-card:hover {
    border-color: #126782;
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.12);
    transform: translateY(-2px);
}

.poi-idx-badge {
    background: #E2EEF2;
    color: #126782;
    font-size: 11px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 8px;
}

.poi-time-pill {
    background: #FFF8E1;
    color: #F57F17;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 8px;
    display: flex;
    align-items: center;
}

.poi-card-title {
    font-size: 15px;
    font-weight: 700;
    color: #17324D;
}

.poi-reason-text {
    font-size: 12.5px;
    color: #5F7A91;
    line-height: 1.5;
}

/* REAL TOURS CARDS */
.db-tour-card {
    background: #FFFFFF;
    border: 1.5px solid #D2E5EE;
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: all 0.2s ease;
}

.db-tour-card:hover {
    border-color: #126782;
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.12);
    transform: translateY(-2px);
}

.tour-img-wrap {
    height: 140px;
    position: relative;
    overflow: hidden;
}

.tour-cover-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.tour-days-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background: rgba(23, 50, 77, 0.85);
    color: #FFFFFF;
    padding: 2px 8px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 700;
}

.db-tour-title {
    font-size: 14px;
    font-weight: 700;
    color: #17324D;
    line-height: 1.4;
}

.db-tour-price {
    font-size: 15px;
    font-weight: 800;
    color: #E65100;
}

.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* DAY TABS & TIMELINE */
.day-tabs-bar {
    display: flex;
    gap: 8px;
    border-bottom: 2px solid #E2EEF2;
    padding-bottom: 8px;
    overflow-x: auto;
}

.day-tab-btn {
    border: 1.5px solid #D2E5EE;
    background: #F8FBFC;
    border-radius: 12px;
    padding: 8px 16px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    cursor: pointer;
    transition: all 0.2s;
    min-width: 140px;
}

.day-tab-btn.active {
    background: #126782;
    border-color: #126782;
    color: #FFFFFF;
}

.tab-day-num {
    font-size: 13px;
    font-weight: 800;
}

.tab-day-sub {
    font-size: 11px;
    opacity: 0.8;
}

.active-day-content {
    background: #F8FBFC;
    border: 1.5px solid #E2EEF2;
    border-radius: 16px;
}

.timeline-stepper {
    position: relative;
    padding-left: 20px;
}

.timeline-stepper::before {
    content: '';
    position: absolute;
    left: 80px;
    top: 6px;
    bottom: 6px;
    width: 2px;
    background: #D2E5EE;
}

.timeline-milestone {
    position: relative;
    display: flex;
    align-items: flex-start;
    margin-bottom: 16px;
}

.milestone-time {
    width: 70px;
    font-size: 12px;
    font-weight: 700;
    color: #126782;
    flex-shrink: 0;
    padding-top: 2px;
}

.milestone-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #126782;
    border: 2px solid #FFFFFF;
    box-shadow: 0 0 0 2px #126782;
    margin: 6px 12px 0 5px;
    flex-shrink: 0;
    z-index: 1;
}

.milestone-body {
    background: #FFFFFF;
    border: 1px solid #E2EEF2;
    border-radius: 10px;
    padding: 8px 14px;
    flex-grow: 1;
}

.milestone-text {
    font-size: 13px;
    color: #17324D;
    line-height: 1.4;
}

.bg-light-coastal {
    background: #F0F7FA;
}

/* ==========================================================================
   OPTIMAL ITINERARY GENERATED RESULT STYLES
   ========================================================================== */
.optimal-result-wrapper {
    animation: fadeInResult 0.35s ease;
}

@keyframes fadeInResult {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
}

.optimal-hero-card {
    background: linear-gradient(135deg, #102A43 0%, #17324D 100%);
    border: 1px solid rgba(255, 255, 255, 0.1);
}

.metric-glass-box {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
}

.text-muted-light {
    color: #94A3B8;
}

.font-10 { font-size: 10px; }
.font-11 { font-size: 11px; }
.font-13 { font-size: 13px; }
.font-22 { font-size: 22px; }
.font-26 { font-size: 26px; }

.min-w-0 {
    min-width: 0 !important;
}

.stop-detail-card {
    transition: all 0.25s ease;
    max-width: 100%;
    overflow: hidden;
}

.stop-detail-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(18, 103, 130, 0.12) !important;
    border-color: #17BEBB !important;
}

.stop-badge-circle {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 11px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.btn-save-optimal-itinerary {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    font-weight: 700;
    font-size: 14px;
    padding: 12px 28px;
    border-radius: 999px;
    border: none;
    display: inline-flex;
    align-items: center;
    box-shadow: 0 4px 15px rgba(18, 103, 130, 0.35);
    transition: all 0.25s ease;
    cursor: pointer;
}

.btn-save-optimal-itinerary:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(18, 103, 130, 0.45);
}

.btn-save-optimal-itinerary:disabled {
    opacity: 0.8;
    cursor: wait;
}

.btn-hotel-external {
    background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);
    border: none;
    transition: all 0.2s ease;
}

.btn-hotel-external:hover {
    opacity: 0.92;
    color: #FFFFFF;
}

.nearby-hotel-item {
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    max-width: 100%;
    overflow: hidden;
}

.nearby-hotel-item:hover {
    border-color: #C4B5FD !important;
    box-shadow: 0 4px 12px rgba(109, 40, 217, 0.08);
}

.btn-xs {
    padding: 0.25rem 0.6rem;
    font-size: 0.72rem;
}

@media (max-width: 576px) {
    .nearby-hotel-item,
    .stop-detail-card {
        padding: 0.75rem !important;
    }

    .nearby-hotel-item img {
        width: 72px !important;
        height: 72px !important;
    }

    .stop-detail-card img {
        width: 64px !important;
        height: 54px !important;
    }

    .nearby-hotel-item h6,
    .stop-detail-card h6 {
        white-space: normal !important;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        word-break: break-word;
    }
}
</style>
