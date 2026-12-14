<template>
    <div class="don-dat-thanh-toan-page pb-5">
        <!-- Top Stepper Process Bar -->
        <div class="checkout-stepper-wrap mb-4 d-flex justify-content-center">
            <div class="d-flex align-items-center flex-wrap gap-2 gap-sm-3 px-3 py-2 bg-white rounded-pill border shadow-sm">
                <!-- Step 1: Chọn Tour -->
                <div class="step-item d-flex align-items-center gap-2 fw-bold small" :class="daXongBuoc1 ? 'text-teal' : 'text-pink'">
                    <span class="step-num rounded-circle d-flex align-items-center justify-content-center text-white" :class="daXongBuoc1 ? 'bg-teal' : 'bg-pink'">
                        <i v-if="daXongBuoc1" class="bx bx-check fs-6"></i>
                        <template v-else>1</template>
                    </span>
                    <span>Chọn Tour</span>
                </div>
                <div class="step-line" :class="{ 'step-line-active': daXongBuoc1 }"></div>

                <!-- Step 2: Hành khách -->
                <div class="step-item d-flex align-items-center gap-2 small" :class="daXongBuoc2 ? 'text-teal fw-bold' : (daXongBuoc1 ? 'text-pink fw-bold' : 'text-muted fw-semibold')">
                    <span class="step-num rounded-circle d-flex align-items-center justify-content-center" :class="daXongBuoc2 ? 'bg-teal text-white' : (daXongBuoc1 ? 'bg-pink text-white' : 'bg-light text-muted border')">
                        <i v-if="daXongBuoc2" class="bx bx-check fs-6"></i>
                        <template v-else>2</template>
                    </span>
                    <span>Hành khách</span>
                </div>
                <div class="step-line" :class="{ 'step-line-active': daXongBuoc2 }"></div>

                <!-- Step 3: Thanh toán -->
                <div class="step-item d-flex align-items-center gap-2 small" :class="daXongBuoc3 ? 'text-teal fw-bold' : (daXongBuoc2 ? 'text-purple fw-bold' : 'text-muted fw-semibold')">
                    <span class="step-num rounded-circle d-flex align-items-center justify-content-center" :class="daXongBuoc3 ? 'bg-teal text-white' : (daXongBuoc2 ? 'bg-purple text-white' : 'bg-light text-muted border')">
                        <i v-if="daXongBuoc3" class="bx bx-check fs-6"></i>
                        <template v-else>3</template>
                    </span>
                    <span>Thanh toán</span>
                </div>
                <div class="step-line" :class="{ 'step-line-active': daXongBuoc3 }"></div>

                <!-- Step 4: Xác nhận -->
                <div class="step-item d-flex align-items-center gap-2 small" :class="daXongBuoc4 ? 'text-teal fw-bold' : 'text-muted fw-semibold'">
                    <span class="step-num rounded-circle d-flex align-items-center justify-content-center" :class="daXongBuoc4 ? 'bg-teal text-white' : 'bg-light text-muted border'">
                        <i v-if="daXongBuoc4" class="bx bx-check fs-6"></i>
                        <template v-else>4</template>
                    </span>
                    <span>Xác nhận</span>
                </div>
            </div>
        </div>

        <!-- Empty State: Chưa chọn tour -->
        <div v-if="!maTour" class="card border rounded-4 shadow-sm p-5 text-center bg-white mx-auto" style="max-width: 640px;">
            <div class="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center bg-light border text-pink" style="width: 76px; height: 76px;">
                <i class="bx bx-compass fs-1"></i>
            </div>
            <h2 class="h4 fw-bold text-dark mb-2">Chưa Có Tour Nào Được Chọn</h2>
            <p class="text-secondary small mb-4">
                Vui lòng chọn một tour du lịch Đà Nẵng trước khi tiến hành nhập thông tin hành khách và thanh toán.
            </p>
            <div class="d-flex justify-content-center gap-2 flex-wrap">
                <button type="button" class="btn btn-confirm-booking rounded-pill px-4 py-2 fw-bold text-white shadow-sm d-inline-flex align-items-center gap-2" @click="$router.push('/client/danh-muc-tour')">
                    <i class="bx bx-search-alt fs-5"></i>
                    <span>Chọn Tour Ngay</span>
                </button>
            </div>
        </div>

        <div v-else class="row g-4">
            <!-- Left Main Content Column (8 Cols) -->
            <div class="col-lg-8">
                <!-- ================= CHI TIẾT TOUR & LỊCH KHỞI HÀNH ================= -->
                <div class="card border rounded-4 shadow-sm p-4 mb-4 bg-white">
                    <div class="row g-3 align-items-start mb-3">
                        <div class="col-md-4">
                            <div class="rounded-4 overflow-hidden border" style="height: 175px;">
                                <img :src="(duLieuTour && duLieuTour.hinh_anh) || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&auto=format&fit=crop&q=80'" alt="Tour Thumbnail" class="w-100 h-100 object-fit-cover">
                            </div>
                        </div>
                        <div class="col-md-8">
                            <span class="badge badge-step-pink rounded-pill px-3 py-1 small fw-bold mb-2 d-inline-flex align-items-center gap-1">
                                <i class="bx bx-compass"></i>CHI TIẾT TOUR &amp; LỊCH KHỞI HÀNH
                            </span>
                            <h1 class="h4 fw-bold text-dark mb-2">
                                {{ duLieuTour ? duLieuTour.ten_tour : 'Đang tải thông tin tour...' }}
                            </h1>
                            <div class="d-flex flex-wrap align-items-center gap-2 small text-secondary mb-2">
                                <span class="d-flex align-items-center gap-1">
                                    <i class="bx bx-time text-pink"></i>{{ duLieuTour ? duLieuTour.duration_label : 'Tour Đà Nẵng' }}
                                </span>
                                <span>•</span>
                                <span class="d-flex align-items-center gap-1">
                                    <i class="bx bx-buildings text-pink"></i>{{ duLieuTour ? duLieuTour.ten_cong_ty : 'SmartTrip Partner' }}
                                </span>
                                <span v-if="duLieuTour && duLieuTour.so_dien_thoai_doanh_nghiep">•</span>
                                <span v-if="duLieuTour && duLieuTour.so_dien_thoai_doanh_nghiep" class="d-flex align-items-center gap-1">
                                    <i class="bx bx-phone text-teal"></i>{{ duLieuTour.so_dien_thoai_doanh_nghiep }}
                                </span>
                            </div>
                            <p class="text-secondary small mb-0" style="line-height: 1.55;">
                                {{ (duLieuTour && duLieuTour.mo_ta) || 'Khám phá trọn vẹn cảnh sắc tuyệt mỹ, văn hóa bản địa và ẩm thực đặc sắc tại Đà Nẵng.' }}
                            </p>
                        </div>
                    </div>

                    <!-- Bảng giá vé niêm yết -->
                    <div class="row g-2 mb-3 text-center" v-if="duLieuTour">
                        <div class="col-4">
                            <div class="p-2 rounded-3 bg-light border">
                                <div class="text-muted small">Người lớn (≥12 tuổi)</div>
                                <div class="fw-bold text-pink">{{ dinhDangVnd(giaNguoiLon) }}</div>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="p-2 rounded-3 bg-light border">
                                <div class="text-muted small">Trẻ em (5–11 tuổi)</div>
                                <div class="fw-bold text-purple">{{ dinhDangVnd(giaTreEm) }}</div>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="p-2 rounded-3 bg-light border">
                                <div class="text-muted small">Em bé (&lt;5 tuổi)</div>
                                <div class="fw-bold text-teal">{{ giaEmBe > 0 ? dinhDangVnd(giaEmBe) : 'Miễn phí' }}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Tuyến điểm tham quan & Bản đồ OpenFreeMap hiển thị trực tiếp -->
                    <div v-if="duLieuTour && duLieuTour.tuyen_diem && duLieuTour.tuyen_diem.length > 0" class="p-3 rounded-4 bg-light border mb-3" style="border-color: #D2E5EE !important;">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="small fw-bold text-dark"><i class="bx bx-map-alt text-pink me-1"></i>Lịch Trình Tuyến Điểm &amp; Bản Đồ OpenFreeMap ({{ duLieuTour.tuyen_diem.length }} điểm)</span>
                        </div>
                        <div class="row g-3 align-items-stretch">
                            <div class="col-md-6">
                                <div class="d-flex flex-column gap-2" style="max-height: 215px; overflow-y: auto;">
                                    <div v-for="(tuyenDiem, chiSo) in duLieuTour.tuyen_diem" :key="tuyenDiem.ma_dia_diem" class="d-flex align-items-center gap-2 p-2 rounded-3 bg-white border">
                                        <span class="badge bg-primary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style="width: 24px; height: 24px;">{{ chiSo + 1 }}</span>
                                        <img :src="tuyenDiem.hinh_anh" class="rounded-2 object-fit-cover flex-shrink-0" style="width: 46px; height: 36px;" :alt="tuyenDiem.ten_dia_diem">
                                        <div class="min-w-0">
                                            <div class="fw-bold text-dark text-truncate" style="font-size: 0.78rem;">{{ tuyenDiem.ten_dia_diem }}</div>
                                            <div class="text-muted text-truncate" style="font-size: 0.7rem;">{{ tuyenDiem.dia_chi }}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="rounded-4 overflow-hidden border h-100 position-relative" style="min-height: 215px;">
                                    <div id="inlineTourDetailMap" style="width: 100%; height: 215px;"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Dịch vụ bao gồm -->
                    <div v-if="duLieuTour && duLieuTour.included && duLieuTour.included.length > 0" class="p-3 rounded-4 border mb-3" style="background: #F8FAFC; border-color: #D2E5EE !important;">
                        <div class="small fw-bold text-dark mb-2"><i class="bx bx-check-double text-teal me-1"></i>Dịch Vụ Bao Gồm Trong Tour</div>
                        <div class="row g-1 small text-secondary">
                            <div class="col-md-6" v-for="(dichVu, chiSo) in duLieuTour.included" :key="chiSo">
                                <i class="bx bx-check text-teal me-1"></i>{{ dichVu }}
                            </div>
                        </div>
                    </div>

                    <!-- 2 Sub Cards: Lịch Khởi Hành & Điểm Đón (Dữ liệu thật từ lịch khởi hành) -->
                    <div class="row g-3 pt-1">
                        <!-- Box Lịch khởi hành -->
                        <div class="col-md-6">
                            <div class="sub-schedule-card p-3 rounded-4 border h-100 d-flex flex-column justify-content-between">
                                <div>
                                    <div class="d-flex justify-content-between align-items-center mb-2">
                                        <div class="d-flex align-items-center gap-1 text-pink fw-bold small">
                                            <i class="bx bx-calendar"></i>
                                            <span>LỊCH KHỞI HÀNH</span>
                                        </div>
                                        <span class="badge rounded-pill px-2 py-1 small" :class="lichKhoiHanhDaChon ? 'badge-seat-pink' : 'bg-secondary text-white'">
                                            {{ lichKhoiHanhDaChon ? ('Còn ' + lichKhoiHanhDaChon.so_cho_con_lai + '/' + lichKhoiHanhDaChon.tong_so_cho + ' chỗ') : 'Chưa có lịch mở bán' }}
                                        </span>
                                    </div>

                                    <template v-if="lichKhoiHanhDaChon">
                                        <div class="schedule-date-title fw-bold text-dark fs-5 mb-2">
                                            {{ lichKhoiHanhDaChon.ngay_khoi_hanh }}
                                            <span v-if="lichKhoiHanhDaChon.ngay_ket_thuc_du_kien && lichKhoiHanhDaChon.ngay_ket_thuc_du_kien !== lichKhoiHanhDaChon.ngay_khoi_hanh" class="fs-6 fw-normal text-muted">
                                                – {{ lichKhoiHanhDaChon.ngay_ket_thuc_du_kien }}
                                            </span>
                                        </div>
                                        <div class="d-flex flex-column gap-1 small text-secondary">
                                            <div><i class="bx bx-time-five text-pink me-1"></i>Giờ xuất phát: <strong class="text-dark">{{ lichKhoiHanhDaChon.gio_khoi_hanh }}</strong></div>
                                            <div><i class="bx bx-user-voice text-teal me-1"></i>HDV: <strong class="text-dark">{{ lichKhoiHanhDaChon.ten_huong_dan_vien }}</strong> ({{ lichKhoiHanhDaChon.sdt_huong_dan_vien }})</div>
                                            <div><i class="bx bx-bus text-purple me-1"></i>Phương tiện: <strong class="text-dark">{{ lichKhoiHanhDaChon.ma_phuong_tien }}</strong></div>
                                        </div>
                                        <div v-if="dangGiuCho && soGiayGiuCho > 0" class="mt-2 px-2 py-1 rounded-3 small fw-semibold d-flex align-items-center gap-1" style="background-color: #E6F4F8; color: #126782; border: 1px solid rgba(18, 103, 130, 0.25);">
                                            <i class="bx bx-timer font-16"></i>
                                            <span>Đang tạm giữ {{ tongSoKhach }} chỗ cho bạn trong <strong>{{ dinhDangDemNguocGiuCho }}</strong></span>
                                        </div>
                                        <div v-else-if="thongBaoHetCho" class="mt-2 px-2 py-1 rounded-3 small fw-semibold bg-danger-subtle text-danger border border-danger-subtle">
                                            <i class="bx bx-error-circle me-1"></i>{{ thongBaoHetCho }}
                                        </div>
                                    </template>
                                    <div v-else class="text-muted small py-2">
                                        Hiện tour này chưa có lịch khởi hành nào đang mở bán.
                                    </div>
                                </div>

                                <div class="pt-2 mt-2 border-top d-flex justify-content-between align-items-center small" v-if="danhSachLichKhoiHanh.length > 0">
                                    <span class="text-muted">Có {{ danhSachLichKhoiHanh.length }} lịch mở bán</span>
                                    <a href="javascript:void(0)" class="text-pink text-decoration-none fw-semibold" @click="hienModalLichKhoiHanh = true">
                                        Đổi lịch khởi hành ↷
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- Box Điểm đón du khách (Lấy từ lịch trình / tour trong DB) -->
                        <div class="col-md-6">
                            <div class="sub-pickup-card p-3 rounded-4 border h-100">
                                <div class="d-flex align-items-center gap-1 text-teal fw-bold small mb-2">
                                    <i class="bx bx-navigation"></i>
                                    <span>ĐIỂM ĐÓN DU KHÁCH THEO LỊCH TRÌNH</span>
                                </div>
                                <div class="d-flex flex-column gap-2 small">
                                    <label
                                        v-for="(diemDon, chiSoDiem) in tuyChonDiemDon"
                                        :key="chiSoDiem"
                                        class="d-flex align-items-start gap-2 pickup-option p-2 rounded-3 border cursor-pointer"
                                        :class="{ active: diemDonDaChon === diemDon.nhan }"
                                    >
                                        <input type="radio" class="form-check-input mt-1" :value="diemDon.nhan" v-model="diemDonDaChon">
                                        <div>
                                            <strong class="text-dark d-block">{{ diemDon.nhan }}</strong>
                                            <span class="text-muted" style="font-size: 0.72rem;">{{ diemDon.ghiChu }}</span>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ================= DANH SÁCH KHÁCH THAM GIA TOUR ================= -->
                <div class="card border rounded-4 shadow-sm p-4 mb-4 bg-white">
                    <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                        <span class="badge badge-step-purple rounded-pill px-3 py-1 small fw-bold d-inline-flex align-items-center gap-1">
                            <i class="bx bx-group"></i>DANH SÁCH KHÁCH THAM GIA TOUR
                        </span>
                        <span class="text-secondary small fw-medium">
                            Tổng: <strong class="text-dark">{{ tongSoKhach }} Hành khách</strong> ({{ soNguoiLon }} Lớn + {{ soTreEm }} Trẻ em)
                        </span>
                    </div>

                    <!-- 3 Passenger Counter Cards -->
                    <div class="row g-3 mb-4">
                        <!-- Người lớn -->
                        <div class="col-md-4">
                            <div class="counter-card p-3 rounded-4 border text-center">
                                <div class="fw-bold text-dark small mb-1">Người lớn (≥12 tuổi)</div>
                                <div class="price-pill-sub text-pink fw-bold mb-2">{{ dinhDangVnd(giaNguoiLon) }}</div>
                                <div class="d-flex justify-content-center align-items-center gap-2">
                                    <button type="button" class="btn btn-counter rounded-circle" :disabled="soNguoiLon <= 1" @click="thayDoiSoLuongKhach('adult', -1)">
                                        <i class="bx bx-minus"></i>
                                    </button>
                                    <span class="counter-num fw-bold fs-6">{{ soNguoiLon }}</span>
                                    <button type="button" class="btn btn-counter rounded-circle btn-counter-pink text-white" @click="thayDoiSoLuongKhach('adult', 1)">
                                        <i class="bx bx-plus"></i>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Trẻ em -->
                        <div class="col-md-4">
                            <div class="counter-card p-3 rounded-4 border text-center">
                                <div class="fw-bold text-dark small mb-1">Trẻ em (5–11 tuổi)</div>
                                <div class="price-pill-sub text-purple fw-bold mb-2">{{ dinhDangVnd(giaTreEm) }}</div>
                                <div class="d-flex justify-content-center align-items-center gap-2">
                                    <button type="button" class="btn btn-counter rounded-circle" :disabled="soTreEm <= 0" @click="thayDoiSoLuongKhach('child', -1)">
                                        <i class="bx bx-minus"></i>
                                    </button>
                                    <span class="counter-num fw-bold fs-6">{{ soTreEm }}</span>
                                    <button type="button" class="btn btn-counter rounded-circle btn-counter-purple text-white" @click="thayDoiSoLuongKhach('child', 1)">
                                        <i class="bx bx-plus"></i>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- Em bé -->
                        <div class="col-md-4">
                            <div class="counter-card p-3 rounded-4 border text-center">
                                <div class="fw-bold text-dark small mb-1">Em bé (&lt;5 tuổi)</div>
                                <div class="price-pill-sub text-teal fw-bold mb-2">{{ giaEmBe > 0 ? dinhDangVnd(giaEmBe) : 'Miễn phí (0 đ)' }}</div>
                                <div class="d-flex justify-content-center align-items-center gap-2">
                                    <button type="button" class="btn btn-counter rounded-circle" :disabled="soEmBe <= 0" @click="soEmBe--">
                                        <i class="bx bx-minus"></i>
                                    </button>
                                    <span class="counter-num fw-bold fs-6">{{ soEmBe }}</span>
                                    <button type="button" class="btn btn-counter rounded-circle" @click="soEmBe++">
                                        <i class="bx bx-plus"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Dynamic Passenger Detail Input Forms -->
                    <div class="passenger-forms-container d-flex flex-column gap-3 mb-4">
                        <div
                            v-for="(khach, chiSo) in danhSachHanhKhach"
                            :key="chiSo"
                            class="passenger-card p-3 rounded-4 border bg-light"
                        >
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <div class="d-flex align-items-center gap-2">
                                    <span class="passenger-num-circle text-white small fw-bold" :class="khach.loai_khach === 'tre_em' ? 'bg-teal' : (chiSo === 0 ? 'bg-pink' : 'bg-purple')">
                                        {{ chiSo + 1 }}
                                    </span>
                                    <strong class="text-dark small">
                                        Hành khách {{ chiSo + 1 }} ({{ khach.loai_khach === 'tre_em' ? 'Trẻ em 5–11 tuổi' : (chiSo === 0 ? 'Người lớn – Trưởng đoàn' : 'Người lớn') }})
                                    </strong>
                                </div>
                                <span v-if="chiSo === 0" class="badge bg-pink text-white rounded-pill px-2 py-1 small">Chính chủ</span>
                                <span v-else-if="khach.loai_khach === 'tre_em'" class="badge bg-teal-subtle text-teal rounded-pill px-2 py-1 small">Giá trẻ em</span>
                                <span v-else class="badge bg-purple-subtle text-purple rounded-pill px-2 py-1 small">Đi cùng</span>
                            </div>
                            <div class="row g-2">
                                <div class="col-md-5">
                                    <label class="form-label text-muted small mb-1">Họ &amp; Tên *</label>
                                    <input type="text" class="form-control form-control-sm rounded-pill" v-model="khach.ho_ten" placeholder="Nhập họ và tên...">
                                </div>
                                <div class="col-md-3">
                                    <label class="form-label text-muted small mb-1">Năm sinh</label>
                                    <select class="form-select form-select-sm rounded-pill" v-model="khach.nam_sinh">
                                        <option value="">Chọn năm sinh</option>
                                        <option v-for="nam in danhSachNamSinh" :key="nam" :value="nam">{{ nam }}</option>
                                    </select>
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label text-muted small mb-1">Ghi chú</label>
                                    <input type="text" class="form-control form-control-sm rounded-pill" v-model="khach.ghi_chu" placeholder="VD: Ăn chay, say xe...">
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Special Requests -->
                    <div>
                        <label class="form-label fw-bold text-dark small d-flex align-items-center gap-1">
                            <i class="bx bx-message-alt-dots text-pink"></i>
                            <span>Yêu cầu đặc biệt &amp; Lưu ý ăn uống</span>
                        </label>
                        <textarea 
                            class="form-control rounded-4 p-3 small" 
                            rows="2" 
                            placeholder="Ghi chú yêu cầu món ăn chay, dị ứng thực phẩm, chỗ ngồi trên xe du lịch..."
                            v-model="ghiChuDacBiet"
                        ></textarea>
                    </div>
                </div>

                <!-- ================= BƯỚC 3: PHƯƠNG THỨC THANH TOÁN ================= -->
                <div class="card border rounded-4 shadow-sm p-4 mb-4 bg-white">
                    <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                        <span class="badge badge-step-cyan rounded-pill px-3 py-1 small fw-bold d-inline-flex align-items-center gap-1">
                            <i class="bx bx-credit-card"></i>PHƯƠNG THỨC THANH TOÁN
                        </span>
                        <span class="text-secondary small d-flex align-items-center gap-1">
                            <i class="bx bx-lock-alt text-teal"></i>Mã hóa an toàn 256-bit
                        </span>
                    </div>

                    <!-- 2 Payment Methods: Banking & Tiền mặt -->
                    <div class="row g-3">
                        <!-- Banking -->
                        <div class="col-md-6">
                            <label class="payment-method-card p-3 rounded-4 border d-flex align-items-center justify-content-between cursor-pointer w-100 mb-0" :class="{ active: phuongThucThanhToan === 'banking' }">
                                <div class="d-flex align-items-center gap-3">
                                    <input type="radio" class="form-check-input mt-0" value="banking" v-model="phuongThucThanhToan">
                                    <div class="pay-icon-box pay-icon-bank rounded-3 d-flex align-items-center justify-content-center text-white">
                                        <i class="bx bxs-bank fs-4"></i>
                                    </div>
                                    <div>
                                        <div class="d-flex align-items-center gap-2">
                                            <strong class="text-dark small">Banking (Chuyển khoản)</strong>
                                            <span class="badge bg-pink text-white rounded-pill px-2 py-0" style="font-size: 0.65rem;">Khuyên dùng</span>
                                        </div>
                                        <div class="text-muted" style="font-size: 0.72rem;">Chuyển khoản ngân hàng / Quét mã QR 24/7</div>
                                    </div>
                                </div>
                            </label>
                        </div>

                        <!-- Tiền mặt -->
                        <div class="col-md-6">
                            <label class="payment-method-card p-3 rounded-4 border d-flex align-items-center justify-content-between cursor-pointer w-100 mb-0" :class="{ active: phuongThucThanhToan === 'tien_mat' }">
                                <div class="d-flex align-items-center gap-3">
                                    <input type="radio" class="form-check-input mt-0" value="tien_mat" v-model="phuongThucThanhToan">
                                    <div class="pay-icon-box pay-icon-cash rounded-3 d-flex align-items-center justify-content-center text-white" style="background: #F59E0B;">
                                        <i class="bx bx-money fs-4"></i>
                                    </div>
                                    <div>
                                        <strong class="text-dark small">Tiền mặt</strong>
                                        <div class="text-muted" style="font-size: 0.72rem;">Thanh toán trực tiếp bằng tiền mặt khi khởi hành</div>
                                    </div>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- ================= CHÍNH SÁCH HOÀN HỦY TOUR ================= -->
                <div class="card border rounded-4 shadow-sm p-4 bg-white">
                    <div class="d-flex align-items-center gap-2 mb-3">
                        <i class="bx bx-shield-quarter text-pink fs-4"></i>
                        <h3 class="h6 fw-bold text-dark mb-0 text-uppercase">Chính Sách Hoàn Hủy Tour Minh Bạch</h3>
                    </div>

                    <div v-if="danhSachChinhSachHienThi.length > 0" class="row g-2 mb-3">
                        <div
                            v-for="(cs, idx) in danhSachChinhSachHienThi"
                            :key="idx"
                            :class="danhSachChinhSachHienThi.length >= 4 ? 'col-md-6 col-xl-3' : 'col-md-4'"
                        >
                            <div class="policy-box p-3 rounded-3 border bg-light h-100">
                                <div class="d-flex justify-content-between align-items-center gap-1 mb-1">
                                    <strong class="small text-dark">{{ cs.tieuDe }}</strong>
                                    <span class="badge rounded-pill px-2 py-1 small" :class="cs.lopBadge">{{ cs.nhanBadge }}</span>
                                </div>
                                <p class="text-secondary mb-0" style="font-size: 0.75rem;">
                                    {{ cs.moTa }}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div v-else class="p-3 rounded-3 border bg-light text-secondary small mb-3">
                        Tour này hiện chưa cập nhật bảng quy chế hoàn hủy riêng trong cơ sở dữ liệu.
                    </div>

                    <!-- Terms agreement checkbox -->
                    <div class="form-check pt-2">
                        <input class="form-check-input" type="checkbox" id="checkTerms" v-model="dongYDieuKhoan">
                        <label class="form-check-label small text-secondary" for="checkTerms">
                            Tôi xác nhận thông tin hành khách đã chính xác, đã đọc và hoàn toàn đồng ý với 
                            <a href="javascript:void(0)" class="text-pink text-decoration-none fw-semibold">Điều Khoản Dịch Vụ Đặt Tour</a>, 
                            <a href="javascript:void(0)" class="text-pink text-decoration-none fw-semibold">Chính Sách Bảo Mật</a> và quy định an toàn du lịch Đà Nẵng.
                        </label>
                    </div>
                </div>
            </div>

            <!-- Right Summary Column (4 Cols Sticky) -->
            <div class="col-lg-4">
                <div class="summary-sticky-wrap">
                    <!-- Main Summary Card -->
                    <div class="card border rounded-4 shadow-sm p-4 bg-white mb-3">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <div class="summary-icon-box rounded-3 text-pink d-flex align-items-center justify-content-center">
                                    <i class="bx bx-receipt fs-4"></i>
                                </div>
                                <div>
                                    <h2 class="h6 fw-bold text-dark mb-0">Tóm Tắt Đơn Đặt Tour</h2>
                                    <span class="small text-pink font-monospace">{{ donHangDaTao ? donHangDaTao.ma_dat_tour : ('TOUR #' + maTour) }}</span>
                                </div>
                            </div>
                            <span class="badge badge-waiting-pill rounded-pill px-2 py-1 small">
                                <span class="dot-warning me-1"></span>Chờ Thanh Toán
                            </span>
                        </div>

                        <!-- Price Lines -->
                        <div class="summary-lines d-flex flex-column gap-2 py-2 border-top border-bottom small text-secondary">
                            <div class="d-flex justify-content-between align-items-center">
                                <span>Vé Người lớn (x{{ soNguoiLon }} khách)</span>
                                <strong class="text-dark">{{ dinhDangVnd(tongTienNguoiLon) }}</strong>
                            </div>
                            <div class="d-flex justify-content-between align-items-center" v-if="soTreEm > 0">
                                <span>Vé Trẻ em 5–11 tuổi (x{{ soTreEm }} trẻ)</span>
                                <strong class="text-dark">{{ dinhDangVnd(tongTienTreEm) }}</strong>
                            </div>
                            <div class="d-flex justify-content-between align-items-center" v-if="soEmBe > 0">
                                <span>Em bé dưới 5 tuổi (x{{ soEmBe }})</span>
                                <span class="text-success fw-bold">0 đ</span>
                            </div>
                            <div class="d-flex justify-content-between align-items-center">
                                <span>Bảo hiểm Bảo Việt (100tr/người)</span>
                                <span class="badge bg-teal-subtle text-teal rounded-pill px-2 py-1">Miễn phí</span>
                            </div>
                            <div class="d-flex justify-content-between align-items-center">
                                <span>Phí dịch vụ &amp; VAT (8%)</span>
                                <span class="badge bg-teal-subtle text-teal rounded-pill px-2 py-1">Đã bao gồm</span>
                            </div>
                        </div>

                        <!-- Voucher Box -->
                        <div class="voucher-section py-3 border-bottom">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <span class="small fw-bold text-dark d-flex align-items-center gap-1">
                                    <i class="bx bx-purchase-tag-alt text-pink"></i>Mã Voucher Giảm Giá
                                </span>
                                <a href="javascript:void(0)" class="small text-pink text-decoration-none fw-semibold" @click="hienModalVoucher = true">
                                    Xem kho mã ({{ danhSachVoucher.length }})
                                </a>
                            </div>
                            <div class="input-group input-group-sm mb-2">
                                <input type="text" class="form-control rounded-start-pill ps-3 font-monospace" placeholder="Nhập mã ưu đãi..." v-model="maVoucherNhap">
                                <button class="btn btn-apply-voucher rounded-end-pill px-3 fw-bold text-white" type="button" @click="apDungVoucher">
                                    Áp Dụng
                                </button>
                            </div>

                            <!-- Applied Voucher alert -->
                            <div class="applied-voucher-pill p-2 rounded-3 d-flex align-items-center justify-content-between small" v-if="soTienGiamVoucher > 0">
                                <div class="d-flex align-items-center gap-1 text-pink">
                                    <i class="bx bxs-hot"></i>
                                    <span>Đã áp dụng mã {{ maVoucherDaApDung || maVoucherNhap }}</span>
                                </div>
                                <strong class="text-pink">-{{ dinhDangVnd(soTienGiamVoucher) }}</strong>
                            </div>
                        </div>

                        <!-- Total Payment Section -->
                        <div class="total-section py-3">
                            <div class="d-flex justify-content-between align-items-baseline mb-1">
                                <span class="text-uppercase fw-bold text-dark small" style="letter-spacing: 0.5px;">Tổng Thanh Toán</span>
                                <div class="text-end">
                                    <div class="total-price-large fw-bold text-pink">
                                        {{ dinhDangVnd(tongThanhToan) }}
                                    </div>
                                </div>
                            </div>
                            <div class="d-flex justify-content-between align-items-center small text-muted">
                                <span class="text-teal fw-semibold d-flex align-items-center gap-1" v-if="soTienGiamVoucher > 0">
                                    <i class="bx bx-check-circle"></i>Tiết kiệm {{ dinhDangVnd(soTienGiamVoucher) }}
                                </span>
                                <span v-else>Chưa áp dụng mã giảm giá</span>
                                <span>Đã bao gồm tất cả thuế phí</span>
                            </div>
                        </div>

                        <!-- Main Submit CTA Button -->
                        <button 
                            type="button" 
                            class="btn btn-confirm-booking w-100 rounded-pill py-3 fw-bold text-white shadow-sm mb-2 d-flex align-items-center justify-content-center gap-2"
                            :disabled="!dongYDieuKhoan || dangGuiDon || daTaoDonThanhCong"
                            @click="xuLyXacNhanThanhToan"
                        >
                            <template v-if="dangGuiDon || daTaoDonThanhCong">
                                <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                <span v-if="phuongThucThanhToan === 'tien_mat'">ĐANG XÁC NHẬN ĐƠN ĐẶT TOUR...</span>
                                <span v-else>ĐANG TẠO ĐƠN &amp; CHUYỂN SANG THANH TOÁN...</span>
                            </template>
                            <template v-else>
                                <i class="bx bx-shield-alt-2 fs-5"></i>
                                <span v-if="phuongThucThanhToan === 'tien_mat'">XÁC NHẬN THANH TOÁN KHI DI CHUYỂN ({{ dinhDangVnd(tongThanhToan) }})</span>
                                <span v-else>XÁC NHẬN ĐẶT TOUR &amp; THANH TOÁN ({{ dinhDangVnd(tongThanhToan) }})</span>
                            </template>
                        </button>
                        <div class="text-center text-muted" style="font-size: 0.72rem;">
                            <i class="bx bx-check-shield text-teal me-1"></i>Xử lý vé tức thời &amp; gửi vé điện tử qua Email/Zalo
                        </div>

                        <!-- Trust Security Badges -->
                        <div class="trust-badges-list pt-3 border-top mt-3 d-flex flex-column gap-2 small text-secondary">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-lock-alt text-teal fs-6"></i>
                                <span>Bảo mật giao dịch tiêu chuẩn PCI-DSS Level 1</span>
                            </div>
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-check-circle text-teal fs-6"></i>
                                <span>Giữ chỗ ngay – Cam kết hoàn tiền nếu hủy hợp lệ</span>
                            </div>
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-phone-call text-pink fs-6"></i>
                                <span>Hotline khẩn cấp 24/7: <strong class="text-danger">1900 6868</strong></span>
                            </div>
                        </div>
                    </div>

                    <!-- Bonus Gift Card -->
                    <div class="card border-0 rounded-4 shadow-sm p-3 bg-gift-gradient text-white position-relative overflow-hidden">
                        <div class="d-flex align-items-center gap-3">
                            <div class="gift-icon-box rounded-circle bg-white text-pink d-flex align-items-center justify-content-center fs-4">
                                <i class="bx bxs-gift"></i>
                            </div>
                            <div>
                                <h3 class="h6 fw-bold mb-1">Quà Tặng Du Khách Đà Nẵng</h3>
                                <p class="mb-0 small text-white text-opacity-90">
                                    Tặng 01 vé Du Thuyền Sông Hàn ngắm Cầu Rồng phun lửa cho nhóm từ 3 người!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Schedule Picker Modal -->
        <div class="modal fade" :class="{ show: hienModalLichKhoiHanh }" :style="{ display: hienModalLichKhoiHanh ? 'block' : 'none' }" tabindex="-1" v-if="hienModalLichKhoiHanh">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-bottom">
                        <h5 class="modal-title fw-bold text-dark">Chọn Lịch Khởi Hành</h5>
                        <button type="button" class="btn-close" @click="hienModalLichKhoiHanh = false"></button>
                    </div>
                    <div class="modal-body p-3">
                        <div v-if="danhSachLichKhoiHanh.length === 0" class="text-center py-4 text-muted small">
                            Hiện chưa có lịch khởi hành khả dụng cho tour này.
                        </div>
                        <div v-else class="d-flex flex-column gap-2">
                            <button
                                v-for="lich in danhSachLichKhoiHanh"
                                :key="lich.ma_lich_khoi_hanh"
                                type="button"
                                class="btn text-start p-3 rounded-4 border d-flex justify-content-between align-items-center"
                                :class="maLichKhoiHanhDaChon === lich.ma_lich_khoi_hanh ? 'border-primary bg-light' : 'bg-white'"
                                @click="chonLichKhoiHanh(lich)"
                            >
                                <div>
                                    <div class="fw-bold text-dark">{{ lich.ngay_khoi_hanh }}</div>
                                    <div class="small text-secondary">Khởi hành lúc {{ lich.gio_khoi_hanh || '07:30' }}</div>
                                </div>
                                <span class="badge badge-seat-pink rounded-pill px-2 py-1 small">
                                    Còn {{ lich.so_cho_con_lai }} chỗ
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-backdrop fade show" v-if="hienModalLichKhoiHanh" @click="hienModalLichKhoiHanh = false"></div>

        <!-- Voucher Picker Modal -->
        <div class="modal fade" :class="{ show: hienModalVoucher }" :style="{ display: hienModalVoucher ? 'block' : 'none' }" tabindex="-1" v-if="hienModalVoucher">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-bottom">
                        <h5 class="modal-title fw-bold text-dark">Kho Mã Ưu Đãi Đà Nẵng</h5>
                        <button type="button" class="btn-close" @click="hienModalVoucher = false"></button>
                    </div>
                    <div class="modal-body p-3">
                        <div v-if="danhSachVoucher.length === 0" class="text-center py-4 text-muted small">
                            Hiện chưa có mã ưu đãi khả dụng.
                        </div>
                        <div v-else class="d-flex flex-column gap-2">
                            <div
                                v-for="maGiam in danhSachVoucher"
                                :key="maGiam.ma_voucher"
                                class="p-3 rounded-4 border bg-light d-flex justify-content-between align-items-center gap-3"
                            >
                                <div>
                                    <div class="fw-bold text-pink font-monospace">{{ maGiam.ma_giam_gia }}</div>
                                    <div class="small text-dark fw-semibold">
                                        Giảm {{ maGiam.loai_giam_gia === 'phan_tram' ? maGiam.gia_tri_giam + '%' : dinhDangVnd(maGiam.gia_tri_giam) }}
                                        <span v-if="maGiam.giam_toi_da > 0"> (tối đa {{ dinhDangVnd(maGiam.giam_toi_da) }})</span>
                                    </div>
                                    <div class="text-muted" style="font-size: 0.75rem;">
                                        Đơn tối thiểu {{ dinhDangVnd(maGiam.gia_tri_don_toi_thieu || 0) }} • HSD: {{ maGiam.ngay_ket_thuc }}
                                    </div>
                                </div>
                                <button type="button" class="btn btn-sm btn-apply-voucher rounded-pill px-3 text-white fw-semibold" @click="chonVoucher(maGiam)">
                                    Dùng mã
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-backdrop fade show" v-if="hienModalVoucher" @click="hienModalVoucher = false"></div>

        <!-- Payment Success Modal -->
        <div class="modal fade" :class="{ show: hienModalThanhCong }" :style="{ display: hienModalThanhCong ? 'block' : 'none' }" tabindex="-1" v-if="hienModalThanhCong">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <button type="button" class="btn-close" @click="hienModalThanhCong = false"></button>
                    </div>
                    <div class="modal-body p-4 text-center">
                        <div class="success-icon-wrap rounded-circle bg-success text-white mx-auto mb-3 d-flex align-items-center justify-content-center" style="width: 64px; height: 64px; font-size: 32px;">
                            <i class="bx bx-check"></i>
                        </div>
                        <h4 class="fw-bold text-dark mb-1">Đã Gửi Yêu Cầu Đặt Tour - Chờ Đối Tác Xác Nhận!</h4>
                        <p class="text-secondary small mb-3">
                            Mã đặt tour: <strong class="text-pink font-monospace">#{{ donHangDaTao ? donHangDaTao.ma_dat_tour : '' }}</strong>
                            <span v-if="donHangDaTao && donHangDaTao.thanh_tien"> • {{ dinhDangVnd(donHangDaTao.thanh_tien) }}</span>
                        </p>
                        
                        <div v-if="phuongThucThanhToan === 'banking'" class="p-3 bg-light rounded-4 border mb-3">
                            <div class="small text-secondary mb-2">
                                Trang quét mã <strong>VietQR</strong> đã được mở ở tab mới để bạn chuyển khoản cho đối tác.
                            </div>
                            <button type="button" class="btn btn-confirm-booking text-white rounded-pill px-4 py-2 fw-bold small" @click="moTabGiaoDichVietQr">
                                <i class="bx bx-qr-scan me-1"></i>Mở Lại Trang Quét Mã QR (Tab Mới)
                            </button>
                        </div>

                        <div class="alert alert-info border-0 rounded-3 text-start small mb-0">
                            <i class="bx bx-envelope me-1"></i>Thông tin đơn đặt tour đã được ghi nhận cho trưởng đoàn: <strong>{{ (danhSachHanhKhach[0] && danhSachHanhKhach[0].ho_ten) || 'Khách hàng' }}</strong>
                            <span v-if="danhSachHanhKhach[0] && danhSachHanhKhach[0].so_dien_thoai"> ({{ danhSachHanhKhach[0].so_dien_thoai }})</span>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0 justify-content-center">
                        <button type="button" class="btn btn-secondary rounded-pill px-4" @click="hienModalThanhCong = false">Đóng</button>
                        <router-link to="/client/quan-ly-don-dat-tour" class="btn btn-pink rounded-pill px-4 text-white">Quản Lý Đơn Đặt Tour</router-link>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-backdrop fade show" v-if="hienModalThanhCong" @click="hienModalThanhCong = false"></div>

        <!-- Modal Xem Lại Chi Tiết Tour -->
        <div class="modal fade" :class="{ show: hienModalChiTietTour }" :style="{ display: hienModalChiTietTour ? 'block' : 'none' }" tabindex="-1" v-if="hienModalChiTietTour && duLieuTour">
            <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
                <div class="modal-content border-0 rounded-4 shadow-lg">
                    <div class="modal-header border-bottom">
                        <div>
                            <h5 class="modal-title fw-bold text-dark mb-0">{{ duLieuTour.ten_tour }}</h5>
                            <small class="text-muted">{{ duLieuTour.ten_cong_ty }} • {{ duLieuTour.duration_label }}</small>
                        </div>
                        <button type="button" class="btn-close" @click="hienModalChiTietTour = false"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row g-3 mb-4">
                            <div class="col-md-5">
                                <img :src="duLieuTour.hinh_anh" class="w-100 rounded-4 object-fit-cover border" style="height: 200px;" :alt="duLieuTour.ten_tour">
                            </div>
                            <div class="col-md-7">
                                <h6 class="fw-bold text-dark mb-2"><i class="bx bx-detail text-pink me-1"></i>Giới thiệu tổng quan</h6>
                                <p class="text-secondary small mb-3" style="line-height: 1.6;">
                                    {{ duLieuTour.mo_ta || 'Khám phá trọn vẹn cảnh sắc tuyệt mỹ, văn hóa bản địa và ẩm thực đặc sắc tại Đà Nẵng.' }}
                                </p>
                                <div class="d-flex flex-column gap-1 small">
                                    <div><i class="bx bx-map-pin text-pink me-1"></i><strong>Điểm tập trung:</strong> {{ duLieuTour.diem_tap_trung }}</div>
                                    <div><i class="bx bx-phone text-teal me-1"></i><strong>Hotline nhà tổ chức:</strong> {{ duLieuTour.so_dien_thoai_doanh_nghiep }}</div>
                                </div>
                            </div>
                        </div>

                        <!-- Bảng giá vé -->
                        <div class="row g-2 mb-4 text-center">
                            <div class="col-4">
                                <div class="p-2 rounded-3 bg-light border">
                                    <div class="text-muted small">Người lớn (≥12t)</div>
                                    <div class="fw-bold text-pink">{{ dinhDangVnd(giaNguoiLon) }}</div>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="p-2 rounded-3 bg-light border">
                                    <div class="text-muted small">Trẻ em (5–11t)</div>
                                    <div class="fw-bold text-purple">{{ dinhDangVnd(giaTreEm) }}</div>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="p-2 rounded-3 bg-light border">
                                    <div class="text-muted small">Em bé (&lt;5t)</div>
                                    <div class="fw-bold text-teal">{{ giaEmBe > 0 ? dinhDangVnd(giaEmBe) : 'Miễn phí' }}</div>
                                </div>
                            </div>
                        </div>

                        <!-- Tuyến điểm & Bản đồ OpenFreeMap -->
                        <div class="mb-4" v-if="duLieuTour.tuyen_diem && duLieuTour.tuyen_diem.length > 0">
                            <h6 class="fw-bold text-dark mb-2"><i class="bx bx-map-alt text-pink me-1"></i>Lịch Trình Tuyến Điểm &amp; Bản Đồ OpenFreeMap</h6>
                            <div class="rounded-4 overflow-hidden border mb-3 position-relative" style="height: 220px;">
                                <div id="bookingTourDetailMap" style="width: 100%; height: 100%;"></div>
                            </div>
                            <div class="d-flex flex-column gap-2">
                                <div v-for="(tuyenDiem, chiSo) in duLieuTour.tuyen_diem" :key="tuyenDiem.ma_dia_diem" class="d-flex align-items-center gap-3 p-2 rounded-3 border bg-light">
                                    <span class="badge bg-primary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style="width: 26px; height: 26px;">{{ chiSo + 1 }}</span>
                                    <img :src="tuyenDiem.hinh_anh" class="rounded-3 object-fit-cover flex-shrink-0" style="width: 54px; height: 42px;" :alt="tuyenDiem.ten_dia_diem">
                                    <div class="min-w-0">
                                        <div class="fw-bold text-dark small text-truncate">{{ tuyenDiem.ten_dia_diem }}</div>
                                        <div class="text-muted" style="font-size: 0.75rem;">{{ tuyenDiem.dia_chi }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Dịch vụ bao gồm & Chính sách hủy -->
                        <div class="row g-3">
                            <div class="col-md-6">
                                <div class="p-3 rounded-4 border h-100 bg-light">
                                    <h6 class="fw-bold text-dark small mb-2"><i class="bx bx-check-double text-teal me-1"></i>Dịch Vụ Bao Gồm</h6>
                                    <ul class="list-unstyled mb-0 d-flex flex-column gap-1 small text-secondary">
                                        <li v-for="(dichVu, chiSoDv) in (duLieuTour.included || [])" :key="chiSoDv" class="d-flex align-items-start gap-1">
                                            <i class="bx bx-check text-teal mt-1"></i>
                                            <span>{{ dichVu }}</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="p-3 rounded-4 border h-100 bg-light">
                                    <h6 class="fw-bold text-dark small mb-2"><i class="bx bx-shield-x text-pink me-1"></i>Chính Sách Hoàn Hủy</h6>
                                    <ul class="list-unstyled mb-0 d-flex flex-column gap-1 small text-secondary" v-if="chinhSachHoanHuy.length > 0">
                                        <li v-for="(chinhSach, chiSoCs) in chinhSachHoanHuy" :key="chiSoCs">
                                            • Trước {{ chinhSach.so_gio_truoc_khoi_hanh }}h khởi hành: Hoàn <strong>{{ Number(chinhSach.ti_le_hoan_tien) }}%</strong>
                                        </li>
                                    </ul>
                                    <div v-else class="small text-muted">
                                        Chưa có dữ liệu chính sách hoàn hủy riêng cho tour này.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-top">
                        <button type="button" class="btn btn-primary rounded-pill px-4 fw-bold" @click="hienModalChiTietTour = false">Đã Xem, Tiếp Tục Đặt Tour</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-backdrop fade show" v-if="hienModalChiTietTour" @click="hienModalChiTietTour = false"></div>
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer, fetchValhallaDirectRoute } from '@/utils/openfreemap';

