<template>
    <div class="partner-propose-poi-container">
        <!-- 1. Header Banner: Title & AI Badges -->
        <div class="propose-header mb-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <div class="d-flex align-items-center flex-wrap gap-2 mb-2">
                        <span class="badge-tag-pill tag-teal">
                            <i class="bx bx-broadcast me-1"></i> Kết nối cơ sở dữ liệu POI & Bản Đồ Số Thực Tế
                        </span>
                        <span class="badge-tag-pill tag-info">
                            <i class="bx bx-sparkles me-1"></i> SmartTrip AI Engine v3.4
                        </span>
                    </div>
                    <h2 class="page-title mb-1">Đề Xuất Địa Điểm Du Lịch & Dịch Vụ Mới Tại Đà Nẵng</h2>
                    <p class="page-desc text-muted mb-0">
                        Hợp tác cùng Ban Quản Trị SmartTrip AI mở rộng bản đồ du lịch thông minh. Các điểm đến sau kiểm duyệt sẽ được đồng bộ trực tiếp lên tập dữ liệu để xuất lịch trình tự động bằng trí tuệ nhân tạo.
                    </p>
                </div>
                <div class="d-flex align-items-center gap-2 flex-wrap">
                    <button class="btn btn-list-history" type="button" @click="moDanhSachLuuTru">
                        <i class="bx bx-list-ul me-1"></i> Danh sách địa điểm đã gửi ({{ danhSachDeXuat.length }})
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. Main 2-Column Content -->
        <div class="row g-4">
            <!-- Left Column: 5 Form Proposal Sections (col-lg-8) -->
            <div class="col-lg-8">
                <!-- Section 1: Thông Tin Cơ Bản Địa Điểm -->
                <div class="form-section-card shadow-sm mb-4">
                    <div class="section-title-wrap mb-3">
                        <div class="section-num-circle num-teal-tint">1</div>
                        <div>
                            <h5 class="section-title mb-0">Thông Tin Cơ Bản Địa Điểm</h5>
                            <span class="section-subtitle text-muted">Tên hiển thị, phân loại trải nghiệm và phân cấp địa bàn</span>
                        </div>
                    </div>

                    <div class="form-body">
                        <!-- Tên địa điểm -->
                        <div class="mb-3">
                            <label class="form-label-custom">TÊN ĐỊA ĐIỂM / TÊN THƯƠNG HIỆU <span class="text-danger">*</span></label>
                            <div class="input-icon-wrap">
                                <i class="bx bx-map-pin input-icon text-teal-primary"></i>
                                <input 
                                    type="text" 
                                    class="form-control form-control-custom" 
                                    v-model="bieuMau.ten_dia_diem" 
                                    placeholder="Nhập tên địa điểm du lịch, trạm đón hoặc điểm trải nghiệm..."
                                />
                            </div>
                        </div>

                        <!-- 3 Dropdowns: Danh mục POI, Quận/Huyện, Phường/Xã -->
                        <div class="row g-3 mb-3">
                            <div class="col-md-4">
                                <label class="form-label-custom">DANH MỤC POI <span class="text-danger">*</span></label>
                                <select class="form-select form-control-custom" v-model="bieuMau.danh_muc">
                                    <option value="" disabled>-- Chọn Danh Mục --</option>
                                    <option v-for="danhMuc in danhSachDanhMuc" :key="danhMuc.ma_danh_muc" :value="danhMuc.ma_danh_muc">
                                        {{ danhMuc.ten_danh_muc }}
                                    </option>
                                    <option v-if="danhSachDanhMuc.length === 0" value="1">Điểm du lịch trải nghiệm</option>
                                </select>
                            </div>
                            <div class="col-md-4">
                                <label class="form-label-custom">QUẬN / HUYỆN <span class="text-danger">*</span></label>
                                <select class="form-select form-control-custom" v-model="bieuMau.quan_huyen" @change="xuLyDoiQuanHuyen">
                                    <option value="" disabled>-- Chọn Quận / Huyện --</option>
                                    <option v-for="quanHuyen in dsQuanHuyen" :key="quanHuyen.ma_huyen" :value="quanHuyen.ma_huyen">
                                        {{ quanHuyen.ten_huyen }}
                                    </option>
                                </select>
                            </div>
                            <div class="col-md-4">
                                <label class="form-label-custom">PHƯỜNG / XÃ <span class="text-danger">*</span></label>
                                <select class="form-select form-control-custom" v-model="bieuMau.phuong_xa">
                                    <option value="" disabled>-- Chọn Phường / Xã --</option>
                                    <option v-for="xaPhuong in dsPhuongXaTheoQuan" :key="xaPhuong.ma_xa" :value="xaPhuong.ma_xa">
                                        {{ xaPhuong.ten_xa }}
                                    </option>
                                </select>
                            </div>
                        </div>

                        <!-- Địa chỉ chi tiết -->
                        <div>
                            <label class="form-label-custom">ĐỊA CHỈ CHI TIẾT (SỐ NHÀ, ĐƯỜNG, THÔN/ẤP)</label>
                            <input 
                                type="text" 
                                class="form-control form-control-custom" 
                                v-model="bieuMau.dia_chi_chi_tiet" 
                                placeholder="Ví dụ: Số 123 đường Bạch Đằng, Quận Hải Châu, TP. Đà Nẵng"
                            />
                        </div>
                    </div>
                </div>

                <!-- Section 2: Tọa Độ GPS & Bản Đồ Số Tương Tác (Leaflet Interactive Map) -->
                <div class="form-section-card shadow-sm mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="section-title-wrap">
                            <div class="section-num-circle num-info">2</div>
                            <div>
                                <h5 class="section-title mb-0">Tọa Độ GPS & Bản Đồ Số Tương Tác TP. Đà Nẵng</h5>
                                <span class="section-subtitle text-muted">Nhấp chuột trực tiếp lên bản đồ hoặc kéo ghim để định vị vị trí chính xác</span>
                            </div>
                        </div>
                        <button class="btn btn-gps-locate" type="button" @click="layGpsHienTai">
                            <i class="bx bx-target-lock me-1"></i> Lấy GPS thiết bị
                        </button>
                    </div>

                    <div class="form-body">
                        <!-- TÌM KIẾM ĐỊA ĐIỂM & ĐỊNH VỊ THÔNG MINH GEOAPIFY -->
                        <div class="mb-3">
                            <div class="d-flex justify-content-between align-items-center mb-1">
                                <label class="form-label-custom mb-0">
                                    <i class="bx bx-search-alt text-teal-primary me-1"></i> TÌM KIẾM ĐỊA ĐIỂM / SỐ NHÀ GỢI Ý (GEOAPIFY)
                                </label>
                                <span class="text-muted font-11">
                                    <i class="bx bx-bulb text-warning"></i> Gõ tên điểm đến để bản đồ tự nhảy và ghim vị trí
                                </span>
                            </div>
                            <GeoapifySearch 
                                v-model="tuKhoaTimDiaDiem"
                                placeholder="Gõ tên địa điểm, danh lam, khách sạn, số nhà (Geoapify)..."
                                @select="xuLyChonGeoapify"
                            />
                        </div>

                        <!-- Vĩ độ & Kinh độ Inputs -->
                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label class="form-label-custom">VĨ ĐỘ (LATITUDE) <span class="text-danger">*</span></label>
                                <input 
                                    type="text" 
                                    class="form-control form-control-custom font-monospace" 
                                    v-model="bieuMau.vi_do" 
                                    @change="capNhatToaDoThuCong"
                                    placeholder="16.077800"
                                />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-custom">KINH ĐỘ (LONGITUDE) <span class="text-danger">*</span></label>
                                <input 
                                    type="text" 
                                    class="form-control form-control-custom font-monospace" 
                                    v-model="bieuMau.kinh_do" 
                                    @change="capNhatToaDoThuCong"
                                    placeholder="108.224100"
                                />
                            </div>
                        </div>

                        <!-- Interactive Leaflet Map Container -->
                        <div class="osm-map-viewport position-relative rounded-3 overflow-hidden border" style="min-height: 280px;">
                            <div id="deXuatMapContainer" style="height: 280px; width: 100%;"></div>

                            <!-- Map Floating Bottom Ribbon -->
                            <div class="map-floating-bar d-flex justify-content-between align-items-center">
                                <div class="osm-node-pill">
                                    <i class="bx bx-radio-circle-marked text-teal-primary me-1"></i>
                                    <span>Tọa độ đã chọn: <strong>{{ bieuMau.vi_do }}, {{ bieuMau.kinh_do }}</strong> • Trung tâm Hành chính TP. Đà Nẵng</span>
                                </div>
                                <button class="btn btn-pin-again" type="button" @click="datLaiTamDaNang">
                                    <i class="bx bx-crosshair me-1"></i> Đặt lại tâm Đà Nẵng
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Section 3: Thông Tin Vận Hành & Trải Nghiệm -->
                <div class="form-section-card shadow-sm mb-4">
                    <div class="section-title-wrap mb-3">
                        <div class="section-num-circle num-teal-soft">3</div>
                        <div>
                            <h5 class="section-title mb-0">Thông Tin Vận Hành & Trải Nghiệm</h5>
                            <span class="section-subtitle text-muted">Tham số định tuyến thời gian và chi phí cho du khách</span>
                        </div>
                    </div>

                    <div class="form-body">
                        <div class="row g-3 mb-3">
                            <div class="col-6 col-md-3">
                                <label class="form-label-custom">GIỜ MỞ CỬA</label>
                                <input type="time" class="form-control form-control-custom text-center fw-bold" v-model="bieuMau.gio_mo_cua">
                            </div>
                            <div class="col-6 col-md-3">
                                <label class="form-label-custom">GIỜ ĐÓNG CỬA</label>
                                <input type="time" class="form-control form-control-custom text-center fw-bold" v-model="bieuMau.gio_dong_cua">
                            </div>
                            <div class="col-6 col-md-3">
                                <label class="form-label-custom">VÉ THAM KHẢO (VNĐ)</label>
                                <input 
                                    type="text" 
                                    class="form-control form-control-custom text-center fw-bold text-teal-primary" 
                                    v-model="bieuMau.ve_tham_khao"
                                    placeholder="Miễn phí hoặc số tiền"
                                />
                            </div>
                            <div class="col-6 col-md-3">
                                <label class="form-label-custom">THỜI LƯỢNG GỢI Ý</label>
                                <input 
                                    type="text" 
                                    class="form-control form-control-custom text-center fw-bold" 
                                    v-model="bieuMau.thoi_luong_goi_y"
                                    placeholder="60 phút"
                                />
                            </div>
                        </div>

                        <!-- Mô tả chi tiết -->
                        <div>
                            <label class="form-label-custom">MÔ TẢ CHI TIẾT & NÉT ĐẶC SẮC NỔI BẬT</label>
                            <textarea 
                                class="form-control form-control-custom" 
                                rows="3" 
                                v-model="bieuMau.mo_ta" 
                                placeholder="Mô tả không gian cảnh quan, trải nghiệm du lịch, các hoạt động tham quan tiêu biểu tại địa điểm này..."
                            ></textarea>
                        </div>
                    </div>
                </div>

                <!-- Section 4: Thẻ Gắn Sở Thích SmartTrip AI -->
                <div class="form-section-card shadow-sm mb-4">
                    <div class="section-title-wrap mb-3">
                        <div class="section-num-circle num-teal-accent">4</div>
                        <div>
                            <h5 class="section-title mb-0">Thẻ Gắn Sở Thích SmartTrip AI</h5>
                            <span class="section-subtitle text-muted">Chọn các thẻ để thuật toán học máy phân bổ vào lộ trình phù hợp (Đã chọn {{ theDaChon.length }} thẻ)</span>
                        </div>
                    </div>

                    <div class="form-body">
                        <!-- Tag Chips List (loaded dynamically from database) -->
                        <div v-if="tatCaThe.length === 0" class="text-muted font-12 py-2">
                            <span class="spinner-border spinner-border-sm me-1 text-teal-primary"></span> Đang tải danh sách thẻ sở thích từ cơ sở dữ liệu...
                        </div>
                        <div v-else class="tags-chips-wrapper d-flex flex-wrap gap-2 mb-2">
                            <button 
                                v-for="the in tatCaThe" 
                                :key="the.id"
                                type="button" 
                                class="btn-tag-chip"
                                :class="{ 'active': theDaChon.includes(the.name) }"
                                @click="chonHoacBoThe(the.name)"
                            >
                                <span class="tag-hash">#</span>{{ the.name }}
                                <i v-if="theDaChon.includes(the.name)" class="bx bx-check ms-1 font-13"></i>
                            </button>
                        </div>
                        <small class="text-muted font-11 fst-italic">
                            Hệ thống khuyến nghị chọn từ 2-5 thẻ để tối ưu độ tương thích với sở thích của du khách.
                        </small>
                    </div>
                </div>

                <!-- Section 5: Thư Viện Ảnh Xác Thực (Tối đa 5 ảnh) -->
                <div class="form-section-card shadow-sm mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="section-title-wrap">
                            <div class="section-num-circle num-teal-deep">5</div>
                            <div>
                                <h5 class="section-title mb-0">Thư Viện Ảnh Xác Thực (Tối đa 5 ảnh)</h5>
                                <span class="section-subtitle text-muted">Ảnh chụp cổng vào, bãi đỗ xe du lịch, không gian cảnh quan chính</span>
                            </div>
                        </div>
                        <span class="badge bg-teal-light text-teal-primary font-11 fw-bold">
                            {{ anhDaTaiLen.length }} / 5 Đã tải lên
                        </span>
                    </div>

                    <div class="form-body">
                        <!-- Thêm ảnh qua URL -->
                        <div class="input-group input-group-sm mb-3">
                            <span class="input-group-text bg-light border-end-0 text-muted font-12">
                                <i class="bx bx-link"></i>
                            </span>
                            <input 
                                type="text" 
                                class="form-control form-control-custom font-12" 
                                v-model="urlAnhMoi" 
                                placeholder="Dán link ảnh trực tuyến (https://...) và nhấn 'Thêm ảnh'..."
                                @keyup.enter="themAnhTuUrl"
                            />
                            <button class="btn btn-outline-teal font-12 fw-bold px-3" type="button" @click="themAnhTuUrl">
                                <i class="bx bx-plus me-1"></i> Thêm ảnh
                            </button>
                        </div>

                        <!-- Empty state if no images -->
                        <div v-if="anhDaTaiLen.length === 0" class="text-center py-3 px-2 border rounded-3 bg-light-subtle mb-3">
                            <i class="bx bx-images text-muted fs-2 d-block mb-1"></i>
                            <span class="text-muted font-12">Chưa có ảnh nào được tải lên. Nhấp vào ô bên dưới để chọn ảnh từ máy hoặc dán link ảnh ở trên.</span>
                        </div>

                        <div class="row row-cols-2 row-cols-sm-4 g-3">
                            <!-- Uploaded Image Cards -->
                            <div class="col" v-for="(anh, chiSo) in anhDaTaiLen" :key="chiSo">
                                <div class="uploaded-img-card position-relative rounded-3 overflow-hidden">
                                    <img :src="anh.duongDan" :alt="anh.chuThich" class="w-100 h-100 img-cover" />
                                    <div class="img-caption-tag">{{ anh.chuThich }}</div>
                                    <button class="btn-remove-img" type="button" @click="xoaAnh(chiSo)" title="Xóa ảnh">
                                        <i class="bx bx-x"></i>
                                    </button>
                                </div>
                            </div>

                            <!-- Upload Slot -->
                            <div class="col" v-if="anhDaTaiLen.length < 5">
                                <div class="upload-dropzone rounded-3 d-flex flex-column align-items-center justify-content-center text-center p-2" @click="moHopChonAnh">
                                    <div class="upload-icon-circle mb-2">
                                        <i class="bx bx-camera text-teal-primary fs-4"></i>
                                    </div>
                                    <span class="font-12 fw-bold text-dark">Thêm ảnh từ máy</span>
                                    <span class="font-10 text-muted">JPG, PNG &lt; 5MB</span>
                                    <input type="file" ref="fileInput" class="d-none" accept="image/*" @change="xuLyChonTepAnh">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Cam Kết & Action Buttons -->
                <div class="proposal-actions-card shadow-sm p-4 rounded-4 bg-white mb-4">
                    <div class="form-check d-flex align-items-start gap-2 mb-4">
                        <input class="form-check-input mt-1 custom-checkbox" type="checkbox" id="commitCheck" v-model="bieuMau.cam_ket">
                        <label class="form-check-label font-12 text-secondary" for="commitCheck">
                            <strong class="text-dark">Cam kết của Doanh nghiệp Lữ hành:</strong> Chúng tôi đảm bảo thông tin, giá vé, hình ảnh và vị trí trên bản đồ là hoàn toàn chính xác thực tế, tuân thủ nghiêm ngặt định hướng quy hoạch phát triển du lịch của Sở Du lịch TP. Đà Nẵng và Ban Quản Trị SmartTrip AI.
                        </label>
                    </div>

                    <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                        <div class="d-flex flex-wrap gap-2">
                            <button class="btn btn-submit-proposal" type="button" :disabled="!bieuMau.cam_ket || dangGui" @click="guiKiemDuyet">
                                <span v-if="dangGui" class="spinner-border spinner-border-sm me-1" role="status"></span>
                                <i v-else class="bx bx-paper-plane me-1"></i>
                                <span>{{ dangGui ? 'Đang gửi hồ sơ...' : 'Gửi Ban Quản Trị Kiểm Duyệt' }}</span>
                            </button>
                            <button class="btn btn-save-draft" type="button" @click="lamMoiBieuMau">
                                <i class="bx bx-reset me-1"></i> Làm mới Form
                            </button>
                        </div>
                        <div class="text-muted font-11">
                            <i class="bx bx-time-five me-1"></i> Thời gian kiểm duyệt cam kết: <strong>&le; 24h</strong>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Column: Sidebar Widgets (col-lg-4) -->
            <div class="col-lg-4">
                <!-- Milestone 5 Widget: Thời Tiết Đà Nẵng Trực Tuyến -->
                <div class="side-widget-card shadow-sm mb-4 p-3 rounded-4 bg-white border">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="widget-icon-box bg-teal-light text-teal-primary rounded-circle d-flex align-items-center justify-content-center" style="width: 32px; height: 32px;">
                                <i class="bx bx-cloud-sun font-18"></i>
                            </div>
                            <span class="widget-header-title font-12 fw-bold text-dark">THỜI TIẾT ĐÀ NẴNG</span>
                        </div>
                        <span class="badge bg-emerald-subtle text-emerald rounded-pill px-2 py-0-5 font-10 fw-bold">Live API</span>
                    </div>

                    <div v-if="thoiTiet" class="d-flex align-items-center justify-content-between py-2 border-bottom">
                        <div class="d-flex align-items-center gap-2">
                            <span class="fs-2">{{ thongTinThoiTiet.bieuTuong }}</span>
                            <div>
                                <div class="font-20 fw-bold text-dark">{{ thoiTiet.temperature_2m }}°C</div>
                                <div class="font-11 text-muted">{{ thongTinThoiTiet.moTa }} • Cảm nhận {{ thoiTiet.apparent_temperature || thoiTiet.temperature_2m }}°C</div>
                            </div>
                        </div>
                        <div class="text-end font-11 text-muted">
                            <div><i class="bx bx-droplet text-info"></i> Độ ẩm: <strong>{{ thoiTiet.relative_humidity_2m }}%</strong></div>
                            <div><i class="bx bx-wind text-secondary"></i> Gió: <strong>{{ thoiTiet.wind_speed_10m }} km/h</strong></div>
                        </div>
                    </div>
                    <div v-else class="text-center py-2 text-muted font-11">
                        <span class="spinner-border spinner-border-sm me-1 text-teal-primary"></span> Đang đồng bộ thời tiết...
                    </div>
                    <div class="font-10 text-muted mt-2 d-flex justify-content-between align-items-center">
                        <span>Trạm khí tượng Sơn Trà & Ngũ Hành Sơn</span>
                        <span class="text-teal-primary fw-semibold">Open-Meteo GIS</span>
                    </div>
                </div>

                <!-- Widget 1: Độ Tương Thích Thuật Toán (Calculated dynamically) -->
                <div class="side-widget-card shadow-sm mb-4">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="d-flex align-items-center gap-2">
                            <div class="widget-icon-box bg-teal-light text-teal-primary">
                                <i class="bx bx-git-repo-forked"></i>
                            </div>
                            <span class="widget-header-title">ĐỘ TƯƠNG THÍCH THUẬT TOÁN</span>
                        </div>
                        <span class="badge bg-teal-primary text-white font-11 fw-bold rounded-pill px-3 py-1">
                            {{ diemTuongThichAi }}% AI Match
                        </span>
                    </div>

                    <p class="widget-desc font-12 text-secondary mb-3">
                        Hệ thống SmartTrip AI nhận định khu vực <strong>{{ tenQuanHuyenHienTai }}</strong> đang cần bổ sung thêm điểm dừng chân <strong>{{ tenDanhMucHienTai }}</strong> kết hợp trải nghiệm dịch vụ lữ hành.
                    </p>

                    <!-- Chuẩn hóa dữ liệu tọa độ -->
                    <div class="mb-3">
                        <div class="d-flex justify-content-between font-11 fw-semibold mb-1">
                            <span class="text-muted">Chuẩn hóa dữ liệu hồ sơ POI</span>
                            <span class="text-teal-primary fw-bold">{{ diemTuongThichAi }}%</span>
                        </div>
                        <div class="progress" style="height: 6px;">
                            <div class="progress-bar bg-teal-accent" :style="{ width: diemTuongThichAi + '%' }"></div>
                        </div>
                    </div>

                    <!-- 2 KPI Numbers (Calculated dynamically) -->
                    <div class="row g-2 pt-2 border-top">
                        <div class="col-6 text-center border-end">
                            <div class="kpi-num text-teal-primary">{{ kpiKhachDuKien }}</div>
                            <div class="kpi-sub font-11 text-muted">Khách/ngày dự kiến</div>
                        </div>
                        <div class="col-6 text-center">
                            <div class="kpi-num text-teal-deep">{{ kpiChiSoTiemNang }} <span class="star-amber">&starf;</span></div>
                            <div class="kpi-sub font-11 text-muted">Chỉ số tiềm năng</div>
                        </div>
                    </div>
                </div>

                <!-- Widget 2: Lịch Sử & Tiến Trình Duyệt Thực Tế -->
                <div class="side-widget-card shadow-sm mb-4">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <h5 class="widget-main-title mb-0">Lịch Sử & Tiến Trình Duyệt</h5>
                            <span class="font-11 text-muted">Hồ sơ đối tác trên hệ thống</span>
                        </div>
                        <span class="badge bg-teal-light text-teal-primary font-10 fw-bold rounded-pill px-2 py-1">
                            {{ danhSachDeXuat.length }} Đã gửi
                        </span>
                    </div>

                    <!-- History Items List dynamically bound -->
                    <div v-if="danhSachDeXuat.length === 0" class="text-center py-3 text-muted font-12">
                        Chưa có đề xuất nào được gửi lên hệ thống.
                    </div>
                    <div v-else class="history-items-list d-flex flex-column gap-3 mb-3">
                        <div class="history-item-box p-3 rounded-3" v-for="deXuat in danhSachDeXuat.slice(0, 3)" :key="deXuat.id">
                            <div class="d-flex justify-content-between align-items-start mb-1">
                                <h6 class="item-name font-12 fw-bold text-dark mb-0">{{ deXuat.ten_dia_diem }}</h6>
                                <span class="badge font-10" :class="layLopHuyHieu(deXuat.trang_thai_duyet)">
                                    {{ layNhanHuyHieu(deXuat.trang_thai_duyet) }}
                                </span>
                            </div>
                            <div class="font-11 text-muted mb-2">
                                Tọa độ: {{ deXuat.vi_do }}, {{ deXuat.kinh_do }} • {{ deXuat.dia_chi || 'Đà Nẵng' }}
                            </div>
                            <div class="d-flex justify-content-between font-11 text-muted border-top pt-2">
                                <span>Mã POI: <strong>#POI-{{ deXuat.id }}</strong></span>
                                <a href="javascript:;" class="text-teal-primary fw-bold text-decoration-none" @click="moDanhSachLuuTru">Chi tiết</a>
                            </div>
                        </div>
                    </div>

                    <div class="text-center pt-2">
                        <a href="javascript:;" class="font-12 fw-bold text-teal-primary text-decoration-none" @click="moDanhSachLuuTru">
                            Xem toàn bộ {{ danhSachDeXuat.length }} địa điểm &rarr;
                        </a>
                    </div>
                </div>

                <!-- Widget 3: Hỗ Trợ Định Vị Bản Đồ -->
                <div class="side-widget-card help-osm-card shadow-sm p-3 rounded-4 d-flex align-items-center gap-3">
                    <div class="help-icon-circle bg-teal-light text-teal-primary">
                        <i class="bx bx-help-circle fs-4"></i>
                    </div>
                    <div class="font-12 text-secondary">
                        <strong class="text-dark">Cần hỗ trợ định vị điểm trên bản đồ?</strong><br>
                        Chuyên viên kỹ thuật của SmartTrip AI sẵn sàng hỗ trợ kiểm chuẩn tọa độ vị trí cho doanh nghiệp.
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: DANH SÁCH ĐỊA ĐIỂM ĐÃ GỬI (Bootstrap 5 via ref) -->
        <div class="modal fade" id="modalDanhSachDeXuat" tabindex="-1" aria-hidden="true" ref="modalDanhSachRef">
            <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="section-num-circle num-teal-tint">
                                <i class="bx bx-list-ul"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Danh Sách Địa Điểm Đã Đề Xuất</h5>
                                <small class="text-muted font-11">Toàn bộ địa điểm do doanh nghiệp đề xuất và trạng thái phê duyệt</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div class="text-muted font-12">
                                Tổng số: <strong>{{ danhSachDeXuat.length }}</strong> địa điểm
                            </div>
                            <button class="btn btn-sm btn-outline-secondary rounded-pill px-3 font-12" @click="xuatCsvDanhSach">
                                <i class="bx bx-download me-1"></i> Xuất CSV UTF-8
                            </button>
                        </div>
                        <div class="table-responsive">
                            <table class="table table-hover align-middle font-12 mb-0">
                                <thead class="table-light">
                                    <tr>
                                        <th>STT</th>
                                        <th>TÊN ĐỊA ĐIỂM</th>
                                        <th>DANH MỤC</th>
                                        <th>ĐỊA CHỈ</th>
                                        <th>TỌA ĐỘ GPS</th>
                                        <th>GIÁ THAM KHẢO</th>
                                        <th>TRẠNG THÁI</th>
                                        <th class="text-center">THAO TÁC</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-if="danhSachDeXuat.length === 0">
                                        <td colspan="8" class="text-center py-4 text-muted">Chưa có đề xuất nào.</td>
                                    </tr>
                                    <tr v-for="(diaDiem, chiSo) in danhSachDeXuat" :key="diaDiem.id">
                                        <td>{{ chiSo + 1 }}</td>
                                        <td>
                                            <div class="fw-bold text-dark">{{ diaDiem.ten_dia_diem }}</div>
                                            <div v-if="diaDiem.thes && diaDiem.thes.length" class="d-flex flex-wrap gap-1 mt-1">
                                                <span v-for="the in diaDiem.thes" :key="the.ma_the" class="badge bg-light text-secondary border font-10">
                                                    #{{ the.ten_the }}
                                                </span>
                                            </div>
                                        </td>
                                        <td><span class="badge bg-light text-dark border">{{ diaDiem.ten_danh_muc || 'Du lịch' }}</span></td>
                                        <td class="text-muted">{{ diaDiem.dia_chi || 'Đà Nẵng' }}</td>
                                        <td class="font-monospace text-teal-primary">
                                            {{ diaDiem.vi_do }}, {{ diaDiem.kinh_do }}
                                            <button 
                                                type="button" 
                                                class="btn btn-sm btn-outline-teal ms-1 p-0 px-1 border-0" 
                                                title="Xem vị trí trên bản đồ"
                                                @click="xemViTriTrenBanDo(diaDiem)"
                                            >
                                                <i class="bx bx-map-pin"></i>
                                            </button>
                                        </td>
                                        <td>{{ diaDiem.gia_tham_khao ? Number(diaDiem.gia_tham_khao).toLocaleString('vi-VN') + ' đ' : 'Miễn phí' }}</td>
                                        <td>
                                            <span class="badge font-10" :class="layLopHuyHieu(diaDiem.trang_thai_duyet)">
                                                {{ layNhanHuyHieu(diaDiem.trang_thai_duyet) }}
                                            </span>
                                            <div v-if="diaDiem.ly_do_tu_choi" class="text-danger font-11 mt-1">
                                                Lý do: {{ diaDiem.ly_do_tu_choi }}
                                            </div>
                                        </td>
                                        <td class="text-center">
                                            <button 
                                                v-if="diaDiem.trang_thai_duyet !== 'da_duyet'" 
                                                type="button"
                                                class="btn btn-sm btn-outline-danger rounded-pill px-2 py-0-5 font-11"
                                                @click="xoaDeXuat(diaDiem)"
                                                title="Rút lại hoặc xóa đề xuất"
                                            >
                                                <i class="bx bx-trash me-1"></i> Xóa
                                            </button>
                                            <span v-else class="text-success font-11">
                                                <i class="bx bx-check-double"></i> Chính thức
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Đóng</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { createOpenFreeMapLayer } from '@/utils/openfreemap';
import GeoapifySearch from '@/components/BanDo/GeoapifySearch/index.vue';

