<template>
    <div class="ai-planner-wrapper">
        <!-- 1. TOP BANNER GRADIENT (HỆ THỐNG TỐI ƯU HÓA TUYẾN ĐIỂM ĐA MỤC TIÊU) -->
        <div class="ai-hero-banner">
            <div class="row align-items-center">
                <div class="col-lg-8 pe-lg-4">
                    <div class="d-inline-flex align-items-center gap-2 hero-tag-pill mb-3">
                        <i class="bx bx-cog font-14"></i>
                        <span>HỆ THỐNG TỐI ƯU HÓA TUYẾN ĐA MỤC TIÊU V4.2 (OPENFREEMAP + GA)</span>
                    </div>
                    <h1 class="hero-title mb-3">
                        Khởi Tạo Lịch Trình Đà Nẵng Cá Nhân Hóa Bằng Thuật Toán AI
                    </h1>
                    <p class="hero-desc mb-0">
                        Giải thuật Di truyền đa mục tiêu kết hợp ma trận khoảng cách thực tế <u>ma_tran_khoang_cachs</u>, dự báo thời tiết <strong>Open-Meteo 16 ngày</strong>, neo khách sạn nghỉ ngơi và kiểm soát chặt chẽ <strong>ngân sách chung cả chuyến đi</strong>.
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
                    <div class="step-header d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="step-num">1</div>
                            <h5 class="step-title mb-0">Thời Gian &amp; Đối Tượng Chuyến Đi</h5>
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
                                <input
                                    type="date"
                                    class="form-control date-input"
                                    :class="{ 'is-invalid border-danger': !!loiNgayThang }"
                                    v-model="bieuMau.ngay_khoi_hanh"
                                    @change="khiDoiNgay"
                                />
                            </div>
                        </div>
                        <div class="col-md-4">
                            <label class="field-label mb-1">
                                <i class="bx bx-calendar text-danger me-1"></i>NGÀY KẾT THÚC
                            </label>
                            <div class="input-date-wrap">
                                <input
                                    type="date"
                                    class="form-control date-input"
                                    :class="{ 'is-invalid border-danger': !!loiNgayThang }"
                                    v-model="bieuMau.ngay_ket_thuc"
                                    @change="khiDoiNgay"
                                />
                            </div>
                        </div>
                        <div class="col-md-4">
                            <label class="field-label mb-1">
                                <i class="bx bx-time text-danger me-1"></i>TỔNG THỜI GIAN &amp; DỰ BÁO
                            </label>
                            <div
                                class="duration-pill d-flex align-items-center justify-content-center gap-2 flex-wrap"
                                :class="{ 'duration-pill-error': !!loiNgayThang && bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc }"
                            >
                                <span class="d-inline-flex align-items-center">
                                    <i
                                        class="bx me-1"
                                        :class="(loiNgayThang && bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc) ? 'bx-error-circle' : (bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc ? 'bx-check-circle' : 'bx-calendar')"
                                    ></i>
                                    {{ (loiNgayThang && bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc) ? 'Ngày không hợp lệ' : chuoiThoiLuong }}
                                </span>
                                <span
                                    v-if="!loiNgayThang"
                                    class="badge rounded-pill font-10 px-2 py-0-5"
                                    :style="trangThaiTamDuBaoDauVao.badgeStyle"
                                >
                                    {{ trangThaiTamDuBaoDauVao.label }}
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Thông báo lỗi ngày đi / ngày kết thúc -->
                    <div
                        v-if="loiNgayThang && bieuMau.ngay_khoi_hanh && bieuMau.ngay_ket_thuc"
                        class="alert alert-danger py-2 px-3 rounded-3 font-12 fw-semibold d-flex align-items-center gap-2 mb-4"
                    >
                        <i class="bx bx-error-circle font-18"></i>
                        <span>{{ loiNgayThang }}</span>
                    </div>
                    <div v-else class="mb-3"></div>

                    <!-- Row 2: Members / Group Type -->
                    <div class="mb-4">
                        <label class="field-label mb-2">
                            <i class="bx bx-group text-danger me-1"></i>SỐ LƯỢNG &amp; THÀNH VIÊN ĐI CÙNG ({{ tongSoKhach }} khách: {{ bieuMau.so_nguoi_lon }} người lớn, {{ bieuMau.so_tre_em }} trẻ em)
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
                                        <input type="number" min="1" max="50" class="form-control text-center fw-bold" v-model.number="bieuMau.so_nguoi_lon" @input="gioiHanSoKhach" />
                                        <button type="button" class="btn btn-outline-secondary" @click="thayDoiSoNguoiLon(1)">+</button>
                                    </div>
                                </div>
                                <div class="col-6 col-md-4">
                                    <label class="field-label mb-1">TRẺ EM</label>
                                    <div class="input-group input-group-sm">
                                        <button type="button" class="btn btn-outline-secondary" @click="thayDoiSoTreEm(-1)">-</button>
                                        <input type="number" min="0" max="30" class="form-control text-center fw-bold" v-model.number="bieuMau.so_tre_em" @input="gioiHanSoKhach" />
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
                        <div class="d-flex align-items-center justify-content-between mb-2 flex-wrap gap-1">
                            <label class="field-label mb-0">
                                <i class="bx bx-navigation text-danger me-1"></i>PHƯƠNG TIỆN DI CHUYỂN CHÍNH (VALHALLA &amp; OPENFREEMAP)
                            </label>
                            <span class="speed-hint">Hệ số vận tốc: {{ goiYVanToc }} ({{ costingValhalla }})</span>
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

                <!-- ================= BƯỚC 2: NGÂN SÁCH CHUNG & NHỊP ĐỘ ================= -->
                <div class="step-card mb-4">
                    <div class="step-header d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="step-num">2</div>
                            <h5 class="step-title mb-0">Ngân Sách Chung &amp; Nhịp Độ Lịch Trình</h5>
                        </div>
                        <span class="step-badge-code">Ràng buộc tổng chi phí &amp; khung giờ</span>
                    </div>

                    <!-- Total Trip Budget (1.000.000đ -> 50.000.000đ + Direct Numeric Input + Quick Chips) -->
                    <div class="budget-section mb-4">
                        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
                            <div>
                                <div class="field-label mb-1">NGÂN SÁCH CHUNG CHO CẢ CHUYẾN ĐI</div>
                                <div class="field-sub">
                                    Tổng hạn mức cho <strong>{{ tongSoKhach }} khách</strong> trong <strong>{{ soNgayChuyenDi }} ngày</strong> (Vé tham quan + Ăn uống + Lưu trú + Di chuyển)
                                </div>
                            </div>
                            <div class="d-flex flex-column align-items-end gap-1">
                                <div class="d-flex align-items-center gap-2">
                                    <div class="input-group input-group-sm" style="width: 195px;">
                                        <span class="input-group-text bg-light fw-bold font-11">VNĐ</span>
                                        <input
                                            type="number"
                                            min="100000"
                                            max="200000000"
                                            step="100000"
                                            class="form-control fw-bold text-end font-13"
                                            :value="bieuMau.ngan_sach"
                                            @input="khiNhapNganSach($event)"
                                            placeholder="VD: 5000000"
                                        />
                                    </div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <span class="budget-big-number">{{ dinhDangTienVND(bieuMau.ngan_sach) }}</span>
                                    <span class="badge rounded-pill font-10 fw-bold px-2 py-1" style="background: #E6F4F8; color: #126782;">
                                        {{ nhanMucNganSach }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div class="stepped-slider-container my-3">
                            <div class="slider-track-wrap">
                                <input
                                    type="range"
                                    class="custom-stepped-slider"
                                    min="1000000"
                                    max="50000000"
                                    step="500000"
                                    :value="giaTriThanhTruotNganSach"
                                    @input="khiKeoThanhNganSach($event)"
                                    :style="{ background: nenThanhTruotNganSach }"
                                    list="budget-notches"
                                />
                                <datalist id="budget-notches">
                                    <option v-for="moc in mocNganSach" :key="moc.giaTri" :value="moc.giaTri"></option>
                                </datalist>

                                <!-- Notch marks 1M - 50M -->
                                <div class="slider-notch-marks">
                                    <div
                                        v-for="moc in mocNganSach"
                                        :key="moc.giaTri"
                                        class="notch-item"
                                        :class="{
                                            'active': Number(bieuMau.ngan_sach) >= moc.giaTri,
                                            'current': Number(bieuMau.ngan_sach) === moc.giaTri
                                        }"
                                        :style="{ left: ((moc.giaTri - 1000000) / 49000000 * 100) + '%' }"
                                        @click="chonMucNganSach(moc.giaTri)"
                                        :title="moc.nhan + ' (' + moc.phanKhuc + ')'"
                                    >
                                        <div class="notch-pin"></div>
                                        <span class="notch-label">{{ moc.nhan }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Realistic Quick Budget Chips -->
                        <div class="d-flex flex-wrap align-items-center gap-2 mt-4 pt-2">
                            <span class="font-11 fw-bold text-muted me-1">Chọn nhanh:</span>
                            <button
                                v-for="chip in chipNganSachNhanh"
                                :key="chip.giaTri"
                                type="button"
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-semibold border transition-all"
                                :class="Number(bieuMau.ngan_sach) === chip.giaTri ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                @click="chonMucNganSach(chip.giaTri)"
                            >
                                {{ chip.nhan }}
                            </button>
                        </div>
                    </div>

                    <!-- Pace selection (ONLY 3 levels, NO X điểm/ngày) -->
                    <div>
                        <label class="field-label mb-2">
                            <i class="bx bx-pulse text-danger me-1"></i>NHỊP ĐỘ THAM QUAN (KHUNG GIỜ TRỌN NGÀY &amp; ĐỆM NGHỈ NGƠI)
                        </label>
                        <div class="row g-2">
                            <div class="col-md-4" v-for="nhipDo in nhipDoChuyenDi" :key="nhipDo.ma">
                                <div
                                    class="selection-box pace-box h-100"
                                    :class="{ 'active': bieuMau.nhip_do === nhipDo.ma }"
                                    @click="bieuMau.nhip_do = nhipDo.ma"
                                >
                                    <div class="d-flex justify-content-between align-items-center gap-1 mb-1">
                                        <span class="pace-name">{{ nhipDo.ten }}</span>
                                        <span class="pace-density-pill" :class="{ 'active-pill': bieuMau.nhip_do === nhipDo.ma }">
                                            {{ nhipDo.khungGioNgay }}
                                        </span>
                                    </div>
                                    <div class="font-11 fw-semibold mb-1" style="color: #126782;">
                                        <i class="bx bx-coffee me-1"></i>{{ nhipDo.nghiTrua }} • Đệm {{ nhipDo.demPhut }}
                                    </div>
                                    <p class="pace-desc mb-0">{{ nhipDo.moTa }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ================= BƯỚC 3: TRỌNG SỐ SỞ THÍCH ================= -->
                <div class="step-card mb-4">
                    <div class="step-header d-flex align-items-center justify-content-between mb-2 flex-wrap gap-2">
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

                <!-- ================= BƯỚC 4: CHỌN ĐỊA ĐIỂM MUỐN ĐI & BẢN ĐỒ TƯƠNG TÁC ================= -->
                <div class="step-card mb-4">
                    <div class="step-header d-flex align-items-center justify-content-between mb-2 flex-wrap gap-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="step-num">4</div>
                            <h5 class="step-title mb-0">Địa Điểm Muốn Đi &amp; Bản Đồ Chọn Điểm Trực Quan</h5>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <span class="badge rounded-pill font-11 px-3 py-1 fw-bold" style="background: #E6F4F8; color: #126782;">
                                Đã chọn {{ danhSachIdDiaDiemChon.length }} điểm
                            </span>
                            <button
                                v-if="danhSachIdDiaDiemChon.length > 0"
                                type="button"
                                class="btn btn-sm btn-outline-danger rounded-pill px-2-5 py-0-5 font-11 fw-semibold"
                                @click="xoaTatCaDiaDiemChon"
                            >
                                <i class="bx bx-trash-alt me-1"></i>Xóa hết
                            </button>
                        </div>
                    </div>

                    <p class="field-sub mb-3">
                        Tìm kiếm trong danh sách bên dưới hoặc <strong>click trực tiếp ghim địa điểm trên bản đồ OpenFreeMap</strong> để ghim/bỏ ghim vào lịch trình (hỗ trợ cả địa điểm tham quan và khách sạn <code>DM09</code>).
                    </p>

                    <div class="row g-3 align-items-stretch">
                        <!-- Left: Selected ordered chips + Cascade search inputs -->
                        <div class="col-12 col-xl-5 d-flex flex-column justify-content-between">
                            <div>
                                <!-- Selected ordered chips -->
                                <div v-if="danhSachDoiTuongDiaDiemChon.length > 0" class="mb-3 p-2-5 rounded-3" style="background: #F8FAFC; border: 1px dashed #CBD5E1;">
                                    <div class="font-10 fw-bold text-muted text-uppercase mb-1-5">Thứ tự điểm bắt buộc đã ghim (click để định vị):</div>
                                    <div class="d-flex flex-wrap gap-1-5">
                                        <span
                                            v-for="(item, sIdx) in danhSachDoiTuongDiaDiemChon"
                                            :key="item.ma_dia_diem"
                                            class="badge rounded-pill px-2-5 py-1 font-11 d-inline-flex align-items-center gap-1 cursor-pointer transition-all"
                                            :style="laKhachSanPoi(item) ? { backgroundColor: '#EDE9FE', color: '#6D28D9', border: '1px solid #C4B5FD' } : { backgroundColor: '#E6F4F8', color: '#126782', border: '1px solid #BAE6FD' }"
                                            @click="focusDiaDiemTrenBanDoChon(item)"
                                            title="Click để định vị điểm này trên bản đồ"
                                        >
                                            <span class="fw-bold">#{{ sIdx + 1 }}</span>
                                            <span class="text-truncate" style="max-width: 140px;">{{ item.ten_dia_diem }}</span>
                                            <span v-if="laKhachSanPoi(item)" class="font-9">(KS)</span>
                                            <i class="bx bx-x font-14" @click.stop="boChonDiaDiemTheoMa(item.ma_dia_diem)" title="Bỏ chọn"></i>
                                        </span>
                                    </div>
                                </div>

                                <!-- Cascade Search Inputs -->
                                <div class="d-flex flex-column gap-2" style="max-height: 315px; overflow-y: auto; padding-right: 2px;">
                                    <div v-for="(oChon, chiSo) in danhSachOChonDiaDiem" :key="chiSo" class="poi-cascade-row position-relative">
                                        <div class="input-group input-group-sm">
                                            <span
                                                class="input-group-text fw-bold font-11"
                                                :style="oChon.ma_dia_diem ? { backgroundColor: '#126782', color: '#FFFFFF', borderColor: '#126782' } : { backgroundColor: '#F5FAFC', color: '#126782' }"
                                            >
                                                #{{ chiSo + 1 }}
                                            </span>
                                            <input
                                                type="text"
                                                class="form-control font-12"
                                                v-model="oChon.tuKhoaTim"
                                                :placeholder="`Tìm tên, địa chỉ, danh mục (Điểm ${chiSo + 1})...`"
                                                @focus="oChon.dangMo = true"
                                                @input="khiNhapTimDiaDiem(chiSo)"
                                                @blur="dongDanhSachGoiYTre(chiSo)"
                                            />
                                            <button
                                                v-if="oChon.ma_dia_diem || danhSachOChonDiaDiem.length > 1"
                                                type="button"
                                                class="btn btn-outline-secondary"
                                                @click="xoaOChonDiaDiem(chiSo)"
                                                title="Xóa địa điểm này"
                                            >
                                                <i class="bx bx-x font-16"></i>
                                            </button>
                                        </div>

                                        <!-- Dropdown gợi ý lọc từ Database + Bản đồ trực tuyến -->
                                        <div v-if="oChon.dangMo" class="poi-search-dropdown shadow-lg rounded-3 bg-white border mt-1">
                                            <div v-if="locDiaDiemChoO(chiSo).length === 0 && (goiYSlotApi[chiSo] || []).length === 0" class="p-3 text-muted font-12 text-center">
                                                Không tìm thấy địa điểm phù hợp
                                            </div>
                                            <button
                                                v-for="diaDiem in locDiaDiemChoO(chiSo)"
                                                :key="diaDiem.ma_dia_diem"
                                                type="button"
                                                class="poi-dropdown-item w-100 text-start border-0 bg-transparent px-3 py-2 d-flex align-items-center justify-content-between gap-2 border-bottom"
                                                @mousedown.prevent="chonDiaDiemChoO(chiSo, diaDiem)"
                                            >
                                                <div class="min-w-0 flex-grow-1">
                                                    <div class="d-flex align-items-center gap-1 flex-wrap">
                                                        <span class="fw-bold font-12 text-dark text-truncate">{{ diaDiem.ten_dia_diem }}</span>
                                                        <span
                                                            class="badge rounded-pill font-9 px-1-5"
                                                            :style="laKhachSanPoi(diaDiem) ? { backgroundColor: '#EDE9FE', color: '#6D28D9' } : { backgroundColor: '#E0F2FE', color: '#0369A1' }"
                                                        >
                                                            {{ diaDiem.ten_danh_muc || (laKhachSanPoi(diaDiem) ? 'Khách sạn' : 'Tham quan') }}
                                                        </span>
                                                    </div>
                                                    <div class="font-10 text-muted text-truncate">
                                                        <code>{{ diaDiem.ma_dia_diem }}</code> • {{ diaDiem.dia_chi || 'Đà Nẵng' }}
                                                    </div>
                                                </div>
                                                <span class="badge bg-light text-primary border font-10 flex-shrink-0">
                                                    {{ Number(diaDiem.gia_tham_khao || 0) > 0 ? dinhDangTienVND(diaDiem.gia_tham_khao) : 'Miễn phí' }}
                                                </span>
                                            </button>

                                            <template v-if="(goiYSlotApi[chiSo] || []).length > 0">
                                                <div class="px-3 py-1 font-9 fw-bold text-uppercase" style="background: #FFFBEB; color: #B45309;">
                                                    🗺️ Gợi ý trực tiếp từ Bản đồ số
                                                </div>
                                                <button
                                                    v-for="extLoc in goiYSlotApi[chiSo]"
                                                    :key="`c-slot-ext-${extLoc.ma_dia_diem}`"
                                                    type="button"
                                                    class="poi-dropdown-item w-100 text-start border-0 bg-transparent px-3 py-2 d-flex align-items-center justify-content-between gap-2 border-bottom"
                                                    @mousedown.prevent="chonDiaDiemChoO(chiSo, extLoc)"
                                                >
                                                    <div class="min-w-0 flex-grow-1">
                                                        <div class="d-flex align-items-center gap-1 flex-wrap">
                                                            <span class="fw-bold font-12 text-dark text-truncate">{{ extLoc.ten_dia_diem }}</span>
                                                            <span class="badge rounded-pill font-9 px-1-5" style="background-color: #FEF3C7; color: #92400E;">Map API</span>
                                                        </div>
                                                        <div class="font-10 text-muted text-truncate">{{ extLoc.dia_chi || extLoc.label }}</div>
                                                    </div>
                                                </button>
                                            </template>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="mt-2 pt-2 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                                <span>Kho Đà Nẵng: <strong class="text-dark">{{ danhSachDiaDiem.length }}</strong> điểm</span>
                                <span v-if="soLuongKhachSanDb > 0">Gồm <strong style="color: #6D28D9;">{{ soLuongKhachSanDb }}</strong> khách sạn DM09</span>
                            </div>

                            <!-- Optional Preferred Hotel Selector (Đồng bộ 100% với Admin Sandbox) -->
                            <div class="mt-2 pt-2 border-top">
                                <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">
                                    🏨 Khách sạn lưu trú ưu tiên (Tùy chọn)
                                </label>
                                <select class="form-select form-select-sm font-11 bg-white" v-model="maKhachSanChon">
                                    <option :value="null">Để AI tự chọn khách sạn tối ưu theo ngân sách</option>
                                    <option v-for="ks in danhSachKhachSanDb" :key="ks.ma_dia_diem" :value="ks.ma_dia_diem">
                                        {{ ks.ten_dia_diem }} ({{ dinhDangTienVND(ks.gia_tham_khao || 0) }}/đêm)
                                    </option>
                                </select>
                            </div>
                        </div>

                        <!-- Right: Interactive OpenFreeMap Selection Map (clientPlannerMap) -->
                        <div class="col-12 col-xl-7 d-flex flex-column">
                            <!-- Live Map Search & Suggestion Bar -->
                            <div class="position-relative mb-2">
                                <div class="input-group input-group-sm">
                                    <span class="input-group-text bg-white border-end-0 text-primary"><i class="bx bx-search-alt"></i></span>
                                    <input
                                        type="text"
                                        v-model="tuKhoaBanDoChon"
                                        @input="onNhapTimBanDoChon"
                                        @focus="moDropdownTimBanDo = true"
                                        @blur="dongDropdownTimBanDoTre"
                                        class="form-control font-11 border-start-0"
                                        placeholder="🔍 Tìm địa điểm trong DB hoặc địa chỉ trực tiếp trên bản đồ..."
                                    />
                                    <button
                                        v-if="tuKhoaBanDoChon"
                                        type="button"
                                        class="btn btn-outline-secondary"
                                        @click="tuKhoaBanDoChon = ''; goiYTimBanDoApi = []; moDropdownTimBanDo = false; veBanDoChonDiem(false)"
                                    >
                                        <i class="bx bx-x"></i>
                                    </button>
                                    <button
                                        type="button"
                                        class="btn btn-light border font-10 fw-semibold"
                                        @click="veBanDoChonDiem(true)"
                                        title="Phóng vừa tất cả ghim đang hiển thị"
                                    >
                                        <i class="bx bx-fullscreen"></i> Toàn cảnh
                                    </button>
                                </div>

                                <!-- Two-Section Map Suggestion Dropdown -->
                                <div
                                    v-if="moDropdownTimBanDo && tuKhoaBanDoChon.trim().length >= 2"
                                    class="position-absolute start-0 end-0 mt-1 bg-white border rounded-3 shadow-lg p-2"
                                    style="z-index: 1250; max-height: 270px; overflow-y: auto;"
                                >
                                    <div class="px-2 py-1 font-10 fw-bold text-uppercase d-flex justify-content-between" style="background: #F0F9FF; color: #126782; border-radius: 6px;">
                                        <span>📍 Có trong Hệ thống (DB)</span>
                                        <span>{{ goiYTimBanDoDb.length }}</span>
                                    </div>
                                    <div v-if="goiYTimBanDoDb.length === 0" class="px-2 py-1-5 font-11 text-muted">Không có điểm khớp trong DB.</div>
                                    <button
                                        v-for="loc in goiYTimBanDoDb"
                                        :key="`cmb-db-${loc.ma_dia_diem}`"
                                        type="button"
                                        class="w-100 text-start btn btn-sm btn-light bg-white border-0 border-bottom rounded-0 px-2 py-1-5 d-flex justify-content-between align-items-center gap-2"
                                        @mousedown.prevent="chonGoiYTrenBanDo(loc, 'database')"
                                    >
                                        <div class="min-w-0 flex-grow-1">
                                            <div class="d-flex align-items-center gap-1 flex-wrap">
                                                <strong class="font-11 text-dark">{{ loc.ten_dia_diem }}</strong>
                                                <code class="font-9 text-muted">{{ loc.ma_dia_diem }}</code>
                                                <span class="badge rounded-pill font-9 px-1-5" style="background: #E0F2FE; color: #0369A1;">{{ loc.ten_danh_muc || 'POI' }}</span>
                                            </div>
                                            <div class="font-10 text-muted text-truncate">{{ loc.dia_chi || 'Đà Nẵng' }}</div>
                                        </div>
                                        <span class="font-10 fw-bold text-success flex-shrink-0">
                                            {{ Number(loc.gia_tham_khao || 0) > 0 ? dinhDangTienVND(loc.gia_tham_khao) : 'Miễn phí' }}
                                        </span>
                                    </button>

                                    <div class="px-2 py-1 mt-1 font-10 fw-bold text-uppercase d-flex justify-content-between" style="background: #FFFBEB; color: #B45309; border-radius: 6px;">
                                        <span>🗺️ Gợi ý trực tiếp từ Bản đồ số (Map API)</span>
                                        <span v-if="dangTimBanDoApi">Đang tìm...</span>
                                    </div>
                                    <div v-if="!dangTimBanDoApi && goiYTimBanDoApi.length === 0" class="px-2 py-1-5 font-11 text-muted">Không có thêm gợi ý bản đồ ngoài DB.</div>
                                    <button
                                        v-for="ext in goiYTimBanDoApi"
                                        :key="`cmb-ext-${ext.ma_dia_diem}`"
                                        type="button"
                                        class="w-100 text-start btn btn-sm btn-light bg-white border-0 border-bottom rounded-0 px-2 py-1-5"
                                        @mousedown.prevent="chonGoiYTrenBanDo(ext, 'map_api')"
                                    >
                                        <div class="d-flex align-items-center justify-content-between gap-2">
                                            <strong class="font-11 text-dark">{{ ext.ten_dia_diem }}</strong>
                                            <span class="badge rounded-pill font-9 px-1-5" style="background: #FEF3C7; color: #92400E;">Map API</span>
                                        </div>
                                        <div class="font-10 text-muted text-truncate">{{ ext.dia_chi || ext.label }}</div>
                                    </button>
                                </div>
                            </div>

                            <!-- Map Filter Bar -->
                            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                                <div class="d-flex flex-wrap align-items-center gap-1">
                                    <button
                                        type="button"
                                        class="btn btn-xs rounded-pill px-2-5 py-1 font-10 fw-bold border"
                                        :class="boLocBanDoChon === 'all' ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                        @click="datBoLocBanDoChon('all')"
                                    >
                                        Tất cả ({{ danhSachDiaDiem.length }})
                                    </button>
                                    <button
                                        type="button"
                                        class="btn btn-xs rounded-pill px-2-5 py-1 font-10 fw-bold border"
                                        :class="boLocBanDoChon === 'activity' ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                        @click="datBoLocBanDoChon('activity')"
                                    >
                                        📍 Tham quan &amp; Ẩm thực ({{ soLuongPoiHoatDongDb }})
                                    </button>
                                    <button
                                        type="button"
                                        class="btn btn-xs rounded-pill px-2-5 py-1 font-10 fw-bold border"
                                        :class="boLocBanDoChon === 'hotel' ? 'text-white' : 'bg-white text-dark'"
                                        :style="boLocBanDoChon === 'hotel' ? { backgroundColor: '#6D28D9', borderColor: '#6D28D9' } : {}"
                                        @click="datBoLocBanDoChon('hotel')"
                                    >
                                        🏨 Khách sạn DM09 ({{ soLuongKhachSanDb }})
                                    </button>
                                    <button
                                        type="button"
                                        class="btn btn-xs rounded-pill px-2-5 py-1 font-10 fw-bold border"
                                        :class="boLocBanDoChon === 'selected' ? 'btn-success text-white border-success' : 'bg-white text-dark'"
                                        @click="datBoLocBanDoChon('selected')"
                                    >
                                        ✓ Đã chọn ({{ danhSachIdDiaDiemChon.length }})
                                    </button>
                                </div>
                                <div class="bg-light rounded-pill px-2 py-0-5 border font-10 d-flex align-items-center gap-1">
                                    <input id="chkClientChamDiemMap" type="checkbox" class="form-check-input m-0 cursor-pointer" v-model="cheDoChamDiemTrenBanDo" />
                                    <label for="chkClientChamDiemMap" class="mb-0 fw-semibold text-dark cursor-pointer">📍 Chấm chọn điểm bất kỳ trên bản đồ</label>
                                </div>
                            </div>

                            <!-- Map Container -->
                            <div class="ofm-map-preview-card flex-grow-1">
                                <div class="map-visual-box" style="height: 320px;">
                                    <div id="clientPlannerMap" style="width: 100%; height: 100%; z-index: 1;"></div>

                                    <!-- Legend Overlay -->
                                    <div class="position-absolute bottom-0 start-0 m-2 bg-white bg-opacity-95 rounded-3 px-2-5 py-1-5 shadow-sm border font-10 d-flex flex-wrap align-items-center gap-2" style="z-index: 900;">
                                        <span class="d-inline-flex align-items-center gap-1">
                                            <span style="width: 10px; height: 10px; border-radius: 50%; background: #126782; display: inline-block; border: 1.5px solid #fff; box-shadow: 0 0 0 1px #126782;"></span>
                                            <strong class="text-dark">#N Đã chọn</strong>
                                        </span>
                                        <span class="d-inline-flex align-items-center gap-1">
                                            <span style="width: 10px; height: 10px; border-radius: 50%; background: #0284C7; display: inline-block;"></span>
                                            <span class="text-muted">Tham quan/Ẩm thực</span>
                                        </span>
                                        <span class="d-inline-flex align-items-center gap-1">
                                            <span style="width: 10px; height: 10px; border-radius: 50%; background: #7C3AED; display: inline-block;"></span>
                                            <span class="text-muted">Khách sạn DM09</span>
                                        </span>
                                    </div>

                                    <!-- Direct Click Mode Switch -->
                                    <div class="position-absolute top-0 end-0 m-2 bg-white bg-opacity-95 rounded-pill px-2-5 py-1 shadow-sm border font-10 d-flex align-items-center gap-1" style="z-index: 900;">
                                        <input id="chkClientChonNhanhMap" type="checkbox" class="form-check-input m-0 cursor-pointer" v-model="chonNhanhKhiClickMap" />
                                        <label for="chkClientChonNhanhMap" class="mb-0 fw-semibold text-dark cursor-pointer">Click ghim chọn ngay</label>
                                    </div>
                                </div>
                            </div>

                            <!-- Focused POI Quick Action Bar -->
                            <div v-if="diemXemBanDo" class="mt-2 p-2 px-3 rounded-3 border d-flex flex-wrap align-items-center justify-content-between gap-2" style="background-color: #F0F9FF; border-color: #BAE6FD !important;">
                                <div class="min-w-0 flex-grow-1">
                                    <div class="d-flex align-items-center gap-1-5 flex-wrap">
                                        <span
                                            class="badge rounded-pill font-9 px-2"
                                            :style="laKhachSanPoi(diemXemBanDo) ? { backgroundColor: '#EDE9FE', color: '#6D28D9' } : { backgroundColor: '#126782', color: '#FFFFFF' }"
                                        >
                                            {{ diemXemBanDo.ten_danh_muc || (laKhachSanPoi(diemXemBanDo) ? 'Khách sạn' : 'POI') }}
                                        </span>
                                        <strong class="font-12 text-dark text-truncate">{{ diemXemBanDo.ten_dia_diem }}</strong>
                                        <code class="font-10 text-muted">{{ diemXemBanDo.ma_dia_diem }}</code>
                                    </div>
                                    <div class="font-10 text-muted text-truncate mt-0-5">
                                        📍 {{ diemXemBanDo.dia_chi || 'Đà Nẵng' }}
                                        <span v-if="diemXemBanDo.gio_mo_cua"> • ⏰ {{ formatGioNgan(diemXemBanDo.gio_mo_cua) }}–{{ formatGioNgan(diemXemBanDo.gio_dong_cua) }}</span>
                                        <span> • 💰 {{ Number(diemXemBanDo.gia_tham_khao || 0) > 0 ? dinhDangTienVND(diemXemBanDo.gia_tham_khao) : 'Miễn phí' }}</span>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold flex-shrink-0"
                                    :class="viTriDiaDiemDaChon(diemXemBanDo.ma_dia_diem) >= 0 ? 'btn-outline-danger bg-white' : 'btn-primary text-white'"
                                    @click="toggleDiaDiemChon(diemXemBanDo)"
                                >
                                    <i class="bx me-1" :class="viTriDiaDiemDaChon(diemXemBanDo.ma_dia_diem) >= 0 ? 'bx-minus-circle' : 'bx-plus-circle'"></i>
                                    <span>{{ viTriDiaDiemDaChon(diemXemBanDo.ma_dia_diem) >= 0 ? `Bỏ chọn (#${viTriDiaDiemDaChon(diemXemBanDo.ma_dia_diem) + 1})` : 'Chọn điểm này' }}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Synced AI Engine Config Strip -->
                <div class="p-2-5 px-3 rounded-3 mb-3 d-flex flex-wrap align-items-center justify-content-between gap-2" style="background: #F0F9FF; border: 1px solid #BAE6FD;">
                    <div class="d-flex align-items-center gap-2 flex-wrap font-11">
                        <span class="badge rounded-pill px-2-5 py-1 fw-bold" style="background: #126782; color: #FFFFFF;">
                            ⚡ Đồng bộ 100% Cấu hình AI Admin
                        </span>
                        <span class="text-dark">
                            Sở thích <strong>{{ trongSoCauHinhDb.so_thich }}%</strong> •
                            Khoảng cách <strong>{{ trongSoCauHinhDb.khoang_cach }}%</strong> •
                            Thời tiết <strong>{{ trongSoCauHinhDb.thoi_tiet }}%</strong> •
                            Ngân sách <strong>{{ trongSoCauHinhDb.chi_phi }}%</strong> •
                            Đánh giá <strong>{{ trongSoCauHinhDb.danh_gia }}%</strong>
                        </span>
                    </div>
                    <span class="font-10 text-muted fw-semibold">
                        GA {{ thamSoGaDb.quan_the }} quần thể × {{ thamSoGaDb.the_he }} thế hệ ({{ thamSoGaDb.chienLuocChonLoc }})
                    </span>
                </div>

                <!-- ================= BOTTOM ACTION BAR (ZERO LLM BUTTONS) ================= -->
                <div class="d-flex flex-wrap align-items-center gap-3 mt-2 mb-4">
                    <button
                        type="button"
                        class="btn-run-algorithm flex-grow-1"
                        @click="chayThuatToanToiUu()"
                        :disabled="dangChayThuatToan || !!loiNgayThang"
                    >
                        <i v-if="!dangChayThuatToan" class="bx bx-rocket font-20 me-2"></i>
                        <span v-else class="spinner-border spinner-border-sm me-2" role="status"></span>
                        <span>{{ dangChayThuatToan ? 'ĐANG TỐI ƯU HÓA LỘ TRÌNH (OPENFREEMAP + GA)...' : 'CHẠY THUẬT TOÁN TỐI ƯU (OPENFREEMAP + GA)' }}</span>
                    </button>

                    <button type="button" class="btn-save-preset" @click="apDungCauHinhMau">
                        <i class="bx bx-bookmark font-18 me-1"></i>
                        <span>Áp Dụng Cấu Hình Đã Lưu</span>
                    </button>
                </div>
            </div>

            <!-- RIGHT COLUMN: SIMULATION STATUS, SUMMARY, WEATHER -->
            <div class="col-xl-4 col-lg-5">
                <!-- ================= CARD 1: TRẠNG THÁI & KẾT QUẢ TỐI ƯU HÓA LỘ TRÌNH ================= -->
                <div class="side-card mb-4">
                    <div class="d-flex align-items-center justify-content-between mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <span class="dot-status-green"></span>
                            <span class="engine-ready-text">{{ dangChayThuatToan ? 'ĐANG TÍNH TOÁN...' : (ketQuaToiUu ? 'ĐÃ TỐI ƯU XONG' : 'ĐÀ NẴNG AI ENGINE READY') }}</span>
                        </div>
                        <span class="badge-version">GA V4.2</span>
                    </div>

                    <h5 class="side-card-title mb-4">Tối Ưu Hóa Lộ Trình AI</h5>

                    <!-- Big Doughnut Gauge -->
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
                            <span class="text-muted">Chặng dừng</span>
                            <strong class="text-dark">{{ ketQuaToiUu ? (ketQuaToiUu.tong_so_diem + ' chặng') : (danhSachIdDiaDiemChon.length > 0 ? (danhSachIdDiaDiemChon.length + ' đã chọn') : '--') }}</strong>
                        </div>
                        <div class="d-flex align-items-center gap-1 font-12">
                            <span class="dot-stat cyan-bg"></span>
                            <span class="text-muted">Thời gian giải</span>
                            <strong class="text-dark">{{ ketQuaToiUu ? (ketQuaToiUu.thoi_gian_tinh_ms + 'ms') : '--' }}</strong>
                        </div>
                    </div>

                    <hr class="divider-subtle my-3" />

                    <!-- Checklist Pipeline -->
                    <div class="pipeline-checklist">
                        <div class="pipeline-title mb-2">TIẾN TRÌNH XỬ LÝ DỮ LIỆU:</div>
                        <div class="pipeline-item" :class="(danhSachIdSoThich.length > 0 || danhSachIdDiaDiemChon.length > 0 || !!ketQuaToiUu) ? 'done' : 'pending'">
                            <i class="bx" :class="(danhSachIdSoThich.length > 0 || danhSachIdDiaDiemChon.length > 0 || !!ketQuaToiUu) ? 'bx-check-circle' : 'bx-radio-circle'"></i>
                            <span>Chọn sở thích (<u>the_so_thich</u>) &amp; điểm muốn đi</span>
                        </div>
                        <div class="pipeline-item" :class="ketQuaToiUu ? 'done' : 'pending'">
                            <i class="bx" :class="ketQuaToiUu ? 'bx-check-circle' : 'bx-radio-circle'"></i>
                            <span>Truy vấn ma trận &amp; chuẩn hóa <u>Open-Meteo 16 ngày</u></span>
                        </div>
                        <div class="pipeline-item" :class="ketQuaToiUu ? 'done' : 'pending'">
                            <i class="bx" :class="ketQuaToiUu ? 'bx-check-circle' : 'bx-radio-circle'"></i>
                            <span>Neo khách sạn, nghỉ trưa &amp; kiểm soát ngân sách chung</span>
                        </div>
                        <div class="pipeline-item" :class="ketQuaToiUu ? 'done' : 'pending'">
                            <i class="bx" :class="ketQuaToiUu ? 'bx-check-circle' : 'bx-radio-circle'"></i>
                            <span>Xuất lịch trình trọn ngày &amp; tuyến Valhalla</span>
                        </div>
                    </div>
                </div>

                <!-- ================= CARD 2: TÓM TẮT LỘ TRÌNH THEO NGÀY ================= -->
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
                            Hãy chọn thời gian, ngân sách chung, sở thích, địa điểm muốn đi và bấm <strong>Chạy Thuật Toán Tối Ưu</strong> để xem lịch trình trọn ngày tại đây.
                        </p>
                    </div>

                    <template v-else>
                        <h6 class="sample-tour-title mb-1">
                            Hành Trình Đà Nẵng ({{ chuoiThoiLuong }} • {{ tongSoKhach }} khách)
                        </h6>
                        <p class="sample-tour-desc mb-3">
                            Tổng chi phí chuyến đi: <strong>{{ ketQuaToiUu.tong_chi_phi_format }} đ</strong> / Ngân sách chung {{ dinhDangTienVND(bieuMau.ngan_sach) }}.
                        </p>

                        <div class="day-segments-list mb-3">
                            <div class="day-segment-row" v-for="nhomNgay in tomTatTheoNgay" :key="nhomNgay.ngay">
                                <span class="segment-text text-truncate" :title="nhomNgay.tenCacDiem">
                                    <strong>{{ nhomNgay.ngay }}<span v-if="nhomNgay.coCauRong"> 🔥</span>:</strong> {{ nhomNgay.tenCacDiem }}
                                </span>
                                <span class="poi-counter-badge">{{ nhomNgay.soDiem }} chặng</span>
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
                            <span v-if="thongTinThoiTiet.emoji" class="font-22">{{ thongTinThoiTiet.emoji }}</span>
                            <i v-else class="bx bx-sun"></i>
                        </div>
                        <div>
                            <div class="weather-headline">Thời Tiết Đà Nẵng: {{ thongTinThoiTiet.nhietDo }}°C - {{ thongTinThoiTiet.nhan }}</div>
                            <div class="weather-sub">{{ thongTinThoiTiet.moTaPhu }}</div>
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
                Hệ thống đang truy vấn ma trận khoảng cách bản đồ OpenFreeMap, đồng bộ dự báo thời tiết Open-Meteo 16 ngày, neo khách sạn nghỉ ngơi và cân bằng tổng ngân sách chuyến đi.
            </p>
            <div class="d-flex align-items-center justify-content-center gap-2 flex-wrap">
                <span class="badge bg-light text-primary border px-3 py-2 rounded-pill font-12"><i class="bx bx-check me-1"></i>Ma trận OpenFreeMap</span>
                <span class="badge bg-light text-success border px-3 py-2 rounded-pill font-12"><i class="bx bx-check me-1"></i>Genetic Algorithm V4.2</span>
                <span class="badge bg-light text-warning border px-3 py-2 rounded-pill font-12"><i class="bx bx-check me-1"></i>Thời tiết &amp; Khung giờ trọn ngày</span>
            </div>
        </div>

        <!-- ================= KẾT QUẢ SINH LỊCH TRÌNH TỐI ƯU V4.2 ================= -->
        <div ref="khungKetQuaToiUu" class="optimal-result-wrapper mt-4 pt-2" v-if="ketQuaToiUu && !dangChayThuatToan">
            <!-- 1. TOP HERO SUMMARY CARD -->
            <div class="optimal-hero-card p-4 p-lg-5 text-white rounded-4 shadow-sm mb-4">
                <div class="row align-items-center g-4">
                    <div class="col-lg-7">
                        <div class="d-inline-flex align-items-center gap-2 hero-tag-pill mb-3">
                            <i class="bx bx-check-shield text-teal font-16"></i>
                            <span>TỐI ƯU OPENFREEMAP + GA HOÀN TẤT ({{ ketQuaToiUu.thoi_gian_tinh_ms }}ms)</span>
                        </div>
                        <h2 class="text-white fw-bold mb-2">
                            Lộ Trình Du Lịch Đà Nẵng {{ ketQuaToiUu.so_ngay }} Ngày {{ ketQuaToiUu.so_dem > 0 ? `${ketQuaToiUu.so_dem} Đêm` : '' }} ({{ tongSoKhach }} Khách)
                        </h2>
                        <p class="hero-overview-text mb-3" style="color: #CBD5E1; font-size: 14px;">
                            Khởi hành từ <strong>{{ ketQuaToiUu.diem_xuat_phat?.ten_dia_diem || 'Trung tâm Đà Nẵng' }}</strong>. Lộ trình gồm <strong>{{ ketQuaToiUu.tong_so_diem }} chặng</strong> ({{ ketQuaToiUu.tong_quang_duong_km }} km), phân bổ trọn ngày từ sáng đến tối kèm nghỉ trưa &amp; neo lưu trú hợp lý.
                        </p>
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <span class="badge rounded-pill px-3 py-2 font-12" style="background: rgba(255, 255, 255, 0.15); border: 1px solid rgba(255, 255, 255, 0.2);">
                                <i class="bx bx-navigation text-gold me-1"></i>{{ tenPhuongTienHienTai }} ({{ goiYVanToc }})
                            </span>
                            <span class="badge rounded-pill px-3 py-2 font-12" style="background: rgba(255, 255, 255, 0.15); border: 1px solid rgba(255, 255, 255, 0.2);">
                                <i class="bx bx-pulse text-gold me-1"></i>Nhịp độ: {{ nhanNhipDoHienTai }}
                            </span>
                            <span v-if="ketQuaToiUu.thoi_tiet_ap_dung" class="badge rounded-pill px-3 py-2 font-12" style="background: rgba(255, 255, 255, 0.15); border: 1px solid rgba(255, 255, 255, 0.2);">
                                {{ ketQuaToiUu.thoi_tiet_ap_dung.emoji || '🌤️' }} {{ ketQuaToiUu.thoi_tiet_ap_dung.nhiet_do }}°C - {{ ketQuaToiUu.thoi_tiet_ap_dung.trang_thai }}
                            </span>
                            <span v-if="ketQuaToiUu.thong_ke_ga?.co_su_kien_cau_rong" class="badge rounded-pill px-3 py-2 font-12 fw-bold" style="background: #EA580C; color: #FFFFFF;">
                                🔥 Có Cầu Rồng phun lửa 21:00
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
                                    <div class="font-11 text-uppercase text-muted-light mb-1">TỔNG CHI PHÍ</div>
                                    <div class="font-22 fw-bold text-white">{{ ketQuaToiUu.tong_chi_phi_format }} đ</div>
                                    <div class="font-10 text-muted-light mt-1">Cho {{ tongSoKhach }} khách ({{ ketQuaToiUu.so_phong || 1 }} phòng)</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="metric-glass-box text-center p-3 rounded-3">
                                    <div class="font-11 text-uppercase text-muted-light mb-1">QUÃNG ĐƯỜNG</div>
                                    <div class="font-22 fw-bold text-teal">{{ ketQuaToiUu.tong_quang_duong_km }} km</div>
                                    <div class="font-10 text-muted-light mt-1">{{ ketQuaToiUu.tong_so_diem }} chặng trọn ngày</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="metric-glass-box text-center p-3 rounded-3">
                                    <div class="font-11 text-uppercase text-muted-light mb-1">NGÂN SÁCH CHUNG</div>
                                    <div class="font-18 fw-bold text-white">{{ dinhDangTienVND(bieuMau.ngan_sach) }}</div>
                                    <div class="font-10 mt-1" :class="ketQuaToiUu.trong_ngan_sach ? 'text-teal' : 'text-warning'">
                                        {{ ketQuaToiUu.trong_ngan_sach ? '✓ Trong ngân sách' : '⚠ Vượt ngân sách' }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 2. PHÂN TÍCH DỰ BÁO THỜI TIẾT & TÁI PHÂN BỔ TRỌNG SỐ ĐỘNG -->
            <div
                v-if="phanTichThoiTiet"
                class="p-4 rounded-4 border mb-4 shadow-sm"
                :style="phanTichThoiTiet.so_ngay_co_du_bao < phanTichThoiTiet.so_ngay_tong
                    ? 'background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 30%, #FFFFFF 100%); border-color: #FDE68A !important;'
                    : 'background: linear-gradient(135deg, #F0F9FF 0%, #FFFFFF 100%); border-color: #BAE6FD !important;'"
            >
                <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <i class="bx bx-cloud-lightning font-20" :style="{ color: phanTichThoiTiet.so_ngay_co_du_bao > 0 ? '#D97706' : '#64748B' }"></i>
                        <h5 class="fw-bold text-navy mb-0 font-15">Phân Tích Dự Báo Thời Tiết Open-Meteo 16 Ngày &amp; Trọng Số Thích Nghi</h5>
                        <span
                            class="badge rounded-pill font-11 px-3 py-1 fw-bold"
                            :style="phanTichThoiTiet.so_ngay_co_du_bao === phanTichThoiTiet.so_ngay_tong
                                ? { backgroundColor: '#DCFCE7', color: '#15803D' }
                                : (phanTichThoiTiet.so_ngay_co_du_bao > 0
                                    ? { backgroundColor: '#FEF3C7', color: '#B45309' }
                                    : { backgroundColor: '#E2E8F0', color: '#334155' })"
                        >
                            Độ phủ dự báo: {{ phanTichThoiTiet.so_ngay_co_du_bao }} / {{ phanTichThoiTiet.so_ngay_tong }} ngày ({{ phanTichThoiTiet.ty_le_phu_du_bao }}%)
                        </span>
                    </div>
                    <span
                        v-if="phanTichThoiTiet.so_ngay_co_du_bao < phanTichThoiTiet.so_ngay_tong"
                        class="badge rounded-pill font-11 px-3 py-1 fw-bold"
                        style="background-color: #D97706; color: #FFFFFF;"
                    >
                        Đã tái phân bổ {{ phanTramThoiTietDaChuyen }}% trọng số thời tiết
                    </span>
                </div>

                <p class="font-12 text-dark mb-3">{{ phanTichThoiTiet.tom_tat }}</p>

                <!-- So sánh trọng số cấu hình vs hiệu dụng (hiện rõ khi có tái phân bổ hoặc luôn cho minh bạch) -->
                <div v-if="coTaiPhanBoTrongSoThoiTiet" class="p-3 rounded-3 bg-white border mb-3">
                    <div class="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-1">
                        <span class="font-12 fw-bold text-dark">
                            So Sánh Trọng Số Cấu Hình vs Trọng Số Hiệu Dụng (Đã Tái Phân Bổ)
                        </span>
                        <span class="font-11 text-muted">
                            Phần trọng số Thời tiết chưa có dữ liệu được chia tỷ lệ thuận sang 4 tiêu chí còn lại (tổng = 100%)
                        </span>
                    </div>
                    <div class="row g-2">
                        <div v-for="wItem in danhSachSoSanhTrongSo" :key="wItem.key" class="col-6 col-md">
                            <div
                                class="p-2 rounded-3 border h-100"
                                :style="wItem.key === 'thoi_tiet' && wItem.delta < 0
                                    ? 'background-color: #FFFBEB; border-color: #F59E0B !important;'
                                    : (wItem.delta > 0 ? 'background-color: #F0FDF4; border-color: #86EFAC !important;' : 'background-color: #F8FAFC;')"
                            >
                                <div class="font-11 fw-bold text-muted text-truncate">{{ wItem.label }}</div>
                                <div class="d-flex align-items-baseline gap-1 mt-1 flex-wrap">
                                    <span class="font-11 text-muted text-decoration-line-through" v-if="Math.abs(wItem.delta) >= 0.05">{{ wItem.cfg }}%</span>
                                    <span class="font-14 fw-bold text-dark">{{ wItem.eff }}%</span>
                                    <span v-if="wItem.delta > 0.05" class="badge font-10 px-1" style="background-color: #DCFCE7; color: #15803D;">+{{ wItem.delta.toFixed(1) }}%</span>
                                    <span v-else-if="wItem.delta < -0.05" class="badge font-10 px-1" style="background-color: #FEE2E2; color: #B91C1C;">{{ wItem.delta.toFixed(1) }}%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Per-day Weather Summary Chips (Object.values) -->
                <div v-if="danhSachThoiTietTungNgay.length > 0" class="d-flex flex-wrap gap-2">
                    <div
                        v-for="(dw, dIdx) in danhSachThoiTietTungNgay"
                        :key="dw.ngay || dIdx"
                        class="px-3 py-2 rounded-3 border bg-white d-flex align-items-center gap-2 font-12 shadow-xs"
                    >
                        <span class="font-18">{{ dw.emoji || '📅' }}</span>
                        <div>
                            <div class="fw-bold text-dark">Ngày {{ dIdx + 1 }} ({{ formatNgayNgan(dw.ngay) }})</div>
                            <div v-if="dw.co_du_bao" class="font-11 text-muted">
                                {{ dw.trang_thai }} •
                                <strong>{{ Math.round(dw.temperature_2m_min ?? 24) }}–{{ Math.round(dw.temperature_2m_max ?? 30) }}°C</strong>
                                • Mưa {{ dw.precipitation_probability_max ?? 0 }}%
                            </div>
                            <div v-else class="font-11" style="color: #B45309;">
                                {{ dw.nguon || 'Ngoài tầm dự báo 16 ngày' }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 2B. PHÂN TÍCH TRỌNG SỐ SỞ THÍCH & ĐỘ KHỚP THẺ (phan_tich_so_thich) -->
            <div v-if="phanTichSoThich" class="p-4 rounded-4 bg-white border shadow-sm mb-4">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <div class="section-icon-badge"><i class="bx bx-slider-alt"></i></div>
                        <div>
                            <h5 class="fw-bold text-navy mb-0 font-15">Phân Tích Trọng Số Sở Thích &amp; Độ Khớp Thẻ</h5>
                            <span class="text-muted font-11">
                                Trọng số hiệu dụng <strong>w_so_thich = {{ wSoThichHieuDungPct }}%</strong>
                                • Điểm sở thích trung bình: <strong>{{ phanTichSoThich.diem_so_thich_trung_binh ?? 0 }}/100</strong>
                            </span>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <span class="badge rounded-pill font-11 px-3 py-1-5 fw-bold" style="background-color: #DCFCE7; color: #15803D;">
                            Khớp sở thích: {{ phanTichSoThich.ty_le_khop_so_thich_pct ?? 0 }}%
                            <span v-if="phanTichSoThich.so_diem_hoat_dong !== undefined">
                                ({{ phanTichSoThich.so_diem_khop_so_thich ?? 0 }}/{{ phanTichSoThich.so_diem_hoat_dong }} điểm)
                            </span>
                        </span>
                    </div>
                </div>

                <div v-if="danhSachChiTietTheSoThich.length > 0" class="d-flex flex-wrap align-items-center gap-2 pt-2 border-top">
                    <span class="font-11 fw-bold text-muted">Thẻ đã chọn:</span>
                    <span
                        v-for="(tagInfo, tIdx) in danhSachChiTietTheSoThich"
                        :key="tagInfo.ten_the || tIdx"
                        class="badge rounded-pill font-11 px-3 py-1 fw-semibold border d-inline-flex align-items-center gap-1"
                        :style="tagInfo.so_diem_khop > 0
                            ? { backgroundColor: '#F0FDF4', color: '#15803D', borderColor: '#86EFAC' }
                            : { backgroundColor: '#F8FAFC', color: '#475569', borderColor: '#CBD5E1' }"
                    >
                        <span>#{{ tagInfo.ten_the }}</span>
                        <span class="opacity-75">({{ tagInfo.trong_so_pct }}%)</span>
                        <span class="fw-bold">• {{ tagInfo.so_diem_khop }} điểm khớp</span>
                    </span>
                </div>
                <div v-else class="font-12 text-muted pt-2 border-top">
                    Chưa chọn thẻ sở thích cụ thể (AI cân bằng đều các nhóm trải nghiệm nổi bật).
                </div>
            </div>

            <!-- 2C. PHÂN TÍCH THÍCH ỨNG THEO MÙA (phan_tich_mua) -->
            <div v-if="phanTichMua" class="p-4 rounded-4 border shadow-sm mb-4" :style="styleNenMuaDuLich(phanTichMua.ma_mua_chinh)">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <div class="section-icon-badge" style="background: #CCFBF1; color: #0F766E;">
                            <span class="font-18">{{ phanTichMua.emoji_mua || '🌤️' }}</span>
                        </div>
                        <div>
                            <h5 class="fw-bold text-navy mb-0 font-15">Phân Tích Thích Ứng Theo Mùa: {{ phanTichMua.ten_mua_chinh }}</h5>
                            <span class="text-muted font-11">
                                <span v-if="phanTichMua.dai_nhiet_do_tb">🌡️ {{ phanTichMua.dai_nhiet_do_tb }} • </span>
                                Trọng số mùa hiệu dụng: <strong>{{ phanTichMua.trong_so_mua_hieu_dung_pct ?? 0 }}%</strong>
                            </span>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <span class="badge rounded-pill font-11 px-3 py-1-5 fw-bold" style="background-color: #DCFCE7; color: #15803D;">
                            Hợp mùa: {{ phanTichMua.ty_le_diem_hop_mua_pct ?? 0 }}%
                        </span>
                        <span class="badge rounded-pill font-11 px-3 py-1-5 fw-bold" style="background-color: #E0F2FE; color: #0369A1;">
                            Điểm mùa TB: {{ phanTichMua.diem_phu_hop_mua_trung_binh ?? 0 }}/100
                        </span>
                    </div>
                </div>

                <p v-if="phanTichMua.dac_trung_mua" class="font-12 text-dark mb-2">
                    {{ phanTichMua.dac_trung_mua }}
                </p>

                <div v-if="Array.isArray(phanTichMua.di_dau_hop_nhat) && phanTichMua.di_dau_hop_nhat.length > 0"
                    class="d-flex flex-wrap align-items-center gap-1-5 mb-2">
                    <span class="font-11 fw-bold text-success me-1">Đi đâu hợp mùa này:</span>
                    <span
                        v-for="(item, idx) in phanTichMua.di_dau_hop_nhat"
                        :key="`mh-${idx}`"
                        class="badge rounded-pill font-11 px-2-5 py-1 fw-semibold border"
                        style="background-color: #DCFCE7; color: #15803D; border-color: #86EFAC !important;"
                    >
                        ✓ {{ item }}
                    </span>
                </div>

                <div v-if="Array.isArray(phanTichMua.nen_han_che) && phanTichMua.nen_han_che.length > 0"
                    class="d-flex flex-wrap align-items-center gap-1-5 mb-2">
                    <span class="font-11 fw-bold me-1" style="color: #B45309;">Nên hạn chế:</span>
                    <span
                        v-for="(item, idx) in phanTichMua.nen_han_che"
                        :key="`mc-${idx}`"
                        class="badge rounded-pill font-11 px-2-5 py-1 fw-semibold border"
                        style="background-color: #FEF3C7; color: #92400E; border-color: #FDE68A !important;"
                    >
                        ⚠ {{ item }}
                    </span>
                </div>

                <div v-if="phanTichMua.loi_khuyen_mua" class="p-2-5 rounded-3 bg-white border font-12 text-secondary">
                    <strong style="color: #0F766E;">💡 Khuyến nghị theo mùa:</strong> {{ phanTichMua.loi_khuyen_mua }}
                </div>
            </div>

            <!-- 3. BẢNG DỰ TOÁN CHI PHÍ TOÀN CHUYẾN ĐI & NGÂN SÁCH DỰ PHÒNG ĐỀ XUẤT -->
            <div v-if="chiTietChiPhi" class="row g-3 mb-4">
                <div class="col-12 col-lg-8">
                    <div class="p-4 rounded-4 bg-white border shadow-sm h-100">
                        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <div class="section-icon-badge"><i class="bx bx-receipt"></i></div>
                                <div>
                                    <h5 class="fw-bold mb-0 text-navy font-15">Dự Toán Chi Phí Toàn Chuyến Đi</h5>
                                    <span class="text-muted font-11">Kiểm soát tổng chi phí theo Ngân sách chung {{ dinhDangTienVND(chiTietChiPhi.ngan_sach) }}</span>
                                </div>
                            </div>
                            <span
                                class="badge rounded-pill font-11 px-3 py-1-5 fw-bold"
                                :style="chiTietChiPhi.trong_ngan_sach ? { backgroundColor: '#DCFCE7', color: '#15803D' } : { backgroundColor: '#FEE2E2', color: '#B91C1C' }"
                            >
                                {{ chiTietChiPhi.trong_ngan_sach
                                    ? `✓ Trong ngân sách (còn dư ${dinhDangTienVND(chiTietChiPhi.chenh_lech_ngan_sach)})`
                                    : `⚠ Vượt ${dinhDangTienVND(Math.abs(chiTietChiPhi.chenh_lech_ngan_sach))}` }}
                            </span>
                        </div>

                        <div class="row g-2 mb-3">
                            <div class="col-6 col-md-3">
                                <div class="p-2-5 rounded-3 bg-light border h-100">
                                    <div class="font-11 text-muted fw-semibold">Vé tham quan</div>
                                    <div class="font-14 fw-bold text-dark mt-1">{{ dinhDangTienVND(chiTietChiPhi.chi_phi_ve) }}</div>
                                </div>
                            </div>
                            <div class="col-6 col-md-3">
                                <div class="p-2-5 rounded-3 bg-light border h-100">
                                    <div class="font-11 text-muted fw-semibold">Ăn uống</div>
                                    <div class="font-14 fw-bold text-dark mt-1">{{ dinhDangTienVND(chiTietChiPhi.chi_phi_an_uong) }}</div>
                                </div>
                            </div>
                            <div class="col-6 col-md-3">
                                <div class="p-2-5 rounded-3 bg-light border h-100">
                                    <div class="font-11 text-muted fw-semibold">Lưu trú ({{ chiTietChiPhi.so_dem }}Đ × {{ chiTietChiPhi.so_phong }}P)</div>
                                    <div class="font-14 fw-bold text-dark mt-1">{{ dinhDangTienVND(chiTietChiPhi.chi_phi_luu_tru) }}</div>
                                </div>
                            </div>
                            <div class="col-6 col-md-3">
                                <div class="p-2-5 rounded-3 bg-light border h-100">
                                    <div class="font-11 text-muted fw-semibold">Di chuyển ({{ tenPhuongTienHienTai }})</div>
                                    <div class="font-14 fw-bold text-dark mt-1">{{ dinhDangTienVND(chiTietChiPhi.chi_phi_di_chuyen) }}</div>
                                </div>
                            </div>
                        </div>

                        <div class="d-flex flex-wrap justify-content-between align-items-center pt-2 border-top gap-2 font-12">
                            <div class="d-flex flex-wrap align-items-center gap-2">
                                <div>
                                    <span class="text-muted">Tổng chi phí dự kiến: </span>
                                    <strong class="font-16" :style="{ color: chiTietChiPhi.trong_ngan_sach ? '#126782' : '#B91C1C' }">
                                        {{ chiTietChiPhi.tong_chi_phi_format }} đ
                                    </strong>
                                    <span class="text-muted ms-1">/ {{ dinhDangTienVND(chiTietChiPhi.ngan_sach) }}</span>
                                </div>
                                <span
                                    class="badge rounded-pill font-11 px-2-5 py-0-5 fw-bold"
                                    :style="chiTietChiPhi.trong_ngan_sach ? { backgroundColor: '#E6F4F8', color: '#126782' } : { backgroundColor: '#FEE2E2', color: '#B91C1C' }"
                                >
                                    Sử dụng {{ tyLeSuDungNganSach }}% ngân sách
                                </span>
                            </div>
                            <span v-if="chiTietChiPhi.don_gia_khach_san > 0" class="font-11 text-muted">
                                Đơn giá phòng đang neo: {{ dinhDangTienVND(chiTietChiPhi.don_gia_khach_san) }}/đêm
                            </span>
                        </div>

                        <div class="progress mt-2" style="height: 6px; background-color: #E2E8F0;">
                            <div
                                class="progress-bar rounded-pill"
                                :style="{ width: Math.min(100, Math.max(0, tyLeSuDungNganSach)) + '%', backgroundColor: chiTietChiPhi.trong_ngan_sach ? '#126782' : '#DC2626' }"
                            ></div>
                        </div>

                        <div v-if="chiTietChiPhi.canh_bao_ngan_sach" class="alert alert-warning py-2 px-3 rounded-3 font-12 fw-semibold mt-3 mb-0">
                            <i class="bx bx-error me-1"></i>{{ chiTietChiPhi.canh_bao_ngan_sach }}
                        </div>
                    </div>
                </div>

                <!-- Highlighted Contingency Reserve Card -->
                <div class="col-12 col-lg-4">
                    <div
                        class="p-4 rounded-4 border shadow-sm h-100 d-flex flex-column justify-content-between"
                        style="background: linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%); border: 1.5px solid #86EFAC !important;"
                    >
                        <div>
                            <div class="d-flex align-items-center justify-content-between gap-2 mb-2 flex-wrap">
                                <span class="badge rounded-pill font-11 px-2-5 py-1 fw-bold" style="background-color: #15803D; color: #FFFFFF;">
                                    <i class="bx bx-shield-quarter me-1"></i>Ngân sách dự phòng đề xuất thêm
                                </span>
                                <span class="font-11 fw-bold text-success">Tối đa 1.000.000 đ</span>
                            </div>
                            <div class="d-flex align-items-baseline justify-content-between gap-2 mt-2 flex-wrap">
                                <div class="font-26 fw-bold" style="color: #15803D;">
                                    {{ chiTietChiPhi.tien_du_phong_format }} đ
                                </div>
                                <span class="badge rounded-pill font-10 px-2 py-0-5 fw-semibold bg-white border text-dark">
                                    Ngân sách chính: {{ tyLeSuDungNganSach }}%
                                </span>
                            </div>
                        </div>
                        <p class="font-12 text-muted mb-0 mt-2">
                            Khoản dự phòng phát sinh (~10% tổng chi phí, luôn chặn trần <strong>&le; 1.000.000 đ</strong>) tách riêng khỏi ngân sách chính để dự trù gửi xe, nước uống &amp; tình huống đột xuất.
                        </p>
                    </div>
                </div>
            </div>

            <!-- 4. CHỖ NGHỈ NGƠI NEO LỊCH TRÌNH & GỢI Ý 3–5 KHÁCH SẠN GẦN ĐÓ -->
            <div v-if="khachSanHienTai" class="hotel-recommend-card p-4 rounded-4 bg-white border shadow-sm mb-4">
                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="section-icon-badge" style="background: #F3E8FF; color: #7E22CE;"><i class="bx bx-hotel"></i></div>
                        <div>
                            <h5 class="fw-bold mb-0 text-navy">Chỗ Nghỉ Ngơi Neo Trong Lịch Trình</h5>
                            <span class="text-muted font-12">Khách sạn làm điểm khởi hành sáng, nghỉ trưa và về nghỉ đêm mỗi ngày</span>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <span v-if="khachSanHienTai.khoang_cach_km !== undefined" class="badge rounded-pill px-3 py-2 font-12 fw-semibold" style="background: #E0F2FE; color: #0369A1;">
                            <i class="bx bx-navigation me-1"></i>Cách cụm tham quan ~{{ khachSanHienTai.khoang_cach_km }} km
                        </span>
                        <span class="badge rounded-pill px-3 py-2 font-12 fw-bold" style="background: #EDE9FE; color: #6D28D9;">
                            Độ phù hợp: {{ khachSanHienTai.fitness_score }}%
                        </span>
                        <button
                            v-if="maKhachSanChon"
                            type="button"
                            class="btn btn-sm btn-outline-secondary rounded-pill px-3 font-11 fw-semibold"
                            @click="tuDongChonLaiKhachSan"
                        >
                            <i class="bx bx-reset me-1"></i>Để AI tự chọn lại
                        </button>
                    </div>
                </div>

                <div class="row align-items-center g-3">
                    <div class="col-md-3">
                        <img :src="khachSanHienTai.hinh_anh" :alt="khachSanHienTai.ten_khach_san" class="rounded-3 w-100 object-fit-cover shadow-sm" style="height: 136px;" />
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
                        <div class="font-18 fw-bold text-primary mb-1">{{ khachSanHienTai.gia_phong_format }}/đêm</div>
                        <div v-if="khachSanHienTai.so_dem > 0" class="font-12 fw-semibold text-dark mb-2">
                            {{ khachSanHienTai.so_dem }} đêm × {{ khachSanHienTai.so_phong }} phòng = <span style="color: #6D28D9;">{{ khachSanHienTai.tong_chi_phi_luu_tru_format }}</span>
                        </div>
                        <span class="badge bg-light text-dark border px-2 py-1 font-11">
                            <i class="bx bxs-star text-warning me-1"></i>{{ khachSanHienTai.avg_rating }} ({{ khachSanHienTai.so_danh_gia }} đánh giá)
                        </span>
                    </div>
                </div>

                <!-- Curated 3-5 Nearby Hotel Suggestions (Click re-runs optimizer) -->
                <div v-if="danhSachKhachSanGoiY.length > 0" class="border-top pt-3 mt-4">
                    <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                        <div class="d-flex align-items-center flex-wrap gap-2 min-w-0">
                            <i class="bx bx-building-house text-primary font-18 flex-shrink-0"></i>
                            <span class="fw-bold font-14 text-navy">Đề xuất {{ danhSachKhachSanGoiY.length }} chỗ nghỉ gần cụm tham quan</span>
                            <span class="text-muted font-11">Bấm "Chọn chỗ nghỉ" để hệ thống tính lại toàn bộ lịch trình &amp; chi phí theo khách sạn mới</span>
                        </div>
                    </div>

                    <div class="row g-3">
                        <div v-for="ks in danhSachKhachSanGoiY" :key="ks.ma_dia_diem" class="col-md-6">
                            <div
                                class="nearby-hotel-item p-3 rounded-3 border h-100 d-flex gap-3 align-items-start"
                                :style="String(ks.ma_dia_diem) === String(khachSanHienTai.ma_dia_diem)
                                    ? 'background: #F5F3FF; border-color: #7C3AED !important;'
                                    : 'background: #F8FAFC;'"
                            >
                                <img :src="ks.hinh_anh" :alt="ks.ten_khach_san" class="rounded-3 object-fit-cover flex-shrink-0 border" style="width: 92px; height: 84px;" />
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
                                            v-if="String(ks.ma_dia_diem) !== String(khachSanHienTai.ma_dia_diem)"
                                            type="button"
                                            class="btn btn-xs btn-primary rounded-pill px-2-5 py-1 font-11 fw-semibold"
                                            :disabled="dangChayThuatToan"
                                            @click="chonKhachSanGoiY(ks)"
                                        >
                                            <i class="bx bx-check-circle me-1"></i>Chọn chỗ nghỉ
                                        </button>
                                        <span
                                            v-else
                                            class="badge rounded-pill px-2-5 py-1 font-11 fw-bold"
                                            style="background-color: #6D28D9; color: #FFFFFF;"
                                        >
                                            <i class="bx bx-check me-1"></i>Đang dùng
                                        </span>
                                        <a
                                            v-if="ks.link_dat_phong"
                                            :href="ks.link_dat_phong"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="btn btn-xs btn-hotel-external rounded-pill px-2-5 py-1 font-11 fw-bold text-white text-decoration-none d-inline-flex align-items-center gap-1"
                                        >
                                            <i class="bx bx-link-external"></i>
                                            <span>Đặt phòng</span>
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

            <!-- 5. LỊCH TRÌNH CHI TIẾT TỪNG NGÀY + BẢN ĐỒ TUYẾN VALHALLA -->
            <div class="card border-0 rounded-4 shadow-sm bg-white p-4 mb-4">
                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="section-icon-badge"><i class="bx bx-calendar"></i></div>
                        <div>
                            <h5 class="fw-bold mb-0 text-navy">Lịch Trình Trọn Ngày &amp; Bản Đồ Tuyến Đường Thực Tế</h5>
                            <span class="text-muted font-12">Tối ưu thứ tự ghé thăm, nghỉ trưa, sự kiện Cầu Rồng 21:00 cuối tuần &amp; chỉ đường Valhalla ({{ costingValhalla }})</span>
                        </div>
                    </div>
                </div>

                <!-- DAY TABS BAR -->
                <div class="day-tabs-bar mb-4">
                    <button
                        type="button"
                        class="day-tab-btn"
                        :class="{ 'active': tabKetQuaDangChon === 'all' }"
                        @click="chonTabKetQua('all')"
                    >
                        <span class="tab-day-num">Toàn bộ lộ trình</span>
                        <span class="tab-day-sub">{{ ketQuaToiUu.tong_so_diem }} chặng • {{ ketQuaToiUu.tong_quang_duong_km }} km</span>
                    </button>
                    <button
                        v-for="ngayItem in ketQuaTheoNgay"
                        :key="ngayItem.ngay_thu_may"
                        type="button"
                        class="day-tab-btn"
                        :class="{ 'active': tabKetQuaDangChon === ngayItem.ngay_thu_may }"
                        @click="chonTabKetQua(ngayItem.ngay_thu_may)"
                    >
                        <span class="tab-day-num d-flex align-items-center gap-1">
                            <span>{{ ngayItem.ngay }}</span>
                            <span v-if="ngayItem.ngay_thuc_te" class="font-11 opacity-75">({{ formatNgayNgan(ngayItem.ngay_thuc_te) }})</span>
                            <span v-if="ngayItem.co_su_kien_cau_rong" title="Cầu Rồng phun lửa 21:00">🔥</span>
                        </span>
                        <span class="tab-day-sub">{{ ngayItem.stops.length }} chặng • {{ ngayItem.tong_km }} km</span>
                    </button>
                </div>

                <!-- 2-COLUMN RESULT SPLIT: TIMELINE LEFT (7) + VALHALLA ROUTE MAP RIGHT (5) -->
                <div class="row g-4">
                    <!-- Timeline Stops -->
                    <div class="col-12 col-xl-7">
                        <div class="d-flex flex-column gap-3">
                            <div v-for="ngayMuc in danhSachNgayHienThi" :key="ngayMuc.ngay_thu_may" class="rounded-4 border bg-white shadow-xs overflow-hidden">
                                <!-- Day Header -->
                                <div
                                    class="p-3 border-bottom d-flex flex-wrap justify-content-between align-items-center gap-2"
                                    :style="ngayMuc.co_su_kien_cau_rong ? 'background: linear-gradient(135deg, #FFF7ED 0%, #FFFBEB 100%);' : 'background-color: #F8FAFC;'"
                                >
                                    <div>
                                        <div class="d-flex align-items-center gap-2 flex-wrap">
                                            <strong class="font-14 text-dark">
                                                {{ ngayMuc.ngay }}<span v-if="ngayMuc.thu_trong_tuan"> — {{ ngayMuc.thu_trong_tuan }}</span>
                                                <span v-if="ngayMuc.ngay_thuc_te"> ({{ formatNgayNgan(ngayMuc.ngay_thuc_te) }})</span>
                                            </strong>
                                            <span v-if="ngayMuc.gio_bat_dau_ngay && ngayMuc.gio_ket_thuc_ngay" class="badge rounded-pill font-11 px-2-5 py-1 fw-semibold" style="background-color: #E6F4F8; color: #126782;">
                                                ⏰ {{ ngayMuc.gio_bat_dau_ngay }} – {{ ngayMuc.gio_ket_thuc_ngay }}
                                            </span>
                                            <span v-if="ngayMuc.co_su_kien_cau_rong" class="badge rounded-pill font-11 px-2-5 py-1 fw-bold" style="background-color: #EA580C; color: #FFFFFF;">
                                                🔥 Cầu Rồng phun lửa 21:00
                                            </span>
                                        </div>
                                        <div class="font-11 text-muted mt-1 d-flex flex-wrap gap-2">
                                            <span>🛣️ {{ ngayMuc.tong_km }} km (~{{ ngayMuc.tong_phut_di_chuyen }} phút di chuyển)</span>
                                            <span v-if="ngayMuc.chi_phi_ngay !== undefined">• 💰 Chi phí ngày: {{ dinhDangTienVND(ngayMuc.chi_phi_ngay) }}</span>
                                        </div>
                                    </div>

                                    <div
                                        v-if="ngayMuc.thoi_tiet"
                                        class="badge rounded-pill font-11 px-2-5 py-1 fw-semibold border"
                                        :style="ngayMuc.thoi_tiet.co_du_bao ? { backgroundColor: '#FEF3C7', color: '#92400E', borderColor: '#FDE68A' } : { backgroundColor: '#F1F5F9', color: '#475569', borderColor: '#CBD5E1' }"
                                    >
                                        {{ ngayMuc.thoi_tiet.emoji || '📅' }}
                                        {{ ngayMuc.thoi_tiet.co_du_bao
                                            ? `${ngayMuc.thoi_tiet.trang_thai} (${Math.round(ngayMuc.thoi_tiet.temperature_2m_min ?? 24)}–${Math.round(ngayMuc.thoi_tiet.temperature_2m_max ?? 30)}°C)`
                                            : 'Ngoài tầm dự báo 16 ngày' }}
                                    </div>
                                </div>

                                <!-- Stops List -->
                                <div class="p-3 d-flex flex-column gap-2">
                                    <div
                                        v-for="diemDung in ngayMuc.stops"
                                        :key="diemDung.buoc"
                                        class="p-3 rounded-3 border stop-detail-card cursor-pointer"
                                        :class="{ 'active-stop-card': idDiemDungChon === diemDung.buoc }"
                                        :style="styleTheDiemDung(diemDung)"
                                        @click="chonDiemDung(diemDung)"
                                    >
                                        <!-- Transit Bar -->
                                        <div
                                            v-if="Number(diemDung.khoang_cach_km || 0) > 0 || Number(diemDung.thoi_gian_di_chuyen_phut || 0) > 0"
                                            class="font-11 text-muted mb-1-5 d-flex align-items-center gap-1"
                                        >
                                            <i class="bx bx-right-arrow-alt text-primary"></i>
                                            <span>Di chuyển từ chặng trước: <strong class="text-dark">{{ diemDung.khoang_cach_km }} km</strong> (~{{ diemDung.thoi_gian_di_chuyen_phut }} phút)</span>
                                        </div>

                                        <div class="d-flex align-items-start justify-content-between gap-2 flex-wrap">
                                            <div class="d-flex align-items-start gap-2-5 min-w-0 flex-grow-1">
                                                <div
                                                    class="stop-badge-circle mt-0-5"
                                                    :style="{ background: mauHuyHieuDiemDung(diemDung) }"
                                                >
                                                    {{ diemDung.la_diem_nghi_khach_san ? '🏨' : (diemDung.la_diem_nghi_tai_cho ? '🍽️' : (diemDung.la_su_kien_cau_rong ? '🔥' : diemDung.buoc)) }}
                                                </div>

                                                <div class="min-w-0 flex-grow-1">
                                                    <div class="d-flex align-items-center gap-1-5 flex-wrap mb-1">
                                                        <h6 class="fw-bold font-14 text-dark mb-0">{{ diemDung.ten_dia_diem }}</h6>
                                                        <span class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" :style="badgeLoaiDiemDung(diemDung).style">
                                                            {{ badgeLoaiDiemDung(diemDung).label }}
                                                        </span>
                                                        <span v-if="diemDung.loai_bua_an" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" :style="styleBadgeBuaAn(diemDung.loai_bua_an)">
                                                            {{ diemDung.badge_bua_an || nhanMacDinhBuaAn(diemDung.loai_bua_an) }}
                                                        </span>
                                                        <span v-if="diemDung.khop_mua_label" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold border" style="background-color: #F0FDFA; color: #0F766E; border-color: #99F6E4 !important;">
                                                            {{ diemDung.khop_mua_label }}
                                                        </span>
                                                        <span v-if="diemDung.duoc_chon_thu_cong" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #126782; color: #FFFFFF;">
                                                            ★ Điểm bạn chọn
                                                        </span>
                                                        <span v-if="diemDung.badge_su_kien" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #EA580C; color: #FFFFFF;">
                                                            {{ diemDung.badge_su_kien }}
                                                        </span>
                                                    </div>

                                                    <div class="font-11 text-muted mb-1">
                                                        <i class="bx bx-map-pin text-danger me-1"></i>{{ diemDung.dia_chi || 'Đà Nẵng' }}
                                                        <span v-if="diemDung.khop_the" class="ms-2 fw-semibold" style="color: #126782;">{{ diemDung.khop_the }}</span>
                                                    </div>

                                                    <div v-if="theKhopNguoiDungList(diemDung).length > 0" class="d-flex flex-wrap align-items-center gap-1 mb-1">
                                                        <span
                                                            v-for="(tagTxt, tIdx) in theKhopNguoiDungList(diemDung)"
                                                            :key="tIdx"
                                                            class="badge rounded-pill font-10 px-2 py-0-5 fw-semibold border"
                                                            style="background-color: #E6F4F8; color: #126782; border-color: #BAE6FD !important;"
                                                        >
                                                            #{{ tagTxt }}
                                                        </span>
                                                    </div>

                                                    <p class="font-12 text-secondary mb-1-5">
                                                        {{ diemDung.mo_ta || diemDung.mo_ta_vi_tri }}
                                                    </p>

                                                    <div class="d-flex flex-wrap align-items-center gap-2 font-11">
                                                        <span :style="styleChiPhiStop(diemDung)">
                                                            💰 {{ hienThiChiPhiStop(diemDung) }}
                                                        </span>
                                                        <a
                                                            v-if="diemDung.link_dat_phong"
                                                            :href="diemDung.link_dat_phong"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            @click.stop
                                                            class="badge rounded-pill font-10 px-2-5 py-0-5 fw-bold text-white text-decoration-none d-inline-flex align-items-center gap-1"
                                                            style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);"
                                                        >
                                                            <i class="bx bx-link-external"></i>
                                                            <span>Đặt phòng</span>
                                                        </a>
                                                        <span v-if="diemDung.avg_rating" class="text-warning fw-semibold">⭐ {{ diemDung.avg_rating }}/5</span>
                                                        <span v-if="!diemDung.la_diem_nghi_khach_san && !diemDung.la_diem_nghi_tai_cho && diemDung.fitness_score" class="text-muted">
                                                            Phù hợp: <strong class="text-dark">{{ diemDung.fitness_score }}%</strong>
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <!-- Exact Time Window Badge -->
                                            <div class="text-end flex-shrink-0">
                                                <span class="badge bg-white text-dark border rounded-pill px-2-5 py-1 font-11 fw-bold">
                                                    <i class="bx bx-time me-1 text-primary"></i>{{ diemDung.gio_bat_dau && diemDung.gio_ket_thuc ? `${diemDung.gio_bat_dau} - ${diemDung.gio_ket_thuc}` : diemDung.khung_gio }}
                                                </span>
                                                <div class="font-10 text-muted mt-1">Bước #{{ diemDung.buoc }}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right Sticky Column: Result Route Map (Valhalla) -->
                    <div class="col-12 col-xl-5">
                        <div class="sticky-result-map">
                            <div class="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
                                <span class="font-11 fw-bold text-muted text-uppercase">
                                    BẢN ĐỒ TUYẾN ĐƯỜNG ({{ tabKetQuaDangChon === 'all' ? 'TOÀN BỘ' : `NGÀY ${tabKetQuaDangChon}` }})
                                </span>
                                <span class="badge rounded-pill font-11 px-2-5 py-1 fw-bold" style="background: #E6F4F8; color: #126782;">
                                    Valhalla ({{ costingValhalla }})
                                </span>
                            </div>

                            <div class="position-relative rounded-4 overflow-hidden border shadow-sm" style="height: 490px; background: #D2E5EE;">
                                <div id="clientResultRouteMap" style="width: 100%; height: 100%; z-index: 1;"></div>

                                <button
                                    type="button"
                                    class="position-absolute top-0 end-0 m-2 btn btn-light btn-sm rounded-circle shadow-sm border p-0 d-flex align-items-center justify-content-center"
                                    style="width: 34px; height: 34px; z-index: 900;"
                                    title="Canh lại toàn bộ tuyến đường"
                                    @click="canhChinhBanDoKetQua"
                                >
                                    <i class="bx bx-current-location font-18" style="color: #126782;"></i>
                                </button>

                                <div class="position-absolute bottom-0 start-0 end-0 m-2 bg-white bg-opacity-95 rounded-3 px-3 py-2 shadow-sm border d-flex justify-content-between align-items-center font-11" style="z-index: 900;">
                                    <span>
                                        <i class="bx bx-navigation text-primary me-1"></i>
                                        Định tuyến <strong>{{ tenPhuongTienHienTai }}</strong> ({{ costingValhalla }})
                                    </span>
                                    <strong class="text-primary">{{ diemDangHienThiTrenBanDoKetQua.length }} điểm dừng</strong>
                                </div>
                            </div>

                            <!-- Compact GA Stats -->
                            <div v-if="ketQuaToiUu.thong_ke_ga" class="mt-3 p-3 rounded-4 bg-light border">
                                <div class="d-flex justify-content-between align-items-center mb-2">
                                    <span class="font-12 fw-bold text-dark"><i class="bx bx-line-chart me-1 text-primary"></i>Hiệu Quả Tối Ưu GA</span>
                                    <span class="badge rounded-pill font-10 px-2 py-0-5" style="background: #E6F4F8; color: #126782;">
                                        {{ ketQuaToiUu.thong_ke_ga.so_the_he_da_chay }} thế hệ
                                    </span>
                                </div>
                                <div class="row g-2 font-11">
                                    <div class="col-6">
                                        <div class="p-2 bg-white rounded-3 border">
                                            <div class="text-muted font-10">Quãng đường tối ưu</div>
                                            <div class="fw-bold text-dark">
                                                {{ ketQuaToiUu.thong_ke_ga.quang_duong_ban_dau_km }} &rarr; <span style="color: #126782;">{{ ketQuaToiUu.thong_ke_ga.quang_duong_toi_uu_km }} km</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <div class="p-2 bg-white rounded-3 border">
                                            <div class="text-muted font-10">Cải thiện Fitness</div>
                                            <div class="fw-bold text-success">
                                                +{{ ketQuaToiUu.thong_ke_ga.cai_thien_phan_tram }}% ({{ ketQuaToiUu.thong_ke_ga.so_diem_bat_buoc_da_xep }}/{{ ketQuaToiUu.thong_ke_ga.so_diem_bat_buoc }} điểm chọn)
                                            </div>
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

                    <div class="d-flex align-items-center gap-3 flex-wrap">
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
import banDoLib, { createOpenFreeMapLayer, fetchValhallaDirectRoute } from '@/utils/openfreemap';

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function dinhDangNgayLocal(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

export default {
    name: 'AiTravelPlannerComponent',
    data() {
        const homNay = new Date();
        const ngayBatDau = new Date(homNay.getFullYear(), homNay.getMonth(), homNay.getDate() + 1);
        const ngayKetThuc = new Date(homNay.getFullYear(), homNay.getMonth(), homNay.getDate() + 3);

        return {
            dangTaiKhoiTao: false,
            dangChayThuatToan: false,
            dangLuuLichTrinh: false,
            lichTrinhDaLuu: null,
            ketQuaToiUu: null,
            maKhachSanChon: null,
            tabKetQuaDangChon: 'all',
            idDiemDungChon: 1,
            duBao16NgayDates: [],
            thongTinThoiTiet: {
                nhietDo: 28,
                nhan: 'Nắng ấm',
                emoji: '🌤️',
                moTaPhu: 'Thuận lợi cho các hoạt động tắm biển và tham quan ngoài trời.'
            },
            bieuMau: {
                ngay_khoi_hanh: dinhDangNgayLocal(ngayBatDau),
                ngay_ket_thuc: dinhDangNgayLocal(ngayKetThuc),
                thanh_vien: 'couple',
                loai_nhom_khac: 'family_kids',
                so_nguoi_lon: 2,
                so_tre_em: 0,
                phuong_tien: 'bike',
                ngan_sach: 5000000,
                nhip_do: 'vua_phai',
                ma_diem_xuat_phat: null
            },
            loaiNhomDi: [
                { ma: 'solo', nhan: 'Đi 1 mình', bieuTuong: 'bx bx-user', soNguoiLon: 1, soTreEm: 0 },
                { ma: 'couple', nhan: 'Cặp đôi (2 người)', bieuTuong: 'bx bxs-heart', soNguoiLon: 2, soTreEm: 0 },
                { ma: 'friends', nhan: 'Nhóm bạn (4 người)', bieuTuong: 'bx bxs-group', soNguoiLon: 4, soTreEm: 0 },
                { ma: 'other', nhan: 'Khác', bieuTuong: 'bx bx-customize', soNguoiLon: 2, soTreEm: 1 }
            ],
            loaiPhuongTien: [
                { ma: 'bike', tieuDe: 'Xe máy tự lái', moTa: 'Linh hoạt, tối ưu hẻm phố', bieuTuong: 'bx bx-cycling', vanToc: '35 km/h' },
                { ma: 'car', tieuDe: 'Ô tô / Taxi Grab', moTa: 'Thoải mái, tránh nắng mưa', bieuTuong: 'bx bx-car', vanToc: '45 km/h' },
                { ma: 'walk', tieuDe: 'Đi bộ & Xe đạp', moTa: 'Chậm rãi khu phố cổ / biển', bieuTuong: 'bx bx-walk', vanToc: '6 km/h' }
            ],
            nhipDoChuyenDi: [
                {
                    ma: 'thong_tha',
                    ten: 'Thong Thả',
                    khungGioNgay: '07:30–21:30',
                    nghiTrua: 'Nghỉ trưa 11:30–14:00',
                    demPhut: '25 phút',
                    moTa: 'Thư giãn sâu (+30% thời lượng tại mỗi điểm), đệm chuyển tiếp 25 phút & nghỉ trưa 2.5 giờ.'
                },
                {
                    ma: 'vua_phai',
                    ten: 'Vừa Phải',
                    khungGioNgay: '07:30–22:00',
                    nghiTrua: 'Nghỉ trưa 11:30–13:30',
                    demPhut: '15 phút',
                    moTa: 'Cân bằng hoàn hảo tham quan, ẩm thực & nghỉ ngơi, thời lượng chuẩn 100%, đệm 15 phút.'
                },
                {
                    ma: 'day_dac',
                    ten: 'Dày Đặc',
                    khungGioNgay: '07:00–22:00',
                    nghiTrua: 'Nghỉ trưa 11:45–13:15',
                    demPhut: '8 phút',
                    moTa: 'Khởi hành sớm, tối đa trải nghiệm (-20% nán lại), đệm chuyển tiếp 8 phút & nghỉ trưa gọn 1.5 giờ.'
                }
            ],
            danhSachIdSoThich: [],
            danhSachSoThich: [],
            danhSachDiaDiem: [],
            danhSachOChonDiaDiem: [
                { tuKhoaTim: '', ma_dia_diem: '', dangMo: false }
            ],
            mocNganSach: [
                { giaTri: 1000000, nhan: '1 Tr', phanKhuc: 'Tiết kiệm' },
                { giaTri: 5000000, nhan: '5 Tr', phanKhuc: 'Tiêu chuẩn' },
                { giaTri: 10000000, nhan: '10 Tr', phanKhuc: 'Thoải mái' },
                { giaTri: 15000000, nhan: '15 Tr', phanKhuc: 'Khá giả' },
                { giaTri: 20000000, nhan: '20 Tr', phanKhuc: 'Cao cấp' },
                { giaTri: 30000000, nhan: '30 Tr', phanKhuc: 'Đoàn / Gia đình' },
                { giaTri: 40000000, nhan: '40 Tr', phanKhuc: 'Thượng hạng' },
                { giaTri: 50000000, nhan: '50 Tr', phanKhuc: 'VIP / Dài ngày' }
            ],
            chipNganSachNhanh: [
                { giaTri: 2000000, nhan: '2.000.000 đ' },
                { giaTri: 5000000, nhan: '5.000.000 đ' },
                { giaTri: 10000000, nhan: '10.000.000 đ' },
                { giaTri: 20000000, nhan: '20.000.000 đ' },
                { giaTri: 35000000, nhan: '35.000.000 đ' }
            ],

            // Interactive input map (Step 4) + Live Map API Suggestions + DB Synced Config
            trongSoCauHinhDb: {
                so_thich: 35,
                khoang_cach: 25,
                thoi_tiet: 15,
                chi_phi: 15,
                danh_gia: 10
            },
            thamSoGaDb: {
                quan_the: 100,
                the_he: 250,
                tiLeLaiGhep: 0.85,
                tiLeDotBien: 0.08,
                chienLuocChonLoc: 'Tournament Selection',
                bao_toan_tot_nhat: true
            },
            danhSachDiaDiemTuyChon: [],
            diemTamBanDo: null,
            moDropdownTimBanDo: false,
            dangTimBanDoApi: false,
            goiYTimBanDoApi: [],
            boHenGioTimBanDo: null,
            goiYSlotApi: {},
            boHenGioSlotTim: {},
            cheDoChamDiemTrenBanDo: false,
            banDoKhachHang: null,
            lopDanhDauBanDo: null,
            boLocBanDoChon: 'all',
            tuKhoaBanDoChon: '',
            diemXemBanDo: null,
            chonNhanhKhiClickMap: false,
            xuLyClickPopupBanDoChon: null,

            // Result route map
            banDoKetQua: null,
            lopDanhDauKetQua: null,
            duongNoiKetQua: null
        };
    },
    computed: {
        loiNgayThang() {
            if (!this.bieuMau.ngay_khoi_hanh || !this.bieuMau.ngay_ket_thuc) {
                return 'Vui lòng chọn đầy đủ ngày khởi hành và ngày kết thúc!';
            }
            const ngayDau = new Date(`${this.bieuMau.ngay_khoi_hanh}T00:00:00`);
            const ngayCuoi = new Date(`${this.bieuMau.ngay_ket_thuc}T00:00:00`);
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
            const ngayDau = new Date(`${this.bieuMau.ngay_khoi_hanh}T00:00:00`);
            const ngayCuoi = new Date(`${this.bieuMau.ngay_ket_thuc}T00:00:00`);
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
        trangThaiTamDuBaoDauVao() {
            if (!this.duBao16NgayDates || this.duBao16NgayDates.length === 0) {
                return {
                    label: 'Kiểm tra 16 ngày khi chạy',
                    badgeStyle: { backgroundColor: '#F1F5F9', color: '#475569' }
                };
            }
            const start = new Date(`${this.bieuMau.ngay_khoi_hanh}T00:00:00`);
            const end = new Date(`${this.bieuMau.ngay_ket_thuc}T00:00:00`);
            const set = new Set(this.duBao16NgayDates);
            let total = 0;
            let covered = 0;
            for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
                total++;
                if (set.has(dinhDangNgayLocal(d))) covered++;
            }
            if (covered === total && total > 0) {
                return {
                    label: `Dự báo ${covered}/${total} ngày`,
                    badgeStyle: { backgroundColor: '#DCFCE7', color: '#15803D' }
                };
            }
            if (covered > 0) {
                return {
                    label: `Một phần (${covered}/${total} ngày)`,
                    badgeStyle: { backgroundColor: '#FEF3C7', color: '#B45309' }
                };
            }
            return {
                label: 'Ngoài tầm 16 ngày',
                badgeStyle: { backgroundColor: '#FEE2E2', color: '#B91C1C' }
            };
        },
        goiYVanToc() {
            const phuongTienTimThay = this.loaiPhuongTien.find(pt => pt.ma === this.bieuMau.phuong_tien);
            return phuongTienTimThay ? phuongTienTimThay.vanToc : '35 km/h';
        },
        tenPhuongTienHienTai() {
            const phuongTienTimThay = this.loaiPhuongTien.find(pt => pt.ma === this.bieuMau.phuong_tien);
            return phuongTienTimThay ? phuongTienTimThay.tieuDe : 'Xe máy tự lái';
        },
        nhanNhipDoHienTai() {
            const found = this.nhipDoChuyenDi.find(p => p.ma === this.bieuMau.nhip_do);
            return found ? `${found.ten} (${found.khungGioNgay})` : 'Vừa Phải (07:30–22:00)';
        },
        costingValhalla() {
            if (this.bieuMau.phuong_tien === 'car') return 'auto';
            if (this.bieuMau.phuong_tien === 'walk') return 'pedestrian';
            return 'motorcycle';
        },
        tongSoKhach() {
            return Math.max(1, Number(this.bieuMau.so_nguoi_lon || 1) + Number(this.bieuMau.so_tre_em || 0));
        },
        // FIX STRING ID BUG: ma_dia_diem là chuỗi ('POI01', ...), KHÔNG dùng > 0!
        danhSachIdDiaDiemChon() {
            const seen = new Set();
            const result = [];
            for (const oChon of this.danhSachOChonDiaDiem) {
                const id = oChon && oChon.ma_dia_diem !== null && oChon.ma_dia_diem !== undefined
                    ? String(oChon.ma_dia_diem).trim()
                    : '';
                if (id && id !== '0' && !seen.has(id)) {
                    seen.add(id);
                    result.push(id);
                }
            }
            return result;
        },
        danhSachDoiTuongDiaDiemChon() {
            const mapById = new Map(
                [...this.danhSachDiaDiem, ...this.danhSachDiaDiemTuyChon].map(d => [String(d.ma_dia_diem), d])
            );
            return this.danhSachIdDiaDiemChon
                .map(maDiaDiem => mapById.get(maDiaDiem))
                .filter(Boolean);
        },
        danhSachKhachSanDb() {
            return this.danhSachDiaDiem.filter(loc => this.laKhachSanPoi(loc));
        },
        goiYTimBanDoDb() {
            const q = (this.tuKhoaBanDoChon || '').trim().toLowerCase();
            if (q.length < 2) return [];
            return this.danhSachDiaDiem
                .filter(loc => {
                    const txt = `${loc.ten_dia_diem || ''} ${loc.dia_chi || ''} ${loc.ten_danh_muc || ''} ${loc.ma_dia_diem || ''}`.toLowerCase();
                    return txt.includes(q);
                })
                .slice(0, 6);
        },
        soLuongKhachSanDb() {
            return this.danhSachDiaDiem.filter(loc => this.laKhachSanPoi(loc)).length;
        },
        soLuongPoiHoatDongDb() {
            return this.danhSachDiaDiem.length - this.soLuongKhachSanDb;
        },
        giaTriThanhTruotNganSach() {
            const giaTri = Number(this.bieuMau.ngan_sach || 1000000);
            return Math.min(50000000, Math.max(1000000, giaTri));
        },
        phanTramNganSach() {
            const phanTram = ((this.giaTriThanhTruotNganSach - 1000000) / 49000000) * 100;
            return Math.max(0, Math.min(100, phanTram));
        },
        nenThanhTruotNganSach() {
            const phanTram = this.phanTramNganSach;
            return `linear-gradient(to right, #126782 0%, #17BEBB ${phanTram}%, #D2E5EE ${phanTram}%, #D2E5EE 100%)`;
        },
        nhanMucNganSach() {
            const giaTri = Number(this.bieuMau.ngan_sach);
            if (giaTri <= 3000000) return 'TIẾT KIỆM';
            if (giaTri <= 8000000) return 'TIÊU CHUẨN';
            if (giaTri <= 15000000) return 'THOẢI MÁI';
            if (giaTri <= 30000000) return 'CAO CẤP';
            return 'VIP / ĐOÀN ĐÔNG';
        },
        mauNenDongHoDo() {
            if (!this.ketQuaToiUu) {
                return 'conic-gradient(#E2E8F0 0% 100%)';
            }
            const diem = Math.min(100, Math.max(0, Number(this.ketQuaToiUu.fitness_tong_the || 0)));
            const mocGiua = Math.round(diem * 0.6);
            return `conic-gradient(#126782 0% ${mocGiua}%, #17BEBB ${mocGiua}% ${diem}%, #D2E5EE ${diem}% 100%)`;
        },
        phanTichThoiTiet() {
            return this.ketQuaToiUu?.phan_tich_thoi_tiet || null;
        },
        danhSachThoiTietTungNgay() {
            const raw = this.phanTichThoiTiet?.chi_tiet_tung_ngay;
            if (!raw) return [];
            return Object.values(raw);
        },
        phanTramThoiTietDaChuyen() {
            if (!this.phanTichThoiTiet) return '0';
            const cfg = Number(this.phanTichThoiTiet.trong_so_cau_hinh?.thoi_tiet ?? 0);
            const eff = Number(this.phanTichThoiTiet.trong_so_hieu_dung?.thoi_tiet ?? 0);
            return Math.max(0, cfg - eff).toFixed(1).replace(/\.0$/, '');
        },
        danhSachSoSanhTrongSo() {
            if (!this.phanTichThoiTiet) return [];
            const cfg = this.phanTichThoiTiet.trong_so_cau_hinh || {};
            const eff = this.phanTichThoiTiet.trong_so_hieu_dung || {};
            const meta = [
                { key: 'so_thich', label: 'Sở thích' },
                { key: 'khoang_cach', label: 'Khoảng cách' },
                { key: 'thoi_tiet', label: 'Thời tiết' },
                { key: 'chi_phi', label: 'Ngân sách' },
                { key: 'danh_gia', label: 'Đánh giá' }
            ];
            return meta.map(m => {
                const c = Number(cfg[m.key] ?? 0);
                const e = Number(eff[m.key] ?? 0);
                return {
                    key: m.key,
                    label: m.label,
                    cfg: c,
                    eff: e,
                    delta: e - c
                };
            });
        },
        coTaiPhanBoTrongSoThoiTiet() {
            if (!this.phanTichThoiTiet) return false;
            return this.phanTichThoiTiet.so_ngay_co_du_bao < this.phanTichThoiTiet.so_ngay_tong
                || this.danhSachSoSanhTrongSo.some(w => Math.abs(w.delta) >= 0.05);
        },
        chiTietChiPhi() {
            return this.ketQuaToiUu?.chi_tiet_chi_phi || null;
        },
        phanTichSoThich() {
            return this.ketQuaToiUu?.phan_tich_so_thich || null;
        },
        phanTichMua() {
            return this.ketQuaToiUu?.phan_tich_mua || null;
        },
        tyLeSuDungNganSach() {
            const c = this.chiTietChiPhi;
            if (!c) return 0;
            if (c.ty_le_su_dung_ngan_sach_pct !== undefined && c.ty_le_su_dung_ngan_sach_pct !== null) {
                return Number(c.ty_le_su_dung_ngan_sach_pct);
            }
            const budget = Math.max(1, Number(c.ngan_sach || this.bieuMau.ngan_sach || 1));
            const total = Number(c.tong_chi_phi || 0);
            return Math.round((total / budget) * 1000) / 10;
        },
        wSoThichHieuDungPct() {
            const pt = this.phanTichSoThich;
            const val = pt?.trong_so_so_thich_hieu_dung_pct
                ?? pt?.w_so_thich
                ?? this.phanTichThoiTiet?.trong_so_hieu_dung?.so_thich
                ?? 0;
            return Number(Number(val || 0).toFixed(1));
        },
        danhSachChiTietTheSoThich() {
            const raw = this.phanTichSoThich?.chi_tiet_tung_the;
            if (!raw) return [];
            const entries = Array.isArray(raw)
                ? raw.map((item, idx) => [item?.ten_the || item?.the || `#${idx + 1}`, item])
                : Object.entries(raw);
            return entries.map(([key, item]) => {
                if (typeof item === 'number') {
                    return { ten_the: key, trong_so_pct: item, so_diem_khop: 0 };
                }
                return {
                    ten_the: item?.ten_the || item?.the || item?.nhan || item?.name || key,
                    trong_so_pct: Number(item?.trong_so_pct ?? item?.trong_so ?? item?.ti_le_pct ?? item?.weight_pct ?? item?.weight ?? 0),
                    so_diem_khop: Number(item?.so_diem_khop ?? item?.matched_count ?? 0)
                };
            });
        },
        ketQuaTheoNgay() {
            if (!this.ketQuaToiUu) return [];
            if (Array.isArray(this.ketQuaToiUu.lich_trinh_chi_tiet) && this.ketQuaToiUu.lich_trinh_chi_tiet.length > 0) {
                return this.ketQuaToiUu.lich_trinh_chi_tiet;
            }
            if (!Array.isArray(this.ketQuaToiUu.ds_diem_dung)) return [];
            const banDoNgay = {};
            this.ketQuaToiUu.ds_diem_dung.forEach(diemDung => {
                const ngayThuMay = Number(diemDung.ngay_thu_may || 1);
                if (!banDoNgay[ngayThuMay]) {
                    banDoNgay[ngayThuMay] = {
                        ngay_thu_may: ngayThuMay,
                        ngay: diemDung.ngay || `Ngày ${ngayThuMay}`,
                        ngay_thuc_te: diemDung.ngay_thuc_te || null,
                        thu_trong_tuan: '',
                        co_su_kien_cau_rong: Boolean(diemDung.la_su_kien_cau_rong),
                        tong_km: 0,
                        tong_phut_di_chuyen: 0,
                        stops: []
                    };
                }
                if (diemDung.la_su_kien_cau_rong) {
                    banDoNgay[ngayThuMay].co_su_kien_cau_rong = true;
                }
                banDoNgay[ngayThuMay].tong_km = Number((banDoNgay[ngayThuMay].tong_km + Number(diemDung.khoang_cach_km ?? diemDung.dist_km ?? 0)).toFixed(1));
                banDoNgay[ngayThuMay].tong_phut_di_chuyen += Number(diemDung.thoi_gian_di_chuyen_phut ?? 0);
                banDoNgay[ngayThuMay].stops.push(diemDung);
            });
            return Object.values(banDoNgay);
        },
        tomTatTheoNgay() {
            return this.ketQuaTheoNgay.map(day => ({
                ngay: day.ngay,
                coCauRong: Boolean(day.co_su_kien_cau_rong),
                soDiem: (day.stops || []).length,
                tenCacDiem: (day.stops || [])
                    .filter(s => !s.la_diem_nghi_khach_san && !s.la_diem_nghi_tai_cho)
                    .map(s => s.ten_dia_diem)
                    .join(' - ') || (day.stops || []).map(s => s.ten_dia_diem).join(' - ')
            }));
        },
        danhSachNgayHienThi() {
            if (this.tabKetQuaDangChon === 'all') {
                return this.ketQuaTheoNgay;
            }
            return this.ketQuaTheoNgay.filter(d => d.ngay_thu_may === this.tabKetQuaDangChon);
        },
        diemDangHienThiTrenBanDoKetQua() {
            const stops = this.ketQuaToiUu?.ds_diem_dung || [];
            if (this.tabKetQuaDangChon === 'all') return stops;
            return stops.filter(s => Number(s.ngay_thu_may) === Number(this.tabKetQuaDangChon));
        },
        khachSanHienTai() {
            return this.ketQuaToiUu?.khach_san_chon || null;
        },
        danhSachKhachSanGoiY() {
            if (!this.ketQuaToiUu) return [];
            const goiY = Array.isArray(this.ketQuaToiUu.goi_y_khach_san) ? this.ketQuaToiUu.goi_y_khach_san : [];
            if (goiY.length > 0) return goiY;
            return Array.isArray(this.ketQuaToiUu.khach_san_gan_nhat) ? this.ketQuaToiUu.khach_san_gan_nhat : [];
        }
    },
    mounted() {
        this.taiDuLieuKhoiTao();
        this.taiDuBao16Ngay();
        this.$nextTick(() => {
            this.khoiTaoBanDoChonDiem();
        });
    },
    beforeUnmount() {
        if (this.boHenGioTimBanDo) clearTimeout(this.boHenGioTimBanDo);
        Object.values(this.boHenGioSlotTim || {}).forEach(t => {
            if (t) clearTimeout(t);
        });
        const selEl = document.getElementById('clientPlannerMap');
        if (selEl && this.xuLyClickPopupBanDoChon) {
            selEl.removeEventListener('click', this.xuLyClickPopupBanDoChon);
        }
        if (this.banDoKhachHang) {
            this.banDoKhachHang.remove();
            this.banDoKhachHang = null;
        }
        if (this.banDoKetQua) {
            this.banDoKetQua.remove();
            this.banDoKetQua = null;
        }
    },
    methods: {
        // ---------------- FORMAT & HELPERS ----------------
        dinhDangTienVND(giaTri) {
            if (giaTri === null || giaTri === undefined || Number.isNaN(Number(giaTri))) return '0 đ';
            return new Intl.NumberFormat('vi-VN').format(Math.round(Number(giaTri))) + ' đ';
        },
        formatNgayNgan(dateStr) {
            if (!dateStr) return '';
            const parts = String(dateStr).split('-');
            if (parts.length === 3) return `${parts[2]}/${parts[1]}`;
            return dateStr;
        },
        formatGioNgan(timeStr) {
            if (!timeStr) return '';
            return String(timeStr).slice(0, 5);
        },
        laKhachSanPoi(loc) {
            if (!loc) return false;
            const maDm = String(loc.ma_danh_muc || '');
            const tenDm = String(loc.ten_danh_muc || '').toLowerCase();
            return maDm === 'DM09'
                || maDm === '9'
                || tenDm.includes('khách sạn')
                || tenDm.includes('resort')
                || tenDm.includes('nghỉ dưỡng')
                || tenDm.includes('lưu trú');
        },
        viTriDiaDiemDaChon(maDiaDiem) {
            const target = String(maDiaDiem || '').trim();
            if (!target) return -1;
            return this.danhSachIdDiaDiemChon.indexOf(target);
        },

        // ---------------- INPUT HANDLERS ----------------
        khiDoiNgay() {
            this.maKhachSanChon = null;
            if (this.loiNgayThang && this.$toast) {
                this.$toast.error(this.loiNgayThang);
            }
        },
        khiKeoThanhNganSach(event) {
            this.bieuMau.ngan_sach = Number(event.target.value || 1000000);
            this.maKhachSanChon = null;
        },
        khiNhapNganSach(event) {
            const raw = Number(event.target.value);
            if (!Number.isFinite(raw) || raw < 100000) {
                this.bieuMau.ngan_sach = Math.max(0, Number.isFinite(raw) ? raw : 0);
                return;
            }
            this.bieuMau.ngan_sach = Math.round(raw);
            this.maKhachSanChon = null;
        },
        chonMucNganSach(gia) {
            this.bieuMau.ngan_sach = gia;
            this.maKhachSanChon = null;
        },
        chonLoaiNhom(nhom) {
            this.bieuMau.thanh_vien = nhom.ma;
            this.maKhachSanChon = null;
            if (nhom.ma === 'other') {
                this.khiDoiNhomKhac();
            } else {
                this.bieuMau.so_nguoi_lon = nhom.soNguoiLon;
                this.bieuMau.so_tre_em = nhom.soTreEm;
            }
        },
        khiDoiNhomKhac() {
            this.maKhachSanChon = null;
            if (this.bieuMau.loai_nhom_khac === 'family_kids') {
                this.bieuMau.so_nguoi_lon = 2;
                this.bieuMau.so_tre_em = 1;
            } else {
                this.bieuMau.so_nguoi_lon = 6;
                this.bieuMau.so_tre_em = 0;
            }
        },
        thayDoiSoNguoiLon(thayDoi) {
            this.maKhachSanChon = null;
            const giaTriTiep = Number(this.bieuMau.so_nguoi_lon || 1) + thayDoi;
            this.bieuMau.so_nguoi_lon = Math.max(1, Math.min(50, giaTriTiep));
        },
        thayDoiSoTreEm(thayDoi) {
            this.maKhachSanChon = null;
            const giaTriTiep = Number(this.bieuMau.so_tre_em || 0) + thayDoi;
            this.bieuMau.so_tre_em = Math.max(0, Math.min(30, giaTriTiep));
        },
        gioiHanSoKhach() {
            this.maKhachSanChon = null;
            this.bieuMau.so_nguoi_lon = Math.max(1, Math.min(50, Number(this.bieuMau.so_nguoi_lon || 1)));
            this.bieuMau.so_tre_em = Math.max(0, Math.min(30, Number(this.bieuMau.so_tre_em || 0)));
        },

        // ---------------- LOAD INITIAL DATA & WEATHER ----------------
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
                    this.danhSachIdSoThich = [];

                    const danhSachDiem = phanHoi.data.dia_diems || [];
                    this.danhSachDiaDiem = danhSachDiem;

                    if (phanHoi.data.trong_so) {
                        this.trongSoCauHinhDb = {
                            so_thich: Number(phanHoi.data.trong_so.so_thich ?? 35),
                            khoang_cach: Number(phanHoi.data.trong_so.khoang_cach ?? 25),
                            thoi_tiet: Number(phanHoi.data.trong_so.thoi_tiet ?? 15),
                            chi_phi: Number(phanHoi.data.trong_so.chi_phi ?? 15),
                            danh_gia: Number(phanHoi.data.trong_so.danh_gia ?? 10)
                        };
                    }
                    if (phanHoi.data.tham_so_ga) {
                        this.thamSoGaDb = {
                            ...this.thamSoGaDb,
                            ...phanHoi.data.tham_so_ga
                        };
                    }

                    const thoiTiet = phanHoi.data.thoi_tiet_da_nang;
                    if (thoiTiet) {
                        this.thongTinThoiTiet = {
                            nhietDo: thoiTiet.nhiet_do ?? 28,
                            nhan: thoiTiet.trang_thai || 'Nắng ấm',
                            emoji: thoiTiet.emoji || '🌤️',
                            moTaPhu: thoiTiet.khuyen_nghi_ai || 'Thuận lợi cho các hoạt động tham quan Đà Nẵng.'
                        };
                    }
                }
            } catch (loi) {
                console.warn('Lỗi tải dữ liệu khởi tạo AI:', loi);
            } finally {
                this.dangTaiKhoiTao = false;
                this.apDungThamSoTuTrangChu();
                this.$nextTick(() => {
                    this.veBanDoChonDiem(true);
                });
            }
        },
        taiDuBao16Ngay() {
            api.get('/api/thoi-tiet/get-data')
                .then(res => {
                    if (res.data?.success && res.data.data?.daily && res.data.is_real_forecast && Array.isArray(res.data.data.daily.time)) {
                        this.duBao16NgayDates = res.data.data.daily.time;
                    }
                    if (res.data?.success && res.data.data?.current) {
                        const c = res.data.data.current;
                        const code = Number(c.weather_code ?? 1);
                        const nhietDo = Math.round(Number(c.temperature_2m ?? this.thongTinThoiTiet.nhietDo));
                        const emoji = code === 0 ? '☀️' : ([1, 2].includes(code) ? '🌤️' : (code === 3 ? '☁️' : (code >= 51 ? '🌧️' : '🌤️')));
                        this.thongTinThoiTiet = {
                            ...this.thongTinThoiTiet,
                            nhietDo,
                            emoji
                        };
                    }
                })
                .catch(() => {});
        },
        apDungThamSoTuTrangChu() {
            const truyVan = this.$route && this.$route.query ? this.$route.query : {};
            if (!truyVan.destination && !truyVan.duration && !truyVan.budget && !truyVan.guests && !truyVan.hobby) return;

            if (truyVan.duration) {
                const khopSoNgay = String(truyVan.duration).match(/(\d+)/);
                const soNgay = khopSoNgay ? Math.max(1, Math.min(14, parseInt(khopSoNgay[1], 10))) : 3;
                const ngayBatDauMacDinh = dinhDangNgayLocal(new Date(Date.now() + 86400000));
                if (!this.bieuMau.ngay_khoi_hanh) {
                    this.bieuMau.ngay_khoi_hanh = ngayBatDauMacDinh;
                }
                const ngayKhoiHanh = new Date(`${this.bieuMau.ngay_khoi_hanh}T00:00:00`);
                if (!Number.isNaN(ngayKhoiHanh.getTime())) {
                    ngayKhoiHanh.setDate(ngayKhoiHanh.getDate() + (soNgay - 1));
                    this.bieuMau.ngay_ket_thuc = dinhDangNgayLocal(ngayKhoiHanh);
                }
            }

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
                        this.bieuMau.ngan_sach = Math.max(1000000, Math.min(50000000, giaTriChuanHoa));
                    }
                }
            }

            if (truyVan.guests) {
                const chuoiKhach = String(truyVan.guests).toLowerCase();
                if (chuoiKhach.includes('solo') || chuoiKhach.startsWith('1 ')) {
                    this.bieuMau.so_nguoi_lon = 1;
                    this.bieuMau.thanh_vien = 'solo';
                } else if (chuoiKhach.includes('cặp đôi') || chuoiKhach.startsWith('2 ')) {
                    this.bieuMau.so_nguoi_lon = 2;
                    this.bieuMau.thanh_vien = 'couple';
                } else if (chuoiKhach.includes('3 - 4') || chuoiKhach.includes('gia đình')) {
                    this.bieuMau.so_nguoi_lon = 4;
                    this.bieuMau.thanh_vien = 'friends';
                } else if (chuoiKhach.includes('5 - 10') || chuoiKhach.includes('đoàn')) {
                    this.bieuMau.so_nguoi_lon = 6;
                    this.bieuMau.thanh_vien = 'other';
                    this.bieuMau.loai_nhom_khac = 'large_group';
                } else {
                    const khopSoKhach = chuoiKhach.match(/(\d+)/);
                    if (khopSoKhach) {
                        const soLuong = Math.max(1, Math.min(50, parseInt(khopSoKhach[1], 10)));
                        this.bieuMau.so_nguoi_lon = soLuong;
                        this.bieuMau.thanh_vien = soLuong === 1 ? 'solo' : (soLuong === 2 ? 'couple' : (soLuong <= 5 ? 'friends' : 'other'));
                    }
                }
            }

            if (truyVan.destination && String(truyVan.destination).trim() !== 'Đà Nẵng' && this.danhSachDiaDiem.length > 0) {
                const diemDenThuong = String(truyVan.destination).toLowerCase();
                const danhSachTuKhoa = diemDenThuong.split(/&|-|,/).map(c => c.trim()).filter(Boolean);
                const diemTimThay = this.danhSachDiaDiem.find(diaDiem => {
                    const tenDiaDiem = (diaDiem.ten_dia_diem || '').toLowerCase();
                    return tenDiaDiem.includes(diemDenThuong) || danhSachTuKhoa.some(tuKhoa => tuKhoa.length >= 3 && tenDiaDiem.includes(tuKhoa));
                });
                if (diemTimThay) {
                    this.danhSachOChonDiaDiem = [
                        { tuKhoaTim: diemTimThay.ten_dia_diem, ma_dia_diem: String(diemTimThay.ma_dia_diem), dangMo: false },
                        { tuKhoaTim: '', ma_dia_diem: '', dangMo: false }
                    ];
                }
            }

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

        // ---------------- POI SELECTION SLOTS + INTERACTIVE INPUT MAP ----------------
        locDiaDiemChoO(chiSo) {
            const oChon = this.danhSachOChonDiaDiem[chiSo];
            const tuKhoa = (oChon?.tuKhoaTim || '').trim().toLowerCase();
            const dsIdDaChonOChonKhac = new Set(
                this.danhSachOChonDiaDiem
                    .filter((_, chiSoKhac) => chiSoKhac !== chiSo)
                    .map(o => (o && o.ma_dia_diem !== null && o.ma_dia_diem !== undefined ? String(o.ma_dia_diem).trim() : ''))
                    .filter(id => id && id !== '0')
            );
            return this.danhSachDiaDiem
                .filter(diaDiem => !dsIdDaChonOChonKhac.has(String(diaDiem.ma_dia_diem)))
                .filter(diaDiem => {
                    if (!tuKhoa) return true;
                    const ten = (diaDiem.ten_dia_diem || '').toLowerCase();
                    const diaChi = (diaDiem.dia_chi || '').toLowerCase();
                    const danhMuc = (diaDiem.ten_danh_muc || '').toLowerCase();
                    const ma = (diaDiem.ma_dia_diem || '').toLowerCase();
                    return ten.includes(tuKhoa) || diaChi.includes(tuKhoa) || danhMuc.includes(tuKhoa) || ma.includes(tuKhoa);
                })
                .slice(0, 15);
        },
        luuDiemTuyChonNeuCan(loc) {
            if (!loc || !loc.ma_dia_diem) return;
            const id = String(loc.ma_dia_diem).trim();
            const inDb = this.danhSachDiaDiem.some(d => String(d.ma_dia_diem) === id);
            if (!inDb && !this.danhSachDiaDiemTuyChon.some(d => String(d.ma_dia_diem) === id)) {
                this.danhSachDiaDiemTuyChon.push({
                    ...loc,
                    ma_dia_diem: id,
                    ma_danh_muc: loc.ma_danh_muc || 'DM01',
                    ten_danh_muc: loc.ten_danh_muc || 'Gợi ý bản đồ trực tiếp',
                    gia_tham_khao: Number(loc.gia_tham_khao || 0),
                    gio_mo_cua: loc.gio_mo_cua || '07:00',
                    gio_dong_cua: loc.gio_dong_cua || '22:00',
                    thoi_luong_tham_quan: Number(loc.thoi_luong_tham_quan || 60)
                });
            }
        },
        khiNhapTimDiaDiem(chiSo) {
            const oChon = this.danhSachOChonDiaDiem[chiSo];
            if (oChon) {
                oChon.dangMo = true;
                if (oChon.ma_dia_diem) {
                    const allKnown = [...this.danhSachDiaDiem, ...this.danhSachDiaDiemTuyChon];
                    const diemKhop = allKnown.find(d => String(d.ma_dia_diem) === String(oChon.ma_dia_diem));
                    if (!diemKhop || diemKhop.ten_dia_diem !== oChon.tuKhoaTim) {
                        oChon.ma_dia_diem = '';
                        this.veBanDoChonDiem(false);
                    }
                }
                const q = (oChon.tuKhoaTim || '').trim();
                if (this.boHenGioSlotTim[chiSo]) clearTimeout(this.boHenGioSlotTim[chiSo]);
                if (q.length >= 2) {
                    this.boHenGioSlotTim[chiSo] = setTimeout(async () => {
                        try {
                            const res = await api.get('/api/dia-diem/goi-y-dia-chi', { params: { q }, timeout: 5000 });
                            if (res.data && (res.data.status || res.data.success)) {
                                this.goiYSlotApi = {
                                    ...this.goiYSlotApi,
                                    [chiSo]: Array.isArray(res.data.map_items) ? res.data.map_items : []
                                };
                            }
                        } catch (e) { /* ignore */ }
                    }, 300);
                } else {
                    this.goiYSlotApi = { ...this.goiYSlotApi, [chiSo]: [] };
                }
            }
        },
        chonDiaDiemChoO(chiSo, diaDiem) {
            const oChon = this.danhSachOChonDiaDiem[chiSo];
            if (!oChon || !diaDiem) return;
            this.luuDiemTuyChonNeuCan(diaDiem);
            oChon.ma_dia_diem = String(diaDiem.ma_dia_diem);
            oChon.tuKhoaTim = diaDiem.ten_dia_diem;
            oChon.dangMo = false;

            if (chiSo === this.danhSachOChonDiaDiem.length - 1 && this.danhSachOChonDiaDiem.length < 12) {
                this.danhSachOChonDiaDiem.push({ tuKhoaTim: '', ma_dia_diem: '', dangMo: false });
            }
            this.diemXemBanDo = diaDiem;
            this.veBanDoChonDiem(false);
            this.canChinhBanDoChonDiem(diaDiem);
        },
        onNhapTimBanDoChon() {
            const q = (this.tuKhoaBanDoChon || '').trim();
            this.veBanDoChonDiem(false);
            if (q.length < 2) {
                this.moDropdownTimBanDo = false;
                this.goiYTimBanDoApi = [];
                return;
            }
            this.moDropdownTimBanDo = true;
            if (this.boHenGioTimBanDo) clearTimeout(this.boHenGioTimBanDo);
            this.boHenGioTimBanDo = setTimeout(async () => {
                this.dangTimBanDoApi = true;
                try {
                    const res = await api.get('/api/dia-diem/goi-y-dia-chi', { params: { q }, timeout: 6000 });
                    if (res.data && (res.data.status || res.data.success)) {
                        this.goiYTimBanDoApi = Array.isArray(res.data.map_items) ? res.data.map_items : [];
                    }
                } catch (e) {
                    this.goiYTimBanDoApi = [];
                } finally {
                    this.dangTimBanDoApi = false;
                }
            }, 300);
        },
        dongDropdownTimBanDoTre() {
            setTimeout(() => {
                this.moDropdownTimBanDo = false;
            }, 180);
        },
        chonGoiYTrenBanDo(item, source) {
            this.moDropdownTimBanDo = false;
            if (!item) return;
            if (source === 'map_api') {
                this.luuDiemTuyChonNeuCan(item);
                this.diemTamBanDo = item;
            } else {
                this.diemTamBanDo = null;
            }
            this.diemXemBanDo = item;
            this.tuKhoaBanDoChon = '';
            this.veBanDoChonDiem(false);
            const lat = Number(item.vi_do ?? item.lat);
            const lng = Number(item.kinh_do ?? item.lon);
            if (this.banDoKhachHang && Number.isFinite(lat) && Number.isFinite(lng)) {
                this.banDoKhachHang.flyTo([lat, lng], 15.5, { duration: 0.45 });
            }
            this.$nextTick(() => {
                if (this.lopDanhDauBanDo) {
                    this.lopDanhDauBanDo.eachLayer((layer) => {
                        if (layer._poiId && String(layer._poiId) === String(item.ma_dia_diem)) {
                            layer.openPopup();
                        }
                    });
                }
            });
        },
        xoaOChonDiaDiem(chiSo) {
            if (this.danhSachOChonDiaDiem.length <= 1) {
                this.danhSachOChonDiaDiem[0] = { tuKhoaTim: '', ma_dia_diem: '', dangMo: false };
            } else {
                this.danhSachOChonDiaDiem.splice(chiSo, 1);
                const oCuoi = this.danhSachOChonDiaDiem[this.danhSachOChonDiaDiem.length - 1];
                if (oCuoi && oCuoi.ma_dia_diem && this.danhSachOChonDiaDiem.length < 12) {
                    this.danhSachOChonDiaDiem.push({ tuKhoaTim: '', ma_dia_diem: '', dangMo: false });
                }
            }
            this.maKhachSanChon = null;
            this.veBanDoChonDiem(false);
        },
        boChonDiaDiemTheoMa(maDiaDiem) {
            const target = String(maDiaDiem || '').trim();
            if (!target) return;
            const conLai = this.danhSachOChonDiaDiem.filter(
                o => o.ma_dia_diem && String(o.ma_dia_diem).trim() !== target
            );
            this.danhSachOChonDiaDiem = conLai.length > 0
                ? [...conLai, ...(conLai.length < 12 ? [{ tuKhoaTim: '', ma_dia_diem: '', dangMo: false }] : [])]
                : [{ tuKhoaTim: '', ma_dia_diem: '', dangMo: false }];
            this.maKhachSanChon = null;
            this.veBanDoChonDiem(false);
        },
        xoaTatCaDiaDiemChon() {
            this.danhSachOChonDiaDiem = [{ tuKhoaTim: '', ma_dia_diem: '', dangMo: false }];
            this.maKhachSanChon = null;
            this.veBanDoChonDiem(true);
        },
        toggleDiaDiemChon(loc) {
            if (!loc) return;
            const id = String(loc.ma_dia_diem || '').trim();
            if (!id || id === '0') return;
            this.luuDiemTuyChonNeuCan(loc);
            const existingIdx = this.viTriDiaDiemDaChon(id);
            if (existingIdx >= 0) {
                this.boChonDiaDiemTheoMa(id);
                this.diemXemBanDo = loc;
                this.canChinhBanDoChonDiem(loc);
                return;
            }
            const emptyIdx = this.danhSachOChonDiaDiem.findIndex(o => !o.ma_dia_diem || String(o.ma_dia_diem).trim() === '');
            if (emptyIdx >= 0) {
                this.chonDiaDiemChoO(emptyIdx, loc);
            } else if (this.danhSachOChonDiaDiem.length < 12) {
                this.danhSachOChonDiaDiem.push({ tuKhoaTim: loc.ten_dia_diem, ma_dia_diem: id, dangMo: false });
                if (this.danhSachOChonDiaDiem.length < 12) {
                    this.danhSachOChonDiaDiem.push({ tuKhoaTim: '', ma_dia_diem: '', dangMo: false });
                }
                this.diemXemBanDo = loc;
                this.maKhachSanChon = null;
                this.veBanDoChonDiem(false);
                this.canChinhBanDoChonDiem(loc);
            } else if (this.$toast) {
                this.$toast.warning('Bạn chỉ có thể ghim tối đa 12 điểm bắt buộc cùng lúc!');
            }
        },
        dongDanhSachGoiYTre(chiSo) {
            setTimeout(() => {
                if (this.danhSachOChonDiaDiem[chiSo]) {
                    this.danhSachOChonDiaDiem[chiSo].dangMo = false;
                }
            }, 160);
        },
        datBoLocBanDoChon(filterKey) {
            this.boLocBanDoChon = filterKey;
            this.veBanDoChonDiem(true);
        },
        focusDiaDiemTrenBanDoChon(loc) {
            this.diemXemBanDo = loc;
            if (this.banDoKhachHang && loc.vi_do && loc.kinh_do) {
                this.banDoKhachHang.flyTo([Number(loc.vi_do), Number(loc.kinh_do)], 15, { duration: 0.45 });
            }
        },
        canChinhBanDoChonDiem(lastPoi) {
            if (!this.banDoKhachHang) return;
            const selected = this.danhSachDoiTuongDiaDiemChon.filter(
                p => Number.isFinite(Number(p.vi_do)) && Number.isFinite(Number(p.kinh_do))
            );
            if (selected.length >= 2) {
                try {
                    const bounds = banDoLib.latLngBounds(selected.map(p => [Number(p.vi_do), Number(p.kinh_do)]));
                    if (bounds.isValid()) {
                        this.banDoKhachHang.fitBounds(bounds.pad(0.22));
                        return;
                    }
                } catch (e) { /* ignore */ }
            }
            if (lastPoi && Number.isFinite(Number(lastPoi.vi_do)) && Number.isFinite(Number(lastPoi.kinh_do))) {
                this.banDoKhachHang.flyTo(
                    [Number(lastPoi.vi_do), Number(lastPoi.kinh_do)],
                    Math.max(this.banDoKhachHang.getZoom(), 14),
                    { duration: 0.45 }
                );
            }
        },
        khoiTaoBanDoChonDiem() {
            const el = document.getElementById('clientPlannerMap');
            if (!el) return;
            if (!this.banDoKhachHang) {
                this.banDoKhachHang = banDoLib.map('clientPlannerMap', {
                    zoomControl: true,
                    attributionControl: false
                }).setView([16.0544, 108.2122], 12);

                createOpenFreeMapLayer().addTo(this.banDoKhachHang);
                this.lopDanhDauBanDo = banDoLib.layerGroup().addTo(this.banDoKhachHang);

                this.xuLyClickPopupBanDoChon = (e) => {
                    const btn = e.target && e.target.closest ? e.target.closest('[data-toggle-poi]') : null;
                    if (!btn) return;
                    e.preventDefault();
                    e.stopPropagation();
                    const poiId = String(btn.getAttribute('data-toggle-poi') || '').trim();
                    const matched = [...this.danhSachDiaDiem, ...this.danhSachDiaDiemTuyChon, ...(this.diemTamBanDo ? [this.diemTamBanDo] : [])]
                        .find(l => String(l.ma_dia_diem) === poiId);
                    if (matched) {
                        this.toggleDiaDiemChon(matched);
                    }
                };
                el.addEventListener('click', this.xuLyClickPopupBanDoChon);
                this.banDoKhachHang.on('click', (ev) => {
                    if (!this.cheDoChamDiemTrenBanDo || !ev?.latlng) return;
                    const lat = Number(ev.latlng.lat.toFixed(6));
                    const lng = Number(ev.latlng.lng.toFixed(6));
                    const customPin = {
                        source: 'map_api',
                        ma_dia_diem: `EXT_PIN_${Date.now().toString(36)}`,
                        ten_dia_diem: `Điểm chấm bản đồ (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
                        dia_chi: `Tọa độ ${lat.toFixed(5)}, ${lng.toFixed(5)}, Đà Nẵng`,
                        vi_do: lat,
                        kinh_do: lng,
                        ma_danh_muc: 'DM01',
                        ten_danh_muc: 'Gợi ý bản đồ trực tiếp',
                        gia_tham_khao: 0,
                        gio_mo_cua: '07:00',
                        gio_dong_cua: '22:00',
                        thoi_luong_tham_quan: 60
                    };
                    this.chonGoiYTrenBanDo(customPin, 'map_api');
                });
            }
            if (this.danhSachDiaDiem.length > 0) {
                this.veBanDoChonDiem(true);
            }
        },
        veBanDoChonDiem(fitAll = false) {
            if (!this.banDoKhachHang) {
                this.khoiTaoBanDoChonDiem();
                if (!this.banDoKhachHang) return;
            }
            if (this.lopDanhDauBanDo) {
                this.lopDanhDauBanDo.clearLayers();
            }

            const selectedIds = this.danhSachIdDiaDiemChon;
            const selectedOrderMap = new Map(selectedIds.map((id, idx) => [id, idx + 1]));
            const q = (this.tuKhoaBanDoChon || '').toLowerCase();

            const allPool = [...this.danhSachDiaDiem];
            const seenIds = new Set(allPool.map(d => String(d.ma_dia_diem)));
            [...this.danhSachDiaDiemTuyChon, ...(this.diemTamBanDo ? [this.diemTamBanDo] : [])].forEach(ext => {
                const eid = String(ext?.ma_dia_diem || '');
                if (eid && !seenIds.has(eid) && (selectedOrderMap.has(eid) || (this.diemTamBanDo && String(this.diemTamBanDo.ma_dia_diem) === eid))) {
                    seenIds.add(eid);
                    allPool.push(ext);
                }
            });

            const filtered = allPool.filter((loc) => {
                const lat = Number(loc.vi_do);
                const lng = Number(loc.kinh_do);
                if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat === 0 || lng === 0) return false;

                const isCustomExt = String(loc.ma_dia_diem || '').startsWith('EXT_') || loc.source === 'map_api';
                const isHotel = this.laKhachSanPoi(loc);
                const isSelected = selectedOrderMap.has(String(loc.ma_dia_diem));

                if (!isCustomExt) {
                    if (this.boLocBanDoChon === 'hotel' && !isHotel) return false;
                    if (this.boLocBanDoChon === 'activity' && isHotel) return false;
                    if (this.boLocBanDoChon === 'selected' && !isSelected) return false;

                    if (q) {
                        const text = `${loc.ten_dia_diem || ''} ${loc.dia_chi || ''} ${loc.ten_danh_muc || ''} ${loc.ma_dia_diem || ''}`.toLowerCase();
                        if (!text.includes(q)) return false;
                    }
                }
                return true;
            });

            filtered.sort((a, b) => {
                const aSel = selectedOrderMap.has(String(a.ma_dia_diem)) ? 1 : 0;
                const bSel = selectedOrderMap.has(String(b.ma_dia_diem)) ? 1 : 0;
                return aSel - bSel;
            });

            const coordsForBounds = [];

            filtered.forEach((loc) => {
                const lat = Number(loc.vi_do);
                const lng = Number(loc.kinh_do);
                coordsForBounds.push([lat, lng]);

                const id = String(loc.ma_dia_diem);
                const orderNum = selectedOrderMap.get(id);
                const isHotel = this.laKhachSanPoi(loc);
                const isCustomExt = id.startsWith('EXT_') || loc.source === 'map_api';

                let iconHtml = '';
                let iconSize = [20, 20];
                if (orderNum) {
                    const bg = isHotel ? '#6D28D9' : (isCustomExt ? '#EA580C' : '#126782');
                    iconHtml = `<div style="background:${bg};color:#FFFFFF;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;border:3px solid #FFFFFF;box-shadow:0 0 0 2px ${bg},0 4px 10px rgba(0,0,0,0.35);cursor:pointer;">#${orderNum}</div>`;
                    iconSize = [30, 30];
                } else if (isCustomExt) {
                    iconHtml = `<div style="background:#F59E0B;color:#FFFFFF;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;border:2px solid #FFFFFF;box-shadow:0 2px 8px rgba(245,158,11,0.55);cursor:pointer;">★</div>`;
                    iconSize = [26, 26];
                } else if (isHotel) {
                    iconHtml = `<div style="background:#7C3AED;color:#FFFFFF;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;border:2px solid #FFFFFF;box-shadow:0 2px 6px rgba(109,40,217,0.45);cursor:pointer;">🏨</div>`;
                    iconSize = [24, 24];
                } else {
                    iconHtml = `<div style="background:#0284C7;color:#FFFFFF;width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;border:2px solid #FFFFFF;box-shadow:0 2px 5px rgba(2,132,199,0.4);cursor:pointer;"></div>`;
                    iconSize = [18, 18];
                }

                const marker = banDoLib.marker([lat, lng], {
                    icon: banDoLib.divIcon({
                        className: 'client-sel-pin',
                        html: iconHtml,
                        iconSize,
                        iconAnchor: [iconSize[0] / 2, iconSize[1] / 2]
                    })
                }).addTo(this.lopDanhDauBanDo);
                marker._poiId = id;

                const giaText = Number(loc.gia_tham_khao || 0) > 0
                    ? this.dinhDangTienVND(loc.gia_tham_khao)
                    : 'Miễn phí';
                const hoursText = loc.gio_mo_cua
                    ? `⏰ ${this.formatGioNgan(loc.gio_mo_cua)} – ${this.formatGioNgan(loc.gio_dong_cua)}`
                    : '';
                const actionLabel = orderNum ? `✕ Bỏ chọn (#${orderNum})` : '＋ Chọn điểm này';
                const actionBg = orderNum ? '#DC2626' : '#126782';

                marker.bindPopup(`
                    <div style="font-size:12px;line-height:1.5;min-width:210px;">
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:3px;">
                            <span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:999px;background:${isHotel ? '#EDE9FE' : '#E0F2FE'};color:${isHotel ? '#6D28D9' : '#0369A1'};">
                                ${escapeHtml(loc.ten_danh_muc || (isHotel ? 'Khách sạn' : 'Địa điểm'))}
                            </span>
                            <code style="font-size:10px;color:#64748B;">${escapeHtml(id)}</code>
                        </div>
                        <div style="font-weight:700;color:#172B4D;font-size:13px;margin-bottom:2px;">${escapeHtml(loc.ten_dia_diem)}</div>
                        <div style="color:#64748B;font-size:11px;">📍 ${escapeHtml(loc.dia_chi || 'Đà Nẵng')}</div>
                        ${hoursText ? `<div style="color:#0284C7;font-size:11px;">${escapeHtml(hoursText)}</div>` : ''}
                        <div style="color:#15803D;font-size:11px;font-weight:700;margin-top:2px;">💰 ${escapeHtml(giaText)}</div>
                        <button type="button" data-toggle-poi="${escapeHtml(id)}"
                            style="margin-top:8px;width:100%;border:0;border-radius:999px;padding:6px 10px;background:${actionBg};color:#FFFFFF;font-weight:700;font-size:11px;cursor:pointer;">
                            ${actionLabel}
                        </button>
                    </div>
                `);

                marker.on('click', () => {
                    this.diemXemBanDo = loc;
                    if (this.banDoKhachHang) {
                        this.banDoKhachHang.flyTo(
                            [lat, lng],
                            Math.max(this.banDoKhachHang.getZoom(), 14.5),
                            { duration: 0.45 }
                        );
                    }
                    if (this.chonNhanhKhiClickMap) {
                        setTimeout(() => {
                            this.toggleDiaDiemChon(loc);
                        }, 60);
                    }
                });
            });

            if (fitAll && coordsForBounds.length > 0 && this.banDoKhachHang) {
                try {
                    if (coordsForBounds.length === 1) {
                        this.banDoKhachHang.flyTo(coordsForBounds[0], 14, { duration: 0.45 });
                    } else {
                        const bounds = banDoLib.latLngBounds(coordsForBounds);
                        if (bounds.isValid()) {
                            this.banDoKhachHang.fitBounds(bounds.pad(0.14));
                        }
                    }
                } catch (e) { /* ignore */ }
            }

            setTimeout(() => {
                if (this.banDoKhachHang) this.banDoKhachHang.invalidateSize();
            }, 180);
        },

        // ---------------- OPTIMIZER EXECUTION & HOTEL RECALCULATION ----------------
        async chayThuatToanToiUu(hotelOverrideId = undefined) {
            if (this.loiNgayThang) {
                if (this.$toast) this.$toast.error(this.loiNgayThang);
                return;
            }
            if (Number(this.bieuMau.ngan_sach || 0) < 100000) {
                if (this.$toast) this.$toast.warning('Ngân sách chung tối thiểu 100.000 đ!');
                return;
            }

            const maKhachSanGui = hotelOverrideId !== undefined ? hotelOverrideId : this.maKhachSanChon;
            this.dangChayThuatToan = true;
            this.lichTrinhDaLuu = null;
            this.tabKetQuaDangChon = 'all';

            const nhanSoThichDaChon = this.danhSachSoThich
                .filter(the => this.danhSachIdSoThich.includes(the.ma))
                .map(the => the.nhan);

            const selectedIds = this.danhSachIdDiaDiemChon;
            const customPois = this.danhSachDiaDiemTuyChon
                .filter(p => selectedIds.includes(String(p.ma_dia_diem)))
                .map(p => ({
                    ma_dia_diem: p.ma_dia_diem,
                    ten_dia_diem: p.ten_dia_diem,
                    dia_chi: p.dia_chi || 'Đà Nẵng',
                    vi_do: Number(p.vi_do),
                    kinh_do: Number(p.kinh_do),
                    ma_danh_muc: p.ma_danh_muc || 'DM01',
                    ten_danh_muc: p.ten_danh_muc || 'Gợi ý bản đồ trực tiếp',
                    gia_tham_khao: Number(p.gia_tham_khao || 0),
                    gio_mo_cua: p.gio_mo_cua || '07:00',
                    gio_dong_cua: p.gio_dong_cua || '22:00',
                    thoi_luong_tham_quan: Number(p.thoi_luong_tham_quan || 60)
                }));

            const duLieuGui = {
                w_so_thich: this.trongSoCauHinhDb.so_thich,
                w_khoang_cach: this.trongSoCauHinhDb.khoang_cach,
                w_thoi_tiet: this.trongSoCauHinhDb.thoi_tiet,
                w_chi_phi: this.trongSoCauHinhDb.chi_phi,
                w_danh_gia: this.trongSoCauHinhDb.danh_gia,
                quan_the: this.thamSoGaDb.quan_the,
                the_he: this.thamSoGaDb.the_he,
                tiLeLaiGhep: this.thamSoGaDb.tiLeLaiGhep,
                tiLeDotBien: this.thamSoGaDb.tiLeDotBien,
                chienLuocChonLoc: this.thamSoGaDb.chienLuocChonLoc,
                bao_toan_tot_nhat: this.thamSoGaDb.bao_toan_tot_nhat,
                ngay_khoi_hanh: this.bieuMau.ngay_khoi_hanh,
                ngay_ket_thuc: this.bieuMau.ngay_ket_thuc,
                so_ngay: this.soNgayChuyenDi,
                so_nguoi_lon: this.bieuMau.so_nguoi_lon,
                so_tre_em: this.bieuMau.so_tre_em,
                ngan_sach: Number(this.bieuMau.ngan_sach || 5000000),
                phuong_tien: this.bieuMau.phuong_tien,
                nhip_do: this.bieuMau.nhip_do,
                selected_poi_ids: selectedIds,
                custom_pois: customPois,
                ma_diem_xuat_phat: selectedIds[0] || null,
                ma_khach_san_chon: maKhachSanGui || null,
                the_so_thich: nhanSoThichDaChon
            };

            this.$nextTick(() => {
                if (this.$refs.khungTaiThuatToan) {
                    this.$refs.khungTaiThuatToan.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });

            try {
                const phanHoi = await api.post('/api/khach-hang/ai/chay-thuat-toan', duLieuGui, { timeout: 25000 });
                if (phanHoi.data && phanHoi.data.status) {
                    this.ketQuaToiUu = phanHoi.data;
                    this.idDiemDungChon = phanHoi.data.ds_diem_dung?.[0]?.buoc || 1;

                    if (phanHoi.data.thoi_tiet_ap_dung) {
                        this.thongTinThoiTiet = {
                            nhietDo: phanHoi.data.thoi_tiet_ap_dung.nhiet_do ?? this.thongTinThoiTiet.nhietDo,
                            nhan: phanHoi.data.thoi_tiet_ap_dung.trang_thai || this.thongTinThoiTiet.nhan,
                            emoji: phanHoi.data.thoi_tiet_ap_dung.emoji || this.thongTinThoiTiet.emoji,
                            moTaPhu: phanHoi.data.thoi_tiet_ap_dung.khuyen_nghi_ai || this.thongTinThoiTiet.moTaPhu
                        };
                    }

                    if (!phanHoi.data.trong_ngan_sach && this.$toast) {
                        this.$toast.warning(phanHoi.data.canh_bao_ngan_sach || `Tổng chi phí (${phanHoi.data.tong_chi_phi_format} đ) vượt ngân sách chung!`);
                    } else if (this.$toast) {
                        const ksNote = hotelOverrideId && phanHoi.data.khach_san_chon
                            ? ` Đã tính lại toàn bộ lộ trình theo ${phanHoi.data.khach_san_chon.ten_khach_san}.`
                            : '';
                        this.$toast.success(`Đã tối ưu lộ trình ${phanHoi.data.so_ngay} ngày (${phanHoi.data.tong_so_diem} chặng, Fit ${phanHoi.data.fitness_tong_the}%).${ksNote}`);
                    }
                } else if (this.$toast) {
                    this.$toast.error(phanHoi.data?.message || 'Không thể chạy thuật toán tối ưu lúc này.');
                }
            } catch (loi) {
                const thongBao = loi.response?.data?.message || 'Lỗi kết nối máy chủ thuật toán tối ưu! Vui lòng thử lại sau giây lát.';
                if (this.$toast) {
                    this.$toast.error(thongBao);
                }
            } finally {
                this.dangChayThuatToan = false;
                if (this.ketQuaToiUu) {
                    this.$nextTick(() => {
                        this.veBanDoKetQua();
                        this.cuonXuongKetQua();
                    });
                }
            }
        },
        async chonKhachSanGoiY(khachSan) {
            if (!khachSan || !khachSan.ma_dia_diem || this.dangChayThuatToan) return;
            this.maKhachSanChon = khachSan.ma_dia_diem;
            await this.chayThuatToanToiUu(khachSan.ma_dia_diem);
        },
        async tuDongChonLaiKhachSan() {
            this.maKhachSanChon = null;
            await this.chayThuatToanToiUu(null);
        },

        // ---------------- TIMELINE STYLING & RESULT ROUTE MAP ----------------
        styleTheDiemDung(stop) {
            if (this.idDiemDungChon === stop.buoc) {
                return 'background-color: #E6F4F8; border-color: #126782 !important;';
            }
            if (stop.la_su_kien_cau_rong) {
                return 'background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%); border: 1.5px solid #F59E0B !important;';
            }
            if (stop.la_diem_nghi_khach_san) {
                return 'background: linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 100%); border-color: #DDD6FE !important;';
            }
            if (stop.la_diem_nghi_tai_cho) {
                return 'background: linear-gradient(135deg, #F0FDFA 0%, #ECFDF5 100%); border-color: #99F6E4 !important;';
            }
            return 'background-color: #FFFFFF; border-color: #E2E8F0;';
        },
        mauHuyHieuDiemDung(stop) {
            if (stop.la_su_kien_cau_rong) return '#EA580C';
            if (stop.la_diem_nghi_khach_san) return '#6D28D9';
            if (stop.la_diem_nghi_tai_cho) return '#0D9488';
            return stop.mau_huy_hieu || '#126782';
        },
        badgeLoaiDiemDung(stop) {
            if (stop.la_su_kien_cau_rong) {
                return { label: '🔥 Sự kiện Cầu Rồng', style: { backgroundColor: '#FEF3C7', color: '#B45309' } };
            }
            if (stop.la_diem_nghi_khach_san) {
                const mapRole = {
                    khach_san_xuat_phat: '🏨 Khởi hành sáng',
                    khach_san_nghi_trua: '🏨 Nghỉ trưa khách sạn',
                    khach_san_ve_dem: '🌙 Về nghỉ đêm'
                };
                return {
                    label: mapRole[stop.loai_diem_dung] || '🏨 Khách sạn nghỉ ngơi',
                    style: { backgroundColor: '#EDE9FE', color: '#6D28D9' }
                };
            }
            if (stop.la_diem_nghi_tai_cho) {
                return { label: '🍽️ Nghỉ trưa tại chỗ', style: { backgroundColor: '#CCFBF1', color: '#0F766E' } };
            }
            if (stop.loai_diem_dung === 'am_thuc') {
                return { label: '🍜 Ẩm thực', style: { backgroundColor: '#FFE4E6', color: '#BE123C' } };
            }
            if (stop.loai_diem_dung === 'giai_tri_dem') {
                return { label: '🌃 Giải trí đêm', style: { backgroundColor: '#E0E7FF', color: '#3730A3' } };
            }
            return { label: `📍 ${stop.ten_danh_muc || 'Tham quan'}`, style: { backgroundColor: '#E0F2FE', color: '#0369A1' } };
        },
        hienThiChiPhiStop(stop) {
            if (!stop) return 'Miễn phí';
            if (stop.chi_phi_hien_thi_label) return stop.chi_phi_hien_thi_label;
            const cost = Number(stop.tong_gia || 0);
            if (stop.la_diem_nghi_khach_san) {
                return cost > 0 ? this.dinhDangTienVND(cost) : 'Đã tính vào tiền phòng lưu trú';
            }
            if (stop.la_diem_nghi_tai_cho) {
                return cost > 0 ? this.dinhDangTienVND(cost) : 'Nghỉ trưa tại chỗ';
            }
            if (cost > 0) {
                const perGuest = Number(stop.gia_moi_nguoi ?? stop.gia_tham_khao ?? 0);
                return perGuest > 0
                    ? `${this.dinhDangTienVND(cost)} (${this.dinhDangTienVND(perGuest)}/người)`
                    : this.dinhDangTienVND(cost);
            }
            return 'Miễn phí';
        },
        styleChiPhiStop(stop) {
            if (stop?.la_dem_tinh_tien === true) {
                return {
                    color: '#6D28D9',
                    backgroundColor: '#EDE9FE',
                    padding: '2px 8px',
                    borderRadius: '999px',
                    fontWeight: '700'
                };
            }
            const label = String(stop?.chi_phi_hien_thi_label || '');
            const isMutedNote = (stop?.la_diem_nghi_khach_san && !stop?.la_dem_tinh_tien)
                || label.includes('Đã tính vào tiền phòng')
                || label.includes('Nghỉ trưa tại phòng')
                || label.includes('Trả phòng')
                || label.includes('Kết thúc lịch trình');
            if (isMutedNote) {
                return { color: '#64748B', fontWeight: '500' };
            }
            return {
                color: Number(stop?.tong_gia || 0) > 0 ? '#15803D' : '#0284C7',
                fontWeight: '700'
            };
        },
        styleBadgeBuaAn(loaiBuaAn) {
            if (loaiBuaAn === 'an_sang') return { backgroundColor: '#FEF3C7', color: '#B45309', border: '1px solid #FDE68A' };
            if (loaiBuaAn === 'an_trua') return { backgroundColor: '#FFEDD5', color: '#C2410C', border: '1px solid #FED7AA' };
            if (loaiBuaAn === 'an_toi') return { backgroundColor: '#FCE7F3', color: '#9D174D', border: '1px solid #FBCFE8' };
            return { backgroundColor: '#FFE4E6', color: '#BE123C' };
        },
        nhanMacDinhBuaAn(loaiBuaAn) {
            if (loaiBuaAn === 'an_sang') return '🍳 Bữa sáng';
            if (loaiBuaAn === 'an_trua') return '🍲 Bữa trưa';
            if (loaiBuaAn === 'an_toi') return '🍽️ Bữa tối';
            return '';
        },
        theKhopNguoiDungList(stop) {
            const raw = stop?.the_khop_voi_nguoi_dung;
            if (Array.isArray(raw)) return raw.filter(Boolean);
            if (typeof raw === 'string' && raw.trim()) {
                return raw.split(',').map(s => s.trim()).filter(Boolean);
            }
            return [];
        },
        styleNenMuaDuLich(maMua) {
            if (maMua === 'mua_dong') {
                return 'background: linear-gradient(135deg, #F0F9FF 0%, #FFFFFF 100%); border-color: #BAE6FD !important;';
            }
            if (maMua === 'mua_thu') {
                return 'background: linear-gradient(135deg, #FFFBEB 0%, #FFFFFF 100%); border-color: #FDE68A !important;';
            }
            if (maMua === 'mua_xuan') {
                return 'background: linear-gradient(135deg, #FDF2F8 0%, #FFFFFF 100%); border-color: #FBCFE8 !important;';
            }
            return 'background: linear-gradient(135deg, #ECFDF5 0%, #FFFFFF 100%); border-color: #A7F3D0 !important;';
        },
        chonTabKetQua(tabKey) {
            this.tabKetQuaDangChon = tabKey;
            this.$nextTick(() => {
                const stops = this.diemDangHienThiTrenBanDoKetQua;
                if (stops.length > 0) {
                    this.idDiemDungChon = stops[0].buoc;
                }
                this.veBanDoKetQua();
            });
        },
        chonDiemDung(stop) {
            this.idDiemDungChon = stop.buoc;
            const lat = Number(stop.vi_do);
            const lng = Number(stop.kinh_do);
            if (this.banDoKetQua && Number.isFinite(lat) && Number.isFinite(lng) && lat !== 0) {
                this.banDoKetQua.flyTo([lat, lng], 15, { duration: 0.5 });
            }
        },
        canhChinhBanDoKetQua() {
            if (!this.banDoKetQua) return;
            const coords = this.diemDangHienThiTrenBanDoKetQua
                .map(s => [Number(s.vi_do), Number(s.kinh_do)])
                .filter(([lat, lng]) => Number.isFinite(lat) && Number.isFinite(lng) && lat !== 0);
            if (this.khachSanHienTai?.vi_do && this.khachSanHienTai?.kinh_do) {
                coords.push([Number(this.khachSanHienTai.vi_do), Number(this.khachSanHienTai.kinh_do)]);
            }
            if (coords.length > 0) {
                const bounds = banDoLib.latLngBounds(coords);
                if (bounds.isValid()) this.banDoKetQua.fitBounds(bounds.pad(0.18));
            }
        },
        async veBanDoKetQua() {
            const el = document.getElementById('clientResultRouteMap');
            if (!el) return;

            if (!this.banDoKetQua) {
                this.banDoKetQua = banDoLib.map('clientResultRouteMap', {
                    zoomControl: true,
                    attributionControl: false
                }).setView([16.0544, 108.2322], 13);

                createOpenFreeMapLayer().addTo(this.banDoKetQua);
                this.lopDanhDauKetQua = banDoLib.layerGroup().addTo(this.banDoKetQua);
            }

            if (this.lopDanhDauKetQua) this.lopDanhDauKetQua.clearLayers();
            if (this.duongNoiKetQua && this.banDoKetQua) {
                this.banDoKetQua.removeLayer(this.duongNoiKetQua);
                this.duongNoiKetQua = null;
            }

            setTimeout(() => {
                if (this.banDoKetQua) this.banDoKetQua.invalidateSize();
            }, 220);

            const stops = this.diemDangHienThiTrenBanDoKetQua
                .map(s => ({ ...s, lat: Number(s.vi_do), lng: Number(s.kinh_do) }))
                .filter(s => Number.isFinite(s.lat) && Number.isFinite(s.lng) && s.lat !== 0);

            if (stops.length === 0) return;

            stops.forEach((stop) => {
                if (stop.la_diem_nghi_khach_san && this.khachSanHienTai) return;
                const bg = this.mauHuyHieuDiemDung(stop);
                const labelTxt = stop.la_su_kien_cau_rong ? '🔥' : (stop.la_diem_nghi_tai_cho ? '🍽️' : stop.buoc);
                const icon = banDoLib.divIcon({
                    className: 'custom-client-route-pin',
                    html: `<div style="background:${bg};color:#FFFFFF;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;border:2.5px solid #FFFFFF;box-shadow:0 3px 6px rgba(0,0,0,0.35);cursor:pointer;">${labelTxt}</div>`,
                    iconSize: [28, 28],
                    iconAnchor: [14, 14]
                });
                const marker = banDoLib.marker([stop.lat, stop.lng], { icon }).addTo(this.lopDanhDauKetQua);
                const timeStr = stop.gio_bat_dau && stop.gio_ket_thuc ? `${stop.gio_bat_dau} - ${stop.gio_ket_thuc}` : (stop.khung_gio || '');
                const costLabel = this.hienThiChiPhiStop(stop);
                const mealHtml = stop.loai_bua_an
                    ? `<div style="display:inline-block;padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;background:#FEF3C7;color:#B45309;margin-top:2px;">${escapeHtml(stop.badge_bua_an || this.nhanMacDinhBuaAn(stop.loai_bua_an))}</div>`
                    : '';
                marker.bindPopup(`
                    <div style="font-size:12px;line-height:1.5;min-width:190px;">
                        <span style="font-size:10px;font-weight:700;color:${bg};">Bước #${stop.buoc} ${stop.ngay ? '• ' + escapeHtml(stop.ngay) : ''}</span>
                        <div style="font-weight:700;color:#172B4D;font-size:13px;margin:2px 0;">${escapeHtml(stop.ten_dia_diem)}</div>
                        ${mealHtml}
                        <div style="color:#0284C7;font-size:11px;">⏰ ${escapeHtml(timeStr)}</div>
                        <div style="color:#15803D;font-size:11px;font-weight:600;margin-top:2px;">💰 ${escapeHtml(costLabel)}</div>
                    </div>
                `);
                marker.on('click', () => {
                    this.idDiemDungChon = stop.buoc;
                });
            });

            if (this.khachSanHienTai && this.khachSanHienTai.vi_do && this.khachSanHienTai.kinh_do) {
                const ks = this.khachSanHienTai;
                const hotelIcon = banDoLib.divIcon({
                    className: 'custom-hotel-pin',
                    html: `<div style="background:linear-gradient(135deg,#8B5CF6,#6D28D9);color:#FFFFFF;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;border:2.5px solid #FFFFFF;box-shadow:0 4px 10px rgba(109,40,217,0.5);cursor:pointer;">🏨</div>`,
                    iconSize: [34, 34],
                    iconAnchor: [17, 17]
                });
                const bookingHtml = ks.link_dat_phong
                    ? `<div style="margin-top:6px;"><a href="${escapeHtml(ks.link_dat_phong)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:4px 10px;border-radius:999px;background:#6D28D9;color:#FFFFFF;font-size:11px;font-weight:700;text-decoration:none;">Đặt phòng ↗</a></div>`
                    : '';
                banDoLib.marker([Number(ks.vi_do), Number(ks.kinh_do)], { icon: hotelIcon })
                    .bindPopup(`
                        <div style="font-size:12px;line-height:1.5;min-width:205px;">
                            <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;background:#EDE9FE;color:#6D28D9;">🏨 Chỗ Nghỉ Neo Lịch Trình</span>
                            <div style="font-weight:700;color:#1E1B4B;margin:4px 0 2px;font-size:13px;">${escapeHtml(ks.ten_khach_san)}</div>
                            <div style="color:#64748B;font-size:11px;">📍 ${escapeHtml(ks.dia_chi || 'Đà Nẵng')}</div>
                            <div style="color:#15803D;font-size:12px;font-weight:700;margin-top:3px;">💰 ${escapeHtml(ks.gia_phong_format || '')}/đêm</div>
                            ${bookingHtml}
                        </div>
                    `)
                    .addTo(this.lopDanhDauKetQua);
            }

            const latlngs = stops.map(s => [s.lat, s.lng]);
            if (this.khachSanHienTai?.vi_do && this.khachSanHienTai?.kinh_do) {
                latlngs.push([Number(this.khachSanHienTai.vi_do), Number(this.khachSanHienTai.kinh_do)]);
            }

            const bridgePreview = this.taoDuongDiQuaCau(stops);
            if (bridgePreview.length >= 2) {
                this.duongNoiKetQua = banDoLib.polyline(bridgePreview, {
                    color: '#126782',
                    weight: 4,
                    opacity: 0.78,
                    dashArray: '6, 6'
                }).addTo(this.banDoKetQua);
            }

            try {
                const bounds = banDoLib.latLngBounds(latlngs);
                if (bounds.isValid()) this.banDoKetQua.fitBounds(bounds.pad(0.18));
            } catch (e) {
                this.banDoKetQua.setView([16.0544, 108.2322], 12);
            }

            const realCoords = await this.layDuongDiValhallaThucTe(stops);
            if (realCoords && realCoords.length >= 2 && this.banDoKetQua) {
                if (this.duongNoiKetQua) {
                    this.banDoKetQua.removeLayer(this.duongNoiKetQua);
                }
                this.duongNoiKetQua = banDoLib.polyline(realCoords, {
                    color: '#126782',
                    weight: 4.8,
                    opacity: 0.92,
                    lineJoin: 'round',
                    lineCap: 'round'
                }).addTo(this.banDoKetQua);
            }
        },
        taoDuongDiQuaCau(stops) {
            if (!stops || stops.length < 2) return [];
            const result = [];
            const CAU_RONG = { lat: 16.0611, tiepCanDong: [16.0608, 108.2400], dong: [16.0611, 108.2335], than: [16.0611, 108.2280], tay: [16.0611, 108.2238] };
            const CAU_TRAN_THI_LY = { lat: 16.0505, tiepCanDong: [16.0505, 108.2380], dong: [16.0505, 108.2340], than: [16.0505, 108.2285], tay: [16.0505, 108.2225] };
            const CAU_SONG_HAN = { lat: 16.0725, tiepCanDong: [16.0725, 108.2340], dong: [16.0725, 108.2305], than: [16.0725, 108.2260], tay: [16.0725, 108.2228] };

            for (let i = 0; i < stops.length; i++) {
                const cur = stops[i];
                result.push([cur.lat, cur.lng]);
                if (i < stops.length - 1) {
                    const next = stops[i + 1];
                    const curWest = cur.lng < 108.231;
                    const nextWest = next.lng < 108.231;
                    if (curWest !== nextWest) {
                        const midLat = (cur.lat + next.lat) / 2;
                        const bridges = [CAU_SONG_HAN, CAU_RONG, CAU_TRAN_THI_LY];
                        bridges.sort((a, b) => Math.abs(midLat - a.lat) - Math.abs(midLat - b.lat));
                        const bridge = bridges[0];
                        if (curWest) {
                            result.push(bridge.tay, bridge.than, bridge.dong, bridge.tiepCanDong);
                        } else {
                            result.push(bridge.tiepCanDong, bridge.dong, bridge.than, bridge.tay);
                        }
                    }
                }
            }
            return result;
        },
        async layDuongDiValhallaThucTe(stops) {
            if (!stops || stops.length < 2) return null;
            const costing = this.costingValhalla;

            const deduped = [];
            for (const s of stops) {
                const prev = deduped[deduped.length - 1];
                if (!prev || Math.abs(prev.lat - s.lat) > 1e-5 || Math.abs(prev.lng - s.lng) > 1e-5) {
                    deduped.push({ lat: s.lat, lng: s.lng });
                }
            }
            if (deduped.length < 2) return null;

            const fetchChunk = async (chunk) => {
                const coordStr = chunk.map(s => `${s.lng},${s.lat}`).join(';');
                try {
                    const res = await api.get('/api/thoi-tiet/valhalla-route', {
                        params: { coords: coordStr, costing },
                        timeout: 8000
                    });
                    if (res.data?.success && res.data.data?.coordinates?.length > 0) {
                        return res.data.data.coordinates.map(c => [c[1], c[0]]);
                    }
                } catch (e) { /* fallback below */ }
                try {
                    const data = await fetchValhallaDirectRoute(coordStr, costing);
                    if (data?.coordinates?.length > 0) {
                        return data.coordinates.map(c => [c[1], c[0]]);
                    }
                } catch (e2) { /* fallback below */ }
                return null;
            };

            const allCoords = [];
            const maxChunk = 16;
            for (let i = 0; i < deduped.length - 1; i += (maxChunk - 1)) {
                const slice = deduped.slice(i, i + maxChunk);
                if (slice.length < 2) break;
                const chunkCoords = await fetchChunk(slice);
                if (chunkCoords && chunkCoords.length > 0) {
                    chunkCoords.forEach((pt, idx) => {
                        if (idx === 0 && allCoords.length > 0) {
                            const last = allCoords[allCoords.length - 1];
                            if (Math.abs(last[0] - pt[0]) < 1e-5 && Math.abs(last[1] - pt[1]) < 1e-5) return;
                        }
                        allCoords.push(pt);
                    });
                } else {
                    allCoords.push(...this.taoDuongDiQuaCau(slice));
                }
            }
            return allCoords.length >= 2 ? allCoords : null;
        },

        // ---------------- SAVE & NAVIGATION ----------------
        cuonXuongKetQua() {
            this.$nextTick(() => {
                if (this.$refs.khungKetQuaToiUu) {
                    this.$refs.khungKetQuaToiUu.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        },
        async luuLichTrinhToiUu() {
            if (!this.ketQuaToiUu || (!this.ketQuaToiUu.ds_diem_dung?.length && !this.ketQuaTheoNgay.length)) {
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
                const fallbackPoi = this.danhSachDiaDiem[0]?.ma_dia_diem || 'POI01';
                const duLieuNgayGui = this.ketQuaTheoNgay.map(day => ({
                    ngay_thu_may: Number(day.ngay_thu_may || 1),
                    stops: (day.stops || []).map((diem, chiSo) => {
                        const cacPhanGio = String(diem.khung_gio || '07:30 - 09:00').split(/[-–]/);
                        const gioDen = String(diem.gio_bat_dau || cacPhanGio[0] || '07:30').trim();
                        const gioRoi = String(diem.gio_ket_thuc || cacPhanGio[1] || '09:00').trim();

                        let ghiChu = diem.khop_the || diem.mo_ta_vi_tri || 'Lộ trình tối ưu OpenFreeMap + GA';
                        if (diem.la_diem_nghi_tai_cho || diem.loai_diem_dung === 'nghi_trua_tai_cho') {
                            ghiChu = '🍽️ Nghỉ trưa tại chỗ';
                        } else if (diem.la_su_kien_cau_rong) {
                            ghiChu = '🔥 Sự kiện cuối tuần: Cầu Rồng phun lửa 21:00';
                        } else if (diem.la_diem_nghi_khach_san) {
                            ghiChu = diem.mo_ta_vi_tri || diem.mo_ta || '🏨 Điểm neo lưu trú';
                        }

                        return {
                            ma_dia_diem: diem.ma_dia_diem || fallbackPoi,
                            ten_dia_diem: diem.ten_dia_diem || '',
                            dia_chi: diem.dia_chi || 'Đà Nẵng',
                            vi_do: Number(diem.vi_do || 16.0544),
                            kinh_do: Number(diem.kinh_do || 108.2022),
                            ma_danh_muc: diem.ma_danh_muc || 'DM01',
                            ten_danh_muc: diem.ten_danh_muc || 'Tham quan',
                            gia_tham_khao: Number(diem.gia_tham_khao || 0),
                            thu_tu: chiSo + 1,
                            gio_den: gioDen,
                            gio_roi: gioRoi,
                            khoang_cach_km: Number(diem.khoang_cach_km ?? diem.dist_km ?? 0),
                            thoi_gian_di_chuyen_phut: Number(diem.thoi_gian_di_chuyen_phut ?? 0),
                            chi_phi_uoc_tinh: Number(diem.tong_gia ?? 0),
                            khoa_diem: Boolean(diem.duoc_chon_thu_cong),
                            ghi_chu: ghiChu
                        };
                    })
                }));

                const duLieuGui = {
                    ten_lich_trinh: `Lịch trình Đà Nẵng ${this.soNgayChuyenDi}N${Math.max(0, this.soNgayChuyenDi - 1)}Đ (${this.tongSoKhach} khách) - OpenFreeMap`,
                    ngay_bat_dau: this.bieuMau.ngay_khoi_hanh,
                    ngay_ket_thuc: this.bieuMau.ngay_ket_thuc,
                    ngay_khoi_hanh: this.bieuMau.ngay_khoi_hanh,
                    so_ngay: this.soNgayChuyenDi,
                    ngan_sach: Number(this.bieuMau.ngan_sach || 5000000),
                    so_nguoi: this.tongSoKhach,
                    phuong_tien: this.bieuMau.phuong_tien,
                    nhip_do: this.bieuMau.nhip_do,
                    tong_chi_phi_du_kien: Number(this.ketQuaToiUu.tong_chi_phi || 0),
                    ti_le_phu_hop: Number(this.ketQuaToiUu.fitness_tong_the || 90),
                    tien_du_phong_de_xuat: Number(this.chiTietChiPhi?.tien_du_phong_de_xuat ?? this.ketQuaToiUu.tien_du_phong_de_xuat ?? 0),
                    days: duLieuNgayGui
                };

                const phanHoi = await api.post('/api/khach-hang/lich-trinh/luu', duLieuGui);
                if (phanHoi.data && (phanHoi.data.status == 1 || phanHoi.data.status == true)) {
                    this.lichTrinhDaLuu = phanHoi.data.data;
                    if (this.$toast) {
                        this.$toast.success(phanHoi.data.message || 'Đã lưu lịch trình thành công vào hồ sơ cá nhân!');
                    }
                } else if (this.$toast) {
                    this.$toast.error(phanHoi.data?.message || 'Không thể lưu lịch trình lúc này.');
                }
            } catch (loi) {
                if (loi.response && (loi.response.status === 401 || loi.response.status === 403)) {
                    if (this.$toast) {
                        this.$toast.warning('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!');
                    }
                    this.$router.push('/dang-nhap');
                } else if (this.$toast) {
                    this.$toast.error('Có lỗi xảy ra khi kết nối máy chủ để lưu lịch trình!');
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

            await this.luuLichTrinhToiUu();
            if (this.lichTrinhDaLuu && this.lichTrinhDaLuu.ma_lich_trinh) {
                this.$router.push({
                    path: '/client/lich-trinh-toi-uu',
                    query: { id: this.lichTrinhDaLuu.ma_lich_trinh }
                });
            }
        },
        apDungCauHinhMau() {
            this.taiSoThichDaLuu();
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

.duration-pill {
    background: #F5FAFC;
    color: #17324D;
    border: 1.5px solid #17BEBB;
    border-radius: 10px;
    padding: 7px 10px;
    font-size: 0.82rem;
    font-weight: 700;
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
    font-size: 1.2rem;
    font-weight: 800;
    color: #126782;
    line-height: 1.2;
}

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
    font-size: 0.84rem;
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

/* Preference Chips */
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

.chip-rose { background: #126782; color: #FFFFFF; }
.chip-indigo { background: #17324D; color: #F5FAFC; }
.chip-teal { background: #17BEBB; color: #17324D; font-weight: 700; }
.chip-magenta { background: #FFB454; color: #17324D; font-weight: 700; }
.chip-outline-purple { background: #F5FAFC; border-color: #D2E5EE; color: #17324D; }
.chip-outline-blue { background: #F5FAFC; border-color: #126782; color: #126782; }
.chip-outline-pink { background: #F5FAFC; border-color: #FFB454; color: #17324D; }
.chip-outline-violet { background: #F5FAFC; border-color: #17324D; color: #17324D; }
.chip-outline-cyan { background: #F5FAFC; border-color: #17BEBB; color: #126782; }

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
    width: 100%;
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

.btn-run-algorithm:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 10px 28px rgba(18, 103, 130, 0.48);
}

.btn-run-algorithm:disabled {
    opacity: 0.75;
    cursor: not-allowed;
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

.gauge-center-wrapper {
    display: flex;
    justify-content: center;
    margin: 10px 0;
}

.radial-gauge-container {
    width: 140px;
    height: 140px;
    border-radius: 50%;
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

.dot-stat.pink-bg { background: #126782; }
.dot-stat.cyan-bg { background: #17BEBB; }

.divider-subtle {
    border-color: #D2E5EE;
}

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

/* ================= 4. OPTIMAL RESULT STYLES ================= */
.max-w-600 { max-width: 600px; }
.text-navy { color: #17324D !important; }
.text-teal { color: #17BEBB !important; }
.text-muted-light { color: #94A3B8; }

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
    flex-shrink: 0;
}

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
    opacity: 0.85;
}

.sticky-result-map {
    position: sticky;
    top: 86px;
}

.stop-detail-card {
    transition: all 0.2s ease;
    max-width: 100%;
}

.stop-detail-card:hover {
    transform: translateX(2px);
    box-shadow: 0 6px 16px rgba(18, 103, 130, 0.12);
}

.active-stop-card {
    box-shadow: 0 0 0 1.5px #126782;
}

.stop-badge-circle {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    color: #FFFFFF;
    font-size: 12px;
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

/* Utilities */
.font-9 { font-size: 9.5px; }
.font-10 { font-size: 10.5px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
.font-13 { font-size: 13px; }
.font-14 { font-size: 14px; }
.font-15 { font-size: 15px; }
.font-16 { font-size: 16px; }
.font-18 { font-size: 18px; }
.font-20 { font-size: 20px; }
.font-22 { font-size: 22px; }
.font-26 { font-size: 26px; }
.font-28 { font-size: 28px; }

.py-0-5 { padding-top: 2px; padding-bottom: 2px; }
.px-1-5 { padding-left: 6px; padding-right: 6px; }
.px-2-5 { padding-left: 10px; padding-right: 10px; }
.py-1-5 { padding-top: 6px; padding-bottom: 6px; }
.p-2-5 { padding: 10px 14px; }
.mt-0-5 { margin-top: 2px; }
.mb-1-5 { margin-bottom: 6px; }
.gap-1-5 { gap: 6px; }
.gap-2-5 { gap: 10px; }

.min-w-0 { min-width: 0 !important; }
.cursor-pointer { cursor: pointer; }
.shadow-xs { box-shadow: 0 1px 3px rgba(16, 42, 67, 0.06); }

.btn-xs {
    padding: 0.25rem 0.6rem;
    font-size: 0.72rem;
}

@media (max-width: 576px) {
    .nearby-hotel-item {
        padding: 0.75rem !important;
    }

    .nearby-hotel-item img {
        width: 72px !important;
        height: 72px !important;
    }

    .nearby-hotel-item h6 {
        white-space: normal !important;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        word-break: break-word;
    }
}
</style>
