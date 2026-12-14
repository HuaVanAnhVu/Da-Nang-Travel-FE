<template>
    <div class="ai-config-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2" style="background-color: #E6F4F8; border: 1px solid rgba(18, 103, 130, 0.22);">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">CORE ENGINE V4.2 - MULTI-OBJECTIVE TIME-WINDOW GA</span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-1 font-24">Cấu Hình Tham Số Thuật Toán AI &amp; Tối Ưu Lộ Trình</h2>
                <p class="text-muted font-13 mb-0" style="max-width: 880px;">
                    Tinh chỉnh siêu tham số giải thuật
                    <span class="fw-bold" style="color: #126782;">Genetic Algorithm (Di Truyền Đa Mục Tiêu)</span> &amp;
                    <span class="fw-bold" style="color: #1D4ED8;">Ma Trận Khoảng Cách Bản Đồ</span> kết hợp dự báo
                    <span class="fw-bold" style="color: #D97706;">Thời Tiết Open-Meteo 16 Ngày</span>, neo khách sạn nghỉ ngơi và kiểm soát ngân sách tổng chuyến đi tại Đà Nẵng.
                </p>
            </div>

            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-1" @click="khoiPhucMacDinh" title="Đặt lại các thông số mặc định chuẩn của hệ thống">
                    <i class="bx bx-revision font-16" style="color: #64748B;"></i>
                    <span>Khôi Phục Mặc Định</span>
                </button>
                <button class="btn btn-pink-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1" @click="luuCauHinh(false)" :disabled="dang_luu">
                    <i class="bx font-16" :class="dang_luu ? 'bx-loader-alt bx-spin' : 'bx-save'"></i>
                    <span>{{ dang_luu ? 'Đang Lưu...' : 'Lưu Cấu Hình Mới' }}</span>
                </button>
            </div>
        </div>

        <!-- Callout Banner -->
        <div class="card border-0 shadow-xs rounded-4 p-3 mb-4" style="background: linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%); border-left: 4px solid #0284C7 !important;">
            <div class="d-flex align-items-start gap-3">
                <div class="rounded-circle d-flex align-items-center justify-content-center bg-white shadow-xs p-2 mt-1">
                    <i class="bx bx-bulb font-22" style="color: #0284C7;"></i>
                </div>
                <div class="flex-grow-1">
                    <div class="fw-bold text-dark font-14 mb-1">
                        Cơ Chế Thuật Toán AI &amp; Ràng Buộc Thực Tế V4.2
                    </div>
                    <div class="row g-2 font-12 text-muted">
                        <div class="col-12 col-md-6">
                            <span class="fw-bold text-dark">• Trọng số Hàm Thích Nghi &amp; Chuẩn hóa Thời tiết:</span> Chấm điểm từ 0–100 trên 5 tiêu chí (<em>Sở thích, Quãng đường, Thời tiết, Ngân sách, Đánh giá</em>). Nếu ngày đi nằm ngoài tầm dự báo Open-Meteo 16 ngày, hệ thống tự động trừ phần trăm Thời tiết chưa có dữ liệu và tái phân bổ đều vào 4 tiêu chí còn lại.
                        </div>
                        <div class="col-12 col-md-6">
                            <span class="fw-bold text-dark">• Lịch trình Trọn Ngày &amp; Ngân sách Tổng:</span> Tự động xếp lịch từ 07:00/07:30 đến 21:30/22:00 theo nhịp độ, neo khách sạn khởi hành/nghỉ trưa/về đêm, ưu tiên Cầu Rồng 21:00 cuối tuần và đảm bảo Tổng chi phí &le; Ngân sách chung.
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 4 KPI Metrics Cards (Cập nhật động theo kết quả mô phỏng thực tế) -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: THỜI GIAN TÍNH TOÁN AI -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">THỜI GIAN TÍNH TOÁN AI</div>
                            <div class="d-flex align-items-baseline gap-2 mt-2">
                                <span class="font-28 fw-bold text-dark">{{ da_chay_mo_phong ? ket_qua_mo_phong.thoi_gian_chay_ms : thoi_gian_giai_tb }}</span>
                                <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">ms</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DBEAFE; width: 42px; height: 42px;">
                            <i class="bx bx-time-five font-20" style="color: #1D4ED8;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 pt-2 border-top">
                        <span class="fw-bold" style="color: #15803D;">{{ da_chay_mo_phong ? `Phiên #DN-SIM-${phien_mo_phong}` : 'Sẵn sàng' }}</span>
                        <span class="text-muted text-truncate">{{ da_chay_mo_phong ? `Chạy ${thong_ke_ga?.so_the_he_da_chay || 0} thế hệ GA` : 'Đợi chạy mô phỏng thực tế' }}</span>
                    </div>
                </div>
            </div>

            <!-- KPI 2: TỐI ƯU QUÃNG ĐƯỜNG -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">CẮT GIẢM QUÃNG ĐƯỜNG</div>
                            <div class="d-flex align-items-baseline gap-2 mt-2">
                                <span class="font-28 fw-bold" style="color: #126782;">{{ tiLeGiamQuangDuongHienThi }}</span>
                                <span v-if="da_chay_mo_phong && thong_ke_ga" class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #DCFCE7; color: #15803D;">
                                    -{{ thong_ke_ga.quang_duong_tiet_kiem_km }} km
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 42px; height: 42px;">
                            <i class="bx bx-transfer-alt font-20" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 pt-2 border-top text-muted">
                        <span v-if="da_chay_mo_phong && thong_ke_ga" class="text-truncate">
                            {{ thong_ke_ga.quang_duong_ban_dau_km }} km &rarr; <strong class="text-dark">{{ thong_ke_ga.quang_duong_toi_uu_km }} km</strong> thực tế
                        </span>
                        <span v-else>Tránh vòng lặp qua cầu &amp; tối ưu đường đi thực tế</span>
                    </div>
                </div>
            </div>

            <!-- KPI 3: FITNESS SCORE -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">ĐIỂM HÀI LÒNG LỘ TRÌNH</div>
                            <div class="d-flex align-items-baseline gap-2 mt-2">
                                <span class="font-28 fw-bold text-dark">{{ da_chay_mo_phong ? ket_qua_mo_phong.diem_thich_nghi : diem_thich_nghi_tb }}</span>
                                <span class="text-muted font-13 fw-normal">/ 100</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; width: 42px; height: 42px;">
                            <i class="bx bx-slider-alt font-20" style="color: #B45309;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 pt-2 border-top text-muted">
                        <i class="bx bxs-heart font-12" style="color: #126782;"></i>
                        <span v-if="da_chay_mo_phong && thong_ke_ga" class="text-truncate">
                            Tăng <strong class="text-success">+{{ thong_ke_ga.cai_thien_phan_tram }}%</strong> so với thế hệ khởi tạo
                        </span>
                        <span v-else>Đạt chuẩn thích ứng thời tiết &amp; ngân sách</span>
                    </div>
                </div>
            </div>

            <!-- KPI 4: MÔ HÌNH AI HIỆN HÀNH -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">MÔ HÌNH AI HIỆN HÀNH</div>
                            <div class="d-flex align-items-baseline gap-2 mt-2">
                                <span class="font-18 fw-bold text-dark">{{ mo_hinh_ai_hien_tai }}</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #17BEBB; width: 42px; height: 42px;">
                            <i class="bx bx-brain font-20" style="color: #172B4D;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 pt-2 border-top flex-wrap">
                        <span class="badge rounded-pill px-2 py-0-5 font-10 fw-bold" style="background-color: #102A43; color: #FFFFFF;">V4.2 THỜI TIẾT + BẢN ĐỒ SỐ</span>
                        <span class="badge rounded-pill px-2 py-0-5 font-10 fw-semibold" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                            {{ da_chay_mo_phong && thong_ke_ga ? thong_ke_ga.chien_luoc_chon_loc : 'Pure PHP GA Engine' }}
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Section 1: 2 Columns - Trọng Số Hàm Thích Nghi & Siêu Tham Số GA -->
        <div class="row g-4 mb-4">
            <!-- Left Column: Trọng Số Hàm Thích Nghi -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-slider-alt font-18" style="color: #126782;"></i>
                                <h5 class="fw-bold text-dark mb-0 font-16">Trọng Số Hàm Thích Nghi (Fitness Function)</h5>
                            </div>
                            <span class="badge rounded-pill font-11 fw-bold px-2 py-1" :style="{ backgroundColor: tongTrongSo === 100 ? '#126782' : '#FFB454', color: tongTrongSo === 100 ? '#FFFFFF' : '#172B4D' }">
                                Tổng cấu hình: {{ tongTrongSo }}%
                            </span>
                        </div>
                        <p class="text-muted font-11 font-monospace mb-3">
                            F(C) = w_p*SởThích + w_d*KhoảngCách + w_w*ThờiTiết + w_c*ChiPhí + w_r*ĐánhGiá
                        </p>

                        <div class="row g-3 align-items-center mb-3">
                            <!-- Donut Chart & Legends -->
                            <div class="col-12 col-md-5 d-flex flex-column align-items-center justify-content-center border-end-md pe-md-3">
                                <div class="position-relative d-flex align-items-center justify-content-center" style="width: 155px; height: 155px;">
                                    <svg viewBox="0 0 100 100" class="donut-chart-svg" style="width: 145px; height: 145px; transform: rotate(-90deg);">
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#E2E8F0" stroke-width="12" />
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#126782" stroke-width="12"
                                            :stroke-dasharray="`${(trongSoTyLeChuanHoa.so_thich / 100) * 238.76} 238.76`"
                                            stroke-dashoffset="0" stroke-linecap="round" />
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#17BEBB" stroke-width="12"
                                            :stroke-dasharray="`${(trongSoTyLeChuanHoa.khoang_cach / 100) * 238.76} 238.76`"
                                            :stroke-dashoffset="`-${(trongSoTyLeChuanHoa.so_thich / 100) * 238.76}`" stroke-linecap="round" />
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#F59E0B" stroke-width="12"
                                            :stroke-dasharray="`${(trongSoTyLeChuanHoa.thoi_tiet / 100) * 238.76} 238.76`"
                                            :stroke-dashoffset="`-${((trongSoTyLeChuanHoa.so_thich + trongSoTyLeChuanHoa.khoang_cach) / 100) * 238.76}`" stroke-linecap="round" />
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#102A43" stroke-width="12"
                                            :stroke-dasharray="`${(trongSoTyLeChuanHoa.chi_phi / 100) * 238.76} 238.76`"
                                            :stroke-dashoffset="`-${((trongSoTyLeChuanHoa.so_thich + trongSoTyLeChuanHoa.khoang_cach + trongSoTyLeChuanHoa.thoi_tiet) / 100) * 238.76}`" stroke-linecap="round" />
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#FFB454" stroke-width="12"
                                            :stroke-dasharray="`${(trongSoTyLeChuanHoa.danh_gia / 100) * 238.76} 238.76`"
                                            :stroke-dashoffset="`-${((trongSoTyLeChuanHoa.so_thich + trongSoTyLeChuanHoa.khoang_cach + trongSoTyLeChuanHoa.thoi_tiet + trongSoTyLeChuanHoa.chi_phi) / 100) * 238.76}`" stroke-linecap="round" />
                                    </svg>
                                    <div class="position-absolute text-center d-flex flex-column align-items-center justify-content-center">
                                        <span class="text-muted font-10 fw-bold text-uppercase">TỔNG CẤU HÌNH</span>
                                        <span class="font-20 fw-bold text-dark lh-1 my-1">{{ tongTrongSo }}%</span>
                                        <span class="font-10 text-muted">{{ tongTrongSo === 100 ? 'Đã cân bằng' : 'Sẽ chuẩn hóa 100%' }}</span>
                                    </div>
                                </div>

                                <div class="mt-3 w-100">
                                    <div class="row g-1 font-11">
                                        <div class="col-6 d-flex align-items-center gap-1">
                                            <span class="legend-dot" style="background-color: #126782;"></span>
                                            <span class="text-muted">Sở thích ({{ trong_so.so_thich }}%)</span>
                                        </div>
                                        <div class="col-6 d-flex align-items-center gap-1">
                                            <span class="legend-dot" style="background-color: #17BEBB;"></span>
                                            <span class="text-muted">Khoảng cách ({{ trong_so.khoang_cach }}%)</span>
                                        </div>
                                        <div class="col-6 d-flex align-items-center gap-1">
                                            <span class="legend-dot" style="background-color: #F59E0B;"></span>
                                            <span class="text-muted">Thời tiết ({{ trong_so.thoi_tiet }}%)</span>
                                        </div>
                                        <div class="col-6 d-flex align-items-center gap-1">
                                            <span class="legend-dot" style="background-color: #102A43;"></span>
                                            <span class="text-muted">Ngân sách ({{ trong_so.chi_phi }}%)</span>
                                        </div>
                                        <div class="col-12 d-flex align-items-center gap-1">
                                            <span class="legend-dot" style="background-color: #FFB454;"></span>
                                            <span class="text-muted">Đánh giá chất lượng ({{ trong_so.danh_gia }}%)</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- 5 Sliders Column -->
                            <div class="col-12 col-md-7 ps-md-2">
                                <div class="mb-2-5">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-heart font-14" style="color: #126782;"></i>
                                            <span>Sở thích du khách (W_preference)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">{{ trong_so.so_thich }}%</span>
                                    </div>
                                    <input type="range" class="form-range range-pink" min="0" max="100" v-model.number="trong_so.so_thich" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">Ưu tiên các điểm đến trùng khớp với danh sách thẻ sở thích du khách đã chọn.</p>
                                </div>

                                <div class="mb-2-5">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-navigation font-14" style="color: #17BEBB;"></i>
                                            <span>Khoảng cách &amp; Bản đồ thực tế (W_distance)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #17BEBB; color: #172B4D;">{{ trong_so.khoang_cach }}%</span>
                                    </div>
                                    <input type="range" class="form-range range-blue" min="0" max="100" v-model.number="trong_so.khoang_cach" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">Truy vấn ma trận khoảng cách thực tế &amp; phạt đường vòng qua cầu sông Hàn.</p>
                                </div>

                                <div class="mb-2-5">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-sun font-14" style="color: #D97706;"></i>
                                            <span>Thích ứng Thời tiết thực địa (W_weather)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">{{ trong_so.thoi_tiet }}%</span>
                                    </div>
                                    <input type="range" class="form-range range-amber" min="0" max="100" v-model.number="trong_so.thoi_tiet" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">Nắng đẹp ưu tiên biển &amp; ngoài trời; Mưa/nắng gắt ưu tiên bảo tàng &amp; ẩm thực có mái che. Tự quy về 0% nếu ngoài tầm dự báo 16 ngày.</p>
                                </div>

                                <div class="mb-2-5">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-wallet font-14" style="color: #102A43;"></i>
                                            <span>Ngân sách tổng chuyến đi (W_cost)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #DBEAFE; color: #1D4ED8;">{{ trong_so.chi_phi }}%</span>
                                    </div>
                                    <input type="range" class="form-range range-purple" min="0" max="100" v-model.number="trong_so.chi_phi" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">Kiểm soát tổng chi phí vé, ăn uống, lưu trú &amp; di chuyển nằm trong ngân sách chung.</p>
                                </div>

                                <div class="mb-1">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-star font-14" style="color: #FFB454;"></i>
                                            <span>Đánh giá &amp; Độ phổ biến (W_rating)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">{{ trong_so.danh_gia }}%</span>
                                    </div>
                                    <input type="range" class="form-range range-rose" min="0" max="100" v-model.number="trong_so.danh_gia" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">Ưu tiên địa điểm có đánh giá thực tế cao từ cộng đồng du khách.</p>
                                </div>
                            </div>
                        </div>

                        <!-- Mini Live Weather Đà Nẵng Info Widget -->
                        <div class="p-2-5 px-3 rounded-3 mb-2" style="background-color: #FFFBEB; border: 1px solid #FDE68A;">
                            <div class="d-flex align-items-center justify-content-between gap-2 flex-wrap">
                                <div class="d-flex align-items-center gap-2">
                                    <span class="font-20">{{ thoi_tiet_hien_tai.emoji || '🌤️' }}</span>
                                    <div>
                                        <span class="fw-bold font-12 text-dark">Dự Báo Khí Tượng Đà Nẵng (Open-Meteo 16 Ngày): </span>
                                        <span class="badge bg-warning text-dark font-11 fw-bold">{{ thoi_tiet_hien_tai.nhiet_do }}°C - {{ thoi_tiet_hien_tai.trang_thai }}</span>
                                    </div>
                                </div>
                                <div class="font-11 text-muted d-flex align-items-center gap-2 flex-wrap">
                                    <span v-if="thoi_tiet_hien_tai.do_am !== undefined">Độ ẩm: {{ thoi_tiet_hien_tai.do_am }}%</span>
                                    <span v-if="thoi_tiet_hien_tai.toc_do_gio">• Gió: {{ thoi_tiet_hien_tai.toc_do_gio }}</span>
                                    <span v-if="thoi_tiet_hien_tai.xac_suat_mua !== undefined && thoi_tiet_hien_tai.xac_suat_mua !== null">• Khả năng mưa: {{ thoi_tiet_hien_tai.xac_suat_mua }}%</span>
                                </div>
                            </div>
                            <div class="font-11 text-secondary mt-1">
                                <i class="bx bx-check-shield text-success me-1"></i>
                                <span>{{ thoi_tiet_hien_tai.khuyen_nghi_ai }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="d-flex flex-wrap justify-content-between align-items-center p-2 px-3 rounded-3 mt-2" style="background-color: #F5FAFC; border: 1px dashed rgba(18, 103, 130, 0.3);">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bx bx-check-double font-16" style="color: #126782;"></i>
                            <span class="font-11 text-dark">Tự động lưu bộ nhớ trình duyệt &amp; đồng bộ DB khi bấm <strong>Lưu Cấu Hình Mới</strong>.</span>
                        </div>
                        <a href="javascript:void(0)" class="font-11 fw-bold text-decoration-underline ms-auto" style="color: #126782;" @click="moModalToanGiai">
                            Xem Công Thức Toán Giải
                        </a>
                    </div>
                </div>
            </div>

            <!-- Right Column: Siêu Tham Số Di Truyền GA -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <div class="d-flex align-items-center gap-2 mb-1">
                            <i class="bx bx-dna font-18" style="color: #126782;"></i>
                            <h5 class="fw-bold text-dark mb-0 font-16">Cấu Hình Giải Thuật Di Truyền AI (Thuần Việt)</h5>
                        </div>
                        <p class="text-muted font-11 mb-3">
                            Mô phỏng quá trình tiến hóa tự nhiên: ghép nối (OX1), đột biến (Swap/Insert/2-Opt) và chọn lọc các lộ trình tối ưu qua từng thế hệ.
                        </p>

                        <div class="d-flex flex-column gap-3 mb-3">
                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom gap-2">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Số lượng lộ trình tạo thử nghiệm ban đầu</div>
                                    <div class="font-11 text-muted">Quy mô quần thể GA (20–150 cá thể, tự giới hạn an toàn cho tốc độ &lt;1s)</div>
                                </div>
                                <div class="d-flex align-items-center bg-light rounded-pill px-3 py-1 border border-secondary-subtle flex-shrink-0">
                                    <input type="number" min="20" max="500" v-model.number="tham_so_ga.quan_the" class="border-0 bg-transparent text-end fw-bold font-13 text-dark" style="width: 55px; outline: none;" @change="luuTrangThaiTam" />
                                    <span class="font-11 text-muted ms-1">lộ trình</span>
                                </div>
                            </div>

                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom gap-2">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Số vòng lặp cải tiến tối đa</div>
                                    <div class="font-11 text-muted">Số thế hệ tiến hóa liên tục trước khi dừng sớm hội tụ</div>
                                </div>
                                <div class="d-flex align-items-center bg-light rounded-pill px-3 py-1 border border-secondary-subtle flex-shrink-0">
                                    <input type="number" min="20" max="1000" v-model.number="tham_so_ga.the_he" class="border-0 bg-transparent text-end fw-bold font-13 text-dark" style="width: 55px; outline: none;" @change="luuTrangThaiTam" />
                                    <span class="font-11 text-muted ms-1">vòng</span>
                                </div>
                            </div>

                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom gap-2">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Tỉ lệ kết hợp ưu điểm giữa các lộ trình (OX1)</div>
                                    <div class="font-11 text-muted">Order Crossover ghép đoạn đường tốt từ 2 lộ trình cha mẹ</div>
                                </div>
                                <div class="d-flex align-items-center gap-2 flex-shrink-0">
                                    <div class="d-flex align-items-center bg-light rounded-pill px-3 py-1 border border-secondary-subtle">
                                        <input type="number" step="0.01" min="0.1" max="1" v-model.number="tham_so_ga.tiLeLaiGhep" class="border-0 bg-transparent text-end fw-bold font-13 text-dark" style="width: 50px; outline: none;" @change="luuTrangThaiTam" />
                                    </div>
                                    <span class="badge rounded-pill font-11 fw-bold px-2 py-1" style="background-color: #E6F4F8; color: #126782;">
                                        {{ Math.round((tham_so_ga.tiLeLaiGhep || 0) * 100) }}%
                                    </span>
                                </div>
                            </div>

                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom gap-2">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Tỉ lệ đổi mới ngẫu nhiên tuyến đường</div>
                                    <div class="font-11 text-muted">Swap / Insert / 2-Opt đảo đoạn để khám phá nhánh tối ưu mới</div>
                                </div>
                                <div class="d-flex align-items-center gap-2 flex-shrink-0">
                                    <div class="d-flex align-items-center bg-light rounded-pill px-3 py-1 border border-secondary-subtle">
                                        <input type="number" step="0.01" min="0.01" max="0.6" v-model.number="tham_so_ga.tiLeDotBien" class="border-0 bg-transparent text-end fw-bold font-13 text-dark" style="width: 50px; outline: none;" @change="luuTrangThaiTam" />
                                    </div>
                                    <span class="badge rounded-pill font-11 fw-bold px-2 py-1" style="background-color: #E6F4F8; color: #126782;">
                                        {{ Math.round((tham_so_ga.tiLeDotBien || 0) * 100) }}%
                                    </span>
                                </div>
                            </div>

                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom gap-2">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Chiến lược chọn lọc phương án tốt nhất</div>
                                    <div class="font-11 text-muted">Phương pháp chọn cá thể bố mẹ cho thế hệ kế tiếp</div>
                                </div>
                                <select v-model="tham_so_ga.chienLuocChonLoc" class="form-select form-select-sm rounded-pill font-12 fw-semibold border-secondary-subtle text-dark" style="width: 225px;" @change="luuTrangThaiTam">
                                    <option value="Tournament Selection">Đấu loại trực tiếp (Tournament)</option>
                                    <option value="Roulette Wheel Selection">Vòng quay may mắn (Roulette)</option>
                                    <option value="Rank-based Selection">Xếp hạng thứ bậc (Rank-based)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="d-flex justify-content-between align-items-center pt-2 gap-2">
                        <div>
                            <div class="font-12 fw-bold text-dark">Bảo toàn lộ trình xuất sắc nhất (Elitism)</div>
                            <div class="font-11 text-muted">Luôn giữ nguyên Top 2 cá thể có điểm Fitness cao nhất qua mỗi thế hệ</div>
                        </div>
                        <button class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all flex-shrink-0"
                            :style="{ backgroundColor: tham_so_ga.bao_toan_tot_nhat ? '#126782' : '#F5F7FA', color: tham_so_ga.bao_toan_tot_nhat ? '#FFFFFF' : '#64748B', border: tham_so_ga.bao_toan_tot_nhat ? '1px solid #126782' : '1px solid #E2E8F0' }"
                            @click="toggleElitism">
                            {{ tham_so_ga.bao_toan_tot_nhat ? 'Bật (Giữ lại Top 2)' : 'Tắt (Không bảo toàn)' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Section 2: Phòng Thí Nghiệm Giả Lập Trực Tiếp (Live Sandbox) -->
        <div class="card border-0 shadow-xs rounded-4 p-4 bg-white mb-4">
            <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                <div class="d-flex align-items-center gap-2">
                    <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 36px; height: 36px;">
                        <i class="bx bx-atom font-20" style="color: #126782;"></i>
                    </div>
                    <div>
                        <h5 class="fw-bold text-dark mb-0 font-16">Phòng Thí Nghiệm Giả Lập Trực Tiếp (Live Sandbox)</h5>
                        <p class="text-muted font-11 mb-0">Kiểm thử toàn diện engine lập lịch trình theo dữ liệu thực tế của du khách tại Đà Nẵng</p>
                    </div>
                </div>
                <div class="d-flex align-items-center gap-2 font-11">
                    <span class="text-muted">Môi trường:</span>
                    <span class="badge rounded-pill font-11 fw-bold px-3 py-1" style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;">
                        MÔ PHỎNG ĐÀ NẴNG LIVE MAP
                    </span>
                </div>
            </div>

            <!-- Profile Input Sandbox Box -->
            <div class="p-3 p-md-4 rounded-4 mb-3" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3 pb-2 border-bottom">
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <i class="bx bx-id-card font-18" style="color: #126782;"></i>
                        <span class="fw-bold text-dark font-14">Hồ Sơ Yêu Cầu Du Khách (Đồng Bộ Engine)</span>
                        <span class="badge rounded-pill font-11" style="background-color: #E6F4F8; color: #126782;">
                            {{ moTaNhomKhach }}
                        </span>
                    </div>
                    <div class="d-flex align-items-center gap-2 flex-wrap justify-content-end">
                        <span v-if="trong_so_db" class="badge rounded-pill font-10 px-2-5 py-1 fw-semibold"
                            :style="coThayDoiChuaLuuDb ? { backgroundColor: '#FEF3C7', color: '#B45309', border: '1px solid #F59E0B' } : { backgroundColor: '#DCFCE7', color: '#15803D', border: '1px solid #86EFAC' }">
                            {{ coThayDoiChuaLuuDb
                                ? '⚠ Đang chạy cấu hình nháp chưa lưu — Bấm Lưu Cấu Hình Mới để đồng bộ sang trang Khách hàng'
                                : '✓ Đang đồng bộ 100% với trang Khách hàng' }}
                        </span>
                        <span class="badge rounded-pill font-11 px-3 py-1" style="background-color: #E6F4F8; color: #126782;">
                            Mã phiên: #DN-SIM-{{ phien_mo_phong }}
                        </span>
                        <button class="btn btn-pink-gradient text-white rounded-pill px-4 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-2"
                            :disabled="dang_mo_phong || !!loiNgayMoPhong" @click="chayMoPhong(false)">
                            <i class="bx font-16" :class="dang_mo_phong ? 'bx-loader-alt bx-spin' : 'bx-rocket'"></i>
                            <span>{{ dang_mo_phong ? 'Đang Tính...' : 'Chạy Mô Phỏng' }}</span>
                        </button>
                    </div>
                </div>

                <!-- Hàng 1: Ngày khởi hành, Ngày kết thúc & Tổng thời gian -->
                <div class="row g-3 mb-3">
                    <div class="col-12 col-md-4">
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">NGÀY KHỞI HÀNH</label>
                        <input type="date" class="form-control form-control-sm bg-white" :class="{ 'is-invalid border-danger': !!loiNgayMoPhong }" v-model="ho_so_mau.ngay_khoi_hanh" @change="onSimDateChange" />
                    </div>
                    <div class="col-12 col-md-4">
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">NGÀY KẾT THÚC</label>
                        <input type="date" class="form-control form-control-sm bg-white" :class="{ 'is-invalid border-danger': !!loiNgayMoPhong }" v-model="ho_so_mau.ngay_ket_thuc" @change="onSimDateChange" />
                    </div>
                    <div class="col-12 col-md-4">
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">TỔNG THỜI GIAN &amp; TẦM DỰ BÁO</label>
                        <div class="form-control form-control-sm text-center fw-bold d-flex align-items-center justify-content-center gap-2"
                            :class="loiNgayMoPhong ? 'bg-danger-subtle text-danger border-danger' : 'bg-white text-dark'">
                            <span>{{ loiNgayMoPhong ? 'Lỗi ngày' : moTaThoiGian }}</span>
                            <span v-if="!loiNgayMoPhong" class="badge rounded-pill font-10"
                                :style="trangThaiTamDuBaoDauVao.badgeStyle">
                                {{ trangThaiTamDuBaoDauVao.label }}
                            </span>
                        </div>
                    </div>
                </div>

                <div v-if="loiNgayMoPhong" class="alert alert-danger py-2 px-3 rounded-3 font-12 fw-semibold mb-3">
                    <i class="bx bx-error-circle me-1"></i>{{ loiNgayMoPhong }}
                </div>

                <!-- Khối chọn Địa điểm muốn đi (Search Dropdown + Live Interactive Map TRƯỚC KHI CHẠY) -->
                <div class="mb-3 p-3 rounded-3 bg-white border">
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 pb-2 border-bottom">
                        <div>
                            <label class="form-label font-11 fw-bold text-dark text-uppercase mb-0 d-flex align-items-center gap-1">
                                <i class="bx bx-map-pin font-16" style="color: #126782;"></i>
                                <span>ĐỊA ĐIỂM MUỐN ĐI TỪ DATABASE &amp; BẢN ĐỒ CHỌN ĐIỂM TRỰC QUAN</span>
                            </label>
                            <div class="font-11 text-muted">
                                Chọn từ ô tìm kiếm bên trái hoặc click trực tiếp ghim địa điểm trên bản đồ OpenFreeMap bên phải để ghim vào lịch trình (khóa chính chuỗi như <code>POI01</code>).
                            </div>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <span class="badge rounded-pill font-11 px-3 py-1 fw-bold" style="background-color: #E6F4F8; color: #126782;">
                                Đã chọn {{ dsMaDiaDiemDaChon.length }} điểm
                            </span>
                            <button v-if="dsMaDiaDiemDaChon.length > 0" type="button"
                                class="btn btn-sm btn-outline-danger rounded-pill px-2-5 py-0-5 font-11 fw-semibold"
                                @click="xoaTatCaDiaDiemDaChon">
                                <i class="bx bx-trash-alt me-1"></i>Xóa hết
                            </button>
                        </div>
                    </div>

                    <div class="row g-3 align-items-stretch">
                        <!-- Left: Searchable POI slots + Selected chips -->
                        <div class="col-12 col-xl-5 d-flex flex-column justify-content-between">
                            <div>
                                <!-- Selected ordered chips -->
                                <div v-if="dsDiaDiemDaChonChiTiet.length > 0" class="mb-2-5 p-2 rounded-3" style="background-color: #F8FAFC; border: 1px dashed #CBD5E1;">
                                    <div class="font-10 fw-bold text-muted text-uppercase mb-1">Thứ tự điểm bắt buộc đang ghim:</div>
                                    <div class="d-flex flex-wrap gap-1-5">
                                        <span v-for="(item, sIdx) in dsDiaDiemDaChonChiTiet" :key="item.ma_dia_diem"
                                            class="badge rounded-pill px-2-5 py-1 font-11 d-inline-flex align-items-center gap-1 cursor-pointer transition-all"
                                            :style="laKhachSanPoi(item) ? { backgroundColor: '#EDE9FE', color: '#6D28D9', border: '1px solid #C4B5FD' } : { backgroundColor: '#E6F4F8', color: '#126782', border: '1px solid #BAE6FD' }"
                                            @click="focusDiaDiemTrenBanDoChon(item)"
                                            title="Click để định vị điểm này trên bản đồ">
                                            <span class="fw-bold">#{{ sIdx + 1 }}</span>
                                            <span class="text-truncate" style="max-width: 150px;">{{ item.ten_dia_diem }}</span>
                                            <span v-if="laKhachSanPoi(item)" class="font-9">(KS)</span>
                                            <i class="bx bx-x font-14 ms-0-5" @click.stop="boChonDiaDiemTheoMa(item.ma_dia_diem)" title="Bỏ chọn"></i>
                                        </span>
                                    </div>
                                </div>

                                <!-- Searchable Slots -->
                                <div class="d-flex flex-column gap-2" style="max-height: 315px; overflow-y: auto; padding-right: 2px;">
                                    <div v-for="(slot, idx) in dsOCoDinhDiem" :key="idx" class="position-relative">
                                        <div class="input-group input-group-sm">
                                            <span class="input-group-text fw-bold font-11"
                                                :style="slot.ma_dia_diem ? { backgroundColor: '#126782', color: '#FFFFFF', borderColor: '#126782' } : { backgroundColor: '#F1F5F9', color: '#0284C7' }">
                                                #{{ idx + 1 }}
                                            </span>
                                            <input
                                                type="text"
                                                class="form-control font-12"
                                                v-model="slot.search"
                                                :placeholder="`Tìm tên, địa chỉ, danh mục (Điểm ${idx + 1})...`"
                                                @focus="slot.open = true"
                                                @input="onSimSlotSearchInput(idx)"
                                                @blur="closeSimSlotDropdownDelayed(idx)"
                                            />
                                            <button v-if="slot.ma_dia_diem || dsOCoDinhDiem.length > 1" type="button"
                                                class="btn btn-outline-secondary"
                                                @click="removeSimPoiSlot(idx)"
                                                title="Xóa điểm này">
                                                <i class="bx bx-x"></i>
                                            </button>
                                        </div>
                                        <div v-if="slot.open" class="sim-poi-dropdown shadow-lg rounded-3 bg-white border mt-1">
                                            <div v-if="filteredSimPoisForSlot(idx).length === 0 && (goiYSlotApi[idx] || []).length === 0" class="p-2 text-muted font-11 text-center">
                                                Không tìm thấy địa điểm phù hợp
                                            </div>
                                            <button
                                                v-for="loc in filteredSimPoisForSlot(idx)"
                                                :key="loc.ma_dia_diem"
                                                type="button"
                                                class="sim-poi-item w-100 text-start border-0 bg-transparent px-3 py-2 d-flex align-items-center justify-content-between gap-2 border-bottom"
                                                @mousedown.prevent="selectSimPoiForSlot(idx, loc)"
                                            >
                                                <div class="min-w-0 flex-grow-1">
                                                    <div class="d-flex align-items-center gap-1 flex-wrap">
                                                        <span class="fw-bold font-12 text-dark text-truncate">{{ loc.ten_dia_diem }}</span>
                                                        <span class="badge rounded-pill font-9 px-1-5"
                                                            :style="laKhachSanPoi(loc) ? { backgroundColor: '#EDE9FE', color: '#6D28D9' } : { backgroundColor: '#E0F2FE', color: '#0369A1' }">
                                                            {{ loc.ten_danh_muc || (laKhachSanPoi(loc) ? 'Khách sạn' : 'Tham quan') }}
                                                        </span>
                                                    </div>
                                                    <div class="font-10 text-muted text-truncate">
                                                        <code>{{ loc.ma_dia_diem }}</code> • {{ loc.dia_chi || 'Đà Nẵng' }}
                                                    </div>
                                                </div>
                                                <span class="font-10 fw-bold text-nowrap" :style="{ color: Number(loc.gia_tham_khao || 0) > 0 ? '#15803D' : '#0284C7' }">
                                                    {{ Number(loc.gia_tham_khao || 0) > 0 ? Number(loc.gia_tham_khao).toLocaleString('vi-VN') + 'đ' : 'Miễn phí' }}
                                                </span>
                                            </button>
                                            <template v-if="(goiYSlotApi[idx] || []).length > 0">
                                                <div class="px-3 py-1 font-9 fw-bold text-uppercase" style="background: #FFFBEB; color: #B45309;">
                                                    🗺️ Gợi ý trực tiếp từ Bản đồ số
                                                </div>
                                                <button
                                                    v-for="extLoc in goiYSlotApi[idx]"
                                                    :key="`slot-ext-${extLoc.ma_dia_diem}`"
                                                    type="button"
                                                    class="sim-poi-item w-100 text-start border-0 bg-transparent px-3 py-2 d-flex align-items-center justify-content-between gap-2 border-bottom"
                                                    @mousedown.prevent="selectSimPoiForSlot(idx, extLoc)"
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
                                <span>Tổng kho POI duyệt: <strong class="text-dark">{{ danh_sach_dia_diem.length }}</strong> điểm</span>
                                <span v-if="soLuongKhachSanDb > 0">Gồm <strong style="color: #6D28D9;">{{ soLuongKhachSanDb }}</strong> khách sạn DM09</span>
                            </div>

                            <!-- Optional Preferred Hotel Selector -->
                            <div class="mt-2 pt-2 border-top">
                                <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">
                                    🏨 Khách sạn lưu trú ưu tiên (Tùy chọn)
                                </label>
                                <select class="form-select form-select-sm font-11 bg-white" v-model="ma_khach_san_chon_thu_cong" @change="tuDongCapNhatGoiY()">
                                    <option :value="null">Để AI tự chọn khách sạn tối ưu theo ngân sách</option>
                                    <option v-for="ks in dsKhachSanDb" :key="ks.ma_dia_diem" :value="ks.ma_dia_diem">
                                        {{ ks.ten_dia_diem }} ({{ formatVnd(ks.gia_tham_khao || 0) }} đ/đêm)
                                    </option>
                                </select>
                            </div>
                        </div>

                        <!-- Right: Live Interactive Map (adminSelectionMap) -->
                        <div class="col-12 col-xl-7 d-flex flex-column">
                            <!-- Live Map Search & Suggestion Bar -->
                            <div class="position-relative mb-2">
                                <div class="input-group input-group-sm">
                                    <span class="input-group-text bg-white border-end-0 text-primary"><i class="bx bx-search-alt"></i></span>
                                    <input
                                        type="text"
                                        v-model="tu_khoa_ban_do_chon"
                                        @input="onNhapTimBanDoChon"
                                        @focus="moDropdownTimBanDo = true"
                                        @blur="dongDropdownTimBanDoTre"
                                        class="form-control font-11 border-start-0"
                                        placeholder="🔍 Tìm địa điểm trong DB hoặc địa chỉ trực tiếp trên bản đồ..."
                                    />
                                    <button v-if="tu_khoa_ban_do_chon" type="button" class="btn btn-outline-secondary"
                                        @click="tu_khoa_ban_do_chon = ''; goiYTimBanDoApi = []; moDropdownTimBanDo = false; veBanDoChonDiem(false)">
                                        <i class="bx bx-x"></i>
                                    </button>
                                    <button type="button" class="btn btn-light border font-10 fw-semibold"
                                        @click="veBanDoChonDiem(true)" title="Phóng vừa tất cả ghim đang hiển thị">
                                        <i class="bx bx-fullscreen"></i> Toàn cảnh
                                    </button>
                                </div>

                                <!-- Two-Section Map Suggestion Dropdown -->
                                <div v-if="moDropdownTimBanDo && tu_khoa_ban_do_chon.trim().length >= 2"
                                    class="position-absolute start-0 end-0 mt-1 bg-white border rounded-3 shadow-lg p-2"
                                    style="z-index: 1250; max-height: 270px; overflow-y: auto;">
                                    <div class="px-2 py-1 font-10 fw-bold text-uppercase d-flex justify-content-between" style="background: #F0F9FF; color: #126782; border-radius: 6px;">
                                        <span>📍 Có trong Hệ thống (DB)</span>
                                        <span>{{ goiYTimBanDoDb.length }}</span>
                                    </div>
                                    <div v-if="goiYTimBanDoDb.length === 0" class="px-2 py-1-5 font-11 text-muted">Không có điểm khớp trong DB.</div>
                                    <button v-for="loc in goiYTimBanDoDb" :key="`mb-db-${loc.ma_dia_diem}`"
                                        type="button"
                                        class="w-100 text-start btn btn-sm btn-light bg-white border-0 border-bottom rounded-0 px-2 py-1-5 d-flex justify-content-between align-items-center gap-2"
                                        @mousedown.prevent="chonGoiYTrenBanDo(loc, 'database')">
                                        <div class="min-w-0 flex-grow-1">
                                            <div class="d-flex align-items-center gap-1 flex-wrap">
                                                <strong class="font-11 text-dark">{{ loc.ten_dia_diem }}</strong>
                                                <code class="font-9 text-muted">{{ loc.ma_dia_diem }}</code>
                                                <span class="badge rounded-pill font-9 px-1-5" style="background: #E0F2FE; color: #0369A1;">{{ loc.ten_danh_muc || 'POI' }}</span>
                                            </div>
                                            <div class="font-10 text-muted text-truncate">{{ loc.dia_chi || 'Đà Nẵng' }}</div>
                                        </div>
                                        <span class="font-10 fw-bold text-success flex-shrink-0">
                                            {{ Number(loc.gia_tham_khao || 0) > 0 ? formatVnd(loc.gia_tham_khao) + 'đ' : 'Miễn phí' }}
                                        </span>
                                    </button>

                                    <div class="px-2 py-1 mt-1 font-10 fw-bold text-uppercase d-flex justify-content-between" style="background: #FFFBEB; color: #B45309; border-radius: 6px;">
                                        <span>🗺️ Gợi ý trực tiếp từ Bản đồ số (Map API)</span>
                                        <span v-if="dangTimBanDoApi">Đang tìm...</span>
                                    </div>
                                    <div v-if="!dangTimBanDoApi && goiYTimBanDoApi.length === 0" class="px-2 py-1-5 font-11 text-muted">Không có thêm gợi ý bản đồ ngoài DB.</div>
                                    <button v-for="ext in goiYTimBanDoApi" :key="`mb-ext-${ext.ma_dia_diem}`"
                                        type="button"
                                        class="w-100 text-start btn btn-sm btn-light bg-white border-0 border-bottom rounded-0 px-2 py-1-5"
                                        @mousedown.prevent="chonGoiYTrenBanDo(ext, 'map_api')">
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
                                    <button type="button" class="btn btn-xs rounded-pill px-2-5 py-1 font-10 fw-bold border"
                                        :class="bo_loc_ban_do_chon === 'all' ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                        @click="datBoLocBanDoChon('all')">
                                        Tất cả ({{ danh_sach_dia_diem.length }})
                                    </button>
                                    <button type="button" class="btn btn-xs rounded-pill px-2-5 py-1 font-10 fw-bold border"
                                        :class="bo_loc_ban_do_chon === 'activity' ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                        @click="datBoLocBanDoChon('activity')">
                                        📍 Tham quan &amp; Ẩm thực ({{ soLuongPoiHoatDongDb }})
                                    </button>
                                    <button type="button" class="btn btn-xs rounded-pill px-2-5 py-1 font-10 fw-bold border"
                                        :class="bo_loc_ban_do_chon === 'hotel' ? 'text-white' : 'bg-white text-dark'"
                                        :style="bo_loc_ban_do_chon === 'hotel' ? { backgroundColor: '#6D28D9', borderColor: '#6D28D9' } : {}"
                                        @click="datBoLocBanDoChon('hotel')">
                                        🏨 Khách sạn DM09 ({{ soLuongKhachSanDb }})
                                    </button>
                                    <button type="button" class="btn btn-xs rounded-pill px-2-5 py-1 font-10 fw-bold border"
                                        :class="bo_loc_ban_do_chon === 'selected' ? 'btn-success text-white border-success' : 'bg-white text-dark'"
                                        @click="datBoLocBanDoChon('selected')">
                                        ✓ Đã chọn ({{ dsMaDiaDiemDaChon.length }})
                                    </button>
                                </div>
                                <div class="bg-light rounded-pill px-2 py-0-5 border font-10 d-flex align-items-center gap-1">
                                    <input id="chkAdminChamDiemMap" type="checkbox" class="form-check-input m-0 cursor-pointer" v-model="cheDoChamDiemTrenBanDo" />
                                    <label for="chkAdminChamDiemMap" class="mb-0 fw-semibold text-dark cursor-pointer">📍 Chấm chọn điểm bất kỳ trên bản đồ</label>
                                </div>
                            </div>

                            <!-- Map Container -->
                            <div class="position-relative rounded-4 overflow-hidden border shadow-xs flex-grow-1" style="height: 310px; min-height: 290px; z-index: 1;">
                                <div id="adminSelectionMap" style="width: 100%; height: 100%;"></div>

                                <!-- Legend Overlay -->
                                <div class="position-absolute bottom-0 start-0 m-2 bg-white bg-opacity-95 rounded-3 px-2-5 py-1-5 shadow-sm border font-10 d-flex flex-wrap align-items-center gap-2" style="z-index: 900;">
                                    <span class="d-inline-flex align-items-center gap-1">
                                        <span style="width: 10px; height: 10px; border-radius: 50%; background: #126782; display: inline-block; border: 1.5px solid #fff; box-shadow: 0 0 0 1px #126782;"></span>
                                        <strong class="text-dark">#N Đã chọn</strong>
                                    </span>
                                    <span class="d-inline-flex align-items-center gap-1">
                                        <span style="width: 10px; height: 10px; border-radius: 50%; background: #0284C7; display: inline-block;"></span>
                                        <span class="text-muted">Tham quan/Ăn uống</span>
                                    </span>
                                    <span class="d-inline-flex align-items-center gap-1">
                                        <span style="width: 10px; height: 10px; border-radius: 50%; background: #7C3AED; display: inline-block;"></span>
                                        <span class="text-muted">Khách sạn DM09</span>
                                    </span>
                                </div>

                                <!-- Direct Click Mode Switch -->
                                <div class="position-absolute top-0 end-0 m-2 bg-white bg-opacity-95 rounded-pill px-2-5 py-1 shadow-sm border font-10 d-flex align-items-center gap-1" style="z-index: 900;">
                                    <input id="chkChonNhanhMap" type="checkbox" class="form-check-input m-0 cursor-pointer" v-model="chon_nhanh_khi_click_map" />
                                    <label for="chkChonNhanhMap" class="mb-0 fw-semibold text-dark cursor-pointer">Click ghim chọn ngay</label>
                                </div>
                            </div>

                            <!-- Focused POI Quick Action Bar -->
                            <div v-if="diem_xem_ban_do" class="mt-2 p-2 px-3 rounded-3 border d-flex flex-wrap align-items-center justify-content-between gap-2" style="background-color: #F0F9FF; border-color: #BAE6FD !important;">
                                <div class="min-w-0 flex-grow-1">
                                    <div class="d-flex align-items-center gap-1-5 flex-wrap">
                                        <span class="badge rounded-pill font-9 px-2"
                                            :style="laKhachSanPoi(diem_xem_ban_do) ? { backgroundColor: '#EDE9FE', color: '#6D28D9' } : { backgroundColor: '#126782', color: '#FFFFFF' }">
                                            {{ diem_xem_ban_do.ten_danh_muc || (laKhachSanPoi(diem_xem_ban_do) ? 'Khách sạn' : 'POI') }}
                                        </span>
                                        <strong class="font-12 text-dark text-truncate">{{ diem_xem_ban_do.ten_dia_diem }}</strong>
                                        <code class="font-10 text-muted">{{ diem_xem_ban_do.ma_dia_diem }}</code>
                                    </div>
                                    <div class="font-10 text-muted text-truncate mt-0-5">
                                        📍 {{ diem_xem_ban_do.dia_chi || 'Đà Nẵng' }}
                                        <span v-if="diem_xem_ban_do.gio_mo_cua"> • ⏰ {{ formatGioNgan(diem_xem_ban_do.gio_mo_cua) }}–{{ formatGioNgan(diem_xem_ban_do.gio_dong_cua) }}</span>
                                        <span> • 💰 {{ Number(diem_xem_ban_do.gia_tham_khao || 0) > 0 ? Number(diem_xem_ban_do.gia_tham_khao).toLocaleString('vi-VN') + 'đ' : 'Miễn phí' }}</span>
                                    </div>
                                </div>
                                <button type="button" class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold flex-shrink-0"
                                    :class="viTriDiaDiemDaChon(diem_xem_ban_do.ma_dia_diem) >= 0 ? 'btn-outline-danger bg-white' : 'btn-pink-gradient text-white'"
                                    @click="toggleDiaDiemChon(diem_xem_ban_do)">
                                    <i class="bx me-1" :class="viTriDiaDiemDaChon(diem_xem_ban_do.ma_dia_diem) >= 0 ? 'bx-minus-circle' : 'bx-plus-circle'"></i>
                                    <span>{{ viTriDiaDiemDaChon(diem_xem_ban_do.ma_dia_diem) >= 0 ? `Bỏ chọn (#${viTriDiaDiemDaChon(diem_xem_ban_do.ma_dia_diem) + 1})` : 'Chọn điểm này' }}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Hàng 2: Đối tượng đi cùng + Phương tiện + Nhịp độ (ONLY 3 levels, NO "X điểm/ngày") -->
                <div class="row g-3 mb-3">
                    <div class="col-12 col-lg-4">
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">SỐ LƯỢNG &amp; THÀNH VIÊN ĐI CÙNG</label>
                        <div class="row g-2">
                            <div v-for="g in dsLoaiNhomMoPhong" :key="g.id" class="col-6 col-sm-3">
                                <button type="button" class="btn w-100 rounded-3 font-11 fw-bold border transition-all d-flex flex-column align-items-center justify-content-center"
                                    style="min-height: 62px; padding: 8px 6px; line-height: 1.25;"
                                    :class="ho_so_mau.thanh_vien === g.id ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                    @click="chonNhomKhachSim(g)">
                                    <i :class="g.icon" class="font-16 mb-1" style="line-height: 1;"></i>
                                    <span class="w-100 text-truncate">{{ g.label }}</span>
                                </button>
                            </div>
                        </div>

                        <!-- Sổ xuống khi chọn Khác -->
                        <div v-if="ho_so_mau.thanh_vien === 'other'" class="mt-2 p-2 rounded-3 bg-white border border-info-subtle">
                            <div class="row g-2 align-items-center">
                                <div class="col-12 col-sm-5">
                                    <select class="form-select form-select-sm font-11 fw-semibold" v-model="ho_so_mau.loai_nhom_khac" @change="onSimOtherSubtypeChange">
                                        <option value="family_kids">Gia đình có con nhỏ</option>
                                        <option value="large_group">Nhóm người / Đoàn riêng</option>
                                    </select>
                                </div>
                                <div class="col-6 col-sm-3">
                                    <div class="input-group input-group-sm">
                                        <button type="button" class="btn btn-light border px-1" @click="giamNguoiLon">-</button>
                                        <input type="number" min="1" max="50" class="form-control text-center fw-bold px-1 font-11" v-model.number="ho_so_mau.so_nguoi_lon" @input="onPeopleInputChange" title="Người lớn" />
                                        <button type="button" class="btn btn-light border px-1" @click="tangNguoiLon">+</button>
                                    </div>
                                </div>
                                <div class="col-6 col-sm-4">
                                    <div class="input-group input-group-sm">
                                        <span class="input-group-text bg-light font-10 px-1">TE</span>
                                        <button type="button" class="btn btn-light border px-1" @click="giamTreEm">-</button>
                                        <input type="number" min="0" max="30" class="form-control text-center fw-bold px-1 font-11" v-model.number="ho_so_mau.so_tre_em" @input="onPeopleInputChange" title="Trẻ em" />
                                        <button type="button" class="btn btn-light border px-1" @click="tangTreEm">+</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-lg-3">
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">PHƯƠNG TIỆN DI CHUYỂN</label>
                        <div class="row g-2">
                            <div v-for="t in dsPhuongTienMoPhong" :key="t.id" class="col-4">
                                <button type="button" class="btn w-100 rounded-3 font-11 fw-bold border transition-all d-flex flex-column align-items-center justify-content-center"
                                    style="min-height: 62px; padding: 8px 4px; line-height: 1.25;"
                                    :class="ho_so_mau.phuong_tien === t.id ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                    @click="ho_so_mau.phuong_tien = t.id; tuDongCapNhatGoiY()">
                                    <i :class="t.icon" class="font-16 mb-1" style="line-height: 1;"></i>
                                    <span class="w-100 text-truncate">{{ t.title }}</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Nhịp độ tham quan (CHỈ 3 mức: Thong thả, Vừa phải, Dày đặc; giải thích qua khung giờ & nghỉ trưa) -->
                    <div class="col-12 col-lg-5">
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">NHỊP ĐỘ THAM QUAN (KHUNG GIỜ &amp; ĐỆM NGHỈ NGƠI)</label>
                        <div class="row g-2">
                            <div v-for="p in dsNhipDoMoPhong" :key="p.id" class="col-4">
                                <button type="button" class="btn w-100 rounded-3 font-11 fw-bold border transition-all d-flex flex-column align-items-center justify-content-center text-center"
                                    style="min-height: 62px; padding: 6px 6px; line-height: 1.2;"
                                    :class="ho_so_mau.nhip_do === p.id ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                    @click="ho_so_mau.nhip_do = p.id; tuDongCapNhatGoiY()">
                                    <span class="font-12">{{ p.name }}</span>
                                    <span class="font-9 opacity-90 mt-0-5">{{ p.timeWindow }}</span>
                                    <span class="font-9 opacity-75">{{ p.restSummary }}</span>
                                </button>
                            </div>
                        </div>
                        <div v-if="nhipDoDangChonObj" class="mt-1-5 px-2-5 py-1 rounded-2 bg-white border font-10 text-muted">
                            <i class="bx bx-time-five text-primary me-1"></i>
                            <strong class="text-dark">{{ nhipDoDangChonObj.name }}:</strong> {{ nhipDoDangChonObj.description }}
                        </div>
                    </div>
                </div>

                <!-- Hàng 3: Ngân sách chung cho cả chuyến đi (1.000.000đ - 50.000.000đ + Direct Numeric Input) -->
                <div class="mb-3 p-3 rounded-3 bg-white border">
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                        <div>
                            <label class="form-label font-11 fw-bold text-dark text-uppercase mb-0">
                                NGÂN SÁCH CHUNG CHO CẢ CHUYẾN ĐI
                            </label>
                            <div class="font-10 text-muted">
                                Tổng hạn mức cho {{ ho_so_mau.so_nguoi_lon + ho_so_mau.so_tre_em }} người trong {{ ho_so_mau.so_ngay }} ngày (Vé tham quan + Ăn uống + Lưu trú + Di chuyển)
                            </div>
                        </div>
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <div class="input-group input-group-sm" style="width: 195px;">
                                <span class="input-group-text bg-light fw-bold font-11">VNĐ</span>
                                <input type="number" min="100000" max="200000000" step="100000"
                                    class="form-control fw-bold text-end font-13"
                                    :value="ho_so_mau.ngan_sach_so"
                                    @input="onBudgetNumericInput($event)"
                                    placeholder="VD: 5000000" />
                            </div>
                            <span class="badge rounded-pill font-12 fw-bold px-3 py-1-5" style="background-color: #E6F4F8; color: #126782;">
                                {{ formatVnd(ho_so_mau.ngan_sach_so) }} đ
                            </span>
                        </div>
                    </div>
                    <div class="sim-slider-wrap position-relative my-2 pb-4">
                        <input type="range" min="1000000" max="50000000" step="500000"
                            class="sim-budget-slider w-100"
                            :value="nganSachSliderGiaTri"
                            @input="onBudgetSliderInput($event)"
                            :style="{ background: mauNenThanhNganSach }"
                        />
                        <div class="sim-notch-marks">
                            <div v-for="muc in danh_sach_ngan_sach_mau" :key="muc.gia"
                                class="sim-notch-item"
                                :class="{ 'active': Number(ho_so_mau.ngan_sach_so) >= muc.gia, 'current': Number(ho_so_mau.ngan_sach_so) === muc.gia }"
                                :style="{ left: ((muc.gia - 1000000) / 49000000 * 100) + '%' }"
                                @click="chonMucNganSachNhanh(muc.gia)">
                                <div class="sim-notch-pin"></div>
                                <span class="sim-notch-label">{{ muc.nhan }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Hàng 4: Thẻ sở thích từ Database -->
                <div class="pt-2 border-top">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <span class="font-11 fw-bold text-dark">Chọn Thẻ Sở Thích Từ Database ({{ ho_so_mau.the_hoat_dong.length }}/{{ danh_sach_the_he_thong.length }} đã chọn):</span>
                        <div class="d-flex align-items-center gap-2">
                            <button type="button" class="btn btn-link btn-sm p-0 font-11 fw-semibold text-decoration-none" style="color: #126782;" @click="moModalChonThe">
                                <i class="bx bx-list-check me-1"></i>Mở danh sách chi tiết
                            </button>
                            <button v-if="ho_so_mau.the_hoat_dong.length > 0" type="button" class="btn btn-link btn-sm p-0 font-11 text-muted text-decoration-none" @click="ho_so_mau.the_hoat_dong = []; tuDongCapNhatGoiY()">
                                Bỏ chọn tất cả
                            </button>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <button v-for="(tag, idx) in danh_sach_the_he_thong" :key="tag.ma_the || idx"
                            type="button"
                            class="btn btn-sm rounded-pill font-11 fw-semibold px-3 py-1 d-inline-flex align-items-center gap-1 transition-all"
                            :style="daChonThe(tag) ? { backgroundColor: '#126782', color: '#FFFFFF', border: '1px solid #126782' } : { backgroundColor: '#FFFFFF', color: '#334155', border: '1px solid #CBD5E1' }"
                            @click="toggleChonThe(tag)">
                            <span>#{{ tag.ten_the }}</span>
                            <i class="bx font-14" :class="daChonThe(tag) ? 'bx-check-circle' : 'bx-plus'"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- ================= SIMULATION RESULT OUTPUT ================= -->
            <template v-if="da_chay_mo_phong">
                <!-- Result Summary Banner -->
                <div class="p-3 rounded-4 mb-3 d-flex flex-wrap justify-content-between align-items-center gap-3"
                    style="background: linear-gradient(135deg, #102A43 0%, #172B4D 100%); border: 1px solid #102A43;">
                    <div class="d-flex align-items-start gap-2">
                        <div class="rounded-circle d-flex align-items-center justify-content-center mt-1"
                            style="background-color: #17BEBB; width: 24px; height: 24px; min-width: 24px;">
                            <i class="bx bx-check font-16" style="color: #172B4D;"></i>
                        </div>
                        <div>
                            <div class="d-flex align-items-center gap-2 flex-wrap">
                                <span class="fw-bold font-14" style="color: #FFFFFF;">Hội Tụ Tối Ưu Toàn Cục Thành Công!</span>
                                <span class="badge rounded-pill font-10 px-2 py-0-5" style="background-color: #17BEBB; color: #172B4D;">{{ ket_qua_mo_phong.thoi_gian_chay_ms }}ms</span>
                                <span class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #FEF3C7; color: #92400E;">
                                    {{ thoi_tiet_hien_tai.emoji || '🌤️' }} {{ thoi_tiet_hien_tai.trang_thai }}
                                </span>
                                <span v-if="ket_qua_mo_phong.trong_ngan_sach" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #DCFCE7; color: #15803D;">
                                    ✓ Trong ngân sách
                                </span>
                                <span v-else class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #FFB454; color: #172B4D;">
                                    ⚠ Vượt ngân sách
                                </span>
                                <span v-if="thong_ke_ga?.co_su_kien_cau_rong" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #F97316; color: #FFFFFF;">
                                    🔥 Đã neo Cầu Rồng 21:00 cuối tuần
                                </span>
                            </div>
                            <p class="font-11 mb-0 mt-0-5" style="color: #CBD5E1;">
                                {{ ket_qua_mo_phong.so_ngay || ho_so_mau.so_ngay }} ngày ({{ ket_qua_mo_phong.so_dem }} đêm, {{ ket_qua_mo_phong.so_phong }} phòng) •
                                {{ ket_qua_mo_phong.so_diem_dung }} chặng timeline • Tổng quãng đường {{ ket_qua_mo_phong.tong_quang_duong_km }} km
                                <span v-if="thong_ke_ga"> (tiết kiệm {{ thong_ke_ga.quang_duong_tiet_kiem_km }} km so với lộ trình khởi tạo)</span>.
                            </p>
                        </div>
                    </div>

                    <div class="d-flex align-items-center gap-4 ms-auto">
                        <div>
                            <div class="font-10 fw-bold text-uppercase" style="color: #94A3B8;">ĐIỂM THÍCH NGHI AI:</div>
                            <div class="font-20 fw-bold" style="color: #FFB454;">{{ ket_qua_mo_phong.diem_thich_nghi }} / 100</div>
                        </div>
                        <div class="border-start ps-3" style="border-color: rgba(255, 255, 255, 0.2) !important;">
                            <div class="font-10 fw-bold text-uppercase" style="color: #94A3B8;">TỔNG CHI PHÍ CHUYẾN ĐI:</div>
                            <div class="font-20 fw-bold" style="color: #FFFFFF;">{{ ket_qua_mo_phong.tong_chi_phi_dinh_dang }} đ</div>
                        </div>
                    </div>
                </div>

                <!-- Panel Phân Tích Thời Tiết & Tái Phân Bổ Trọng Số Động (phan_tich_thoi_tiet) -->
                <div v-if="phan_tich_thoi_tiet" class="p-3 rounded-4 border mb-3"
                    :style="phan_tich_thoi_tiet.so_ngay_co_du_bao < phan_tich_thoi_tiet.so_ngay_tong ? 'background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 35%, #FFFFFF 100%); border-color: #FDE68A !important;' : 'background: linear-gradient(135deg, #F0F9FF 0%, #FFFFFF 100%); border-color: #BAE6FD !important;'">
                    <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <i class="bx bx-cloud-lightning font-18" :style="{ color: phan_tich_thoi_tiet.so_ngay_co_du_bao > 0 ? '#D97706' : '#64748B' }"></i>
                            <span class="fw-bold font-13 text-dark">Phân Tích Dự Báo Thời Tiết Open-Meteo 16 Ngày &amp; Chuẩn Hóa Trọng Số</span>
                            <span class="badge rounded-pill font-10 px-2-5 py-1 fw-bold"
                                :style="phan_tich_thoi_tiet.so_ngay_co_du_bao === phan_tich_thoi_tiet.so_ngay_tong
                                    ? { backgroundColor: '#DCFCE7', color: '#15803D' }
                                    : (phan_tich_thoi_tiet.so_ngay_co_du_bao > 0
                                        ? { backgroundColor: '#FEF3C7', color: '#B45309' }
                                        : { backgroundColor: '#E2E8F0', color: '#334155' })">
                                Có dự báo thực tế: {{ phan_tich_thoi_tiet.so_ngay_co_du_bao }}/{{ phan_tich_thoi_tiet.so_ngay_tong }} ngày ({{ phan_tich_thoi_tiet.ty_le_phu_du_bao }}%)
                            </span>
                        </div>
                        <span v-if="phan_tich_thoi_tiet.so_ngay_co_du_bao < phan_tich_thoi_tiet.so_ngay_tong"
                            class="badge rounded-pill font-10 px-2-5 py-1 fw-bold" style="background-color: #D97706; color: #FFFFFF;">
                            Đã tái phân bổ {{ phanTramThoiTietDaChuyen }}% trọng số thời tiết
                        </span>
                    </div>

                    <p class="font-11 text-dark mb-2">{{ phan_tich_thoi_tiet.tom_tat }}</p>

                    <!-- So sánh Trọng số cấu hình vs Trọng số áp dụng thực tế -->
                    <div class="p-2-5 rounded-3 bg-white border mb-2-5">
                        <div class="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-1">
                            <span class="font-11 fw-bold text-dark">
                                So Sánh Trọng Số Cấu Hình vs Trọng Số Áp Dụng Thực Tế
                            </span>
                            <span class="font-10 text-muted">
                                {{ phan_tich_thoi_tiet.so_ngay_co_du_bao < phan_tich_thoi_tiet.so_ngay_tong
                                    ? 'Phần trọng số Thời tiết ngoài tầm dự báo đã được chia tỷ lệ thuận sang 4 tiêu chí còn lại (tổng = 100%)'
                                    : 'Áp dụng nguyên vẹn 100% trọng số đã cấu hình' }}
                            </span>
                        </div>
                        <div class="row g-2">
                            <div v-for="wItem in danhSachSoSanhTrongSo" :key="wItem.key" class="col-6 col-md">
                                <div class="p-2 rounded-3 border h-100"
                                    :style="wItem.key === 'thoi_tiet' && wItem.delta < 0
                                        ? 'background-color: #FFFBEB; border-color: #F59E0B !important;'
                                        : (wItem.delta > 0 ? 'background-color: #F0FDF4; border-color: #86EFAC !important;' : 'background-color: #F8FAFC;')">
                                    <div class="font-10 fw-bold text-muted text-truncate">{{ wItem.label }}</div>
                                    <div class="d-flex align-items-baseline gap-1 mt-1 flex-wrap">
                                        <span class="font-11 text-muted text-decoration-line-through" v-if="Math.abs(wItem.delta) >= 0.05">{{ wItem.cfg }}%</span>
                                        <span class="font-13 fw-bold text-dark">{{ wItem.eff }}%</span>
                                        <span v-if="wItem.delta > 0.05" class="badge font-9 px-1" style="background-color: #DCFCE7; color: #15803D;">+{{ wItem.delta.toFixed(1) }}%</span>
                                        <span v-else-if="wItem.delta < -0.05" class="badge font-9 px-1" style="background-color: #FEE2E2; color: #B91C1C;">{{ wItem.delta.toFixed(1) }}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Per-day Weather Summary Chips -->
                    <div v-if="phan_tich_thoi_tiet.chi_tiet_tung_ngay && Object.keys(phan_tich_thoi_tiet.chi_tiet_tung_ngay).length" class="d-flex flex-wrap gap-2">
                        <div v-for="(dw, dIdx) in Object.values(phan_tich_thoi_tiet.chi_tiet_tung_ngay)" :key="dw.ngay || dIdx"
                            class="px-2-5 py-1-5 rounded-3 border bg-white d-flex align-items-center gap-2 font-11 shadow-xs">
                            <span class="font-16">{{ dw.emoji || '📅' }}</span>
                            <div>
                                <div class="fw-bold text-dark">
                                    Ngày {{ dIdx + 1 }} ({{ formatNgayNgan(dw.ngay) }})
                                </div>
                                <div v-if="dw.co_du_bao" class="font-10 text-muted">
                                    {{ dw.trang_thai }} •
                                    <strong>{{ Math.round(dw.temperature_2m_min ?? 24) }}–{{ Math.round(dw.temperature_2m_max ?? 30) }}°C</strong>
                                    • Mưa {{ dw.precipitation_probability_max ?? 0 }}%
                                </div>
                                <div v-else class="font-10" style="color: #B45309;">
                                    {{ dw.nguon || 'Ngoài tầm dự báo 16 ngày' }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Preference Weight Analysis Panel (phan_tich_so_thich) -->
                <div v-if="phan_tich_so_thich" class="p-3 rounded-4 bg-white border shadow-xs mb-3">
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <i class="bx bx-slider-alt font-18" style="color: #126782;"></i>
                            <span class="fw-bold font-13 text-dark">Phân Tích Trọng Số Sở Thích &amp; Độ Khớp Thẻ</span>
                            <span class="badge rounded-pill font-10 px-2-5 py-1 fw-bold" style="background-color: #E6F4F8; color: #126782;">
                                w_so_thich hiệu dụng: {{ wSoThichHieuDungPct }}%
                            </span>
                        </div>
                        <div class="d-flex align-items-center gap-2 flex-wrap font-11">
                            <span class="badge rounded-pill px-2-5 py-1 fw-bold" style="background-color: #DCFCE7; color: #15803D;">
                                Khớp sở thích: {{ phan_tich_so_thich.ty_le_khop_so_thich_pct ?? 0 }}%
                                <span v-if="phan_tich_so_thich.so_diem_hoat_dong !== undefined">
                                    ({{ phan_tich_so_thich.so_diem_khop_so_thich ?? 0 }}/{{ phan_tich_so_thich.so_diem_hoat_dong }} điểm)
                                </span>
                            </span>
                            <span class="badge rounded-pill px-2-5 py-1 fw-bold" style="background-color: #FEF3C7; color: #B45309;">
                                Điểm sở thích TB: {{ phan_tich_so_thich.diem_so_thich_trung_binh ?? 0 }}/100
                            </span>
                        </div>
                    </div>

                    <div v-if="danhSachChiTietTheSoThich.length > 0" class="d-flex flex-wrap align-items-center gap-1-5">
                        <span class="font-10 fw-bold text-muted text-uppercase me-1">Chi tiết từng thẻ:</span>
                        <span v-for="(tagInfo, tIdx) in danhSachChiTietTheSoThich" :key="tagInfo.ten_the || tIdx"
                            class="badge rounded-pill font-10 px-2-5 py-1 fw-semibold border d-inline-flex align-items-center gap-1"
                            :style="tagInfo.so_diem_khop > 0
                                ? { backgroundColor: '#F0FDF4', color: '#15803D', borderColor: '#86EFAC' }
                                : { backgroundColor: '#F8FAFC', color: '#475569', borderColor: '#CBD5E1' }">
                            <span>#{{ tagInfo.ten_the }}</span>
                            <span class="opacity-75">({{ tagInfo.trong_so_pct }}%)</span>
                            <span class="fw-bold">• {{ tagInfo.so_diem_khop }} điểm khớp</span>
                        </span>
                    </div>
                    <div v-else class="font-11 text-muted">
                        Chưa chọn thẻ sở thích cụ thể (AI cân bằng đều các nhóm trải nghiệm nổi bật).
                    </div>
                </div>

                <!-- Seasonal Suitability Analysis Panel (phan_tich_mua) -->
                <div v-if="phan_tich_mua" class="p-3 rounded-4 border shadow-xs mb-3"
                    :style="styleNenMuaDuLich(phan_tich_mua.ma_mua_chinh)">
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <span class="font-18">{{ phan_tich_mua.emoji_mua || '🌤️' }}</span>
                            <span class="fw-bold font-13 text-dark">Phân Tích Thích Ứng Theo Mùa: {{ phan_tich_mua.ten_mua_chinh }}</span>
                            <span v-if="phan_tich_mua.dai_nhiet_do_tb" class="badge rounded-pill font-10 px-2-5 py-1 fw-bold bg-white border text-dark">
                                🌡️ {{ phan_tich_mua.dai_nhiet_do_tb }}
                            </span>
                            <span class="badge rounded-pill font-10 px-2-5 py-1 fw-bold" style="background-color: #CCFBF1; color: #0F766E;">
                                w_mua hiệu dụng: {{ phan_tich_mua.trong_so_mua_hieu_dung_pct ?? 0 }}%
                            </span>
                        </div>
                        <div class="d-flex align-items-center gap-2 flex-wrap font-11">
                            <span class="badge rounded-pill px-2-5 py-1 fw-bold" style="background-color: #DCFCE7; color: #15803D;">
                                Hợp mùa: {{ phan_tich_mua.ty_le_diem_hop_mua_pct ?? 0 }}%
                            </span>
                            <span class="badge rounded-pill px-2-5 py-1 fw-bold" style="background-color: #E0F2FE; color: #0369A1;">
                                Điểm mùa TB: {{ phan_tich_mua.diem_phu_hop_mua_trung_binh ?? 0 }}/100
                            </span>
                        </div>
                    </div>

                    <p v-if="phan_tich_mua.dac_trung_mua" class="font-11 text-dark mb-2">
                        {{ phan_tich_mua.dac_trung_mua }}
                    </p>

                    <div v-if="Array.isArray(phan_tich_mua.di_dau_hop_nhat) && phan_tich_mua.di_dau_hop_nhat.length > 0"
                        class="d-flex flex-wrap align-items-center gap-1-5 mb-1-5">
                        <span class="font-10 fw-bold text-success text-uppercase me-1">Đi đâu hợp mùa này:</span>
                        <span v-for="(item, idx) in phan_tich_mua.di_dau_hop_nhat" :key="`h-${idx}`"
                            class="badge rounded-pill font-10 px-2-5 py-1 fw-semibold border"
                            style="background-color: #DCFCE7; color: #15803D; border-color: #86EFAC !important;">
                            ✓ {{ item }}
                        </span>
                    </div>

                    <div v-if="Array.isArray(phan_tich_mua.nen_han_che) && phan_tich_mua.nen_han_che.length > 0"
                        class="d-flex flex-wrap align-items-center gap-1-5 mb-2">
                        <span class="font-10 fw-bold text-uppercase me-1" style="color: #B45309;">Nên hạn chế:</span>
                        <span v-for="(item, idx) in phan_tich_mua.nen_han_che" :key="`c-${idx}`"
                            class="badge rounded-pill font-10 px-2-5 py-1 fw-semibold border"
                            style="background-color: #FEF3C7; color: #92400E; border-color: #FDE68A !important;">
                            ⚠ {{ item }}
                        </span>
                    </div>

                    <div v-if="phan_tich_mua.loi_khuyen_mua" class="p-2 rounded-3 bg-white border font-11 text-secondary">
                        <strong style="color: #0F766E;">💡 Khuyến nghị theo mùa:</strong> {{ phan_tich_mua.loi_khuyen_mua }}
                    </div>
                </div>

                <!-- Strict Cost Breakdown & Contingency Reserve Row -->
                <div v-if="chi_tiet_chi_phi" class="row g-3 mb-4">
                    <div class="col-12 col-xl-8">
                        <div class="p-3 rounded-4 bg-white border shadow-xs h-100">
                            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                                <div class="d-flex align-items-center gap-2">
                                    <i class="bx bx-receipt font-18" style="color: #126782;"></i>
                                    <span class="fw-bold font-13 text-dark">Bảng Dự Toán Chi Phí Nghiêm Ngặt Toàn Chuyến Đi</span>
                                </div>
                                <span class="badge rounded-pill font-11 px-3 py-1 fw-bold"
                                    :style="chi_tiet_chi_phi.trong_ngan_sach ? { backgroundColor: '#DCFCE7', color: '#15803D' } : { backgroundColor: '#FEE2E2', color: '#B91C1C' }">
                                    {{ chi_tiet_chi_phi.trong_ngan_sach
                                        ? `✓ Trong ngân sách (còn dư ${formatVnd(chi_tiet_chi_phi.chenh_lech_ngan_sach)} đ)`
                                        : `⚠ Vượt ${formatVnd(Math.abs(chi_tiet_chi_phi.chenh_lech_ngan_sach))} đ` }}
                                </span>
                            </div>

                            <div class="row g-2 mb-2">
                                <div class="col-6 col-md-3">
                                    <div class="p-2 rounded-3 bg-light border h-100">
                                        <div class="font-10 text-muted fw-semibold">Vé tham quan</div>
                                        <div class="font-13 fw-bold text-dark mt-0-5">{{ formatVnd(chi_tiet_chi_phi.chi_phi_ve) }} đ</div>
                                    </div>
                                </div>
                                <div class="col-6 col-md-3">
                                    <div class="p-2 rounded-3 bg-light border h-100">
                                        <div class="font-10 text-muted fw-semibold">Ăn uống</div>
                                        <div class="font-13 fw-bold text-dark mt-0-5">{{ formatVnd(chi_tiet_chi_phi.chi_phi_an_uong) }} đ</div>
                                    </div>
                                </div>
                                <div class="col-6 col-md-3">
                                    <div class="p-2 rounded-3 bg-light border h-100">
                                        <div class="font-10 text-muted fw-semibold">Lưu trú ({{ chi_tiet_chi_phi.so_dem }}Đ × {{ chi_tiet_chi_phi.so_phong }}P)</div>
                                        <div class="font-13 fw-bold text-dark mt-0-5">{{ formatVnd(chi_tiet_chi_phi.chi_phi_luu_tru) }} đ</div>
                                    </div>
                                </div>
                                <div class="col-6 col-md-3">
                                    <div class="p-2 rounded-3 bg-light border h-100">
                                        <div class="font-10 text-muted fw-semibold">Di chuyển ({{ hoSoPhuongTienNhan }})</div>
                                        <div class="font-13 fw-bold text-dark mt-0-5">{{ formatVnd(chi_tiet_chi_phi.chi_phi_di_chuyen) }} đ</div>
                                    </div>
                                </div>
                            </div>

                            <div class="d-flex flex-wrap justify-content-between align-items-center pt-2 border-top gap-2 font-12">
                                <div class="d-flex flex-wrap align-items-center gap-2">
                                    <div>
                                        <span class="text-muted">Tổng chi phí chuyến đi: </span>
                                        <strong class="font-15" :style="{ color: chi_tiet_chi_phi.trong_ngan_sach ? '#126782' : '#B91C1C' }">
                                            {{ chi_tiet_chi_phi.tong_chi_phi_format }} đ
                                        </strong>
                                        <span class="text-muted ms-1">/ Ngân sách chung {{ formatVnd(chi_tiet_chi_phi.ngan_sach) }} đ</span>
                                    </div>
                                    <span class="badge rounded-pill font-10 px-2 py-0-5 fw-bold"
                                        :style="chi_tiet_chi_phi.trong_ngan_sach ? { backgroundColor: '#E6F4F8', color: '#126782' } : { backgroundColor: '#FEE2E2', color: '#B91C1C' }">
                                        Sử dụng {{ tyLeSuDungNganSach }}% ngân sách
                                    </span>
                                </div>
                                <span v-if="chi_tiet_chi_phi.don_gia_khach_san > 0" class="font-11 text-muted">
                                    Đơn giá phòng: {{ formatVnd(chi_tiet_chi_phi.don_gia_khach_san) }} đ/đêm
                                </span>
                            </div>

                            <div class="progress mt-2" style="height: 6px; background-color: #E2E8F0;">
                                <div class="progress-bar rounded-pill"
                                    :style="{ width: Math.min(100, Math.max(0, tyLeSuDungNganSach)) + '%', backgroundColor: chi_tiet_chi_phi.trong_ngan_sach ? '#126782' : '#DC2626' }">
                                </div>
                            </div>

                            <div v-if="chi_tiet_chi_phi.canh_bao_ngan_sach" class="alert alert-warning py-2 px-3 rounded-3 font-11 fw-semibold mt-2 mb-0">
                                <i class="bx bx-error me-1"></i>{{ chi_tiet_chi_phi.canh_bao_ngan_sach }}
                            </div>
                        </div>
                    </div>

                    <!-- Highlighted Contingency Reserve Box -->
                    <div class="col-12 col-xl-4">
                        <div class="p-3 rounded-4 border shadow-xs h-100 d-flex flex-column justify-content-between"
                            style="background: linear-gradient(135deg, #ECFDF5 0%, #F0FDF4 100%); border: 1.5px solid #86EFAC !important;">
                            <div>
                                <div class="d-flex align-items-center justify-content-between gap-2 mb-1">
                                    <span class="badge rounded-pill font-10 px-2-5 py-1 fw-bold" style="background-color: #15803D; color: #FFFFFF;">
                                        <i class="bx bx-shield-quarter me-1"></i>TIỀN DỰ PHÒNG ĐỀ XUẤT THÊM
                                    </span>
                                    <span class="font-10 fw-bold text-success">Tối đa 1.000.000 đ</span>
                                </div>
                                <div class="d-flex align-items-baseline justify-content-between gap-2 mt-2 flex-wrap">
                                    <div class="font-24 fw-bold" style="color: #15803D;">
                                        {{ chi_tiet_chi_phi.tien_du_phong_format }} đ
                                    </div>
                                    <span class="badge rounded-pill font-10 px-2 py-0-5 fw-semibold bg-white border text-dark">
                                        Ngân sách chính: {{ tyLeSuDungNganSach }}%
                                    </span>
                                </div>
                            </div>
                            <p class="font-11 text-muted mb-0 mt-2">
                                Khoản dự phòng phát sinh (~10% tổng chi phí, luôn chặn trần &le; 1.000.000 đ) tách riêng khỏi ngân sách chính để dự trù gửi xe, nước uống &amp; tình huống đột xuất.
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Lower Split: Left (Hotel Shortlist + Day-by-Day Timeline + GA Stats) & Right (OpenFreeMap Route) -->
                <div class="row g-4">
                    <!-- Left Column: Accommodation + Day-by-Day Timeline -->
                    <div class="col-12 col-lg-7">
                        <!-- Thẻ Gợi Ý Chỗ Nghỉ Ngơi & Shortlist 3–5 Khách Sạn -->
                        <div v-if="khach_san_goi_y" class="card border-0 rounded-4 shadow-sm mb-3 overflow-hidden" style="background: linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 100%); border: 1.5px solid #DDD6FE !important;">
                            <div class="p-3">
                                <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                                    <div class="d-flex align-items-center gap-2 flex-wrap">
                                        <span class="badge rounded-pill px-2-5 py-1 font-11 fw-bold d-flex align-items-center gap-1 shadow-xs" style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%); color: #FFFFFF;">
                                            <i class="bx bxs-hotel font-14"></i> CHỖ NGHỈ NEO TRONG LỊCH TRÌNH
                                        </span>
                                        <span class="badge rounded-pill px-2 py-0-5 font-10 fw-semibold" style="background-color: #EDE9FE; color: #6D28D9;">
                                            Tương thích AI: {{ khach_san_goi_y.fitness_score }}%
                                        </span>
                                        <span v-if="ma_khach_san_chon_thu_cong" class="badge rounded-pill px-2 py-0-5 font-10 fw-semibold bg-white border" style="color: #6D28D9;">
                                            Đang chọn thủ công
                                        </span>
                                    </div>
                                    <button v-if="ma_khach_san_chon_thu_cong" type="button"
                                        class="btn btn-xs btn-outline-secondary bg-white rounded-pill px-2-5 py-0-5 font-10 fw-semibold"
                                        @click="tuDongChonLaiKhachSan">
                                        <i class="bx bx-reset me-1"></i>Để AI tự chọn lại
                                    </button>
                                </div>

                                <!-- Active Hotel Details -->
                                <div class="d-flex flex-column flex-sm-row gap-3 align-items-stretch mb-3">
                                    <div class="position-relative flex-shrink-0" style="width: 120px; height: 95px;">
                                        <img :src="khach_san_goi_y.hinh_anh" alt="Khách sạn" class="w-100 h-100 object-fit-cover rounded-3 border" />
                                        <span class="position-absolute bottom-0 start-0 m-1 badge bg-dark bg-opacity-75 text-warning font-10 px-1-5 py-0-5 rounded">
                                            ⭐ {{ khach_san_goi_y.avg_rating }}/5
                                        </span>
                                    </div>
                                    <div class="flex-grow-1 min-w-0 d-flex flex-column justify-content-between">
                                        <div>
                                            <div class="fw-bold font-13 text-dark text-truncate mb-0-5" :title="khach_san_goi_y.ten_khach_san">
                                                {{ khach_san_goi_y.ten_khach_san }}
                                            </div>
                                            <div class="font-11 text-muted text-truncate mb-1">
                                                <i class="bx bx-map-pin" style="color: #6D28D9;"></i> {{ khach_san_goi_y.dia_chi }}
                                            </div>
                                            <div class="d-flex flex-wrap align-items-center gap-1-5 mb-1-5">
                                                <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #E0F2FE; color: #0284C7;">
                                                    Cách cụm tham quan: ~{{ khach_san_goi_y.khoang_cach_km }} km
                                                </span>
                                                <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #DCFCE7; color: #15803D;">
                                                    {{ khach_san_goi_y.gia_phong_format }}/đêm
                                                </span>
                                                <span v-if="khach_san_goi_y.so_dem > 0" class="badge rounded-pill font-10 fw-bold px-2 py-0-5" style="background-color: #EDE9FE; color: #6D28D9;">
                                                    {{ khach_san_goi_y.so_dem }} đêm × {{ khach_san_goi_y.so_phong }} phòng = {{ khach_san_goi_y.tong_chi_phi_luu_tru_format }}
                                                </span>
                                            </div>
                                            <div class="font-11 text-secondary p-1-5 rounded-2 bg-white bg-opacity-75 border border-purple-subtle mb-2">
                                                <strong style="color: #6D28D9;">💡 Lý do AI neo:</strong> {{ khach_san_goi_y.ly_do_goi_y }}
                                            </div>
                                        </div>
                                        <div class="d-flex align-items-center gap-2 flex-wrap">
                                            <button class="btn btn-sm btn-outline-secondary bg-white rounded-pill px-2-5 py-1 font-11 fw-semibold d-flex align-items-center gap-1 shadow-xs" @click="xemViTriKhachSanTrenMap">
                                                <i class="bx bx-current-location" style="color: #6D28D9;"></i>
                                                <span>Xem Vị Trí Trên Map</span>
                                            </button>
                                            <a v-if="khach_san_goi_y.link_dat_phong" :href="khach_san_goi_y.link_dat_phong" target="_blank" rel="noopener noreferrer" class="btn btn-sm text-white rounded-pill px-3 py-1 font-11 fw-bold d-flex align-items-center gap-1 shadow-xs text-decoration-none" style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);">
                                                <i class="bx bx-link-external"></i>
                                                <span>Đặt Phòng Trực Tiếp</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <!-- Shortlist 3-5 Nearby Accommodations (Click để tính lại toàn bộ lộ trình & chi phí) -->
                                <div v-if="ds_khach_san_goi_y && ds_khach_san_goi_y.length > 1" class="pt-2 border-top" style="border-color: #DDD6FE !important;">
                                    <div class="d-flex justify-content-between align-items-center mb-1-5">
                                        <span class="font-11 fw-bold" style="color: #5B21B6;">
                                            <i class="bx bx-building-house me-1"></i>Đề xuất {{ ds_khach_san_goi_y.length }} chỗ nghỉ gần cụm tham quan (Click để chạy lại lộ trình theo KS mới):
                                        </span>
                                    </div>
                                    <div class="row g-2">
                                        <div v-for="ks in ds_khach_san_goi_y" :key="ks.ma_dia_diem" class="col-12 col-md-6">
                                            <div
                                                class="w-100 text-start p-2 rounded-3 border transition-all d-flex flex-column gap-1 h-100"
                                                :style="ks.ma_dia_diem === khach_san_goi_y.ma_dia_diem
                                                    ? 'background-color: #EDE9FE; border-color: #7C3AED !important;'
                                                    : 'background-color: #FFFFFF; border-color: #E2E8F0;'">
                                                <div class="d-flex justify-content-between align-items-center gap-1">
                                                    <strong class="font-11 text-truncate" :style="{ color: ks.ma_dia_diem === khach_san_goi_y.ma_dia_diem ? '#5B21B6' : '#1E293B' }">
                                                        {{ ks.ten_khach_san }}
                                                    </strong>
                                                    <span v-if="ks.ma_dia_diem === khach_san_goi_y.ma_dia_diem" class="badge font-9 px-1-5 flex-shrink-0" style="background-color: #6D28D9; color: #FFFFFF;">Đang dùng</span>
                                                </div>
                                                <div class="d-flex justify-content-between align-items-center font-10 text-muted">
                                                    <span>~{{ ks.khoang_cach_km }} km • ⭐ {{ ks.avg_rating }}</span>
                                                    <span class="fw-bold" :style="{ color: ks.vua_ngan_sach ? '#15803D' : '#B45309' }">
                                                        {{ ks.gia_phong_format }}/đêm
                                                    </span>
                                                </div>
                                                <div class="d-flex align-items-center justify-content-between gap-1 mt-auto pt-1">
                                                    <button v-if="ks.ma_dia_diem !== khach_san_goi_y.ma_dia_diem"
                                                        type="button"
                                                        class="btn btn-xs rounded-pill px-2 py-0-5 font-10 fw-bold border-0 text-white"
                                                        style="background-color: #6D28D9;"
                                                        :disabled="dang_mo_phong"
                                                        @click="chonKhachSanKhac(ks)">
                                                        Đổi KS này
                                                    </button>
                                                    <span v-else class="font-10 fw-semibold" style="color: #6D28D9;">Đang neo lộ trình</span>
                                                    <a v-if="ks.link_dat_phong"
                                                        :href="ks.link_dat_phong"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        class="btn btn-xs rounded-pill px-2 py-0-5 font-10 fw-bold text-white text-decoration-none d-inline-flex align-items-center gap-1"
                                                        style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);">
                                                        <i class="bx bx-link-external"></i>
                                                        <span>Đặt phòng</span>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Day-by-Day Full Timeline Header + Tabs -->
                        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                            <span class="font-11 fw-bold text-muted text-uppercase tracking-wider">
                                LỊCH TRÌNH CHI TIẾT TỪNG NGÀY (07:00/07:30 &rarr; 21:30/22:00)
                            </span>
                            <span class="badge rounded-pill font-11 fw-bold px-2-5 py-1" style="background-color: #E6F4F8; color: #126782;">
                                {{ ds_diem_dung_mo_phong.length }} chặng toàn chuyến
                            </span>
                        </div>

                        <!-- Day Filter Tabs -->
                        <div v-if="lich_trinh_chi_tiet && lich_trinh_chi_tiet.length > 0" class="d-flex align-items-center gap-1-5 flex-wrap mb-3">
                            <button type="button"
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold border"
                                :class="ngay_tab_chon === 'all' ? 'btn-pink-gradient text-white' : 'bg-white text-dark'"
                                @click="chonNgayTab('all')">
                                Tất cả các ngày ({{ lich_trinh_chi_tiet.length }})
                            </button>
                            <button v-for="day in lich_trinh_chi_tiet" :key="day.ngay_thu_may"
                                type="button"
                                class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold border d-inline-flex align-items-center gap-1"
                                :class="ngay_tab_chon === day.ngay_thu_may ? 'btn-pink-gradient text-white' : 'bg-white text-dark'"
                                @click="chonNgayTab(day.ngay_thu_may)">
                                <span>{{ day.ngay }} ({{ formatNgayNgan(day.ngay_thuc_te) }})</span>
                                <span v-if="day.co_su_kien_cau_rong" title="Cầu Rồng phun lửa 21:00">🔥</span>
                            </button>
                        </div>

                        <!-- Loading / Empty -->
                        <div v-if="dang_mo_phong" class="text-center py-4 bg-light rounded-4 border border-secondary-subtle">
                            <div class="spinner-border text-primary spinner-border-sm mb-2" role="status"></div>
                            <div class="font-12 fw-semibold text-dark">Thuật toán AI đang tối ưu lại lịch trình &amp; ngân sách...</div>
                            <div class="font-10 text-muted">Đang chạy GA Đa Mục Tiêu + Thời tiết Open-Meteo + Neo Khách sạn</div>
                        </div>

                        <div v-else-if="cacNgayHienThi.length === 0 && ds_diem_dung_mo_phong.length === 0" class="text-center py-4 bg-light rounded-4 border border-secondary-subtle">
                            <i class="bx bx-map-pin font-24 text-muted mb-1"></i>
                            <div class="font-12 fw-semibold text-dark">Không tìm thấy địa điểm phù hợp trong Database</div>
                            <div class="font-10 text-muted">Vui lòng thử điều chỉnh ngân sách hoặc chọn thêm địa điểm khác</div>
                        </div>

                        <!-- Day Cards with Full Timeline Items -->
                        <div v-else class="d-flex flex-column gap-3">
                            <div v-for="day in cacNgayHienThi" :key="day.ngay_thu_may" class="rounded-4 border bg-white shadow-xs overflow-hidden">
                                <!-- Day Card Header -->
                                <div class="p-2-5 px-3 border-bottom d-flex flex-wrap justify-content-between align-items-center gap-2"
                                    :style="day.co_su_kien_cau_rong ? 'background: linear-gradient(135deg, #FFF7ED 0%, #FFFBEB 100%);' : 'background-color: #F8FAFC;'">
                                    <div>
                                        <div class="d-flex align-items-center gap-2 flex-wrap">
                                            <span class="fw-bold font-13 text-dark">
                                                {{ day.ngay }} — {{ day.thu_trong_tuan }} ({{ formatNgayNgan(day.ngay_thuc_te) }})
                                            </span>
                                            <span class="badge rounded-pill font-10 px-2 py-0-5 fw-semibold" style="background-color: #E6F4F8; color: #126782;">
                                                ⏰ {{ day.gio_bat_dau_ngay }} – {{ day.gio_ket_thuc_ngay }}
                                            </span>
                                            <span v-if="day.co_su_kien_cau_rong" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #EA580C; color: #FFFFFF;">
                                                🔥 Cầu Rồng phun lửa 21:00
                                            </span>
                                        </div>
                                        <div class="font-10 text-muted mt-0-5 d-flex flex-wrap gap-2">
                                            <span>🛣️ {{ day.tong_km }} km (~{{ day.tong_phut_di_chuyen }} phút di chuyển)</span>
                                            <span v-if="day.chi_phi_ngay !== undefined">• 💰 Chi phí ngày: {{ formatVnd(day.chi_phi_ngay) }} đ</span>
                                        </div>
                                    </div>

                                    <!-- Day Weather Badge -->
                                    <div v-if="day.thoi_tiet" class="badge rounded-pill font-10 px-2-5 py-1 fw-semibold border"
                                        :style="day.thoi_tiet.co_du_bao ? { backgroundColor: '#FEF3C7', color: '#92400E', borderColor: '#FDE68A' } : { backgroundColor: '#F1F5F9', color: '#475569', borderColor: '#CBD5E1' }">
                                        {{ day.thoi_tiet.emoji || '📅' }}
                                        {{ day.thoi_tiet.co_du_bao
                                            ? `${day.thoi_tiet.trang_thai} (${Math.round(day.thoi_tiet.temperature_2m_min ?? 24)}–${Math.round(day.thoi_tiet.temperature_2m_max ?? 30)}°C)`
                                            : 'Ngoài tầm dự báo 16 ngày' }}
                                    </div>
                                </div>

                                <!-- Timeline Stops inside Day -->
                                <div class="p-2-5 d-flex flex-column gap-2">
                                    <div v-for="stop in day.stops" :key="stop.buoc"
                                        class="p-2-5 px-3 rounded-3 border stop-item-card transition-all cursor-pointer"
                                        :class="{ 'active-stop': id_diem_dung_chon === stop.buoc }"
                                        :style="styleTheDiemDung(stop)"
                                        @click="chonDiemDung(stop)">
                                        <!-- Transit Info Bar from previous stop -->
                                        <div v-if="Number(stop.khoang_cach_km || 0) > 0 || Number(stop.thoi_gian_di_chuyen_phut || 0) > 0"
                                            class="font-10 text-muted mb-1 d-flex align-items-center gap-1">
                                            <i class="bx bx-right-arrow-alt text-primary"></i>
                                            <span>Di chuyển từ chặng trước: <strong class="text-dark">{{ stop.khoang_cach_km }} km</strong> (~{{ stop.thoi_gian_di_chuyen_phut }} phút)</span>
                                        </div>

                                        <div class="d-flex align-items-start justify-content-between gap-2">
                                            <div class="d-flex align-items-start gap-2-5 min-w-0 flex-grow-1">
                                                <!-- Step Circle Badge -->
                                                <div class="step-circle rounded-circle d-flex align-items-center justify-content-center fw-bold font-11 mt-0-5 flex-shrink-0"
                                                    :style="{ backgroundColor: mauHuyHieuDiemDung(stop), color: '#FFFFFF' }">
                                                    {{ stop.la_diem_nghi_khach_san ? '🏨' : (stop.la_su_kien_cau_rong ? '🔥' : stop.buoc) }}
                                                </div>

                                                <div class="min-w-0 flex-grow-1">
                                                    <div class="d-flex align-items-center gap-1-5 flex-wrap">
                                                        <span class="fw-bold text-dark font-13">{{ stop.ten_dia_diem }}</span>
                                                        <span class="badge rounded-pill font-9 px-2 py-0-5 fw-bold" :style="badgeLoaiDiemDung(stop).style">
                                                            {{ badgeLoaiDiemDung(stop).label }}
                                                        </span>
                                                        <span v-if="stop.loai_bua_an" class="badge rounded-pill font-9 px-2 py-0-5 fw-bold" :style="styleBadgeBuaAn(stop.loai_bua_an)">
                                                            {{ stop.badge_bua_an || nhanMacDinhBuaAn(stop.loai_bua_an) }}
                                                        </span>
                                                        <span v-if="stop.khop_mua_label" class="badge rounded-pill font-9 px-2 py-0-5 fw-bold border" style="background-color: #F0FDFA; color: #0F766E; border-color: #99F6E4 !important;">
                                                            {{ stop.khop_mua_label }}
                                                        </span>
                                                        <span v-if="stop.duoc_chon_thu_cong" class="badge rounded-pill font-9 px-2 py-0-5 fw-bold" style="background-color: #126782; color: #FFFFFF;">
                                                            ★ Điểm bạn chọn
                                                        </span>
                                                        <span v-if="stop.badge_su_kien" class="badge rounded-pill font-9 px-2 py-0-5 fw-bold" style="background-color: #EA580C; color: #FFFFFF;">
                                                            {{ stop.badge_su_kien }}
                                                        </span>
                                                    </div>

                                                    <div class="font-11 text-muted mt-0-5">
                                                        <span v-if="stop.khop_the" class="fw-semibold" style="color: #126782;">{{ stop.khop_the }} • </span>
                                                        <span>{{ stop.mo_ta_vi_tri || stop.mo_ta || stop.dia_chi }}</span>
                                                    </div>

                                                    <div v-if="theKhopNguoiDungList(stop).length > 0" class="d-flex flex-wrap align-items-center gap-1 mt-1">
                                                        <span v-for="(tagTxt, tIdx) in theKhopNguoiDungList(stop)" :key="tIdx"
                                                            class="badge rounded-pill font-9 px-2 py-0-5 fw-semibold border"
                                                            style="background-color: #E6F4F8; color: #126782; border-color: #BAE6FD !important;">
                                                            #{{ tagTxt }}
                                                        </span>
                                                    </div>

                                                    <div class="d-flex flex-wrap align-items-center gap-2 mt-1 font-10">
                                                        <span :style="styleChiPhiStop(stop)">
                                                            💰 {{ hienThiChiPhiStop(stop) }}
                                                        </span>
                                                        <a v-if="stop.link_dat_phong"
                                                            :href="stop.link_dat_phong"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            @click.stop
                                                            class="badge rounded-pill font-9 px-2 py-0-5 fw-bold text-white text-decoration-none d-inline-flex align-items-center gap-1"
                                                            style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);">
                                                            <i class="bx bx-link-external"></i>
                                                            <span>Đặt phòng</span>
                                                        </a>
                                                        <span v-if="stop.avg_rating" class="text-warning fw-semibold">⭐ {{ stop.avg_rating }}/5</span>
                                                        <span v-if="!stop.la_diem_nghi_khach_san && !stop.la_diem_nghi_tai_cho && stop.fitness_score" class="text-muted">
                                                            Fitness điểm: <strong>{{ stop.fitness_score }}</strong>
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <!-- Exact Time Window Badge -->
                                            <div class="text-end flex-shrink-0">
                                                <span class="badge rounded-pill font-11 fw-bold px-2-5 py-1 text-dark bg-white border">
                                                    {{ stop.gio_bat_dau && stop.gio_ket_thuc ? `${stop.gio_bat_dau} - ${stop.gio_ket_thuc}` : stop.khung_gio }}
                                                </span>
                                                <div class="font-9 text-muted mt-0-5">Bước #{{ stop.buoc }}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column: OpenFreeMap Route + GA Convergence & Sub-scores -->
                    <div class="col-12 col-lg-5 d-flex flex-column gap-3">
                        <div>
                            <div class="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
                                <span class="font-11 fw-bold text-muted text-uppercase tracking-wider">
                                    BẢN ĐỒ TUYẾN TỐI ƯU ({{ ngay_tab_chon === 'all' ? 'TOÀN BỘ CHUYẾN' : `NGÀY ${ngay_tab_chon}` }})
                                </span>
                                <span class="font-11 fw-bold d-flex align-items-center gap-1" style="color: #126782;">
                                    <span class="pulse-dot-blue"></span> Valhalla ({{ costingValhalla }})
                                </span>
                            </div>

                            <div class="position-relative rounded-4 overflow-hidden border shadow-xs map-wrapper" style="height: 480px; min-height: 420px; z-index: 1;">
                                <div id="aiRouteOsmMap" style="width: 100%; height: 100%;"></div>

                                <div class="position-absolute top-0 start-50 translate-middle-x mt-2" style="z-index: 1000;">
                                    <div class="bg-white rounded-pill px-3 py-1 shadow-sm border d-flex align-items-center gap-1">
                                        <i class="bx bx-map-pin font-14" style="color: #126782;"></i>
                                        <span class="font-11 fw-semibold text-dark text-nowrap">
                                            {{ diemDangHienThiTrenBanDo.length }} điểm dừng ({{ hoSoPhuongTienNhan }})
                                        </span>
                                    </div>
                                </div>

                                <button class="position-absolute top-0 end-0 m-2 btn btn-light btn-sm rounded-circle shadow-sm border p-0 d-flex align-items-center justify-content-center"
                                    style="width: 32px; height: 32px; z-index: 1000;" title="Về trung tâm toàn cảnh lộ trình" @click="veTrungTamAiMap">
                                    <i class="bx bx-current-location font-16" style="color: #126782;"></i>
                                </button>

                                <div class="position-absolute bottom-0 start-0 end-0 m-2" style="z-index: 1000;">
                                    <div class="bg-white rounded-4 p-2 px-3 shadow-md border d-flex align-items-center justify-content-between gap-2">
                                        <div class="d-flex align-items-center gap-2">
                                            <div class="rounded-circle d-flex align-items-center justify-content-center fw-bold font-10"
                                                style="background: #102A43; color: #FFFFFF; width: 28px; height: 28px; min-width: 28px;">
                                                AI
                                            </div>
                                            <div>
                                                <div class="fw-bold text-dark font-12 lh-1 mb-0-5">Đường đi thực tế theo bản đồ</div>
                                                <div class="font-10 text-muted lh-1">Valhalla {{ costingValhalla }} • Men theo cầu sông Hàn</div>
                                            </div>
                                        </div>
                                        <button class="btn btn-sm btn-pink-gradient text-white rounded-pill px-3 py-1 font-11 fw-bold text-nowrap d-flex align-items-center gap-1 shadow-xs"
                                            @click="moModalOsm" title="Xem chi tiết lộ trình kết hợp dự báo thời tiết Đà Nẵng">
                                            <i class="bx bx-map-pin font-14"></i>
                                            <span>Phóng To &amp; Chi Tiết Chặng</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- GA Convergence & Sub-scores Card (thong_ke_ga & debug.sub_scores) -->
                        <div v-if="thong_ke_ga" class="p-3 rounded-4 bg-white border shadow-xs">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <div class="d-flex align-items-center gap-1-5 font-12 fw-bold text-dark">
                                    <i class="bx bx-line-chart font-16" style="color: #126782;"></i>
                                    <span>Thống Kê Hội Tụ Giải Thuật Di Truyền (GA)</span>
                                </div>
                                <span class="badge rounded-pill font-10 px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">
                                    {{ thong_ke_ga.so_the_he_da_chay }} / {{ thong_ke_ga.the_he_cau_hinh }} thế hệ
                                </span>
                            </div>

                            <div class="row g-2 font-11 mb-2-5">
                                <div class="col-6">
                                    <div class="p-2 rounded-3 bg-light border">
                                        <div class="font-10 text-muted">Fitness khởi tạo &rarr; Tối ưu</div>
                                        <div class="fw-bold text-dark">
                                            {{ thong_ke_ga.fitness_ban_dau }} &rarr; <span class="text-success">{{ thong_ke_ga.fitness_tot_nhat }}</span>
                                            <span class="font-10 text-success ms-1">(+{{ thong_ke_ga.cai_thien_phan_tram }}%)</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="p-2 rounded-3 bg-light border">
                                        <div class="font-10 text-muted">Quãng đường giảm</div>
                                        <div class="fw-bold text-dark">
                                            {{ thong_ke_ga.quang_duong_ban_dau_km }} &rarr; <span style="color: #126782;">{{ thong_ke_ga.quang_duong_toi_uu_km }} km</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="p-2 rounded-3 bg-light border">
                                        <div class="font-10 text-muted">Điểm bắt buộc đã xếp</div>
                                        <div class="fw-bold text-dark">
                                            {{ thong_ke_ga.so_diem_bat_buoc_da_xep }} / {{ thong_ke_ga.so_diem_bat_buoc }} điểm
                                        </div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="p-2 rounded-3 bg-light border">
                                        <div class="font-10 text-muted">Tham số GA thực thi</div>
                                        <div class="fw-bold text-dark text-truncate" :title="thong_ke_ga.chien_luoc_chon_loc">
                                            N={{ thong_ke_ga.quan_the }} • OX1 {{ Math.round(thong_ke_ga.ti_le_lai_ghep * 100) }}% • Elitism {{ thong_ke_ga.elitism ? 'On' : 'Off' }}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Convergence Sparkline -->
                            <div v-if="duongHoiTuSvgPoints" class="p-2 rounded-3 bg-light border mb-2-5">
                                <div class="d-flex justify-content-between font-10 text-muted mb-1">
                                    <span>Đường cong hội tụ Fitness qua thế hệ</span>
                                    <span>Max: {{ thong_ke_ga.fitness_tot_nhat }}</span>
                                </div>
                                <svg viewBox="0 0 240 46" class="w-100" style="height: 46px;">
                                    <polyline fill="none" stroke="#126782" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" :points="duongHoiTuSvgPoints" />
                                </svg>
                            </div>

                            <!-- 5 Sub-scores breakdown -->
                            <div v-if="sub_scores_debug" class="d-flex flex-column gap-1-5 font-10">
                                <div class="fw-bold text-muted text-uppercase">Điểm thành phần lộ trình (Sub-scores):</div>
                                <div v-for="sc in danhSachSubScores" :key="sc.key" class="d-flex align-items-center gap-2">
                                    <span class="text-muted" style="width: 82px;">{{ sc.label }}</span>
                                    <div class="progress flex-grow-1" style="height: 6px;">
                                        <div class="progress-bar rounded-pill" :style="{ width: Math.min(100, Math.max(0, sc.value)) + '%', backgroundColor: sc.color }"></div>
                                    </div>
                                    <strong class="text-dark" style="width: 34px; text-align: right;">{{ sc.value }}</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>

            <!-- Empty state before first run -->
            <div v-else class="text-center py-5 px-3 rounded-4 border bg-white mt-2">
                <div class="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style="width: 56px; height: 56px; background-color: #E6F4F8; color: #126782;">
                    <i class="bx bx-flask font-28"></i>
                </div>
                <h6 class="fw-bold text-dark mb-1">Phòng Thí Nghiệm Đang Chờ Chạy Mô Phỏng</h6>
                <p class="text-muted font-12 mb-3 mx-auto" style="max-width: 520px;">
                    Chọn các điểm muốn đi trên bản đồ tương tác hoặc từ ô tìm kiếm, thiết lập ngày đi, nhịp độ, ngân sách chung và bấm <strong>Chạy Mô Phỏng</strong> để xem lịch trình trọn ngày &amp; bảng dự toán chi tiết.
                </p>
                <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 py-2 font-12 fw-bold shadow-sm d-inline-flex align-items-center gap-1"
                    :disabled="dang_mo_phong || !!loiNgayMoPhong" @click="chayMoPhong(false)">
                    <i class="bx bx-play-circle font-16"></i>
                    <span>Chạy Mô Phỏng Ngay</span>
                </button>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- 1. Modal: CHỌN THẺ SỞ THÍCH TỪ DATABASE -->
        <div v-if="hien_modal_chon_the" class="modal-backdrop-custom d-flex align-items-center justify-content-center">
            <div class="modal-dialog-custom bg-white rounded-4 shadow-lg p-4" style="max-width: 680px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 36px; height: 36px;">
                            <i class="bx bx-purchase-tag-alt font-20" style="color: #126782;"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chọn Thẻ Sở Thích Du Khách Từ Cơ Sở Dữ Liệu</h5>
                            <p class="text-muted font-11 mb-0">Hệ thống AI dùng danh sách thẻ này để tính điểm tương đồng sở thích P(C)</p>
                        </div>
                    </div>
                    <button class="btn btn-light btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
                        style="width: 28px; height: 28px;" @click="hien_modal_chon_the = false">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <div class="tag-selector-container mb-3 p-2 rounded-3" style="max-height: 380px; overflow-y: auto; background-color: #F8FAFC;">
                    <div class="row g-2">
                        <div v-for="tag in danh_sach_the_he_thong" :key="tag.ma_the" class="col-12 col-sm-6">
                            <div class="tag-pick-card p-2-5 rounded-3 border d-flex align-items-start gap-2 cursor-pointer transition-all"
                                :class="{ 'tag-pick-active': daChonThe(tag) }"
                                @click="toggleChonThe(tag)">
                                <div class="tag-pick-checkbox mt-0-5">
                                    <i class="bx" :class="daChonThe(tag) ? 'bx-check-circle text-primary font-18' : 'bx-circle text-muted font-18'"></i>
                                </div>
                                <div class="flex-grow-1">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <span class="fw-bold font-12" :class="daChonThe(tag) ? 'text-primary' : 'text-dark'">#{{ tag.ten_the }}</span>
                                        <span class="badge rounded-pill font-10 px-2 py-0-5" :style="badgeNhomThe(tag.nhom_the)">{{ tag.nhom_the }}</span>
                                    </div>
                                    <p class="font-11 text-muted mb-0 mt-0-5">{{ tag.mo_ta }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Đã chọn: <strong class="text-primary">{{ ho_so_mau.the_hoat_dong.length }} thẻ</strong></span>
                    <button class="btn btn-pink-gradient text-white rounded-pill px-4 py-2 font-12 fw-bold" @click="hien_modal_chon_the = false">
                        Áp Dụng Thẻ Đã Chọn
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. Modal: Chi Tiết Toán Giải & Hàm Mục Tiêu -->
        <div v-if="hien_modal_toan_giai" class="modal-backdrop-custom d-flex align-items-center justify-content-center">
            <div class="modal-dialog-custom bg-white rounded-4 shadow-lg p-4" style="max-width: 680px; width: 90%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 36px; height: 36px;">
                            <i class="bx bx-math font-20" style="color: #126782;"></i>
                        </div>
                        <h5 class="fw-bold text-dark mb-0 font-16">Công Thức Hàm Thích Nghi (Fitness Function V4.2)</h5>
                    </div>
                    <button class="btn btn-light btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
                        style="width: 28px; height: 28px;" @click="hien_modal_toan_giai = false">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <div class="p-3 rounded-3 mb-3 font-monospace font-12" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                    <div class="fw-bold text-dark mb-2">Hàm Mục Tiêu Tối Ưu Đa Tiêu Chí Có Chuẩn Hóa Thời Tiết Động:</div>
                    <div class="fw-bold mb-1" style="color: #126782;">
                        Maximize F(C) = w_p*P(C) + w_d*D(C) + w_w_eff*W(C) + w_c*C_cost(C) + w_r*R(C) - Penalty
                    </div>
                    <div class="text-muted font-11">
                        w_w_eff = w_w * (số_ngày_có_dự_báo / tổng_số_ngày); phần dư (w_w - w_w_eff) phân bổ tỷ lệ thuận cho (w_p, w_d, w_c, w_r) để tổng luôn = 100%.
                    </div>
                </div>

                <div class="font-12 text-muted mb-3">
                    <p class="mb-2"><strong>1. P(C) - Preference Score ({{ trong_so.so_thich }}%):</strong> Đối khớp thẻ sở thích du khách với thẻ và mô tả của từng địa điểm.</p>
                    <p class="mb-2"><strong>2. D(C) - Distance &amp; Route Score ({{ trong_so.khoang_cach }}%):</strong> Truy vấn <code>ma_tran_khoang_cachs</code> kết hợp Haversine qua các cầu sông Hàn.</p>
                    <p class="mb-2"><strong>3. W(C) - Weather Adaptation Score ({{ trong_so.thoi_tiet }}%):</strong> Dự báo Open-Meteo 16 ngày theo từng ngày &amp; từng buổi (sáng/trưa/chiều/tối).</p>
                    <p class="mb-2"><strong>4. C_cost(C) - Total Budget Score ({{ trong_so.chi_phi }}%):</strong> Đảm bảo tổng vé + ăn uống + lưu trú + di chuyển &le; ngân sách chung.</p>
                    <p class="mb-0"><strong>5. R(C) - Rating &amp; Popularity ({{ trong_so.danh_gia }}%):</strong> Điểm đánh giá thực tế cộng đồng.</p>
                </div>

                <div class="d-flex justify-content-end pt-2">
                    <button class="btn btn-pink-gradient text-white rounded-pill px-4 py-2 font-12 fw-bold" @click="hien_modal_toan_giai = false">
                        Đã Hiểu
                    </button>
                </div>
            </div>
        </div>

        <!-- 3. Modal: BẢN ĐỒ OPENFREEMAP PHÓNG TO & CHI TIẾT CHẶNG -->
        <div v-if="hien_modal_osm" class="modal-backdrop-custom d-flex align-items-center justify-content-center p-2">
            <div class="modal-dialog-custom bg-white rounded-4 shadow-lg p-3 p-md-4" style="max-width: 1200px; width: 96%; max-height: 94vh; overflow-y: auto;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 40px; height: 40px;">
                            <i class="bx bx-map-alt font-22" style="color: #126782;"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Tuyến Đường Thực Tế &amp; Dự Báo Thời Tiết Đà Nẵng</h5>
                            <span class="font-11 text-muted">Định tuyến Valhalla ({{ costingValhalla }}) kết hợp dữ liệu khí tượng Open-Meteo 16 ngày</span>
                        </div>
                    </div>
                    <button class="btn btn-light btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
                        style="width: 32px; height: 32px;" @click="dongModalOsm">
                        <i class="bx bx-x font-20 text-muted"></i>
                    </button>
                </div>

                <div class="row g-3 mb-3">
                    <!-- CỘT TRÁI: BẢN ĐỒ LỘ TRÌNH PHÓNG TO -->
                    <div class="col-12 col-xl-7 col-lg-7">
                        <div class="bg-white rounded-4 border p-2 shadow-xs h-100 d-flex flex-column">
                            <div class="d-flex flex-wrap align-items-center justify-content-between px-2 py-1 mb-1 gap-2">
                                <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                    <i class="bx bx-navigation font-16" style="color: #126782;"></i>
                                    <span>Bản Đồ Tuyến Đường Thực Tế</span>
                                </div>
                                <div class="d-flex align-items-center gap-1 flex-wrap">
                                    <button type="button" class="btn btn-xs rounded-pill px-2 py-0-5 font-10 fw-bold border"
                                        :class="ngay_tab_chon === 'all' ? 'btn-primary text-white' : 'bg-white text-dark'"
                                        @click="chonNgayTab('all')">Tất cả</button>
                                    <button v-for="day in lich_trinh_chi_tiet" :key="`m-${day.ngay_thu_may}`" type="button"
                                        class="btn btn-xs rounded-pill px-2 py-0-5 font-10 fw-bold border"
                                        :class="ngay_tab_chon === day.ngay_thu_may ? 'btn-primary text-white' : 'bg-white text-dark'"
                                        @click="chonNgayTab(day.ngay_thu_may)">{{ day.ngay }}</button>
                                </div>
                            </div>

                            <div class="position-relative rounded-3 overflow-hidden border flex-grow-1" style="min-height: 390px; z-index: 1;">
                                <div id="aiRouteOsmModalMap" style="width: 100%; height: 100%; min-height: 390px;"></div>
                            </div>

                            <div class="d-flex align-items-center justify-content-between pt-2 px-1 font-11 text-muted">
                                <span><i class="bx bx-check-shield text-success me-1"></i>Đường đi men theo lòng đường &amp; cầu sông Hàn ({{ costingValhalla }})</span>
                                <span v-if="thong_ke_ga" class="fw-bold text-primary">
                                    Tối ưu {{ thong_ke_ga.quang_duong_toi_uu_km }} km (tiết kiệm {{ thong_ke_ga.quang_duong_tiet_kiem_km }} km)
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- CỘT PHẢI: WIDGET THỜI TIẾT + TÓM TẮT CHUYẾN ĐI -->
                    <div class="col-12 col-xl-5 col-lg-5">
                        <div class="d-flex flex-column gap-3 h-100">
                            <div class="rounded-4 overflow-hidden border shadow-xs bg-white p-2">
                                <ThoiTietWidget />
                            </div>

                            <div class="p-3 rounded-4 bg-light border shadow-xs flex-grow-1">
                                <div class="fw-bold font-12 text-dark mb-2 d-flex align-items-center gap-1">
                                    <i class="bx bx-info-circle font-16" style="color: #126782;"></i>
                                    <span>Thông Số Chuyến Đi Đang Mô Phỏng</span>
                                </div>
                                <div class="row g-2 font-11">
                                    <div class="col-6">
                                        <div class="p-2 bg-white rounded-3 border">
                                            <span class="text-muted d-block font-10">Nhóm du khách:</span>
                                            <strong class="text-dark">{{ ho_so_mau.so_nguoi_lon }} Lớn, {{ ho_so_mau.so_tre_em }} Trẻ</strong>
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <div class="p-2 bg-white rounded-3 border">
                                            <span class="text-muted d-block font-10">Thời gian:</span>
                                            <strong class="text-dark">{{ ket_qua_mo_phong.so_ngay || ho_so_mau.so_ngay }} Ngày {{ ket_qua_mo_phong.so_dem }} Đêm</strong>
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <div class="p-2 bg-white rounded-3 border">
                                            <span class="text-muted d-block font-10">Ngân sách chung / Tổng chi:</span>
                                            <strong class="text-primary">{{ formatVnd(ho_so_mau.ngan_sach_so) }}đ / {{ ket_qua_mo_phong.tong_chi_phi_dinh_dang }}đ</strong>
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <div class="p-2 bg-white rounded-3 border">
                                            <span class="text-muted d-block font-10">Tiền dự phòng (&le;1Tr):</span>
                                            <strong class="text-success">{{ chi_tiet_chi_phi ? chi_tiet_chi_phi.tien_du_phong_format : '0' }} đ</strong>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div v-if="khach_san_goi_y" class="p-3 rounded-4 border shadow-xs bg-white" style="border-left: 4px solid #6D28D9 !important;">
                                <div class="d-flex align-items-center justify-content-between mb-1">
                                    <div class="d-flex align-items-center gap-1 font-11 fw-bold" style="color: #6D28D9;">
                                        <i class="bx bxs-hotel font-14"></i>
                                        <span>Chỗ Nghỉ Ngơi Đang Neo</span>
                                    </div>
                                    <span class="badge rounded-pill font-10 px-2 py-0-5" style="background-color: #EDE9FE; color: #6D28D9;">
                                        ⭐ {{ khach_san_goi_y.avg_rating || 5 }}/5
                                    </span>
                                </div>
                                <div class="fw-bold font-12 text-dark text-truncate">{{ khach_san_goi_y.ten_khach_san }}</div>
                                <div class="font-11 text-muted text-truncate mb-1">📍 {{ khach_san_goi_y.dia_chi }}</div>
                                <div class="d-flex align-items-center justify-content-between">
                                    <span class="font-11 fw-bold text-success">{{ khach_san_goi_y.gia_phong_format }}/đêm</span>
                                    <a v-if="khach_san_goi_y.link_dat_phong" :href="khach_san_goi_y.link_dat_phong" target="_blank" rel="noopener noreferrer" class="btn btn-sm rounded-pill px-2-5 py-0-5 font-10 fw-bold text-white text-decoration-none shadow-xs" style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);">
                                        <i class="bx bx-link-external me-1"></i> Đặt phòng ↗
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Bảng chi tiết từng chặng di chuyển -->
                <div class="mb-3">
                    <div class="fw-bold font-12 text-dark mb-2 d-flex align-items-center justify-content-between">
                        <span class="d-flex align-items-center gap-1">
                            <i class="bx bx-trip font-16" style="color: #126782;"></i>
                            Chi Tiết Từng Chặng Di Chuyển Theo Thứ Tự Tuyến Đường
                        </span>
                        <span class="font-11 text-muted">Tổng {{ danh_sach_chang_di_chuyen.length }} chặng nối</span>
                    </div>
                    <div class="table-responsive rounded-3 border">
                        <table class="table table-bordered table-sm font-11 mb-0 align-middle">
                            <thead class="table-light">
                                <tr>
                                    <th style="width: 10%;" class="text-center">Ngày / Chặng</th>
                                    <th style="width: 24%;">Điểm Khởi Hành</th>
                                    <th style="width: 24%;">Điểm Đến Tiếp Theo</th>
                                    <th style="width: 16%;">Khung Giờ Đến</th>
                                    <th style="width: 12%;">Khoảng Cách</th>
                                    <th style="width: 14%;">Thời Gian Ước Tính</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(chang, idx) in danh_sach_chang_di_chuyen" :key="idx">
                                    <td class="text-center fw-bold text-primary">{{ chang.ngay }} • #{{ chang.buoc }}</td>
                                    <td class="fw-semibold text-dark">{{ chang.tu }}</td>
                                    <td class="fw-semibold" style="color: #126782;">{{ chang.den }}</td>
                                    <td class="text-muted">{{ chang.khung_gio }}</td>
                                    <td><span class="badge bg-light text-dark border">{{ chang.km }}</span></td>
                                    <td><span class="badge rounded-pill" style="background-color: #E6F4F8; color: #126782;">~{{ chang.phut }}</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Dữ liệu bản đồ đồng bộ từ OpenFreeMap Đà Nẵng &amp; Valhalla, thời tiết từ Open-Meteo.</span>
                    <button class="btn btn-pink-gradient text-white rounded-pill px-4 py-2 font-12 fw-bold" @click="dongModalOsm">
                        Đóng Bản Đồ
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer, fetchValhallaDirectRoute } from '@/utils/openfreemap';
import ThoiTietWidget from '@/components/ThoiTiet/index.vue';

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function dinhDangNgayLocal(dateObj) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export default {
    name: 'ThuatToanAiComponent',
    components: {
        ThoiTietWidget
    },
    data() {
        return {
            // KPI Defaults (trước khi chạy mô phỏng)
            thoi_gian_giai_tb: 185,
            ti_le_giam_quang_duong: -28.4,
            diem_thich_nghi_tb: 95.2,
            mo_hinh_ai_hien_tai: 'GA-DiTruyen-V4.2',
            dang_luu: false,

            // 5 Trọng số Hàm Thích Nghi
            trong_so: {
                so_thich: 35,
                khoang_cach: 25,
                thoi_tiet: 15,
                chi_phi: 15,
                danh_gia: 10
            },

            // Siêu Tham Số Di Truyền GA
            tham_so_ga: {
                quan_the: 100,
                the_he: 250,
                tiLeLaiGhep: 0.85,
                tiLeDotBien: 0.08,
                chienLuocChonLoc: 'Tournament Selection',
                bao_toan_tot_nhat: true
            },
            trong_so_db: null,
            tham_so_ga_db: null,

            // Live Weather Đà Nẵng
            thoi_tiet_hien_tai: {
                nhiet_do: 29,
                trang_thai: 'Nắng ráo, ít mây',
                do_am: 71,
                toc_do_gio: '14 km/h',
                chi_so_uv: 6,
                khuyen_nghi_ai: 'Thời tiết nắng đẹp lý tưởng: AI tự động cộng điểm ưu tiên cho Bãi biển Mỹ Khê, Sơn Trà & Cầu Rồng ban đêm.'
            },
            du_bao_16_ngay_dates: [],

            // Live Sandbox Hồ Sơ Du Khách
            phien_mo_phong: '0921',
            requestSeqMoPhong: 0,
            ho_so_mau: (() => {
                const today = new Date();
                const startD = new Date(today.getTime() + 86400000);
                const endD = new Date(today.getTime() + 3 * 86400000);
                return {
                    ngay_khoi_hanh: dinhDangNgayLocal(startD),
                    ngay_ket_thuc: dinhDangNgayLocal(endD),
                    thanh_vien: 'couple',
                    loai_nhom_khac: 'family_kids',
                    so_nguoi_lon: 2,
                    so_tre_em: 0,
                    ngan_sach_so: 5000000,
                    so_ngay: 3,
                    phuong_tien: 'bike',
                    nhip_do: 'vua_phai',
                    ma_diem_xuat_phat: null,
                    the_hoat_dong: []
                };
            })(),
            dsLoaiNhomMoPhong: [
                { id: 'solo', label: 'Đi 1 mình', icon: 'bx bx-user', adults: 1, children: 0 },
                { id: 'couple', label: 'Cặp đôi (2)', icon: 'bx bxs-heart', adults: 2, children: 0 },
                { id: 'friends', label: 'Nhóm bạn', icon: 'bx bxs-group', adults: 4, children: 0 },
                { id: 'other', label: 'Khác', icon: 'bx bx-customize', adults: 2, children: 1 }
            ],
            dsPhuongTienMoPhong: [
                { id: 'bike', title: 'Xe máy', icon: 'bx bx-cycling' },
                { id: 'car', title: 'Ô tô / Taxi', icon: 'bx bx-car' },
                { id: 'walk', title: 'Đi bộ', icon: 'bx bx-walk' }
            ],
            dsNhipDoMoPhong: [
                {
                    id: 'thong_tha',
                    name: 'Thong thả',
                    timeWindow: '07:30–21:30',
                    restSummary: 'Nghỉ trưa 11:30–14:00',
                    description: 'Hoạt động 07:30–21:30, thư giãn sâu (+30% thời lượng tại mỗi điểm), đệm chuyển tiếp 25 phút & nghỉ trưa 11:30–14:00.'
                },
                {
                    id: 'vua_phai',
                    name: 'Vừa phải',
                    timeWindow: '07:30–22:00',
                    restSummary: 'Nghỉ trưa 11:30–13:30',
                    description: 'Hoạt động 07:30–22:00, cân bằng khám phá & nghỉ ngơi, đệm chuyển tiếp 15 phút & nghỉ trưa 11:30–13:30.'
                },
                {
                    id: 'day_dac',
                    name: 'Dày đặc',
                    timeWindow: '07:00–22:00',
                    restSummary: 'Nghỉ trưa 11:45–13:15',
                    description: 'Hoạt động 07:00–22:00, năng động tối đa điểm đến (-20% thời lượng nán lại), đệm 8 phút & nghỉ trưa 11:45–13:15.'
                }
            ],

            // Stepped marks cho thanh kéo ngân sách 1M -> 50M
            danh_sach_ngan_sach_mau: [
                { nhan: '1 Tr', gia: 1000000 },
                { nhan: '5 Tr', gia: 5000000 },
                { nhan: '10 Tr', gia: 10000000 },
                { nhan: '15 Tr', gia: 15000000 },
                { nhan: '20 Tr', gia: 20000000 },
                { nhan: '30 Tr', gia: 30000000 },
                { nhan: '40 Tr', gia: 40000000 },
                { nhan: '50 Tr', gia: 50000000 }
            ],

            danh_sach_dia_diem: [],
            dsOCoDinhDiem: [
                { search: '', ma_dia_diem: '', open: false }
            ],
            diem_xuat_phat_kq: null,

            // Selection map state (input section before running)
            banDoChonDiem: null,
            lopDanhDauChonDiem: null,
            bo_loc_ban_do_chon: 'all',
            tu_khoa_ban_do_chon: '',
            moDropdownTimBanDo: false,
            dangTimBanDoApi: false,
            goiYTimBanDoApi: [],
            boHenGioTimBanDo: null,
            cheDoChamDiemTrenBanDo: false,
            diemTamBanDo: null,
            dsDiaDiemTuyChon: [],
            goiYSlotApi: {},
            boHenGioSlotTim: {},
            diem_xem_ban_do: null,
            chon_nhanh_khi_click_map: false,
            xuLyClickPopupBanDoChon: null,

            // Tags from DB
            danh_sach_the_he_thong: [],

            // Simulation state & full backend result
            dang_mo_phong: false,
            boHenGioMoPhong: null,
            da_chay_mo_phong: false,
            ngay_tab_chon: 'all',
            ma_khach_san_chon_thu_cong: null,

            ket_qua_mo_phong: {
                thoi_gian_chay_ms: 0,
                so_diem_dung: 0,
                quang_duong_giam_km: 0,
                tong_quang_duong_km: 0,
                diem_thich_nghi: 0,
                tong_chi_phi_dinh_dang: '0',
                trong_ngan_sach: true,
                so_ngay: 0,
                so_dem: 0,
                so_phong: 1
            },

            khach_san_goi_y: null,
            ds_khach_san_goi_y: [],
            lich_trinh_chi_tiet: [],
            chi_tiet_chi_phi: null,
            phan_tich_thoi_tiet: null,
            phan_tich_so_thich: null,
            phan_tich_mua: null,
            thong_ke_ga: null,
            sub_scores_debug: null,

            id_diem_dung_chon: 1,
            ds_diem_dung_mo_phong: [],

            // Modals
            hien_modal_toan_giai: false,
            hien_modal_osm: false,
            hien_modal_chon_the: false,

            // Route Map instances
            banDoAi: null,
            lopDanhDauAi: null,
            duongTuyenAi: null,
            banDoModal: null,
            lopDanhDauModal: null,
            duongTuyenModal: null
        };
    },
    computed: {
        tongTrongSo() {
            return Number(this.trong_so.so_thich || 0)
                + Number(this.trong_so.khoang_cach || 0)
                + Number(this.trong_so.thoi_tiet || 0)
                + Number(this.trong_so.chi_phi || 0)
                + Number(this.trong_so.danh_gia || 0);
        },
        trongSoTyLeChuanHoa() {
            const sum = this.tongTrongSo;
            if (sum <= 0) {
                return { so_thich: 35, khoang_cach: 25, thoi_tiet: 15, chi_phi: 15, danh_gia: 10 };
            }
            return {
                so_thich: (this.trong_so.so_thich / sum) * 100,
                khoang_cach: (this.trong_so.khoang_cach / sum) * 100,
                thoi_tiet: (this.trong_so.thoi_tiet / sum) * 100,
                chi_phi: (this.trong_so.chi_phi / sum) * 100,
                danh_gia: (this.trong_so.danh_gia / sum) * 100
            };
        },
        tiLeGiamQuangDuongHienThi() {
            if (!this.da_chay_mo_phong || !this.thong_ke_ga) {
                return `${this.ti_le_giam_quang_duong}%`;
            }
            const init = Number(this.thong_ke_ga.quang_duong_ban_dau_km || 0);
            const saved = Number(this.thong_ke_ga.quang_duong_tiet_kiem_km || 0);
            if (init <= 0 || saved <= 0) return '0%';
            return `-${((saved / init) * 100).toFixed(1)}%`;
        },
        moTaNhomKhach() {
            if (this.ho_so_mau.so_tre_em > 0) {
                return `Gia đình có trẻ nhỏ (${this.ho_so_mau.so_nguoi_lon} Người lớn, ${this.ho_so_mau.so_tre_em} Trẻ em)`;
            }
            if (this.ho_so_mau.so_nguoi_lon === 1) return 'Du khách độc hành (1 Người lớn)';
            if (this.ho_so_mau.so_nguoi_lon === 2) return 'Cặp đôi / Bạn thân (2 Người lớn)';
            return `Nhóm bạn bè (${this.ho_so_mau.so_nguoi_lon} Người lớn)`;
        },
        nhipDoDangChonObj() {
            return this.dsNhipDoMoPhong.find(p => p.id === this.ho_so_mau.nhip_do) || this.dsNhipDoMoPhong[1];
        },
        hoSoPhuongTienNhan() {
            const found = this.dsPhuongTienMoPhong.find(t => t.id === this.ho_so_mau.phuong_tien);
            return found ? found.title : 'Xe máy';
        },
        costingValhalla() {
            if (this.ho_so_mau.phuong_tien === 'car') return 'auto';
            if (this.ho_so_mau.phuong_tien === 'walk') return 'pedestrian';
            return 'motorcycle';
        },
        loiNgayMoPhong() {
            if (!this.ho_so_mau.ngay_khoi_hanh || !this.ho_so_mau.ngay_ket_thuc) {
                return 'Vui lòng chọn đầy đủ ngày khởi hành và ngày kết thúc!';
            }
            const start = new Date(`${this.ho_so_mau.ngay_khoi_hanh}T00:00:00`);
            const end = new Date(`${this.ho_so_mau.ngay_ket_thuc}T00:00:00`);
            if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
                return 'Ngày khởi hành hoặc ngày kết thúc không hợp lệ!';
            }
            if (end < start) {
                return 'Ngày kết thúc không thể trước ngày khởi hành!';
            }
            const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
            if (diffDays > 14) {
                return 'Chuyến đi tối đa 14 ngày!';
            }
            return '';
        },
        trangThaiTamDuBaoDauVao() {
            if (!this.du_bao_16_ngay_dates || this.du_bao_16_ngay_dates.length === 0) {
                return {
                    label: 'Kiểm tra khi chạy',
                    badgeStyle: { backgroundColor: '#F1F5F9', color: '#475569' }
                };
            }
            const start = new Date(`${this.ho_so_mau.ngay_khoi_hanh}T00:00:00`);
            const end = new Date(`${this.ho_so_mau.ngay_ket_thuc}T00:00:00`);
            const set = new Set(this.du_bao_16_ngay_dates);
            let total = 0;
            let covered = 0;
            for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
                total++;
                const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                if (set.has(iso)) covered++;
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
        // FIX STRING ID BUG: ma_dia_diem là chuỗi ('POI01', ...), TUYỆT ĐỐI không lọc id > 0!
        dsMaDiaDiemDaChon() {
            const seen = new Set();
            const result = [];
            for (const slot of this.dsOCoDinhDiem) {
                const id = slot && slot.ma_dia_diem !== null && slot.ma_dia_diem !== undefined
                    ? String(slot.ma_dia_diem).trim()
                    : '';
                if (id && id !== '0' && !seen.has(id)) {
                    seen.add(id);
                    result.push(id);
                }
            }
            return result;
        },
        dsDiaDiemDaChonChiTiet() {
            const mapById = new Map([
                ...this.danh_sach_dia_diem.map(l => [String(l.ma_dia_diem), l]),
                ...this.dsDiaDiemTuyChon.map(l => [String(l.ma_dia_diem), l])
            ]);
            return this.dsMaDiaDiemDaChon
                .map(id => mapById.get(id))
                .filter(Boolean);
        },
        dsKhachSanDb() {
            return this.danh_sach_dia_diem.filter(loc => this.laKhachSanPoi(loc));
        },
        goiYTimBanDoDb() {
            const q = this.boDauAdmin(this.tu_khoa_ban_do_chon);
            if (!q || q.length < 2) return [];
            return this.danh_sach_dia_diem
                .filter(loc => {
                    const hay = this.boDauAdmin(`${loc.ten_dia_diem || ''} ${loc.dia_chi || ''} ${loc.ten_danh_muc || ''} ${loc.ma_dia_diem || ''}`);
                    return hay.includes(q);
                })
                .slice(0, 8);
        },
        coThayDoiChuaLuuDb() {
            if (!this.trong_so_db || !this.tham_so_ga_db) return false;
            const wKeys = ['so_thich', 'khoang_cach', 'thoi_tiet', 'chi_phi', 'danh_gia'];
            const wDiff = wKeys.some(k => Number(this.trong_so[k]) !== Number(this.trong_so_db[k]));
            if (wDiff) return true;
            return Number(this.tham_so_ga.quan_the) !== Number(this.tham_so_ga_db.quan_the)
                || Number(this.tham_so_ga.the_he) !== Number(this.tham_so_ga_db.the_he)
                || Number(this.tham_so_ga.tiLeLaiGhep) !== Number(this.tham_so_ga_db.tiLeLaiGhep)
                || Number(this.tham_so_ga.tiLeDotBien) !== Number(this.tham_so_ga_db.tiLeDotBien)
                || String(this.tham_so_ga.chienLuocChonLoc) !== String(this.tham_so_ga_db.chienLuocChonLoc)
                || Boolean(this.tham_so_ga.bao_toan_tot_nhat) !== Boolean(this.tham_so_ga_db.bao_toan_tot_nhat);
        },
        soLuongKhachSanDb() {
            return this.danh_sach_dia_diem.filter(loc => this.laKhachSanPoi(loc)).length;
        },
        soLuongPoiHoatDongDb() {
            return this.danh_sach_dia_diem.length - this.soLuongKhachSanDb;
        },
        nganSachSliderGiaTri() {
            const val = Number(this.ho_so_mau.ngan_sach_so || 1000000);
            return Math.min(50000000, Math.max(1000000, val));
        },
        mauNenThanhNganSach() {
            const val = this.nganSachSliderGiaTri;
            const pct = Math.max(0, Math.min(100, ((val - 1000000) / 49000000) * 100));
            return `linear-gradient(to right, #126782 0%, #17BEBB ${pct}%, #D2E5EE ${pct}%, #D2E5EE 100%)`;
        },
        moTaThoiGian() {
            if (this.loiNgayMoPhong) return '0 Ngày';
            const start = new Date(`${this.ho_so_mau.ngay_khoi_hanh}T00:00:00`);
            const end = new Date(`${this.ho_so_mau.ngay_ket_thuc}T00:00:00`);
            const ngay = Math.max(1, Math.min(14, Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1));
            if (ngay <= 1) return '1 Ngày';
            return `${ngay}N${ngay - 1}Đ`;
        },
        phanTramThoiTietDaChuyen() {
            if (!this.phan_tich_thoi_tiet) return '0';
            const cfg = Number(this.phan_tich_thoi_tiet.trong_so_cau_hinh?.thoi_tiet ?? 0);
            const eff = Number(this.phan_tich_thoi_tiet.trong_so_hieu_dung?.thoi_tiet ?? 0);
            return Math.max(0, cfg - eff).toFixed(1).replace(/\.0$/, '');
        },
        danhSachSoSanhTrongSo() {
            if (!this.phan_tich_thoi_tiet) return [];
            const cfg = this.phan_tich_thoi_tiet.trong_so_cau_hinh || {};
            const eff = this.phan_tich_thoi_tiet.trong_so_hieu_dung || {};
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
        tyLeSuDungNganSach() {
            const c = this.chi_tiet_chi_phi;
            if (!c) return 0;
            if (c.ty_le_su_dung_ngan_sach_pct !== undefined && c.ty_le_su_dung_ngan_sach_pct !== null) {
                return Number(c.ty_le_su_dung_ngan_sach_pct);
            }
            const budget = Math.max(1, Number(c.ngan_sach || 0));
            const total = Number(c.tong_chi_phi || 0);
            return Math.round((total / budget) * 1000) / 10;
        },
        wSoThichHieuDungPct() {
            const pt = this.phan_tich_so_thich;
            const val = pt?.trong_so_so_thich_hieu_dung_pct
                ?? pt?.w_so_thich
                ?? this.phan_tich_thoi_tiet?.trong_so_hieu_dung?.so_thich
                ?? this.trongSoTyLeChuanHoa.so_thich;
            return Number(Number(val || 0).toFixed(1));
        },
        danhSachChiTietTheSoThich() {
            const raw = this.phan_tich_so_thich?.chi_tiet_tung_the;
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
        cacNgayHienThi() {
            if (!this.lich_trinh_chi_tiet || this.lich_trinh_chi_tiet.length === 0) return [];
            if (this.ngay_tab_chon === 'all') return this.lich_trinh_chi_tiet;
            return this.lich_trinh_chi_tiet.filter(d => d.ngay_thu_may === this.ngay_tab_chon);
        },
        diemDangHienThiTrenBanDo() {
            const stops = this.ds_diem_dung_mo_phong || [];
            if (this.ngay_tab_chon === 'all') return stops;
            return stops.filter(s => s.ngay_thu_may === this.ngay_tab_chon);
        },
        duongHoiTuSvgPoints() {
            const hist = this.thong_ke_ga?.lich_su_hoi_tu;
            if (!Array.isArray(hist) || hist.length < 2) return '';
            const minV = Math.min(...hist);
            const maxV = Math.max(...hist);
            const span = Math.max(0.5, maxV - minV);
            return hist.map((val, idx) => {
                const x = (idx / (hist.length - 1)) * 232 + 4;
                const y = 40 - ((val - minV) / span) * 34;
                return `${x.toFixed(1)},${y.toFixed(1)}`;
            }).join(' ');
        },
        danhSachSubScores() {
            if (!this.sub_scores_debug) return [];
            const rows = [
                { key: 'p', label: 'Sở thích (P)', value: this.sub_scores_debug.p ?? 0, color: '#126782' },
                { key: 'd', label: 'Tuyến đường (D)', value: this.sub_scores_debug.d ?? 0, color: '#17BEBB' },
                { key: 'w', label: 'Thời tiết (W)', value: this.sub_scores_debug.w ?? 0, color: '#F59E0B' },
                { key: 'c', label: 'Ngân sách (C)', value: this.sub_scores_debug.c ?? 0, color: '#102A43' },
                { key: 'r', label: 'Đánh giá (R)', value: this.sub_scores_debug.r ?? 0, color: '#FFB454' }
            ];
            if (this.sub_scores_debug.s !== undefined) {
                rows.splice(3, 0, { key: 's', label: 'Theo mùa (S)', value: this.sub_scores_debug.s ?? 0, color: '#0D9488' });
            }
            return rows;
        },
        danh_sach_chang_di_chuyen() {
            const stops = this.diemDangHienThiTrenBanDo || [];
            if (stops.length < 2) return [];
            const chang = [];
            for (let i = 0; i < stops.length - 1; i++) {
                const s1 = stops[i];
                const s2 = stops[i + 1];
                // Khi xem tất cả các ngày, bỏ qua nối giữa cuối ngày hôm trước và đầu ngày hôm sau nếu khác ngày
                if (this.ngay_tab_chon === 'all' && s1.ngay_thu_may && s2.ngay_thu_may && s1.ngay_thu_may !== s2.ngay_thu_may) {
                    continue;
                }
                let distKm = Number(s2.khoang_cach_km ?? s2.dist_km ?? 0);
                let timeMin = Number(s2.thoi_gian_di_chuyen_phut ?? 0);

                if (distKm <= 0 && s1.lat && s1.lng && s2.lat && s2.lng && (Math.abs(s1.lat - s2.lat) > 1e-4 || Math.abs(s1.lng - s2.lng) > 1e-4)) {
                    const R = 6371;
                    const dLat = (s2.lat - s1.lat) * Math.PI / 180;
                    const dLng = (s2.lng - s1.lng) * Math.PI / 180;
                    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                        + Math.cos(s1.lat * Math.PI / 180) * Math.cos(s2.lat * Math.PI / 180)
                        * Math.sin(dLng / 2) * Math.sin(dLng / 2);
                    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                    distKm = Number((R * c * 1.28).toFixed(1));
                    timeMin = Math.max(3, Math.round(distKm * 2.2));
                }

                chang.push({
                    buoc: `${s1.buoc} → ${s2.buoc}`,
                    tu: s1.ten_diem || s1.ten_dia_diem,
                    den: s2.ten_diem || s2.ten_dia_diem,
                    km: `${distKm.toFixed(1)} km`,
                    phut: `${timeMin} phút`,
                    khung_gio: s2.khung_gio || '',
                    ngay: s2.ngay || (s1.ngay || '')
                });
            }
            return chang;
        }
    },
    watch: {
        'ho_so_mau.so_ngay'() {
            this.tuDongCapNhatGoiY();
        }
    },
    mounted() {
        this.$nextTick(() => {
            this.khoiTaoBanDoChonDiem();
        });
        this.taiDuLieu();
        this.taiThoiTietTuApi();
    },
    beforeUnmount() {
        if (this.boHenGioMoPhong) {
            clearTimeout(this.boHenGioMoPhong);
        }
        if (this.boHenGioTimBanDo) {
            clearTimeout(this.boHenGioTimBanDo);
        }
        Object.values(this.boHenGioSlotTim || {}).forEach(t => clearTimeout(t));
        const selEl = document.getElementById('adminSelectionMap');
        if (selEl && this.xuLyClickPopupBanDoChon) {
            selEl.removeEventListener('click', this.xuLyClickPopupBanDoChon);
        }
        if (this.banDoChonDiem) {
            this.banDoChonDiem.remove();
            this.banDoChonDiem = null;
        }
        if (this.banDoAi) {
            this.banDoAi.remove();
            this.banDoAi = null;
        }
        if (this.banDoModal) {
            this.banDoModal.remove();
            this.banDoModal = null;
        }
    },
    methods: {
        boDauAdmin(str) {
            return String(str || '')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd')
                .replace(/Đ/g, 'D')
                .toLowerCase();
        },
        hienThongBao(message, type = 'info') {
            if (this.$toast) {
                if (type === 'success') this.$toast.success(message);
                else if (type === 'error') this.$toast.error(message);
                else if (type === 'warning') this.$toast.warning(message);
                else this.$toast.info(message);
            }
        },
        formatVnd(val) {
            return Math.round(Number(val || 0)).toLocaleString('vi-VN');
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
            return this.dsMaDiaDiemDaChon.indexOf(target);
        },

        // ---------------- BUDGET HANDLERS ----------------
        onBudgetSliderInput(event) {
            const val = Number(event.target.value || 1000000);
            this.ho_so_mau.ngan_sach_so = val;
            this.ma_khach_san_chon_thu_cong = null;
            this.tuDongCapNhatGoiY();
        },
        onBudgetNumericInput(event) {
            const raw = Number(event.target.value);
            if (!Number.isFinite(raw) || raw < 100000) {
                this.ho_so_mau.ngan_sach_so = Math.max(0, Number.isFinite(raw) ? raw : 0);
                return;
            }
            this.ho_so_mau.ngan_sach_so = Math.round(raw);
            this.ma_khach_san_chon_thu_cong = null;
            this.tuDongCapNhatGoiY();
        },
        chonMucNganSachNhanh(gia) {
            this.ho_so_mau.ngan_sach_so = gia;
            this.ma_khach_san_chon_thu_cong = null;
            this.tuDongCapNhatGoiY();
        },

        // ---------------- AUTO-SIMULATE & STORAGE ----------------
        tuDongCapNhatGoiY() {
            this.luuTrangThaiTam();
            if (!this.da_chay_mo_phong) return;
            if (Number(this.ho_so_mau.ngan_sach_so) < 100000) return;
            if (this.boHenGioMoPhong) {
                clearTimeout(this.boHenGioMoPhong);
            }
            this.boHenGioMoPhong = setTimeout(() => {
                this.chayMoPhong(true);
            }, 400);
        },
        luuTrangThaiTam() {
            try {
                const configToSave = {
                    trong_so: this.trong_so,
                    tham_so_ga: this.tham_so_ga
                };
                localStorage.setItem('dntp_ai_config', JSON.stringify(configToSave));
            } catch (e) {
                console.warn('Không thể lưu tạm localStorage', e);
            }
        },
        khoiPhucTuLocalStorage() {
            try {
                const saved = localStorage.getItem('dntp_ai_config');
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (parsed.trong_so) {
                        Object.keys(this.trong_so).forEach((k) => {
                            if (parsed.trong_so[k] !== undefined) {
                                this.trong_so[k] = Number(parsed.trong_so[k]);
                            }
                        });
                    }
                    if (parsed.tham_so_ga) {
                        this.tham_so_ga = Object.assign(this.tham_so_ga, parsed.tham_so_ga);
                    }
                }
            } catch (e) {
                console.warn('Lỗi đọc localStorage', e);
            }
        },

        // ---------------- LOAD DATA ----------------
        taiDuLieu() {
            api.get('/api/admin/thuat-toan-ai/get-data')
                .then(res => {
                    if (res.data && res.data.status) {
                        if (res.data.trong_so) {
                            if (res.data.trong_so.so_thich !== undefined) this.trong_so.so_thich = Number(res.data.trong_so.so_thich);
                            if (res.data.trong_so.khoang_cach !== undefined) this.trong_so.khoang_cach = Number(res.data.trong_so.khoang_cach);
                            if (res.data.trong_so.thoi_tiet !== undefined) this.trong_so.thoi_tiet = Number(res.data.trong_so.thoi_tiet);
                            if (res.data.trong_so.chi_phi !== undefined) this.trong_so.chi_phi = Number(res.data.trong_so.chi_phi);
                            if (res.data.trong_so.danh_gia !== undefined) this.trong_so.danh_gia = Number(res.data.trong_so.danh_gia);
                        }
                        if (res.data.tham_so_ga) {
                            this.tham_so_ga = Object.assign({}, this.tham_so_ga, res.data.tham_so_ga);
                        }
                        this.trong_so_db = { ...this.trong_so };
                        this.tham_so_ga_db = { ...this.tham_so_ga };
                        this.luuTrangThaiTam();
                        if (res.data.the_so_thichs && res.data.the_so_thichs.length > 0) {
                            this.danh_sach_the_he_thong = res.data.the_so_thichs;
                        }
                        if (res.data.dia_diems && res.data.dia_diems.length > 0) {
                            this.danh_sach_dia_diem = res.data.dia_diems;
                            this.$nextTick(() => {
                                this.veBanDoChonDiem(true);
                            });
                        }
                        if (res.data.thoi_tiet_da_nang) {
                            this.thoi_tiet_hien_tai = res.data.thoi_tiet_da_nang;
                        }
                    }
                })
                .catch(err => {
                    console.warn('Tải từ máy chủ chưa hoàn tất, giữ nguyên cấu hình lưu tạm.', err);
                    this.khoiPhucTuLocalStorage();
                });
        },
        taiThoiTietTuApi() {
            api.get('/api/thoi-tiet/get-data')
                .then(res => {
                    if (res.data?.success && res.data.data?.current) {
                        const current = res.data.data.current;
                        const daily = res.data.data.daily;
                        if (res.data.is_real_forecast && Array.isArray(daily?.time)) {
                            this.du_bao_16_ngay_dates = daily.time;
                        }
                        const code = Number(current.weather_code ?? 1);
                        const nhietDo = Math.round(Number(current.temperature_2m ?? 28));
                        const doAm = current.relative_humidity_2m ?? 78;
                        const tocDoGio = (current.wind_speed_10m ?? 12) + ' km/h';
                        const rain = daily?.precipitation_probability_max?.[0] ?? 10;

                        let trangThai = 'Trời quang, nắng đẹp';
                        let emoji = '☀️';
                        let loai = 'nang';
                        if (code === 0) { trangThai = 'Trời quang, nắng đẹp'; emoji = '☀️'; loai = 'nang'; }
                        else if ([1, 2].includes(code)) { trangThai = 'Ít mây, nắng dịu'; emoji = '🌤️'; loai = 'nang'; }
                        else if (code === 3) { trangThai = 'Nhiều mây, râm mát'; emoji = '☁️'; loai = 'may'; }
                        else if ([45, 48].includes(code)) { trangThai = 'Sương mù nhẹ'; emoji = '🌫️'; loai = 'may'; }
                        else if (code >= 51 && code <= 67) { trangThai = 'Có mưa rào'; emoji = '🌧️'; loai = 'mua'; }
                        else if (code >= 71) { trangThai = 'Mưa dông vùng biển'; emoji = '⛈️'; loai = 'mua'; }

                        let khuyenNghi = '';
                        if (loai === 'mua' || rain >= 45) {
                            khuyenNghi = `Dự báo có mưa (${rain}%). Thuật toán AI tự động tăng điểm thích ứng địa điểm trong nhà (Bảo tàng Chăm, Chợ Hàn) và giảm bãi biển.`;
                        } else if (nhietDo >= 34) {
                            khuyenNghi = `Nắng gắt (${nhietDo}°C). Thuật toán AI ưu tiên đi biển/núi sáng sớm hoặc chiều mát, buổi trưa xếp điểm dừng mát mẻ.`;
                        } else {
                            khuyenNghi = `Thời tiết lý tưởng (${nhietDo}°C, ${trangThai}). Thuật toán AI ưu tiên cao bãi biển Mỹ Khê, Sơn Trà & dạo Cầu Rồng ban đêm.`;
                        }

                        this.thoi_tiet_hien_tai = {
                            nhiet_do: nhietDo,
                            trang_thai: trangThai,
                            loai_thoi_tiet: loai,
                            emoji,
                            do_am: doAm,
                            toc_do_gio: tocDoGio,
                            xac_suat_mua: rain,
                            weather_code: code,
                            khuyen_nghi_ai: khuyenNghi,
                            nguon: 'Open-Meteo 16 Ngày'
                        };
                    }
                })
                .catch(() => {});
        },

        // ---------------- SAVE / RESET CONFIG ----------------
        khoiPhucMacDinh() {
            this.trong_so = {
                so_thich: 35,
                khoang_cach: 25,
                thoi_tiet: 15,
                chi_phi: 15,
                danh_gia: 10
            };
            this.tham_so_ga = {
                quan_the: 100,
                the_he: 250,
                tiLeLaiGhep: 0.85,
                tiLeDotBien: 0.08,
                chienLuocChonLoc: 'Tournament Selection',
                bao_toan_tot_nhat: true
            };
            this.luuTrangThaiTam();
            this.luuCauHinh(true);
            this.hienThongBao('Đã khôi phục các tham số mặc định chuẩn của hệ thống!', 'info');
            if (this.da_chay_mo_phong) {
                this.tuDongCapNhatGoiY();
            }
        },
        luuCauHinh(isReset = false) {
            const laReset = (isReset === true);
            if (!laReset && this.tongTrongSo !== 100) {
                this.hienThongBao(`Tổng các trọng số hiện tại là ${this.tongTrongSo}%. Hệ thống tự động chuẩn hóa về 100% khi chạy giải thuật.`, 'warning');
            }

            this.dang_luu = true;
            this.luuTrangThaiTam();

            const payload = {
                preference_weight: this.trong_so.so_thich,
                configs: [
                    { khoa_cau_hinh: 'TRONG_SO_SO_THICH', gia_tri: (this.trong_so.so_thich / 100).toString(), mo_ta: 'Trọng số ưu tiên sở thích du khách' },
                    { khoa_cau_hinh: 'TRONG_SO_KHOANG_CACH', gia_tri: (this.trong_so.khoang_cach / 100).toString(), mo_ta: 'Trọng số khoảng cách & OpenFreeMap' },
                    { khoa_cau_hinh: 'TRONG_SO_THOI_TIET', gia_tri: (this.trong_so.thoi_tiet / 100).toString(), mo_ta: 'Trọng số thích ứng thời tiết thực tế' },
                    { khoa_cau_hinh: 'TRONG_SO_CHI_PHI', gia_tri: (this.trong_so.chi_phi / 100).toString(), mo_ta: 'Trọng số ngân sách và giá vé' },
                    { khoa_cau_hinh: 'TRONG_SO_DANH_GIA', gia_tri: (this.trong_so.danh_gia / 100).toString(), mo_ta: 'Trọng số đánh giá chất lượng POI' },
                    { khoa_cau_hinh: 'GA_QUAN_THE', gia_tri: this.tham_so_ga.quan_the.toString(), mo_ta: 'Quy mô quần thể GA' },
                    { khoa_cau_hinh: 'GA_SO_THE_HE', gia_tri: this.tham_so_ga.the_he.toString(), mo_ta: 'Số thế hệ tiến hóa tối đa' },
                    { khoa_cau_hinh: 'GA_TI_LE_LAI_GHEP', gia_tri: this.tham_so_ga.tiLeLaiGhep.toString(), mo_ta: 'Tỉ lệ lai ghép Order Crossover' },
                    { khoa_cau_hinh: 'GA_TI_LE_DOT_BIEN', gia_tri: this.tham_so_ga.tiLeDotBien.toString(), mo_ta: 'Tỉ lệ đột biến Swap/Insert/2-Opt' },
                    { khoa_cau_hinh: 'GA_CHIEN_LUOC', gia_tri: this.tham_so_ga.chienLuocChonLoc, mo_ta: 'Chiến lược chọn lọc GA' },
                    { khoa_cau_hinh: 'GA_ELITISM', gia_tri: this.tham_so_ga.bao_toan_tot_nhat ? '1' : '0', mo_ta: 'Cơ chế bảo toàn cá thể ưu tú' }
                ]
            };

            api.post('/api/admin/thuat-toan-ai/update', payload)
                .then(res => {
                    this.dang_luu = false;
                    if (res.data && res.data.status) {
                        this.trong_so_db = { ...this.trong_so };
                        this.tham_so_ga_db = { ...this.tham_so_ga };
                        if (!laReset) {
                            this.hienThongBao(res.data.message || 'Lưu và triển khai tham số thuật toán AI thành công!', 'success');
                        }
                    } else if (!laReset) {
                        this.hienThongBao((res.data && res.data.message) || 'Lưu cấu hình không thành công!', 'error');
                    }
                })
                .catch(err => {
                    this.dang_luu = false;
                    console.error('Lỗi lưu cấu hình:', err);
                    if (!laReset) {
                        this.hienThongBao('Không thể lưu lên máy chủ, đã lưu tạm cấu hình vào bộ nhớ trình duyệt!', 'warning');
                    }
                });
        },
        toggleElitism() {
            this.tham_so_ga.bao_toan_tot_nhat = !this.tham_so_ga.bao_toan_tot_nhat;
            this.luuTrangThaiTam();
            if (this.da_chay_mo_phong) this.tuDongCapNhatGoiY();
        },

        // ---------------- GROUP & TAGS ----------------
        onPeopleInputChange() {
            this.ho_so_mau.so_nguoi_lon = Math.max(1, Math.min(50, Math.round(Number(this.ho_so_mau.so_nguoi_lon || 1))));
            this.ho_so_mau.so_tre_em = Math.max(0, Math.min(30, Math.round(Number(this.ho_so_mau.so_tre_em || 0))));
            this.ma_khach_san_chon_thu_cong = null;
            this.tuDongCapNhatGoiY();
        },
        tangNguoiLon() {
            if (this.ho_so_mau.so_nguoi_lon < 50) {
                this.ho_so_mau.so_nguoi_lon++;
                this.onPeopleInputChange();
            }
        },
        giamNguoiLon() {
            if (this.ho_so_mau.so_nguoi_lon > 1) {
                this.ho_so_mau.so_nguoi_lon--;
                this.onPeopleInputChange();
            }
        },
        tangTreEm() {
            if (this.ho_so_mau.so_tre_em < 30) {
                this.ho_so_mau.so_tre_em++;
                this.onPeopleInputChange();
            }
        },
        giamTreEm() {
            if (this.ho_so_mau.so_tre_em > 0) {
                this.ho_so_mau.so_tre_em--;
                this.onPeopleInputChange();
            }
        },
        chonNhomKhachSim(g) {
            this.ho_so_mau.thanh_vien = g.id;
            if (g.id === 'other') {
                this.onSimOtherSubtypeChange();
            } else {
                this.ho_so_mau.so_nguoi_lon = g.adults;
                this.ho_so_mau.so_tre_em = g.children;
                this.onPeopleInputChange();
            }
        },
        onSimOtherSubtypeChange() {
            if (this.ho_so_mau.loai_nhom_khac === 'family_kids') {
                this.ho_so_mau.so_nguoi_lon = 2;
                this.ho_so_mau.so_tre_em = 1;
            } else {
                this.ho_so_mau.so_nguoi_lon = 6;
                this.ho_so_mau.so_tre_em = 0;
            }
            this.onPeopleInputChange();
        },
        moModalChonThe() {
            this.hien_modal_chon_the = true;
        },
        daChonThe(tag) {
            return this.ho_so_mau.the_hoat_dong.some(t => (t.ma_the === tag.ma_the || t.ten_the === tag.ten_the || t === tag.ten_the));
        },
        toggleChonThe(tag) {
            const idx = this.ho_so_mau.the_hoat_dong.findIndex(t => (t.ma_the === tag.ma_the || t.ten_the === tag.ten_the || t === tag.ten_the));
            if (idx >= 0) {
                this.ho_so_mau.the_hoat_dong.splice(idx, 1);
            } else {
                this.ho_so_mau.the_hoat_dong.push(tag);
            }
            this.tuDongCapNhatGoiY();
        },
        badgeNhomThe(nhom) {
            if (nhom === 'thiên nhiên') return { backgroundColor: '#DCFCE7', color: '#15803D' };
            if (nhom === 'văn hóa') return { backgroundColor: '#FEF3C7', color: '#B45309' };
            return { backgroundColor: '#E0F2FE', color: '#0369A1' };
        },

        // ---------------- POI SELECTION SLOTS + INTERACTIVE MAP ----------------
        filteredSimPoisForSlot(idx) {
            const slot = this.dsOCoDinhDiem[idx];
            const q = (slot?.search || '').trim().toLowerCase();
            const chosenElsewhere = new Set(
                this.dsOCoDinhDiem
                    .filter((_, i) => i !== idx)
                    .map(s => (s.ma_dia_diem != null ? String(s.ma_dia_diem).trim() : ''))
                    .filter(id => id && id !== '' && id !== '0')
            );
            return this.danh_sach_dia_diem
                .filter(loc => !chosenElsewhere.has(String(loc.ma_dia_diem)))
                .filter(loc => {
                    if (!q) return true;
                    const name = (loc.ten_dia_diem || '').toLowerCase();
                    const addr = (loc.dia_chi || '').toLowerCase();
                    const cat = (loc.ten_danh_muc || '').toLowerCase();
                    const code = (loc.ma_dia_diem || '').toLowerCase();
                    return name.includes(q) || addr.includes(q) || cat.includes(q) || code.includes(q);
                })
                .slice(0, 15);
        },
        onSimSlotSearchInput(idx) {
            const slot = this.dsOCoDinhDiem[idx];
            if (slot) {
                slot.open = true;
                if (slot.ma_dia_diem) {
                    const allKnown = [...this.danh_sach_dia_diem, ...this.dsDiaDiemTuyChon];
                    const matched = allKnown.find(l => String(l.ma_dia_diem) === String(slot.ma_dia_diem));
                    if (!matched || matched.ten_dia_diem !== slot.search) {
                        slot.ma_dia_diem = '';
                        this.ma_khach_san_chon_thu_cong = null;
                        this.veBanDoChonDiem(false);
                        this.tuDongCapNhatGoiY();
                    }
                }
                const q = (slot.search || '').trim();
                if (this.boHenGioSlotTim[idx]) clearTimeout(this.boHenGioSlotTim[idx]);
                if (q.length >= 2) {
                    this.boHenGioSlotTim[idx] = setTimeout(async () => {
                        try {
                            const res = await api.get('/api/dia-diem/goi-y-dia-chi', { params: { q }, timeout: 5000 });
                            if (res.data && (res.data.status || res.data.success)) {
                                this.goiYSlotApi = {
                                    ...this.goiYSlotApi,
                                    [idx]: Array.isArray(res.data.map_items) ? res.data.map_items : []
                                };
                            }
                        } catch (e) { /* ignore */ }
                    }, 300);
                } else {
                    this.goiYSlotApi = { ...this.goiYSlotApi, [idx]: [] };
                }
            }
        },
        luuDiemTuyChonNeuCan(loc) {
            if (!loc || !loc.ma_dia_diem) return;
            const id = String(loc.ma_dia_diem).trim();
            const inDb = this.danh_sach_dia_diem.some(d => String(d.ma_dia_diem) === id);
            if (!inDb && !this.dsDiaDiemTuyChon.some(d => String(d.ma_dia_diem) === id)) {
                this.dsDiaDiemTuyChon.push({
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
        selectSimPoiForSlot(idx, loc) {
            const slot = this.dsOCoDinhDiem[idx];
            if (!slot) return;
            this.luuDiemTuyChonNeuCan(loc);
            slot.ma_dia_diem = String(loc.ma_dia_diem);
            slot.search = loc.ten_dia_diem;
            slot.open = false;
            if (idx === this.dsOCoDinhDiem.length - 1 && this.dsOCoDinhDiem.length < 12) {
                this.dsOCoDinhDiem.push({ search: '', ma_dia_diem: '', open: false });
            }
            this.diem_xem_ban_do = loc;
            this.ma_khach_san_chon_thu_cong = null;
            this.veBanDoChonDiem(false);
            this.canChinhBanDoChonDiem(loc);
            this.tuDongCapNhatGoiY();
        },
        onNhapTimBanDoChon() {
            const q = (this.tu_khoa_ban_do_chon || '').trim();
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
            this.diem_xem_ban_do = item;
            this.tu_khoa_ban_do_chon = '';
            this.veBanDoChonDiem(false);
            const lat = Number(item.vi_do ?? item.lat);
            const lng = Number(item.kinh_do ?? item.lon);
            if (this.banDoChonDiem && Number.isFinite(lat) && Number.isFinite(lng)) {
                this.banDoChonDiem.flyTo([lat, lng], 15.5, { duration: 0.45 });
            }
            this.$nextTick(() => {
                if (this.lopDanhDauChonDiem) {
                    this.lopDanhDauChonDiem.eachLayer((layer) => {
                        if (layer._poiId && String(layer._poiId) === String(item.ma_dia_diem)) {
                            layer.openPopup();
                        }
                    });
                }
            });
        },
        removeSimPoiSlot(idx) {
            if (this.dsOCoDinhDiem.length <= 1) {
                this.dsOCoDinhDiem[0] = { search: '', ma_dia_diem: '', open: false };
            } else {
                this.dsOCoDinhDiem.splice(idx, 1);
                const last = this.dsOCoDinhDiem[this.dsOCoDinhDiem.length - 1];
                if (last && last.ma_dia_diem && this.dsOCoDinhDiem.length < 12) {
                    this.dsOCoDinhDiem.push({ search: '', ma_dia_diem: '', open: false });
                }
            }
            this.ma_khach_san_chon_thu_cong = null;
            this.veBanDoChonDiem(false);
            this.tuDongCapNhatGoiY();
        },
        closeSimSlotDropdownDelayed(idx) {
            setTimeout(() => {
                if (this.dsOCoDinhDiem[idx]) {
                    this.dsOCoDinhDiem[idx].open = false;
                }
            }, 160);
        },
        boChonDiaDiemTheoMa(maDiaDiem) {
            const target = String(maDiaDiem || '').trim();
            if (!target) return;
            const remaining = this.dsOCoDinhDiem.filter(
                s => s.ma_dia_diem && String(s.ma_dia_diem).trim() !== target
            );
            this.dsOCoDinhDiem = remaining.length > 0
                ? [...remaining, ...(remaining.length < 12 ? [{ search: '', ma_dia_diem: '', open: false }] : [])]
                : [{ search: '', ma_dia_diem: '', open: false }];
            this.ma_khach_san_chon_thu_cong = null;
            this.veBanDoChonDiem(false);
            this.tuDongCapNhatGoiY();
        },
        xoaTatCaDiaDiemDaChon() {
            this.dsOCoDinhDiem = [{ search: '', ma_dia_diem: '', open: false }];
            this.ma_khach_san_chon_thu_cong = null;
            this.veBanDoChonDiem(true);
            this.tuDongCapNhatGoiY();
        },
        toggleDiaDiemChon(loc) {
            if (!loc) return;
            const id = String(loc.ma_dia_diem || '').trim();
            if (!id) return;
            this.luuDiemTuyChonNeuCan(loc);
            const existingIdx = this.viTriDiaDiemDaChon(id);
            if (existingIdx >= 0) {
                this.boChonDiaDiemTheoMa(id);
                this.diem_xem_ban_do = loc;
                this.canChinhBanDoChonDiem(loc);
                return;
            }
            const emptyIdx = this.dsOCoDinhDiem.findIndex(s => !s.ma_dia_diem || String(s.ma_dia_diem).trim() === '');
            if (emptyIdx >= 0) {
                this.selectSimPoiForSlot(emptyIdx, loc);
            } else if (this.dsOCoDinhDiem.length < 12) {
                this.dsOCoDinhDiem.push({ search: loc.ten_dia_diem, ma_dia_diem: id, open: false });
                if (this.dsOCoDinhDiem.length < 12) {
                    this.dsOCoDinhDiem.push({ search: '', ma_dia_diem: '', open: false });
                }
                this.diem_xem_ban_do = loc;
                this.ma_khach_san_chon_thu_cong = null;
                this.veBanDoChonDiem(false);
                this.canChinhBanDoChonDiem(loc);
                this.tuDongCapNhatGoiY();
            } else {
                this.hienThongBao('Đã đạt tối đa 12 điểm ghim bắt buộc cùng lúc!', 'warning');
            }
        },
        datBoLocBanDoChon(filterKey) {
            this.bo_loc_ban_do_chon = filterKey;
            this.veBanDoChonDiem(true);
        },
        focusDiaDiemTrenBanDoChon(loc) {
            this.diem_xem_ban_do = loc;
            if (this.banDoChonDiem && loc.vi_do && loc.kinh_do) {
                this.banDoChonDiem.flyTo([Number(loc.vi_do), Number(loc.kinh_do)], 15, { duration: 0.45 });
            }
        },
        canChinhBanDoChonDiem(lastPoi) {
            if (!this.banDoChonDiem) return;
            const selected = this.dsDiaDiemDaChonChiTiet.filter(p => Number.isFinite(Number(p.vi_do)) && Number.isFinite(Number(p.kinh_do)));
            if (selected.length >= 2) {
                try {
                    const bounds = banDoLib.latLngBounds(selected.map(p => [Number(p.vi_do), Number(p.kinh_do)]));
                    if (bounds.isValid()) {
                        this.banDoChonDiem.fitBounds(bounds.pad(0.22));
                        return;
                    }
                } catch (e) { /* ignore */ }
            }
            if (lastPoi && Number.isFinite(Number(lastPoi.vi_do)) && Number.isFinite(Number(lastPoi.kinh_do))) {
                this.banDoChonDiem.flyTo(
                    [Number(lastPoi.vi_do), Number(lastPoi.kinh_do)],
                    Math.max(this.banDoChonDiem.getZoom(), 14),
                    { duration: 0.45 }
                );
            }
        },
        khoiTaoBanDoChonDiem() {
            const el = document.getElementById('adminSelectionMap');
            if (!el) return;
            if (!this.banDoChonDiem) {
                this.banDoChonDiem = banDoLib.map('adminSelectionMap', {
                    zoomControl: true,
                    attributionControl: false
                }).setView([16.0544, 108.2122], 12);

                createOpenFreeMapLayer().addTo(this.banDoChonDiem);
                this.lopDanhDauChonDiem = banDoLib.layerGroup().addTo(this.banDoChonDiem);

                this.xuLyClickPopupBanDoChon = (e) => {
                    const btn = e.target && e.target.closest ? e.target.closest('[data-toggle-poi]') : null;
                    if (!btn) return;
                    e.preventDefault();
                    e.stopPropagation();
                    const poiId = String(btn.getAttribute('data-toggle-poi') || '').trim();
                    const matched = [...this.danh_sach_dia_diem, ...this.dsDiaDiemTuyChon, ...(this.diemTamBanDo ? [this.diemTamBanDo] : [])]
                        .find(l => String(l.ma_dia_diem) === poiId);
                    if (matched) {
                        this.toggleDiaDiemChon(matched);
                    }
                };
                el.addEventListener('click', this.xuLyClickPopupBanDoChon);
                this.banDoChonDiem.on('click', (ev) => {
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
            if (this.danh_sach_dia_diem.length > 0) {
                this.veBanDoChonDiem(true);
            }
        },
        veBanDoChonDiem(fitAll = false) {
            if (!this.banDoChonDiem) {
                this.khoiTaoBanDoChonDiem();
                if (!this.banDoChonDiem) return;
            }
            if (this.lopDanhDauChonDiem) {
                this.lopDanhDauChonDiem.clearLayers();
            }

            const selectedIds = this.dsMaDiaDiemDaChon;
            const selectedOrderMap = new Map(selectedIds.map((id, idx) => [id, idx + 1]));
            const q = (this.tu_khoa_ban_do_chon || '').toLowerCase();

            const allPool = [...this.danh_sach_dia_diem];
            const seenIds = new Set(allPool.map(d => String(d.ma_dia_diem)));
            [...this.dsDiaDiemTuyChon, ...(this.diemTamBanDo ? [this.diemTamBanDo] : [])].forEach(ext => {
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
                    if (this.bo_loc_ban_do_chon === 'hotel' && !isHotel) return false;
                    if (this.bo_loc_ban_do_chon === 'activity' && isHotel) return false;
                    if (this.bo_loc_ban_do_chon === 'selected' && !isSelected) return false;
                    if (q) {
                        const text = `${loc.ten_dia_diem || ''} ${loc.dia_chi || ''} ${loc.ten_danh_muc || ''} ${loc.ma_dia_diem || ''}`.toLowerCase();
                        if (!text.includes(q)) return false;
                    }
                }
                return true;
            });

            // Sắp xếp để điểm đã chọn vẽ sau cùng (nổi lên trên)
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
                let iconSize = [22, 22];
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
                        className: 'admin-sel-pin',
                        html: iconHtml,
                        iconSize,
                        iconAnchor: [iconSize[0] / 2, iconSize[1] / 2]
                    })
                }).addTo(this.lopDanhDauChonDiem);
                marker._poiId = id;

                const giaText = Number(loc.gia_tham_khao || 0) > 0
                    ? `${Number(loc.gia_tham_khao).toLocaleString('vi-VN')} đ`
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
                    this.diem_xem_ban_do = loc;
                    if (this.banDoChonDiem) {
                        this.banDoChonDiem.flyTo(
                            [lat, lng],
                            Math.max(this.banDoChonDiem.getZoom(), 14.5),
                            { duration: 0.45 }
                        );
                    }
                    if (this.chon_nhanh_khi_click_map) {
                        setTimeout(() => {
                            this.toggleDiaDiemChon(loc);
                        }, 60);
                    }
                });
            });

            if (fitAll && coordsForBounds.length > 0 && this.banDoChonDiem) {
                try {
                    if (coordsForBounds.length === 1) {
                        this.banDoChonDiem.flyTo(coordsForBounds[0], 14, { duration: 0.45 });
                    } else {
                        const bounds = banDoLib.latLngBounds(coordsForBounds);
                        if (bounds.isValid()) {
                            this.banDoChonDiem.fitBounds(bounds.pad(0.14));
                        }
                    }
                } catch (e) { /* ignore */ }
            }

            setTimeout(() => {
                if (this.banDoChonDiem) this.banDoChonDiem.invalidateSize();
            }, 180);
        },

        // ---------------- DATES & RUN SIMULATION ----------------
        onSimDateChange() {
            if (this.loiNgayMoPhong) {
                this.hienThongBao(this.loiNgayMoPhong, 'error');
                return;
            }
            const start = new Date(`${this.ho_so_mau.ngay_khoi_hanh}T00:00:00`);
            const end = new Date(`${this.ho_so_mau.ngay_ket_thuc}T00:00:00`);
            this.ho_so_mau.so_ngay = Math.max(1, Math.min(14, Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1));
            this.ma_khach_san_chon_thu_cong = null;
            this.tuDongCapNhatGoiY();
        },
        chonNgayTab(tabKey) {
            this.ngay_tab_chon = tabKey;
            this.$nextTick(() => {
                const stops = this.diemDangHienThiTrenBanDo;
                if (stops.length > 0) {
                    this.id_diem_dung_chon = stops[0].buoc;
                }
                this.veBanDoAi();
                if (this.hien_modal_osm) {
                    this.renderModalOsmMap();
                }
            });
        },
        tuDongChonLaiKhachSan() {
            this.ma_khach_san_chon_thu_cong = null;
            this.chayMoPhong(false, null);
        },
        chonKhachSanKhac(ks) {
            if (!ks || !ks.ma_dia_diem) return;
            this.ma_khach_san_chon_thu_cong = ks.ma_dia_diem;
            this.chayMoPhong(false, ks.ma_dia_diem);
        },
        chayMoPhong(isSilent = false, hotelOverrideId = undefined) {
            const silent = (isSilent === true);
            if (this.loiNgayMoPhong) {
                if (!silent) this.hienThongBao(this.loiNgayMoPhong, 'error');
                return;
            }
            if (Number(this.ho_so_mau.ngan_sach_so || 0) < 100000) {
                if (!silent) this.hienThongBao('Ngân sách chung tối thiểu 100.000 đ!', 'warning');
                return;
            }

            const chosenHotelId = hotelOverrideId !== undefined
                ? hotelOverrideId
                : this.ma_khach_san_chon_thu_cong;

            const reqId = ++this.requestSeqMoPhong;
            this.dang_mo_phong = true;
            this.phien_mo_phong = Math.floor(1000 + Math.random() * 9000).toString();

            const selectedIds = this.dsMaDiaDiemDaChon;
            const customPois = this.dsDiaDiemTuyChon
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

            const payload = {
                w_so_thich: this.trong_so.so_thich,
                w_khoang_cach: this.trong_so.khoang_cach,
                w_thoi_tiet: this.trong_so.thoi_tiet,
                w_chi_phi: this.trong_so.chi_phi,
                w_danh_gia: this.trong_so.danh_gia,
                quan_the: this.tham_so_ga.quan_the,
                the_he: this.tham_so_ga.the_he,
                tiLeLaiGhep: this.tham_so_ga.tiLeLaiGhep,
                tiLeDotBien: this.tham_so_ga.tiLeDotBien,
                chienLuocChonLoc: this.tham_so_ga.chienLuocChonLoc,
                bao_toan_tot_nhat: this.tham_so_ga.bao_toan_tot_nhat,
                ngay_khoi_hanh: this.ho_so_mau.ngay_khoi_hanh,
                ngay_ket_thuc: this.ho_so_mau.ngay_ket_thuc,
                so_nguoi_lon: this.ho_so_mau.so_nguoi_lon,
                so_tre_em: this.ho_so_mau.so_tre_em,
                ngan_sach: Number(this.ho_so_mau.ngan_sach_so || 5000000),
                so_ngay: this.ho_so_mau.so_ngay,
                phuong_tien: this.ho_so_mau.phuong_tien,
                nhip_do: this.ho_so_mau.nhip_do,
                selected_poi_ids: selectedIds,
                custom_pois: customPois,
                ma_diem_xuat_phat: selectedIds[0] || null,
                ma_khach_san_chon: chosenHotelId || null,
                the_so_thich: this.ho_so_mau.the_hoat_dong.map(t => t.ten_the || t)
            };

            api.post('/api/admin/thuat-toan-ai/simulate', payload)
                .then(res => {
                    if (reqId !== this.requestSeqMoPhong) return;
                    this.dang_mo_phong = false;

                    if (res.data && res.data.status) {
                        this.da_chay_mo_phong = true;
                        const data = res.data;

                        if (data.thoi_tiet_ap_dung) {
                            this.thoi_tiet_hien_tai = Object.assign({}, this.thoi_tiet_hien_tai, data.thoi_tiet_ap_dung);
                        }

                        this.khach_san_goi_y = data.khach_san_chon || null;
                        this.ds_khach_san_goi_y = Array.isArray(data.goi_y_khach_san) ? data.goi_y_khach_san : [];
                        this.lich_trinh_chi_tiet = Array.isArray(data.lich_trinh_chi_tiet) ? data.lich_trinh_chi_tiet : [];
                        this.chi_tiet_chi_phi = data.chi_tiet_chi_phi || null;
                        this.phan_tich_thoi_tiet = data.phan_tich_thoi_tiet || null;
                        this.phan_tich_so_thich = data.phan_tich_so_thich || null;
                        this.phan_tich_mua = data.phan_tich_mua || null;
                        this.thong_ke_ga = data.thong_ke_ga || null;
                        this.sub_scores_debug = data.debug?.sub_scores || null;

                        // Giữ tab ngày hợp lệ
                        if (this.ngay_tab_chon !== 'all' && !this.lich_trinh_chi_tiet.some(d => d.ngay_thu_may === this.ngay_tab_chon)) {
                            this.ngay_tab_chon = 'all';
                        }

                        const mapStop = (stop) => ({
                            ...stop,
                            ten_diem: stop.ten_dia_diem,
                            lat: Number(stop.vi_do),
                            lng: Number(stop.kinh_do),
                            mo_ta: stop.mo_ta_vi_tri || stop.dia_chi || stop.mo_ta || '',
                            mau_chu_huy_hieu: stop.mau_chu || '#FFFFFF'
                        });

                        this.ds_diem_dung_mo_phong = (data.ds_diem_dung || []).map(mapStop);
                        this.lich_trinh_chi_tiet = this.lich_trinh_chi_tiet.map(day => ({
                            ...day,
                            stops: Array.isArray(day.stops) ? day.stops.map(mapStop) : []
                        }));

                        const savedKm = Number(data.thong_ke_ga?.quang_duong_tiet_kiem_km ?? 0);
                        this.ket_qua_mo_phong = {
                            thoi_gian_chay_ms: data.thoi_gian_tinh_ms ?? 0,
                            so_diem_dung: data.tong_so_diem ?? this.ds_diem_dung_mo_phong.length,
                            quang_duong_giam_km: savedKm,
                            tong_quang_duong_km: data.tong_quang_duong_km ?? 0,
                            diem_thich_nghi: data.fitness_tong_the ?? 0,
                            tong_chi_phi_dinh_dang: data.tong_chi_phi_format ?? '0',
                            trong_ngan_sach: Boolean(data.trong_ngan_sach),
                            so_ngay: data.so_ngay ?? this.ho_so_mau.so_ngay,
                            so_dem: data.so_dem ?? Math.max(0, (data.so_ngay || 1) - 1),
                            so_phong: data.so_phong ?? 1
                        };

                        if (!data.trong_ngan_sach && !silent) {
                            this.hienThongBao(
                                data.canh_bao_ngan_sach || `Chi phí (${data.tong_chi_phi_format}đ) vượt ngân sách chung!`,
                                'warning'
                            );
                        } else if (!silent) {
                            const ksNote = hotelOverrideId && this.khach_san_goi_y
                                ? ` Đã tính lại toàn bộ lịch trình theo ${this.khach_san_goi_y.ten_khach_san}.`
                                : '';
                            this.hienThongBao(
                                `Mô phỏng thành công! ${data.so_ngay} ngày (${data.tong_so_diem} chặng). Điểm AI: ${data.fitness_tong_the}/100.${ksNote}`,
                                'success'
                            );
                        }

                        this.$nextTick(() => {
                            this.id_diem_dung_chon = this.diemDangHienThiTrenBanDo[0]?.buoc || 1;
                            this.veBanDoAi();
                            if (this.hien_modal_osm) {
                                this.renderModalOsmMap();
                            }
                        });
                    } else if (!silent) {
                        this.hienThongBao((res.data && res.data.message) || 'Không có dữ liệu địa điểm phù hợp để mô phỏng!', 'warning');
                    }
                })
                .catch(err => {
                    if (reqId !== this.requestSeqMoPhong) return;
                    this.dang_mo_phong = false;
                    console.error('Lỗi simulate API:', err);
                    if (!silent) {
                        this.hienThongBao('Lỗi kết nối máy chủ khi chạy mô phỏng!', 'error');
                    }
                });
        },

        // ---------------- TIMELINE STYLING HELPERS ----------------
        styleTheDiemDung(stop) {
            if (this.id_diem_dung_chon === stop.buoc) {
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
            return 'background-color: #F8FAFC; border-color: #E2E8F0;';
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
                return cost > 0 ? `${this.formatVnd(cost)} đ` : 'Đã tính vào tiền phòng lưu trú';
            }
            if (stop.la_diem_nghi_tai_cho) {
                return cost > 0 ? `${this.formatVnd(cost)} đ` : 'Nghỉ trưa tại chỗ';
            }
            if (cost > 0) {
                const perGuest = Number(stop.gia_moi_nguoi ?? stop.gia_tham_khao ?? 0);
                return perGuest > 0 ? `${this.formatVnd(cost)} đ (${this.formatVnd(perGuest)} đ/người)` : `${this.formatVnd(cost)} đ`;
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
                fontWeight: '600'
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

        // ---------------- MODALS & ROUTE MAPS ----------------
        moModalToanGiai() {
            this.hien_modal_toan_giai = true;
        },
        moModalOsm() {
            this.hien_modal_osm = true;
            this.$nextTick(() => {
                this.renderModalOsmMap();
            });
        },
        dongModalOsm() {
            this.hien_modal_osm = false;
            if (this.banDoModal) {
                this.banDoModal.remove();
                this.banDoModal = null;
            }
        },
        chonDiemDung(stop) {
            this.id_diem_dung_chon = stop.buoc;
            if (this.banDoAi && stop.lat && stop.lng) {
                this.banDoAi.flyTo([stop.lat, stop.lng], 15, { duration: 0.6 });
            }
        },
        xemViTriKhachSanTrenMap() {
            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do && this.banDoAi) {
                this.banDoAi.flyTo([Number(this.khach_san_goi_y.vi_do), Number(this.khach_san_goi_y.kinh_do)], 15, { duration: 0.6 });
            }
        },
        veTrungTamAiMap() {
            if (!this.banDoAi) return;
            const latlngs = this.diemDangHienThiTrenBanDo
                .filter(s => Number.isFinite(s.lat) && Number.isFinite(s.lng))
                .map(s => [s.lat, s.lng]);
            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                latlngs.push([Number(this.khach_san_goi_y.vi_do), Number(this.khach_san_goi_y.kinh_do)]);
            }
            if (latlngs.length > 0) {
                const bounds = banDoLib.latLngBounds(latlngs);
                if (bounds.isValid()) this.banDoAi.fitBounds(bounds.pad(0.2));
            }
        },
        veBanDoAi() {
            const el = document.getElementById('aiRouteOsmMap');
            if (!el) return;

            if (!this.banDoAi) {
                this.banDoAi = banDoLib.map('aiRouteOsmMap', {
                    zoomControl: true,
                    attributionControl: false
                }).setView([16.0544, 108.2322], 13);

                createOpenFreeMapLayer().addTo(this.banDoAi);
                this.lopDanhDauAi = banDoLib.layerGroup().addTo(this.banDoAi);
            }

            if (this.lopDanhDauAi) this.lopDanhDauAi.clearLayers();
            if (this.duongTuyenAi && this.banDoAi) {
                this.banDoAi.removeLayer(this.duongTuyenAi);
                this.duongTuyenAi = null;
            }
            const routeSeq = (this._aiRouteSeq = (this._aiRouteSeq || 0) + 1);

            setTimeout(() => {
                if (this.banDoAi) this.banDoAi.invalidateSize();
            }, 220);

            const stops = this.diemDangHienThiTrenBanDo.filter(s => Number.isFinite(s.lat) && Number.isFinite(s.lng) && s.lat !== 0);
            if (stops.length === 0) return;

            this.themMarkersLenBanDo(this.lopDanhDauAi, stops, 28, true);

            const latlngs = stops.map(s => [s.lat, s.lng]);
            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                latlngs.push([Number(this.khach_san_goi_y.vi_do), Number(this.khach_san_goi_y.kinh_do)]);
            }

            const coordsKhoiTao = this.taoDuongDiQuaCau(stops);
            if (coordsKhoiTao && coordsKhoiTao.length >= 2) {
                this.duongTuyenAi = banDoLib.polyline(coordsKhoiTao, {
                    color: '#0284C7',
                    weight: 4.5,
                    opacity: 0.85,
                    lineJoin: 'round',
                    lineCap: 'round'
                }).addTo(this.banDoAi);
            }

            this.layDuongDiValhallaThucTe(stops, (realRoadCoords) => {
                if (routeSeq !== this._aiRouteSeq) return;
                if (this.duongTuyenAi && this.banDoAi) {
                    this.banDoAi.removeLayer(this.duongTuyenAi);
                }
                if (this.banDoAi && realRoadCoords && realRoadCoords.length >= 2) {
                    this.duongTuyenAi = banDoLib.polyline(realRoadCoords, {
                        color: '#0284C7',
                        weight: 4.8,
                        opacity: 0.92,
                        lineJoin: 'round',
                        lineCap: 'round'
                    }).addTo(this.banDoAi);
                }
            });

            try {
                const bounds = banDoLib.latLngBounds(latlngs);
                if (bounds.isValid()) this.banDoAi.fitBounds(bounds.pad(0.18));
            } catch (e) {
                this.banDoAi.setView([16.0544, 108.2322], 12);
            }
        },
        renderModalOsmMap() {
            const el = document.getElementById('aiRouteOsmModalMap');
            if (!el) return;

            if (this.banDoModal) {
                this.banDoModal.remove();
                this.banDoModal = null;
            }

            this.banDoModal = banDoLib.map('aiRouteOsmModalMap', {
                zoomControl: true,
                attributionControl: false
            }).setView([16.0544, 108.2322], 13);

            createOpenFreeMapLayer().addTo(this.banDoModal);
            this.lopDanhDauModal = banDoLib.layerGroup().addTo(this.banDoModal);

            const stops = this.diemDangHienThiTrenBanDo.filter(s => Number.isFinite(s.lat) && Number.isFinite(s.lng) && s.lat !== 0);
            this.themMarkersLenBanDo(this.lopDanhDauModal, stops, 30, false);

            const latlngs = stops.map(s => [s.lat, s.lng]);
            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                latlngs.push([Number(this.khach_san_goi_y.vi_do), Number(this.khach_san_goi_y.kinh_do)]);
            }

            const modalCoordsKhoiTao = this.taoDuongDiQuaCau(stops);
            if (modalCoordsKhoiTao && modalCoordsKhoiTao.length >= 2) {
                this.duongTuyenModal = banDoLib.polyline(modalCoordsKhoiTao, {
                    color: '#0284C7',
                    weight: 5,
                    opacity: 0.88,
                    lineJoin: 'round',
                    lineCap: 'round'
                }).addTo(this.banDoModal);
            }

            const modalRouteSeq = (this._aiModalRouteSeq = (this._aiModalRouteSeq || 0) + 1);
            this.layDuongDiValhallaThucTe(stops, (realRoadCoords) => {
                if (modalRouteSeq !== this._aiModalRouteSeq) return;
                if (this.duongTuyenModal && this.banDoModal) {
                    this.banDoModal.removeLayer(this.duongTuyenModal);
                }
                if (this.banDoModal && realRoadCoords && realRoadCoords.length >= 2) {
                    this.duongTuyenModal = banDoLib.polyline(realRoadCoords, {
                        color: '#0284C7',
                        weight: 5,
                        opacity: 0.92,
                        lineJoin: 'round',
                        lineCap: 'round'
                    }).addTo(this.banDoModal);
                }
            });

            setTimeout(() => {
                if (this.banDoModal) {
                    this.banDoModal.invalidateSize();
                    if (latlngs.length >= 2) {
                        try {
                            const bounds = banDoLib.latLngBounds(latlngs);
                            if (bounds.isValid()) this.banDoModal.fitBounds(bounds.pad(0.18));
                        } catch (e) {
                            this.banDoModal.setView([16.0544, 108.2322], 12);
                        }
                    }
                }
            }, 260);
        },
        themMarkersLenBanDo(layerGroup, stops, sizePx = 28, selectOnClick = false) {
            stops.forEach((stop) => {
                if (stop.la_diem_nghi_khach_san) return; // Khách sạn vẽ bằng ghim 🏨 riêng nổi bật
                const bg = this.mauHuyHieuDiemDung(stop);
                const labelTxt = stop.la_su_kien_cau_rong ? '🔥' : stop.buoc;
                const pinIcon = banDoLib.divIcon({
                    className: 'custom-ai-pin',
                    html: `<div style="background-color:${bg};color:#FFFFFF;width:${sizePx}px;height:${sizePx}px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;border:2.5px solid #FFFFFF;box-shadow:0 3px 6px rgba(0,0,0,0.35);cursor:pointer;">${labelTxt}</div>`,
                    iconSize: [sizePx, sizePx],
                    iconAnchor: [sizePx / 2, sizePx / 2]
                });

                const giaDinhDang = this.hienThiChiPhiStop(stop);
                const mealBadgeHtml = stop.loai_bua_an
                    ? `<div style="display:inline-block;padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;background:#FEF3C7;color:#B45309;margin-top:2px;">${escapeHtml(stop.badge_bua_an || this.nhanMacDinhBuaAn(stop.loai_bua_an))}</div>`
                    : '';

                const marker = banDoLib.marker([stop.lat, stop.lng], { icon: pinIcon }).addTo(layerGroup);
                marker.bindPopup(`
                    <div style="font-size:12px;line-height:1.6;min-width:195px;">
                        <span style="font-size:10px;font-weight:bold;color:${bg};">Bước #${stop.buoc} ${stop.ngay ? '• ' + escapeHtml(stop.ngay) : ''}</span>
                        <div style="font-weight:700;color:#172B4D;margin:2px 0;font-size:13px;">${escapeHtml(stop.ten_diem)}</div>
                        ${mealBadgeHtml}
                        <div style="color:#0284C7;font-size:11px;">⏰ ${escapeHtml(stop.khung_gio)}</div>
                        ${stop.khop_the ? `<div style="color:#64748B;font-size:11px;margin-top:2px;">${escapeHtml(stop.khop_the)}</div>` : ''}
                        <div style="color:#15803D;font-size:11px;font-weight:600;margin-top:2px;">💰 ${escapeHtml(giaDinhDang)}</div>
                        ${stop.avg_rating ? `<div style="color:#D97706;font-size:11px;">⭐ ${stop.avg_rating}/5</div>` : ''}
                    </div>
                `);
                if (selectOnClick) {
                    marker.on('click', () => {
                        this.id_diem_dung_chon = stop.buoc;
                    });
                }
            });

            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                const ks = this.khach_san_goi_y;
                const hotelIcon = banDoLib.divIcon({
                    className: 'custom-hotel-pin',
                    html: `<div style="background:linear-gradient(135deg,#8B5CF6,#6D28D9);color:#FFFFFF;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;border:2.5px solid #FFFFFF;box-shadow:0 4px 10px rgba(109,40,217,0.5);cursor:pointer;" title="Chỗ nghỉ AI: ${escapeHtml(ks.ten_khach_san)}">🏨</div>`,
                    iconSize: [34, 34],
                    iconAnchor: [17, 17]
                });

                const hotelMarker = banDoLib.marker([Number(ks.vi_do), Number(ks.kinh_do)], { icon: hotelIcon }).addTo(layerGroup);
                const giaPhong = ks.gia_phong_format || (ks.gia_phong ? Number(ks.gia_phong).toLocaleString('vi-VN') + ' đ/đêm' : 'Liên hệ');
                const bookingHtml = ks.link_dat_phong
                    ? `<div style="margin-top:6px;"><a href="${escapeHtml(ks.link_dat_phong)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:4px 10px;border-radius:999px;background:#6D28D9;color:#FFFFFF;font-size:11px;font-weight:700;text-decoration:none;">Đặt phòng ↗</a></div>`
                    : '';
                hotelMarker.bindPopup(`
                    <div style="font-size:12px;line-height:1.5;min-width:210px;">
                        <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;background:#EDE9FE;color:#6D28D9;">🏨 Chỗ Nghỉ Neo Lịch Trình</span>
                        <div style="font-weight:700;color:#1E1B4B;margin:4px 0 2px 0;font-size:13px;">${escapeHtml(ks.ten_khach_san)}</div>
                        <div style="color:#64748B;font-size:11px;">📍 ${escapeHtml(ks.dia_chi || 'Đà Nẵng')}</div>
                        <div style="color:#0284C7;font-size:11px;margin-top:2px;">⚡ Cách cụm tham quan ~${escapeHtml(ks.khoang_cach_km || '2')} km</div>
                        <div style="color:#15803D;font-size:12px;font-weight:700;margin-top:3px;">💰 ${escapeHtml(giaPhong)}</div>
                        ${bookingHtml}
                    </div>
                `);
            }
        },
        taoDuongDiQuaCau(stops) {
            if (!stops || stops.length < 2) return [];
            const result = [];

            const CAU_RONG = {
                lat: 16.0611,
                tiepCanDong: [16.0608, 108.2400],
                dong: [16.0611, 108.2335],
                than: [16.0611, 108.2280],
                tay: [16.0611, 108.2238]
            };
            const CAU_TRAN_THI_LY = {
                lat: 16.0505,
                tiepCanDong: [16.0505, 108.2380],
                dong: [16.0505, 108.2340],
                than: [16.0505, 108.2285],
                tay: [16.0505, 108.2225]
            };
            const CAU_SONG_HAN = {
                lat: 16.0725,
                tiepCanDong: [16.0725, 108.2340],
                dong: [16.0725, 108.2305],
                than: [16.0725, 108.2260],
                tay: [16.0725, 108.2228]
            };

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
                    } else if (curWest && nextWest && Math.abs(cur.lat - next.lat) > 0.015) {
                        result.push([(cur.lat + next.lat) / 2, 108.2230]);
                    }
                }
            }
            return result;
        },
        async layDuongDiValhallaThucTe(stops, callback) {
            if (!stops || stops.length < 2) return;
            const costing = this.costingValhalla;

            // Khử trùng tọa độ liên tiếp giống nhau (VD: khách sạn / nghỉ trưa tại chỗ)
            const deduped = [];
            for (const s of stops) {
                const prev = deduped[deduped.length - 1];
                if (!prev || Math.abs(prev.lat - s.lat) > 1e-5 || Math.abs(prev.lng - s.lng) > 1e-5) {
                    deduped.push({ lat: s.lat, lng: s.lng });
                }
            }
            if (deduped.length < 2) return;

            const fetchChunk = async (chunk) => {
                const coordStr = chunk.map(s => `${s.lng},${s.lat}`).join(';');
                try {
                    const res = await api.get('/api/thoi-tiet/valhalla-route', {
                        params: { coords: coordStr, costing },
                        timeout: 8000
                    });
                    if (res.data?.success && !res.data?.is_fallback && res.data.data?.coordinates?.length > 0) {
                        return res.data.data.coordinates.map(c => [c[1], c[0]]);
                    }
                } catch (err) {
                    console.warn('Lỗi proxy Valhalla qua BE, thử Valhalla/OSRM trực tiếp:', err);
                }

                try {
                    const data = await fetchValhallaDirectRoute(coordStr, costing);
                    if (data?.coordinates?.length > 0) {
                        return data.coordinates.map(c => [c[1], c[0]]);
                    }
                } catch (err2) {
                    console.warn('Lỗi kết nối Valhalla/OSRM trực tiếp:', err2);
                }
                return null;
            };

            const allCoords = [];
            const maxChunk = 10;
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
                    const fallbackSeg = this.taoDuongDiQuaCau(slice);
                    allCoords.push(...fallbackSeg);
                }
            }

            if (allCoords.length >= 2 && typeof callback === 'function') {
                callback(allCoords);
            }
        }
    }
};
</script>