export default {
    name: 'DeXuatDiaDiem',
    components: {
        GeoapifySearch
    },
    data() {
        return {
            dangTai: false,
            dangGui: false,
            danhSachDeXuat: [],
            danhSachDanhMuc: [],
            dsQuanHuyen: [],
            dsXaPhuong: [],
            tatCaThe: [],
            theDaChon: [],
            anhDaTaiLen: [],
            urlAnhMoi: '',
            tuKhoaTimDiaDiem: '',

            thoiTiet: null,
            banDoLeaflet: null,
            diemDanhDauLeaflet: null,
            doiTuongModalDanhSach: null,

            bieuMau: {
                ten_dia_diem: '',
                danh_muc: '',
                quan_huyen: '',
                phuong_xa: '',
                dia_chi_chi_tiet: '',
                vi_do: '16.077800',
                kinh_do: '108.224100',
                gio_mo_cua: '07:30',
                gio_dong_cua: '18:00',
                ve_tham_khao: '',
                thoi_luong_goi_y: '60 phút',
                mo_ta: '',
                cam_ket: false
            }
        };
    },
    computed: {
        tenQuanHuyenHienTai() {
            const quanHuyen = this.dsQuanHuyen.find(muc => muc.ma_huyen === this.bieuMau.quan_huyen);
            return quanHuyen ? quanHuyen.ten_huyen : 'TP. Đà Nẵng';
        },
        tenDanhMucHienTai() {
            const danhMuc = this.danhSachDanhMuc.find(muc => muc.ma_danh_muc === this.bieuMau.danh_muc);
            return danhMuc ? danhMuc.ten_danh_muc : 'trải nghiệm du lịch';
        },
        dsPhuongXaTheoQuan() {
            if (!this.bieuMau.quan_huyen) return this.dsXaPhuong;
            return this.dsXaPhuong.filter(muc => muc.ma_huyen === this.bieuMau.quan_huyen);
        },
        diemTuongThichAi() {
            let diem = 20; // baseline
            if (this.bieuMau.ten_dia_diem && this.bieuMau.ten_dia_diem.trim().length >= 3) diem += 20;
            if (this.bieuMau.danh_muc) diem += 10;
            if (this.bieuMau.quan_huyen && this.bieuMau.phuong_xa) diem += 15;
            if (this.bieuMau.dia_chi_chi_tiet && this.bieuMau.dia_chi_chi_tiet.trim().length >= 5) diem += 10;
            if (this.bieuMau.mo_ta && this.bieuMau.mo_ta.trim().length >= 10) diem += 10;
            if (this.theDaChon.length > 0) diem += Math.min(15, this.theDaChon.length * 3);
            if (this.anhDaTaiLen.length > 0) diem += 10;
            return Math.min(100, Math.max(20, diem));
        },
        kpiKhachDuKien() {
            const coBan = 60;
            const diemCongThe = this.theDaChon.length * 15;
            const diemCongAnh = this.anhDaTaiLen.length * 10;
            const diemCongTen = this.bieuMau.ten_dia_diem ? 20 : 0;
            return `${coBan + diemCongThe + diemCongAnh + diemCongTen}+`;
        },
        kpiChiSoTiemNang() {
            const giaTri = (3.5 + (this.diemTuongThichAi / 100) * 1.4).toFixed(1);
            return parseFloat(giaTri) > 5.0 ? '5.0' : giaTri;
        },
        thongTinThoiTiet() {
            if (!this.thoiTiet) return { bieuTuong: '🌤️', moTa: 'Nắng ấm' };
            const maThoiTiet = this.thoiTiet.weather_code;
            if (maThoiTiet === 0) return { bieuTuong: '☀️', moTa: 'Trời quang' };
            if ([1, 2].includes(maThoiTiet)) return { bieuTuong: '🌤️', moTa: 'Ít mây' };
            if (maThoiTiet === 3) return { bieuTuong: '☁️', moTa: 'Nhiều mây' };
            if ([45, 48].includes(maThoiTiet)) return { bieuTuong: '🌫️', moTa: 'Sương mù' };
            if (maThoiTiet >= 51 && maThoiTiet <= 67) return { bieuTuong: '🌧️', moTa: 'Có mưa' };
            if (maThoiTiet >= 71 && maThoiTiet <= 86) return { bieuTuong: '🌨️', moTa: 'Mưa' };
            if (maThoiTiet >= 95) return { bieuTuong: '⛈️', moTa: 'Dông sét' };
            return { bieuTuong: '🌤️', moTa: 'Thuận lợi tham quan' };
        }
    },
    mounted() {
        this.taiDuLieu();
        this.taiThoiTiet();
        this.khoiTaoBanDoLeaflet();

        if (window.bootstrap && this.$refs.modalDanhSachRef) {
            this.doiTuongModalDanhSach = new window.bootstrap.Modal(this.$refs.modalDanhSachRef);
        }
    },
    beforeUnmount() {
        if (this.banDoLeaflet) {
            this.banDoLeaflet.remove();
            this.banDoLeaflet = null;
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

        xuLyChonGeoapify(diaDiem) {
            if (!diaDiem) return;

            // 1. Cập nhật địa chỉ chi tiết
            this.bieuMau.dia_chi_chi_tiet = diaDiem.label || '';

            // 2. Tự động điền tên địa điểm nếu chưa nhập
            if (!this.bieuMau.ten_dia_diem) {
                this.bieuMau.ten_dia_diem = diaDiem.name || diaDiem.street || diaDiem.label || '';
            }

            // 3. Cập nhật tọa độ WGS84 & bay bản đồ tới vị trí
            if (diaDiem.lat && diaDiem.lon) {
                const viDo = Number(diaDiem.lat);
                const kinhDo = Number(diaDiem.lon);
                this.bieuMau.vi_do = viDo.toFixed(6);
                this.bieuMau.kinh_do = kinhDo.toFixed(6);

                if (this.banDoLeaflet && this.diemDanhDauLeaflet) {
                    this.diemDanhDauLeaflet.setLatLng([viDo, kinhDo]);
                    this.banDoLeaflet.flyTo([viDo, kinhDo], 16, { duration: 1.2 });
                    this.diemDanhDauLeaflet.bindPopup(`<b>${this.bieuMau.ten_dia_diem || diaDiem.label}</b><br>${diaDiem.label}`).openPopup();
                }
                this.hienThongBao(`Đã định vị thành công từ Geoapify: ${diaDiem.label}`, 'success');
            }

            // 4. Tự động nhận diện Quận/Huyện và Phường/Xã từ chuỗi địa chỉ
            const nhanDiaChi = (diaDiem.label || '').toLowerCase();
            const quanKhop = this.dsQuanHuyen.find(quanHuyen => {
                const tenQuanSach = quanHuyen.ten_huyen.toLowerCase().replace(/quận|huyện|thành phố|thị xã/g, '').trim();
                return tenQuanSach.length >= 3 && nhanDiaChi.includes(tenQuanSach);
            });
            if (quanKhop) {
                this.bieuMau.quan_huyen = quanKhop.ma_huyen;
                this.xuLyDoiQuanHuyen();

                const xaKhop = this.dsPhuongXaTheoQuan.find(xaPhuong => {
                    const tenXaSach = xaPhuong.ten_xa.toLowerCase().replace(/phường|xã|thị trấn/g, '').trim();
                    return tenXaSach.length >= 3 && nhanDiaChi.includes(tenXaSach);
                });
                if (xaKhop) {
                    this.bieuMau.phuong_xa = xaKhop.ma_xa;
                }
            }
        },

        khoiTaoBanDoLeaflet() {
            this.$nextTick(() => {
                const phanTuBanDo = document.getElementById('deXuatMapContainer');
                if (!phanTuBanDo) return;

                if (this.banDoLeaflet) {
                    this.banDoLeaflet.remove();
                    this.banDoLeaflet = null;
                }

                // Tọa độ mặc định: Trung tâm Hành chính TP. Đà Nẵng
                const viDo = parseFloat(this.bieuMau.vi_do) || 16.077800;
                const kinhDo = parseFloat(this.bieuMau.kinh_do) || 108.224100;

                this.banDoLeaflet = L.map(phanTuBanDo, {
                    zoomControl: true,
                    attributionControl: false
                }).setView([viDo, kinhDo], 14);

                createOpenFreeMapLayer().addTo(this.banDoLeaflet);

                setTimeout(() => {
                    if (this.banDoLeaflet) this.banDoLeaflet.invalidateSize();
                }, 250);

                const bieuTuongGhim = L.divIcon({
                    className: 'custom-propose-pin',
                    html: `<div style="background-color: #0F766E; color: #FFFFFF; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; border: 3px solid #FFFFFF; box-shadow: 0 4px 10px rgba(0,0,0,0.35);"><i class='bx bxs-map-pin'></i></div>`,
                    iconSize: [34, 34],
                    iconAnchor: [17, 34],
                    popupAnchor: [0, -32]
                });

                this.diemDanhDauLeaflet = L.marker([viDo, kinhDo], {
                    draggable: true,
                    icon: bieuTuongGhim
                }).addTo(this.banDoLeaflet);

                this.diemDanhDauLeaflet.bindPopup(`<b>${this.bieuMau.ten_dia_diem || 'Trung tâm Hành chính TP. Đà Nẵng'}</b><br>Kéo ghim hoặc click bản đồ để đổi vị trí.`);

                this.diemDanhDauLeaflet.on('dragend', (suKien) => {
                    const viTri = suKien.target.getLatLng();
                    this.bieuMau.vi_do = viTri.lat.toFixed(6);
                    this.bieuMau.kinh_do = viTri.lng.toFixed(6);
                    this.hienThongBao(`Đã ghim tọa độ mới: ${this.bieuMau.vi_do}, ${this.bieuMau.kinh_do}`, 'info');
                });

                this.banDoLeaflet.on('click', (suKien) => {
                    const { lat, lng } = suKien.latlng;
                    this.bieuMau.vi_do = lat.toFixed(6);
                    this.bieuMau.kinh_do = lng.toFixed(6);
                    if (this.diemDanhDauLeaflet) {
                        this.diemDanhDauLeaflet.setLatLng([lat, lng]);
                    }
                    this.hienThongBao(`Đã chọn tọa độ trên bản đồ: ${this.bieuMau.vi_do}, ${this.bieuMau.kinh_do}`, 'info');
                });
            });
        },

        capNhatToaDoThuCong() {
            const viDo = parseFloat(this.bieuMau.vi_do);
            const kinhDo = parseFloat(this.bieuMau.kinh_do);
            if (!isNaN(viDo) && !isNaN(kinhDo) && this.banDoLeaflet && this.diemDanhDauLeaflet) {
                this.diemDanhDauLeaflet.setLatLng([viDo, kinhDo]);
                this.banDoLeaflet.panTo([viDo, kinhDo]);
            }
        },

        datLaiTamDaNang() {
            this.bieuMau.vi_do = '16.077800';
            this.bieuMau.kinh_do = '108.224100';
            this.capNhatToaDoThuCong();
            this.hienThongBao('Đã đặt lại vị trí về Trung tâm Hành chính TP. Đà Nẵng [16.0778, 108.2241]', 'info');
        },

        taiThoiTiet() {
            api.get('/api/thoi-tiet/get-data')
                .then(res => {
                    if (res.data?.success && res.data?.data?.current) {
                        this.thoiTiet = res.data.data.current;
                    }
                })
                .catch(() => {
                    fetch('https://api.open-meteo.com/v1/forecast?latitude=16.0778&longitude=108.2241&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Asia%2FHo_Chi_Minh')
                        .then(phanHoi => phanHoi.json())
                        .then(duLieu => {
                            if (duLieu && duLieu.current) this.thoiTiet = duLieu.current;
                        })
                        .catch(() => {});
                });
        },

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/de-xuat-dia-diem/get-data')
                .then(res => {
                    if (res.data.status) {
                        this.danhSachDeXuat = res.data.data || [];
                        this.danhSachDanhMuc = res.data.danh_mucs || [];
                        this.dsQuanHuyen = res.data.quan_huyens || [];
                        this.dsXaPhuong = res.data.xa_phuongs || [];
                        if (res.data.tags && res.data.tags.length > 0) {
                            this.tatCaThe = res.data.tags;
                        }

                        // Set default category
                        if (this.danhSachDanhMuc.length > 0 && !this.bieuMau.danh_muc) {
                            this.bieuMau.danh_muc = this.danhSachDanhMuc[0].ma_danh_muc;
                        }
                        // Set default district
                        if (this.dsQuanHuyen.length > 0 && !this.bieuMau.quan_huyen) {
                            this.bieuMau.quan_huyen = this.dsQuanHuyen[0].ma_huyen;
                            this.xuLyDoiQuanHuyen();
                        }
                    }
                })
                .catch(loi => {
                    console.error('Lỗi tải dữ liệu đề xuất địa điểm:', loi);
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        xuLyDoiQuanHuyen() {
            const danhSach = this.dsXaPhuong.filter(muc => muc.ma_huyen === this.bieuMau.quan_huyen);
            if (danhSach.length > 0) {
                this.bieuMau.phuong_xa = danhSach[0].ma_xa;
            } else {
                this.bieuMau.phuong_xa = '';
            }
        },

        chonHoacBoThe(tenThe) {
            const viTri = this.theDaChon.indexOf(tenThe);
            if (viTri > -1) {
                this.theDaChon.splice(viTri, 1);
            } else {
                if (this.theDaChon.length >= 6) {
                    this.hienThongBao('Hệ thống khuyến nghị chọn tối đa 6 thẻ đặc trưng nhất để AI định tuyến chuẩn xác.', 'warning');
                    return;
                }
                this.theDaChon.push(tenThe);
            }
        },

        layGpsHienTai() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (viTri) => {
                        this.bieuMau.vi_do = viTri.coords.latitude.toFixed(6);
                        this.bieuMau.kinh_do = viTri.coords.longitude.toFixed(6);
                        this.capNhatToaDoThuCong();
                        this.hienThongBao(`Đã cập nhật tọa độ GPS thiết bị: ${this.bieuMau.vi_do}, ${this.bieuMau.kinh_do}`, 'success');
                    },
                    () => {
                        this.bieuMau.vi_do = '16.077800';
                        this.bieuMau.kinh_do = '108.224100';
                        this.capNhatToaDoThuCong();
                        this.hienThongBao('Không lấy được GPS vệ tinh, thiết lập tọa độ mặc định Trung tâm Hành chính TP Đà Nẵng: 16.0778, 108.2241', 'info');
                    }
                );
            } else {
                this.hienThongBao('Thiết bị không hỗ trợ Geolocation.', 'warning');
            }
        },

        moHopChonAnh() {
            if (this.$refs.fileInput) {
                this.$refs.fileInput.click();
            }
        },

        xuLyChonTepAnh(suKien) {
            const tepTin = suKien.target.files[0];
            if (tepTin) {
                if (tepTin.size > 5 * 1024 * 1024) {
                    this.hienThongBao('Kích thước ảnh tối đa là 5MB. Vui lòng chọn ảnh khác.', 'warning');
                    return;
                }
                const trinhDocFile = new FileReader();
                trinhDocFile.onload = (suKienDoc) => {
                    this.anhDaTaiLen.push({
                        duongDan: suKienDoc.target.result,
                        chuThich: `Ảnh ${this.anhDaTaiLen.length + 1}`
                    });
                    this.hienThongBao('Tải lên ảnh xác thực thành công!', 'success');
                };
                trinhDocFile.readAsDataURL(tepTin);
            }
        },

        themAnhTuUrl() {
            if (!this.urlAnhMoi || !this.urlAnhMoi.trim()) {
                this.hienThongBao('Vui lòng dán đường dẫn ảnh hợp lệ!', 'warning');
                return;
            }
            if (this.anhDaTaiLen.length >= 5) {
                this.hienThongBao('Đã đạt giới hạn tối đa 5 ảnh!', 'warning');
                return;
            }
            this.anhDaTaiLen.push({
                duongDan: this.urlAnhMoi.trim(),
                chuThich: `Ảnh URL ${this.anhDaTaiLen.length + 1}`
            });
            this.urlAnhMoi = '';
            this.hienThongBao('Đã thêm ảnh từ liên kết thành công!', 'success');
        },

        xoaAnh(chiSo) {
            this.anhDaTaiLen.splice(chiSo, 1);
            this.hienThongBao('Đã xóa ảnh.', 'info');
        },

        lamMoiBieuMau() {
            this.bieuMau.ten_dia_diem = '';
            this.bieuMau.dia_chi_chi_tiet = '';
            this.bieuMau.ve_tham_khao = '';
            this.bieuMau.thoi_luong_goi_y = '60 phút';
            this.bieuMau.mo_ta = '';
            this.bieuMau.cam_ket = false;
            this.theDaChon = [];
            this.anhDaTaiLen = [];
            this.hienThongBao('Đã làm mới biểu mẫu đề xuất.', 'info');
        },

        guiKiemDuyet() {
            if (!this.bieuMau.ten_dia_diem || !this.bieuMau.ten_dia_diem.trim()) {
                this.hienThongBao('Vui lòng nhập tên địa điểm!', 'warning');
                return;
            }
            if (!this.bieuMau.cam_ket) {
                this.hienThongBao('Vui lòng tích vào ô cam kết thông tin trước khi gửi kiểm duyệt!', 'warning');
                return;
            }

            this.dangGui = true;
            const duLieuGui = {
                ten_dia_diem: this.bieuMau.ten_dia_diem.trim(),
                ma_danh_muc: this.bieuMau.danh_muc || 1,
                ma_huyen_cu: this.bieuMau.quan_huyen || null,
                ma_xa: this.bieuMau.phuong_xa || null,
                dia_chi: this.bieuMau.dia_chi_chi_tiet || 'Đà Nẵng',
                vi_do: parseFloat(this.bieuMau.vi_do) || 16.0778,
                kinh_do: parseFloat(this.bieuMau.kinh_do) || 108.2241,
                gio_mo_cua: this.bieuMau.gio_mo_cua || '07:30',
                gio_dong_cua: this.bieuMau.gio_dong_cua || '18:00',
                gia_tham_khao: parseInt(String(this.bieuMau.ve_tham_khao).replace(/\D/g, '')) || 0,
                thoi_luong_tham_quan: parseInt(String(this.bieuMau.thoi_luong_goi_y).replace(/\D/g, '')) || 60,
                mo_ta: this.bieuMau.mo_ta || (this.theDaChon.join(', ') + ' - ' + (this.bieuMau.dia_chi_chi_tiet || 'Đà Nẵng')),
                hinh_anh: this.anhDaTaiLen.length > 0 ? this.anhDaTaiLen[0].duongDan : 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
                tags: this.theDaChon
            };

            api.post('/api/doi-tac/de-xuat-dia-diem/store', duLieuGui)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Hồ sơ đề xuất địa điểm đã gửi thành công đến Ban Quản Trị!', 'success');
                        this.lamMoiBieuMau();
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi gửi đề xuất địa điểm', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    let thongBao = 'Lỗi máy chủ khi gửi đề xuất địa điểm!';
                    if (loi.response?.data?.errors) {
                        const danhSachLoi = loi.response.data.errors;
                        const khoaDau = Object.keys(danhSachLoi)[0];
                        thongBao = danhSachLoi[khoaDau][0];
                    } else if (loi.response?.data?.message) {
                        thongBao = loi.response.data.message;
                    }
                    this.hienThongBao(thongBao, 'error');
                })
                .finally(() => {
                    this.dangGui = false;
                });
        },

        async xoaDeXuat(diaDiem) {
            if (!(await this.$xacNhan({ title: 'Rút lại đề xuất', message: `Bạn có chắc chắn muốn rút lại và xóa đề xuất "${diaDiem.ten_dia_diem}"?`, confirmText: 'Xóa đề xuất', variant: 'danger' }))) {
                return;
            }
            api.post('/api/doi-tac/de-xuat-dia-diem/delete', { ma_dia_diem: diaDiem.id || diaDiem.ma_dia_diem })
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Đã xóa và rút lại đề xuất thành công!', 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Không thể xóa đề xuất này.', 'error');
                    }
                })
                .catch(loi => {
                    this.hienThongBao(loi.response?.data?.message || 'Lỗi máy chủ khi xóa đề xuất!', 'error');
                });
        },

        xemViTriTrenBanDo(diaDiem) {
            if (this.doiTuongModalDanhSach) {
                this.doiTuongModalDanhSach.hide();
            }
            const viDo = parseFloat(diaDiem.vi_do);
            const kinhDo = parseFloat(diaDiem.kinh_do);
            if (!isNaN(viDo) && !isNaN(kinhDo)) {
                this.bieuMau.vi_do = viDo.toFixed(6);
                this.bieuMau.kinh_do = kinhDo.toFixed(6);
                this.capNhatToaDoThuCong();
                window.scrollTo({ top: 350, behavior: 'smooth' });
                this.hienThongBao(`Đã di chuyển ghim bản đồ đến: ${diaDiem.ten_dia_diem}`, 'info');
            }
        },

        moDanhSachLuuTru() {
            if (this.doiTuongModalDanhSach) {
                this.doiTuongModalDanhSach.show();
            } else if (window.bootstrap && this.$refs.modalDanhSachRef) {
                this.doiTuongModalDanhSach = new window.bootstrap.Modal(this.$refs.modalDanhSachRef);
                this.doiTuongModalDanhSach.show();
            }
        },

        layLopHuyHieu(trangThai) {
            if (trangThai === 'da_duyet' || trangThai === 'approved') return 'badge-semantic-approved';
            if (trangThai === 'tu_choi' || trangThai === 'rejected') return 'badge-semantic-danger';
            return 'badge-semantic-pending';
        },

        layNhanHuyHieu(trangThai) {
            if (trangThai === 'da_duyet' || trangThai === 'approved') return 'Đã duyệt & Lên bản đồ';
            if (trangThai === 'tu_choi' || trangThai === 'rejected') return 'Bị từ chối';
            if (trangThai === 'can_bo_sung') return 'Cần bổ sung';
            return 'Đang chờ duyệt';
        },

        xuatCsvDanhSach() {
            if (!this.danhSachDeXuat.length) {
                this.hienThongBao('Không có dữ liệu đề xuất để xuất file!', 'warning');
                return;
            }

            const tieuDeCot = ['STT', 'Mã Đề Xuất', 'Tên Địa Điểm', 'Danh Mục', 'Địa Chỉ', 'Vĩ Độ', 'Kinh Độ', 'Giá Tham Khảo', 'Trạng Thái'];
            const cacDong = this.danhSachDeXuat.map((muc, chiSo) => [
                chiSo + 1,
                muc.id,
                `"${(muc.ten_dia_diem || '').replace(/"/g, '""')}"`,
                `"${(muc.ten_danh_muc || '').replace(/"/g, '""')}"`,
                `"${(muc.dia_chi || '').replace(/"/g, '""')}"`,
                muc.vi_do,
                muc.kinh_do,
                muc.gia_tham_khao || 0,
                this.layNhanHuyHieu(muc.trang_thai_duyet)
            ]);

            const noiDungCsv = '\uFEFF' + [tieuDeCot.join(','), ...cacDong.map(dong => dong.join(','))].join('\n');
            const tepCsv = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
            const duongDan = window.URL.createObjectURL(tepCsv);
            const theLienKet = document.createElement('a');
            theLienKet.setAttribute('href', duongDan);
            theLienKet.setAttribute('download', `de_xuat_dia_diem_${new Date().toISOString().slice(0, 10)}.csv`);
            document.body.appendChild(theLienKet);
            theLienKet.click();
            document.body.removeChild(theLienKet);
            window.URL.revokeObjectURL(duongDan);
            this.hienThongBao('Xuất danh sách đề xuất thành công!', 'success');
        }
    }
};
</script>

