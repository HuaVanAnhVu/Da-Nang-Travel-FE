<template>
    <div class="danang-landing-wrapper client-landing-page">
        <!-- 1. HEADER / NAVBAR -->
        <header class="landing-header-bar">
            <div class="landing-nav-container">
                <!-- Left: Brand Logo (Tên logo 2 dòng thanh lịch, tối ưu diện tích ngang) -->
                <router-link to="/" class="nav-brand" title="Da Nang Smart Trip Planner">
                    <div class="brand-icon-box">
                        <i class="bx bxs-paper-plane"></i>
                    </div>
                    <div class="brand-text">
                        <span class="brand-name">Da Nang</span>
                        <span class="brand-sub">Smart Trip Planner</span>
                    </div>
                </router-link>

                <!-- Center: Navigation Menu (Desktop & Laptop) -->
                <nav class="nav-menu d-none d-lg-flex">
                    <router-link to="/" class="nav-link-item active">
                        <i class="bx bx-home-alt"></i>
                        <span>Trang chủ</span>
                    </router-link>
                    <router-link to="/client/kham-pha-dia-diem" class="nav-link-item">
                        <i class="bx bx-compass"></i>
                        <span>Khám phá</span>
                    </router-link>
                    <router-link to="/client/danh-muc-tour" class="nav-link-item">
                        <i class="bx bx-map-pin"></i>
                        <span>Tour &amp; Trải nghiệm</span>
                    </router-link>
                    <a href="#video-danang" class="nav-link-item">
                        <i class="bx bx-play-circle"></i>
                        <span>Video Đà Nẵng</span>
                    </a>
                    <a href="#ho-tro" class="nav-link-item" @click.prevent="moModalHoTro">
                        <i class="bx bx-headphone"></i>
                        <span>Hỗ trợ 24/7</span>
                    </a>
                </nav>

                <!-- Right: CTA & User Profile -->
                <div class="nav-actions">
                    <router-link to="/client/ai-travel-planner" class="btn-create-itinerary-header">
                        <i class="bx bx-sparkles me-1 font-18"></i>
                        <span>Lập lịch trình ngay</span>
                    </router-link>

                    <router-link :to="daDangNhap ? '/client/ai-travel-planner' : '/login'" class="btn-user-avatar" :title="daDangNhap ? 'Trang quản lý chuyến đi' : 'Đăng nhập tài khoản'">
                        <i class="bx bx-user font-20"></i>
                    </router-link>

                    <!-- Mobile Hamburger Button -->
                    <button type="button" class="btn-mobile-nav d-lg-none" @click="moMenuDiDong = !moMenuDiDong" aria-label="Toggle navigation">
                        <i :class="moMenuDiDong ? 'bx bx-x' : 'bx bx-menu'"></i>
                    </button>
                </div>
            </div>

            <!-- Mobile Navigation Drawer -->
            <transition name="fade-slide">
                <div v-if="moMenuDiDong" class="mobile-nav-drawer d-lg-none">
                    <div class="mobile-nav-inner p-3">
                        <router-link to="/" class="mobile-nav-item active" @click="moMenuDiDong = false">
                            <i class="bx bx-home-alt me-2 font-18 text-emerald"></i> Trang chủ
                        </router-link>
                        <router-link to="/client/kham-pha-dia-diem" class="mobile-nav-item" @click="moMenuDiDong = false">
                            <i class="bx bx-compass me-2 font-18 text-emerald"></i> Khám phá
                        </router-link>
                        <router-link to="/client/danh-muc-tour" class="mobile-nav-item" @click="moMenuDiDong = false">
                            <i class="bx bx-map-pin me-2 font-18 text-emerald"></i> Tour &amp; Trải nghiệm
                        </router-link>
                        <a href="#video-danang" class="mobile-nav-item" @click="moMenuDiDong = false">
                            <i class="bx bx-play-circle me-2 font-18 text-emerald"></i> Video Đà Nẵng
                        </a>
                        <a href="#ho-tro" class="mobile-nav-item" @click="moModalHoTro(); moMenuDiDong = false">
                            <i class="bx bx-headphone me-2 font-18 text-emerald"></i> Hỗ trợ 24/7
                        </a>
                        <div class="pt-3 mt-2 border-top">
                            <router-link to="/client/ai-travel-planner" class="btn-create-itinerary-header w-100 justify-content-center" @click="moMenuDiDong = false">
                                <i class="bx bx-sparkles me-1 font-18"></i> Lập lịch trình ngay
                            </router-link>
                        </div>
                    </div>
                </div>
            </transition>
        </header>

        <!-- 2. HERO POSTER SECTION (THEO ĐÚNG MẪU HÌNH 2 & KHU NHẬP LIỆU NÂNG CẤP) -->
        <section class="landing-hero-poster">
            <div class="hero-poster-bg"></div>
            <div class="hero-poster-overlay"></div>

            <div class="landing-content-container hero-poster-content">
                <!-- Top Badge Pill -->
                <div class="hero-poster-badge">
                    <span class="sparkle-icon">✨</span>
                    <span class="badge-text">BƯỚC ĐỘT PHÁ CÔNG NGHỆ DU LỊCH ĐÀ NẴNG</span>
                </div>

                <!-- Main Hero Headings -->
                <h1 class="hero-poster-title">
                    KHÁM PHÁ ĐIỂM ĐẾN<br />
                    <span class="highlight-hero-text">TUYỆT VỜI & TẬN HƯỞNG</span>
                </h1>

                <p class="hero-poster-subtitle">
                    Lên kế hoạch cho chuyến đi mơ ước của bạn tại Đà Nẵng với sự trợ giúp hoàn hảo từ Da Nang Smart Trip Planner.
                </p>

                <!-- 2 Action Buttons -->
                <div class="hero-poster-buttons">
                    <button type="button" class="btn-poster-primary" @click="chuyenDenTrangLapKeHoachAi">
                        Bắt đầu hành trình
                    </button>
                    <router-link to="/client/kham-pha-dia-diem" class="btn-poster-secondary">
                        Khám phá ngay
                    </router-link>
                </div>

                <!-- Floating Glassmorphic Search / Capsule Bar (5 Ô Nhập Liệu Chuẩn Chỉnh) -->
                <div class="hero-capsule-bar">
                    <!-- Field 1: Điểm đến -->
                    <div class="capsule-field">
                        <div class="capsule-icon">
                            <i class="bx bx-map-pin"></i>
                        </div>
                        <div class="capsule-info">
                            <span class="capsule-label">ĐIỂM ĐẾN</span>
                            <select class="capsule-select" v-model="bieuMauKeHoach.diemDen">
                                <option value="Đà Nẵng">Đà Nẵng (Tất cả)</option>
                                <option value="Bà Nà Hills & Cầu Vàng">Bà Nà Hills</option>
                                <option value="Bán Đảo Sơn Trà">Bán Đảo Sơn Trà</option>
                                <option value="Ngũ Hành Sơn">Ngũ Hành Sơn</option>
                                <option value="Biển Mỹ Khê">Biển Mỹ Khê</option>
                                <option value="Hội An & Cù Lao Chàm">Hội An - Cù Lao Chàm</option>
                            </select>
                        </div>
                    </div>

                    <div class="capsule-divider"></div>

                    <!-- Field 2: Ngân sách (Gợi ý sẵn + Tùy chỉnh số tiền) -->
                    <div class="capsule-field">
                        <div class="capsule-icon">
                            <i class="bx bx-wallet"></i>
                        </div>
                        <div class="capsule-info">
                            <span class="capsule-label">NGÂN SÁCH</span>
                            <!-- Khi chọn Preset -->
                            <div v-if="bieuMauKeHoach.cheDoNganSach !== 'custom'" class="capsule-input-toggle">
                                <select class="capsule-select" v-model="bieuMauKeHoach.nganSach" @change="khiDoiNganSach">
                                    <option value="Dưới 3.000.000đ (Tiết kiệm)">Dưới 3.000.000đ</option>
                                    <option value="3.000.000đ - 5.000.000đ (Tiêu chuẩn)">3tr - 5tr VNĐ</option>
                                    <option value="5.000.000đ - 10.000.000đ (Cao cấp)">5tr - 10tr VNĐ</option>
                                    <option value="Trên 10.000.000đ (VIP)">Trên 10tr VNĐ</option>
                                    <option value="custom">✏️ Nhập số tùy chỉnh...</option>
                                </select>
                            </div>
                            <!-- Khi chọn Nhập tùy chỉnh -->
                            <div v-else class="capsule-custom-inline">
                                <input 
                                    type="text" 
                                    class="capsule-custom-input" 
                                    v-model="bieuMauKeHoach.nganSachTuyChinh" 
                                    placeholder="Vd: 7.500.000đ"
                                    autofocus
                                />
                                <button type="button" class="btn-cancel-custom" @click="bieuMauKeHoach.cheDoNganSach = 'preset'; bieuMauKeHoach.nganSach = '3.000.000đ - 5.000.000đ (Tiêu chuẩn)'" title="Chọn theo danh sách">
                                    <i class="bx bx-x"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="capsule-divider"></div>

                    <!-- Field 3: Thời gian (Tách riêng khỏi số khách + Tùy chỉnh số ngày) -->
                    <div class="capsule-field">
                        <div class="capsule-icon">
                            <i class="bx bx-calendar"></i>
                        </div>
                        <div class="capsule-info">
                            <span class="capsule-label">THỜI GIAN</span>
                            <div v-if="bieuMauKeHoach.cheDoThoiGian !== 'custom'" class="capsule-input-toggle">
                                <select class="capsule-select" v-model="bieuMauKeHoach.thoiGian" @change="khiDoiThoiGian">
                                    <option value="1 Ngày">1 Ngày (Nhanh)</option>
                                    <option value="2 Ngày 1 Đêm">2 Ngày 1 Đêm</option>
                                    <option value="3 Ngày 2 Đêm">3 Ngày 2 Đêm</option>
                                    <option value="4 Ngày 3 Đêm">4 Ngày 3 Đêm</option>
                                    <option value="5 Ngày 4 Đêm">5 Ngày 4 Đêm</option>
                                    <option value="custom">✏️ Nhập số ngày...</option>
                                </select>
                            </div>
                            <div v-else class="capsule-custom-inline">
                                <input 
                                    type="text" 
                                    class="capsule-custom-input" 
                                    v-model="bieuMauKeHoach.thoiGianTuyChinh" 
                                    placeholder="Vd: 6 ngày..."
                                    autofocus
                                />
                                <button type="button" class="btn-cancel-custom" @click="bieuMauKeHoach.cheDoThoiGian = 'preset'; bieuMauKeHoach.thoiGian = '3 Ngày 2 Đêm'" title="Chọn theo danh sách">
                                    <i class="bx bx-x"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="capsule-divider"></div>

                    <!-- Field 4: Số khách (Tách riêng + Tùy chỉnh số khách) -->
                    <div class="capsule-field">
                        <div class="capsule-icon">
                            <i class="bx bx-user"></i>
                        </div>
                        <div class="capsule-info">
                            <span class="capsule-label">SỐ KHÁCH</span>
                            <div v-if="bieuMauKeHoach.cheDoSoKhach !== 'custom'" class="capsule-input-toggle">
                                <select class="capsule-select" v-model="bieuMauKeHoach.soKhach" @change="khiDoiSoKhach">
                                    <option value="1 Khách (Solo)">1 Khách (Solo)</option>
                                    <option value="2 Khách (Cặp đôi)">2 Khách (Cặp đôi)</option>
                                    <option value="3 - 4 Khách (Gia đình)">3 - 4 Khách</option>
                                    <option value="5 - 10 Khách (Đoàn/Nhóm)">5 - 10 Khách</option>
                                    <option value="custom">✏️ Nhập số khách...</option>
                                </select>
                            </div>
                            <div v-else class="capsule-custom-inline">
                                <input 
                                    type="text" 
                                    class="capsule-custom-input" 
                                    v-model="bieuMauKeHoach.soKhachTuyChinh" 
                                    placeholder="Vd: 8 người..."
                                    autofocus
                                />
                                <button type="button" class="btn-cancel-custom" @click="bieuMauKeHoach.cheDoSoKhach = 'preset'; bieuMauKeHoach.soKhach = '2 Khách (Cặp đôi)'" title="Chọn theo danh sách">
                                    <i class="bx bx-x"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="capsule-divider"></div>

                    <!-- Field 5: Sở thích du lịch (Thêm mới) -->
                    <div class="capsule-field">
                        <div class="capsule-icon">
                            <i class="bx bx-heart"></i>
                        </div>
                        <div class="capsule-info">
                            <span class="capsule-label">SỞ THÍCH</span>
                            <select class="capsule-select" v-model="bieuMauKeHoach.soThich">
                                <option value="Tất cả trải nghiệm">Tất cả trải nghiệm</option>
                                <option value="Check-in sống ảo & Tọa độ hot">Check-in sống ảo</option>
                                <option value="Ẩm thực Đà Nẵng & Chợ đêm">Ẩm thực đường phố</option>
                                <option value="Biển & Thể thao nước">Biển & Nghỉ dưỡng</option>
                                <option value="Văn hóa & Di sản lịch sử">Văn hóa & Di sản</option>
                                <option value="Vui chơi giải trí & Bar">Vui chơi & Giải trí</option>
                                <option value="Du lịch sinh thái & Thiên nhiên">Sinh thái thiên nhiên</option>
                            </select>
                        </div>
                    </div>

                    <!-- Action Search Button -->
                    <button type="button" class="btn-capsule-search" @click="xuLyTimKiemNhanh" title="Khám phá và Lập lịch trình ngay">
                        <i class="bx bx-search font-20"></i>
                    </button>
                </div>

                <!-- 3 Stats Centered Under Capsule (Đếm trực tiếp từ Database: Người dùng, Đánh giá, Địa điểm) -->
                <div class="hero-stats-center-row">
                    <div class="stat-pill">
                        <span class="stat-num">{{ thongKe.so_nguoi_dung || 31 }}+</span>
                        <span class="stat-lbl">NGƯỜI DÙNG</span>
                    </div>
                    <div class="stat-pill-sep"></div>
                    <div class="stat-pill">
                        <span class="stat-num">{{ thongKe.so_danh_gia || 10 }}+</span>
                        <span class="stat-lbl">ĐÁNH GIÁ</span>
                    </div>
                    <div class="stat-pill-sep"></div>
                    <div class="stat-pill">
                        <span class="stat-num">{{ thongKe.so_dia_diem || 10 }}+</span>
                        <span class="stat-lbl">ĐIỂM ĐẾN</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- 3. SECTION: ĐẶC QUYỀN CÔNG NGHỆ LẬP TRÌNH AI -->
        <section class="section-features">
            <div class="landing-content-container">
                <div class="section-heading-flex">
                    <div>
                        <div class="section-tag-pill">TÍNH NĂNG ĐỘT PHÁ CỦA AI PLANNER</div>
                        <h2 class="section-title-large">Đặc Quyền Công Nghệ Lập Trình AI Thông Minh</h2>
                        <p class="section-desc-text">
                            Hệ thống AI Da Nang Smart Trip Planner phân tích thời tiết thực tế, khoảng cách di chuyển, sở thích và ngân sách để kiến tạo hành trình tối ưu nhất cho bạn.
                        </p>
                    </div>
                    <router-link to="/client/ai-travel-planner" class="section-header-link d-none d-md-inline-flex">
                        <span>Khám phá thuật toán AI</span>
                        <i class="bx bx-chevron-right ms-1"></i>
                    </router-link>
                </div>

                <!-- 4 Feature Cards -->
                <div class="row g-4 mt-2">
                    <div class="col-12 col-sm-6 col-lg-3">
                        <div class="feature-card-vip">
                            <div class="feature-icon-circle icon-pink">
                                <i class="bx bx-compass"></i>
                            </div>
                            <h3 class="feature-card-title">Thuật Toán Tối Ưu Tọa Độ</h3>
                            <p class="feature-card-desc">
                                Tự động sắp xếp thứ tự điểm tham quan theo cung đường ngắn nhất, tránh đi lòng vòng và tránh khung giờ tắc đường tại Đà Nẵng.
                            </p>
                            <router-link to="/client/ai-travel-planner" class="feature-card-link text-pink">
                                <span>Tìm hiểu thuật toán</span>
                                <i class="bx bx-right-arrow-alt ms-1"></i>
                            </router-link>
                        </div>
                    </div>

                    <div class="col-12 col-sm-6 col-lg-3">
                        <div class="feature-card-vip">
                            <div class="feature-icon-circle icon-purple">
                                <i class="bx bx-slider-alt"></i>
                            </div>
                            <h3 class="feature-card-title">Cá Nhân Hóa Toàn Diện</h3>
                            <p class="feature-card-desc">
                                Lịch trình chuẩn xác 100% theo phong cách riêng: từ tín đồ mê sống ảo, yêu biển, food tour đường phố đến du khách nghỉ dưỡng VIP.
                            </p>
                            <router-link to="/client/ai-travel-planner" class="feature-card-link text-purple">
                                <span>Xem độ chuẩn xác</span>
                                <i class="bx bx-right-arrow-alt ms-1"></i>
                            </router-link>
                        </div>
                    </div>

                    <div class="col-12 col-sm-6 col-lg-3">
                        <div class="feature-card-vip">
                            <div class="feature-icon-circle icon-cyan">
                                <i class="bx bx-shield-quarter"></i>
                            </div>
                            <h3 class="feature-card-title">Khảo Sát Thực Địa POI</h3>
                            <p class="feature-card-desc">
                                Thông tin giá vé, giờ mở cửa, menu và mẹo check-in được thẩm định liên tục từ cơ sở dữ liệu đối tác lữ hành Đà Nẵng chính thống.
                            </p>
                            <a href="#kham-pha-dia-diem" class="feature-card-link text-cyan">
                                <span>Xem {{ thongKe.so_dia_diem || 10 }} điểm xác thực</span>
                                <i class="bx bx-right-arrow-alt ms-1"></i>
                            </a>
                        </div>
                    </div>

                    <div class="col-12 col-sm-6 col-lg-3">
                        <div class="feature-card-vip">
                            <div class="feature-icon-circle icon-rose">
                                <i class="bx bx-bolt-circle"></i>
                            </div>
                            <h3 class="feature-card-title">Sửa Đổi Lịch Trình Trong 30s</h3>
                            <p class="feature-card-desc">
                                Thêm bớt điểm đến hoặc đổi lịch trình khi gặp mưa bão chỉ với một chạm. AI tự động tính toán lại lộ trình và ngân sách tức thì.
                            </p>
                            <router-link to="/client/ai-travel-planner" class="feature-card-link text-rose">
                                <span>Thử tính năng này</span>
                                <i class="bx bx-right-arrow-alt ms-1"></i>
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 4. SECTION: ĐIỂM ĐẾN NỔI BẬT ĐÀ NẴNG (THIẾT KẾ 1 BÊN HÌNH - 1 BÊN THÔNG TIN CHUẨN FORM HÌNH 2) -->
        <section class="section-destinations-showcase" id="kham-pha-dia-diem">
            <div class="landing-content-container">
                <!-- Section Header -->
                <div class="showcase-header text-center mb-5">
                    <div class="section-tag-pill">ĐIỂM ĐẾN NỔI BẬT ĐÀ NẴNG</div>
                    <h2 class="section-title-large">Khám Phá Những Danh Thắng Biểu Tượng</h2>
                    <p class="section-desc-text mx-auto">
                        Tuyển chọn 4 tọa độ danh lam thắng cảnh, di sản văn hóa và biểu tượng đặc sắc nhất của thành phố Đà Nẵng từ cơ sở dữ liệu hệ thống.
                    </p>
                </div>

                <!-- 3-4 Representative Destination Items (Xen kẽ 1 bên hình 1 bên thông tin + Animation 2 bên vào) -->
                <div class="showcase-items-list" v-if="diemDenTieuBieu && diemDenTieuBieu.length > 0">
                    <div 
                        v-for="(muc, chiSo) in diemDenTieuBieu" 
                        :key="muc.ma_dia_diem" 
                        class="dest-showcase-row"
                        :class="{ 'is-reverse': chiSo % 2 === 1 }"
                    >
                        <div class="row align-items-center g-4 g-xl-5" :class="{ 'flex-lg-row-reverse': chiSo % 2 === 1 }">
                            <!-- Large Rounded Photo Column (Ảnh Trái hoặc Phải theo xen kẽ) -->
                            <div class="col-12 col-lg-6 dest-col-side dest-col-photo">
                                <div class="dest-showcase-photo-frame">
                                    <img :src="muc.hinh_anh" :alt="muc.ten_dia_diem" class="dest-showcase-img" loading="lazy" />
                                </div>
                            </div>

                            <!-- Summary Information Column (Chuẩn Y Mẫu Hình 2) -->
                            <div class="col-12 col-lg-6 dest-col-side dest-col-info">
                                <div class="dest-showcase-info">
                                    <span class="dest-cat-label">{{ muc.ten_danh_muc || 'THẮNG CẢNH ĐÀ NẴNG' }}</span>
                                    <h3 class="dest-showcase-title">{{ muc.ten_dia_diem }}</h3>
                                    
                                    <div class="dest-address-meta" v-if="muc.dia_chi">
                                        <i class="bx bx-map-pin me-1 text-pink"></i>
                                        <span>{{ muc.dia_chi }}</span>
                                    </div>

                                    <p class="dest-showcase-desc">
                                        {{ muc.mo_ta || 'Tọa độ du lịch biểu tượng không thể bỏ lỡ tại Đà Nẵng, mang đậm nét văn hóa, lịch sử và cảnh quan thiên nhiên kỳ vĩ.' }}
                                    </p>
                                    
                                    <div class="dest-showcase-buttons">
                                        <button type="button" class="btn-learn-more" @click="chuyenDenChiTietDanhGia(muc)">
                                            Tìm hiểu thêm
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div v-else class="text-center py-5">
                    <p class="text-muted">Đang tải danh sách điểm đến biểu tượng...</p>
                </div>
            </div>
        </section>

        <!-- 5. SECTION: TOP 3 TOUR ĐƯỢC ĐẶT NHIỀU NHẤT (LẤY DỮ LIỆU THẬT TỪ DATABASE BE) -->
        <section class="section-tours" id="danh-muc-tour">
            <div class="landing-content-container">
                <div class="section-heading-flex">
                    <div>
                        <div class="section-tag-pill">TRẢI NGHIỆM DU LỊCH ĐẲNG CẤP</div>
                        <h2 class="section-title-large">Top 3 Tour Được Đặt Nhiều Nhất</h2>
                        <p class="section-desc-text">
                            Tuyển chọn 3 hành trình khám phá Đà Nẵng dẫn đầu về lượng đặt chỗ và được du khách đánh giá cao nhất trên hệ thống.
                        </p>
                    </div>
                    <router-link to="/client/danh-muc-tour" class="section-header-link">
                        <span>Xem tất cả tour</span>
                        <i class="bx bx-chevron-right ms-1"></i>
                    </router-link>
                </div>

                <!-- Curated Top 3 Tour Cards Grid Từ BE (Được Đặt Nhiều Nhất) -->
                <div class="row g-4 mt-2" v-if="topTourDatNhieu && topTourDatNhieu.length > 0">
                    <div 
                        v-for="(tour, chiSo) in topTourDatNhieu" 
                        :key="tour.ma_tour" 
                        class="col-12 col-md-6 col-lg-4"
                    >
                        <div class="tour-card-vip">
                            <div class="tour-img-wrap">
                                <img :src="tour.hinh_anh" :alt="tour.ten_tour" class="tour-img" loading="lazy" />
                                <span class="tour-badge badge-bestseller">
                                    <i class="bx bxs-hot me-1 text-danger"></i>Top {{ chiSo + 1 }} Đặt Nhiều
                                </span>
                                <div class="tour-days-tag">{{ tour.so_ngay || 1 }} Ngày</div>
                            </div>
                            <div class="tour-info-body">
                                <div class="tour-booking-counter" v-if="tour.so_luot_dat !== undefined">
                                    <i class="bx bx-check-double text-success me-1"></i>
                                    <span>Đã có <strong>{{ tour.so_luot_dat }} lượt đặt</strong></span>
                                </div>
                                <h4 class="tour-title" :title="tour.ten_tour">{{ tour.ten_tour }}</h4>
                                <ul class="tour-features-list">
                                    <li>
                                        <i class="bx bx-buildings text-pink me-1"></i> 
                                        <span>Đơn vị tổ chức: <strong>{{ tour.ten_doi_tac || 'Đối tác lữ hành Đà Nẵng' }}</strong></span>
                                    </li>
                                    <li>
                                        <i class="bx bx-map-pin text-pink me-1"></i> 
                                        <span>Tập trung: {{ tour.diem_tap_trung || 'Đà Nẵng' }}</span>
                                    </li>
                                    <li>
                                        <i class="bx bx-check-shield text-pink me-1"></i> 
                                        <span>{{ tour.noi_dung_bao_gom || 'Bao gồm hướng dẫn viên, bảo hiểm & xe đưa đón' }}</span>
                                    </li>
                                </ul>
                                <div class="tour-footer-box">
                                    <div class="tour-pricing">
                                        <span class="text-muted d-block" style="font-size: 0.72rem;">Giá trọn gói</span>
                                        <div class="sale-price">{{ dinhDangTienVnd(tour.gia_nguoi_lon) }} <span class="unit">/ vé</span></div>
                                    </div>
                                    <router-link to="/client/danh-muc-tour" class="btn-book-tour btn-pink">
                                        Xem Ngay
                                    </router-link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div v-else class="text-center py-5">
                    <p class="text-muted">Đang tải danh sách 3 tour được đặt nhiều nhất từ hệ thống...</p>
                </div>
            </div>
        </section>

        <!-- 6. VIDEO SHOWCASE: VÌ SAO ĐÀ NẴNG LÀ THÀNH PHỐ ĐÁNG SỐNG NHẤT VIỆT NAM -->
        <section class="section-video-banner" id="video-danang">
            <div class="landing-content-container">
                <div class="video-card-banner">
                    <div class="row align-items-center g-4">
                        <!-- Left Content -->
                        <div class="col-12 col-xl-5">
                            <div class="video-tag-pill">
                                <i class="bx bx-play-circle me-1 font-16"></i> KHÁM PHÁ QUA THƯỚC PHIM
                            </div>
                            <h2 class="video-banner-title">
                                Đà Nẵng - Vì Sao Là<br />
                                <span class="highlight-video-gradient">Thành Phố Đáng Sống Nhất?</span>
                            </h2>
                            <p class="video-banner-desc">
                                Cùng chiêm ngưỡng những góc nhìn tuyệt đẹp về thiên nhiên, những cây cầu biểu tượng bên sông Hàn và phong cách sống văn minh, hiếu khách của người dân Đà thành.
                            </p>
                            
                            <div class="video-highlights-list">
                                <div class="video-highlight-item">
                                    <div class="highlight-icon">
                                        <i class="bx bx-check-shield"></i>
                                    </div>
                                    <div class="highlight-text">
                                        <strong>Đô thị kiểu mẫu &amp; an toàn:</strong> Không gian sống trong lành, người dân thân thiện, mến khách bậc nhất.
                                    </div>
                                </div>
                                <div class="video-highlight-item">
                                    <div class="highlight-icon">
                                        <i class="bx bx-water"></i>
                                    </div>
                                    <div class="highlight-text">
                                        <strong>Cảnh quan biển &amp; núi kỳ vĩ:</strong> Biển Mỹ Khê ngập tràn nắng ấm, bán đảo Sơn Trà và Ngũ Hành Sơn hùng vĩ.
                                    </div>
                                </div>
                                <div class="video-highlight-item">
                                    <div class="highlight-icon">
                                        <i class="bx bx-sparkles"></i>
                                    </div>
                                    <div class="highlight-text">
                                        <strong>Trợ lý Da Nang Smart Trip Planner:</strong> Tự động cá nhân hóa lộ trình khám phá từng góc phố đẹp nhất theo sở thích bạn.
                                    </div>
                                </div>
                            </div>

                            <div class="video-banner-actions">
                                <router-link to="/client/ai-travel-planner" class="btn-video-primary">
                                    <i class="bx bx-bot font-20 me-1"></i>
                                    <span>Lên Lịch Trình Khám Phá Ngay</span>
                                    <i class="bx bx-right-arrow-alt font-20 ms-1"></i>
                                </router-link>
                                <a href="#kham-pha-dia-diem" class="btn-video-secondary">
                                    <i class="bx bx-compass me-1"></i>
                                    <span>Xem Điểm Đến</span>
                                </a>
                            </div>
                        </div>

                        <!-- Right Video Player -->
                        <div class="col-12 col-xl-7">
                            <div class="video-player-wrapper">
                                <div class="video-player-frame">
                                    <iframe 
                                        src="https://www.youtube.com/embed/hWx-wpo04Kk?rel=0&modestbranding=1" 
                                        title="ĐÀ NẴNG - VÌ SAO LẠI LÀ THÀNH PHỐ ĐÁNG SỐNG NHẤT VIỆT NAM? | CÂU CHUYỆN KIẾN THỨC"
                                        frameborder="0" 
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                        allowfullscreen
                                        class="youtube-iframe"
                                    ></iframe>
                                </div>
                                <div class="video-player-caption">
                                    <div class="video-badge-live">
                                        <span class="live-dot"></span>
                                        <span>VIDEO 4K TOÀN CẢNH ĐÀ NẴNG</span>
                                    </div>
                                    <a 
                                        href="https://youtu.be/hWx-wpo04Kk?si=rOBcaQuPOR-c93pj" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        class="video-source-link"
                                    >
                                        <i class="bx bxl-youtube me-1 font-18 text-danger"></i>
                                        <span>Xem trên YouTube</span>
                                        <i class="bx bx-link-external ms-1 font-14"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 7. SECTION: ĐÁNH GIÁ TỪ DU KHÁCH (LẤY DỮ LIỆU THẬT TỪ BẢNG danh_gias BE - MARQUEE 2 CHIỀU ĐỐI XỨNG) -->
        <section class="section-testimonials">
            <div class="landing-content-container text-center mb-4">
                <div class="section-tag-pill">ĐÁNH GIÁ TỪ DU KHÁCH THỰC TẾ</div>
                <h2 class="section-title-large">Hơn 150.000 Du Khách Hài Lòng Tuyệt Đối</h2>
                <p class="section-desc-text mx-auto">
                    Những chia sẻ chân thật từ cộng đồng xê dịch sau khi trải nghiệm hệ thống lên lịch trình tự động cùng Da Nang Smart Trip Planner.
                </p>
            </div>

            <!-- Double-deck Continuous Marquee Container (Chạy 2 chiều đối xứng, tốc độ chậm cố định 28px/s) -->
            <div class="reviews-marquee-section" ref="marqueeSectionRef" v-if="danhGias && danhGias.length > 0">
                <!-- Hàng trên: Chạy từ Trái sang Phải (LTR) -->
                <div class="marquee-row-wrapper" title="Rê chuột để dừng đọc đánh giá">
                    <div
                        class="marquee-track marquee-track-ltr"
                        :style="{
                            animationDuration: thoiLuongMarqueeTren + 's',
                            animationPlayState: marqueeDangHienThi ? 'running' : 'paused'
                        }"
                    >
                        <template v-for="lanLap in 2" :key="'top-dup-' + lanLap">
                            <div 
                                v-for="(danhGia, chiSo) in danhGiaHangTrenHienThi" 
                                :key="'top-' + lanLap + '-' + chiSo + '-' + (danhGia.ma_danh_gia || chiSo)" 
                                class="marquee-review-card"
                            >
                                <div class="review-stars-row">
                                    <i v-for="sao in (danhGia.so_sao || 5)" :key="'star-' + sao" class="bx bxs-star"></i>
                                </div>
                                <p class="review-quote-text">
                                    “{{ danhGia.noi_dung }}”
                                </p>
                                <div class="review-author-row">
                                    <div class="author-avatar-wrap">
                                        <img 
                                            v-if="danhGia.anh_dai_dien" 
                                            :src="danhGia.anh_dai_dien" 
                                            class="author-avatar-img" 
                                            :alt="danhGia.ho_va_ten" 
                                            loading="lazy" 
                                        />
                                        <div v-else class="author-avatar-fallback">
                                            {{ layChuCaiDau(danhGia.ho_va_ten) }}
                                        </div>
                                    </div>
                                    <div class="author-meta-info">
                                        <h5 class="author-name">{{ danhGia.ho_va_ten || 'Du khách Đà Nẵng' }}</h5>
                                        <span class="author-location" :title="danhGia.ten_tour || danhGia.ten_dia_diem">
                                            {{ danhGia.ten_tour || danhGia.ten_dia_diem || 'Trải nghiệm du lịch thực tế' }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>

                <!-- Hàng dưới: Chạy từ Phải sang Trái (RTL - Chiều ngược lại) -->
                <div class="marquee-row-wrapper mt-3" title="Rê chuột để dừng đọc đánh giá">
                    <div
                        class="marquee-track marquee-track-rtl"
                        :style="{
                            animationDuration: thoiLuongMarqueeDuoi + 's',
                            animationPlayState: marqueeDangHienThi ? 'running' : 'paused'
                        }"
                    >
                        <template v-for="lanLap in 2" :key="'bot-dup-' + lanLap">
                            <div 
                                v-for="(danhGia, chiSo) in danhGiaHangDuoiHienThi" 
                                :key="'bot-' + lanLap + '-' + chiSo + '-' + (danhGia.ma_danh_gia || chiSo)" 
                                class="marquee-review-card"
                            >
                                <div class="review-stars-row">
                                    <i v-for="sao in (danhGia.so_sao || 5)" :key="'star-' + sao" class="bx bxs-star"></i>
                                </div>
                                <p class="review-quote-text">
                                    “{{ danhGia.noi_dung }}”
                                </p>
                                <div class="review-author-row">
                                    <div class="author-avatar-wrap">
                                        <img 
                                            v-if="danhGia.anh_dai_dien" 
                                            :src="danhGia.anh_dai_dien" 
                                            class="author-avatar-img" 
                                            :alt="danhGia.ho_va_ten" 
                                            loading="lazy" 
                                        />
                                        <div v-else class="author-avatar-fallback">
                                            {{ layChuCaiDau(danhGia.ho_va_ten) }}
                                        </div>
                                    </div>
                                    <div class="author-meta-info">
                                        <h5 class="author-name">{{ danhGia.ho_va_ten || 'Du khách Đà Nẵng' }}</h5>
                                        <span class="author-location" :title="danhGia.ten_tour || danhGia.ten_dia_diem">
                                            {{ danhGia.ten_tour || danhGia.ten_dia_diem || 'Trải nghiệm du lịch thực tế' }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>
            </div>

            <div v-else class="text-center py-5">
                <p class="text-muted">Đang đồng bộ đánh giá du khách từ hệ thống...</p>
            </div>
        </section>

        <!-- 8. SECTION: AUTO SLIDER HÌNH ẢNH ĐÀ NẴNG (100% CHIỀU RỘNG CHẠM VIỀN TỪ CƠ SỞ DỮ LIỆU) -->
        <section class="section-edge-slider">
            <div class="landing-content-container text-center mb-4">
                <div class="section-tag-pill">THƯ VIỆN THẮNG CẢNH ĐÀ NẴNG</div>
                <h2 class="section-title-large">Khám Phá Toàn Cảnh Đà Nẵng Tuyệt Đẹp</h2>
            </div>

            <!-- Edge-to-Edge Slider Container (100% chiều rộng chạm cả 2 mép màn hình) -->
            <div 
                class="pure-edge-slider"
                @mouseenter="tamDungTuDongSlide" 
                @mouseleave="tiepTucTuDongSlide"
            >
                <div class="slider-viewport-full">
                    <div 
                        class="slider-track-full" 
                        :style="{ transform: `translateX(-${slideHienTai * 100}%)` }"
                    >
                        <div 
                            v-for="(anh, chiSo) in danhSachSlideHienTai" 
                            :key="'slide-' + chiSo"
                            class="slider-slide-full"
                        >
                            <img :src="anh.hinh_anh || anh.url" :alt="anh.ten_dia_diem || ('Thắng cảnh Đà Nẵng ' + (chiSo + 1))" class="slide-full-img" />
                            
                            <!-- Sleek Gradient Bottom Overlay Info -->
                            <div class="slide-full-caption">
                                <div class="caption-content">
                                    <span class="caption-tag">
                                        <i class="bx bx-map-pin me-1"></i> {{ anh.dia_chi || 'Thành phố Đà Nẵng' }}
                                    </span>
                                    <h3 class="caption-name">{{ anh.ten_dia_diem || 'Điểm Đến Tuyệt Đẹp Đà Nẵng' }}</h3>
                                    <div class="caption-price-pill" v-if="anh.gia_tham_khao !== undefined">
                                        <span>Giá tham khảo: <strong>{{ dinhDangTienVnd(anh.gia_tham_khao) }}</strong></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Prev & Next Controls -->
                    <button 
                        type="button" 
                        class="edge-nav-btn prev-btn" 
                        @click="slideTruocDo" 
                        aria-label="Hình trước"
                        title="Hình trước"
                    >
                        <i class="bx bx-chevron-left"></i>
                    </button>
                    <button 
                        type="button" 
                        class="edge-nav-btn next-btn" 
                        @click="slideTiepTheo" 
                        aria-label="Hình tiếp theo"
                        title="Hình tiếp theo"
                    >
                        <i class="bx bx-chevron-right"></i>
                    </button>

                    <!-- Indicator Dots -->
                    <div class="edge-dots-container">
                        <button 
                            v-for="(_, chiSo) in danhSachSlideHienTai" 
                            :key="'dot-' + chiSo"
                            type="button"
                            class="edge-slider-dot"
                            :class="{ active: slideHienTai === chiSo }"
                            @click="denSlide(chiSo)"
                            :aria-label="'Chuyển đến hình ' + (chiSo + 1)"
                        ></button>
                    </div>
                </div>
            </div>
        </section>

        <!-- 9. MODERN FOOTER -->
        <footer class="landing-footer-vip" id="ho-tro">
            <div class="landing-content-container">
                <div class="row g-4 pb-4">
                    <!-- Brand Column -->
                    <div class="col-12 col-lg-4">
                        <div class="footer-brand-logo mb-3">
                            <div class="brand-icon-box">
                                <i class="bx bxs-paper-plane"></i>
                            </div>
                            <span class="footer-brand-title">Da Nang <span class="highlight-pink">Smart Trip Planner</span></span>
                        </div>
                        <p class="footer-about-text">
                            Nền tảng du lịch thông minh số 1 tại Đà Nẵng, ứng dụng công nghệ trí tuệ nhân tạo để mang đến trải nghiệm du lịch trọn vẹn, tối ưu chi phí và đậm đà bản sắc địa phương.
                        </p>
                    </div>

                    <!-- Column 1: Khám phá -->
                    <div class="col-6 col-md-3 col-lg-2">
                        <h6 class="footer-heading">KHÁM PHÁ ĐÀ NẴNG</h6>
                        <ul class="footer-links">
                            <li><a href="#kham-pha-dia-diem">Bán đảo Sơn Trà</a></li>
                            <li><a href="#kham-pha-dia-diem">Bà Nà Hills &amp; Cầu Vàng</a></li>
                            <li><a href="#kham-pha-dia-diem">Bãi biển Mỹ Khê</a></li>
                            <li><a href="#kham-pha-dia-diem">Cầu Rồng sông Hàn</a></li>
                            <li><a href="#kham-pha-dia-diem">Ẩm thực đường phố</a></li>
                            <li><a href="#video-danang">Video khám phá Đà Nẵng</a></li>
                        </ul>
                    </div>

                    <!-- Column 2: Dịch vụ -->
                    <div class="col-6 col-md-3 col-lg-2">
                        <h6 class="footer-heading">DỊCH VỤ DU LỊCH</h6>
                        <ul class="footer-links">
                            <li><router-link to="/client/ai-travel-planner">Lập lịch trình AI</router-link></li>
                            <li><router-link to="/client/danh-muc-tour">Tour Du thuyền Sông Hàn</router-link></li>
                            <li><router-link to="/client/danh-muc-tour">Chèo SUP Bán Đảo</router-link></li>
                            <li><router-link to="/client/danh-muc-tour">Vé tham quan Bà Nà</router-link></li>
                            <li><router-link to="/client/danh-muc-tour">Săn voucher du lịch</router-link></li>
                            <li><router-link to="/login">Dành cho Đối tác (B2B)</router-link></li>
                        </ul>
                    </div>

                    <!-- Column 3: Hỗ trợ du khách -->
                    <div class="col-6 col-md-3 col-lg-2">
                        <h6 class="footer-heading">HỖ TRỢ DU KHÁCH</h6>
                        <ul class="footer-links">
                            <li><router-link to="/client/ai-travel-planner">Hướng dẫn sử dụng AI</router-link></li>
                            <li><a href="javascript:;" @click="moModalChinhSach('Chính sách bảo mật')">Chính sách bảo mật</a></li>
                            <li><a href="javascript:;" @click="moModalChinhSach('Điều khoản dịch vụ')">Điều khoản dịch vụ</a></li>
                            <li><a href="javascript:;" @click="moModalChinhSach('Câu hỏi thường gặp')">Câu hỏi thường gặp (FAQ)</a></li>
                            <li><a href="javascript:;" @click="moModalHoTro">Trung tâm trợ giúp</a></li>
                        </ul>
                    </div>

                    <!-- Column 4: Hotline 24/7 -->
                    <div class="col-6 col-md-3 col-lg-2">
                        <h6 class="footer-heading">TỔNG ĐÀI HỖ TRỢ 24/7</h6>
                        <div class="hotline-box">
                            <span class="hotline-label">Đường dây nóng du khách:</span>
                            <a href="tel:1900686892" class="hotline-number">1900 6868 92</a>
                        </div>
                        <div class="footer-contact-small">
                            <div class="contact-line">
                                <i class="bx bx-envelope me-1"></i>
                                <span>hotro@smartdanang.vn</span>
                            </div>
                            <div class="contact-line">
                                <i class="bx bx-map-pin me-1"></i>
                                <span>254 Nguyễn Văn Linh, Đà Nẵng</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Footer Bottom Bar -->
                <div class="footer-bottom-flex">
                    <div class="footer-copyright">
                        &copy; 2026 <strong>Da Nang Smart Trip Planner</strong>. Bản quyền thuộc về hệ thống Đà Nẵng Smart Travel.
                    </div>
                    <div class="footer-legal-links">
                        <a href="javascript:;">Quy chế hoạt động</a>
                        <span class="dot-sep">&bull;</span>
                        <a href="javascript:;">Chính sách quyền riêng tư</a>
                        <span class="dot-sep">&bull;</span>
                        <a href="javascript:;">Điều khoản sử dụng</a>
                    </div>
                </div>
            </div>
        </footer>

        <!-- MODAL CHI TIẾT ĐIỂM ĐẾN KHI CLICK "TÌM HIỂU THÊM" -->
        <div class="modal fade" id="destDetailModal" tabindex="-1" aria-hidden="true" ref="destModalRef">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden" v-if="diemDenDuocChon">
                    <div class="dest-modal-img-wrap position-relative">
                        <img :src="diemDenDuocChon.hinh_anh" :alt="diemDenDuocChon.ten_dia_diem" class="w-100 dest-modal-img" />
                        <button type="button" class="btn-close btn-close-white position-absolute top-0 end-0 m-3 p-2 bg-dark rounded-circle" data-bs-dismiss="modal" aria-label="Close"></button>
                        <div class="position-absolute bottom-0 start-0 p-4 text-white dest-modal-img-overlay w-100">
                            <span class="badge badge-cat-modal fw-bold mb-2">{{ diemDenDuocChon.ten_danh_muc || 'Điểm đến Đà Nẵng' }}</span>
                            <h3 class="fw-bold mb-0 text-white">{{ diemDenDuocChon.ten_dia_diem }}</h3>
                        </div>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row g-3 mb-3">
                            <div class="col-12 col-md-6" v-if="diemDenDuocChon.dia_chi">
                                <div class="d-flex align-items-center text-muted small">
                                    <i class="bx bx-map-pin text-primary me-2 font-18"></i>
                                    <span>{{ diemDenDuocChon.dia_chi }}</span>
                                </div>
                            </div>
                            <div class="col-12 col-md-6" v-if="diemDenDuocChon.gia_tham_khao !== undefined">
                                <div class="d-flex align-items-center text-muted small">
                                    <i class="bx bx-wallet text-warning me-2 font-18"></i>
                                    <span>Giá vé tham khảo: <strong class="text-dark">{{ dinhDangTienVnd(diemDenDuocChon.gia_tham_khao) }}</strong></span>
                                </div>
                            </div>
                            <div class="col-12 col-md-6" v-if="diemDenDuocChon.gio_mo_cua && diemDenDuocChon.gio_dong_cua">
                                <div class="d-flex align-items-center text-muted small">
                                    <i class="bx bx-time text-info me-2 font-18"></i>
                                    <span>Giờ mở cửa: {{ diemDenDuocChon.gio_mo_cua }} - {{ diemDenDuocChon.gio_dong_cua }}</span>
                                </div>
                            </div>
                            <div class="col-12 col-md-6" v-if="diemDenDuocChon.thoi_luong_tham_quan">
                                <div class="d-flex align-items-center text-muted small">
                                    <i class="bx bx-hourglass text-danger me-2 font-18"></i>
                                    <span>Thời lượng tham quan: {{ diemDenDuocChon.thoi_luong_tham_quan }} phút</span>
                                </div>
                            </div>
                        </div>

                        <h6 class="fw-bold text-dark mb-2">Giới thiệu chi tiết</h6>
                        <p class="text-secondary mb-4" style="line-height: 1.7;">{{ diemDenDuocChon.mo_ta }}</p>

                        <div class="d-flex justify-content-end gap-2">
                            <button type="button" class="btn btn-light rounded-pill px-4" data-bs-dismiss="modal">Đóng</button>
                            <button type="button" class="btn btn-pink-solid rounded-pill px-4 fw-bold" @click="themDiemDenVaoLichTrinh(diemDenDuocChon.ten_dia_diem); dongModalDiemDen();">
                                <i class="bx bx-plus me-1"></i> Thêm vào lịch trình AI
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- INTERACTIVE AI MODAL: TẠO LỊCH TRÌNH NHANH -->
        <div class="modal fade" id="aiGeneratingModal" tabindex="-1" aria-hidden="true" ref="aiModal">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg p-3">
                    <div class="modal-body text-center p-4">
                        <div class="ai-loader-pulse mb-3">
                            <i class="bx bx-bot font-34 text-pink"></i>
                        </div>
                        <h5 class="fw-bold text-dark mb-2">Trợ Lý AI Đang Phân Tích Lịch Trình</h5>
                        <p class="text-muted small mb-4">
                            Đang áp dụng thuật toán tối ưu lộ trình cho chuyến đi <strong>"{{ layThoiGianHienTai() }}"</strong> với ngân sách <strong>"{{ layNganSachHienTai() }}"</strong> và <strong>"{{ laySoKhachHienTai() }}"</strong>.
                        </p>
                        
                        <div class="ai-steps-box text-start bg-light rounded-3 p-3 mb-4">
                            <div class="d-flex align-items-center mb-2 small" :class="buocAi >= 1 ? 'text-pink fw-bold' : 'text-muted'">
                                <i class="bx" :class="buocAi >= 1 ? 'bx-check-circle text-pink' : 'bx-loader-circle bx-spin'"></i>
                                <span class="ms-2">1. Khảo sát tọa độ địa điểm &amp; thời gian di chuyển tránh kẹt xe</span>
                            </div>
                            <div class="d-flex align-items-center mb-2 small" :class="buocAi >= 2 ? 'text-pink fw-bold' : 'text-muted'">
                                <i class="bx" :class="buocAi >= 2 ? 'bx-check-circle text-pink' : 'bx-loader-circle bx-spin'"></i>
                                <span class="ms-2">2. Cân đối sở thích: {{ bieuMauKeHoach.soThich }}</span>
                            </div>
                            <div class="d-flex align-items-center small" :class="buocAi >= 3 ? 'text-pink fw-bold' : 'text-muted'">
                                <i class="bx" :class="buocAi >= 3 ? 'bx-check-circle text-pink' : 'bx-loader-circle bx-spin'"></i>
                                <span class="ms-2">3. Xuất chi tiết từng khung giờ và dự toán chi phí thông minh</span>
                            </div>
                        </div>

                        <button 
                            type="button" 
                            class="btn btn-pink-solid rounded-pill px-4 py-2 w-100 fw-bold"
                            :disabled="buocAi < 3"
                            @click="chuyenDenTrangLapKeHoachAi"
                        >
                            {{ buocAi < 3 ? 'Đang khởi tạo thuật toán AI...' : 'Xem Lịch Trình Chi Tiết Ngay ➔' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- FLOATING TOAST NOTIFICATION -->
        <div class="toast-container position-fixed bottom-0 end-0 p-3" style="z-index: 1080;">
            <div id="itineraryToast" class="toast align-items-center text-white coastal-toast border-0 rounded-3 shadow" role="alert" aria-live="assertive" aria-atomic="true" ref="toastRef">
                <div class="d-flex">
                    <div class="toast-body d-flex align-items-center">
                        <i class="bx bx-check-circle text-gold font-20 me-2"></i>
                        <span>{{ noiDungThongBao }}</span>
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'ClientTrangChuLandingPage',
    data() {
        return {
            moMenuDiDong: false,
            daDangNhap: Boolean(localStorage.getItem('xs')),
            bieuMauKeHoach: {
                diemDen: 'Đà Nẵng',
                nganSach: '3.000.000đ - 5.000.000đ (Tiêu chuẩn)',
                cheDoNganSach: 'preset',
                nganSachTuyChinh: '',
                thoiGian: '3 Ngày 2 Đêm',
                cheDoThoiGian: 'preset',
                thoiGianTuyChinh: '',
                soKhach: '2 Khách (Cặp đôi)',
                cheDoSoKhach: 'preset',
                soKhachTuyChinh: '',
                soThich: 'Tất cả trải nghiệm'
            },
            goiYNhanNhanh: '',

            // Dữ liệu lấy thực tế từ Backend Database
            diaDiems: [],
            tours: [],
            danhMucs: [],
            danhGias: [],
            sliderDiaDiems: [],
            thongKe: {
                so_nguoi_dung: 31,
                so_du_khach: '31+',
                so_dia_diem: 10,
                so_tour: 10,
                so_danh_gia: 10,
                ty_le_hai_long: '98.6%'
            },

            // Slider state
            slideHienTai: 0,
            boDemSlide: null,
            tamDungSlide: false,

            // Modal & Toast
            buocAi: 1,
            noiDungThongBao: '',
            doiTuongModalAi: null,
            doiTuongModalDiemDen: null,
            diemDenDuocChon: null,
            doiTuongThongBao: null,

            // Observer cho animation 2 bên chạy vào & tạm dừng marquee khi khuất màn hình để không gây lag
            quanSatHienThi: null,
            quanSatMarquee: null,
            marqueeDangHienThi: true
        };
    },
    computed: {
        // Chỉ lấy 3 tour được đặt nhiều nhất từ cơ sở dữ liệu
        topTourDatNhieu() {
            if (!this.tours || this.tours.length === 0) return [];
            return this.tours.slice(0, 3);
        },
        // Chỉ lấy 3-4 địa điểm tượng trưng từ database theo đúng yêu cầu
        diemDenTieuBieu() {
            if (!this.diaDiems || this.diaDiems.length === 0) return [];
            return this.diaDiems.slice(0, 4);
        },
        // Phân tách đánh giá thành 2 hàng cho Marquee 2 chiều đối xứng
        danhGiaHangTren() {
            if (!this.danhGias || this.danhGias.length === 0) return [];
            const giua = Math.ceil(this.danhGias.length / 2);
            return this.danhGias.slice(0, giua);
        },
        danhGiaHangDuoi() {
            if (!this.danhGias || this.danhGias.length === 0) return [];
            const giua = Math.ceil(this.danhGias.length / 2);
            const phanDuoi = this.danhGias.slice(giua);
            return phanDuoi.length > 0 ? phanDuoi : this.danhGiaHangTren;
        },
        // Đảm bảo tối thiểu 6 thẻ/hàng để vòng lặp liền mạch mà không nhân dư DOM
        danhGiaHangTrenHienThi() {
            const goc = this.danhGiaHangTren;
            if (!goc.length) return [];
            const soLan = goc.length < 6 ? Math.ceil(6 / goc.length) : 1;
            const ketQua = [];
            for (let i = 0; i < soLan; i++) ketQua.push(...goc);
            return ketQua;
        },
        danhGiaHangDuoiHienThi() {
            const goc = this.danhGiaHangDuoi;
            if (!goc.length) return [];
            const soLan = goc.length < 6 ? Math.ceil(6 / goc.length) : 1;
            const ketQua = [];
            for (let i = 0; i < soLan; i++) ketQua.push(...goc);
            return ketQua;
        },
        // Giữ tốc độ chạy CHẬM CỐ ĐỊNH (~28 px/giây) bất kể thêm hay bớt số lượng bình luận
        thoiLuongMarqueeTren() {
            const soThe = Math.max(1, this.danhGiaHangTrenHienThi.length);
            return Number(((soThe * 404) / 28).toFixed(1));
        },
        thoiLuongMarqueeDuoi() {
            const soThe = Math.max(1, this.danhGiaHangDuoiHienThi.length);
            return Number(((soThe * 404) / 28).toFixed(1));
        },
        danhSachSlideHienTai() {
            if (this.sliderDiaDiems && this.sliderDiaDiems.length > 0) {
                return this.sliderDiaDiems;
            }
            return this.diaDiems;
        }
    },
    watch: {
        diemDenTieuBieu: {
            handler() {
                this.$nextTick(() => {
                    this.khoiTaoHieuUngCuon();
                });
            },
            deep: true
        }
    },
    mounted() {
        if (window.bootstrap) {
            if (this.$refs.aiModal) {
                this.doiTuongModalAi = new window.bootstrap.Modal(this.$refs.aiModal);
            }
            if (this.$refs.destModalRef) {
                this.doiTuongModalDiemDen = new window.bootstrap.Modal(this.$refs.destModalRef);
            }
            if (this.$refs.toastRef) {
                this.doiTuongThongBao = new window.bootstrap.Toast(this.$refs.toastRef);
            }
        }

        // Tải toàn bộ dữ liệu thật từ Backend API
        this.taiDuLieuTrangChu();

        // Bắt đầu chạy slider tự động
        this.batDauTuDongChuyenSlide();

        // Kích hoạt scroll reveal cho 4 điểm đến
        this.$nextTick(() => {
            this.khoiTaoHieuUngCuon();
        });
    },
    beforeUnmount() {
        this.dungTuDongChuyenSlide();
        if (this.quanSatHienThi) {
            this.quanSatHienThi.disconnect();
            this.quanSatHienThi = null;
        }
        if (this.quanSatMarquee) {
            this.quanSatMarquee.disconnect();
            this.quanSatMarquee = null;
        }
    },
    methods: {
        khoiTaoQuanSatMarquee() {
            if (typeof IntersectionObserver === 'undefined') return;
            if (this.quanSatMarquee) {
                this.quanSatMarquee.disconnect();
                this.quanSatMarquee = null;
            }
            const el = this.$refs.marqueeSectionRef;
            if (!el) return;
            this.quanSatMarquee = new IntersectionObserver(
                entries => {
                    if (entries[0]) {
                        this.marqueeDangHienThi = entries[0].isIntersecting;
                    }
                },
                { rootMargin: '120px 0px' }
            );
            this.quanSatMarquee.observe(el);
        },
        taiDuLieuTrangChu() {
            api.get('/api/trang-chu/get-data')
                .then(res => {
                    if (res.data && res.data.status) {
                        const duLieu = res.data.data;
                        this.diaDiems = duLieu.dia_diem_noi_bat || [];
                        this.tours = duLieu.tour_noi_bat || [];
                        this.danhMucs = duLieu.danh_muc || [];
                        this.danhGias = duLieu.danh_gia || [];
                        this.sliderDiaDiems = duLieu.slider_dia_diem || [];
                        if (duLieu.thong_ke) {
                            this.thongKe = duLieu.thong_ke;
                        }

                        this.$nextTick(() => {
                            this.khoiTaoHieuUngCuon();
                            this.khoiTaoQuanSatMarquee();
                        });
                    }
                })
                .catch(err => {
                    console.error('Lỗi khi tải dữ liệu trang chủ:', err);
                });
        },
        khoiTaoHieuUngCuon() {
            if (typeof window === 'undefined') return;

            // Nếu trình duyệt không hỗ trợ IntersectionObserver, mở toàn bộ
            if (!('IntersectionObserver' in window)) {
                const danhSachDong = document.querySelectorAll('.dest-showcase-row');
                danhSachDong.forEach(dong => dong.classList.add('is-revealed'));
                return;
            }

            if (this.quanSatHienThi) {
                this.quanSatHienThi.disconnect();
            }

            this.quanSatHienThi = new IntersectionObserver((cacMuc) => {
                cacMuc.forEach(muc => {
                    if (muc.isIntersecting) {
                        muc.target.classList.add('is-revealed');
                        this.quanSatHienThi.unobserve(muc.target);
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -40px 0px'
            });

            const danhSachDong = document.querySelectorAll('.dest-showcase-row');
            danhSachDong.forEach(dong => this.quanSatHienThi.observe(dong));
        },
        dinhDangTienVnd(giaTri) {
            if (giaTri === null || giaTri === undefined || giaTri === '' || Number(giaTri) === 0) {
                return 'Miễn phí vé';
            }
            return Number(giaTri).toLocaleString('vi-VN') + 'đ';
        },
        layChuCaiDau(hoTen) {
            if (!hoTen) return 'KH';
            const cacTu = hoTen.trim().split(' ');
            if (cacTu.length === 1) return cacTu[0].substring(0, 2).toUpperCase();
            return (cacTu[0][0] + cacTu[cacTu.length - 1][0]).toUpperCase();
        },

        // Dropdown changes & Custom Input Handlers
        khiDoiNganSach() {
            if (this.bieuMauKeHoach.nganSach === 'custom') {
                this.bieuMauKeHoach.cheDoNganSach = 'custom';
                this.bieuMauKeHoach.nganSachTuyChinh = '';
            }
        },
        khiDoiThoiGian() {
            if (this.bieuMauKeHoach.thoiGian === 'custom') {
                this.bieuMauKeHoach.cheDoThoiGian = 'custom';
                this.bieuMauKeHoach.thoiGianTuyChinh = '';
            }
        },
        khiDoiSoKhach() {
            if (this.bieuMauKeHoach.soKhach === 'custom') {
                this.bieuMauKeHoach.cheDoSoKhach = 'custom';
                this.bieuMauKeHoach.soKhachTuyChinh = '';
            }
        },
        layNganSachHienTai() {
            if (this.bieuMauKeHoach.cheDoNganSach === 'custom' && this.bieuMauKeHoach.nganSachTuyChinh.trim()) {
                return this.bieuMauKeHoach.nganSachTuyChinh.trim();
            }
            return this.bieuMauKeHoach.nganSach;
        },
        layThoiGianHienTai() {
            if (this.bieuMauKeHoach.cheDoThoiGian === 'custom' && this.bieuMauKeHoach.thoiGianTuyChinh.trim()) {
                return this.bieuMauKeHoach.thoiGianTuyChinh.trim();
            }
            return this.bieuMauKeHoach.thoiGian;
        },
        laySoKhachHienTai() {
            if (this.bieuMauKeHoach.cheDoSoKhach === 'custom' && this.bieuMauKeHoach.soKhachTuyChinh.trim()) {
                return this.bieuMauKeHoach.soKhachTuyChinh.trim();
            }
            return this.bieuMauKeHoach.soKhach;
        },

        // Điều hướng thẳng đến trang Chi tiết & Đánh giá địa điểm
        chuyenDenChiTietDanhGia(muc) {
            const ma = muc?.ma_dia_diem || muc?.id || 'POI01';
            this.$router.push({
                path: '/client/chi-tiet-danh-gia',
                query: { id: ma }
            });
        },

        // Destination Modal
        moModalDiemDen(muc) {
            this.diemDenDuocChon = muc;
            if (this.doiTuongModalDiemDen) {
                this.doiTuongModalDiemDen.show();
            }
        },
        dongModalDiemDen() {
            if (this.doiTuongModalDiemDen) {
                this.doiTuongModalDiemDen.hide();
            }
        },

        // Slider controls
        batDauTuDongChuyenSlide() {
            this.dungTuDongChuyenSlide();
            this.boDemSlide = setInterval(() => {
                if (!this.tamDungSlide && this.danhSachSlideHienTai.length > 0) {
                    this.slideTiepTheo();
                }
            }, 3500);
        },
        dungTuDongChuyenSlide() {
            if (this.boDemSlide) {
                clearInterval(this.boDemSlide);
                this.boDemSlide = null;
            }
        },
        slideTiepTheo() {
            const tong = this.danhSachSlideHienTai.length;
            if (tong > 0) {
                this.slideHienTai = (this.slideHienTai + 1) % tong;
            }
        },
        slideTruocDo() {
            const tong = this.danhSachSlideHienTai.length;
            if (tong > 0) {
                this.slideHienTai = (this.slideHienTai - 1 + tong) % tong;
            }
        },
        denSlide(chiSo) {
            this.slideHienTai = chiSo;
        },
        tamDungTuDongSlide() {
            this.tamDungSlide = true;
        },
        tiepTucTuDongSlide() {
            this.tamDungSlide = false;
        },

        xuLyTimKiemNhanh() {
            this.chuyenDenTrangLapKeHoachAi();
        },
        xuLyTaoLichTrinhAi() {
            this.buocAi = 1;
            if (this.doiTuongModalAi) {
                this.doiTuongModalAi.show();
                setTimeout(() => { this.buocAi = 2; }, 600);
                setTimeout(() => { this.buocAi = 3; }, 1200);
            } else {
                this.chuyenDenTrangLapKeHoachAi();
            }
        },
        chuyenDenTrangLapKeHoachAi() {
            if (this.doiTuongModalAi) {
                this.doiTuongModalAi.hide();
            }
            this.$router.push({
                path: '/client/ai-travel-planner',
                query: {
                    destination: this.bieuMauKeHoach.diemDen,
                    duration: this.layThoiGianHienTai(),
                    budget: this.layNganSachHienTai(),
                    guests: this.laySoKhachHienTai(),
                    hobby: this.bieuMauKeHoach.soThich
                }
            });
        },
        themDiemDenVaoLichTrinh(tenDiemDen) {
            this.hienThongBao(`Đã thêm "${tenDiemDen}" vào danh sách gợi ý AI của bạn!`);
        },
        hienThongBao(thongDiep) {
            this.noiDungThongBao = thongDiep;
            if (this.doiTuongThongBao) {
                this.doiTuongThongBao.show();
            } else {
                this.$toast.info(thongDiep);
            }
        },
        moModalHoTro() {
            this.$toast.info('Hotline 24/7: 1900 6868 92 hoặc (0236) 3868 999 • hotro@smartdanang.vn', { duration: 5000 });
        },
        moModalChinhSach(tieuDe) {
            this.$toast.info(`${tieuDe}: Chúng tôi cam kết bảo vệ dữ liệu du khách và cung cấp dịch vụ du lịch minh bạch, uy tín nhất tại Đà Nẵng.`);
        }
    }
}
</script>

<style>
@import "../../../assets/css/client-coastal-theme.css";
</style>

<style scoped>
/* ==========================================================================
   RESET & CONTAINER STYLING (COASTAL DA NANG PALETTE)
   ========================================================================== */
.danang-landing-wrapper {
    min-height: 100vh;
    background-color: #F5FAFC;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #17324D;
    overflow-x: hidden;
}

.landing-content-container {
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 20px;
}

.highlight-pink {
    color: #17BEBB;
}

.landing-header-bar .highlight-pink {
    color: #126782;
}

.text-pink {
    color: #126782 !important;
}

.text-purple {
    color: #17324D !important;
}

.text-cyan {
    color: #0E8F96 !important;
}

.text-rose {
    color: #126782 !important;
}

.coastal-toast {
    background-color: #17324D !important;
    border: 1px solid #17BEBB !important;
}

/* ==========================================================================
   1. HEADER / NAVBAR (CHỐNG TRÀN VÀ XUỐNG DÒNG, THIẾT KẾ HIỆN ĐẠI BẮT MẮT)
   ========================================================================== */
.landing-header-bar {
    position: sticky;
    top: 0;
    z-index: 1050;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(226, 232, 240, 0.9);
    height: 68px;
    display: flex;
    align-items: center;
    box-shadow: 0 2px 14px rgba(15, 23, 42, 0.04);
}

.landing-nav-container {
    max-width: 1400px;
    width: 100%;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.nav-brand {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    text-decoration: none;
    flex-shrink: 0;
    white-space: nowrap !important;
}

.brand-icon-box {
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: linear-gradient(135deg, #0F766E 0%, #14B8A6 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #FFFFFF;
    font-size: 19px;
    box-shadow: 0 4px 10px rgba(15, 118, 110, 0.25);
    flex-shrink: 0;
    transition: transform 0.25s ease;
}

.nav-brand:hover .brand-icon-box {
    transform: rotate(-8deg) scale(1.06);
}

.brand-text {
    display: flex;
    flex-direction: column;
    justify-content: center;
    white-space: nowrap !important;
    line-height: 1.15;
}

.brand-name {
    font-size: 15px;
    font-weight: 800;
    color: #0F172A;
    letter-spacing: -0.2px;
    line-height: 1.15;
    white-space: nowrap !important;
}

.brand-sub {
    font-size: 10px;
    font-weight: 700;
    color: #0F766E;
    letter-spacing: 0.4px;
    line-height: 1.15;
    white-space: nowrap !important;
    text-transform: uppercase;
}

.nav-menu {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    white-space: nowrap !important;
    margin: 0;
}

.nav-link-item {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 13px;
    font-weight: 600;
    color: #334155;
    text-decoration: none;
    transition: all 0.2s ease;
    padding: 6px 10px;
    border-radius: 999px;
    position: relative;
    white-space: nowrap !important;
    flex-shrink: 0;
    line-height: 1;
}

.nav-link-item span {
    white-space: nowrap !important;
    display: inline-block;
}

.nav-link-item i {
    font-size: 16px;
    color: #64748B;
    transition: all 0.2s ease;
    flex-shrink: 0;
}

.nav-link-item:hover {
    color: #0F766E;
    background-color: #F0FDFA;
}

.nav-link-item:hover i {
    color: #0F766E;
}

.nav-link-item.active {
    color: #0F766E;
    background-color: #E6FFFA;
    font-weight: 700;
}

.nav-link-item.active i {
    color: #0F766E;
}

.nav-link-item.active::after {
    content: '';
    position: absolute;
    bottom: -3px;
    left: 10px;
    right: 10px;
    height: 2.5px;
    background: #0F766E;
    border-radius: 999px;
}

.badge-mini-hot {
    background: #FEF3C7;
    color: #B45309;
    border: 1px solid #FDE68A;
    font-size: 9.5px;
    padding: 1.5px 5px;
    border-radius: 999px;
    font-weight: 700;
    line-height: 1;
    white-space: nowrap !important;
    flex-shrink: 0;
}

.nav-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
    white-space: nowrap !important;
}

.btn-create-itinerary-header {
    background: linear-gradient(135deg, #0F766E 0%, #14B8A6 100%);
    color: #FFFFFF !important;
    font-size: 13px;
    font-weight: 700;
    padding: 7px 15px;
    border-radius: 999px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);
    transition: all 0.25s ease;
    white-space: nowrap !important;
    flex-shrink: 0;
    line-height: 1;
}

.btn-create-itinerary-header span {
    white-space: nowrap !important;
}

.btn-create-itinerary-header:hover {
    background: linear-gradient(135deg, #115E59 0%, #0F766E 100%);
    color: #FFFFFF !important;
    transform: translateY(-1.5px);
    box-shadow: 0 6px 16px rgba(15, 118, 110, 0.35);
}

.btn-user-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #F0FDFA;
    border: 1.5px solid #CCFBF1;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #0F766E;
    text-decoration: none;
    transition: all 0.2s ease;
    flex-shrink: 0;
}

.btn-user-avatar:hover {
    background: #0F766E;
    border-color: #0F766E;
    color: #FFFFFF;
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(15, 118, 110, 0.22);
}

.btn-mobile-nav {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    border: 1.5px solid #E2E8F0;
    background: #FFFFFF;
    color: #0F172A;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
    flex-shrink: 0;
}

/* Tinh chỉnh co giãn mượt mà cho các màn hình laptop và desktop */
@media (min-width: 992px) and (max-width: 1220px) {
    .landing-nav-container {
        padding: 0 14px;
        gap: 6px;
    }
    .nav-menu {
        gap: 3px;
    }
    .nav-link-item {
        padding: 5px 6px;
        font-size: 12px;
        gap: 4px;
    }
    .nav-link-item i {
        font-size: 15px;
    }
    .btn-create-itinerary-header {
        padding: 6px 11px;
        font-size: 12px;
    }
}

@media (min-width: 1400px) {
    .nav-menu {
        gap: 12px;
    }
    .nav-link-item {
        padding: 7px 12px;
        font-size: 13.5px;
    }
    .btn-create-itinerary-header {
        padding: 8px 16px;
        font-size: 13.5px;
    }
}

.btn-mobile-nav:hover {
    background: #F0FDFA;
    border-color: #0F766E;
    color: #0F766E;
}

/* Mobile Drawer */
.mobile-nav-drawer {
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid #E2E8F0;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
    z-index: 1040;
}

.mobile-nav-item {
    display: flex;
    align-items: center;
    padding: 11px 14px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 600;
    color: #334155;
    text-decoration: none;
    transition: all 0.15s ease;
    margin-bottom: 4px;
    white-space: nowrap !important;
}

.mobile-nav-item:hover,
.mobile-nav-item.active {
    background: #F0FDFA;
    color: #0F766E;
    font-weight: 700;
}

.text-emerald {
    color: #0F766E !important;
}

/* Slide Transition */
.fade-slide-enter-active,
.fade-slide-leave-active {
    transition: all 0.2s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
    opacity: 0;
    transform: translateY(-8px);
}

/* ==========================================================================
   2. HERO POSTER SECTION (THEO ĐÚNG MẪU HÌNH 2 & KHU NHẬP LIỆU)
   ========================================================================== */
.landing-hero-poster {
    position: relative;
    min-height: 640px;
    padding: 70px 0 85px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #FFFFFF;
    overflow: hidden;
    background: #17324D;
}

.hero-poster-bg {
    position: absolute;
    inset: 0;
    background-image: url('https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1920&auto=format&fit=crop&q=85');
    background-size: cover;
    background-position: center 30%;
    background-repeat: no-repeat;
    transform: scale(1.02);
}

.hero-poster-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(23, 50, 77, 0.5) 0%, rgba(23, 50, 77, 0.72) 55%, rgba(15, 35, 55, 0.94) 100%);
    backdrop-filter: blur(1.5px);
}

.hero-poster-content {
    position: relative;
    z-index: 3;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
}

.hero-poster-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(245, 250, 252, 0.12);
    border: 1px solid rgba(255, 180, 84, 0.6);
    padding: 6px 18px;
    border-radius: 30px;
    backdrop-filter: blur(8px);
    margin-bottom: 22px;
}

.hero-poster-badge .badge-text {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1px;
    color: #FFB454;
}

.hero-poster-title {
    font-size: 48px;
    font-weight: 900;
    line-height: 1.15;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: #FFFFFF;
    text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
    margin-bottom: 16px;
}

.highlight-hero-text {
    background: linear-gradient(135deg, #FFFFFF 0%, #E7F5F9 50%, #FFB454 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.hero-poster-subtitle {
    font-size: 16.5px;
    line-height: 1.6;
    color: rgba(245, 250, 252, 0.92);
    max-width: 760px;
    margin: 0 auto 32px auto;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.hero-poster-buttons {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin-bottom: 38px;
    flex-wrap: wrap;
}

.btn-poster-primary {
    background: #FFFFFF;
    color: #17324D;
    border: none;
    font-size: 15px;
    font-weight: 700;
    padding: 13px 32px;
    border-radius: 999px;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
    transition: all 0.25s ease;
}

.btn-poster-primary:hover {
    transform: translateY(-2px);
    background: #F5FAFC;
    box-shadow: 0 10px 25px rgba(255, 255, 255, 0.25);
    color: #126782;
}

.btn-poster-secondary {
    background: rgba(255, 255, 255, 0.16);
    color: #FFFFFF;
    border: 1px solid rgba(255, 255, 255, 0.4);
    font-size: 15px;
    font-weight: 700;
    padding: 13px 32px;
    border-radius: 999px;
    text-decoration: none;
    backdrop-filter: blur(10px);
    transition: all 0.25s ease;
}

.btn-poster-secondary:hover {
    background: rgba(255, 255, 255, 0.28);
    border-color: #FFFFFF;
    color: #FFFFFF;
    transform: translateY(-2px);
}

/* Floating Glassmorphic Capsule Bar (5 Ô nhập liệu: Điểm đến, Ngân sách, Thời gian, Số khách, Sở thích) */
.hero-capsule-bar {
    width: 100%;
    max-width: 1100px;
    background: rgba(23, 50, 77, 0.72);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.24);
    border-radius: 999px;
    padding: 8px 12px 8px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
    margin-bottom: 22px;
}

.capsule-field {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1;
    min-width: 0;
    cursor: pointer;
    padding: 6px 10px;
    border-radius: 18px;
    transition: background 0.2s ease;
}

.capsule-field:hover {
    background: rgba(255, 255, 255, 0.08);
}

.capsule-icon {
    font-size: 20px;
    color: #17BEBB;
    display: flex;
    align-items: center;
    flex-shrink: 0;
}

.capsule-info {
    display: flex;
    flex-direction: column;
    text-align: left;
    flex: 1;
    min-width: 0;
}

.capsule-label {
    font-size: 10px;
    font-weight: 800;
    color: #17BEBB;
    letter-spacing: 0.6px;
    margin-bottom: 2px;
    text-transform: uppercase;
}

.capsule-select {
    background: transparent;
    border: none;
    color: #FFFFFF;
    font-size: 13.5px;
    font-weight: 700;
    outline: none;
    cursor: pointer;
    width: 100%;
    padding: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.capsule-select option {
    background: #17324D;
    color: #FFFFFF;
}

.capsule-custom-inline {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
}

.capsule-custom-input {
    background: rgba(255, 255, 255, 0.18);
    border: 1px solid rgba(23, 190, 187, 0.7);
    border-radius: 8px;
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 700;
    padding: 2px 8px;
    width: 100%;
    outline: none;
}

.capsule-custom-input::placeholder {
    color: rgba(245, 250, 252, 0.6);
    font-size: 12px;
    font-weight: 500;
}

.btn-cancel-custom {
    background: transparent;
    border: none;
    color: rgba(255, 255, 255, 0.8);
    font-size: 18px;
    padding: 0;
    cursor: pointer;
    display: flex;
    align-items: center;
    flex-shrink: 0;
}

.btn-cancel-custom:hover {
    color: #FFB454;
}

.capsule-divider {
    width: 1px;
    height: 32px;
    background: rgba(255, 255, 255, 0.18);
    margin: 0 4px;
    flex-shrink: 0;
}

.btn-capsule-search {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border: none;
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(23, 190, 187, 0.45);
    transition: all 0.25s ease;
    flex-shrink: 0;
    margin-left: 6px;
}

.btn-capsule-search:hover {
    transform: scale(1.08);
    box-shadow: 0 6px 20px rgba(23, 190, 187, 0.6);
}

/* Centered Stats Row Underneath Capsule Bar (Đúng 3 Thống Kê Database) */
.hero-stats-center-row {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 36px;
    margin-top: 10px;
    background: rgba(23, 50, 77, 0.55);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.18);
    padding: 12px 42px;
    border-radius: 999px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
}

.stat-pill {
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #FFFFFF;
}

.stat-pill .stat-num {
    font-size: 24px;
    font-weight: 900;
    color: #FFFFFF;
    line-height: 1.15;
    letter-spacing: -0.5px;
}

.stat-pill .stat-lbl {
    font-size: 11px;
    font-weight: 800;
    color: #17BEBB;
    letter-spacing: 0.8px;
    text-transform: uppercase;
}

.stat-pill-sep {
    width: 1px;
    height: 28px;
    background: rgba(255, 255, 255, 0.22);
}

/* ==========================================================================
   3. SECTION: TÍNH NĂNG ĐẶC QUYỀN AI
   ========================================================================== */
.section-features {
    padding: 70px 0;
    background: #FFFFFF;
}

.section-heading-flex {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 28px;
    gap: 20px;
}

.section-tag-pill {
    display: inline-block;
    background: #E7F5F9;
    color: #126782;
    border: 1px solid #D2E5EE;
    font-size: 11px;
    font-weight: 800;
    padding: 4px 12px;
    border-radius: 20px;
    letter-spacing: 0.8px;
    margin-bottom: 10px;
}

.section-title-large {
    font-size: 32px;
    font-weight: 800;
    color: #17324D;
    line-height: 1.25;
    margin-bottom: 10px;
}

.section-desc-text {
    font-size: 14.5px;
    line-height: 1.6;
    color: #5F7A91;
    max-width: 680px;
    margin: 0;
}

.section-header-link {
    display: inline-flex;
    align-items: center;
    color: #126782;
    font-weight: 700;
    font-size: 14px;
    text-decoration: none;
    transition: all 0.2s ease;
    white-space: nowrap;
}

.section-header-link:hover {
    color: #17BEBB;
    transform: translateX(3px);
}

.feature-card-vip {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    padding: 28px 24px;
    height: 100%;
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
}

.feature-card-vip:hover {
    background: #FFFFFF;
    transform: translateY(-5px);
    box-shadow: 0 14px 34px rgba(18, 103, 130, 0.12);
    border-color: #17BEBB;
}

.feature-icon-circle {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    margin-bottom: 18px;
}

.icon-pink { background: #E7F5F9; color: #126782; }
.icon-purple { background: #17324D; color: #FFB454; }
.icon-cyan { background: #E3F7F6; color: #0E8F96; }
.icon-rose { background: #E7F5F9; color: #126782; }

.feature-card-title {
    font-size: 17px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 10px;
}

.feature-card-desc {
    font-size: 13.5px;
    line-height: 1.6;
    color: #5F7A91;
    margin-bottom: 18px;
    flex: 1;
}

.feature-card-link {
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    transition: transform 0.2s ease;
}

.feature-card-link:hover {
    transform: translateX(4px);
}

/* ==========================================================================
   4. SECTION: ĐIỂM ĐẾN NỔI BẬT ĐÀ NẴNG (SHOWCASE XEN KẼ + SCROLL REVEAL 2 BÊN)
   ========================================================================== */
.section-destinations-showcase {
    padding: 85px 0 80px 0;
    background: #FFFFFF;
    overflow: hidden; /* Ngăn hiện scrollbar ngang khi các phần tử translateX */
}

.showcase-header {
    max-width: 720px;
    margin-left: auto;
    margin-right: auto;
}

.showcase-items-list {
    display: flex;
    flex-direction: column;
    gap: 75px;
    margin-top: 35px;
}

.dest-showcase-row {
    position: relative;
}

/* --- HIỆU ỨNG CHẠY TỪ 2 BÊN VÀO KHI CUỘN ĐẾN (DESKTOP) --- */
@media (min-width: 992px) {
    /* Dòng Chẵn (idx = 0, 2): Ảnh TRÁI chạy vào từ bên trái (-90px), Chữ PHẢI chạy vào từ bên phải (+90px) */
    .dest-showcase-row:not(.is-reverse) .dest-col-photo {
        opacity: 0;
        transform: translateX(-90px);
        transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.85s ease;
        will-change: transform, opacity;
    }

    .dest-showcase-row:not(.is-reverse) .dest-col-info {
        opacity: 0;
        transform: translateX(90px);
        transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.08s, opacity 0.85s ease 0.08s;
        will-change: transform, opacity;
    }

    /* Dòng Lẻ (idx = 1, 3): Chữ TRÁI chạy vào từ bên trái (-90px), Ảnh PHẢI chạy vào từ bên phải (+90px) */
    .dest-showcase-row.is-reverse .dest-col-info {
        opacity: 0;
        transform: translateX(-90px);
        transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.85s ease;
        will-change: transform, opacity;
    }

    .dest-showcase-row.is-reverse .dest-col-photo {
        opacity: 0;
        transform: translateX(90px);
        transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.08s, opacity 0.85s ease 0.08s;
        will-change: transform, opacity;
    }

    /* Khi cuộn tới (.is-revealed): Cả 2 phía trượt mượt mà về vị trí chuẩn */
    .dest-showcase-row.is-revealed .dest-col-photo,
    .dest-showcase-row.is-revealed .dest-col-info {
        opacity: 1 !important;
        transform: translateX(0) !important;
    }
}

/* Mobile & Tablet (< 992px): Trượt nhẹ nhàng từ dưới lên */
@media (max-width: 991.98px) {
    .dest-showcase-row .dest-col-photo,
    .dest-showcase-row .dest-col-info {
        opacity: 0;
        transform: translateY(35px);
        transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.7s ease;
        will-change: transform, opacity;
    }

    .dest-showcase-row.is-revealed .dest-col-photo,
    .dest-showcase-row.is-revealed .dest-col-info {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
}

.dest-showcase-photo-frame {
    position: relative;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 16px 45px rgba(23, 50, 77, 0.12);
    aspect-ratio: 16 / 10;
    background: #17324D;
}

.dest-showcase-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
    transition: transform 0.6s ease;
}

.dest-showcase-row:hover .dest-showcase-img {
    transform: scale(1.04);
}

.dest-showcase-info {
    padding: 10px 0 10px 15px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

.dest-cat-label {
    font-size: 13px;
    font-weight: 800;
    color: #17BEBB;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 12px;
    display: inline-block;
}

.dest-showcase-title {
    font-size: 34px;
    font-weight: 900;
    color: #17324D;
    text-transform: uppercase;
    line-height: 1.25;
    margin-bottom: 12px;
    letter-spacing: -0.3px;
}

.dest-address-meta {
    font-size: 13.5px;
    color: #5F7A91;
    display: flex;
    align-items: center;
    margin-bottom: 16px;
    font-weight: 600;
}

.dest-showcase-desc {
    font-size: 15.5px;
    line-height: 1.7;
    color: #4A637B;
    margin-bottom: 28px;
    max-width: 540px;
}

.dest-showcase-buttons {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
}

.btn-learn-more {
    background: transparent;
    border: 2px solid #17324D;
    color: #17324D;
    font-size: 15px;
    font-weight: 800;
    padding: 11px 32px;
    border-radius: 14px;
    cursor: pointer;
    transition: all 0.25s ease;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.btn-learn-more:hover {
    background: #17324D;
    color: #FFFFFF;
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(23, 50, 77, 0.25);
}

/* Modal chi tiết */
.dest-modal-img-wrap {
    height: 320px;
    background: #17324D;
    overflow: hidden;
}

.dest-modal-img {
    height: 100%;
    object-fit: cover;
}

.dest-modal-img-overlay {
    background: linear-gradient(180deg, transparent 0%, rgba(23, 50, 77, 0.95) 100%);
}

.badge-cat-modal {
    background: #17BEBB;
    color: #17324D;
    padding: 4px 10px;
    border-radius: 8px;
}

/* ==========================================================================
   5. SECTION: TOUR DU LỊCH ĐÀ NẴNG
   ========================================================================== */
.section-tours {
    padding: 70px 0;
    background: #F5FAFC;
}

.tour-card-vip {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 4px 18px rgba(23, 50, 77, 0.04);
    height: 100%;
    display: flex;
    flex-direction: column;
    transition: all 0.3s ease;
}

.tour-card-vip:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 36px rgba(18, 103, 130, 0.12);
    border-color: #17BEBB;
}

.tour-img-wrap {
    position: relative;
    height: 210px;
    overflow: hidden;
}

.tour-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.tour-card-vip:hover .tour-img {
    transform: scale(1.05);
}

.tour-badge {
    position: absolute;
    top: 12px;
    left: 12px;
    font-size: 11.5px;
    font-weight: 800;
    padding: 4px 12px;
    border-radius: 20px;
    backdrop-filter: blur(8px);
}

.badge-bestseller {
    background: #FFB454;
    color: #17324D;
}

.tour-days-tag {
    position: absolute;
    bottom: 12px;
    right: 12px;
    background: rgba(23, 50, 77, 0.85);
    color: #FFFFFF;
    font-size: 12px;
    font-weight: 800;
    padding: 3px 10px;
    border-radius: 12px;
    backdrop-filter: blur(8px);
}

.tour-info-body {
    padding: 22px;
    display: flex;
    flex-direction: column;
    flex: 1;
}

.tour-booking-counter {
    display: inline-flex;
    align-items: center;
    background: #E8F8F5;
    color: #0E7060;
    font-size: 11.5px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 8px;
    margin-bottom: 10px;
    width: fit-content;
}

.tour-title {
    font-size: 16.5px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 12px;
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.tour-features-list {
    list-style: none;
    padding: 0;
    margin: 0 0 20px 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13px;
    color: #5F7A91;
    flex: 1;
}

.tour-features-list li {
    display: flex;
    align-items: flex-start;
}

.tour-features-list li span {
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.tour-footer-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 16px;
    border-top: 1px solid #E3EFF4;
}

.tour-pricing .old-price {
    font-size: 12px;
    color: #A0B3C2;
    text-decoration: line-through;
    display: block;
}

.tour-pricing .sale-price {
    font-size: 19px;
    font-weight: 900;
    color: #126782;
    line-height: 1.1;
}

.tour-pricing .unit {
    font-size: 11.5px;
    font-weight: 600;
    color: #5F7A91;
}

.btn-book-tour {
    padding: 8px 18px;
    border-radius: 20px;
    font-size: 13.5px;
    font-weight: 700;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    transition: all 0.2s ease;
}

.btn-pink {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
}

.btn-pink:hover {
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    color: #FFFFFF;
    transform: translateY(-2px);
}

/* ==========================================================================
   6. VIDEO BANNER
   ========================================================================== */
.section-video-banner {
    padding: 70px 0;
    background: #17324D;
    color: #FFFFFF;
}

.video-card-banner {
    position: relative;
    background: radial-gradient(circle at 10% 20%, #1a3c5d 0%, #17324D 70%, #0F2337 100%);
    border-radius: 24px;
    padding: 40px;
    border: 1px solid rgba(23, 190, 187, 0.3);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
}

.video-tag-pill {
    display: inline-flex;
    align-items: center;
    background: rgba(23, 190, 187, 0.2);
    border: 1px solid #17BEBB;
    color: #17BEBB;
    font-size: 11.5px;
    font-weight: 800;
    padding: 4px 14px;
    border-radius: 20px;
    letter-spacing: 0.8px;
    margin-bottom: 14px;
}

.video-banner-title {
    font-size: 34px;
    font-weight: 900;
    line-height: 1.2;
    color: #FFFFFF;
    margin-bottom: 14px;
}

.highlight-video-gradient {
    background: linear-gradient(135deg, #17BEBB 0%, #F5FAFC 50%, #FFB454 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.video-banner-desc {
    font-size: 14.5px;
    line-height: 1.6;
    color: rgba(245, 250, 252, 0.85);
    margin-bottom: 24px;
}

.video-highlights-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 28px;
}

.video-highlight-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
}

.highlight-icon {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: rgba(23, 190, 187, 0.2);
    color: #17BEBB;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
    margin-top: 2px;
}

.highlight-text {
    font-size: 13px;
    line-height: 1.5;
    color: rgba(245, 250, 252, 0.88);
}

.highlight-text strong {
    color: #FFFFFF;
}

.video-banner-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
}

.btn-video-primary {
    display: inline-flex;
    align-items: center;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    font-size: 14px;
    font-weight: 700;
    padding: 11px 22px;
    border-radius: 30px;
    text-decoration: none;
    transition: all 0.25s ease;
    box-shadow: 0 4px 16px rgba(18, 103, 130, 0.45);
}

.btn-video-primary:hover {
    background: linear-gradient(135deg, #FFB454 0%, #FFA229 100%);
    color: #17324D;
    transform: translateY(-2px);
}

.btn-video-secondary {
    display: inline-flex;
    align-items: center;
    background: rgba(245, 250, 252, 0.12);
    border: 1px solid rgba(245, 250, 252, 0.28);
    color: #F5FAFC;
    font-size: 14px;
    font-weight: 700;
    padding: 11px 22px;
    border-radius: 30px;
    text-decoration: none;
    transition: all 0.25s ease;
    backdrop-filter: blur(6px);
}

.btn-video-secondary:hover {
    background: rgba(23, 190, 187, 0.24);
    border-color: #17BEBB;
    color: #FFFFFF;
    transform: translateY(-2px);
}

.video-player-wrapper {
    position: relative;
    border-radius: 24px;
    padding: 8px;
    background: linear-gradient(135deg, rgba(23, 190, 187, 0.55), rgba(255, 180, 84, 0.45));
    box-shadow: 0 20px 50px rgba(23, 50, 77, 0.45);
}

.video-player-frame {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    border-radius: 16px;
    overflow: hidden;
    background: #17324D;
}

.youtube-iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
    display: block;
}

.video-player-caption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 14px 6px 14px;
    gap: 12px;
    flex-wrap: wrap;
}

.video-badge-live {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11.5px;
    font-weight: 800;
    letter-spacing: 0.8px;
    color: #F5FAFC;
}

.video-badge-live .live-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #FFB454;
    box-shadow: 0 0 10px #FFB454;
    animation: livePulse 2s infinite ease-in-out;
}

@keyframes livePulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.3); opacity: 0.6; }
}

.video-source-link {
    display: inline-flex;
    align-items: center;
    font-size: 12px;
    font-weight: 700;
    color: #F5FAFC;
    text-decoration: none;
    transition: color 0.2s ease;
}

.video-source-link:hover {
    color: #FFB454;
    text-decoration: underline;
}

/* ==========================================================================
   7. TESTIMONIALS SECTION (ĐÁNH GIÁ THỰC TẾ - MARQUEE 2 CHIỀU ĐỐI XỨNG)
   ========================================================================== */
.section-testimonials {
    padding: 80px 0 85px 0;
    background: #FFFFFF;
    overflow: hidden;
}

.section-header-center {
    text-align: center;
    max-width: 720px;
    margin: 0 auto 36px auto;
}

.reviews-marquee-section {
    width: 100%;
    overflow: hidden;
    position: relative;
    padding: 10px 0;
    contain: layout style;
}

.marquee-row-wrapper {
    width: 100%;
    overflow: hidden;
    display: flex;
    position: relative;
    padding: 8px 0;
}

.marquee-track {
    display: flex;
    gap: 24px;
    width: max-content;
    will-change: transform;
    backface-visibility: hidden;
}

/* Rê chuột để dừng đọc bất cứ đánh giá nào */
.marquee-row-wrapper:hover .marquee-track {
    animation-play-state: paused !important;
}

/* Hàng trên: Chạy từ Trái sang Phải (LTR) - thời lượng tính động theo số thẻ để giữ vận tốc cố định ~28px/s */
.marquee-track-ltr {
    animation-name: marquee-scroll-ltr;
    animation-duration: 120s;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
}

/* Hàng dưới: Chạy từ Phải sang Trái (RTL - Chiều ngược lại) */
.marquee-track-rtl {
    animation-name: marquee-scroll-rtl;
    animation-duration: 120s;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
}

@keyframes marquee-scroll-ltr {
    0% {
        transform: translate3d(-50%, 0, 0);
    }
    100% {
        transform: translate3d(0, 0, 0);
    }
}

@keyframes marquee-scroll-rtl {
    0% {
        transform: translate3d(0, 0, 0);
    }
    100% {
        transform: translate3d(-50%, 0, 0);
    }
}

/* Card Đánh Giá Chuẩn Form Ảnh User Gửi (media_1794571616383_57ced115) */
.marquee-review-card {
    width: 380px;
    min-width: 380px;
    max-width: 380px;
    background: #FFFFFF;
    border: 1.5px solid #E2EEF5;
    border-radius: 24px;
    padding: 26px 26px 22px 26px;
    box-shadow: 0 4px 12px rgba(23, 50, 77, 0.04);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    cursor: default;
    user-select: none;
    flex-shrink: 0;
    contain: layout style;
}

.marquee-review-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(18, 103, 130, 0.12);
    border-color: #17BEBB;
}

.review-stars-row {
    color: #FFB454;
    font-size: 19px;
    margin-bottom: 14px;
    display: flex;
    gap: 3px;
}

.review-quote-text {
    font-size: 14px;
    line-height: 1.65;
    color: #4A637B;
    margin-bottom: 20px;
    font-style: italic;
    min-height: 70px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.review-author-row {
    display: flex;
    align-items: center;
    gap: 13px;
    padding-top: 14px;
    border-top: 1px dashed #EBF2F7;
}

.author-avatar-wrap {
    width: 44px;
    height: 44px;
    min-width: 44px;
    border-radius: 50%;
    overflow: hidden;
    background: #E7F5F9;
    border: 1.5px solid #D2E5EE;
    display: flex;
    align-items: center;
    justify-content: center;
}

.author-avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.author-avatar-fallback {
    font-size: 14px;
    font-weight: 800;
    color: #126782;
}

.author-meta-info {
    overflow: hidden;
    flex: 1;
}

.author-name {
    font-size: 15px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 2px;
    line-height: 1.3;
}

.author-location {
    font-size: 12px;
    color: #6B869B;
    display: block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* ==========================================================================
   8. AUTO SLIDER HÌNH ẢNH ĐÀ NẴNG (100% CHIỀU RỘNG CHẠM VIỀN ĐÚNG YÊU CẦU)
   ========================================================================== */
.section-edge-slider {
    padding: 60px 0 0 0;
    background: #F5FAFC;
    overflow: hidden;
}

/* 100% Edge-to-edge container chạm cả 2 mép màn hình */
.pure-edge-slider {
    width: 100vw;
    position: relative;
    left: 50%;
    right: 50%;
    margin-left: -50vw;
    margin-right: -50vw;
    background: #17324D;
    box-shadow: 0 -4px 30px rgba(0, 0, 0, 0.08);
}

.slider-viewport-full {
    position: relative;
    width: 100%;
    height: 540px;
    overflow: hidden;
    background: #17324D;
}

.slider-track-full {
    display: flex;
    width: 100%;
    height: 100%;
    transition: transform 0.65s cubic-bezier(0.25, 1, 0.5, 1);
}

.slider-slide-full {
    flex: 0 0 100%;
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #17324D;
    overflow: hidden;
}

.slide-full-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
    user-select: none;
    -webkit-user-drag: none;
    transition: transform 0.8s ease;
}

.pure-edge-slider:hover .slide-full-img {
    transform: scale(1.03);
}

/* Overlay gradient và thông tin địa điểm thật dưới chân slide */
.slide-full-caption {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 70px 40px 30px 40px;
    background: linear-gradient(180deg, transparent 0%, rgba(23, 50, 77, 0.8) 60%, rgba(15, 35, 55, 0.98) 100%);
    color: #FFFFFF;
    display: flex;
    align-items: flex-end;
}

.caption-content {
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
}

.caption-tag {
    display: inline-flex;
    align-items: center;
    background: rgba(23, 190, 187, 0.25);
    border: 1px solid #17BEBB;
    color: #17BEBB;
    font-size: 12px;
    font-weight: 700;
    padding: 4px 12px;
    border-radius: 20px;
    margin-bottom: 8px;
    backdrop-filter: blur(8px);
}

.caption-name {
    font-size: 28px;
    font-weight: 900;
    color: #FFFFFF;
    margin-bottom: 8px;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.caption-price-pill {
    font-size: 13px;
    color: #FFB454;
}

.caption-price-pill strong {
    color: #FFFFFF;
    font-size: 14.5px;
}

/* Nav Controls Prev / Next */
.edge-nav-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: rgba(245, 250, 252, 0.85);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.95);
    color: #17324D;
    font-size: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 5;
    box-shadow: 0 6px 20px rgba(23, 50, 77, 0.35);
    transition: all 0.25s ease;
    opacity: 0;
}

.pure-edge-slider:hover .edge-nav-btn {
    opacity: 1;
}

.edge-nav-btn.prev-btn {
    left: 24px;
}

.edge-nav-btn.next-btn {
    right: 24px;
}

.edge-nav-btn:hover {
    background: #126782;
    color: #FFFFFF;
    border-color: #17BEBB;
    transform: translateY(-50%) scale(1.08);
}

/* Indicator Dots */
.edge-dots-container {
    position: absolute;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 8px;
    z-index: 5;
    background: rgba(23, 50, 77, 0.65);
    backdrop-filter: blur(8px);
    padding: 6px 16px;
    border-radius: 20px;
    border: 1px solid rgba(245, 250, 252, 0.25);
}

.edge-slider-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: rgba(245, 250, 252, 0.5);
    border: none;
    padding: 0;
    cursor: pointer;
    transition: all 0.3s ease;
}

.edge-slider-dot.active {
    width: 28px;
    border-radius: 10px;
    background: #FFB454;
    box-shadow: 0 0 10px rgba(255, 180, 84, 0.8);
}

/* ==========================================================================
   9. FOOTER
   ========================================================================== */
.landing-footer-vip {
    background: linear-gradient(180deg, #17324D 0%, #10253A 100%);
    color: rgba(245, 250, 252, 0.76);
    padding: 60px 0 30px 0;
    border-top: 3px solid #17BEBB;
}

.footer-brand-logo {
    display: flex;
    align-items: center;
    gap: 12px;
}

.footer-brand-title {
    font-size: 19px;
    font-weight: 800;
    color: #FFFFFF;
}

.footer-about-text {
    font-size: 13.5px;
    line-height: 1.65;
    color: rgba(245, 250, 252, 0.76);
    margin-bottom: 20px;
}

.footer-heading {
    font-size: 13px;
    font-weight: 800;
    color: #FFFFFF;
    letter-spacing: 0.8px;
    margin-bottom: 18px;
    text-transform: uppercase;
}

.footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.footer-links a {
    font-size: 13.5px;
    color: rgba(245, 250, 252, 0.74);
    text-decoration: none;
    transition: color 0.2s ease;
}

.footer-links a:hover {
    color: #17BEBB;
}

.hotline-box {
    margin-bottom: 14px;
}

.hotline-label {
    display: block;
    font-size: 11.5px;
    color: rgba(245, 250, 252, 0.72);
    margin-bottom: 4px;
}

.hotline-number {
    font-size: 20px;
    font-weight: 900;
    color: #FFB454;
    text-decoration: none;
    letter-spacing: 0.5px;
}

.hotline-number:hover {
    color: #17BEBB;
}

.footer-contact-small {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12.5px;
}

.contact-line {
    display: flex;
    align-items: center;
    color: rgba(245, 250, 252, 0.84);
}

.footer-bottom-flex {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 30px;
    border-top: 1px solid rgba(245, 250, 252, 0.14);
    margin-top: 20px;
    font-size: 12.5px;
    flex-wrap: wrap;
    gap: 12px;
}

.footer-copyright {
    color: rgba(245, 250, 252, 0.72);
}

.footer-copyright strong {
    color: #FFFFFF;
}

.footer-legal-links {
    display: flex;
    align-items: center;
    gap: 8px;
}

.footer-legal-links a {
    color: rgba(245, 250, 252, 0.74);
    text-decoration: none;
}

.footer-legal-links a:hover {
    color: #17BEBB;
}

.dot-sep {
    color: rgba(245, 250, 252, 0.4);
}

/* Modal styling */
.ai-loader-pulse {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: #E7F5F9;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    animation: pulseGlow 1.5s infinite;
}

@keyframes pulseGlow {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0.45); }
    70% { transform: scale(1.05); box-shadow: 0 0 0 14px rgba(23, 190, 187, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(23, 190, 187, 0); }
}

.btn-pink-solid {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    border: none;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.38);
}

.btn-pink-solid:disabled {
    background: #CFE3EC;
    color: #5F7A91;
    box-shadow: none;
}

/* ==========================================================================
   RESPONSIVE DESIGN (MOBILE & TABLET)
   ========================================================================== */
@media (max-width: 991.98px) {
    .landing-header-bar {
        height: 62px;
    }

    .landing-nav-container {
        padding: 0 16px;
    }

    .brand-name {
        font-size: 14px;
    }

    .brand-sub {
        font-size: 9.5px;
    }

    .brand-icon-box {
        width: 34px;
        height: 34px;
        font-size: 17px;
    }

    .btn-create-itinerary-header {
        display: none;
    }

    .hero-poster-title {
        font-size: 32px;
    }

    .hero-capsule-bar {
        flex-direction: column;
        border-radius: 24px;
        padding: 16px;
        gap: 12px;
    }

    .capsule-divider {
        display: none;
    }

    .capsule-field {
        width: 100%;
    }

    .btn-capsule-search {
        width: 100%;
        border-radius: 30px;
        height: 44px;
        margin-left: 0;
    }

    .hero-stats-center-row {
        gap: 18px;
        padding: 10px 24px;
    }

    .stat-pill .stat-num {
        font-size: 18px;
    }

    .stat-pill .stat-lbl {
        font-size: 10px;
    }

    .dest-showcase-title {
        font-size: 24px;
    }

    .dest-showcase-desc {
        font-size: 14px;
    }

    .dest-showcase-info {
        padding: 10px 0 0 0;
    }

    .slider-viewport-full {
        height: 320px;
    }

    .caption-name {
        font-size: 20px;
    }

    .slide-full-caption {
        padding: 40px 20px 20px 20px;
    }

    .edge-nav-btn {
        width: 40px;
        height: 40px;
        font-size: 22px;
        opacity: 1;
    }

    .edge-nav-btn.prev-btn { left: 10px; }
    .edge-nav-btn.next-btn { right: 10px; }
}
</style>