<style scoped>
.ai-config-page {
    background-color: #F5F7FA;
    min-height: 100vh;
    color: #172B4D;
}

.page-title {
    font-size: 1.5rem;
    font-weight: 800;
    color: #172B4D;
}

.text-dark { color: #172B4D !important; }
.text-muted,
.text-secondary { color: #64748B !important; }
.bg-light { background-color: #F5F7FA !important; }

.form-control:focus,
.form-select:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.15);
}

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
.font-24 { font-size: 24px; }
.font-28 { font-size: 28px; }

.py-0-5 { padding-top: 2px; padding-bottom: 2px; }
.px-1-5 { padding-left: 6px; padding-right: 6px; }
.px-2-5 { padding-left: 10px; padding-right: 10px; }
.p-1-5 { padding: 6px 8px; }
.p-2-5 { padding: 10px 14px; }
.mb-0-5 { margin-bottom: 2px; }
.mt-0-5 { margin-top: 2px; }
.ms-0-5 { margin-left: 2px; }
.mb-1-5 { margin-bottom: 6px; }
.mt-1-5 { margin-top: 6px; }
.mb-2-5 { margin-bottom: 10px; }
.gap-1-5 { gap: 6px; }
.gap-2-5 { gap: 10px; }

.btn-pink-gradient {
    background: linear-gradient(135deg, #126782 0%, #0E5369 100%) !important;
    border: 1px solid #126782 !important;
    color: #FFFFFF !important;
    box-shadow: 0 2px 6px rgba(18, 103, 130, 0.25);
    transition: all 0.2s ease;
}
.btn-pink-gradient:hover {
    background: #0E5369 !important;
    color: #FFFFFF !important;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.35);
    transform: translateY(-1px);
}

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

.pulse-dot-blue {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #17BEBB;
    display: inline-block;
    box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7);
    animation: pulseBlue 2s infinite;
}

@keyframes pulseBlue {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(23, 190, 187, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0); }
}