<style scoped>
.partner-propose-poi-container {
    padding-bottom: 30px;
    font-family: inherit;
}

/* Header & Badges */
.badge-tag-pill {
    display: inline-flex;
    align-items: center;
    padding: 3px 12px;
    border-radius: 999px;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.4px;
}

.tag-teal {
    background-color: #CCFBF1;
    color: #134E4A;
    border: 1px solid #99F6E4;
}

.tag-info {
    background-color: #E0F2FE;
    color: #0369A1;
    border: 1px solid #BAE6FD;
}

.page-title {
    font-size: 1.45rem;
    font-weight: 800;
    color: #1F2937;
    letter-spacing: -0.02em;
}

.page-desc {
    font-size: 0.84rem;
    line-height: 1.5;
    max-width: 820px;
}

.btn-list-history {
    background-color: #FFFFFF;
    color: #0F766E;
    border: 1px solid #99F6E4;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 700;
    padding: 8px 18px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    transition: all 0.2s;
}

.btn-list-history:hover {
    background-color: #F0FDFA;
    border-color: #14B8A6;
    color: #134E4A;
}

/* Form Section Cards */
.form-section-card {
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 24px;
    padding: 22px;
}

.section-title-wrap {
    display: flex;
    align-items: center;
    gap: 12px;
}