export default {
    name: 'DonDatThanhToanComponent',
    data() {
        return {
            maTour: this.$route.query.tour_id || this.$route.query.id || null,
            duLieuTour: null,
            danhSachLichKhoiHanh: [],
            danhSachVoucher: [],
            maLichKhoiHanhDaChon: null,
            donHangDaTao: null,
            ngayKhoiHanhHienThi: '',
            diemDonDaChon: '',
            soGiayGiuCho: 0,
            boDemGiuCho: null,
            dangGiuCho: false,
            thongBaoHetCho: '',
            soNguoiLon: 1,
            soTreEm: 0,
            soEmBe: 0,
            giaNguoiLon: 0,
            giaTreEm: 0,
            giaEmBe: 0,
            maVoucherNhap: '',
            maVoucherDaApDung: '',
            idVoucherDaApDung: null,
            soTienGiamVoucher: 0,
            phuongThucThanhToan: 'banking',
            dongYDieuKhoan: true,
            ghiChuDacBiet: '',
            dangGuiDon: false,
            daTaoDonThanhCong: false,
            maYeuCauDatDon: `REQ_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`,
            hienModalThanhCong: false,
            hienModalLichKhoiHanh: false,
            hienModalVoucher: false,
            hienModalChiTietTour: false,
            chinhSachHoanHuy: [],
            banDoChiTietTour: null,
            banDoModalChiTietTour: null,
            thongTinKhachHang: {
                ho_ten: '',
                so_dien_thoai: ''
            },
            danhSachHanhKhach: [
                {
                    ho_ten: '',
                    nam_sinh: '',
                    ghi_chu: '',
                    loai_khach: 'nguoi_lon'
                }
            ]
        };
    },
    computed: {
        daXongBuoc1() {
            return Boolean(this.maTour && this.duLieuTour);
        },
        daXongBuoc2() {
            if (!this.daXongBuoc1) return false;
            const coSoDienThoai = Boolean(this.thongTinKhachHang.so_dien_thoai && String(this.thongTinKhachHang.so_dien_thoai).trim());
            const daNhapDuHanhKhach = this.danhSachHanhKhach.length > 0 && this.danhSachHanhKhach.every(khach => khach.ho_ten && String(khach.ho_ten).trim() !== '');
            return coSoDienThoai && daNhapDuHanhKhach;
        },
        daXongBuoc3() {
            return Boolean(this.donHangDaTao || this.hienModalThanhCong);
        },
        daXongBuoc4() {
            return Boolean(this.donHangDaTao || this.hienModalThanhCong);
        },
        danhSachNamSinh() {
            const danhSach = [];
            const namHienTai = new Date().getFullYear();
            for (let nam = namHienTai; nam >= 1920; nam--) {
                danhSach.push(nam);
            }
            return danhSach;
        },
        lichKhoiHanhDaChon() {
            if (!this.danhSachLichKhoiHanh.length) return null;
            return this.danhSachLichKhoiHanh.find(lich => lich.ma_lich_khoi_hanh === this.maLichKhoiHanhDaChon) || this.danhSachLichKhoiHanh[0];
        },
        tuyChonDiemDon() {
            const tuyChon = [];
            if (this.duLieuTour && this.duLieuTour.diem_tap_trung) {
                tuyChon.push({
                    nhan: this.duLieuTour.diem_tap_trung,
                    ghiChu: this.lichKhoiHanhDaChon
                        ? `Điểm tập trung chính • Xuất phát ${this.lichKhoiHanhDaChon.gio_khoi_hanh} ngày ${this.lichKhoiHanhDaChon.ngay_khoi_hanh}`
                        : 'Điểm tập trung chính thức theo lịch trình tour'
                });
            }
            const diemPhu = this.duLieuTour && this.duLieuTour.diem_don_phu;
            if (Array.isArray(diemPhu)) {
                diemPhu.forEach(muc => {
                    const tenDiem = typeof muc === 'string' ? muc : (muc.ten || muc.dia_chi || '');
                    if (tenDiem && !tuyChon.some(o => o.nhan === tenDiem)) {
                        tuyChon.push({ nhan: tenDiem, ghiChu: 'Điểm đón hỗ trợ theo lịch trình' });
                    }
                });
            }
            if (tuyChon.length === 0) {
                tuyChon.push({ nhan: 'Điểm tập trung trung tâm TP. Đà Nẵng', ghiChu: 'Theo lịch trình khởi hành' });
            }
            return tuyChon;
        },
        tongSoKhach() {
            return this.soNguoiLon + this.soTreEm + this.soEmBe;
        },
        dinhDangDemNguocGiuCho() {
            const phut = String(Math.floor(this.soGiayGiuCho / 60)).padStart(2, '0');
            const giay = String(this.soGiayGiuCho % 60).padStart(2, '0');
            return `${phut}:${giay}`;
        },
        tongTienNguoiLon() {
            return this.soNguoiLon * this.giaNguoiLon;
        },
        tongTienTreEm() {
            return this.soTreEm * this.giaTreEm;
        },
        tamTinh() {
            return this.tongTienNguoiLon + this.tongTienTreEm + (this.soEmBe * this.giaEmBe);
        },
        tongThanhToan() {
            return Math.max(0, this.tamTinh - this.soTienGiamVoucher);
        },
        danhSachChinhSachHienThi() {
            if (!Array.isArray(this.chinhSachHoanHuy) || this.chinhSachHoanHuy.length === 0) {
                return [];
            }
            const sorted = [...this.chinhSachHoanHuy].sort(
                (a, b) => Number(b.so_gio_truoc_khoi_hanh || 0) - Number(a.so_gio_truoc_khoi_hanh || 0)
            );
            const cards = sorted.map((item, idx) => {
                const gio = Number(item.so_gio_truoc_khoi_hanh || 0);
                const pct = Number(item.ti_le_hoan_tien || 0);
                const tieuDe = idx === 0
                    ? `Trước ≥ ${gio} Giờ`
                    : `Trước ${gio} – ${Number(sorted[idx - 1].so_gio_truoc_khoi_hanh || 0)} Giờ`;
                let lopBadge = 'bg-danger';
                if (pct >= 90) {
                    lopBadge = 'bg-success';
                } else if (pct >= 50) {
                    lopBadge = 'bg-warning text-dark';
                }
                let moTa = '';
                if (pct >= 100) {
                    moTa = `Miễn phí hủy tour trước ${gio} giờ khởi hành, hoàn trả ${pct}% vào tài khoản.`;
                } else if (pct >= 60) {
                    moTa = `Hoàn ${pct}% giá trị đơn, khấu trừ phí giữ chỗ & dịch vụ đối tác.`;
                } else {
                    moTa = `Hủy sát ngày trước ${gio} giờ khởi hành chỉ được hoàn lại ${pct}%.`;
                }
                return {
                    tieuDe,
                    nhanBadge: `Hoàn ${pct}%`,
                    lopBadge,
                    moTa
                };
            });

            const minGio = Number(sorted[sorted.length - 1].so_gio_truoc_khoi_hanh || 0);
            if (minGio > 0) {
                cards.push({
                    tieuDe: `Dưới ${minGio} Giờ`,
                    nhanBadge: 'Không hoàn (0%)',
                    lopBadge: 'bg-danger',
                    moTa: `Hủy dưới ${minGio}h trước giờ khởi hành hoặc không có mặt: Không hoàn tiền.`
                });
            }
            return cards;
        }
    },
    watch: {
        '$route.query'(truyVan) {
            const maTiepTheo = (truyVan && (truyVan.tour_id || truyVan.id)) || null;
            if (maTiepTheo !== this.maTour) {
                this.maTour = maTiepTheo;
                this.duLieuTour = null;
                this.donHangDaTao = null;
                if (this.maTour) {
                    this.taiDuLieuKhoiTao();
                }
            }
        },
        tongSoKhach(soMoi) {
            if (this.maLichKhoiHanhDaChon && !this.donHangDaTao && soMoi > 0) {
                this.giuChoTam(this.maLichKhoiHanhDaChon, soMoi);
            }
        }
    },
    mounted() {
        this.dongBoDanhSachHanhKhach();
        if (this.maTour) {
            this.taiDuLieuKhoiTao();
        }
    },
    beforeUnmount() {
        if (this.boDemGiuCho) {
            clearInterval(this.boDemGiuCho);
            this.boDemGiuCho = null;
        }
        if (!this.donHangDaTao && this.maLichKhoiHanhDaChon) {
            api.post('/api/khach-hang/dat-tour/huy-giu-cho', {
                ma_lich_khoi_hanh: this.maLichKhoiHanhDaChon
            }).catch(() => {});
        }
    },
    methods: {
        dongBoDanhSachHanhKhach() {
            const dsNguoiLonHienTai = this.danhSachHanhKhach.filter(p => p.loai_khach === 'nguoi_lon');
            const dsTreEmHienTai = this.danhSachHanhKhach.filter(p => p.loai_khach === 'tre_em');
            const danhSachMoi = [];

            for (let i = 0; i < this.soNguoiLon; i++) {
                const khachCu = dsNguoiLonHienTai[i] || {};
                danhSachMoi.push({
                    ho_ten: khachCu.ho_ten || (i === 0 ? (this.thongTinKhachHang.ho_ten || '') : ''),
                    nam_sinh: khachCu.nam_sinh || '',
                    ghi_chu: khachCu.ghi_chu || '',
                    loai_khach: 'nguoi_lon'
                });
            }
            for (let i = 0; i < this.soTreEm; i++) {
                const khachCu = dsTreEmHienTai[i] || {};
                danhSachMoi.push({
                    ho_ten: khachCu.ho_ten || '',
                    nam_sinh: khachCu.nam_sinh || '',
                    ghi_chu: khachCu.ghi_chu || '',
                    loai_khach: 'tre_em'
                });
            }
            this.danhSachHanhKhach = danhSachMoi;
        },
        thayDoiSoLuongKhach(loai, buocNhay) {
            if (loai === 'adult') {
                const giaTriMoi = this.soNguoiLon + buocNhay;
                if (giaTriMoi >= 1) this.soNguoiLon = giaTriMoi;
            } else if (loai === 'child') {
                const giaTriMoi = this.soTreEm + buocNhay;
                if (giaTriMoi >= 0) this.soTreEm = giaTriMoi;
            }
            this.dongBoDanhSachHanhKhach();
            if (this.maVoucherDaApDung) {
                this.soTienGiamVoucher = 0;
                this.idVoucherDaApDung = null;
                this.maVoucherDaApDung = '';
            }
        },
        taiDuLieuKhoiTao() {
            api.get('/api/khach-hang/dat-tour/khoi-tao', { params: { ma_tour: this.maTour } })
                .then(res => {
                    if (res.data.status && res.data.data) {
                        const duLieu = res.data.data;
                        this.duLieuTour = duLieu.tour;
                        if (duLieu.tour) {
                            this.giaNguoiLon = Number(duLieu.tour.gia_nguoi_lon || 0);
                            this.giaTreEm = Number(duLieu.tour.gia_tre_em || Math.round(this.giaNguoiLon * 0.7));
                            this.giaEmBe = Number(duLieu.tour.gia_em_be || 0);
                        }
                        this.danhSachLichKhoiHanh = duLieu.schedules || [];
                        if (this.danhSachLichKhoiHanh.length > 0) {
                            this.maLichKhoiHanhDaChon = this.danhSachLichKhoiHanh[0].ma_lich_khoi_hanh;
                            this.ngayKhoiHanhHienThi = this.danhSachLichKhoiHanh[0].ngay_khoi_hanh;
                            this.giuChoTam(this.maLichKhoiHanhDaChon, this.tongSoKhach);
                        }
                        this.danhSachVoucher = duLieu.vouchers || [];
                        this.chinhSachHoanHuy = duLieu.cancellation_policies || [];
                        if (duLieu.customer) {
                            this.thongTinKhachHang = {
                                ho_ten: duLieu.customer.ho_ten || '',
                                so_dien_thoai: duLieu.customer.so_dien_thoai || ''
                            };
                            if (this.danhSachHanhKhach.length > 0) {
                                if (!this.danhSachHanhKhach[0].ho_ten) {
                                    this.danhSachHanhKhach[0].ho_ten = this.thongTinKhachHang.ho_ten;
                                }
                            }
                        }
                        if (!this.diemDonDaChon && this.tuyChonDiemDon.length > 0) {
                            this.diemDonDaChon = this.tuyChonDiemDon[0].nhan;
                        }
                        this.$nextTick(() => {
                            setTimeout(() => this.veBanDoChiTietTour(), 120);
                        });
                    }
                })
                .catch(err => {
                    console.error('Lỗi tải thông tin đặt tour:', err);
                });
        },
        chonLichKhoiHanh(lich) {
            this.maLichKhoiHanhDaChon = lich.ma_lich_khoi_hanh;
            this.ngayKhoiHanhHienThi = lich.ngay_khoi_hanh;
            this.hienModalLichKhoiHanh = false;
            this.giuChoTam(lich.ma_lich_khoi_hanh, this.tongSoKhach);
        },
        giuChoTam(maLich, soNguoi) {
            if (!maLich || this.donHangDaTao) return;
            api.post('/api/khach-hang/dat-tour/giu-cho', {
                ma_lich_khoi_hanh: maLich,
                so_nguoi: soNguoi || 1
            })
                .then(res => {
                    if (res.data && res.data.status == 1) {
                        this.dangGiuCho = true;
                        this.thongBaoHetCho = '';
                        this.soGiayGiuCho = Number(res.data.so_giay_con_lai || 600);
                        if (this.boDemGiuCho) clearInterval(this.boDemGiuCho);
                        this.boDemGiuCho = setInterval(() => {
                            if (this.soGiayGiuCho > 0) {
                                this.soGiayGiuCho--;
                            } else {
                                clearInterval(this.boDemGiuCho);
                                this.boDemGiuCho = null;
                                this.dangGiuCho = false;
                                this.thongBaoHetCho = 'Đã hết thời gian tạm giữ chỗ 10 phút. Vui lòng chọn lại lịch để giữ chỗ mới!';
                                if (this.$toast) {
                                    this.$toast.warning(this.thongBaoHetCho);
                                }
                            }
                        }, 1000);
                    } else {
                        this.dangGiuCho = false;
                        this.soGiayGiuCho = 0;
                        if (this.boDemGiuCho) {
                            clearInterval(this.boDemGiuCho);
                            this.boDemGiuCho = null;
                        }
                        this.thongBaoHetCho = (res.data && res.data.message) || 'Lịch khởi hành này hiện đã hết chỗ!';
                        if (this.$toast) {
                            this.$toast.error(this.thongBaoHetCho);
                        }
                    }
                })
                .catch(() => {});
        },
        moModalChiTietTour() {
            this.hienModalChiTietTour = true;
            this.$nextTick(() => {
                setTimeout(() => this.veBanDoChiTietTour('bookingTourDetailMap'), 140);
            });
        },
        veBanDoChiTietTour(containerId = 'inlineTourDetailMap') {
            const phanTu = document.getElementById(containerId);
            if (!phanTu || !this.duLieuTour) return;

            const isModal = containerId === 'bookingTourDetailMap';
            const mapKey = isModal ? 'banDoModalChiTietTour' : 'banDoChiTietTour';
            if (this[mapKey]) {
                try { this[mapKey].remove(); } catch (e) {}
                this[mapKey] = null;
            }

            const danhSachDiem = (this.duLieuTour.tuyen_diem || []).filter(s => s.vi_do && s.kinh_do);
            const tam = danhSachDiem.length > 0 ? [danhSachDiem[0].vi_do, danhSachDiem[0].kinh_do] : [16.0612, 108.2278];

            const banDo = banDoLib.map(phanTu, {
                center: tam,
                zoom: 12,
                zoomControl: true,
                attributionControl: false
            });

            try {
                const lopOfm = createOpenFreeMapLayer('https://tiles.openfreemap.org/styles/bright');
                lopOfm.addTo(banDo);
            } catch (e) {}

            if (danhSachDiem.length > 0) {
                const danhSachLatLng = [];
                danhSachDiem.forEach((diem, chiSo) => {
                    danhSachLatLng.push([diem.vi_do, diem.kinh_do]);
                    const bieuTuong = banDoLib.divIcon({
                        className: 'custom-booking-pin',
                        html: `<div style="width:24px;height:24px;border-radius:50%;background:#126782;color:#fff;border:2px solid #fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.3);">${chiSo + 1}</div>`,
                        iconSize: [24, 24],
                        iconAnchor: [12, 12]
                    });
                    banDoLib.marker([diem.vi_do, diem.kinh_do], { icon: bieuTuong })
                        .bindPopup(`<strong>#${chiSo + 1}. ${diem.ten_dia_diem}</strong>`)
                        .addTo(banDo);
                });

                if (danhSachLatLng.length >= 2) {
                    const duongNoiDuPhong = banDoLib.polyline(danhSachLatLng, {
                        color: '#126782',
                        weight: 3,
                        dashArray: '5, 5',
                        opacity: 0.85
                    }).addTo(banDo);

                    const chuoiToaDo = danhSachDiem.map(c => `${c.kinh_do},${c.vi_do}`).join(';');
                    const veTuyenTour = (coords) => {
                        if (!coords || coords.length < 2 || !this[mapKey]) return;
                        banDo.removeLayer(duongNoiDuPhong);
                        const toaDoDuong = coords.map(c => [c[1], c[0]]);
                        banDoLib.polyline(toaDoDuong, { color: '#126782', weight: 3.5, opacity: 0.95 }).addTo(banDo);
                    };
                    api.get('/api/thoi-tiet/valhalla-route', { params: { coords: chuoiToaDo }, timeout: 6000 })
                        .then(res => {
                            if (res.data?.success && !res.data?.is_fallback && res.data.data?.coordinates?.length > 0) {
                                veTuyenTour(res.data.data.coordinates);
                                return;
                            }
                            return fetchValhallaDirectRoute(chuoiToaDo).then(d => {
                                if (d?.coordinates?.length > 0) veTuyenTour(d.coordinates);
                            });
                        })
                        .catch(() => {
                            fetchValhallaDirectRoute(chuoiToaDo).then(d => {
                                if (d?.coordinates?.length > 0) veTuyenTour(d.coordinates);
                            }).catch(() => {});
                        });
                }

                try {
                    banDo.fitBounds(banDoLib.latLngBounds(danhSachLatLng), { padding: [26, 26], maxZoom: 14 });
                } catch (e) {}
            }

            this[mapKey] = banDo;
            setTimeout(() => {
                try { banDo.invalidateSize(); } catch (e) {}
            }, 150);
        },
        chonVoucher(maGiam) {
            this.maVoucherNhap = maGiam.ma_giam_gia;
            this.hienModalVoucher = false;
            this.apDungVoucher();
        },
        dinhDangVnd(giaTri) {
            if (!giaTri) return '0 đ';
            return new Intl.NumberFormat('vi-VN').format(giaTri) + ' đ';
        },
        apDungVoucher() {
            if (!this.maVoucherNhap.trim()) {
                this.$toast.warning('Vui lòng nhập mã ưu đãi!');
                return;
            }
            api.post('/api/khach-hang/dat-tour/kiem-tra-voucher', {
                code: this.maVoucherNhap.trim(),
                tong_tien: this.tamTinh
            }).then(res => {
                if (res.data.status && res.data.data) {
                    this.soTienGiamVoucher = Number(res.data.data.so_tien_giam || 0);
                    this.idVoucherDaApDung = res.data.data.ma_voucher;
                    this.maVoucherDaApDung = res.data.data.ma_giam_gia || this.maVoucherNhap.trim();
                    this.$toast.success('Đã áp dụng mã ưu đãi!');
                } else {
                    this.soTienGiamVoucher = 0;
                    this.idVoucherDaApDung = null;
                    this.maVoucherDaApDung = '';
                    this.$toast.warning(res.data.message || 'Mã ưu đãi không hợp lệ.');
                }
            }).catch(err => {
                this.$toast.error((err.response && err.response.data && err.response.data.message) || 'Không thể kết nối đến máy chủ kiểm tra voucher.');
            });
        },
        moTabGiaoDichVietQr() {
            if (!this.donHangDaTao) {
                return;
            }
            const tenDoiTac = this.donHangDaTao.ten_doi_tac || (this.duLieuTour && this.duLieuTour.ten_cong_ty) || 'SmartTrip Partner';
            const tenKhach = this.donHangDaTao.ten_khach_hang || (this.danhSachHanhKhach[0] && this.danhSachHanhKhach[0].ho_ten) || this.thongTinKhachHang.ho_ten || 'Khach hang';
            const soTienThanhToan = Math.round(Number(this.donHangDaTao.thanh_tien || this.tongThanhToan || 0));
            const maDon = String(this.donHangDaTao.ma_dat_tour || Date.now());
            const maHoaDon = this.donHangDaTao.ma_hoa_don || maDon;
            const storageKey = `smarttrip_qr_tx_${maDon}`;
            let phien = null;
            try {
                const raw = localStorage.getItem(storageKey) || sessionStorage.getItem(storageKey);
                if (raw) phien = JSON.parse(raw);
            } catch (e) {}

            if (!phien || !phien.expiresAt) {
                phien = {
                    ma_dat_tour: this.donHangDaTao.ma_dat_tour || maDon,
                    ma_hoa_don: maHoaDon,
                    customer: tenKhach,
                    amount: soTienThanhToan,
                    partner: tenDoiTac,
                    bank_name: this.donHangDaTao.ngan_hang_ten || 'MB Bank',
                    bank_account: this.donHangDaTao.ngan_hang_so_tk || '0762841204',
                    tour_name: this.donHangDaTao.tour_name || (this.duLieuTour && this.duLieuTour.ten_tour) || '',
                    expiresAt: Date.now() + 10 * 60 * 1000
                };
            } else {
                phien = {
                    ...phien,
                    ma_dat_tour: this.donHangDaTao.ma_dat_tour || phien.ma_dat_tour || maDon,
                    ma_hoa_don: maHoaDon || phien.ma_hoa_don,
                    customer: tenKhach || phien.customer,
                    amount: soTienThanhToan || phien.amount,
                    partner: tenDoiTac || phien.partner,
                    bank_name: this.donHangDaTao.ngan_hang_ten || phien.bank_name || 'MB Bank',
                    bank_account: this.donHangDaTao.ngan_hang_so_tk || phien.bank_account || '0762841204',
                    tour_name: this.donHangDaTao.tour_name || (this.duLieuTour && this.duLieuTour.ten_tour) || phien.tour_name || ''
                };
            }
            try {
                localStorage.setItem(storageKey, JSON.stringify(phien));
                sessionStorage.setItem(storageKey, JSON.stringify(phien));
            } catch (e) {}

            // Điều hướng trực tiếp trong SPA để tránh lỗi popup blocker / mất phiên đăng nhập khi mở tab mới sau deploy
            this.$router.push({
                path: '/client/giao-dich-thanh-toan',
                query: {
                    ma_dat_tour: phien.ma_dat_tour,
                    ma_hoa_don: phien.ma_hoa_don,
                    customer: phien.customer,
                    amount: phien.amount,
                    partner: phien.partner,
                    bank_name: phien.bank_name,
                    bank_account: phien.bank_account,
                    tour_name: phien.tour_name,
                    exp: phien.expiresAt
                }
            });
        },
        xuLyXacNhanThanhToan() {
            if (this.dangGuiDon || this.daTaoDonThanhCong) {
                return;
            }
            if (!this.dongYDieuKhoan) {
                this.$toast.warning('Vui lòng đồng ý với Điều Khoản Dịch Vụ và Chính Sách Bảo Mật trước khi tiếp tục!');
                return;
            }
            if (!this.maLichKhoiHanhDaChon) {
                this.$toast.warning('Tour hiện chưa có lịch khởi hành khả dụng để đặt chỗ.');
                return;
            }
            if (!this.danhSachHanhKhach[0] || !this.danhSachHanhKhach[0].ho_ten.trim()) {
                this.$toast.warning('Vui lòng nhập họ tên hành khách trưởng đoàn!');
                return;
            }

            const danhSachKhach = this.danhSachHanhKhach.map((p, idx) => {
                const namSinhChuoi = p.nam_sinh ? `Năm sinh: ${p.nam_sinh}` : '';
                const ghiChuChuoi = (p.ghi_chu || '').trim();
                const ghiChuKetHop = [namSinhChuoi, ghiChuChuoi].filter(Boolean).join(' • ');
                return {
                    ho_ten: (p.ho_ten || '').trim() || (p.loai_khach === 'tre_em' ? `Trẻ em ${idx + 1}` : `Hành khách ${idx + 1}`),
                    so_dien_thoai: idx === 0 ? (this.thongTinKhachHang.so_dien_thoai || '') : '',
                    ghi_chu: ghiChuKetHop,
                    loai_khach: p.loai_khach
                };
            });

            const nhanDiemDon = this.diemDonDaChon || (this.tuyChonDiemDon[0] && this.tuyChonDiemDon[0].nhan) || 'Theo lịch trình';

            const duLieuGui = {
                ma_lich_khoi_hanh: this.maLichKhoiHanhDaChon,
                so_nguoi: this.tongSoKhach,
                danh_sach_khach: danhSachKhach,
                phuong_thuc_thanh_toan: this.phuongThucThanhToan,
                ma_voucher: this.idVoucherDaApDung,
                ghi_chu: this.ghiChuDacBiet ? `${nhanDiemDon} | ${this.ghiChuDacBiet}` : nhanDiemDon,
                idempotency_key: this.maYeuCauDatDon
            };

            this.dangGuiDon = true;
            api.post('/api/khach-hang/dat-tour/dat-cho', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.daTaoDonThanhCong = true;
                        this.donHangDaTao = res.data.data || {};
                        if (this.phuongThucThanhToan === 'banking') {
                            this.moTabGiaoDichVietQr();
                        } else {
                            this.dangGuiDon = false;
                            this.hienModalThanhCong = true;
                        }
                    } else {
                        this.dangGuiDon = false;
                        this.$toast.error(res.data.message || 'Có lỗi xảy ra khi tạo đơn đặt tour.');
                    }
                })
                .catch(err => {
                    this.dangGuiDon = false;
                    const status = err?.response?.status;
                    const serverMsg = err?.response?.data?.message;
                    const thongBao = serverMsg || (status === 401
                        ? 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại!'
                        : 'Không thể kết nối đến máy chủ để tạo đơn đặt tour. Vui lòng thử lại!');
                    this.$toast.error(thongBao);
                });
        }
    }
};
</script>

