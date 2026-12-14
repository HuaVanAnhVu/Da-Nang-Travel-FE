<template>
    <div class="bao-cao-su-co-page pb-5">
        <!-- 1. TOP HERO BANNER -->
        <div class="report-hero-card mb-4">
            <div class="row align-items-center g-3">
                <div class="col-12 col-lg-8">
                    <div class="hero-badge-pill mb-2">
                        <i class="bx bx-shield-quarter me-1 font-16"></i> BẢO VỆ QUYỀN LỢI DU KHÁCH 24/7
                    </div>
                    <h1 class="hero-main-title">
                        Trung Tâm Hỗ Trợ, Khiếu Nại &amp; Báo Cáo Vi Phạm
                    </h1>
                    <p class="hero-subtitle mb-0">
                        Đà Nẵng SmartTrip AI cam kết đồng hành cùng du khách 24/7. Phản hồi các sự cố về giá vé, lộ trình, chất lượng tour hoặc nội dung sai lệch được xử lý trong vòng <strong class="text-pink">15–30 phút</strong>.
                    </p>
                </div>
                <div class="col-12 col-lg-4 text-lg-end">
                    <div class="stat-response-card ms-lg-auto">
                        <div class="stat-clock-icon">
                            <i class="bx bx-time-five"></i>
                        </div>
                        <div class="stat-info text-start">
                            <div class="stat-label">THỜI GIAN PHẢN HỒI TB</div>
                            <div class="stat-number">18.4 Phút</div>
                            <div class="stat-status">
                                <span class="status-dot"></span> 98.2% Khiếu nại đã giải quyết
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2. MAIN TWO-COLUMN LAYOUT -->
        <div class="row g-4">
            <!-- LEFT COLUMN: FORM GỬI YÊU CẦU BÁO CÁO MỚI -->
            <div class="col-12 col-xl-7">
                <div class="card form-report-card border-0 rounded-4 shadow-sm p-4 bg-white">
                    <!-- Form Header -->
                    <div class="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom flex-wrap gap-2">
                        <div class="d-flex align-items-center gap-3">
                            <div class="header-icon-circle">
                                <i class="bx bx-bell-ring"></i>
                            </div>
                            <h2 class="h5 fw-bold text-dark mb-0">Gửi Yêu Cầu Báo Cáo Mới</h2>
                        </div>
                        <div class="badge-code-identifier">
                            <span>Mã định danh:</span> <code>'bao_cao_vi_pham'</code>
                        </div>
                    </div>

                    <form @submit.prevent="xuLyGuiBaoCao">
                        <!-- 1. CHỌN ĐỐI TƯỢNG PHẢN ÁNH -->
                        <div class="mb-4">
                            <label class="section-field-label d-block mb-2">
                                1. CHỌN ĐỐI TƯỢNG PHẢN ÁNH <span class="text-danger">*</span>
                            </label>
                            <div class="target-selection-grid">
                                <button 
                                    v-for="doiTuong in danhSachDoiTuong" 
                                    :key="doiTuong.ma"
                                    type="button"
                                    class="target-btn-item"
                                    :class="{ active: bieuMau.doi_tuong === doiTuong.ma }"
                                    @click="chonDoiTuong(doiTuong.ma)"
                                >
                                    <div class="target-icon-wrap">
                                        <i :class="doiTuong.bieuTuong"></i>
                                    </div>
                                    <div class="target-name">{{ doiTuong.ten }}</div>
                                    <div class="target-code">{{ doiTuong.maCode }}</div>
                                </button>
                            </div>
                        </div>

                        <!-- 2. PHÂN LOẠI SỰ CỐ -->
                        <div class="mb-4">
                            <label class="section-field-label d-block mb-2">
                                2. PHÂN LOẠI SỰ CỐ ('LOAI_LY_DO') <span class="text-danger">*</span>
                            </label>
                            <div class="position-relative">
                                <select v-model="bieuMau.loai_ly_do" class="form-select custom-select-styled">
                                    <option value="khong_dung_lich_trinh">Không đúng lịch trình cam kết (Xe bỏ điểm đón, HDV đi sai lộ trình OpenFreeMap)</option>
                                    <option value="chat_chem_gia_ve">Chặt chém giá vé / Phụ thu bất hợp lý ngoài hợp đồng điện tử</option>
                                    <option value="thong_tin_sai_lech">Thông tin điểm đến sai lệch (Tọa độ GPS, giờ mở cửa, giá vé niêm yết sai)</option>
                                    <option value="thai_do_phuc_vu">Thái độ phục vụ khiếm nhã / Không hỗ trợ du khách khi xảy ra sự cố</option>
                                    <option value="xe_khong_dat_chuan">Xe đưa đón không đạt chuẩn / Không có máy lạnh / Chở quá số người</option>
                                    <option value="su_co_khan_cap_khac">Vấn đề an toàn, vệ sinh hoặc sự cố khẩn cấp khác</option>
                                </select>
                            </div>
                        </div>

                        <!-- 3. CHỌN ĐỐI TƯỢNG CỤ THỂ (ĐỊA ĐIỂM / TOUR / HÓA ĐƠN) -->
                        <div class="mb-4">
                            <label class="section-field-label d-block mb-2">
                                {{ nhanMucChonLienQuan }} <span class="text-danger">*</span>
                            </label>
                            <div class="linked-item-picker d-flex align-items-center justify-content-between p-2 rounded-3 border">
                                <div class="d-flex align-items-center gap-2 overflow-hidden me-2">
                                    <span class="badge-linked-pill text-truncate">
                                        <i class="bx bx-link-alt me-1 text-pink"></i>
                                        {{ bieuMau.don_hang_lien_quan }}
                                    </span>
                                </div>
                                <button type="button" class="btn btn-sm btn-pick-order rounded-pill px-3 py-1 flex-shrink-0" @click="moModalChonDon">
                                    {{ nhanNutChonLienQuan }}
                                </button>
                            </div>
                        </div>

                        <!-- 4. TIÊU ĐỀ PHẢN ÁNH NGẮN GỌN -->
                        <div class="mb-4">
                            <label class="section-field-label d-block mb-2">
                                4. TIÊU ĐỀ PHẢN ÁNH NGẮN GỌN <span class="text-danger">*</span>
                            </label>
                            <input 
                                type="text" 
                                v-model="bieuMau.tieu_de" 
                                class="form-control custom-input-styled" 
                                placeholder="Nhập tóm tắt vấn đề bạn gặp phải..."
                                required
                            />
                        </div>

                        <!-- MÔ TẢ TƯỜNG THUẬT CHI TIẾT -->
                        <div class="mb-4">
                            <div class="d-flex align-items-center justify-content-between mb-2">
                                <label class="section-field-label mb-0">
                                    MÔ TẢ TƯỜNG THUẬT CHI TIẾT <span class="text-danger">*</span>
                                </label>
                                <span class="char-counter-text" :class="{ 'text-danger': bieuMau.mo_ta.length > 750 }">
                                    {{ bieuMau.mo_ta.length }}/800 ký tự
                                </span>
                            </div>
                            <textarea 
                                v-model="bieuMau.mo_ta" 
                                rows="5" 
                                maxlength="800"
                                class="form-control custom-textarea-styled" 
                                placeholder="Mô tả cụ thể thời gian, biển số xe, tên hướng dẫn viên hoặc chi tiết sự việc..."
                                required
                            ></textarea>
                        </div>

                        <!-- 5. BẰNG CHỨNG ĐÍNH KÈM -->
                        <div class="mb-4">
                            <label class="section-field-label d-block mb-2">
                                5. BẰNG CHỨNG ĐÍNH KÈM (ẢNH CHỤP HÓA ĐƠN, VÉ, VIDEO TẠI CHỖ)
                            </label>

                            <!-- Drag & Drop Dropzone -->
                            <div 
                                class="evidence-dropzone text-center p-4 rounded-4 mb-3"
                                @click="moChonTep"
                                @dragover.prevent="dangKeoTha = true"
                                @dragleave.prevent="dangKeoTha = false"
                                @drop.prevent="xuLyThaTep"
                                :class="{ 'drag-over': dangKeoTha }"
                            >
                                <input 
                                    type="file" 
                                    ref="fileInputRef" 
                                    class="d-none" 
                                    multiple 
                                    accept="image/*,video/*,.pdf"
                                    @change="xuLyChonTep"
                                />
                                <div class="dropzone-icon-circle mx-auto mb-2">
                                    <i class="bx bx-cloud-upload"></i>
                                </div>
                                <div class="dropzone-instruction mb-1">
                                    Kéo thả tệp hoặc <span class="browse-action-link">Duyệt tệp tin từ máy</span>
                                </div>
                                <div class="dropzone-hint text-muted small">
                                    Hỗ trợ JPG, PNG, MP4, PDF tối đa 25MB (Hệ thống mã hóa an toàn)
                                </div>
                            </div>

                            <!-- Attached Files List -->
                            <div class="attached-files-container d-flex flex-wrap gap-2" v-if="bieuMau.tepDinhKem.length > 0">
                                <div 
                                    v-for="(tep, chiSoTep) in bieuMau.tepDinhKem" 
                                    :key="chiSoTep"
                                    class="attached-file-chip d-flex align-items-center gap-2 px-3 py-2 rounded-3"
                                >
                                    <i class="bx font-18 text-pink" :class="layIconTep(tep.ten)"></i>
                                    <span class="file-chip-name text-truncate" :title="tep.ten">{{ tep.ten }}</span>
                                    <span class="file-chip-size text-muted">({{ tep.kichThuoc }})</span>
                                    <button type="button" class="btn-remove-file" @click.stop="xoaTep(chiSoTep)" title="Xóa file">
                                        <i class="bx bx-x"></i>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- USER CONTACT INFO ROW -->
                        <div class="row g-3 mb-4">
                            <div class="col-12 col-md-6">
                                <div class="contact-info-pill-box p-3 rounded-4">
                                    <div class="info-label-small">SỐ ĐIỆN THOẠI LIÊN LẠC</div>
                                    <div class="info-value-text">
                                        <i class="bx bx-mobile-alt me-1 text-primary"></i> {{ thongTinNguoiDung.so_dien_thoai }}
                                    </div>
                                </div>
                            </div>
                            <div class="col-12 col-md-6">
                                <div class="contact-info-pill-box p-3 rounded-4">
                                    <div class="info-label-small">EMAIL NHẬN KẾT QUẢ GIẢI QUYẾT</div>
                                    <div class="info-value-text text-truncate">
                                        <i class="bx bx-envelope me-1 text-primary"></i> {{ thongTinNguoiDung.email }}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- SUBMIT BUTTON -->
                        <div class="text-center">
                            <button 
                                type="submit" 
                                class="btn-submit-emergency w-100 py-3 rounded-pill fw-bold text-white shadow-sm d-flex align-items-center justify-content-center gap-2"
                                :disabled="dangGui"
                            >
                                <i class="bx" :class="dangGui ? 'bx-loader-alt bx-spin' : 'bxs-paper-plane'"></i>
                                <span>{{ dangGui ? 'Đang mã hóa & gửi báo cáo...' : 'Gửi Báo Cáo Khẩn Cấp Đến Ban Quản Lý' }}</span>
                            </button>
                            <p class="submit-footnote-text text-muted mt-2 mb-0">
                                Hệ thống tự động đồng bộ sang thực thể <code>nhat_ky_nghiep_vu</code> và gửi thông báo trực tiếp đến Chánh Thanh tra Sở Du lịch TP. Đà Nẵng.
                            </p>
                        </div>
                    </form>
                </div>
            </div>

            <!-- RIGHT COLUMN: SIDEBAR (SOS, TICKETS LOG, POLICIES, HERO BANNER) -->
            <div class="col-12 col-xl-5">
                <div class="d-flex flex-column gap-4">
                    <!-- BLOCK 1: ĐƯỜNG DÂY NÓNG KHẨN CẤP (SOS) -->
                    <div class="card sos-card border-0 rounded-4 shadow-sm p-4 bg-white">
                        <div class="d-flex align-items-center justify-content-between mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <div class="sos-icon-circle">
                                    <i class="bx bxs-hot"></i>
                                </div>
                                <div>
                                    <h3 class="h6 fw-bold text-dark mb-0">Đường Dây Nóng Khẩn Cấp (SOS)</h3>
                                    <div class="sos-subtitle">HỖ TRỢ THỰC ĐỊA TỨC THÌ TẠI ĐÀ NẴNG</div>
                                </div>
                            </div>
                            <span class="badge-sos-pill">24/7 MIỄN PHÍ</span>
                        </div>

                        <div class="sos-contacts-list d-flex flex-column gap-3">
                            <!-- Contact 1 -->
                            <div class="sos-contact-item d-flex align-items-center justify-content-between p-3 rounded-3">
                                <div class="d-flex align-items-center gap-3">
                                    <div class="contact-icon-circle circle-cyan">
                                        <i class="bx bx-support"></i>
                                    </div>
                                    <div>
                                        <div class="contact-name fw-bold text-dark">Trung Tâm Hỗ Trợ Du Khách ĐN</div>
                                        <div class="contact-desc small text-muted">Giải đáp khiếu nại, trợ giúp ngôn ngữ</div>
                                    </div>
                                </div>
                                <a href="tel:02363550111" class="phone-link text-decoration-none fw-bold text-cyan">
                                    0236 3550 111
                                </a>
                            </div>

                            <!-- Contact 2 -->
                            <div class="sos-contact-item d-flex align-items-center justify-content-between p-3 rounded-3">
                                <div class="d-flex align-items-center gap-3">
                                    <div class="contact-icon-circle circle-purple">
                                        <i class="bx bx-life-buoy"></i>
                                    </div>
                                    <div>
                                        <div class="contact-name fw-bold text-dark">Cứu Hộ Bờ Biển Mỹ Khê &amp; Bán Đảo</div>
                                        <div class="contact-desc small text-muted">Ứng cứu tắm biển &amp; thời tiết xấu</div>
                                    </div>
                                </div>
                                <a href="tel:02363945952" class="phone-link text-decoration-none fw-bold text-purple">
                                    0236 3945 952
                                </a>
                            </div>

                            <!-- Contact 3 -->
                            <div class="sos-contact-item d-flex align-items-center justify-content-between p-3 rounded-3">
                                <div class="d-flex align-items-center gap-3">
                                    <div class="contact-icon-circle circle-red">
                                        <i class="bx bx-shield-quarter"></i>
                                    </div>
                                    <div>
                                        <div class="contact-name fw-bold text-dark">Công An Du Lịch Thường Trực</div>
                                        <div class="contact-desc small text-muted">Xử lý chèn ép giá, lừa đảo, an ninh</div>
                                    </div>
                                </div>
                                <a href="tel:02363822300" class="phone-link text-decoration-none fw-bold text-red">
                                    0236 3822 300
                                </a>
                            </div>
                        </div>
                    </div>

                    <!-- BLOCK 2: LỊCH SỬ PHIẾU CỦA BẠN (TICKETS LOG) -->
                    <div class="card ticket-history-card border-0 rounded-4 shadow-sm p-4 bg-white">
                        <div class="d-flex align-items-center justify-content-between mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-time-five font-20 text-muted"></i>
                                <h3 class="h6 fw-bold text-dark mb-0">Lịch Sử Phiếu Của Bạn (Tickets Log)</h3>
                            </div>
                            <span class="badge-recent-pill">{{ danhSachPhieu.length }} Phiếu Gần Đây</span>
                        </div>

                        <div v-if="danhSachPhieu.length === 0" class="text-center py-4 text-muted small">
                            <i class="bx bx-check-circle fs-2 d-block mb-1 text-teal"></i>
                            Bạn chưa gửi báo cáo sự cố nào.
                        </div>
                        <div v-else class="tickets-stack d-flex flex-column gap-3">
                            <div 
                                v-for="phieu in danhSachPhieu" 
                                :key="phieu.id" 
                                class="ticket-card-item p-3 rounded-4 border"
                            >
                                <!-- Ticket Top Header -->
                                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                                    <div class="d-flex align-items-center gap-2">
                                        <span class="ticket-code-tag fw-bold">{{ phieu.maPhieu }}</span>
                                        <span class="badge-tour-tag">{{ phieu.the }}</span>
                                    </div>
                                    <span 
                                        class="badge-ticket-status"
                                        :class="phieu.loaiTrangThai === 'resolved' ? 'status-resolved' : 'status-processing'"
                                    >
                                        <span class="status-indicator-dot"></span>
                                        {{ phieu.trangThai }}
                                    </span>
                                </div>

                                <!-- Ticket Title -->
                                <h4 class="ticket-title fw-bold text-dark mb-2">
                                    {{ phieu.tieuDe }}
                                </h4>

                                <!-- Staff Response Bubble -->
                                <div class="ticket-reply-bubble p-3 rounded-3 mb-2" v-if="phieu.phanHoiCskh">
                                    <div class="reply-header d-flex align-items-center gap-1 mb-1 text-primary small fw-semibold">
                                        <i class="bx" :class="phieu.loaiTrangThai === 'resolved' ? 'bx-headphone' : 'bx-clipboard'"></i>
                                        <span>{{ phieu.nguoiGuiCskh }}</span>
                                        <span class="text-muted ms-1">• {{ phieu.thoiGianCskh }}</span>
                                    </div>
                                    <p class="reply-content mb-0 small text-secondary">
                                        "{{ phieu.phanHoiCskh }}"
                                    </p>
                                </div>

                                <!-- Ticket Footer -->
                                <div class="ticket-footer-row d-flex align-items-center justify-content-between flex-wrap gap-2 small text-muted">
                                    <div>Gửi lúc: {{ phieu.ngayGui }}</div>
                                    <div v-if="phieu.coLienKetNhatKy">
                                        <a href="javascript:;" class="text-pink text-decoration-none fw-semibold" @click="moChiTietPhieu(phieu)">
                                            Chi tiết nhật ký nghiệp vụ ➔
                                        </a>
                                    </div>
                                    <div v-else-if="phieu.duKienHoanThanh" class="text-warning fw-semibold">
                                        {{ phieu.duKienHoanThanh }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- BLOCK 3: CHÍNH SÁCH BẢO HIỂM & BỒI HOÀN HỢP ĐỒNG -->
                    <div class="card policy-guarantee-card border-0 rounded-4 shadow-sm p-4 bg-white">
                        <div class="d-flex align-items-center gap-2 mb-3">
                            <i class="bx bx-shield-alt-2 font-20 text-pink"></i>
                            <h3 class="h6 fw-bold text-dark mb-0">CHÍNH SÁCH BẢO HIỂM &amp; BỒI HOÀN HỢP ĐỒNG</h3>
                        </div>
                        <ul class="policy-list list-unstyled d-flex flex-column gap-2 mb-0">
                            <li class="policy-item d-flex align-items-start gap-2 small text-secondary">
                                <i class="bx bx-check-circle text-pink font-18 flex-shrink-0 mt-1"></i>
                                <span><strong>Cam kết giá minh bạch:</strong> Hoàn tiền 100% phần phụ thu bất hợp pháp phát sinh ngoài chương trình đã thanh toán qua cổng SmartTrip.</span>
                            </li>
                            <li class="policy-item d-flex align-items-start gap-2 small text-secondary">
                                <i class="bx bx-check-circle text-pink font-18 flex-shrink-0 mt-1"></i>
                                <span><strong>Đảm bảo lộ trình:</strong> Nhà xe hoặc đơn vị lữ hành tự ý cắt bỏ điểm đến sẽ được điều động xe thay thế hoặc bồi hoàn voucher tương đương.</span>
                            </li>
                            <li class="policy-item d-flex align-items-start gap-2 small text-secondary">
                                <i class="bx bx-check-circle text-pink font-18 flex-shrink-0 mt-1"></i>
                                <span>Mọi giao dịch trên nền tảng được chứng thực bởi Sở Văn hóa Thể thao và Du lịch TP. Đà Nẵng.</span>
                            </li>
                        </ul>
                    </div>

                    <!-- BLOCK 4: ĐÀ NẴNG ĐIỂM ĐẾN AN TOÀN & THÂN THIỆN (BANNER) -->
                    <div class="danang-safety-banner rounded-4 overflow-hidden position-relative shadow-sm">
                        <img 
                            src="https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop&q=80" 
                            alt="Cầu Rồng & Sông Hàn" 
                            class="safety-banner-img w-100 object-fit-cover"
                        />
                        <div class="safety-banner-overlay p-3 d-flex flex-column justify-content-between">
                            <div class="safety-pin-badge">
                                <i class="bx bxs-map-pin"></i>
                            </div>
                            <div class="safety-banner-text">
                                <div class="safety-tag-text">ĐÀ NẴNG ĐIỂM ĐẾN AN TOÀN &amp; THÂN THIỆN</div>
                                <h4 class="safety-title-text mb-0">Cầu Rồng &amp; Sông Hàn – Giám Sát Bởi Smart City AI</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: CHỌN ĐƠN HÀNG / ĐIỂM ĐẾN ĐÃ ĐI -->
        <div class="modal fade" id="modalSelectOrder" tabindex="-1" aria-hidden="true" ref="orderPickerModalRef">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-0 pb-0">
                        <h5 class="modal-title fw-bold text-dark">
                            <i class="bx bx-list-ul text-pink me-2"></i>{{ tieuDeModalChon }}
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <input
                                type="text"
                                v-model="tuKhoaChonDoiTuong"
                                class="form-control rounded-pill px-3"
                                :placeholder="placeholderTimModal"
                            />
                        </div>
                        <div v-if="danhSachMucChonLoc.length === 0" class="text-center py-4 text-muted small">
                            <i class="bx bx-info-circle fs-3 d-block mb-1"></i>
                            {{ bieuMau.doi_tuong === 'hoa_don' ? 'Bạn chưa có hóa đơn đặt tour nào để báo cáo.' : 'Không tìm thấy mục nào phù hợp với từ khóa.' }}
                        </div>
                        <div v-else class="list-group gap-2" style="max-height: 360px; overflow-y: auto;">
                            <button 
                                v-for="(muc, chiSo) in danhSachMucChonLoc" 
                                :key="muc.code || chiSo"
                                type="button" 
                                class="list-group-item list-group-item-action rounded-3 border p-3 d-flex align-items-center justify-content-between"
                                :class="{ 'border-pink bg-light': bieuMau.don_hang_lien_quan === muc.code }"
                                @click="chonDonHang(muc)"
                            >
                                <div class="min-w-0 pe-2">
                                    <div class="fw-bold text-dark small text-truncate">{{ muc.name }}</div>
                                    <div class="text-muted smaller text-truncate">{{ muc.code }} • {{ muc.date }}</div>
                                </div>
                                <i class="bx bx-check-circle text-pink font-20 flex-shrink-0" v-if="bieuMau.don_hang_lien_quan === muc.code"></i>
                            </button>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-secondary rounded-pill px-4" data-bs-dismiss="modal">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: CHI TIẾT NHẬT KÝ NGHIỆP VỤ (TICKET DETAIL) -->
        <div class="modal fade" id="modalTicketDetail" tabindex="-1" aria-hidden="true" ref="ticketDetailModalRef">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content rounded-4 border-0 shadow" v-if="phieuDuocChon">
                    <div class="modal-header border-bottom pb-3">
                        <div>
                            <div class="d-flex align-items-center gap-2 mb-1">
                                <span class="badge bg-dark rounded-pill">{{ phieuDuocChon.maPhieu }}</span>
                                <span class="badge bg-light text-dark border">{{ phieuDuocChon.the }}</span>
                                <span class="badge bg-success-subtle text-success border border-success-subtle">
                                    {{ phieuDuocChon.trangThai }}
                                </span>
                            </div>
                            <h5 class="modal-title fw-bold text-dark">{{ phieuDuocChon.tieuDe }}</h5>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="timeline-log-box mb-4">
                            <h6 class="fw-bold text-dark mb-3">
                                <i class="bx bx-git-commit text-primary me-1"></i>Tiến Trình Xử Lý &amp; Khắc Phục Thực Địa
                            </h6>
                            <ul class="timeline-steps list-unstyled mb-0">
                                <li class="timeline-step-item pb-3">
                                    <div class="step-dot active"></div>
                                    <div class="step-time text-muted smaller">{{ phieuDuocChon.ngayGui }}</div>
                                    <div class="step-title fw-bold text-dark">Tiếp nhận phản ánh từ du khách</div>
                                    <div class="step-desc text-muted small">Hệ thống SmartTrip đã ghi nhận phiếu {{ phieuDuocChon.maPhieu }} liên quan đến "{{ phieuDuocChon.the }}".</div>
                                </li>
                                <li class="timeline-step-item">
                                    <div class="step-dot" :class="phieuDuocChon.loaiTrangThai === 'resolved' ? 'resolved' : 'active'"></div>
                                    <div class="step-time text-muted smaller">{{ phieuDuocChon.thoiGianCskh }}</div>
                                    <div class="step-title fw-bold" :class="phieuDuocChon.loaiTrangThai === 'resolved' ? 'text-success' : 'text-dark'">
                                        {{ phieuDuocChon.trangThai }}
                                    </div>
                                    <div class="step-desc text-dark small">
                                        {{ phieuDuocChon.phanHoiCskh }}
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="modal-footer border-top pt-3">
                        <button type="button" class="btn btn-secondary rounded-pill px-4" data-bs-dismiss="modal">Đóng</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'BaoCaoSuCoComponent',
    data() {
        let nguoiDungCache = {};
        try {
            nguoiDungCache = JSON.parse(localStorage.getItem('nguoi_dung') || '{}') || {};
        } catch (e) {
            nguoiDungCache = {};
        }
        return {
            dangGui: false,
            dangKeoTha: false,
            phieuDuocChon: null,
            doiTuongModalDonHang: null,
            doiTuongModalPhieu: null,
            thongTinNguoiDung: {
                ho_va_ten: nguoiDungCache.ho_va_ten || '',
                so_dien_thoai: nguoiDungCache.so_dien_thoai || '',
                email: nguoiDungCache.email || ''
            },

            danhSachDoiTuong: [
                { ma: 'dia_diem', ten: 'Địa Điểm', maCode: 'MA_DIA_DIEM', bieuTuong: 'bx bx-map-pin' },
                { ma: 'tour', ten: 'Tour Du Lịch', maCode: 'MA_TOUR', bieuTuong: 'bx bx-paper-plane' },
                { ma: 'hoa_don', ten: 'Hóa Đơn', maCode: 'MA_HOA_DON', bieuTuong: 'bx bx-receipt' }
            ],

            bieuMau: {
                doi_tuong: 'dia_diem',
                loai_ly_do: 'thong_tin_sai_lech',
                don_hang_lien_quan: 'Chưa chọn (Nhấn "Chọn Địa Điểm" để liên kết)',
                ma_dia_diem: null,
                ma_tour: null,
                ma_hoa_don: null,
                tieu_de: '',
                mo_ta: '',
                tepDinhKem: []
            },

            tuKhoaChonDoiTuong: '',
            danhSachDiaDiemBaoCao: [],
            danhSachTourBaoCao: [],
            danhSachHoaDonBaoCao: [],
            danhSachDonGanDay: [],
            danhSachPhieu: []
        };
    },
    computed: {
        nhanMucChonLienQuan() {
            if (this.bieuMau.doi_tuong === 'tour') return '3. CHỌN TOUR DU LỊCH LIÊN QUAN';
            if (this.bieuMau.doi_tuong === 'hoa_don') return '3. CHỌN HÓA ĐƠN LIÊN QUAN';
            return '3. CHỌN ĐỊA ĐIỂM LIÊN QUAN';
        },
        nhanNutChonLienQuan() {
            if (this.bieuMau.doi_tuong === 'tour') return 'Chọn Tour';
            if (this.bieuMau.doi_tuong === 'hoa_don') return 'Chọn Hóa Đơn';
            return 'Chọn Địa Điểm';
        },
        tieuDeModalChon() {
            if (this.bieuMau.doi_tuong === 'tour') return 'Chọn Tour Du Lịch Cần Báo Cáo';
            if (this.bieuMau.doi_tuong === 'hoa_don') return 'Chọn Hóa Đơn Cần Báo Cáo';
            return 'Chọn Địa Điểm Cần Báo Cáo';
        },
        placeholderTimModal() {
            if (this.bieuMau.doi_tuong === 'tour') return 'Tìm theo tên hoặc mã tour...';
            if (this.bieuMau.doi_tuong === 'hoa_don') return 'Tìm theo mã hóa đơn, mã đơn hoặc tên tour...';
            return 'Tìm theo tên địa điểm hoặc địa chỉ...';
        },
        danhSachMucTheoDoiTuong() {
            if (this.bieuMau.doi_tuong === 'tour') return this.danhSachTourBaoCao;
            if (this.bieuMau.doi_tuong === 'hoa_don') return this.danhSachHoaDonBaoCao;
            return this.danhSachDiaDiemBaoCao;
        },
        danhSachMucChonLoc() {
            const kw = (this.tuKhoaChonDoiTuong || '').trim().toLowerCase();
            if (!kw) return this.danhSachMucTheoDoiTuong;
            return this.danhSachMucTheoDoiTuong.filter(m =>
                `${m.name || ''} ${m.code || ''} ${m.date || ''}`.toLowerCase().includes(kw)
            );
        }
    },
    mounted() {
        if (window.bootstrap) {
            if (this.$refs.orderPickerModalRef) {
                this.doiTuongModalDonHang = new window.bootstrap.Modal(this.$refs.orderPickerModalRef);
            }
            if (this.$refs.ticketDetailModalRef) {
                this.doiTuongModalPhieu = new window.bootstrap.Modal(this.$refs.ticketDetailModalRef);
            }
        }
        this.taiDanhSachPhieu();
    },
    methods: {
        taiDanhSachPhieu() {
            api.get('/api/khach-hang/bao-cao-su-co/get-data')
                .then(res => {
                    if (res.data.status) {
                        if (res.data.user) {
                            this.thongTinNguoiDung = res.data.user;
                        }
                        if (Array.isArray(res.data.places)) {
                            this.danhSachDiaDiemBaoCao = res.data.places;
                        }
                        if (Array.isArray(res.data.tours)) {
                            this.danhSachTourBaoCao = res.data.tours;
                        }
                        if (Array.isArray(res.data.invoices)) {
                            this.danhSachHoaDonBaoCao = res.data.invoices;
                        }
                        if (Array.isArray(res.data.recent_items)) {
                            this.danhSachDonGanDay = res.data.recent_items;
                        }
                        this.dongBoLuaChonMacDinhTheoDoiTuong();
                        const danhSach = Array.isArray(res.data.data) ? res.data.data : [];
                        this.danhSachPhieu = danhSach.map(item => ({
                            id: item.id,
                            maPhieu: `Ticket #TK-${item.id}`,
                            the: item.target_name || 'Hệ thống SmartTrip',
                            trangThai: item.trang_thai_text || 'ĐANG XỬ LÝ',
                            loaiTrangThai: item.status_type || (item.trang_thai === 'da_xu_ly' ? 'resolved' : 'processing'),
                            tieuDe: item.mo_ta,
                            nguoiGuiCskh: 'CSKH SmartTrip Đà Nẵng',
                            thoiGianCskh: item.ngay_bao_cao,
                            phanHoiCskh: item.ket_qua_xu_ly || 'Đội ngũ chuyên viên hỗ trợ du khách đang tiếp nhận và xác minh phản ánh của bạn.',
                            ngayGui: item.ngay_bao_cao,
                            duKienHoanThanh: 'Đang chờ kiểm tra',
                            coLienKetNhatKy: true
                        }));
                    }
                })
                .catch(() => {});
        },
        dongBoLuaChonMacDinhTheoDoiTuong() {
            const danhSach = this.danhSachMucTheoDoiTuong;
            if (danhSach.length > 0) {
                const mucDau = danhSach[0];
                this.bieuMau.don_hang_lien_quan = mucDau.code;
                this.bieuMau.ma_dia_diem = this.bieuMau.doi_tuong === 'dia_diem' ? (mucDau.ma_dia_diem || null) : null;
                this.bieuMau.ma_tour = this.bieuMau.doi_tuong === 'dia_diem' ? null : (mucDau.ma_tour || null);
                this.bieuMau.ma_hoa_don = this.bieuMau.doi_tuong === 'hoa_don' ? (mucDau.ma_hoa_don || null) : null;
            } else {
                this.bieuMau.ma_dia_diem = null;
                this.bieuMau.ma_tour = null;
                this.bieuMau.ma_hoa_don = null;
                this.bieuMau.don_hang_lien_quan = `Chưa có dữ liệu (Nhấn "${this.nhanNutChonLienQuan}" để kiểm tra)`;
            }
        },
        chonDoiTuong(maDoiTuong) {
            this.bieuMau.doi_tuong = maDoiTuong;
            this.tuKhoaChonDoiTuong = '';
            if (maDoiTuong === 'dia_diem') {
                this.bieuMau.loai_ly_do = 'thong_tin_sai_lech';
            } else if (maDoiTuong === 'tour') {
                this.bieuMau.loai_ly_do = 'khong_dung_lich_trinh';
            } else if (maDoiTuong === 'hoa_don') {
                this.bieuMau.loai_ly_do = 'chat_chem_gia_ve';
            }
            this.dongBoLuaChonMacDinhTheoDoiTuong();
        },
        moModalChonDon() {
            this.tuKhoaChonDoiTuong = '';
            if (this.doiTuongModalDonHang) {
                this.doiTuongModalDonHang.show();
            } else {
                const phanTuModal = document.getElementById('modalSelectOrder');
                if (phanTuModal && window.bootstrap) {
                    new window.bootstrap.Modal(phanTuModal).show();
                }
            }
        },
        chonDonHang(muc) {
            if (typeof muc === 'string') {
                this.bieuMau.don_hang_lien_quan = muc;
            } else {
                this.bieuMau.don_hang_lien_quan = muc.code;
                this.bieuMau.ma_dia_diem = this.bieuMau.doi_tuong === 'dia_diem' ? (muc.ma_dia_diem || null) : null;
                this.bieuMau.ma_tour = this.bieuMau.doi_tuong === 'dia_diem' ? null : (muc.ma_tour || null);
                this.bieuMau.ma_hoa_don = this.bieuMau.doi_tuong === 'hoa_don' ? (muc.ma_hoa_don || null) : null;
            }
            if (this.doiTuongModalDonHang) {
                this.doiTuongModalDonHang.hide();
            }
            if (this.$toast) {
                this.$toast.success(`Đã chọn: ${this.bieuMau.don_hang_lien_quan}`);
            }
        },
        moChonTep() {
            if (this.$refs.fileInputRef) {
                this.$refs.fileInputRef.click();
            }
        },
        xuLyChonTep(suKien) {
            const danhSachTep = suKien.target.files;
            if (!danhSachTep || danhSachTep.length === 0) return;
            for (let i = 0; i < danhSachTep.length; i++) {
                const tep = danhSachTep[i];
                const kichThuocMb = (tep.size / (1024 * 1024)).toFixed(1);
                this.bieuMau.tepDinhKem.push({
                    ten: tep.name,
                    kichThuoc: `${kichThuocMb} MB`
                });
            }
            if (this.$toast) {
                this.$toast.info(`Đã đính kèm thêm ${danhSachTep.length} tệp tin.`);
            }
        },
        xuLyThaTep(suKien) {
            this.dangKeoTha = false;
            const danhSachTep = suKien.dataTransfer.files;
            if (!danhSachTep || danhSachTep.length === 0) return;
            for (let i = 0; i < danhSachTep.length; i++) {
                const tep = danhSachTep[i];
                const kichThuocMb = (tep.size / (1024 * 1024)).toFixed(1);
                this.bieuMau.tepDinhKem.push({
                    ten: tep.name,
                    kichThuoc: `${kichThuocMb} MB`
                });
            }
            if (this.$toast) {
                this.$toast.info(`Đã đính kèm thêm ${danhSachTep.length} tệp tin.`);
            }
        },
        xoaTep(chiSo) {
            this.bieuMau.tepDinhKem.splice(chiSo, 1);
        },
        layIconTep(tenTep) {
            const duoi = tenTep.split('.').pop().toLowerCase();
            if (['jpg', 'jpeg', 'png', 'webp'].includes(duoi)) {
                return 'bx-image';
            } else if (['mp4', 'mov', 'avi', 'mkv'].includes(duoi)) {
                return 'bx-video';
            } else if (duoi === 'pdf') {
                return 'bx-file-blank';
            }
            return 'bx-file';
        },
        moChiTietPhieu(phieu) {
            this.phieuDuocChon = phieu;
            if (this.doiTuongModalPhieu) {
                this.doiTuongModalPhieu.show();
            } else {
                const phanTuModal = document.getElementById('modalTicketDetail');
                if (phanTuModal && window.bootstrap) {
                    new window.bootstrap.Modal(phanTuModal).show();
                }
            }
        },
        xuLyGuiBaoCao() {
            if (!this.bieuMau.tieu_de.trim()) {
                if (this.$toast) this.$toast.error('Vui lòng nhập tiêu đề phản ánh ngắn gọn.');
                return;
            }
            if (!this.bieuMau.mo_ta.trim()) {
                if (this.$toast) this.$toast.error('Vui lòng nhập mô tả chi tiết sự việc.');
                return;
            }

            this.dangGui = true;

            const prefixHoaDon = (this.bieuMau.doi_tuong === 'hoa_don' && this.bieuMau.ma_hoa_don)
                ? `[Hóa đơn #${this.bieuMau.ma_hoa_don}] `
                : '';

            api.post('/api/khach-hang/bao-cao-su-co/store', {
                loai_ly_do: this.bieuMau.loai_ly_do,
                ma_dia_diem: this.bieuMau.doi_tuong === 'dia_diem' ? this.bieuMau.ma_dia_diem : null,
                ma_tour: this.bieuMau.doi_tuong === 'dia_diem' ? null : this.bieuMau.ma_tour,
                mo_ta: `${prefixHoaDon}[${this.bieuMau.tieu_de}] - ${this.bieuMau.mo_ta}`
            }).then(res => {
                this.dangGui = false;
                if (res.data.status) {
                    if (this.$toast) this.$toast.success(res.data.message || 'Báo cáo sự cố đã được gửi thành công!');
                    this.bieuMau.tieu_de = '';
                    this.bieuMau.mo_ta = '';
                    this.bieuMau.tepDinhKem = [];
                    this.taiDanhSachPhieu();
                } else {
                    if (this.$toast) this.$toast.error(res.data.message || 'Có lỗi xảy ra.');
                }
            }).catch(() => {
                this.dangGui = false;
                if (this.$toast) this.$toast.error('Không thể gửi báo cáo. Vui lòng thử lại!');
            });
        }
    }
};
</script>

