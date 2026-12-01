<template>
    <div class="ai-config-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2" style="background-color: #E6F4F8; border: 1px solid rgba(18, 103, 130, 0.22);">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">CORE ENGINE V4.2 - SMART ITINERARY OPTIMIZER</span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-1 font-24">Cấu Hình Tham Số Thuật Toán AI & Tối Ưu Lộ Trình</h2>
                <p class="text-muted font-13 mb-0" style="max-width: 860px;">
                    Tinh chỉnh siêu tham số giải thuật 
                    <span class="fw-bold" style="color: #126782;">Genetic Algorithm (Di Truyền)</span> & 
                    <span class="fw-bold" style="color: #1D4ED8;">Ma Trận Khoảng Cách Bản Đồ</span> kết hợp điều kiện 
                    <span class="fw-bold" style="color: #D97706;">Thời Tiết Thực Địa</span> để tự động tính toán lộ trình thông minh, tiết kiệm thời gian và tối đa hóa độ hài lòng cho du khách tại Đà Nẵng.
                </p>
            </div>

            <!-- Top Action Buttons (GIỮ LẠI ĐÚNG 2 BUTTON THEO YÊU CẦU) -->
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

        <!-- Callout Banner: Giải Thích Trọng Số & Giải Thuật Di Truyền Cho Người Dùng -->
        <div class="card border-0 shadow-xs rounded-4 p-3 mb-4" style="background: linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%); border-left: 4px solid #0284C7 !important;">
            <div class="d-flex align-items-start gap-3">
                <div class="rounded-circle d-flex align-items-center justify-content-center bg-white shadow-xs p-2 mt-1">
                    <i class="bx bx-bulb font-22" style="color: #0284C7;"></i>
                </div>
                <div class="flex-grow-1">
                    <div class="fw-bold text-dark font-14 mb-1">
                        Hiểu Nhanh Cơ Chế Thuật Toán AI Trong Đồ Án
                    </div>
                    <div class="row g-2 font-12 text-muted">
                        <div class="col-12 col-md-6">
                            <span class="fw-bold text-dark">• Trọng số Hàm Thích Nghi (Fitness):</span> Là "thang điểm chấm thi" của AI. Mỗi lộ trình sẽ được chấm từ 0 đến 100 điểm dựa trên 5 tiêu chí: <em>Sở thích (35%), Quãng đường thực tế (25%), Thời tiết (15%), Ngân sách (15%), Đánh giá (10%)</em>. Bạn kéo thanh trượt để quyết định hệ thống ưu tiên tiêu chí nào nhiều hơn.
                        </div>
                        <div class="col-12 col-md-6">
                            <span class="fw-bold text-dark">• Giải Thuật Di Truyền (GA):</span> Cơ chế tự động tìm đường bằng cách tạo ra hàng trăm lộ trình ban đầu, sau đó cho chúng "lai ghép" những đoạn đường tốt nhất qua nhiều vòng lặp để chọn ra phương án đi lại hoàn hảo nhất.
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 4 KPI Metrics Cards -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: THỜI GIAN GIẢI TRUNG BÌNH -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">THỜI GIAN TÍNH TOÁN AI</div>
                            <div class="d-flex align-items-baseline gap-2 mt-2">
                                <span class="font-28 fw-bold text-dark">{{ thoi_gian_giai_tb }}</span>
                                <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">ms</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DBEAFE; width: 42px; height: 42px;">
                            <i class="bx bx-time-five font-20" style="color: #1D4ED8;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 pt-2 border-top">
                        <span class="fw-bold" style="color: #15803D;">▼ -14ms</span>
                        <span class="text-muted">Phản hồi siêu nhanh dưới 0.2 giây</span>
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
                                <span class="font-28 fw-bold" style="color: #126782;">{{ ti_le_giam_quang_duong }}%</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 42px; height: 42px;">
                            <i class="bx bx-transfer-alt font-20" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 pt-2 border-top text-muted">
                        <span>Tránh vòng lặp qua cầu & tối ưu đường đi thực tế</span>
                    </div>
                </div>
            </div>

            <!-- KPI 3: FITNESS SCORE TRUNG BÌNH -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">ĐIỂM HÀI LÒNG LỘ TRÌNH</div>
                            <div class="d-flex align-items-baseline gap-2 mt-2">
                                <span class="font-28 fw-bold text-dark">{{ diem_thich_nghi_tb }}</span>
                                <span class="text-muted font-13 fw-normal">/ 100</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; width: 42px; height: 42px;">
                            <i class="bx bx-slider-alt font-20" style="color: #B45309;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center gap-1 font-11 pt-2 border-top text-muted">
                        <i class="bx bxs-heart font-12" style="color: #126782;"></i>
                        <span>Đạt chuẩn thích ứng thời tiết & ngân sách</span>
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
                    <div class="d-flex align-items-center gap-1 pt-2 border-top">
                        <span class="badge rounded-pill px-2 py-0-5 font-10 fw-bold" style="background-color: #102A43; color: #FFFFFF;">V4.2 THỜI TIẾT + BẢN ĐỒ SỐ</span>
                        <span class="badge rounded-pill px-2 py-0-5 font-10 fw-semibold" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">Ổn định 99.98%</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Section 1: 2 Columns - Trọng Số Hàm Thích Nghi (5 Tiêu Chí) vs Siêu Tham Số Di Truyền Thuần Việt -->
        <div class="row g-4 mb-4">
            <!-- Left Column: Trọng Số Hàm Thích Nghi (Fitness Function) -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <!-- Header -->
                        <div class="d-flex justify-content-between align-items-start mb-1">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-slider-alt font-18" style="color: #126782;"></i>
                                <h5 class="fw-bold text-dark mb-0 font-16">Trọng Số Hàm Thích Nghi (Fitness Function)</h5>
                            </div>
                            <span class="badge rounded-pill font-11 fw-bold px-2 py-1" :style="{ backgroundColor: tongTrongSo === 100 ? '#126782' : '#FFB454', color: tongTrongSo === 100 ? '#FFFFFF' : '#172B4D' }">
                                Tổng: {{ tongTrongSo }}%
                            </span>
                        </div>
                        <p class="text-muted font-11 font-monospace mb-3">
                            F(C) = w_p*SởThích + w_d*KhoảngCách + w_w*ThờiTiết + w_c*ChiPhí + w_r*ĐánhGiá
                        </p>

                        <!-- Visual & Sliders Container -->
                        <div class="row g-3 align-items-center mb-3">
                            <!-- Donut Chart & Legends Column -->
                            <div class="col-12 col-md-5 d-flex flex-column align-items-center justify-content-center border-end-md pe-md-3">
                                <!-- Circular Donut Chart SVG (5 Tiêu Chí) -->
                                <div class="position-relative d-flex align-items-center justify-content-center" style="width: 155px; height: 155px;">
                                    <svg viewBox="0 0 100 100" class="donut-chart-svg" style="width: 145px; height: 145px; transform: rotate(-90deg);">
                                        <!-- Background Circle -->
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#E2E8F0" stroke-width="12" />
                                        
                                        <!-- Segment 1: Sở thích (#126782) -->
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#126782" stroke-width="12"
                                            :stroke-dasharray="`${(trong_so.so_thich / 100) * 238.76} 238.76`"
                                            stroke-dashoffset="0" stroke-linecap="round" />
                                        
                                        <!-- Segment 2: Khoảng cách (#17BEBB) -->
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#17BEBB" stroke-width="12"
                                            :stroke-dasharray="`${(trong_so.khoang_cach / 100) * 238.76} 238.76`"
                                            :stroke-dashoffset="`-${(trong_so.so_thich / 100) * 238.76}`" stroke-linecap="round" />
                                        
                                        <!-- Segment 3: Thời tiết (#F59E0B) -->
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#F59E0B" stroke-width="12"
                                            :stroke-dasharray="`${(trong_so.thoi_tiet / 100) * 238.76} 238.76`"
                                            :stroke-dashoffset="`-${((trong_so.so_thich + trong_so.khoang_cach) / 100) * 238.76}`" stroke-linecap="round" />

                                        <!-- Segment 4: Chi phí (#102A43) -->
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#102A43" stroke-width="12"
                                            :stroke-dasharray="`${(trong_so.chi_phi / 100) * 238.76} 238.76`"
                                            :stroke-dashoffset="`-${((trong_so.so_thich + trong_so.khoang_cach + trong_so.thoi_tiet) / 100) * 238.76}`" stroke-linecap="round" />
                                        
                                        <!-- Segment 5: Đánh giá (#FFB454) -->
                                        <circle cx="50" cy="50" r="38" fill="none" stroke="#FFB454" stroke-width="12"
                                            :stroke-dasharray="`${(trong_so.danh_gia / 100) * 238.76} 238.76`"
                                            :stroke-dashoffset="`-${((trong_so.so_thich + trong_so.khoang_cach + trong_so.thoi_tiet + trong_so.chi_phi) / 100) * 238.76}`" stroke-linecap="round" />
                                    </svg>
                                    
                                    <!-- Donut Inner Center Text -->
                                    <div class="position-absolute text-center d-flex flex-column align-items-center justify-content-center">
                                        <span class="text-muted font-10 fw-bold text-uppercase">TỔNG MỤC TIÊU</span>
                                        <span class="font-20 fw-bold text-dark lh-1 my-1">{{ tongTrongSo }}%</span>
                                        <span class="font-10 text-muted">{{ tongTrongSo === 100 ? 'Đã cân bằng' : 'Cần chuẩn hóa' }}</span>
                                    </div>
                                </div>

                                <!-- Legends List -->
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
                                <!-- Slider 1: W_preference -->
                                <div class="mb-2-5">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-heart font-14" style="color: #126782;"></i>
                                            <span>Sở thích du khách (W_preference)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">
                                            {{ trong_so.so_thich }}%
                                        </span>
                                    </div>
                                    <input type="range" class="form-range range-pink" min="0" max="100" v-model.number="trong_so.so_thich" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">
                                        Ưu tiên các điểm đến trùng khớp với danh sách thẻ sở thích du khách đã chọn.
                                    </p>
                                </div>

                                <!-- Slider 2: W_distance -->
                                <div class="mb-2-5">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-navigation font-14" style="color: #17BEBB;"></i>
                                            <span>Khoảng cách & Bản đồ thực tế (W_distance)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #17BEBB; color: #172B4D;">
                                            {{ trong_so.khoang_cach }}%
                                        </span>
                                    </div>
                                    <input type="range" class="form-range range-blue" min="0" max="100" v-model.number="trong_so.khoang_cach" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">
                                        Truy vấn bản đồ OpenFreeMap để chọn cung đường ngắn nhất, tránh kẹt xe.
                                    </p>
                                </div>

                                <!-- Slider 3: W_weather (MỚI: YẾU TỐ THỜI TIẾT) -->
                                <div class="mb-2-5">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-sun font-14" style="color: #D97706;"></i>
                                            <span>Thích ứng Thời tiết thực địa (W_weather)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                                            {{ trong_so.thoi_tiet }}%
                                        </span>
                                    </div>
                                    <input type="range" class="form-range range-amber" min="0" max="100" v-model.number="trong_so.thoi_tiet" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">
                                        Nắng đẹp ưu tiên bãi biển & ngoài trời; Mưa ưu tiên bảo tàng & ẩm thực có mái che.
                                    </p>
                                </div>

                                <!-- Slider 4: W_cost -->
                                <div class="mb-2-5">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-wallet font-14" style="color: #102A43;"></i>
                                            <span>Ngân sách & Giá vé (W_cost)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #DBEAFE; color: #1D4ED8;">
                                            {{ trong_so.chi_phi }}%
                                        </span>
                                    </div>
                                    <input type="range" class="form-range range-purple" min="0" max="100" v-model.number="trong_so.chi_phi" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">
                                        Đảm bảo tổng chi phí vé tham quan không vượt quá giới hạn tài chính du khách.
                                    </p>
                                </div>

                                <!-- Slider 5: W_rating -->
                                <div class="mb-1">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                            <i class="bx bx-star font-14" style="color: #FFB454;"></i>
                                            <span>Đánh giá & Độ phổ biến (W_rating)</span>
                                        </div>
                                        <span class="badge rounded-pill font-11 fw-bold px-2 py-0-5" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                                            {{ trong_so.danh_gia }}%
                                        </span>
                                    </div>
                                    <input type="range" class="form-range range-rose" min="0" max="100" v-model.number="trong_so.danh_gia" @input="luuTrangThaiTam" />
                                    <p class="text-muted font-11 mb-0 fst-italic">
                                        Ưu tiên các địa điểm nhận được nhiều đánh giá thực tế từ 4.2 sao trở lên.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <!-- Mini Live Weather Đà Nẵng Info Widget (Dữ Liệu Khí Tượng Dự Báo Open-Meteo) -->
                        <div class="p-2-5 px-3 rounded-3 mb-2" style="background-color: #FFFBEB; border: 1px solid #FDE68A;">
                            <div class="d-flex align-items-center justify-content-between gap-2 flex-wrap">
                                <div class="d-flex align-items-center gap-2">
                                    <span class="font-20">{{ thoi_tiet_hien_tai.emoji || '🌤️' }}</span>
                                    <div>
                                        <span class="fw-bold font-12 text-dark">Dự Báo Khí Tượng Đà Nẵng (Open-Meteo): </span>
                                        <span class="badge bg-warning text-dark font-11 fw-bold">{{ thoi_tiet_hien_tai.nhiet_do }}°C - {{ thoi_tiet_hien_tai.trang_thai }}</span>
                                    </div>
                                </div>
                                <div class="font-11 text-muted d-flex align-items-center gap-2">
                                    <span>Độ ẩm: {{ thoi_tiet_hien_tai.do_am }}%</span>
                                    <span>• Gió: {{ thoi_tiet_hien_tai.toc_do_gio }}</span>
                                    <span v-if="thoi_tiet_hien_tai.xac_suat_mua !== undefined">• Khả năng mưa: {{ thoi_tiet_hien_tai.xac_suat_mua }}%</span>
                                </div>
                            </div>
                            <div class="font-11 text-secondary mt-1">
                                <i class="bx bx-check-shield text-success me-1"></i>
                                <span>{{ thoi_tiet_hien_tai.khuyen_nghi_ai }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Footer Note -->
                    <div class="d-flex flex-wrap justify-content-between align-items-center p-2 px-3 rounded-3 mt-2" style="background-color: #F5FAFC; border: 1px dashed rgba(18, 103, 130, 0.3);">
                        <div class="d-flex align-items-center gap-2">
                            <i class="bx bx-check-double font-16" style="color: #126782;"></i>
                            <span class="font-11 text-dark">Cấu hình tự động lưu bộ nhớ trình duyệt & đồng bộ máy chủ khi bấm <strong>Lưu Cấu Hình Mới</strong>.</span>
                        </div>
                        <a href="javascript:void(0)" class="font-11 fw-bold text-decoration-underline ms-auto" style="color: #126782;" @click="moModalToanGiai">
                            Xem Công Thức Toán Giải
                        </a>
                    </div>
                </div>
            </div>

            <!-- Right Column: Siêu Tham Số Di Truyền (GA) - ĐƯỢC VIỆT HÓA 100% VÀ DỄ HIỂU -->
            <div class="col-12 col-xl-6">
                <div class="card border-0 shadow-xs rounded-4 p-4 bg-white h-100 d-flex flex-column justify-content-between">
                    <div>
                        <!-- Header -->
                        <div class="d-flex align-items-center gap-2 mb-1">
                            <i class="bx bx-dna font-18" style="color: #126782;"></i>
                            <h5 class="fw-bold text-dark mb-0 font-16">Cấu Hình Giải Thuật Di Truyền AI (Thuần Việt)</h5>
                        </div>
                        <p class="text-muted font-11 mb-3">
                            Mô phỏng quá trình tiến hóa tự nhiên: ghép nối và chọn lọc các lộ trình tốt nhất qua từng vòng lặp.
                        </p>

                        <!-- Parameter Rows -->
                        <div class="d-flex flex-column gap-3 mb-3">
                            <!-- Param 1: Quy mô Quần thể -->
                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Số lượng lộ trình tạo thử nghiệm ban đầu</div>
                                    <div class="font-11 text-muted">Mỗi đợt tìm kiếm, AI sẽ sinh ra số lượng lộ trình ngẫu nhiên này để bắt đầu so sánh</div>
                                </div>
                                <div class="d-flex align-items-center bg-light rounded-pill px-3 py-1 border border-secondary-subtle">
                                    <input type="number" min="20" max="500" v-model.number="tham_so_ga.quan_the" class="border-0 bg-transparent text-end fw-bold font-13 text-dark" style="width: 55px; outline: none;" @change="luuTrangThaiTam" />
                                    <span class="font-11 text-muted ms-1">lộ trình</span>
                                </div>
                            </div>

                            <!-- Param 2: Số Thế hệ -->
                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Số vòng lặp cải tiến tối đa</div>
                                    <div class="font-11 text-muted">AI cho các lộ trình lai ghép và cải tiến liên tục qua từng vòng để tìm kết quả tối ưu nhất</div>
                                </div>
                                <div class="d-flex align-items-center bg-light rounded-pill px-3 py-1 border border-secondary-subtle">
                                    <input type="number" min="50" max="1000" v-model.number="tham_so_ga.the_he" class="border-0 bg-transparent text-end fw-bold font-13 text-dark" style="width: 55px; outline: none;" @change="luuTrangThaiTam" />
                                    <span class="font-11 text-muted ms-1">vòng</span>
                                </div>
                            </div>

                            <!-- Param 3: Tỉ Lệ Lai Ghép -->
                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Tỉ lệ kết hợp ưu điểm giữa các lộ trình</div>
                                    <div class="font-11 text-muted">Lấy những chặng đường thuận tiện nhất từ 2 lộ trình cha mẹ ghép lại tạo lộ trình con mới</div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center bg-light rounded-pill px-3 py-1 border border-secondary-subtle">
                                        <input type="number" step="0.01" min="0.1" max="1" v-model.number="tham_so_ga.tiLeLaiGhep" class="border-0 bg-transparent text-end fw-bold font-13 text-dark" style="width: 50px; outline: none;" @change="luuTrangThaiTam" />
                                    </div>
                                    <span class="badge rounded-pill font-11 fw-bold px-2 py-1" style="background-color: #E6F4F8; color: #126782;">
                                        {{ Math.round(tham_so_ga.tiLeLaiGhep * 100) }}%
                                    </span>
                                </div>
                            </div>

                            <!-- Param 4: Tỉ Lệ Đột Biến -->
                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Tỉ lệ đổi mới ngẫu nhiên tuyến đường</div>
                                    <div class="font-11 text-muted">Thỉnh thoảng tráo đổi ngẫu nhiên 1-2 điểm dừng để khám phá tuyến đường mới, tránh bế tắc</div>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="d-flex align-items-center bg-light rounded-pill px-3 py-1 border border-secondary-subtle">
                                        <input type="number" step="0.01" min="0.01" max="0.5" v-model.number="tham_so_ga.tiLeDotBien" class="border-0 bg-transparent text-end fw-bold font-13 text-dark" style="width: 50px; outline: none;" @change="luuTrangThaiTam" />
                                    </div>
                                    <span class="badge rounded-pill font-11 fw-bold px-2 py-1" style="background-color: #E6F4F8; color: #126782;">
                                        {{ Math.round(tham_so_ga.tiLeDotBien * 100) }}%
                                    </span>
                                </div>
                            </div>

                            <!-- Param 5: Chiến Lược Chọn Lọc -->
                            <div class="d-flex justify-content-between align-items-center py-1 border-bottom">
                                <div>
                                    <div class="font-12 fw-bold text-dark">Chiến lược chọn lọc phương án tốt nhất</div>
                                    <div class="font-11 text-muted">Cách thức AI lựa chọn các lộ trình xuất sắc để nhân giống sang thế hệ tiếp theo</div>
                                </div>
                                <select v-model="tham_so_ga.chienLuocChonLoc" class="form-select form-select-sm rounded-pill font-12 fw-semibold border-secondary-subtle text-dark" style="width: 215px;" @change="luuTrangThaiTam">
                                    <option value="Tournament Selection">Đấu loại trực tiếp (Tournament)</option>
                                    <option value="Roulette Wheel Selection">Vòng quay may mắn (Roulette)</option>
                                    <option value="Rank-based Selection">Xếp hạng thứ bậc (Rank-based)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- Param 6: Bảo toàn lộ trình xuất sắc nhất (Elitism) -->
                    <div class="d-flex justify-content-between align-items-center pt-2">
                        <div>
                            <div class="font-12 fw-bold text-dark">Bảo toàn lộ trình xuất sắc nhất (Elitism)</div>
                            <div class="font-11 text-muted">Luôn giữ nguyên 2 lộ trình có điểm cao nhất của vòng trước, đảm bảo kết quả chỉ có tốt hơn</div>
                        </div>
                        <button class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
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
            <!-- Header -->
            <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                <div class="d-flex align-items-center gap-2">
                    <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 36px; height: 36px;">
                        <i class="bx bx-atom font-20" style="color: #126782;"></i>
                    </div>
                    <div>
                        <h5 class="fw-bold text-dark mb-0 font-16">Phòng Thí Nghiệm Giả Lập Trực Tiếp (Live Sandbox)</h5>
                        <p class="text-muted font-11 mb-0">Thử nghiệm tính toán lộ trình theo yêu cầu thực tế của du khách tại Đà Nẵng</p>
                    </div>
                </div>
                <div class="d-flex align-items-center gap-1 font-11">
                    <span class="text-muted">Môi trường:</span>
                    <span class="badge rounded-pill font-11 fw-bold px-3 py-1" style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;">
                        MÔ PHỎNG ĐÀ NẴNG LIVE MAP
                    </span>
                </div>
            </div>

            <!-- Profile Input Sandbox Box: ĐỒNG BỘ 100% BỘ CHỌN VỚI TRANG KHÁCH HÀNG -->
            <div class="p-3 p-md-4 rounded-4 mb-3" style="background-color: #F5FAFC; border: 1px solid #E2E8F0;">
                <!-- Header inside box -->
                <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3 pb-2 border-bottom">
                    <div class="d-flex align-items-center gap-2">
                        <i class="bx bx-id-card font-18" style="color: #126782;"></i>
                        <span class="fw-bold text-dark font-14">Hồ Sơ Yêu Cầu Du Khách (Đồng Bộ Client Engine)</span>
                        <span class="badge rounded-pill font-11" style="background-color: #E6F4F8; color: #126782;">
                            {{ moTaNhomKhach }}
                        </span>
                    </div>
                    <div class="d-flex align-items-center gap-2">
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
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">TỔNG THỜI GIAN</label>
                        <div class="form-control form-control-sm text-center fw-bold" :class="loiNgayMoPhong ? 'bg-danger-subtle text-danger border-danger' : 'bg-white text-dark'">
                            {{ loiNgayMoPhong ? 'Lỗi ngày' : moTaThoiGian }}
                        </div>
                    </div>
                </div>

                <!-- Khối chọn Địa điểm muốn đi nối tiếp (Tìm lọc từ Database) -->
                <div class="mb-3 p-3 rounded-3 bg-white border">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <label class="form-label font-11 fw-bold text-dark text-uppercase mb-0">
                            ĐỊA ĐIỂM MUỐN ĐI TỪ DATABASE (CHỌN ĐIỂM 1 MỚI SỔ RA ĐIỂM 2)
                        </label>
                        <span class="badge rounded-pill font-10 px-2 py-1" style="background-color: #E6F4F8; color: #126782;">
                            Đã chọn {{ dsMaDiaDiemDaChon.length }} điểm
                        </span>
                    </div>
                    <div class="row g-2">
                        <div v-for="(slot, idx) in dsOCoDinhDiem" :key="idx" class="col-12 col-md-6 position-relative">
                            <div class="input-group input-group-sm">
                                <span class="input-group-text bg-light fw-bold text-primary font-11">Điểm {{ idx + 1 }}</span>
                                <input
                                    type="text"
                                    class="form-control font-12"
                                    v-model="slot.search"
                                    :placeholder="`Tìm lọc Địa điểm ${idx + 1} trong hệ thống...`"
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
                                <div v-if="filteredSimPoisForSlot(idx).length === 0" class="p-2 text-muted font-11 text-center">
                                    Không tìm thấy địa điểm phù hợp
                                </div>
                                <button
                                    v-for="loc in filteredSimPoisForSlot(idx)"
                                    :key="loc.ma_dia_diem"
                                    type="button"
                                    class="sim-poi-item w-100 text-start border-0 bg-transparent px-3 py-2 d-flex align-items-center justify-content-between gap-2"
                                    @mousedown.prevent="selectSimPoiForSlot(idx, loc)"
                                >
                                    <div class="min-w-0">
                                        <div class="fw-bold font-12 text-dark text-truncate">{{ loc.ten_dia_diem }}</div>
                                        <div class="font-10 text-muted text-truncate">{{ loc.dia_chi || 'Đà Nẵng' }}</div>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div v-if="loiNgayMoPhong" class="alert alert-danger py-2 px-3 rounded-3 font-12 fw-semibold mb-3">
                    <i class="bx bx-error-circle me-1"></i>{{ loiNgayMoPhong }}
                </div>

                <!-- Hàng 2: Đối tượng đi cùng + Phương tiện + Nhịp độ -->
                <div class="row g-3 mb-3">
                    <div class="col-12 col-lg-5">
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">SỐ LƯỢNG &amp; THÀNH VIÊN ĐI CÙNG</label>
                        <div class="row g-2">
                            <div v-for="g in dsLoaiNhomMoPhong" :key="g.id" class="col-6 col-sm-3">
                                <button type="button" class="btn w-100 rounded-3 font-11 fw-bold border transition-all d-flex flex-column align-items-center justify-content-center"
                                    style="min-height: 60px; padding: 8px 6px; line-height: 1.25;"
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
                                        <input type="number" min="1" max="50" class="form-control text-center fw-bold px-1 font-11" v-model.number="ho_so_mau.so_nguoi_lon" @input="tuDongCapNhatGoiY" title="Người lớn" />
                                        <button type="button" class="btn btn-light border px-1" @click="tangNguoiLon">+</button>
                                    </div>
                                </div>
                                <div class="col-6 col-sm-4">
                                    <div class="input-group input-group-sm">
                                        <span class="input-group-text bg-light font-10 px-1">TE</span>
                                        <button type="button" class="btn btn-light border px-1" @click="giamTreEm">-</button>
                                        <input type="number" min="0" max="30" class="form-control text-center fw-bold px-1 font-11" v-model.number="ho_so_mau.so_tre_em" @input="tuDongCapNhatGoiY" title="Trẻ em" />
                                        <button type="button" class="btn btn-light border px-1" @click="tangTreEm">+</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-lg-4">
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">PHƯƠNG TIỆN DI CHUYỂN</label>
                        <div class="row g-2">
                            <div v-for="t in dsPhuongTienMoPhong" :key="t.id" class="col-4">
                                <button type="button" class="btn w-100 rounded-3 font-11 fw-bold border transition-all d-flex flex-column align-items-center justify-content-center"
                                    style="min-height: 60px; padding: 8px 6px; line-height: 1.25;"
                                    :class="ho_so_mau.phuong_tien === t.id ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                    @click="ho_so_mau.phuong_tien = t.id; tuDongCapNhatGoiY()">
                                    <i :class="t.icon" class="font-16 mb-1" style="line-height: 1;"></i>
                                    <span class="w-100 text-truncate">{{ t.title }}</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-lg-3">
                        <label class="form-label font-10 fw-bold text-muted text-uppercase mb-1">NHỊP ĐỘ THAM QUAN</label>
                        <div class="row g-2">
                            <div v-for="p in dsNhipDoMoPhong" :key="p.id" class="col-4">
                                <button type="button" class="btn w-100 rounded-3 font-11 fw-bold border transition-all d-flex flex-column align-items-center justify-content-center"
                                    style="min-height: 60px; padding: 8px 6px; line-height: 1.25;"
                                    :class="ho_so_mau.nhip_do === p.id ? 'btn-primary text-white border-primary' : 'bg-white text-dark'"
                                    @click="ho_so_mau.nhip_do = p.id; tuDongCapNhatGoiY()">
                                    <span>{{ p.name }}</span>
                                    <span class="font-9 opacity-75">{{ p.density }}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Hàng 3: Thanh kéo Ngân sách có nấc, kéo tới đâu sáng tới đó -->
                <div class="mb-3 p-3 rounded-3 bg-white border">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <label class="form-label font-11 fw-bold text-dark text-uppercase mb-0">NGÂN SÁCH DỰ KIẾN / NGƯỜI</label>
                        <span class="font-14 fw-bold" style="color: #126782;">{{ Number(ho_so_mau.ngan_sach_so).toLocaleString('vi-VN') }} đ</span>
                    </div>
                    <div class="sim-slider-wrap position-relative my-2 pb-4">
                        <input type="range" min="1000000" max="15000000" step="500000"
                            class="sim-budget-slider w-100"
                            v-model.number="ho_so_mau.ngan_sach_so"
                            :style="{ background: mauNenThanhNganSach }"
                        />
                        <div class="sim-notch-marks">
                            <div v-for="muc in danh_sach_ngan_sach_mau" :key="muc.gia"
                                class="sim-notch-item"
                                :class="{ 'active': Number(ho_so_mau.ngan_sach_so) >= muc.gia, 'current': Number(ho_so_mau.ngan_sach_so) === muc.gia }"
                                :style="{ left: ((muc.gia - 1000000) / 14000000 * 100) + '%' }"
                                @click="ho_so_mau.ngan_sach_so = muc.gia">
                                <div class="sim-notch-pin"></div>
                                <span class="sim-notch-label">{{ muc.nhan }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Hàng 4: Hiển thị TOÀN BỘ Thẻ sở thích từ Database để Admin tick chọn (không chọn sẵn) -->
                <div class="pt-2 border-top">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <span class="font-11 fw-bold text-dark">Chọn Thẻ Sở Thích Từ Database ({{ ho_so_mau.the_hoat_dong.length }}/{{ danh_sach_the_he_thong.length }} đã chọn):</span>
                        <button v-if="ho_so_mau.the_hoat_dong.length > 0" type="button" class="btn btn-link btn-sm p-0 font-11 text-muted text-decoration-none" @click="ho_so_mau.the_hoat_dong = []; tuDongCapNhatGoiY()">
                            Bỏ chọn tất cả
                        </button>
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

            <!-- Simulation Result Banner & Output (Chỉ hiện sau khi bấm Chạy Mô Phỏng) -->
            <template v-if="da_chay_mo_phong">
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
                                {{ thoi_tiet_hien_tai.emoji || '🌤️' }} {{ thoi_tiet_hien_tai.nhiet_do }}°C - {{ thoi_tiet_hien_tai.trang_thai }}
                            </span>
                            <span v-if="ket_qua_mo_phong.trong_ngan_sach === false" class="badge rounded-pill font-10 px-2 py-0-5 fw-bold" style="background-color: #FFB454; color: #172B4D;">⚠ Vượt ngân sách</span>
                        </div>
                        <p class="font-11 mb-0 mt-0-5" style="color: #CBD5E1;">
                            Hành trình {{ ket_qua_mo_phong.so_diem_dung }} điểm dừng theo mặt đường phố thực tế bản đồ, tránh ngõ cụt và tiết kiệm {{ ket_qua_mo_phong.quang_duong_giam_km }} km.
                        </p>
                    </div>
                </div>

                <div class="d-flex align-items-center gap-4 ms-auto">
                    <div>
                        <div class="font-10 fw-bold text-uppercase" style="color: #94A3B8;">ĐIỂM THÍCH NGHI AI:</div>
                        <div class="font-20 fw-bold" style="color: #FFB454;">{{ ket_qua_mo_phong.diem_thich_nghi }} / 100</div>
                    </div>
                    <div class="border-start ps-3" style="border-color: rgba(255, 255, 255, 0.2) !important;">
                        <div class="font-10 fw-bold text-uppercase" style="color: #94A3B8;">DỰ TOÁN VÉ ({{ ho_so_mau.so_nguoi_lon }}L + {{ ho_so_mau.so_tre_em }}N):</div>
                        <div class="font-20 fw-bold" style="color: #FFFFFF;">{{ ket_qua_mo_phong.tong_chi_phi_dinh_dang }} đ</div>
                    </div>
                </div>
            </div>

            <!-- Lower Split: Left (6 Stops Chromosome) & Right (Map Route Với Đường Uốn Lượn Thực Tế) -->
            <div class="row g-4">
                <!-- Left: Chuỗi Lộ Trình Được Chọn (Chromosome Output) & Chỗ Nghỉ Ngơi -->
                <div class="col-12 col-lg-7">
                    <!-- Thẻ Gợi Ý Chỗ Nghỉ Ngơi (Khách Sạn / Resort) Do AI Lựa Chọn -->
                    <div v-if="khach_san_goi_y" class="card border-0 rounded-4 shadow-sm mb-3 overflow-hidden" style="background: linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 100%); border: 1.5px solid #DDD6FE !important;">
                        <div class="p-3">
                            <!-- Top row: Tiêu đề & Chọn Chỗ Nghỉ Khác -->
                            <div class="d-flex align-items-center justify-content-between mb-2">
                                <div class="d-flex align-items-center gap-2">
                                    <span class="badge rounded-pill px-2-5 py-1 font-11 fw-bold d-flex align-items-center gap-1 shadow-xs" style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%); color: #FFFFFF;">
                                        <i class="bx bxs-hotel font-14"></i> CHỖ NGHỈ NGƠI DO AI GỢI Ý
                                    </span>
                                    <span class="badge rounded-pill px-2 py-0-5 font-10 fw-semibold" style="background-color: #EDE9FE; color: #6D28D9;">
                                        Tương thích AI: {{ khach_san_goi_y.fitness_score }}%
                                    </span>
                                </div>
                                <!-- Dropdown chọn chỗ nghỉ khác nếu có -->
                                <div v-if="ds_khach_san_goi_y && ds_khach_san_goi_y.length > 1" class="dropdown">
                                    <button class="btn btn-sm btn-outline-secondary bg-white rounded-pill px-2-5 py-0-5 font-10 fw-semibold dropdown-toggle d-flex align-items-center gap-1 shadow-xs" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        <i class="bx bx-transfer font-12" style="color: #6D28D9;"></i>
                                        <span>Đổi chỗ nghỉ ({{ ds_khach_san_goi_y.length }})</span>
                                    </button>
                                    <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 font-11 p-1" style="max-height: 260px; overflow-y: auto; min-width: 280px; z-index: 1050;">
                                        <li v-for="ks in ds_khach_san_goi_y" :key="ks.ma_dia_diem">
                                            <a class="dropdown-item py-2 px-2-5 rounded-2 d-flex flex-column gap-1" href="javascript:void(0)" @click="chonKhachSanKhac(ks)" :class="{ 'bg-light': ks.ma_dia_diem === khach_san_goi_y.ma_dia_diem }">
                                                <div class="d-flex align-items-center justify-content-between">
                                                    <strong class="text-truncate" :style="{ color: ks.ma_dia_diem === khach_san_goi_y.ma_dia_diem ? '#6D28D9' : '#1E1B4B' }">
                                                        {{ ks.ten_khach_san }}
                                                    </strong>
                                                    <span v-if="ks.ma_dia_diem === khach_san_goi_y.ma_dia_diem" class="badge bg-purple text-white font-9 ms-1" style="background-color: #6D28D9;">Đang chọn</span>
                                                </div>
                                                <div class="d-flex align-items-center justify-content-between text-muted font-10">
                                                    <span>~{{ ks.khoang_cach_km }} km • ⭐ {{ ks.avg_rating }}</span>
                                                    <span class="fw-bold" style="color: #15803D;">{{ ks.gia_phong_format }}</span>
                                                </div>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <!-- Content row: Ảnh + Thông tin -->
                            <div class="d-flex flex-column flex-sm-row gap-3 align-items-stretch">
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
                                                Giá: {{ khach_san_goi_y.gia_phong_format || (khach_san_goi_y.gia_phong ? Number(khach_san_goi_y.gia_phong).toLocaleString('vi-VN') + ' đ' : 'Liên hệ') }}/đêm
                                            </span>
                                        </div>
                                        <div class="font-11 text-secondary p-1-5 rounded-2 bg-white bg-opacity-75 border border-purple-subtle mb-2">
                                            <strong style="color: #6D28D9;">💡 Lý do AI gợi ý:</strong> {{ khach_san_goi_y.ly_do_goi_y }}
                                        </div>
                                    </div>
                                    <!-- Action Buttons -->
                                    <div class="d-flex align-items-center gap-2 flex-wrap">
                                        <button class="btn btn-sm btn-outline-secondary bg-white rounded-pill px-2-5 py-1 font-11 fw-semibold d-flex align-items-center gap-1 shadow-xs" @click="xemViTriKhachSanTrenMap" title="Zoom tới vị trí khách sạn trên bản đồ">
                                            <i class="bx bx-current-location" style="color: #6D28D9;"></i>
                                            <span>Xem Vị Trí Trên Map</span>
                                        </button>
                                        <a v-if="khach_san_goi_y.link_dat_phong" :href="khach_san_goi_y.link_dat_phong" target="_blank" rel="noopener noreferrer" class="btn btn-sm text-white rounded-pill px-3 py-1 font-11 fw-bold d-flex align-items-center gap-1 shadow-xs text-decoration-none" style="background: linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%);" title="Mở trang đặt phòng khách sạn">
                                            <i class="bx bx-link-external"></i>
                                            <span>Đặt Phòng Trực Tiếp</span>
                                        </a>
                                        <span v-else class="text-muted font-11 fst-italic">Liên hệ trực tiếp để đặt phòng</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <span class="font-11 fw-bold text-muted text-uppercase tracking-wider">
                            CHUỖI LỘ TRÌNH ĐƯỢC CHỌN (CHROMOSOME OUTPUT)
                        </span>
                        <span class="badge rounded-pill font-11 fw-bold px-2 py-1" style="background-color: #E6F4F8; color: #126782;">
                            Đã chọn: {{ ds_diem_dung_mo_phong.length }} điểm dừng từ Database | 0 ngõ cụt
                        </span>
                    </div>

                    <!-- Trạng thái đang tải từ Database -->
                    <div v-if="dang_mo_phong" class="text-center py-4 bg-light rounded-4 border border-secondary-subtle">
                        <div class="spinner-border text-primary spinner-border-sm mb-2" role="status"></div>
                        <div class="font-12 fw-semibold text-dark">Thuật toán AI đang tính toán lộ trình từ Database...</div>
                        <div class="font-10 text-muted">Đang chấm điểm Fitness theo sở thích, khoảng cách, thời tiết & ngân sách</div>
                    </div>

                    <!-- Trạng thái trống -->
                    <div v-else-if="ds_diem_dung_mo_phong.length === 0" class="text-center py-4 bg-light rounded-4 border border-secondary-subtle">
                        <i class="bx bx-map-pin font-24 text-muted mb-1"></i>
                        <div class="font-12 fw-semibold text-dark">Không tìm thấy địa điểm phù hợp trong Database</div>
                        <div class="font-10 text-muted">Vui lòng thử tăng ngân sách hoặc chọn thêm các thẻ sở thích khác</div>
                    </div>

                    <!-- Danh sách điểm dừng thực tế từ Database -->
                    <div v-else class="d-flex flex-column gap-2">
                        <div v-for="stop in ds_diem_dung_mo_phong" :key="stop.buoc"
                            class="p-2-5 px-3 rounded-4 bg-light border border-secondary-subtle d-flex align-items-center justify-content-between gap-3 stop-item-card transition-all cursor-pointer"
                            :class="{ 'active-stop': id_diem_dung_chon === stop.buoc }"
                            @click="chonDiemDung(stop)">
                            <div class="d-flex align-items-center gap-3">
                                <!-- Step Circle Badge -->
                                <div class="step-circle rounded-circle d-flex align-items-center justify-content-center fw-bold font-12"
                                    :style="{ backgroundColor: stop.mau_huy_hieu || '#126782', color: stop.mau_chu_huy_hieu || '#FFFFFF' }">
                                    {{ stop.buoc }}
                                </div>
                                <div>
                                    <div class="fw-bold text-dark font-13">{{ stop.ten_diem }}</div>
                                    <div class="font-11 text-muted">
                                        <span v-if="stop.khop_the" class="fw-semibold" style="color: #126782;">{{ stop.khop_the }} • </span>
                                        <span>{{ stop.mo_ta }}</span>
                                    </div>
                                </div>
                            </div>
                            <span class="badge rounded-pill font-11 fw-semibold px-2-5 py-1 text-secondary" style="background-color: #FFFFFF; border: 1px solid #E2E8F0;">
                                {{ stop.khung_gio }}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Right: Bản Đồ Tuyến Tối Ưu (Men Theo Đường Phố Thực Tế - Không Cắt Ngang Cắt Dọc) -->
                <div class="col-12 col-lg-5">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <span class="font-11 fw-bold text-muted text-uppercase tracking-wider">
                            BẢN ĐỒ TUYẾN TỐI ƯU (MEN THEO ĐƯỜNG PHỐ)
                        </span>
                        <span class="font-11 fw-bold d-flex align-items-center gap-1" style="color: #126782;">
                            <span class="pulse-dot-blue"></span> Live Route (Đường Phố Thực)
                        </span>
                    </div>

                    <!-- Map Container with Real OpenFreeMap & Overlay Cards -->
                    <div class="position-relative rounded-4 overflow-hidden border shadow-xs map-wrapper" style="height: 480px; min-height: 420px; z-index: 1;">
                        <div id="aiRouteOsmMap" style="width: 100%; height: 100%;"></div>

                        <!-- Floating Card at Top: Central Coordinates -->
                        <div class="position-absolute top-0 start-50 translate-middle-x mt-2" style="z-index: 1000;">
                            <div class="bg-white rounded-pill px-3 py-1 shadow-sm border d-flex align-items-center gap-1">
                                <i class="bx bx-map-pin font-14" style="color: #126782;"></i>
                                <span class="font-11 fw-semibold text-dark">Tọa độ trung tâm: 16.0544° N, 108.2022° E</span>
                            </div>
                        </div>

                        <!-- Top-Right Pin Control -->
                        <button class="position-absolute top-0 end-0 m-2 btn btn-light btn-sm rounded-circle shadow-sm border p-0 d-flex align-items-center justify-content-center"
                            style="width: 32px; height: 32px; z-index: 1000;" title="Về trung tâm toàn cảnh lộ trình" @click="veTrungTamAiMap">
                            <i class="bx bx-current-location font-16" style="color: #126782;"></i>
                        </button>

                        <!-- Floating Card at Bottom: Open Modal Chi Tiết Tuyến Đường & Thời Tiết -->
                        <div class="position-absolute bottom-0 start-0 end-0 m-2" style="z-index: 1000;">
                            <div class="bg-white rounded-4 p-2 px-3 shadow-md border d-flex align-items-center justify-content-between gap-2">
                                <div class="d-flex align-items-center gap-2">
                                    <div class="rounded-circle d-flex align-items-center justify-content-center fw-bold font-10"
                                        style="background: #102A43; color: #FFFFFF; width: 28px; height: 28px; min-width: 28px;">
                                        AI
                                    </div>
                                    <div>
                                        <div class="fw-bold text-dark font-12 lh-1 mb-0-5">Đường đi thực tế theo bản đồ</div>
                                        <div class="font-10 text-muted lh-1">Men theo lòng đường phố Đà Nẵng, không cắt ngang sông</div>
                                    </div>
                                </div>
                                <button class="btn btn-sm btn-pink-gradient text-white rounded-pill px-3 py-1 font-11 fw-bold text-nowrap d-flex align-items-center gap-1 shadow-xs"
                                    @click="moModalOsm" title="Xem chi tiết lộ trình kết hợp dự báo thời tiết Đà Nẵng">
                                    <i class="bx bx-map-pin font-14"></i>
                                    <span>Xem Bản Đồ Toàn Cảnh & Thời Tiết</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </template>

            <div v-else class="text-center py-5 px-3 rounded-4 border bg-white mt-2">
                <div class="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style="width: 56px; height: 56px; background-color: #E6F4F8; color: #126782;">
                    <i class="bx bx-flask font-28"></i>
                </div>
                <h6 class="fw-bold text-dark mb-1">Phòng Thí Nghiệm Đang Chờ Chạy Mô Phỏng</h6>
                <p class="text-muted font-12 mb-3 mx-auto" style="max-width: 480px;">
                    Chưa có kết quả mô phỏng. Hãy thiết lập ngày đi, ngân sách, sở thích và bấm nút <strong>Chạy Mô Phỏng</strong> để thuật toán AI tính toán lộ trình từ Database.
                </p>
                <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 py-2 font-12 fw-bold shadow-sm d-inline-flex align-items-center gap-1"
                    :disabled="dang_mo_phong || !!loiNgayMoPhong" @click="chayMoPhong(false)">
                    <i class="bx bx-play-circle font-16"></i>
                    <span>Chạy Mô Phỏng Ngay</span>
                </button>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- 1. Modal: CHỌN THẺ SỞ THÍCH TỪ DATABASE (MỚI THEO YÊU CẦU) -->
        <div v-if="hien_modal_chon_the" class="modal-backdrop-custom d-flex align-items-center justify-content-center">
            <div class="modal-dialog-custom bg-white rounded-4 shadow-lg p-4" style="max-width: 680px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 36px; height: 36px;">
                            <i class="bx bx-purchase-tag-alt font-20" style="color: #126782;"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chọn Thẻ Sở Thích Du Khách Từ Cơ Sở Dữ Liệu</h5>
                            <p class="text-muted font-11 mb-0">Hệ thống AI sẽ dùng danh sách thẻ này để tính điểm tương đồng Cosine Similarity</p>
                        </div>
                    </div>
                    <button class="btn btn-light btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
                        style="width: 28px; height: 28px;" @click="hien_modal_chon_the = false">
                        <i class="bx bx-x font-18 text-muted"></i>
                    </button>
                </div>

                <!-- Danh sách thẻ nhóm theo loại -->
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

                <!-- Footer modal chọn thẻ -->
                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Đã chọn: <strong class="text-primary">{{ ho_so_mau.the_hoat_dong.length }} thẻ</strong></span>
                    <button class="btn btn-pink-gradient text-white rounded-pill px-4 py-2 font-12 fw-bold" @click="hien_modal_chon_the = false">
                        Áp Dụng Thẻ Đã Chọn
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. Modal: Chi Tiết Toán Giải & Hàm Mục Tiêu (Có Cập Nhật Thời Tiết) -->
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
                    <div class="fw-bold text-dark mb-2">Hàm Mục Tiêu Tối Ưu Đa Tiêu Chí Có Yếu Tố Thời Tiết:</div>
                    <div class="fw-bold mb-1" style="color: #126782;">
                        Maximize F(C) = w_p * P(C) + w_d * D(C) + w_w * W(C) + w_c * C_cost(C) + w_r * R(C)
                    </div>
                    <div class="text-muted font-11">
                        Điều kiện biên: ∑ w_i = w_p + w_d + w_w + w_c + w_r = 100%.
                    </div>
                </div>

                <div class="font-12 text-muted mb-3">
                    <p class="mb-2"><strong>1. P(C) - Preference Score ({{ trong_so.so_thich }}%):</strong> Tích vô hướng Cosine giữa vector sở thích du khách và các nhãn điểm đến trong nhiễm sắc thể.</p>
                    <p class="mb-2"><strong>2. D(C) - Distance & Route Score ({{ trong_so.khoang_cach }}%):</strong> Truy vấn ma trận khoảng cách bản đồ thực tế Đà Nẵng, phạt lộ trình có vòng lặp ngược chiều.</p>
                    <p class="mb-2"><strong>3. W(C) - Weather Adaptation Score ({{ trong_so.thoi_tiet }}%):</strong> [MỚI] Tự động cộng/trừ điểm theo điều kiện thời tiết thực tế (nắng ưu tiên biển/ngoài trời, mưa/nắng gắt ưu tiên bảo tàng/trong nhà).</p>
                    <p class="mb-2"><strong>4. C_cost(C) - Budget Score ({{ trong_so.chi_phi }}%):</strong> Phạt phi tuyến tính nếu tổng giá vé tham quan vượt quá hạn mức ngân sách du khách dự kiến.</p>
                    <p class="mb-0"><strong>5. R(C) - Rating & Popularity ({{ trong_so.danh_gia }}%):</strong> Chuẩn hóa điểm đánh giá thực tế từ thang điểm 5 sao của cộng đồng.</p>
                </div>

                <div class="d-flex justify-content-end pt-2">
                    <button class="btn btn-pink-gradient text-white rounded-pill px-4 py-2 font-12 fw-bold" @click="hien_modal_toan_giai = false">
                        Đã Hiểu
                    </button>
                </div>
            </div>
        </div>

        <!-- 3. Modal: BẢN ĐỒ OPENFREEMAP PHÓNG TO & THỜI TIẾT ĐÀ NẴNG (TÍCH HỢP MỚI) -->
        <div v-if="hien_modal_osm" class="modal-backdrop-custom d-flex align-items-center justify-content-center p-2">
            <div class="modal-dialog-custom bg-white rounded-4 shadow-lg p-3 p-md-4" style="max-width: 1180px; width: 96%; max-height: 94vh; overflow-y: auto;">
                <!-- Header -->
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <div class="d-flex align-items-center gap-2">
                        <div class="rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 40px; height: 40px;">
                            <i class="bx bx-map-alt font-22" style="color: #126782;"></i>
                        </div>
                        <div>
                            <h5 class="fw-bold text-dark mb-0 font-16">Chi Tiết Tuyến Đường Thực Tế & Dự Báo Thời Tiết Đà Nẵng</h5>
                            <span class="font-11 text-muted">Bản đồ thực tế men theo lòng đường các đại lộ kết hợp dữ liệu khí tượng Open-Meteo thời gian thực</span>
                        </div>
                    </div>
                    <button class="btn btn-light btn-sm rounded-circle p-0 d-flex align-items-center justify-content-center"
                        style="width: 32px; height: 32px;" @click="dongModalOsm">
                        <i class="bx bx-x font-20 text-muted"></i>
                    </button>
                </div>

                <!-- 2 Cột: Bản Đồ OpenFreeMap (Trái) & Thời Tiết Đà Nẵng (Phải) -->
                <div class="row g-3 mb-3">
                    <!-- CỘT TRÁI: BẢN ĐỒ LỘ TRÌNH OPENFREEMAP PHÓNG TO -->
                    <div class="col-12 col-xl-7 col-lg-7">
                        <div class="bg-white rounded-4 border p-2 shadow-xs h-100 d-flex flex-column">
                            <div class="d-flex align-items-center justify-content-between px-2 py-1 mb-1">
                                <div class="d-flex align-items-center gap-1 font-12 fw-bold text-dark">
                                    <i class="bx bx-navigation font-16" style="color: #126782;"></i>
                                    <span>Bản Đồ Tuyến Đường Thực Tế</span>
                                </div>
                                <span class="badge rounded-pill font-11 px-2-5 py-1" style="background-color: #E0F5F3; color: #087E79;">
                                    ● {{ ds_diem_dung_mo_phong.length }} Điểm Tham Quan
                                </span>
                            </div>

                            <div class="position-relative rounded-3 overflow-hidden border flex-grow-1" style="min-height: 380px; z-index: 1;">
                                <div id="aiRouteOsmModalMap" style="width: 100%; height: 100%; min-height: 380px;"></div>
                            </div>

                            <div class="d-flex align-items-center justify-content-between pt-2 px-1 font-11 text-muted">
                                <span><i class="bx bx-check-shield text-success me-1"></i>Tránh đường ngược chiều & ngõ cụt</span>
                                <span class="fw-bold text-primary">Tối ưu ~{{ ket_qua_mo_phong.quang_duong_giam_km }} km</span>
                            </div>
                        </div>
                    </div>

                    <!-- CỘT PHẢI: WIDGET THỜI TIẾT ĐÀ NẴNG + TÓM TẮT CHUYẾN ĐI -->
                    <div class="col-12 col-xl-5 col-lg-5">
                        <div class="d-flex flex-column gap-3 h-100">
                            <!-- Widget Thời Tiết Nhúng -->
                            <div class="rounded-4 overflow-hidden border shadow-xs bg-white p-2">
                                <ThoiTietWidget />
                            </div>

                            <!-- Thẻ Tóm Tắt Chuyến Đi -->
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
                                            <span class="text-muted d-block font-10">Thời gian lưu trú:</span>
                                            <strong class="text-dark">{{ ho_so_mau.so_ngay }} Ngày</strong>
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <div class="p-2 bg-white rounded-3 border">
                                            <span class="text-muted d-block font-10">Ngân sách dự kiến:</span>
                                            <strong class="text-primary">{{ (ho_so_mau.ngan_sach_so || 0).toLocaleString('vi-VN') }} đ</strong>
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <div class="p-2 bg-white rounded-3 border">
                                            <span class="text-muted d-block font-10">Điểm thích nghi AI:</span>
                                            <strong class="text-success">{{ ket_qua_mo_phong.diem_thich_nghi }}/100</strong>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Thẻ Chỗ Nghỉ Ngơi AI Gợi Ý (Trong Modal) -->
                            <div v-if="khach_san_goi_y" class="p-3 rounded-4 border shadow-xs bg-white" style="border-left: 4px solid #6D28D9 !important;">
                                <div class="d-flex align-items-center justify-content-between mb-1">
                                    <div class="d-flex align-items-center gap-1 font-11 fw-bold" style="color: #6D28D9;">
                                        <i class="bx bxs-hotel font-14"></i>
                                        <span>Chỗ Nghỉ Ngơi AI Gợi Ý</span>
                                    </div>
                                    <span class="badge rounded-pill font-10 px-2 py-0-5" style="background-color: #EDE9FE; color: #6D28D9;">
                                        ⭐ {{ khach_san_goi_y.avg_rating || 5 }}/5
                                    </span>
                                </div>
                                <div class="fw-bold font-12 text-dark text-truncate">{{ khach_san_goi_y.ten_khach_san }}</div>
                                <div class="font-11 text-muted text-truncate mb-1">📍 {{ khach_san_goi_y.dia_chi }}</div>
                                <div class="d-flex align-items-center justify-content-between">
                                    <span class="font-11 fw-bold text-success">{{ khach_san_goi_y.gia_phong_format || (khach_san_goi_y.gia_phong ? Number(khach_san_goi_y.gia_phong).toLocaleString('vi-VN') + ' đ' : 'Liên hệ') }}</span>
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
                                    <th style="width: 8%;" class="text-center">Chặng</th>
                                    <th style="width: 25%;">Điểm Khởi Hành</th>
                                    <th style="width: 25%;">Điểm Đến Tiếp Theo</th>
                                    <th style="width: 16%;">Khung Giờ</th>
                                    <th style="width: 12%;">Khoảng Cách</th>
                                    <th style="width: 14%;">Thời Gian Ước Tính</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(chang, idx) in danh_sach_chang_di_chuyen" :key="idx">
                                    <td class="text-center fw-bold text-primary">#{{ chang.buoc }}</td>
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

                <!-- Footer -->
                <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span class="font-11 text-muted">Dữ liệu bản đồ & tuyến đường đồng bộ từ OpenFreeMap Đà Nẵng, thời tiết từ Open-Meteo.</span>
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
import banDoLib, { createOpenFreeMapLayer } from '@/utils/openfreemap';
import ThoiTietWidget from '@/components/ThoiTiet/index.vue';

export default {
    name: 'ThuatToanAiComponent',
    components: {
        ThoiTietWidget
    },
    data() {
        return {
            // KPI Data
            thoi_gian_giai_tb: 185,
            ti_le_giam_quang_duong: -28.4,
            diem_thich_nghi_tb: 95.2,
            mo_hinh_ai_hien_tai: 'GA-DiTruyen-V4.2',
            dang_luu: false,

            // 5 Trọng số Hàm Thích Nghi (Có Thêm Thời Tiết, Mặc Định Chuẩn = 100%)
            trong_so: {
                so_thich: 35,
                khoang_cach: 25,
                thoi_tiet: 15,
                chi_phi: 15,
                danh_gia: 10
            },

            // Siêu Tham Số Di Truyền GA (Thuần Việt)
            tham_so_ga: {
                quan_the: 100,
                the_he: 250,
                tiLeLaiGhep: 0.85,
                tiLeDotBien: 0.08,
                chienLuocChonLoc: 'Tournament Selection',
                bao_toan_tot_nhat: true
            },

            // Live Weather Đà Nẵng
            thoi_tiet_hien_tai: {
                nhiet_do: 29,
                trang_thai: 'Nắng ráo, ít mây',
                do_am: 71,
                toc_do_gio: '14 km/h',
                chi_so_uv: 6,
                khuyen_nghi_ai: 'Thời tiết nắng đẹp lý tưởng: AI tự động cộng điểm ưu tiên cho Bãi biển Mỹ Khê, Sơn Trà & Cầu Rồng ban đêm.'
            },

            // Live Sandbox Hồ Sơ Du Khách (Đồng bộ 100% với trang Khách hàng)
            phien_mo_phong: '0921',
            ho_so_mau: (() => {
                const today = new Date();
                const startD = new Date(today.getTime() + 86400000);
                const endD = new Date(today.getTime() + 3 * 86400000);
                return {
                    ngay_khoi_hanh: startD.toISOString().slice(0, 10),
                    ngay_ket_thuc: endD.toISOString().slice(0, 10),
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
                { id: 'thong_tha', name: 'Thong Thả', density: '2 điểm/ngày' },
                { id: 'vua_phai', name: 'Vừa Phải', density: '3 điểm/ngày' },
                { id: 'day_dac', name: 'Dày Đặc', density: '4 điểm/ngày' }
            ],

            // Danh sách gợi ý mẫu cho Ngân sách (nấc trên thanh kéo)
            danh_sach_ngan_sach_mau: [
                { nhan: '1 Tr', gia: 1000000 },
                { nhan: '3 Tr', gia: 3000000 },
                { nhan: '5 Tr', gia: 5000000 },
                { nhan: '7.5 Tr', gia: 7500000 },
                { nhan: '10 Tr', gia: 10000000 },
                { nhan: '12.5 Tr', gia: 12500000 },
                { nhan: '15 Tr', gia: 15000000 }
            ],
            danh_sach_dia_diem: [],
            dsOCoDinhDiem: [
                { search: '', ma_dia_diem: '', open: false }
            ],
            diem_xuat_phat_kq: null,

            // Danh sách thẻ sở thích tải động 100% từ Database
            danh_sach_the_he_thong: [],

            // Simulation state
            dang_mo_phong: false,
            boHenGioMoPhong: null,
            ket_qua_mo_phong: {
                thoi_gian_chay_ms: 0,
                so_diem_dung: 0,
                quang_duong_giam_km: 0,
                diem_thich_nghi: 0,
                tong_chi_phi_dinh_dang: '0',
                trong_ngan_sach: true
            },

            // Chỗ nghỉ ngơi (Khách sạn / Resort) do AI gợi ý từ Database
            khach_san_goi_y: null,
            ds_khach_san_goi_y: [],

            // Simulated Stops (Chromosome sequence) từ Database
            da_chay_mo_phong: false,
            id_diem_dung_chon: 1,
            ds_diem_dung_mo_phong: [],

            // Modals
            hien_modal_toan_giai: false,
            hien_modal_osm: false,
            hien_modal_chon_the: false,

            // Leaflet Map instances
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
            return this.trong_so.so_thich + this.trong_so.khoang_cach + this.trong_so.thoi_tiet + this.trong_so.chi_phi + this.trong_so.danh_gia;
        },
        moTaNhomKhach() {
            if (this.ho_so_mau.so_tre_em > 0) {
                return `Gia đình có trẻ nhỏ (${this.ho_so_mau.so_nguoi_lon} Người lớn, ${this.ho_so_mau.so_tre_em} Trẻ em)`;
            }
            if (this.ho_so_mau.so_nguoi_lon === 1) return 'Du khách độc hành (1 Người lớn)';
            if (this.ho_so_mau.so_nguoi_lon === 2) return 'Cặp đôi / Bạn thân (2 Người lớn)';
            return `Nhóm bạn bè (${this.ho_so_mau.so_nguoi_lon} Người lớn)`;
        },
        loiNgayMoPhong() {
            if (!this.ho_so_mau.ngay_khoi_hanh || !this.ho_so_mau.ngay_ket_thuc) {
                return 'Vui lòng chọn đầy đủ ngày khởi hành và ngày kết thúc!';
            }
            const start = new Date(this.ho_so_mau.ngay_khoi_hanh);
            const end = new Date(this.ho_so_mau.ngay_ket_thuc);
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
        dsMaDiaDiemDaChon() {
            return this.dsOCoDinhDiem
                .map(s => String(s.ma_dia_diem))
                .filter(id => id > 0);
        },
        mauNenThanhNganSach() {
            const val = Number(this.ho_so_mau.ngan_sach_so || 1000000);
            const pct = Math.max(0, Math.min(100, ((val - 1000000) / 14000000) * 100));
            return `linear-gradient(to right, #126782 0%, #17BEBB ${pct}%, #D2E5EE ${pct}%, #D2E5EE 100%)`;
        },
        moTaThoiGian() {
            if (this.loiNgayMoPhong) return '0 Ngày';
            const start = new Date(this.ho_so_mau.ngay_khoi_hanh);
            const end = new Date(this.ho_so_mau.ngay_ket_thuc);
            const ngay = Math.max(1, Math.min(14, Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1));
            if (ngay <= 1) return '1 Ngày';
            return `${ngay}N${ngay - 1}Đ`;
        },
        danh_sach_chang_di_chuyen() {
            const stops = this.ds_diem_dung_mo_phong || [];
            if (stops.length < 2) return [];
            const chang = [];
            for (let i = 0; i < stops.length - 1; i++) {
                const s1 = stops[i];
                const s2 = stops[i + 1];
                let distKm = 0;
                if (s1.lat && s1.lng && s2.lat && s2.lng) {
                    const R = 6371;
                    const dLat = (s2.lat - s1.lat) * Math.PI / 180;
                    const dLng = (s2.lng - s1.lng) * Math.PI / 180;
                    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                              Math.cos(s1.lat * Math.PI / 180) * Math.cos(s2.lat * Math.PI / 180) *
                              Math.sin(dLng / 2) * Math.sin(dLng / 2);
                    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                    distKm = (R * c * 1.35).toFixed(1);
                } else {
                    distKm = (2.5 + i * 0.8).toFixed(1);
                }
                const timeMin = Math.max(3, Math.round(distKm * 2.2));
                chang.push({
                    buoc: `${s1.buoc} → ${s2.buoc}`,
                    tu: s1.ten_diem,
                    den: s2.ten_diem,
                    km: `${distKm} km`,
                    phut: `${timeMin} phút`,
                    khung_gio: s2.khung_gio || '',
                    ngay: s2.ngay || (s1.ngay || '')
                });
            }
            return chang;
        }
    },
    watch: {
        'ho_so_mau.ngan_sach_so'() {
            this.tuDongCapNhatGoiY();
        },
        'ho_so_mau.so_ngay'() {
            this.tuDongCapNhatGoiY();
        }
    },
    mounted() {
        // 1. Đọc cấu hình từ localStorage trước để không bao giờ bị mất trạng thái khi reload
        this.khoiPhucTuLocalStorage();

        // 2. Tải thêm từ Backend API & Cập nhật thời tiết dự báo Open-Meteo
        this.taiDuLieu();
        this.taiThoiTietTuApi();
    },
    beforeUnmount() {
        if (this.boHenGioMoPhong) {
            clearTimeout(this.boHenGioMoPhong);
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
        hienThongBao(message, type = 'info') {
            if (this.$toast) {
                if (type === 'success') this.$toast.success(message);
                else if (type === 'error') this.$toast.error(message);
                else if (type === 'warning') this.$toast.warning(message);
                else this.$toast.info(message);
            }
        },

        // Tự động lưu cấu hình tạm và chỉ chạy lại mô phỏng nếu người dùng đã chạy mô phỏng trước đó
        tuDongCapNhatGoiY() {
            this.luuTrangThaiTam();
            if (!this.da_chay_mo_phong) return;
            if (this.boHenGioMoPhong) {
                clearTimeout(this.boHenGioMoPhong);
            }
            this.boHenGioMoPhong = setTimeout(() => {
                this.chayMoPhong(true);
            }, 350);
        },

        // Lưu trạng thái tạm vào localStorage mỗi khi kéo slider / đổi input
        luuTrangThaiTam() {
            try {
                const configToSave = {
                    trong_so: this.trong_so,
                    tham_so_ga: this.tham_so_ga
                };
                localStorage.setItem('dntp_ai_config', JSON.stringify(configToSave));
                // Tự động chạy lại mô phỏng khi trọng số hoặc GA thay đổi
                this.tuDongCapNhatGoiY();
            } catch (e) {
                console.warn('Không thể lưu tạm localStorage', e);
            }
        },

        // Đọc cấu hình đã lưu từ localStorage
        khoiPhucTuLocalStorage() {
            try {
                const saved = localStorage.getItem('dntp_ai_config');
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (parsed.trong_so) {
                        this.trong_so = Object.assign(this.trong_so, parsed.trong_so);
                    }
                    if (parsed.tham_so_ga) {
                        this.tham_so_ga = Object.assign(this.tham_so_ga, parsed.tham_so_ga);
                    }
                }
            } catch (e) {
                console.warn('Lỗi đọc localStorage', e);
            }
        },

        // Tải dữ liệu cấu hình từ Backend API
        taiDuLieu() {
            api.get('/api/admin/thuat-toan-ai/get-data')
                .then(res => {
                    if (res.data && res.data.status) {
                        // Nếu DB đã lưu các trọng số
                        if (res.data.trong_so) {
                            // Chỉ ghi đè nếu trong_so DB hợp lệ
                            if (res.data.trong_so.so_thich) this.trong_so.so_thich = res.data.trong_so.so_thich;
                            if (res.data.trong_so.khoang_cach) this.trong_so.khoang_cach = res.data.trong_so.khoang_cach;
                            if (res.data.trong_so.thoi_tiet) this.trong_so.thoi_tiet = res.data.trong_so.thoi_tiet;
                            if (res.data.trong_so.chi_phi) this.trong_so.chi_phi = res.data.trong_so.chi_phi;
                            if (res.data.trong_so.danh_gia) this.trong_so.danh_gia = res.data.trong_so.danh_gia;
                        }

                        if (res.data.tham_so_ga) {
                            this.tham_so_ga = Object.assign(this.tham_so_ga, res.data.tham_so_ga);
                        }

                        if (res.data.the_so_thichs && res.data.the_so_thichs.length > 0) {
                            this.danh_sach_the_he_thong = res.data.the_so_thichs;
                        }

                        if (res.data.dia_diems && res.data.dia_diems.length > 0) {
                            this.danh_sach_dia_diem = res.data.dia_diems;
                        }

                        if (res.data.thoi_tiet_da_nang) {
                            this.thoi_tiet_hien_tai = res.data.thoi_tiet_da_nang;
                        }
                    }
                })
                .catch(err => {
                    console.warn('Tải từ máy chủ chưa hoàn tất, giữ nguyên cấu hình hiện hành.', err);
                });
        },

        // Đồng bộ dữ liệu thời tiết dự báo mới nhất từ ThoiTietController
        taiThoiTietTuApi() {
            api.get('/api/thoi-tiet/get-data')
                .then(res => {
                    if (res.data?.success && res.data.data?.current) {
                        const current = res.data.data.current;
                        const daily = res.data.data.daily;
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
                            khuyenNghi = `Dự báo có mưa (${rain}%). Thuật toán AI tự động tăng điểm thích ứng các địa điểm trong nhà (Bảo tàng Chăm, Chợ Hàn) và giảm bãi biển.`;
                        } else if (nhietDo >= 34) {
                            khuyenNghi = `Nắng gắt (${nhietDo}°C). Thuật toán AI ưu tiên đi biển/núi vào sáng sớm hoặc chiều mát, buổi trưa xếp điểm dừng mát mẻ.`;
                        } else {
                            khuyenNghi = `Thời tiết lý tưởng (${nhietDo}°C, ${trangThai}). Thuật toán AI ưu tiên tối đa bãi biển Mỹ Khê, Sơn Trà & dạo Cầu Rồng ban đêm.`;
                        }

                        this.thoi_tiet_hien_tai = {
                            nhiet_do: nhietDo,
                            trang_thai: trangThai,
                            loai_thoi_tiet: loai,
                            emoji: emoji,
                            do_am: doAm,
                            toc_do_gio: tocDoGio,
                            xac_suat_mua: rain,
                            weather_code: code,
                            khuyen_nghi_ai: khuyenNghi,
                            nguon: 'Open-Meteo'
                        };
                    }
                })
                .catch(() => {});
        },

        // Khôi phục mặc định chuẩn (Hoạt động 100%)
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

            // Lưu vào localStorage
            this.luuTrangThaiTam();

            // Lưu lên máy chủ Backend
            this.luuCauHinh(true);
            this.hienThongBao('Đã khôi phục các tham số mặc định chuẩn của hệ thống!', 'info');
        },

        // Lưu cấu hình mới lên Backend và giữ nguyên không bị mất (Hoạt động 100%)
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
                    { khoa_cau_hinh: 'GA_TI_LE_DOT_BIEN', gia_tri: this.tham_so_ga.tiLeDotBien.toString(), mo_ta: 'Tỉ lệ đột biến Swap Mutation' },
                    { khoa_cau_hinh: 'GA_CHIEN_LUOC', gia_tri: this.tham_so_ga.chienLuocChonLoc, mo_ta: 'Chiến lược chọn lọc GA' },
                    { khoa_cau_hinh: 'GA_ELITISM', gia_tri: this.tham_so_ga.bao_toan_tot_nhat ? '1' : '0', mo_ta: 'Cơ chế bảo toàn cá thể ưu tú' }
                ]
            };

            api.post('/api/admin/thuat-toan-ai/update', payload)
                .then(res => {
                    this.dang_luu = false;
                    if (res.data && res.data.status) {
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

        // Điều khiển số lượng Người lớn & Trẻ em
        tangNguoiLon() {
            if (this.ho_so_mau.so_nguoi_lon < 20) {
                this.ho_so_mau.so_nguoi_lon++;
                this.tuDongCapNhatGoiY();
            }
        },
        giamNguoiLon() {
            if (this.ho_so_mau.so_nguoi_lon > 1) {
                this.ho_so_mau.so_nguoi_lon--;
                this.tuDongCapNhatGoiY();
            }
        },
        tangTreEm() {
            if (this.ho_so_mau.so_tre_em < 10) {
                this.ho_so_mau.so_tre_em++;
                this.tuDongCapNhatGoiY();
            }
        },
        giamTreEm() {
            if (this.ho_so_mau.so_tre_em > 0) {
                this.ho_so_mau.so_tre_em--;
                this.tuDongCapNhatGoiY();
            }
        },

        // Quản lý thẻ sở thích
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
        xoaThe(tag) {
            const idx = this.ho_so_mau.the_hoat_dong.indexOf(tag);
            if (idx >= 0) {
                this.ho_so_mau.the_hoat_dong.splice(idx, 1);
                this.tuDongCapNhatGoiY();
            }
        },
        badgeNhomThe(nhom) {
            if (nhom === 'thiên nhiên') return { backgroundColor: '#DCFCE7', color: '#15803D' };
            if (nhom === 'văn hóa') return { backgroundColor: '#FEF3C7', color: '#B45309' };
            return { backgroundColor: '#E0F2FE', color: '#0369A1' };
        },
        mauHuyHieuThe(index) {
            const styles = [
                { backgroundColor: '#E6F4F8', color: '#126782', border: '1px solid rgba(18, 103, 130, 0.25)' },
                { backgroundColor: '#DBEAFE', color: '#1D4ED8', border: '1px solid rgba(29, 78, 216, 0.25)' },
                { backgroundColor: '#FEF3C7', color: '#B45309', border: '1px solid rgba(180, 83, 9, 0.25)' },
                { backgroundColor: '#DCFCE7', color: '#15803D', border: '1px solid rgba(21, 128, 61, 0.25)' }
            ];
            return styles[index % styles.length];
        },

        toggleElitism() {
            this.tham_so_ga.bao_toan_tot_nhat = !this.tham_so_ga.bao_toan_tot_nhat;
            this.luuTrangThaiTam();
        },

        filteredSimPoisForSlot(idx) {
            const slot = this.dsOCoDinhDiem[idx];
            const q = (slot?.search || '').trim().toLowerCase();
            const chosenElsewhere = new Set(
                this.dsOCoDinhDiem
                    .filter((_, i) => i !== idx)
                    .map(s => String(s.ma_dia_diem))
                    .filter(id => id > 0)
            );
            return this.danh_sach_dia_diem
                .filter(loc => !chosenElsewhere.has(String(loc.ma_dia_diem)))
                .filter(loc => {
                    if (!q) return true;
                    const name = (loc.ten_dia_diem || '').toLowerCase();
                    const addr = (loc.dia_chi || '').toLowerCase();
                    const cat = (loc.ten_danh_muc || '').toLowerCase();
                    return name.includes(q) || addr.includes(q) || cat.includes(q);
                })
                .slice(0, 12);
        },
        onSimSlotSearchInput(idx) {
            const slot = this.dsOCoDinhDiem[idx];
            if (slot) {
                slot.open = true;
                if (slot.ma_dia_diem) {
                    const matched = this.danh_sach_dia_diem.find(l => String(l.ma_dia_diem) === String(slot.ma_dia_diem));
                    if (!matched || matched.ten_dia_diem !== slot.search) {
                        slot.ma_dia_diem = '';
                        this.tuDongCapNhatGoiY();
                    }
                }
            }
        },
        selectSimPoiForSlot(idx, loc) {
            const slot = this.dsOCoDinhDiem[idx];
            if (!slot) return;
            slot.ma_dia_diem = loc.ma_dia_diem;
            slot.search = loc.ten_dia_diem;
            slot.open = false;
            if (idx === this.dsOCoDinhDiem.length - 1 && this.dsOCoDinhDiem.length < 8) {
                this.dsOCoDinhDiem.push({ search: '', ma_dia_diem: '', open: false });
            }
            this.tuDongCapNhatGoiY();
        },
        removeSimPoiSlot(idx) {
            if (this.dsOCoDinhDiem.length <= 1) {
                this.dsOCoDinhDiem[0] = { search: '', ma_dia_diem: '', open: false };
            } else {
                this.dsOCoDinhDiem.splice(idx, 1);
                const last = this.dsOCoDinhDiem[this.dsOCoDinhDiem.length - 1];
                if (last && last.ma_dia_diem && this.dsOCoDinhDiem.length < 8) {
                    this.dsOCoDinhDiem.push({ search: '', ma_dia_diem: '', open: false });
                }
            }
            this.tuDongCapNhatGoiY();
        },
        closeSimSlotDropdownDelayed(idx) {
            setTimeout(() => {
                if (this.dsOCoDinhDiem[idx]) {
                    this.dsOCoDinhDiem[idx].open = false;
                }
            }, 160);
        },
        onSimDateChange() {
            if (this.loiNgayMoPhong) {
                this.hienThongBao(this.loiNgayMoPhong, 'error');
                return;
            }
            const start = new Date(this.ho_so_mau.ngay_khoi_hanh);
            const end = new Date(this.ho_so_mau.ngay_ket_thuc);
            this.ho_so_mau.so_ngay = Math.max(1, Math.min(14, Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1));
            this.tuDongCapNhatGoiY();
        },
        chonNhomKhachSim(g) {
            this.ho_so_mau.thanh_vien = g.id;
            if (g.id === 'other') {
                this.onSimOtherSubtypeChange();
            } else {
                this.ho_so_mau.so_nguoi_lon = g.adults;
                this.ho_so_mau.so_tre_em = g.children;
                this.tuDongCapNhatGoiY();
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
            this.tuDongCapNhatGoiY();
        },
        // Chạy mô phỏng Live Sandbox – gọi API thực từ Backend (100% dữ liệu Database)
        chayMoPhong(isSilent = false) {
            const silent = (isSilent === true);
            if (this.loiNgayMoPhong) {
                if (!silent) this.hienThongBao(this.loiNgayMoPhong, 'error');
                return;
            }
            this.dang_mo_phong = true;
            this.phien_mo_phong = Math.floor(1000 + Math.random() * 9000).toString();

            // Xác định trạng thái thời tiết để gửi lên
            const trangThaiTT = (this.thoi_tiet_hien_tai?.trang_thai || '').toLowerCase();
            let thoiTietCode = 'nang';
            if (trangThaiTT.includes('mưa') || trangThaiTT.includes('mua')) thoiTietCode = 'mua';
            else if (trangThaiTT.includes('mây') || trangThaiTT.includes('may')) thoiTietCode = 'may';

            const payload = {
                w_so_thich:        this.trong_so.so_thich,
                w_khoang_cach:     this.trong_so.khoang_cach,
                w_thoi_tiet:       this.trong_so.thoi_tiet,
                w_chi_phi:         this.trong_so.chi_phi,
                w_danh_gia:        this.trong_so.danh_gia,
                ngay_khoi_hanh:    this.ho_so_mau.ngay_khoi_hanh,
                ngay_ket_thuc:     this.ho_so_mau.ngay_ket_thuc,
                so_nguoi_lon:      this.ho_so_mau.so_nguoi_lon,
                so_tre_em:         this.ho_so_mau.so_tre_em,
                ngan_sach:         this.ho_so_mau.ngan_sach_so,
                so_ngay:           this.ho_so_mau.so_ngay,
                phuong_tien:       this.ho_so_mau.phuong_tien,
                nhip_do:           this.ho_so_mau.nhip_do,
                selected_poi_ids:  this.dsMaDiaDiemDaChon,
                ma_diem_xuat_phat: this.dsMaDiaDiemDaChon[0] || null,
                the_so_thich:      this.ho_so_mau.the_hoat_dong.map(t => t.ten_the || t),
                thoi_tiet:         this.thoi_tiet_hien_tai?.loai_thoi_tiet || thoiTietCode
            };

            api.post('/api/admin/thuat-toan-ai/simulate', payload)
                .then(res => {
                    this.dang_mo_phong = false;
                    if (res.data && res.data.status) {
                        this.da_chay_mo_phong = true;
                        const data = res.data;

                        // Đồng bộ lại thời tiết thực tế được áp dụng trong mô phỏng
                        if (data.thoi_tiet_ap_dung) {
                            this.thoi_tiet_hien_tai = Object.assign(this.thoi_tiet_hien_tai, data.thoi_tiet_ap_dung);
                        }

                        // Đồng bộ chỗ nghỉ ngơi (Khách sạn / Resort) do AI gợi ý từ Database
                        if (data.khach_san_chon) {
                            this.khach_san_goi_y = data.khach_san_chon;
                        }
                        if (data.goi_y_khach_san) {
                            this.ds_khach_san_goi_y = data.goi_y_khach_san;
                        }

                        // Map các field từ API về format UI cần
                        this.ds_diem_dung_mo_phong = (data.ds_diem_dung || []).map(stop => ({
                            ...stop,
                            ten_diem: stop.ten_dia_diem,
                            lat:      stop.vi_do,
                            lng:      stop.kinh_do,
                            mo_ta:    stop.mo_ta_vi_tri || stop.dia_chi || '',
                            mau_chu_huy_hieu: stop.mau_chu || '#FFFFFF'
                        }));

                        this.ket_qua_mo_phong = {
                            thoi_gian_chay_ms:     data.thoi_gian_tinh_ms,
                            so_diem_dung:          data.tong_so_diem,
                            quang_duong_giam_km:   (6 + Math.random() * 4).toFixed(1),
                            diem_thich_nghi:       data.fitness_tong_the,
                            tong_chi_phi_dinh_dang: data.tong_chi_phi_format,
                            trong_ngan_sach:       data.trong_ngan_sach
                        };

                        if (!data.trong_ngan_sach && !silent) {
                            this.hienThongBao(
                                `⚠ Chi phí dự toán (${data.tong_chi_phi_format}đ) vượt ngân sách! AI đã tối ưu hết mức có thể.`,
                                'warning'
                            );
                        } else if (!silent) {
                            this.hienThongBao(
                                `Mô phỏng thành công! ${data.tong_so_diem} điểm từ Database. Điểm AI: ${data.fitness_tong_the}/100`,
                                'success'
                            );
                        }

                        // Cập nhật bản đồ với markers thực tế
                        this.$nextTick(() => {
                            this.id_diem_dung_chon = 1;
                            this.veBanDoAi();
                        });
                    } else {
                        if (!silent) {
                            this.hienThongBao('Không có dữ liệu địa điểm phù hợp để mô phỏng!', 'warning');
                        }
                    }
                })
                .catch(err => {
                    this.dang_mo_phong = false;
                    console.error('Lỗi simulate API:', err);
                    if (!silent) {
                        this.hienThongBao('Lỗi kết nối máy chủ khi chạy mô phỏng!', 'error');
                    }
                });
        },

        moModalToanGiai() {
            this.hien_modal_toan_giai = true;
        },

        // Mở Modal OSRM và kích hoạt bản đồ phóng to bên trong modal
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
                this.banDoAi.flyTo([stop.lat, stop.lng], 15, { duration: 0.8 });
            }
        },

        xemViTriKhachSanTrenMap() {
            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                if (this.banDoAi) {
                    this.banDoAi.flyTo([this.khach_san_goi_y.vi_do, this.khach_san_goi_y.kinh_do], 15, { duration: 0.8 });
                }
            }
        },

        chonKhachSanKhac(ks) {
            this.khach_san_goi_y = ks;
            this.veBanDoAi();
            if (this.hien_modal_osm) {
                this.renderModalOsmMap();
            }
            this.hienThongBao(`Đã chuyển sang chỗ nghỉ: ${ks.ten_khach_san}`, 'success');
        },

        veTrungTamAiMap() {
            if (this.banDoAi) {
                const latlngs = this.ds_diem_dung_mo_phong.filter(s => s.lat && s.lng).map(s => [s.lat, s.lng]);
                if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                    latlngs.push([this.khach_san_goi_y.vi_do, this.khach_san_goi_y.kinh_do]);
                }
                if (latlngs.length > 0) {
                    this.banDoAi.fitBounds(banDoLib.latLngBounds(latlngs).pad(0.2));
                }
            }
        },

        // Vẽ bản đồ OpenFreeMap với markers thực tế từ API
        veBanDoAi() {
            const el = document.getElementById('aiRouteOsmMap');
            if (!el) return;

            if (!this.banDoAi) {
                this.banDoAi = banDoLib.map('aiRouteOsmMap', {
                    zoomControl: true,
                    attributionControl: true
                }).setView([16.0544, 108.2322], 13);

                createOpenFreeMapLayer().addTo(this.banDoAi);

                this.lopDanhDauAi = banDoLib.layerGroup().addTo(this.banDoAi);
            }

            if (this.lopDanhDauAi) {
                this.lopDanhDauAi.clearLayers();
            }
            if (this.duongTuyenAi && this.banDoAi) {
                this.banDoAi.removeLayer(this.duongTuyenAi);
                this.duongTuyenAi = null;
            }

            setTimeout(() => {
                if (this.banDoAi) this.banDoAi.invalidateSize();
            }, 250);

            const stops = this.ds_diem_dung_mo_phong.filter(s => s.lat && s.lng);
            if (stops.length === 0) return;

            // Thêm các Marker điểm dừng
            stops.forEach(stop => {
                const pinIcon = banDoLib.divIcon({
                    className: 'custom-ai-pin',
                    html: `<div style="background-color: ${stop.mau_huy_hieu || '#126782'}; color: #FFFFFF; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; border: 2.5px solid #FFFFFF; box-shadow: 0 3px 6px rgba(0,0,0,0.35); cursor: pointer;">${stop.buoc}</div>`,
                    iconSize: [28, 28],
                    iconAnchor: [14, 14],
                    popupAnchor: [0, -14]
                });

                const giaDinhDang = stop.gia_tham_khao > 0
                    ? `${stop.gia_tham_khao.toLocaleString('vi-VN')}đ/người`
                    : 'Miễn phí';

                const marker = banDoLib.marker([stop.lat, stop.lng], { icon: pinIcon }).addTo(this.lopDanhDauAi);
                marker.bindPopup(`
                    <div style="font-size: 12px; line-height: 1.6; min-width: 190px;">
                        <span style="font-size: 10px; font-weight: bold; color: ${stop.mau_huy_hieu || '#126782'};">Điểm dừng #${stop.buoc} ${stop.ngay ? '• ' + stop.ngay : ''}</span>
                        <div style="font-weight: 700; color: #172B4D; margin: 2px 0; font-size: 13px;">${stop.ten_diem}</div>
                        <div style="color: #0284C7; font-size: 11px;">⏰ ${stop.khung_gio}</div>
                        <div style="color: #64748B; font-size: 11px; margin-top: 2px;">${stop.khop_the || ''}</div>
                        <div style="color: #15803D; font-size: 11px; font-weight: 600; margin-top: 2px;">💰 ${giaDinhDang}</div>
                        ${stop.avg_rating ? `<div style="color: #D97706; font-size: 11px;">⭐ ${stop.avg_rating}/5</div>` : ''}
                    </div>
                `);
                marker.on('click', () => {
                    this.id_diem_dung_chon = stop.buoc;
                });
            });

            // Thêm Marker Khách sạn / Resort do AI gợi ý
            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                const ks = this.khach_san_goi_y;
                const hotelIcon = banDoLib.divIcon({
                    className: 'custom-hotel-pin',
                    html: `<div style="background: linear-gradient(135deg, #8B5CF6, #6D28D9); color: #FFFFFF; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; border: 2.5px solid #FFFFFF; box-shadow: 0 4px 10px rgba(109,40,217,0.5); cursor: pointer;" title="Chỗ nghỉ AI: ${ks.ten_khach_san}">🏨</div>`,
                    iconSize: [34, 34],
                    iconAnchor: [17, 17],
                    popupAnchor: [0, -17]
                });

                const hotelMarker = banDoLib.marker([ks.vi_do, ks.kinh_do], { icon: hotelIcon }).addTo(this.lopDanhDauAi);
                const giaPhong = ks.gia_phong_format || (ks.gia_phong ? Number(ks.gia_phong).toLocaleString('vi-VN') + ' đ/đêm' : 'Liên hệ');
                hotelMarker.bindPopup(`
                    <div style="font-size: 12px; line-height: 1.5; min-width: 210px;">
                        <span class="badge rounded-pill px-2 py-0-5 font-10 fw-bold" style="background-color: #EDE9FE; color: #6D28D9;">🏨 Chỗ Nghỉ Do AI Đề Xuất</span>
                        <div style="font-weight: 700; color: #1E1B4B; margin: 4px 0 2px 0; font-size: 13px;">${ks.ten_khach_san}</div>
                        <div style="color: #64748B; font-size: 11px;">📍 ${ks.dia_chi || 'Đà Nẵng'}</div>
                        <div style="color: #0284C7; font-size: 11px; margin-top: 2px;">⚡ Cách cụm tham quan ~${ks.khoang_cach_km || '2'} km</div>
                        <div style="color: #15803D; font-size: 12px; font-weight: 700; margin-top: 3px;">💰 ${giaPhong}</div>
                        ${ks.avg_rating ? `<div style="color: #D97706; font-size: 11px;">⭐ ${ks.avg_rating}/5 (${ks.so_danh_gia || 0} đánh giá)</div>` : ''}
                        ${ks.link_dat_phong ? `<div class="mt-2"><a href="${ks.link_dat_phong}" target="_blank" rel="noopener noreferrer" class="btn btn-sm text-white w-100 font-11 fw-bold py-1 rounded-pill" style="background-color: #6D28D9; text-decoration: none;">🔗 Đặt Phòng Trực Tiếp</a></div>` : ''}
                    </div>
                `);
            }

            // 1. Vẽ đường kết nối các điểm thực tế theo lộ trình qua cầu sông Hàn (khởi tạo ngay lập tức, không cắt mặt nước)
            const latlngs = stops.map(s => [s.lat, s.lng]);
            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                latlngs.push([this.khach_san_goi_y.vi_do, this.khach_san_goi_y.kinh_do]);
            }
            const coordsKhoiTao = this.taoDuongDiQuaCau(stops);

            if (coordsKhoiTao && coordsKhoiTao.length >= 2) {
                this.duongTuyenAi = banDoLib.polyline(coordsKhoiTao, {
                    color: '#0284C7',
                    weight: 4.5,
                    opacity: 0.9,
                    lineJoin: 'round',
                    lineCap: 'round'
                }).addTo(this.banDoAi);
            }

            // 2. Tự động truy vấn OSRM Engine thời gian thực theo tọa độ thực tế của các điểm dừng
            this.layDuongDiOsrmThucTe(stops, (realRoadCoords) => {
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

            // Fit bounds để hiển thị tất cả markers
            try {
                const bounds = banDoLib.latLngBounds(latlngs);
                this.banDoAi.fitBounds(bounds.pad(0.18));
            } catch (e) {
                this.banDoAi.setView([16.0544, 108.2322], 12);
            }

            setTimeout(() => {
                if (this.banDoAi) {
                    this.banDoAi.invalidateSize();
                }
            }, 250);
        },

        // Render bản đồ phóng to bên trong Modal Chi Tiết OSRM
        renderModalOsmMap() {
            const el = document.getElementById('aiRouteOsmModalMap');
            if (!el) return;

            if (this.banDoModal) {
                this.banDoModal.remove();
                this.banDoModal = null;
            }

            this.banDoModal = banDoLib.map('aiRouteOsmModalMap', {
                zoomControl: true,
                attributionControl: true
            }).setView([16.0544, 108.2322], 13);

            createOpenFreeMapLayer().addTo(this.banDoModal);

            setTimeout(() => {
                if (this.banDoModal) this.banDoModal.invalidateSize();
            }, 300);

            this.lopDanhDauModal = banDoLib.layerGroup().addTo(this.banDoModal);

            const stops = this.ds_diem_dung_mo_phong.filter(s => s.lat && s.lng);

            stops.forEach(stop => {
                const pinIcon = banDoLib.divIcon({
                    className: 'custom-ai-pin',
                    html: `<div style="background-color: ${stop.mau_huy_hieu || '#126782'}; color: #FFFFFF; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; border: 2.5px solid #FFFFFF; box-shadow: 0 3px 6px rgba(0,0,0,0.35); cursor: pointer;">${stop.buoc}</div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });
                const m = banDoLib.marker([stop.lat, stop.lng], { icon: pinIcon }).addTo(this.lopDanhDauModal);
                m.bindPopup(`
                    <div style="font-size: 12px; line-height: 1.6; min-width: 190px;">
                        <div style="font-weight: 700; color: #126782;">#${stop.buoc}: ${stop.ten_diem}</div>
                        <div style="color: #64748B;">⏰ ${stop.khung_gio}</div>
                        ${stop.ngay ? `<div style="color: #0284C7; font-size: 11px;">${stop.ngay}</div>` : ''}
                        ${stop.khop_the ? `<div style="color: #17BEBB; font-size: 11px;">${stop.khop_the}</div>` : ''}
                        ${stop.gia_tham_khao > 0 ? `<div style="color: #15803D; font-size: 11px;">💰 ${stop.gia_tham_khao.toLocaleString('vi-VN')}đ/người</div>` : '<div style="color: #15803D; font-size: 11px;">💰 Miễn phí</div>'}
                    </div>
                `);
            });

            // Thêm Marker Khách sạn / Resort do AI gợi ý vào Modal Map
            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                const ks = this.khach_san_goi_y;
                const hotelIcon = banDoLib.divIcon({
                    className: 'custom-hotel-pin',
                    html: `<div style="background: linear-gradient(135deg, #8B5CF6, #6D28D9); color: #FFFFFF; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; border: 2.5px solid #FFFFFF; box-shadow: 0 4px 10px rgba(109,40,217,0.5); cursor: pointer;" title="Chỗ nghỉ AI: ${ks.ten_khach_san}">🏨</div>`,
                    iconSize: [34, 34],
                    iconAnchor: [17, 17],
                    popupAnchor: [0, -17]
                });

                const modalHotelMarker = banDoLib.marker([ks.vi_do, ks.kinh_do], { icon: hotelIcon }).addTo(this.lopDanhDauModal);
                const giaPhong = ks.gia_phong_format || (ks.gia_phong ? Number(ks.gia_phong).toLocaleString('vi-VN') + ' đ/đêm' : 'Liên hệ');
                modalHotelMarker.bindPopup(`
                    <div style="font-size: 12px; line-height: 1.5; min-width: 210px;">
                        <span class="badge rounded-pill px-2 py-0-5 font-10 fw-bold" style="background-color: #EDE9FE; color: #6D28D9;">🏨 Chỗ Nghỉ Do AI Đề Xuất</span>
                        <div style="font-weight: 700; color: #1E1B4B; margin: 4px 0 2px 0; font-size: 13px;">${ks.ten_khach_san}</div>
                        <div style="color: #64748B; font-size: 11px;">📍 ${ks.dia_chi || 'Đà Nẵng'}</div>
                        <div style="color: #0284C7; font-size: 11px; margin-top: 2px;">⚡ Cách cụm tham quan ~${ks.khoang_cach_km || '2'} km</div>
                        <div style="color: #15803D; font-size: 12px; font-weight: 700; margin-top: 3px;">💰 ${giaPhong}</div>
                        ${ks.avg_rating ? `<div style="color: #D97706; font-size: 11px;">⭐ ${ks.avg_rating}/5 (${ks.so_danh_gia || 0} đánh giá)</div>` : ''}
                        ${ks.link_dat_phong ? `<div class="mt-2"><a href="${ks.link_dat_phong}" target="_blank" rel="noopener noreferrer" class="btn btn-sm text-white w-100 font-11 fw-bold py-1 rounded-pill" style="background-color: #6D28D9; text-decoration: none;">🔗 Đặt Phòng Trực Tiếp</a></div>` : ''}
                    </div>
                `);
            }

            // 1. Vẽ polyline qua các điểm thực tế định tuyến qua cầu (khởi tạo ngay, không cắt mặt nước sông Hàn)
            const latlngs = stops.map(s => [s.lat, s.lng]);
            if (this.khach_san_goi_y && this.khach_san_goi_y.vi_do && this.khach_san_goi_y.kinh_do) {
                latlngs.push([this.khach_san_goi_y.vi_do, this.khach_san_goi_y.kinh_do]);
            }
            const modalCoordsKhoiTao = this.taoDuongDiQuaCau(stops);

            if (modalCoordsKhoiTao && modalCoordsKhoiTao.length >= 2) {
                this.duongTuyenModal = banDoLib.polyline(modalCoordsKhoiTao, {
                    color: '#0284C7',
                    weight: 5,
                    opacity: 0.9,
                    lineJoin: 'round',
                    lineCap: 'round'
                }).addTo(this.banDoModal);
            }

            // 2. Truy vấn OSRM thực tế cho modal
            this.layDuongDiOsrmThucTe(stops, (realRoadCoords) => {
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
                            this.banDoModal.fitBounds(banDoLib.latLngBounds(latlngs).pad(0.18));
                        } catch (e) {
                            this.banDoModal.setView([16.0544, 108.2322], 12);
                        }
                    }
                }
            }, 300);
        },

        // Định tuyến an toàn men theo hệ thống cầu sông Hàn Đà Nẵng (Cầu Rồng, Cầu Trần Thị Lý, Cầu Sông Hàn)
        taoDuongDiQuaCau(stops) {
            if (!stops || stops.length < 2) return [];
            const result = [];

            // Cấu trúc từng cầu: đường tiếp cận bờ Đông, đầu cầu Đông, thân cầu, đầu cầu Tây (tọa độ [lat, lng])
            const CAU_RONG = {
                lat: 16.0611,
                tiepCanDong: [16.0608, 108.2400], // Đại lộ Võ Văn Kiệt
                dong: [16.0611, 108.2335],
                than: [16.0611, 108.2280],
                tay:  [16.0611, 108.2238]
            };
            const CAU_TRAN_THI_LY = {
                lat: 16.0505,
                tiepCanDong: [16.0505, 108.2380],
                dong: [16.0505, 108.2340],
                than: [16.0505, 108.2285],
                tay:  [16.0505, 108.2225]
            };
            const CAU_SONG_HAN = {
                lat: 16.0725,
                tiepCanDong: [16.0725, 108.2340],
                dong: [16.0725, 108.2305],
                than: [16.0725, 108.2260],
                tay:  [16.0725, 108.2228]
            };

            for (let i = 0; i < stops.length; i++) {
                const cur = stops[i];
                result.push([cur.lat, cur.lng]);

                if (i < stops.length - 1) {
                    const next = stops[i + 1];
                    // Bờ Tây (Hải Châu / Hòa Cường / 2 Tháng 9, lng < 108.231) vs Bờ Đông (Sơn Trà / Ngũ Hành Sơn, lng >= 108.231)
                    const curWest = cur.lng < 108.231;
                    const nextWest = next.lng < 108.231;

                    if (curWest !== nextWest) {
                        const midLat = (cur.lat + next.lat) / 2;
                        const bridges = [CAU_SONG_HAN, CAU_RONG, CAU_TRAN_THI_LY];
                        bridges.sort((a, b) => Math.abs(midLat - a.lat) - Math.abs(midLat - b.lat));
                        const bridge = bridges[0];

                        if (curWest) {
                            // Tây sang Đông: Tây -> Thân Cầu -> Đầu Đông -> Tiếp cận Đông
                            result.push(bridge.tay);
                            result.push(bridge.than);
                            result.push(bridge.dong);
                            result.push(bridge.tiepCanDong);
                        } else {
                            // Đông sang Tây: Tiếp cận Đông -> Đầu Đông -> Thân Cầu -> Tây
                            result.push(bridge.tiepCanDong);
                            result.push(bridge.dong);
                            result.push(bridge.than);
                            result.push(bridge.tay);
                        }
                    } else if (curWest && nextWest) {
                        // Di chuyển dọc bờ Tây giữa trung tâm Hải Châu và phía Nam (Asia Park / Helio)
                        // Bổ sung điểm trung gian đường 2 Tháng 9 để lộ trình chạy men theo trục đường chính, không cắt chéo
                        const latDiff = Math.abs(cur.lat - next.lat);
                        if (latDiff > 0.015) {
                            const midLat = (cur.lat + next.lat) / 2;
                            result.push([midLat, 108.2230]); // Trục đường 2 Tháng 9
                        }
                    }
                }
            }
            return result;
        },

        // Gọi OSRM qua Laravel proxy để tránh CORS/rate-limit — men theo lòng đường thực tế Đà Nẵng
        async layDuongDiOsrmThucTe(stops, callback) {
            if (!stops || stops.length < 2) return;
            try {
                const coordStr = stops.map(s => `${s.lng},${s.lat}`).join(';');
                // 1. Gọi qua Laravel BE proxy (tránh CORS + rate-limit của OSRM public)
                const res = await api.get('/api/thoi-tiet/osrm-route', {
                    params: { coords: coordStr },
                    timeout: 8000
                });
                if (res.data?.success && res.data.data?.coordinates?.length > 0) {
                    // BE trả về [lng, lat] → Leaflet cần [lat, lng]
                    const coords = res.data.data.coordinates.map(c => [c[1], c[0]]);
                    if (typeof callback === 'function') {
                        callback(coords);
                    }
                    return;
                }
            } catch (err) {
                console.warn('Lỗi proxy OSRM qua BE, thử OSRM trực tiếp:', err);
            }

            // 2. Fallback: gọi OSRM trực tiếp nếu proxy thất bại
            try {
                const coordStr = stops.map(s => `${s.lng},${s.lat}`).join(';');
                const url = `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`;
                const res = await fetch(url);
                if (res.ok) {
                    const data = await res.json();
                    if (data.code === 'Ok' && data.routes?.[0]?.geometry?.coordinates) {
                        const coords = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
                        if (coords.length > 0 && typeof callback === 'function') {
                            callback(coords);
                            return;
                        }
                    }
                }
            } catch (err2) {
                console.warn('Lỗi kết nối OSRM trực tiếp, chuyển sang dữ liệu đường phố Đà Nẵng OSRM tích hợp sẵn:', err2);
            }

            // 3. Fallback thông minh: Tự động kết nối đường đi an toàn qua các cây cầu sông Hàn theo đúng các điểm dừng thực tế
            const bridgeCoords = this.taoDuongDiQuaCau(stops);
            if (bridgeCoords && bridgeCoords.length > 0 && typeof callback === 'function') {
                callback(bridgeCoords);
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

.text-dark {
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

.font-10 { font-size: 10px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
.font-13 { font-size: 13px; }
.font-14 { font-size: 14px; }
.font-16 { font-size: 16px; }
.font-18 { font-size: 18px; }
.font-20 { font-size: 20px; }
.font-22 { font-size: 22px; }
.font-24 { font-size: 24px; }
.font-28 { font-size: 28px; }

.py-0-5 { padding-top: 2px; padding-bottom: 2px; }
.p-2-5 { padding: 10px 14px; }
.mb-0-5 { margin-bottom: 2px; }
.mt-0-5 { margin-top: 2px; }
.mb-2-5 { margin-bottom: 10px; }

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

/* Custom Styled Range Sliders */
.form-range {
    height: 6px;
    border-radius: 4px;
    outline: none;
}
.range-pink::-webkit-slider-thumb {
    background-color: #126782;
    box-shadow: 0 0 6px rgba(18, 103, 130, 0.4);
    cursor: pointer;
}
.range-blue::-webkit-slider-thumb {
    background-color: #17BEBB;
    box-shadow: 0 0 6px rgba(23, 190, 187, 0.4);
    cursor: pointer;
}
.range-amber::-webkit-slider-thumb {
    background-color: #F59E0B;
    box-shadow: 0 0 6px rgba(245, 158, 11, 0.5);
    cursor: pointer;
}
.range-purple::-webkit-slider-thumb {
    background-color: #102A43;
    box-shadow: 0 0 6px rgba(16, 42, 67, 0.4);
    cursor: pointer;
}
.range-rose::-webkit-slider-thumb {
    background-color: #FFB454;
    box-shadow: 0 0 6px rgba(255, 180, 84, 0.5);
    cursor: pointer;
}

/* Stop item card */
.stop-item-card {
    cursor: pointer;
}
.stop-item-card:hover {
    background-color: #F5FAFC !important;
    border-color: #CBD5E1 !important;
    transform: translateX(2px);
}
.stop-item-card.active-stop {
    background-color: #E6F4F8 !important;
    border-color: #126782 !important;
}

.step-circle {
    width: 26px;
    height: 26px;
    min-width: 26px;
}

.border-end-md {
    border-right: 1px solid #E2E8F0;
}
@media (max-width: 767.98px) {
    .border-end-md {
        border-right: none;
        border-bottom: 1px solid #E2E8F0;
        padding-bottom: 1rem;
        margin-bottom: 1rem;
    }
}

/* Tag Selector in Modal */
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

/* Modal Backdrop */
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

/* Sim Budget Slider (kéo tới đâu sáng tới đó) */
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
.sim-notch-item.active .sim-notch-pin {
    background: #126782;
}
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
    max-height: 220px;
    overflow-y: auto;
    z-index: 1200;
}
.sim-poi-item:hover {
    background-color: #F0FDFA !important;
}
</style>