<style scoped>
.don-dat-thanh-toan-page {
    max-width: 100%;
    overflow-x: hidden;
    color: #17324D;
}

.don-dat-thanh-toan-page .card {
    border-color: #D2E5EE !important;
    box-shadow: 0 4px 18px rgba(23, 50, 77, 0.05) !important;
}

.don-dat-thanh-toan-page .text-dark { color: #17324D !important; }
.don-dat-thanh-toan-page .text-secondary { color: #3C5972 !important; }
.don-dat-thanh-toan-page .text-muted { color: #5F7A91 !important; }
.don-dat-thanh-toan-page .bg-light { background-color: #F5FAFC !important; }
.don-dat-thanh-toan-page .border-top,
.don-dat-thanh-toan-page .border-bottom { border-color: #D2E5EE !important; }
.don-dat-thanh-toan-page .text-warning { color: #FFB454 !important; }
.don-dat-thanh-toan-page .text-success { color: #10B981 !important; }
.don-dat-thanh-toan-page .bg-success { background-color: #10B981 !important; }
.don-dat-thanh-toan-page .badge.bg-warning {
    background-color: #FFB454 !important;
    color: #17324D !important;
}
.don-dat-thanh-toan-page .alert-info {
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE !important;
    color: #17324D;
}
.don-dat-thanh-toan-page .btn-secondary {
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
}
.don-dat-thanh-toan-page .btn-secondary:hover {
    background-color: #D2E5EE;
    color: #17324D;
}
.don-dat-thanh-toan-page .form-control,
.don-dat-thanh-toan-page .form-select {
    border-color: #D2E5EE;
    color: #17324D;
}
.don-dat-thanh-toan-page .form-control:focus,
.don-dat-thanh-toan-page .form-select:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.16);
}
.don-dat-thanh-toan-page .form-check-input:checked {
    background-color: #126782;
    border-color: #126782;
}
.don-dat-thanh-toan-page .form-check-input:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.16);
}

/* Color tokens (Variant 1: Ocean-Turquoise, Variant 2: Deep Harbor Navy-Gold) */
.text-pink { color: #126782 !important; }
.text-teal { color: #126782 !important; }
.text-purple { color: #17324D !important; }
.bg-pink { background: linear-gradient(135deg, #126782 0%, #17BEBB 100%) !important; }
.bg-purple { background: linear-gradient(135deg, #17324D 0%, #126782 100%) !important; }
.bg-teal { background: linear-gradient(135deg, #126782 0%, #17BEBB 100%) !important; }
.bg-teal-subtle { background-color: rgba(23, 190, 187, 0.14) !important; }
.bg-purple-subtle {
    background-color: #F5FAFC !important;
    border: 1px solid #D2E5EE;
}
.btn-pink {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border: none;
    color: #FFFFFF;
}
.btn-pink:hover {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    color: #FFFFFF;
}

/* Stepper */
.step-num {
    width: 26px;
    height: 26px;
    font-size: 0.8rem;
}
.step-line {
    width: 40px;
    height: 2px;
    background-color: #D2E5EE;
}
.step-line-active {
    background: linear-gradient(90deg, #126782 0%, #17BEBB 100%);
}

/* Step badges */
.badge-step-pink {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
}
.badge-step-purple {
    background: rgba(23, 50, 77, 0.08);
    color: #17324D;
    border: 1px solid #D2E5EE;
}
.badge-step-cyan {
    background: rgba(23, 190, 187, 0.14);
    color: #126782;
    border: 1px solid rgba(23, 190, 187, 0.45);
}
.badge-star-pill {
    background: #FFB454;
    color: #17324D;
    font-size: 0.72rem;
    font-weight: 700;
}
.badge-star-pill i {
    color: #17324D !important;
}

/* Tour Thumbnail */
.tour-thumb-wrap {
    width: 88px;
    height: 64px;
    flex-shrink: 0;
    border-color: #D2E5EE !important;
}

/* Sub cards */
.sub-schedule-card {
    background: #F5FAFC;
    border-color: #D2E5EE !important;
}
.badge-seat-pink {
    background: #FFB454;
    color: #17324D;
    font-size: 0.7rem;
    font-weight: 700;
}
.sub-pickup-card {
    background: #F5FAFC;
    border-color: #D2E5EE !important;
}
.pickup-option {
    background: #FFFFFF;
    border-color: #D2E5EE !important;
    transition: all 0.2s;
    cursor: pointer;
}
.pickup-option:hover {
    border-color: #17BEBB !important;
}
.pickup-option.active {
    border-color: #126782 !important;
    background-color: rgba(23, 190, 187, 0.1);
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.08);
}

/* Passenger Counters */
.counter-card {
    background: #F5FAFC;
    border-color: #D2E5EE !important;
}
.btn-counter {
    width: 30px;
    height: 30px;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #D2E5EE;
    background-color: #FFFFFF;
    color: #17324D;
}
.btn-counter:hover:not(:disabled) {
    border-color: #126782;
    color: #126782;
}
.btn-counter-pink {
    background: #126782 !important;
    border-color: #126782 !important;
}
.btn-counter-purple {
    background: #17324D !important;
    border-color: #17324D !important;
}
.counter-num {
    min-width: 24px;
    color: #17324D;
}

/* Passenger Input Forms */
.passenger-card {
    border-color: #D2E5EE !important;
    background-color: #F5FAFC !important;
}
.passenger-num-circle {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
}

/* Payment Methods */
.payment-method-card {
    background: #FFFFFF;
    border-color: #D2E5EE !important;
    transition: all 0.2s;
}
.payment-method-card:hover {
    background-color: #F5FAFC;
    border-color: #17BEBB !important;
}
.payment-method-card.active {
    border-color: #126782 !important;
    background: #F5FAFC;
    box-shadow: 0 0 0 1px #126782, 0 4px 12px rgba(18, 103, 130, 0.1);
}
.pay-icon-box {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
}
.pay-icon-vnpay {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
}
.pay-icon-momo {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
}
.pay-icon-visa {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
}
.pay-icon-bank {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
}

/* Summary Right Column */
.summary-sticky-wrap {
    position: sticky;
    top: 80px;
}
.summary-icon-box {
    width: 40px;
    height: 40px;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
}
.badge-waiting-pill {
    background: #FFB454;
    color: #17324D;
    border: 1px solid #FFB454;
    font-weight: 700;
}
.dot-warning {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #17324D;
    display: inline-block;
}
.btn-apply-voucher {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    border: none;
    font-size: 0.78rem;
}
.btn-apply-voucher:hover {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
}
.applied-voucher-pill {
    background: #F5FAFC;
    border: 1px dashed #17BEBB;
}
.total-price-large {
    font-size: 1.75rem;
    line-height: 1.1;
}
.btn-confirm-booking {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border: none;
    font-size: 0.88rem;
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.28);
    transition: all 0.2s;
}
.btn-confirm-booking:hover:not(:disabled) {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    box-shadow: 0 8px 22px rgba(23, 50, 77, 0.3);
    transform: translateY(-2px);
}
.btn-confirm-booking:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

/* Bonus Gift Card */
.bg-gift-gradient {
    background: linear-gradient(135deg, #17324D 0%, #126782 65%, #17BEBB 100%);
    box-shadow: 0 8px 22px rgba(23, 50, 77, 0.22) !important;
}
.gift-icon-box {
    width: 46px;
    height: 46px;
    flex-shrink: 0;
    box-shadow: 0 0 0 3px rgba(255, 180, 84, 0.55);
}
</style>