<style scoped>
.bao-cao-su-co-page {
    color: #17324D;
}

.bao-cao-su-co-page .card {
    border: 1px solid #D2E5EE !important;
    box-shadow: 0 4px 18px rgba(23, 50, 77, 0.05) !important;
}

.bao-cao-su-co-page .text-dark { color: #17324D !important; }
.bao-cao-su-co-page .text-secondary { color: #3C5972 !important; }
.bao-cao-su-co-page .text-muted { color: #5F7A91 !important; }
.bao-cao-su-co-page .text-primary { color: #126782 !important; }
.bao-cao-su-co-page .text-success { color: #10B981 !important; }
.bao-cao-su-co-page .bg-light { background-color: #F5FAFC !important; }
.bao-cao-su-co-page .bg-dark { background-color: #17324D !important; }
.bao-cao-su-co-page .border-bottom,
.bao-cao-su-co-page .border-top { border-color: #D2E5EE !important; }
.bao-cao-su-co-page .btn-secondary {
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
}
.bao-cao-su-co-page .btn-secondary:hover {
    background-color: #D2E5EE;
    color: #17324D;
}

.border-pink {
    border-color: #126782 !important;
    background-color: #F5FAFC !important;
}

/* ==========================================================================
   1. HERO BANNER STYLING
   ========================================================================== */
.report-hero-card {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    border: 1px solid rgba(23, 190, 187, 0.28);
    border-radius: 24px;
    padding: 32px 36px;
    box-shadow: 0 10px 30px rgba(23, 50, 77, 0.16);
}

.hero-badge-pill {
    display: inline-flex;
    align-items: center;
    background: #FFB454;
    border: 1px solid #FFB454;
    color: #17324D;
    font-size: 11.5px;
    font-weight: 800;
    padding: 5px 14px;
    border-radius: 20px;
    letter-spacing: 0.6px;
    box-shadow: 0 2px 10px rgba(23, 50, 77, 0.2);
}

.hero-main-title {
    font-size: 28px;
    font-weight: 800;
    color: #FFFFFF;
    line-height: 1.3;
    margin-bottom: 10px;
}

.hero-subtitle {
    font-size: 14.5px;
    line-height: 1.6;
    color: rgba(245, 250, 252, 0.92);
    max-width: 720px;
}

.text-pink {
    color: #126782 !important;
}

.report-hero-card .text-pink {
    color: #FFB454 !important;
}

/* Stat card floating */
.stat-response-card {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    border-radius: 16px;
    padding: 18px 22px;
    display: inline-flex;
    align-items: center;
    gap: 16px;
    box-shadow: 0 10px 28px rgba(23, 50, 77, 0.22);
}

.stat-clock-icon {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: rgba(23, 190, 187, 0.16);
    color: #126782;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex-shrink: 0;
}

.stat-label {
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.8px;
    color: #5F7A91;
    margin-bottom: 2px;
}

.stat-number {
    font-size: 22px;
    font-weight: 800;
    color: #17324D;
    line-height: 1.2;
}

.stat-status {
    font-size: 11px;
    font-weight: 600;
    color: #126782;
    display: flex;
    align-items: center;
    gap: 6px;
}

.status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #17BEBB;
    box-shadow: 0 0 0 3px rgba(23, 190, 187, 0.24);
    display: inline-block;
}

/* ==========================================================================
   2. FORM CARD & TARGET SELECTION
   ========================================================================== */
.form-report-card {
    border: 1px solid #D2E5EE;
}

.header-icon-circle {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #126782;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
}

.badge-code-identifier {
    font-size: 12px;
    color: #5F7A91;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    padding: 4px 12px;
    border-radius: 20px;
}

.badge-code-identifier code {
    color: #126782;
    font-weight: 600;
}

.section-field-label {
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.5px;
    color: #17324D;
    text-transform: uppercase;
}

/* Target 3 Buttons Grid */
.target-selection-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
}

.target-btn-item {
    background: #FFFFFF;
    border: 1.5px solid #D2E5EE;
    border-radius: 16px;
    padding: 16px 8px;
    text-align: center;
    color: #17324D;
    cursor: pointer;
    transition: all 0.25s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.target-btn-item:hover {
    border-color: #17BEBB;
    background: #F5FAFC;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.1);
}

.target-btn-item.active {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border-color: #126782;
    color: #FFFFFF;
    box-shadow: 0 8px 20px rgba(18, 103, 130, 0.28);
}

.target-icon-wrap {
    font-size: 22px;
    margin-bottom: 6px;
}

.target-name {
    font-size: 12.5px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 4px;
}

.target-code {
    font-size: 9.5px;
    font-weight: 600;
    opacity: 0.75;
    letter-spacing: 0.5px;
}

.target-btn-item.active .target-code {
    opacity: 0.9;
}

/* Custom inputs styling */
.custom-select-styled,
.custom-input-styled,
.custom-textarea-styled {
    border: 1.5px solid #D2E5EE;
    border-radius: 14px;
    font-size: 13.5px;
    padding: 12px 16px;
    color: #17324D;
    transition: all 0.2s ease;
}

.custom-select-styled:focus,
.custom-input-styled:focus,
.custom-textarea-styled:focus {
    border-color: #126782;
    box-shadow: 0 0 0 3px rgba(18, 103, 130, 0.16);
    outline: none;
}

.custom-textarea-styled {
    line-height: 1.6;
}

.char-counter-text {
    font-size: 11.5px;
    color: #5F7A91;
    font-weight: 600;
}

/* Linked item picker */
.linked-item-picker {
    background: #F5FAFC;
    border-color: #D2E5EE !important;
}

.badge-linked-pill {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    color: #17324D;
    font-size: 12.5px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 20px;
}

.btn-pick-order {
    background: #FFFFFF;
    border: 1px solid #126782;
    color: #126782;
    font-size: 11.5px;
    font-weight: 700;
    transition: all 0.2s ease;
}

.btn-pick-order:hover {
    background: #126782;
    color: #FFFFFF;
}

/* Dropzone */
.evidence-dropzone {
    border: 2px dashed #17BEBB;
    background: #F5FAFC;
    cursor: pointer;
    transition: all 0.25s ease;
}

.evidence-dropzone:hover,
.evidence-dropzone.drag-over {
    background: rgba(23, 190, 187, 0.1);
    border-color: #126782;
}

.dropzone-icon-circle {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    color: #126782;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
}

.dropzone-instruction {
    font-size: 13.5px;
    font-weight: 600;
    color: #17324D;
}

.browse-action-link {
    color: #126782;
    text-decoration: underline;
    font-weight: 700;
}

/* Attached file chip */
.attached-file-chip {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    font-size: 12.5px;
    max-width: 100%;
}

.file-chip-name {
    font-weight: 600;
    color: #17324D;
    max-width: 220px;
}

.file-chip-size {
    font-size: 11px;
}

.btn-remove-file {
    background: transparent;
    border: none;
    color: #5F7A91;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
    padding: 0;
    transition: color 0.2s ease;
}

.btn-remove-file:hover {
    color: #DC2626;
}

/* Contact pills */
.contact-info-pill-box {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
}

.info-label-small {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.6px;
    color: #5F7A91;
    text-transform: uppercase;
    margin-bottom: 4px;
}

.info-value-text {
    font-size: 13px;
    font-weight: 700;
    color: #17324D;
}

/* Submit Button */
.btn-submit-emergency {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    font-size: 15px;
    border: none;
    box-shadow: 0 8px 24px rgba(18, 103, 130, 0.28);
    transition: all 0.25s ease;
}

.btn-submit-emergency:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(23, 50, 77, 0.35);
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
}

.submit-footnote-text {
    font-size: 11.5px;
    line-height: 1.5;
}

.submit-footnote-text code {
    color: #126782;
}

/* ==========================================================================
   3. RIGHT SIDEBAR STYLING
   ========================================================================== */
/* SOS Card */
.sos-icon-circle {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: #FEE2E2;
    color: #EF4444;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
}

.sos-subtitle {
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.6px;
    color: #DC2626;
}

.badge-sos-pill {
    background: #FEF2F2;
    border: 1px solid #FECACA;
    color: #DC2626;
    font-size: 10.5px;
    font-weight: 800;
    padding: 3px 10px;
    border-radius: 20px;
}

.sos-contact-item {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    transition: all 0.2s ease;
}

.sos-contact-item:hover {
    background: #FFFFFF;
    border-color: #17BEBB;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.08);
}

.contact-icon-circle {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
}

.circle-cyan { background: rgba(23, 190, 187, 0.16); color: #126782; }
.circle-purple { background: rgba(255, 180, 84, 0.24); color: #17324D; }
.circle-red { background: #FEE2E2; color: #EF4444; }

.text-cyan { color: #126782 !important; }
.text-purple { color: #17324D !important; }
.text-red { color: #DC2626 !important; }

.contact-name {
    font-size: 12.5px;
    line-height: 1.2;
}

.phone-link {
    font-size: 13.5px;
    letter-spacing: 0.3px;
    flex-shrink: 0;
}

/* Ticket History */
.badge-recent-pill {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #126782;
    font-size: 11px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 20px;
}

.ticket-card-item {
    background: #FFFFFF;
    border-color: #D2E5EE !important;
}

.ticket-code-tag {
    font-size: 12px;
    color: #17324D;
}

.badge-tour-tag {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #126782;
    font-size: 10px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 6px;
}

.badge-ticket-status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 10.5px;
    font-weight: 800;
    padding: 3px 10px;
    border-radius: 20px;
}

.status-resolved {
    background: rgba(16, 185, 129, 0.14);
    color: #047857;
}

.status-processing {
    background: #FFB454;
    color: #17324D;
}

.status-indicator-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
}

.ticket-title {
    font-size: 13px;
    line-height: 1.35;
}

.ticket-reply-bubble {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
}

.reply-content {
    line-height: 1.5;
}

.ticket-footer-row .text-warning {
    background: rgba(255, 180, 84, 0.28);
    color: #17324D !important;
    padding: 2px 10px;
    border-radius: 999px;
}

/* Danang Safety Banner */
.danang-safety-banner {
    height: 160px;
}

.safety-banner-img {
    height: 100%;
}

.safety-banner-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, rgba(18, 103, 130, 0.18) 0%, rgba(23, 50, 77, 0.9) 100%);
    color: #FFFFFF;
}

.safety-pin-badge {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(23, 190, 187, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.35);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    color: #FFFFFF;
}

.safety-tag-text {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.8px;
    color: #FFB454;
    text-transform: uppercase;
    margin-bottom: 2px;
}

.safety-title-text {
    font-size: 13.5px;
    font-weight: 800;
    color: #FFFFFF;
}

/* Timeline in Ticket Detail Modal */
.timeline-steps {
    position: relative;
    padding-left: 20px;
}

.timeline-steps::before {
    content: '';
    position: absolute;
    top: 6px;
    bottom: 6px;
    left: 6px;
    width: 2px;
    background: #D2E5EE;
}

.timeline-step-item {
    position: relative;
}

.step-dot {
    position: absolute;
    left: -20px;
    top: 3px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #FFFFFF;
    border: 3px solid #D2E5EE;
}

.step-dot.active {
    border-color: #126782;
    background: #17BEBB;
}

.step-dot.resolved {
    border-color: #10B981;
    background: #10B981;
}

/* Responsive adjustments */
@media (max-width: 991.98px) {
    .report-hero-card {
        padding: 24px 20px;
    }
    .hero-main-title {
        font-size: 22px;
    }
    .target-selection-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 575.98px) {
    .target-selection-grid {
        grid-template-columns: 1fr;
    }
}
</style>