.section-num-circle {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    font-weight: 800;
    flex-shrink: 0;
}

.num-teal-tint { background-color: #CCFBF1; color: #0F766E; }
.num-info { background-color: #E0F2FE; color: #0284C7; }
.num-teal-soft { background-color: #F0FDFA; color: #134E4A; border: 1px solid #99F6E4; }
.num-teal-accent { background-color: #99F6E4; color: #134E4A; }
.num-teal-deep { background-color: #134E4A; color: #FFFFFF; }

.section-title {
    font-size: 1rem;
    font-weight: 800;
    color: #1F2937;
}

.section-subtitle {
    font-size: 0.76rem;
    display: block;
}

/* Inputs */
.form-label-custom {
    font-size: 0.68rem;
    font-weight: 800;
    color: #64748B;
    letter-spacing: 0.4px;
    margin-bottom: 5px;
    display: block;
}

.form-control-custom {
    border-radius: 10px;
    border: 1px solid #CBD5E1;
    padding: 8px 14px;
    font-size: 0.84rem;
    color: #1F2937;
    transition: all 0.2s;
}

.form-control-custom:focus {
    border-color: #14B8A6;
    box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.15);
}

.input-icon-wrap {
    position: relative;
}

.input-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 1.15rem;
}

.input-icon-wrap .form-control-custom {
    padding-left: 36px;
}

.btn-gps-locate {
    background-color: #E0F2FE;
    color: #0369A1;
    border: 1px solid #BAE6FD;
    border-radius: 999px;
    font-size: 0.74rem;
    font-weight: 700;
    padding: 5px 14px;
    transition: all 0.2s;
}

.btn-gps-locate:hover {
    background-color: #BAE6FD;
    color: #0C4A6E;
}

/* Map Viewport & Overlays */
.osm-map-viewport {
    background-color: #F8FAFC;
    height: 280px;
}

.map-floating-bar {
    position: absolute;
    bottom: 8px;
    left: 8px;
    right: 8px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(4px);
    border: 1px solid rgba(226, 232, 240, 0.9);
    border-radius: 10px;
    padding: 6px 12px;
    z-index: 1000;
}

.osm-node-pill {
    font-size: 0.74rem;
    color: #334155;
}

.btn-pin-again {
    background: #0F766E;
    color: #FFFFFF;
    border: none;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 4px 12px;
    transition: all 0.15s;
}

.btn-pin-again:hover {
    background: #115E59;
}

/* Tag Chips */
.btn-tag-chip {
    background-color: #F8FAFC;
    color: #475569;
    border: 1px solid #E2E8F0;
    border-radius: 999px;
    font-size: 0.76rem;
    font-weight: 600;
    padding: 5px 12px;
    cursor: pointer;
    transition: all 0.15s ease;
}

.btn-tag-chip:hover {
    background-color: #F0FDFA;
    border-color: #99F6E4;
    color: #0F766E;
}

.btn-tag-chip.active {
    background-color: #0F766E;
    border-color: #0F766E;
    color: #FFFFFF;
}

.tag-hash {
    opacity: 0.7;
    margin-right: 2px;
    font-weight: 400;
}

/* Images Upload Grid */
.uploaded-img-card {
    height: 110px;
    background-color: #F1F5F9;
    border: 1px solid #E2E8F0;
}

.img-cover {
    object-fit: cover;
}

.img-caption-tag {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.75), transparent);
    color: #FFFFFF;
    font-size: 0.65rem;
    font-weight: 600;
    padding: 4px 6px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.btn-remove-img {
    position: absolute;
    top: 4px;
    right: 4px;
    background: rgba(220, 38, 38, 0.85);
    color: #FFFFFF;
    border: none;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.9rem;
    cursor: pointer;
}

.upload-dropzone {
    height: 110px;
    border: 2px dashed #99F6E4;
    background-color: #F0FDFA;
    cursor: pointer;
    transition: all 0.2s;
}

.upload-dropzone:hover {
    background-color: #CCFBF1;
    border-color: #14B8A6;
}

.upload-icon-circle {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Actions Card */
.proposal-actions-card {
    border: 1px solid #E2E8F0;
}

.custom-checkbox {
    width: 17px;
    height: 17px;
    accent-color: #0F766E;
}

.btn-submit-proposal {
    background-color: #0F766E;
    color: #FFFFFF;
    border: none;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 700;
    padding: 10px 22px;
    box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);
    transition: all 0.2s;
}

.btn-submit-proposal:hover:not(:disabled) {
    background-color: #115E59;
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(19, 78, 74, 0.32);
}

.btn-submit-proposal:disabled {
    opacity: 0.55;
    cursor: not-allowed;
}

.btn-save-draft {
    background-color: #FFFFFF;
    color: #334155;
    border: 1px solid #CBD5E1;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 600;
    padding: 10px 20px;
    transition: all 0.15s;
}

.btn-save-draft:hover {
    background-color: #F8FAFC;
    border-color: #94A3B8;
}

/* Right Widgets */
.side-widget-card {
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 24px;
    padding: 20px;
}

.widget-icon-box {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
}

.widget-header-title {
    font-size: 0.72rem;
    font-weight: 800;
    color: #64748B;
    letter-spacing: 0.3px;
}

.widget-main-title {
    font-size: 0.95rem;
    font-weight: 800;
    color: #1F2937;
}

.kpi-num {
    font-size: 1.35rem;
    font-weight: 800;
    line-height: 1.2;
}

.star-amber { color: #F59E0B; }

.history-item-box {
    background-color: #F8FAFC;
    border: 1px solid #E2E8F0;
}

.badge-semantic-pending {
    background-color: #FEF3C7;
    color: #B45309;
    border: 1px solid #FDE68A;
}

.badge-semantic-approved {
    background-color: #DCFCE7;
    color: #15803D;
    border: 1px solid #BBF7D0;
}

.badge-semantic-danger {
    background-color: #FEE2E2;
    color: #B91C1C;
    border: 1px solid #FECACA;
}

.help-osm-card {
    background-color: #F0FDFA;
    border: 1px dashed #99F6E4;
}

.help-icon-circle {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.btn-outline-teal {
    color: #0F766E;
    border: 1px solid #99F6E4;
    background-color: #F0FDFA;
    transition: all 0.2s;
}

.btn-outline-teal:hover {
    color: #FFFFFF;
    background-color: #0F766E;
    border-color: #0F766E;
}

.bg-teal-light { background-color: #CCFBF1; }
.text-teal-primary { color: #0F766E !important; }
.bg-teal-primary { background-color: #0F766E !important; }
.text-teal-deep { color: #134E4A !important; }
.bg-teal-accent { background-color: #14B8A6 !important; }
</style>