.shadow-xs { box-shadow: 0 1px 3px rgba(16, 42, 67, 0.06); }

.kpi-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(16, 42, 67, 0.08);
}

.legend-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

.form-range {
    height: 6px;
    border-radius: 4px;
    outline: none;
}
.range-pink::-webkit-slider-thumb { background-color: #126782; box-shadow: 0 0 6px rgba(18, 103, 130, 0.4); cursor: pointer; }
.range-blue::-webkit-slider-thumb { background-color: #17BEBB; box-shadow: 0 0 6px rgba(23, 190, 187, 0.4); cursor: pointer; }
.range-amber::-webkit-slider-thumb { background-color: #F59E0B; box-shadow: 0 0 6px rgba(245, 158, 11, 0.5); cursor: pointer; }
.range-purple::-webkit-slider-thumb { background-color: #102A43; box-shadow: 0 0 6px rgba(16, 42, 67, 0.4); cursor: pointer; }
.range-rose::-webkit-slider-thumb { background-color: #FFB454; box-shadow: 0 0 6px rgba(255, 180, 84, 0.5); cursor: pointer; }

.stop-item-card { cursor: pointer; }
.stop-item-card:hover {
    filter: brightness(0.98);
    transform: translateX(2px);
}
.stop-item-card.active-stop {
    box-shadow: 0 0 0 1.5px #126782;
}

.step-circle {
    width: 26px;
    height: 26px;
    min-width: 26px;
}

.border-end-md { border-right: 1px solid #E2E8F0; }
@media (max-width: 767.98px) {
    .border-end-md {
        border-right: none;
        border-bottom: 1px solid #E2E8F0;
        padding-bottom: 1rem;
        margin-bottom: 1rem;
    }
}

.tag-pick-card {
    background-color: #FFFFFF;
    transition: all 0.15s ease;
}
.tag-pick-card:hover {
    border-color: #126782 !important;
    background-color: #F0F9FF;
}
.tag-pick-active {
    border-color: #126782 !important;
    background-color: #E6F4F8 !important;
    box-shadow: 0 2px 6px rgba(18, 103, 130, 0.12);
}

.modal-backdrop-custom {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(16, 42, 67, 0.5);
    backdrop-filter: blur(4px);
    z-index: 1050;
}
.modal-dialog-custom {
    animation: modalFadeIn 0.2s ease-out;
}
@keyframes modalFadeIn {
    from { opacity: 0; transform: scale(0.96) translateY(-10px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
}

.sim-budget-slider {
    -webkit-appearance: none;
    appearance: none;
    height: 8px;
    border-radius: 999px;
    outline: none;
    cursor: pointer;
    position: relative;
    z-index: 2;
}
.sim-budget-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #126782;
    border: 3px solid #FFFFFF;
    box-shadow: 0 2px 6px rgba(18, 103, 130, 0.45);
    cursor: grab;
}
.sim-notch-marks {
    position: absolute;
    top: 10px;
    left: 0;
    right: 0;
    height: 0;
    pointer-events: none;
    z-index: 1;
}
.sim-notch-item {
    position: absolute;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: auto;
    cursor: pointer;
}
.sim-notch-pin {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #CBD5E1;
    border: 2px solid #FFFFFF;
}
.sim-notch-item.active .sim-notch-pin { background: #126782; }
.sim-notch-item.current .sim-notch-pin {
    transform: scale(1.3);
    background: #172B4D;
}
.sim-notch-label {
    font-size: 10px;
    font-weight: 600;
    color: #64748B;
    margin-top: 6px;
    white-space: nowrap;
}
.sim-notch-item.current .sim-notch-label {
    color: #126782;
    font-weight: 800;
}

.sim-poi-dropdown {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    max-height: 235px;
    overflow-y: auto;
    z-index: 1200;
}
.sim-poi-item:hover {
    background-color: #F0FDFA !important;
}
.cursor-pointer {
    cursor: pointer;
}
</style>
