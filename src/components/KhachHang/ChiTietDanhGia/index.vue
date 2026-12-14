<template>
    <div class="poi-detail-review-page">
        <!-- 1. BREADCRUMBS & TOP BAR ACTIONS -->
        <div class="top-nav-bar-flex">
            <nav class="poi-breadcrumbs" aria-label="breadcrumb">
                <router-link to="/client/kham-pha-dia-diem" class="crumb-link">
                    <i class="bx bx-compass me-1 text-pink"></i> Khám phá địa điểm
                </router-link>
                <i class="bx bx-chevron-right crumb-sep"></i>
                <span class="crumb-link">{{ duLieuDiaDiem ? (duLieuDiaDiem.ten_huyen || 'Đà Nẵng') : 'Đà Nẵng' }}</span>
                <i class="bx bx-chevron-right crumb-sep"></i>
                <span class="crumb-active">{{ duLieuDiaDiem ? duLieuDiaDiem.ten_dia_diem : 'Đang tải...' }}</span>
            </nav>

            <div class="top-actions-group">
                <button type="button" class="btn-top-outline" @click="chiaSeDiaDiem">
                    <i class="bx bx-share-alt me-1 font-16"></i>
                    <span>Chia sẻ</span>
                </button>
                <button 
                    type="button" 
                    class="btn-top-favorite" 
                    :class="{ active: daYeuThich }"
                    @click="batTatYeuThich"
                >
                    <i class="bx" :class="daYeuThich ? 'bxs-heart text-pink' : 'bx-heart'"></i>
                    <span>{{ daYeuThich ? 'Đã lưu yêu thích' : 'Lưu yêu thích' }}</span>
                </button>
                <router-link :to="{ path: '/client/lich-trinh-toi-uu', query: { pois: idDiaDiem } }" class="btn-top-add-planner">
                    <i class="bx bx-sparkles me-1 font-16"></i>
                    <span>+ Lịch Trình AI Nổi Bật</span>
                </router-link>
            </div>
        </div>

        <!-- 2. PHOTO GALLERY (HERO GALLERY GRID) -->
        <div class="hero-gallery-grid">
            <!-- Big Hero Image (Left ~60%) -->
            <div class="gallery-hero-card">
                <img 
                    :src="anhChinhDangXem || anhDaiDienChinh" 
                    :alt="duLieuDiaDiem ? duLieuDiaDiem.ten_dia_diem : 'Địa điểm Đà Nẵng'" 
                    class="gallery-hero-img" 
                />
                <div class="gallery-badges-top">
                    <span class="badge-gallery-symbol">
                        <i class="bx bxs-star me-1"></i> {{ duLieuDiaDiem ? (duLieuDiaDiem.ten_danh_muc || 'Điểm đến nổi bật') : 'Điểm đến nổi bật' }}
                    </span>
                    <div class="d-flex align-items-center gap-2">
                        <span class="badge-gallery-node">
                            {{ duLieuDiaDiem && duLieuDiaDiem.osm_id ? ('OpenFreeMap: ' + duLieuDiaDiem.osm_id) : ('POI #' + idDiaDiem) }}
                        </span>
                        <button type="button" class="btn-expand-hero" @click="moHopAnhTheoDuongDan(anhChinhDangXem || anhDaiDienChinh)" title="Xem ảnh lớn toàn màn hình">
                            <i class="bx bx-expand-alt"></i> Phóng to
                        </button>
                    </div>
                </div>

                <!-- Dải thumbnail các góc ảnh của chính địa điểm này -->
                <div class="hero-sub-thumbs-row" v-if="thuVienAnhDiaDiem && thuVienAnhDiaDiem.length > 1">
                    <div 
                        v-for="(anhMuc, chiSoAnh) in thuVienAnhDiaDiem.slice(0, 4)" 
                        :key="chiSoAnh" 
                        class="hero-mini-thumb"
                        :class="{ active: (anhChinhDangXem || anhDaiDienChinh) === anhMuc.url }"
                        @click.stop="anhChinhDangXem = anhMuc.url"
                        :title="anhMuc.title"
                    >
                        <img :src="anhMuc.url" :alt="anhMuc.title" />
                        <span class="mini-thumb-tag">{{ anhMuc.tag }}</span>
                    </div>
                </div>

                <div class="gallery-hero-caption">
                    <span class="caption-kicker">ĐIỂM NHẤN ĐỊA PHƯƠNG</span>
                    <h2 class="caption-title">{{ duLieuDiaDiem ? duLieuDiaDiem.ten_dia_diem : 'Đang tải thông tin địa điểm...' }}</h2>
                </div>
            </div>

            <!-- Right: Nearby POIs Cards with Real Photos (~40%) -->
            <div class="gallery-side-container">
                <div class="gallery-side-header">
                    <div class="side-header-left">
                        <i class="bx bx-compass text-pink"></i>
                        <span>ĐỊA ĐIỂM LÂN CẬN (GẦN NHẤT)</span>
                    </div>
                    <span class="badge-nearby-count">{{ diaDiemLanCan.length }} điểm</span>
                </div>

                <div class="gallery-side-stack">
                    <div 
                        class="gallery-sub-card nearby-poi-card" 
                        v-for="(diemLanCan, chiSo) in danhSachLanCanBenPhai" 
                        :key="diemLanCan.ma_dia_diem || chiSo"
                    >
                        <img 
                            :src="diemLanCan.hinh_anh" 
                            :alt="diemLanCan.ten_dia_diem" 
                            class="gallery-sub-img"
                        />
                        <div class="gallery-sub-overlay">
                            <div class="sub-overlay-top">
                                <span class="sub-overlay-kicker">
                                    <i class="bx bx-walk me-1"></i> CÁCH {{ diemLanCan.distance_km }} KM • ~{{ diemLanCan.duration_min }} PHÚT
                                </span>
                            </div>
                            <h4 class="sub-overlay-title text-truncate">{{ diemLanCan.ten_dia_diem }}</h4>
                            <div class="sub-card-actions">
                                <button type="button" class="btn-sub-view-photo" @click.stop="moHopAnhDiemLanCan(diemLanCan)">
                                    <i class="bx bx-images me-1"></i> Xem ảnh
                                </button>
                                <button type="button" class="btn-sub-view-detail" @click.stop="chuyenDiaDiem(diemLanCan.ma_dia_diem)">
                                    <span>Chi tiết</span> <i class="bx bx-right-arrow-alt ms-1"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Bar: Xem toàn bộ ảnh của Địa điểm & Điểm lân cận -->
                    <div class="gallery-all-photos-bar">
                        <button type="button" class="btn-view-all-photos-bar" @click="moTatCaAnh">
                            <i class="bx bx-images font-18 me-1"></i>
                            <span>Thư viện toàn bộ hình ảnh ({{ tatCaHinhAnh.length }} ảnh)</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. MAIN CONTENT: 2-COLUMN LAYOUT -->
        <div class="row g-4 mt-1">
            <!-- LEFT COLUMN: PRIMARY DETAILS, HISTORY & USER REVIEWS -->
            <div class="col-12 col-xl-8">
                <!-- POI PRIMARY INFO CARD -->
                <div class="poi-main-info-card">
                    <div class="poi-header-row">
                        <div class="poi-tags-entity">
                            <span class="badge-entity">THỰC THỂ: DIA_DIEM #{{ idDiaDiem }}</span>
                            <span class="badge-heritage">
                                <i class="bx bx-landmark me-1"></i> {{ duLieuDiaDiem ? (duLieuDiaDiem.ten_danh_muc || 'Điểm đến Đà Nẵng') : 'Đà Nẵng' }}
                            </span>
                        </div>

                        <div class="poi-rating-summary-box">
                            <div class="rating-number">
                                <i class="bx bxs-star star-pink"></i>
                                <span>{{ diemTrungBinh }}</span>
                                <span class="rating-max">/ 5.0</span>
                            </div>
                            <span class="reviews-count-text">{{ tongSoDanhGia }} đánh giá du khách</span>
                        </div>
                    </div>

                    <h1 class="poi-headline-title">{{ duLieuDiaDiem ? duLieuDiaDiem.ten_dia_diem : 'Đang tải địa điểm...' }}</h1>

                    <!-- Tags Row -->
                    <div class="poi-hashtags-list">
                        <span v-for="(the, chiSoThe) in theDiaDiem" :key="chiSoThe" class="poi-hash-pill" :class="{ 'pill-pink-outline': chiSoThe === theDiaDiem.length - 1 }">
                            {{ the }}
                        </span>
                    </div>

                    <!-- 4 Metric Info Boxes -->
                    <div class="poi-metrics-grid">
                        <div class="metric-card-box">
                            <span class="metric-label">Giờ mở cửa:</span>
                            <div class="metric-main-val">{{ chuoiGioMoCua }}</div>
                            <span class="metric-badge-status badge-open">
                                <span class="dot-green"></span> Đang hoạt động
                            </span>
                        </div>

                        <div class="metric-card-box">
                            <span class="metric-label">Giá tham khảo:</span>
                            <div class="metric-main-val text-pink">{{ chuoiGiaVe }}</div>
                            <span class="metric-sub-note">Cập nhật theo niêm yết</span>
                        </div>

                        <div class="metric-card-box">
                            <span class="metric-label">Thời lượng lý tưởng:</span>
                            <div class="metric-main-val text-purple">{{ duLieuDiaDiem ? (duLieuDiaDiem.thoi_luong_tham_quan || 90) : 90 }} phút</div>
                            <span class="metric-sub-note">Đủ tham quan trọn vẹn</span>
                        </div>

                        <div class="metric-card-box">
                            <span class="metric-label">Tọa độ GPS:</span>
                            <div class="metric-main-val text-cyan">{{ duLieuDiaDiem ? Number(duLieuDiaDiem.vi_do || 16.06).toFixed(4) : '16.0612' }}° N</div>
                            <span class="metric-sub-note">{{ duLieuDiaDiem ? Number(duLieuDiaDiem.kinh_do || 108.22).toFixed(4) : '108.2278' }}° E</span>
                        </div>
                    </div>

                    <!-- Official Address Strip -->
                    <div class="official-address-strip">
                        <div class="address-text-left">
                            <i class="bx bx-map-pin text-pink me-2 font-18"></i>
                            <span><strong>Địa chỉ chính thức:</strong> {{ diaChiChinhThuc }}</span>
                        </div>
                        <button type="button" class="btn-copy-address" @click="saoChepDiaChi">
                            <i class="bx bx-copy me-1"></i> Sao chép
                        </button>
                    </div>
                </div>

                <!-- GIỚI THIỆU & DẤU ẤN LỊCH SỬ CARD -->
                <div class="poi-history-card">
                    <div class="section-title-accent">
                        <span class="accent-bar-pink"></span>
                        <h3 class="section-heading-text">Giới Thiệu &amp; Thông Tin Điểm Đến</h3>
                    </div>

                    <div class="history-content-paragraphs">
                        <p>
                            {{ duLieuDiaDiem && duLieuDiaDiem.mo_ta ? duLieuDiaDiem.mo_ta : 'Điểm đến hấp dẫn tại thành phố Đà Nẵng, được cộng đồng du khách đánh giá cao về cảnh quan và trải nghiệm văn hóa địa phương.' }}
                        </p>
                    </div>

                    <!-- Alert: Lưu ý quan trọng từ Thổ Địa & AI Optimizer -->
                    <div class="local-advice-alert-box">
                        <div class="alert-title-header">
                            <i class="bx bx-bolt-circle text-pink font-20 me-1"></i>
                            <span>LƯU Ý THAM QUAN &amp; GỢI Ý AI OPTIMIZER</span>
                        </div>

                        <div class="advice-tips-grid">
                            <div class="tip-column-card">
                                <div class="tip-icon-header">
                                    <i class="bx bx-time-five text-pink"></i>
                                    <strong>Khung giờ hoạt động</strong>
                                </div>
                                <p class="tip-desc-text">
                                    Mở cửa từ {{ chuoiGioMoCua }}. Nên sắp xếp thời lượng khoảng {{ duLieuDiaDiem ? (duLieuDiaDiem.thoi_luong_tham_quan || 90) : 90 }} phút.
                                </p>
                            </div>

                            <div class="tip-column-card">
                                <div class="tip-icon-header">
                                    <i class="bx bx-shield-quarter text-purple"></i>
                                    <strong>An toàn &amp; Quy định</strong>
                                </div>
                                <p class="tip-desc-text">
                                    Tuân thủ biển chỉ dẫn tại điểm tham quan, giữ gìn vệ sinh môi trường chung.
                                </p>
                            </div>

                            <div class="tip-column-card">
                                <div class="tip-icon-header">
                                    <i class="bx bx-sun text-warning"></i>
                                    <strong>Thời điểm lý tưởng</strong>
                                </div>
                                <p class="tip-desc-text">
                                    Kết hợp trong lịch trình AI Optimizer để tối ưu lộ trình di chuyển OpenFreeMap ít kẹt xe nhất.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ĐÁNH GIÁ & TRẢI NGHIỆM THỰC TẾ CARD -->
                <div class="poi-reviews-card">
                    <div class="reviews-header-flex">
                        <div>
                            <div class="section-title-accent">
                                <span class="accent-bar-pink"></span>
                                <h3 class="section-heading-text">Đánh Giá &amp; Trải Nghiệm Thực Tế</h3>
                            </div>
                            <p class="reviews-sub-note">Cộng đồng du khách và cư dân địa phương chia sẻ cảm nhận chân thực nhất.</p>
                        </div>
                    </div>

                    <!-- Rating Distribution Box -->
                    <div class="rating-distribution-bar">
                        <div class="score-display-box">
                            <div class="score-huge">{{ diemTrungBinh }}</div>
                            <div class="stars-gold-row">
                                <i class="bx bxs-star" v-for="sao in 5" :key="sao"></i>
                            </div>
                            <span class="total-reviews-sub">{{ tongSoDanhGia }} lượt đánh giá</span>
                        </div>

                        <div class="distribution-bars-group">
                            <div class="bar-line-item">
                                <span class="bar-label">5 sao</span>
                                <div class="progress-track">
                                    <div class="progress-fill fill-pink" :style="{ width: phanBoSoSao.star5 + '%' }"></div>
                                </div>
                                <span class="bar-pct">{{ phanBoSoSao.star5 }}%</span>
                            </div>
                            <div class="bar-line-item">
                                <span class="bar-label">4 sao</span>
                                <div class="progress-track">
                                    <div class="progress-fill fill-purple" :style="{ width: phanBoSoSao.star4 + '%' }"></div>
                                </div>
                                <span class="bar-pct">{{ phanBoSoSao.star4 }}%</span>
                            </div>
                            <div class="bar-line-item">
                                <span class="bar-label">1-3 sao</span>
                                <div class="progress-track">
                                    <div class="progress-fill fill-gray" :style="{ width: phanBoSoSao.star_low + '%' }"></div>
                                </div>
                                <span class="bar-pct">{{ phanBoSoSao.star_low }}%</span>
                            </div>
                        </div>

                        <div class="write-review-cta-box">
                            <button type="button" class="btn-write-review" @click="moModalVietDanhGia">
                                <i class="bx bx-pencil me-1 font-18"></i>
                                <span>Viết Đánh Giá</span>
                            </button>
                        </div>
                    </div>

                    <!-- Reviews List -->
                    <div v-if="danhSachDanhGia.length === 0" class="text-center py-4 text-muted small">
                        Chưa có đánh giá nào cho địa điểm này. Hãy là người đầu tiên chia sẻ trải nghiệm!
                    </div>
                    <div v-else class="user-reviews-stream">
                        <div class="user-review-item" v-for="danhGia in danhSachDanhGiaHienThi" :key="danhGia.ma_danh_gia">
                            <div class="reviewer-header">
                                <div class="reviewer-avatar-wrap">
                                    <img
                                        v-if="danhGia.anh_dai_dien"
                                        :src="danhGia.anh_dai_dien"
                                        :alt="danhGia.ho_va_ten"
                                        class="reviewer-avatar-img"
                                        @error="xuLyLoiAnhDaiDien(danhGia)"
                                    />
                                    <div v-else class="reviewer-avatar circle-pink">{{ layChuCaiDau(danhGia.ho_va_ten) }}</div>
                                </div>
                                <div class="reviewer-info">
                                    <div class="name-badge-row">
                                        <h5 class="reviewer-name">{{ danhGia.ho_va_ten }}</h5>
                                        <span class="badge-verified-visit">
                                            <i class="bx bx-check-circle me-1"></i> Du khách xác thực
                                        </span>
                                    </div>
                                    <span class="review-date-origin">{{ danhGia.nguon || 'Đà Nẵng' }} · Đánh giá ngày {{ danhGia.ngay }}</span>
                                </div>
                                <div class="review-stars-rated">
                                    <i v-for="sao in 5" :key="sao" class="bx" :class="sao <= danhGia.so_sao ? 'bxs-star' : 'bx-star'"></i>
                                </div>
                            </div>

                            <p class="review-comment-text">
                                "{{ danhGia.noi_dung }}"
                            </p>

                            <div class="review-footer-interactions">
                                <button type="button" class="btn-review-like" @click="thichDanhGia(danhGia.ma_danh_gia)">
                                    <i class="bx bx-like me-1"></i> Hữu ích
                                </button>
                                <button type="button" class="btn-review-reply" @click="phanHoiDanhGia(danhGia.ma_danh_gia)">
                                    <i class="bx bx-message-rounded-dots me-1"></i> Phản hồi
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- See More Button -->
                    <div class="load-more-reviews-center" v-if="danhSachDanhGia.length > gioiHanDanhGia">
                        <button type="button" class="btn-more-reviews" @click="xemThemDanhGia">
                            <span>Xem thêm {{ danhSachDanhGia.length - gioiHanDanhGia }} đánh giá khác</span>
                            <i class="bx bx-chevron-down ms-1"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- RIGHT COLUMN: ROUTE CONNECTIONS & VALHALLA LIVE MAP -->
            <div class="col-12 col-xl-4">
                <div class="sticky-route-sidebar">
                    <!-- 1. KẾT NỐI TUYẾN ĐƯỜNG CARD -->
                    <div class="route-connector-card">
                        <div class="connector-header-flex">
                            <div class="connector-title-wrap">
                                <i class="bx bx-navigation text-pink me-1"></i>
                                <h4 class="connector-heading">Kết Nối Tuyến Đường</h4>
                            </div>
                            <span class="valhalla-engine-pill">OpenFreeMap</span>
                        </div>

                        <!-- Distance Highlight Card -->
                        <div class="route-distance-highlight">
                            <div class="from-location-label">
                                <span>Khu vực tọa lạc:</span>
                                <strong class="text-pink">{{ duLieuDiaDiem ? (duLieuDiaDiem.ten_huyen || 'Đà Nẵng') : 'Đà Nẵng' }}</strong>
                            </div>
                            <div class="distance-metric-row">
                                <span class="distance-val">{{ diaDiemLanCan[0] ? diaDiemLanCan[0].distance_km : '3.5' }} km</span>
                                <span class="drive-time-pill">~{{ diaDiemLanCan[0] ? diaDiemLanCan[0].duration_min : '8' }} phút đến điểm kế tiếp</span>
                            </div>
                            <p class="route-safety-note">
                                Khoảng cách tính tự động từ tọa độ GPS thực tế trên bản đồ Đà Nẵng.
                            </p>
                        </div>

                        <!-- Next Waypoints Section -->
                        <div class="next-waypoints-box">
                            <div class="waypoints-header">
                                <span class="wp-title">ĐIỂM NỐI LÂN CẬN GẦN NHẤT</span>
                                <span class="wp-sub">theo ma_tran_khoang_cach</span>
                            </div>

                            <div class="waypoints-list">
                                <div
                                    v-for="(diemKe, chiSoDiem) in diaDiemLanCan"
                                    :key="diemKe.ma_dia_diem"
                                    class="waypoint-item cursor-pointer"
                                    @click="chuyenDiaDiem(diemKe.ma_dia_diem)"
                                >
                                    <div class="wp-thumb-wrapper" @click.stop="moHopAnhDiemLanCan(diemKe)" title="Bấm để xem ảnh phóng to">
                                        <img :src="diemKe.hinh_anh" :alt="diemKe.ten_dia_diem" class="wp-thumb-img" />
                                        <span class="wp-circle-badge">{{ chiSoDiem + 1 }}</span>
                                    </div>
                                    <div class="wp-info">
                                        <div class="wp-name">{{ diemKe.ten_dia_diem }}</div>
                                        <span class="wp-note text-truncate d-block" style="max-width: 150px;">{{ diemKe.dia_chi }}</span>
                                    </div>
                                    <div class="wp-dist">
                                        <strong>{{ diemKe.distance_km }} km</strong>
                                        <small>{{ diemKe.duration_min }} phút</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div class="route-actions-stack">
                            <button type="button" class="btn-route-action btn-find-way" @click="moBanDoOpenFreeMap">
                                <i class="bx bx-map-alt me-1 font-18"></i>
                                <span>Tìm đường đi trên Bản đồ OpenFreeMap</span>
                            </button>
                            <router-link :to="{ path: '/client/lich-trinh-toi-uu', query: { pois: idDiaDiem } }" class="btn-route-action btn-optimize-trip">
                                <i class="bx bx-calendar-star me-1 font-18"></i>
                                <span>Tối ưu vào lịch trình ngày của tôi</span>
                            </router-link>
                        </div>
                    </div>

                    <!-- 2. BẢN ĐỒ TRỰC QUAN CARD -->
                    <div class="visual-map-card">
                        <div class="map-card-header-bar">
                            <span class="map-title-text"><i class="bx bx-map me-1 text-pink"></i> Tuyến Đường OpenFreeMap &amp; Điểm Lân Cận</span>
                            <span class="map-epsg-text">OpenFreeMap</span>
                        </div>

                        <!-- Real Leaflet OpenFreeMap Container -->
                        <div class="map-preview-viewport">
                            <div id="poiDetailLeafletMap" style="width: 100%; height: 100%;"></div>
                        </div>

                        <!-- Bar tóm tắt tuyến đường -->
                        <div class="map-card-route-footer p-2 px-3 d-flex align-items-center justify-content-between font-11" style="background: #F8FAFC; border-top: 1px solid #D2E5EE;">
                            <span class="text-secondary text-truncate" style="max-width: 250px;">
                                <i class="bx bx-navigation text-primary me-1"></i>
                                Tuyến OpenFreeMap từ <strong>{{ duLieuDiaDiem ? duLieuDiaDiem.ten_dia_diem : 'Địa điểm này' }}</strong>
                            </span>
                            <span class="badge bg-light text-primary border font-10 flex-shrink-0">
                                {{ (diaDiemLanCan || []).length }} POI lân cận
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 4. BOTTOM LEGAL & COMPLIANCE BAR -->
        <div class="poi-bottom-compliance-bar">
            <div class="compliance-left">
                <i class="bx bx-shield-check text-pink me-1 font-16"></i>
                <span>Dữ liệu đồng bộ trực tiếp từ Bản đồ OpenFreeMap và Trung tâm Xúc tiến Du Lịch Đà Nẵng</span>
            </div>
            <a href="javascript:;" class="compliance-right-link" @click="baoCaoSaiLech">
                <i class="bx bx-error-circle me-1"></i> Báo cáo thông tin sai lệch về địa điểm này
            </a>
        </div>

        <!-- MODAL: VIẾT ĐÁNH GIÁ -->
        <div class="modal fade" :class="{ show: hienModalVietDanhGia }" :style="{ display: hienModalVietDanhGia ? 'block' : 'none' }" tabindex="-1" v-if="hienModalVietDanhGia">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <h5 class="modal-title fw-bold text-dark">Đánh Giá: {{ duLieuDiaDiem ? duLieuDiaDiem.ten_dia_diem : '' }}</h5>
                        <button type="button" class="btn-close" @click="hienModalVietDanhGia = false"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="text-center mb-3">
                            <div class="small text-muted mb-1">Chọn số sao hài lòng:</div>
                            <div class="fs-3 text-warning">
                                <i v-for="sao in 5" :key="sao" class="bx cursor-pointer" :class="sao <= bieuMauDanhGia.so_sao ? 'bxs-star' : 'bx-star'" @click="bieuMauDanhGia.so_sao = sao"></i>
                            </div>
                        </div>
                        <div>
                            <label class="form-label small fw-bold">Nội dung cảm nhận của bạn *</label>
                            <textarea v-model="bieuMauDanhGia.noi_dung" rows="3" class="form-control rounded-3" placeholder="Chia sẻ không gian, giá vé, thời điểm đẹp nhất..."></textarea>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-light rounded-pill px-4" @click="hienModalVietDanhGia = false">Hủy</button>
                        <button type="button" class="btn btn-write-review" @click="guiDanhGia" :disabled="dangGuiDanhGia">
                            {{ dangGuiDanhGia ? 'Đang gửi...' : 'Gửi Đánh Giá' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-backdrop fade show" v-if="hienModalVietDanhGia" @click="hienModalVietDanhGia = false"></div>

        <!-- 5. LIGHTBOX MODAL: FULLSCREEN PHOTO VIEWER -->
        <div class="lightbox-modal-backdrop" v-if="hienHopAnh" @click.self="dongHopAnh">
            <div class="lightbox-modal-content">
                <!-- Header: Title & Close -->
                <div class="lightbox-top-bar">
                    <div class="lightbox-title-info">
                        <span class="lightbox-kicker">{{ anhHopAnhHienTai ? anhHopAnhHienTai.nhanPhu : '' }}</span>
                        <h4 class="lightbox-heading">{{ anhHopAnhHienTai ? anhHopAnhHienTai.tieuDe : '' }}</h4>
                    </div>
                    <div class="lightbox-actions-top">
                        <button 
                            type="button" 
                            class="btn-lightbox-switch" 
                            v-if="anhHopAnhHienTai && !anhHopAnhHienTai.laDiemHienTai"
                            @click="chuyenDiaDiem(anhHopAnhHienTai.idDiaDiem); dongHopAnh()"
                        >
                            <i class="bx bx-log-in-circle me-1"></i> Đến trang địa điểm này
                        </button>
                        <button type="button" class="btn-lightbox-close" @click="dongHopAnh">
                            <i class="bx bx-x"></i>
                        </button>
                    </div>
                </div>

                <!-- Main Photo Viewport -->
                <div class="lightbox-image-viewport">
                    <button type="button" class="lightbox-nav-btn btn-prev" @click="anhTruocDo" :disabled="tatCaHinhAnh.length <= 1">
                        <i class="bx bx-chevron-left"></i>
                    </button>
                    
                    <div class="lightbox-main-img-box">
                        <img 
                            :src="anhHopAnhHienTai ? anhHopAnhHienTai.duongDan : ''" 
                            :alt="anhHopAnhHienTai ? anhHopAnhHienTai.tieuDe : 'Hình ảnh'" 
                            class="lightbox-main-img"
                        />
                    </div>

                    <button type="button" class="lightbox-nav-btn btn-next" @click="anhTiepTheo" :disabled="tatCaHinhAnh.length <= 1">
                        <i class="bx bx-chevron-right"></i>
                    </button>
                </div>

                <!-- Bottom Thumbnails Strip -->
                <div class="lightbox-thumbs-strip" v-if="tatCaHinhAnh.length > 1">
                    <div 
                        v-for="(anh, chiSoAnh) in tatCaHinhAnh" 
                        :key="chiSoAnh"
                        class="lightbox-thumb-item"
                        :class="{ active: viTriAnhDangXem === chiSoAnh }"
                        @click="viTriAnhDangXem = chiSoAnh"
                    >
                        <img :src="anh.duongDan" :alt="anh.tieuDe" />
                        <span class="thumb-badge-type" :class="anh.laDiemHienTai ? 'badge-current' : 'badge-nearby'">
                            {{ anh.laDiemHienTai ? 'Điểm này' : 'Lân cận' }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer, fetchValhallaDirectRoute } from '@/utils/openfreemap';

export default {
    name: 'ChiTietVaDanhGiaPOI',
    data() {
        return {
            idDiaDiem: this.$route.query.id || this.$route.query.ma_dia_diem || 'POI01',
            duLieuDiaDiem: null,
            theDiaDiem: ['#ĐàNẵng', '#KhámPhá'],
            danhSachDanhGia: [],
            diaDiemLanCan: [],
            thuVienAnhDiaDiem: [],
            anhChinhDangXem: '',
            hienHopAnh: false,
            viTriAnhDangXem: 0,
            banDoChiTiet: null,
            lopDiemBanDo: null,
            diemTrungBinh: 0,
            tongSoDanhGia: 0,
            phanBoSoSao: { star5: 0, star4: 0, star_low: 0 },
            daYeuThich: false,
            gioiHanDanhGia: 5,
            hienModalVietDanhGia: false,
            dangGuiDanhGia: false,
            bieuMauDanhGia: {
                so_sao: 5,
                noi_dung: ''
            }
        };
    },
    computed: {
        anhDaiDienChinh() {
            return (this.duLieuDiaDiem && this.duLieuDiaDiem.hinh_anh) || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1200&auto=format&fit=crop&q=85';
        },
        tenDiaDiemNgan() {
            const ten = (this.duLieuDiaDiem && this.duLieuDiaDiem.ten_dia_diem) || 'Đà Nẵng POI';
            return ten.length > 20 ? ten.substring(0, 20) + '...' : ten;
        },
        chuoiGioMoCua() {
            if (!this.duLieuDiaDiem) return '07:00 – 18:00';
            const gioMo = this.duLieuDiaDiem.gio_mo_cua ? this.duLieuDiaDiem.gio_mo_cua.substring(0, 5) : '07:00';
            const gioDong = this.duLieuDiaDiem.gio_dong_cua ? this.duLieuDiaDiem.gio_dong_cua.substring(0, 5) : '18:00';
            return `${gioMo} – ${gioDong}`;
        },
        chuoiGiaVe() {
            const gia = Number(this.duLieuDiaDiem ? this.duLieuDiaDiem.gia_tham_khao : 0);
            if (!gia || gia <= 0) return '0đ (Miễn phí)';
            return new Intl.NumberFormat('vi-VN').format(gia) + 'đ';
        },
        diaChiChinhThuc() {
            if (!this.duLieuDiaDiem) return 'TP. Đà Nẵng, Việt Nam';
            return [this.duLieuDiaDiem.dia_chi, this.duLieuDiaDiem.ten_xa, this.duLieuDiaDiem.ten_huyen, 'TP. Đà Nẵng'].filter(Boolean).join(', ');
        },
        danhSachLanCanBenPhai() {
            return (this.diaDiemLanCan || []).slice(0, 2);
        },
        tatCaHinhAnh() {
            const danhSach = [];
            // 1. Photos of current POI
            if (this.thuVienAnhDiaDiem && this.thuVienAnhDiaDiem.length > 0) {
                this.thuVienAnhDiaDiem.forEach(anh => {
                    danhSach.push({
                        duongDan: anh.url,
                        tieuDe: anh.title,
                        nhanPhu: anh.tag || 'Địa điểm hiện tại',
                        laDiemHienTai: true,
                        idDiaDiem: this.idDiaDiem
                    });
                });
            } else if (this.anhDaiDienChinh) {
                danhSach.push({
                    duongDan: this.anhDaiDienChinh,
                    tieuDe: this.duLieuDiaDiem ? this.duLieuDiaDiem.ten_dia_diem : 'Địa điểm Đà Nẵng',
                    nhanPhu: 'Ảnh chính',
                    laDiemHienTai: true,
                    idDiaDiem: this.idDiaDiem
                });
            }

            // 2. Photos of nearby POIs
            (this.diaDiemLanCan || []).forEach(diemLanCan => {
                if (diemLanCan.hinh_anh) {
                    danhSach.push({
                        duongDan: diemLanCan.hinh_anh,
                        tieuDe: diemLanCan.ten_dia_diem,
                        nhanPhu: `Địa điểm lân cận • Cách ${diemLanCan.distance_km} km`,
                        khoangCach: diemLanCan.distance_km,
                        thoiLuong: diemLanCan.duration_min,
                        diaChi: diemLanCan.dia_chi,
                        laDiemHienTai: false,
                        idDiaDiem: diemLanCan.ma_dia_diem
                    });
                }
            });

            return danhSach;
        },
        anhHopAnhHienTai() {
            if (!this.tatCaHinhAnh || this.tatCaHinhAnh.length === 0) return null;
            return this.tatCaHinhAnh[this.viTriAnhDangXem] || this.tatCaHinhAnh[0];
        },
        danhSachDanhGiaHienThi() {
            return this.danhSachDanhGia.slice(0, this.gioiHanDanhGia);
        },
        toaDoGhimNho() {
            const viDo = Number(this.duLieuDiaDiem ? this.duLieuDiaDiem.vi_do : 16.06);
            const kinhDo = Number(this.duLieuDiaDiem ? this.duLieuDiaDiem.kinh_do : 108.22);
            const x = Math.max(60, Math.min(340, Math.round(((kinhDo - 107.98) / 0.35) * 320 + 40)));
            const y = Math.max(40, Math.min(190, Math.round(((16.14 - viDo) / 0.16) * 180 + 30)));
            return { x, y };
        }
    },
    watch: {
        '$route.query.id'(idMoi) {
            if (idMoi && String(idMoi) !== String(this.idDiaDiem)) {
                this.idDiaDiem = idMoi;
                this.taiChiTietDiaDiem();
            }
        }
    },
    mounted() {
        window.addEventListener('keydown', this.xuLyPhimBam);
        window.chuyenDiaDiemToanCuc = (id) => this.chuyenDiaDiem(id);
        window.veDuongDenDiaDiemToanCuc = (viDoDich, kinhDoDich, tenDich) => this.veDuongDenDiaDiem(viDoDich, kinhDoDich, tenDich);
        this.taiChiTietDiaDiem();
    },
    beforeUnmount() {
        window.removeEventListener('keydown', this.xuLyPhimBam);
        if (window.chuyenDiaDiemToanCuc) {
            delete window.chuyenDiaDiemToanCuc;
        }
        if (window.veDuongDenDiaDiemToanCuc) {
            delete window.veDuongDenDiaDiemToanCuc;
        }
        if (this.banDoChiTiet) {
            this.banDoChiTiet.remove();
            this.banDoChiTiet = null;
        }
    },
    methods: {
        layChuCaiDau(ten) {
            return (ten || 'K').trim().charAt(0).toUpperCase();
        },
        xuLyLoiAnhDaiDien(danhGia) {
            if (danhGia) {
                danhGia.anh_dai_dien = null;
            }
        },
        chuyenDiaDiem(id) {
            if (!id) return;
            this.idDiaDiem = id;
            this.$router.replace({ path: '/client/chi-tiet-danh-gia', query: { id } });
            this.taiChiTietDiaDiem();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        taiChiTietDiaDiem() {
            api.get('/api/khach-hang/dia-diem/chi-tiet', { params: { id: this.idDiaDiem } })
                .then(res => {
                    if (res.data.status && res.data.data) {
                        const duLieu = res.data.data;
                        this.duLieuDiaDiem = duLieu.poi;
                        if (duLieu.poi && duLieu.poi.ma_dia_diem) {
                            this.idDiaDiem = duLieu.poi.ma_dia_diem;
                        }
                        this.theDiaDiem = (duLieu.tags && duLieu.tags.length > 0) ? duLieu.tags : ['#ĐàNẵng', '#DuLịch', '#CheckIn'];
                        this.danhSachDanhGia = duLieu.reviews || [];
                        this.diaDiemLanCan = duLieu.nearby_pois || [];
                        this.diemTrungBinh = Number(duLieu.avg_rating || 0);
                        this.tongSoDanhGia = duLieu.total_review || 0;
                        if (duLieu.rating_breakdown) {
                            this.phanBoSoSao = duLieu.rating_breakdown;
                        }
                        this.daYeuThich = !!duLieu.is_favorited;
                        this.thuVienAnhDiaDiem = duLieu.gallery || [];
                        if (duLieu.poi && duLieu.poi.hinh_anh) {
                            this.anhChinhDangXem = duLieu.poi.hinh_anh;
                        } else if (this.thuVienAnhDiaDiem.length > 0) {
                            this.anhChinhDangXem = this.thuVienAnhDiaDiem[0].url;
                        }
                        this.khoiTaoBanDoChiTiet();
                    }
                })
                .catch(() => {});
        },
        khoiTaoBanDoChiTiet() {
            setTimeout(() => {
                const khungBanDo = document.getElementById('poiDetailLeafletMap');
                if (!khungBanDo) return;

                if (this.banDoChiTiet) {
                    this.banDoChiTiet.remove();
                    this.banDoChiTiet = null;
                }

                const viDo = Number(this.duLieuDiaDiem ? this.duLieuDiaDiem.vi_do : 16.0612);
                const kinhDo = Number(this.duLieuDiaDiem ? this.duLieuDiaDiem.kinh_do : 108.2278);

                this.banDoChiTiet = banDoLib.map(khungBanDo, {
                    center: [viDo, kinhDo],
                    zoom: 13,
                    zoomControl: false,
                    attributionControl: false
                });

                banDoLib.control.zoom({ position: 'topright' }).addTo(this.banDoChiTiet);

                // 1. Lớp nền OpenStreetMap tiêu chuẩn: nạp tức thì, hiển thị rõ ràng đường phố & biển Đà Nẵng
                banDoLib.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 19,
                    attribution: '&copy; OpenFreeMap'
                }).addTo(this.banDoChiTiet);

                // 2. Phủ lớp vector OpenFreeMap chính thức
                try {
                    const lopOfm = createOpenFreeMapLayer('https://tiles.openfreemap.org/styles/bright');
                    lopOfm.addTo(this.banDoChiTiet);
                } catch (e) {
                    console.warn('Lỗi nạp vector OpenFreeMap, dùng OSM:', e);
                }

                this.lopDiemBanDo = banDoLib.layerGroup().addTo(this.banDoChiTiet);

                // Marker điểm hiện tại (Ghim xanh teal nổi bật)
                const bieuTuongHienTai = banDoLib.divIcon({
                    className: 'custom-poi-marker-current',
                    html: `<div class="marker-pin-current"><i class="bx bxs-map-pin"></i><span class="pulse-ring"></span></div>`,
                    iconSize: [36, 36],
                    iconAnchor: [18, 36]
                });

                const ghimHienTai = banDoLib.marker([viDo, kinhDo], { icon: bieuTuongHienTai }).addTo(this.lopDiemBanDo);
                ghimHienTai.bindPopup(`
                    <div style="font-family: 'Inter', sans-serif; font-size: 13px;">
                        <strong style="color: #126782;">${this.duLieuDiaDiem ? this.duLieuDiaDiem.ten_dia_diem : 'Điểm hiện tại'}</strong>
                        <div style="font-size: 11.5px; color: #5F7A91; margin-top: 3px;">${this.diaChiChinhThuc}</div>
                    </div>
                `);

                const khungBao = banDoLib.latLngBounds([[viDo, kinhDo]]);
                const danhSachLanCanHopLe = [];

                // Markers các điểm lân cận (Đánh số 1, 2, 3...)
                (this.diaDiemLanCan || []).forEach((diemLanCan, chiSo) => {
                    if (diemLanCan.vi_do && diemLanCan.kinh_do) {
                        const viDoLanCan = Number(diemLanCan.vi_do);
                        const kinhDoLanCan = Number(diemLanCan.kinh_do);
                        khungBao.extend([viDoLanCan, kinhDoLanCan]);
                        danhSachLanCanHopLe.push({ viDo: viDoLanCan, kinhDo: kinhDoLanCan, diem: diemLanCan, thuTu: chiSo + 1 });

                        const bieuTuongLanCan = banDoLib.divIcon({
                            className: 'custom-poi-marker-nearby',
                            html: `<div class="marker-pin-nearby">${chiSo + 1}</div>`,
                            iconSize: [26, 26],
                            iconAnchor: [13, 26]
                        });

                        const ghimLanCan = banDoLib.marker([viDoLanCan, kinhDoLanCan], { icon: bieuTuongLanCan }).addTo(this.lopDiemBanDo);
                        ghimLanCan.bindPopup(`
                            <div style="font-family: 'Inter', sans-serif; font-size: 12.5px; min-width: 175px;">
                                <img src="${diemLanCan.hinh_anh}" style="width: 100%; height: 80px; object-fit: cover; border-radius: 8px; margin-bottom: 6px;" />
                                <strong style="color: #17324D;">#${chiSo + 1}. ${diemLanCan.ten_dia_diem}</strong>
                                <div style="font-size: 11px; color: #126782; margin: 3px 0;">
                                    <i class="bx bx-car me-1"></i>Cách ${diemLanCan.distance_km} km • ~${diemLanCan.duration_min} phút
                                </div>
                                <div class="d-flex gap-1 mt-2">
                                    <button onclick="window.veDuongDenDiaDiemToanCuc && window.veDuongDenDiaDiemToanCuc(${viDoLanCan}, ${kinhDoLanCan}, '${diemLanCan.ten_dia_diem}')" style="flex: 1; padding: 4px 6px; background: #E0F2FE; color: #0284C7; border: 1px solid #BAE6FD; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">
                                        <i class="bx bx-directions me-1"></i>Chỉ đường
                                    </button>
                                    <button onclick="window.chuyenDiaDiemToanCuc && window.chuyenDiaDiemToanCuc(${diemLanCan.ma_dia_diem})" style="flex: 1; padding: 4px 6px; background: #126782; color: #fff; border: none; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">
                                        Chi tiết
                                    </button>
                                </div>
                            </div>
                        `);
                    }
                });

                // VẼ ĐƯỜNG ĐI VALHALLA THỰC TẾ THEO MẠNG LƯỚI ĐƯỜNG BỘ
                if (danhSachLanCanHopLe.length > 0) {
                    // Lộ trình tham quan liên hoàn: Điểm chính -> Lân cận 1 -> Lân cận 2 -> ...
                    const danhSachDiemTuyen = [[viDo, kinhDo], ...danhSachLanCanHopLe.map(diem => [diem.viDo, diem.kinhDo])];

                    // Đường nét đứt dự phòng trước
                    const duongDuPhong = banDoLib.polyline(danhSachDiemTuyen, {
                        color: '#126782',
                        weight: 3.5,
                        dashArray: '6, 8',
                        opacity: 0.75
                    }).addTo(this.lopDiemBanDo);

                    // Gọi Valhalla Route API để lấy tọa độ thực tế uốn lượn theo đường phố Đà Nẵng
                    const chuoiToaDo = [[kinhDo, viDo], ...danhSachLanCanHopLe.map(diem => [diem.kinhDo, diem.viDo])].map(cap => `${cap[0]},${cap[1]}`).join(';');
                    const veTuyenLanCan = (coords) => {
                        if (!coords || coords.length < 2 || !this.lopDiemBanDo) return;
                        this.lopDiemBanDo.removeLayer(duongDuPhong);
                        const toaDoDuongBo = coords.map(toaDo => [toaDo[1], toaDo[0]]);
                        banDoLib.polyline(toaDoDuongBo, {
                            color: '#126782',
                            weight: 4.5,
                            opacity: 0.95
                        }).addTo(this.lopDiemBanDo);
                    };
                    api.get('/api/thoi-tiet/valhalla-route', { params: { coords: chuoiToaDo }, timeout: 6000 })
                        .then(res => {
                            if (res.data?.success && !res.data?.is_fallback && res.data.data?.coordinates?.length > 0) {
                                veTuyenLanCan(res.data.data.coordinates);
                                return;
                            }
                            return fetchValhallaDirectRoute(chuoiToaDo).then(d => {
                                if (d?.coordinates?.length > 0) veTuyenLanCan(d.coordinates);
                            });
                        })
                        .catch(() => {
                            fetchValhallaDirectRoute(chuoiToaDo).then(d => {
                                if (d?.coordinates?.length > 0) veTuyenLanCan(d.coordinates);
                            }).catch(() => {});
                        });
                }

                if (this.diaDiemLanCan && this.diaDiemLanCan.length > 0) {
                    try {
                        this.banDoChiTiet.fitBounds(khungBao, { padding: [35, 35], maxZoom: 14 });
                    } catch (e) {
                        this.banDoChiTiet.setView([viDo, kinhDo], 13);
                    }
                }

                setTimeout(() => {
                    if (this.banDoChiTiet) {
                        this.banDoChiTiet.invalidateSize();
                        if (this.diaDiemLanCan && this.diaDiemLanCan.length > 0) {
                            try {
                                this.banDoChiTiet.fitBounds(khungBao, { padding: [35, 35], maxZoom: 14 });
                            } catch (e) {}
                        }
                    }
                }, 250);
            }, 80);
        },
        veDuongDenDiaDiem(viDoDich, kinhDoDich, tenDich) {
            if (!this.banDoChiTiet || !this.lopDiemBanDo) return;
            const viDo = Number(this.duLieuDiaDiem ? this.duLieuDiaDiem.vi_do : 16.0612);
            const kinhDo = Number(this.duLieuDiaDiem ? this.duLieuDiaDiem.kinh_do : 108.2278);

            const toaDoTrucTiep = `${kinhDo},${viDo};${kinhDoDich},${viDoDich}`;
            api.get('/api/thoi-tiet/valhalla-route', { params: { coords: toaDoTrucTiep }, timeout: 6000 })
                .then(res => {
                    if (res.data?.success && res.data.data?.coordinates?.length > 0) {
                        const toaDoDuongBo = res.data.data.coordinates.map(toaDo => [toaDo[1], toaDo[0]]);
                        banDoLib.polyline(toaDoDuongBo, {
                            color: '#17BEBB',
                            weight: 5.5,
                            opacity: 1
                        }).addTo(this.lopDiemBanDo);

                        this.banDoChiTiet.fitBounds(banDoLib.latLngBounds([[viDo, kinhDo], [viDoDich, kinhDoDich]]), {
                            padding: [40, 40],
                            maxZoom: 15
                        });

                        if (this.$toast) {
                            this.$toast.info(`Đang hiển thị tuyến OpenFreeMap đến "${tenDich}"`);
                        }
                    }
                })
                .catch(() => {});
        },
        moTatCaAnh() {
            this.viTriAnhDangXem = 0;
            this.hienHopAnh = true;
        },
        moHopAnhTheoDuongDan(duongDan) {
            const chiSo = this.tatCaHinhAnh.findIndex(anh => anh.duongDan === duongDan);
            this.viTriAnhDangXem = chiSo >= 0 ? chiSo : 0;
            this.hienHopAnh = true;
        },
        moHopAnhDiemLanCan(diemLanCan) {
            const chiSo = this.tatCaHinhAnh.findIndex(anh => anh.idDiaDiem === diemLanCan.ma_dia_diem && !anh.laDiemHienTai);
            this.viTriAnhDangXem = chiSo >= 0 ? chiSo : 0;
            this.hienHopAnh = true;
        },
        dongHopAnh() {
            this.hienHopAnh = false;
        },
        anhTiepTheo() {
            if (this.tatCaHinhAnh.length > 0) {
                this.viTriAnhDangXem = (this.viTriAnhDangXem + 1) % this.tatCaHinhAnh.length;
            }
        },
        anhTruocDo() {
            if (this.tatCaHinhAnh.length > 0) {
                this.viTriAnhDangXem = (this.viTriAnhDangXem - 1 + this.tatCaHinhAnh.length) % this.tatCaHinhAnh.length;
            }
        },
        xuLyPhimBam(suKien) {
            if (!this.hienHopAnh) return;
            if (suKien.key === 'Escape') this.dongHopAnh();
            if (suKien.key === 'ArrowRight') this.anhTiepTheo();
            if (suKien.key === 'ArrowLeft') this.anhTruocDo();
        },
        batTatYeuThich() {
            api.post('/api/khach-hang/dia-diem-yeu-thich/toggle', { ma_dia_diem: this.idDiaDiem })
                .then(res => {
                    if (res.data.status) {
                        this.daYeuThich = res.data.is_favorited;
                        this.hienThongBao(res.data.message || (this.daYeuThich ? 'Đã lưu vào danh sách yêu thích!' : 'Đã bỏ lưu khỏi danh sách yêu thích.'));
                    } else {
                        this.hienThongBao(res.data.message || 'Vui lòng đăng nhập!');
                    }
                })
                .catch(() => {
                    this.hienThongBao('Vui lòng đăng nhập để lưu điểm yêu thích!');
                });
        },
        chiaSeDiaDiem() {
            const tieuDe = (this.duLieuDiaDiem && this.duLieuDiaDiem.ten_dia_diem) || 'Điểm đến Đà Nẵng';
            if (navigator.share) {
                navigator.share({ title: tieuDe, url: window.location.href }).catch(() => {});
            } else if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
                this.hienThongBao('Đã sao chép liên kết chia sẻ địa điểm!');
            }
        },
        saoChepDiaChi() {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(this.diaChiChinhThuc);
            }
            this.hienThongBao('Đã sao chép địa chỉ chính thức vào bộ nhớ tạm!');
        },
        moModalVietDanhGia() {
            this.bieuMauDanhGia = { so_sao: 5, noi_dung: '' };
            this.hienModalVietDanhGia = true;
        },
        guiDanhGia() {
            if (!this.bieuMauDanhGia.noi_dung.trim()) {
                this.hienThongBao('Vui lòng nhập nội dung đánh giá!');
                return;
            }
            this.dangGuiDanhGia = true;
            api.post('/api/khach-hang/danh-gia/store', {
                ma_dia_diem: this.idDiaDiem,
                noi_dung: this.bieuMauDanhGia.noi_dung.trim(),
                so_sao: this.bieuMauDanhGia.so_sao
            }).then(res => {
                if (res.data.status) {
                    this.hienThongBao(res.data.message || 'Cảm ơn bạn! Đánh giá đã được ghi nhận.');
                    this.hienModalVietDanhGia = false;
                    this.taiChiTietDiaDiem();
                } else {
                    this.hienThongBao(res.data.message || 'Vui lòng đăng nhập để gửi đánh giá.');
                }
            }).catch(() => {
                this.hienThongBao('Không thể gửi đánh giá lúc này.');
            }).finally(() => {
                this.dangGuiDanhGia = false;
            });
        },
        thichDanhGia() {
            this.hienThongBao('Cảm ơn bạn đã đánh giá bình luận này là hữu ích!');
        },
        phanHoiDanhGia() {
            this.moModalVietDanhGia();
        },
        xemThemDanhGia() {
            this.gioiHanDanhGia += 5;
        },
        moBanDoOpenFreeMap() {
            this.$router.push({
                path: '/ban-do',
                query: this.duLieuDiaDiem ? { lat: this.duLieuDiaDiem.vi_do, lng: this.duLieuDiaDiem.kinh_do, name: this.duLieuDiaDiem.ten_dia_diem } : {}
            });
        },
        baoCaoSaiLech() {
            this.$router.push('/client/bao-cao-su-co');
        },
        hienThongBao(thongBao) {
            if (this.$toast) {
                this.$toast.success(thongBao);
            }
        }
    }
};
</script>

<style scoped>
/* ==========================================================================
   RESET & CONTAINER
   ========================================================================== */
.poi-detail-review-page {
    padding: 10px 0 60px 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #17324D;
}

.text-pink {
    color: #126782 !important;
}

.text-purple {
    color: #17324D !important;
}

.text-cyan {
    color: #17BEBB !important;
}

.text-warning {
    color: #FFB454 !important;
}

/* ==========================================================================
   1. BREADCRUMBS & TOP BAR ACTIONS
   ========================================================================== */
.top-nav-bar-flex {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 14px;
}

.poi-breadcrumbs {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13.5px;
    font-weight: 600;
}

.crumb-link {
    color: #5F7A91;
    text-decoration: none;
    transition: color 0.2s ease;
}

.crumb-link:hover {
    color: #126782;
}

.crumb-sep {
    color: #D2E5EE;
    font-size: 16px;
}

.crumb-active {
    color: #126782;
    font-weight: 700;
}

.top-actions-group {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.btn-top-outline {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    font-size: 13px;
    font-weight: 700;
    padding: 8px 16px;
    border-radius: 20px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: all 0.2s ease;
    box-shadow: 0 2px 6px rgba(23, 50, 77, 0.04);
}

.btn-top-outline:hover {
    background: #F5FAFC;
    border-color: #126782;
    color: #17324D;
}

.btn-top-favorite {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #126782;
    font-size: 13px;
    font-weight: 700;
    padding: 8px 16px;
    border-radius: 20px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    transition: all 0.2s ease;
}

.btn-top-favorite:hover {
    background: rgba(23, 190, 187, 0.14);
    border-color: #17BEBB;
}

.btn-top-add-planner {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
    font-size: 13.5px;
    font-weight: 700;
    padding: 8px 20px;
    border-radius: 24px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.32);
    transition: all 0.25s ease;
}

.btn-top-add-planner:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.45);
    color: #ffffff;
}

/* ==========================================================================
   2. PHOTO GALLERY (HERO GALLERY GRID)
   ========================================================================== */
.hero-gallery-grid {
    display: grid;
    grid-template-columns: 1.8fr 1.2fr;
    gap: 16px;
    min-height: 460px;
    margin-bottom: 24px;
    border-radius: 24px;
}

.gallery-hero-card {
    position: relative;
    height: 100%;
    min-height: 460px;
    overflow: hidden;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(23, 50, 77, 0.08);
}

.gallery-hero-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.gallery-hero-card:hover .gallery-hero-img {
    transform: scale(1.02);
}

.gallery-badges-top {
    position: absolute;
    top: 16px;
    left: 16px;
    right: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 10;
}

.badge-gallery-symbol {
    background: #FFB454;
    color: #17324D;
    font-size: 11.5px;
    font-weight: 700;
    padding: 5px 12px;
    border-radius: 20px;
    display: inline-flex;
    align-items: center;
    box-shadow: 0 2px 10px rgba(23, 50, 77, 0.22);
}

.badge-gallery-node {
    background: rgba(23, 50, 77, 0.85);
    color: #F5FAFC;
    font-size: 11px;
    font-weight: 700;
    padding: 5px 10px;
    border-radius: 14px;
    backdrop-filter: blur(6px);
}

.btn-expand-hero {
    background: rgba(23, 50, 77, 0.85);
    color: #F5FAFC;
    border: none;
    font-size: 11.5px;
    font-weight: 700;
    padding: 5px 12px;
    border-radius: 14px;
    backdrop-filter: blur(6px);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    transition: all 0.2s ease;
}

.btn-expand-hero:hover {
    background: #126782;
    color: #ffffff;
    transform: scale(1.03);
}

.hero-sub-thumbs-row {
    position: absolute;
    bottom: 84px;
    left: 20px;
    display: flex;
    gap: 8px;
    z-index: 10;
}

.hero-mini-thumb {
    width: 76px;
    height: 52px;
    border-radius: 10px;
    overflow: hidden;
    border: 2px solid rgba(255, 255, 255, 0.6);
    cursor: pointer;
    position: relative;
    transition: all 0.2s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}

.hero-mini-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.hero-mini-thumb.active,
.hero-mini-thumb:hover {
    border-color: #FFB454;
    transform: translateY(-2px);
}

.hero-mini-thumb .mini-thumb-tag {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(23, 50, 77, 0.85);
    color: #ffffff;
    font-size: 8.5px;
    font-weight: 700;
    text-align: center;
    padding: 1px 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.gallery-hero-caption {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 30px 24px 20px 24px;
    background: linear-gradient(to top, rgba(23, 50, 77, 0.88) 0%, rgba(23, 50, 77, 0.4) 60%, transparent 100%);
    color: #ffffff;
}

.caption-kicker {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    color: #FFB454;
    display: block;
    margin-bottom: 4px;
}

.caption-title {
    font-size: 22px;
    font-weight: 900;
    line-height: 1.25;
    margin: 0;
    color: #ffffff;
}

/* Right: Nearby POIs Stack & Photos */
.gallery-side-container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 100%;
}

.gallery-side-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 8px;
    font-size: 12px;
    font-weight: 800;
    color: #17324D;
    letter-spacing: 0.5px;
}

.side-header-left {
    display: flex;
    align-items: center;
    gap: 5px;
}

.badge-nearby-count {
    background: #E6F4F8;
    color: #126782;
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 10px;
    font-weight: 700;
}

.gallery-side-stack {
    display: grid;
    grid-template-rows: 1fr 1fr auto;
    gap: 12px;
    flex: 1;
}

.nearby-poi-card {
    position: relative;
    border-radius: 18px;
    overflow: hidden;
    height: 100%;
    min-height: 180px;
    box-shadow: 0 4px 16px rgba(23, 50, 77, 0.08);
}

.gallery-sub-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.nearby-poi-card:hover .gallery-sub-img {
    transform: scale(1.04);
}

.gallery-sub-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(23, 50, 77, 0.92) 0%, rgba(23, 50, 77, 0.35) 55%, transparent 100%);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 16px;
    color: #ffffff;
}

.sub-overlay-top {
    margin-bottom: 4px;
}

.sub-overlay-kicker {
    font-size: 10px;
    font-weight: 800;
    color: #FFB454;
    background: rgba(23, 50, 77, 0.65);
    padding: 3px 8px;
    border-radius: 8px;
    display: inline-flex;
    align-items: center;
}

.sub-overlay-title {
    font-size: 15px;
    font-weight: 800;
    margin: 0 0 10px 0;
    color: #ffffff;
    line-height: 1.3;
}

.sub-card-actions {
    display: flex;
    align-items: center;
    gap: 8px;
}

.btn-sub-view-photo {
    background: rgba(255, 255, 255, 0.22);
    backdrop-filter: blur(4px);
    border: 1px solid rgba(255, 255, 255, 0.45);
    color: #ffffff;
    font-size: 11.5px;
    font-weight: 700;
    padding: 5px 12px;
    border-radius: 14px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: all 0.2s ease;
}

.btn-sub-view-photo:hover {
    background: #ffffff;
    color: #17324D;
}

.btn-sub-view-detail {
    background: #126782;
    border: 1px solid #126782;
    color: #ffffff;
    font-size: 11.5px;
    font-weight: 700;
    padding: 5px 14px;
    border-radius: 14px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: all 0.2s ease;
}

.btn-sub-view-detail:hover {
    background: #17BEBB;
    border-color: #17BEBB;
    color: #ffffff;
}

.gallery-all-photos-bar {
    width: 100%;
}

.btn-view-all-photos-bar {
    width: 100%;
    background: #ffffff;
    border: 1.5px dashed #126782;
    color: #126782;
    font-size: 13px;
    font-weight: 800;
    padding: 10px 16px;
    border-radius: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition: all 0.2s ease;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.08);
}

.btn-view-all-photos-bar:hover {
    background: #F5FAFC;
    color: #17324D;
    border-style: solid;
    transform: translateY(-1px);
}

/* ==========================================================================
   3. LEFT COLUMN: PRIMARY INFO, HISTORY & REVIEWS
   ========================================================================== */
.poi-main-info-card,
.poi-history-card,
.poi-reviews-card {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    padding: 26px 28px;
    box-shadow: 0 4px 20px rgba(23, 50, 77, 0.05);
    margin-bottom: 22px;
}

.poi-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    flex-wrap: wrap;
    gap: 12px;
}

.poi-tags-entity {
    display: flex;
    align-items: center;
    gap: 8px;
}

.badge-entity {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
    font-size: 11.5px;
    font-weight: 800;
    padding: 3px 10px;
    border-radius: 12px;
}

.badge-heritage {
    background: #17324D;
    color: #FFB454;
    border: 1px solid #17324D;
    font-size: 11.5px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 12px;
}

.poi-rating-summary-box {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
}

.rating-number {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 20px;
    font-weight: 900;
    color: #17324D;
}

.star-pink {
    color: #FFB454;
    font-size: 20px;
}

.rating-max {
    font-size: 13px;
    color: #5F7A91;
    font-weight: 600;
}

.reviews-count-text {
    font-size: 11.5px;
    color: #5F7A91;
    font-weight: 600;
}

.poi-headline-title {
    font-size: 26px;
    font-weight: 900;
    color: #17324D;
    line-height: 1.25;
    margin-bottom: 14px;
    letter-spacing: -0.4px;
}

.poi-hashtags-list {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 20px;
}

.poi-hash-pill {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    font-size: 12px;
    font-weight: 700;
    padding: 4px 12px;
    border-radius: 16px;
}

.pill-pink-outline {
    background: rgba(23, 190, 187, 0.12);
    border-color: #17BEBB;
    color: #126782;
}

/* 4 Metric Info Boxes */
.poi-metrics-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 20px;
}

.metric-card-box {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    border-radius: 16px;
    padding: 14px;
}

.metric-label {
    font-size: 11px;
    color: #5F7A91;
    font-weight: 600;
    display: block;
    margin-bottom: 4px;
}

.metric-main-val {
    font-size: 15px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 4px;
}

.metric-badge-status {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 700;
}

.badge-open {
    color: #126782;
}

.dot-green {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #17BEBB;
}

.metric-sub-note {
    font-size: 11px;
    color: #5F7A91;
    font-weight: 600;
}

/* Official Address Strip */
.official-address-strip {
    background: #F5FAFC;
    border: 1px dashed #D2E5EE;
    border-radius: 14px;
    padding: 12px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    color: #3C5972;
    flex-wrap: wrap;
    gap: 10px;
}

.address-text-left {
    display: flex;
    align-items: center;
    flex: 1;
}

.btn-copy-address {
    background: transparent;
    border: none;
    color: #126782;
    font-size: 12.5px;
    font-weight: 700;
    cursor: pointer;
    transition: color 0.2s ease;
}

.btn-copy-address:hover {
    color: #17324D;
    text-decoration: underline;
}

/* History Card */
.section-title-accent {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
}

.accent-bar-pink {
    width: 4px;
    height: 22px;
    border-radius: 3px;
    background: linear-gradient(180deg, #126782 0%, #17BEBB 100%);
}

.section-heading-text {
    font-size: 18px;
    font-weight: 800;
    color: #17324D;
    margin: 0;
}

.history-content-paragraphs p {
    font-size: 14px;
    line-height: 1.65;
    color: #3C5972;
    margin-bottom: 14px;
}

/* Alert Tips Box */
.local-advice-alert-box {
    background: #F5FAFC;
    border: 1.5px solid #D2E5EE;
    border-radius: 16px;
    padding: 20px;
    margin-top: 20px;
}

.alert-title-header {
    display: flex;
    align-items: center;
    font-size: 13px;
    font-weight: 800;
    color: #126782;
    letter-spacing: 0.6px;
    margin-bottom: 14px;
}

.advice-tips-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
}

.tip-column-card {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    border-radius: 16px;
    padding: 14px;
}

.tip-icon-header {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 800;
    color: #17324D;
    margin-bottom: 6px;
}

.tip-desc-text {
    font-size: 12px;
    color: #5F7A91;
    line-height: 1.5;
    margin: 0;
}

/* Reviews Card */
.reviews-header-flex {
    margin-bottom: 18px;
}

.reviews-sub-note {
    font-size: 13px;
    color: #5F7A91;
    margin: 4px 0 0 14px;
}

.rating-distribution-bar {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    border-radius: 16px;
    padding: 20px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
    flex-wrap: wrap;
    gap: 20px;
}

.score-display-box {
    text-align: center;
}

.score-huge {
    font-size: 38px;
    font-weight: 900;
    color: #126782;
    line-height: 1;
    margin-bottom: 4px;
}

.stars-gold-row {
    color: #FFB454;
    font-size: 16px;
    margin-bottom: 4px;
    display: flex;
    justify-content: center;
    gap: 2px;
}

.total-reviews-sub {
    font-size: 11.5px;
    color: #5F7A91;
    font-weight: 600;
}

.distribution-bars-group {
    flex: 1;
    max-width: 320px;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.bar-line-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11.5px;
    font-weight: 700;
    color: #3C5972;
}

.bar-label {
    width: 44px;
    text-align: right;
}

.progress-track {
    flex: 1;
    height: 7px;
    background: #D2E5EE;
    border-radius: 6px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
}

.fill-pink { background: #126782; }
.fill-purple { background: #17BEBB; }
.fill-gray { background: #5F7A91; }

.bar-pct {
    width: 32px;
    color: #5F7A91;
}

.btn-write-review {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
    font-size: 13.5px;
    font-weight: 700;
    padding: 10px 22px;
    border-radius: 24px;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.32);
    transition: all 0.2s ease;
}

.btn-write-review:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.45);
}

/* User Reviews Stream */
.user-reviews-stream {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.user-review-item {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    border-radius: 16px;
    padding: 18px 20px;
    box-shadow: 0 2px 10px rgba(23, 50, 77, 0.04);
}

.reviewer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
}

.reviewer-avatar-wrap {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

.reviewer-avatar-img {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid #17BEBB;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.15);
    flex-shrink: 0;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.reviewer-avatar-img:hover {
    transform: scale(1.06);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.25);
}

.reviewer-avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: 900;
    flex-shrink: 0;
}

.circle-pink { background: #F5FAFC; color: #126782; border: 2px solid #17BEBB; }
.circle-purple { background: #17324D; color: #FFB454; border: 2px solid #17324D; }

.reviewer-info {
    flex: 1;
    margin-left: 12px;
}

.name-badge-row {
    display: flex;
    align-items: center;
    gap: 8px;
}

.reviewer-name {
    font-size: 14.5px;
    font-weight: 800;
    color: #17324D;
    margin: 0;
}

.badge-verified-visit {
    background: #F5FAFC;
    color: #126782;
    font-size: 10.5px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 10px;
    border: 1px solid #17BEBB;
}

.badge-local-expert {
    background: #FFB454;
    color: #17324D;
    font-size: 10.5px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 10px;
    border: 1px solid #FFB454;
}

.review-date-origin {
    font-size: 11.5px;
    color: #5F7A91;
}

.review-stars-rated {
    color: #FFB454;
    font-size: 14px;
}

.review-comment-text {
    font-size: 13.5px;
    line-height: 1.6;
    color: #3C5972;
    margin-bottom: 12px;
}

.review-attached-photos {
    display: flex;
    gap: 10px;
    margin-bottom: 12px;
}

.user-photo-thumb {
    width: 90px;
    height: 70px;
    border-radius: 10px;
    object-fit: cover;
    box-shadow: 0 2px 6px rgba(23, 50, 77, 0.12);
}

.review-footer-interactions {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 12px;
}

.btn-review-like,
.btn-review-reply {
    background: transparent;
    border: none;
    color: #5F7A91;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    padding: 0;
    transition: color 0.2s ease;
}

.btn-review-like:hover,
.btn-review-reply:hover {
    color: #126782;
}

.load-more-reviews-center {
    text-align: center;
    margin-top: 20px;
}

.btn-more-reviews {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    font-size: 13px;
    font-weight: 700;
    padding: 8px 22px;
    border-radius: 20px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: all 0.2s ease;
}

.btn-more-reviews:hover {
    background: #D2E5EE;
    color: #17324D;
    border-color: #126782;
}

/* ==========================================================================
   4. RIGHT COLUMN: ROUTE CONNECTIONS & LIVE MAP
   ========================================================================== */
.sticky-route-sidebar {
    position: sticky;
    top: 86px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

/* Route Connector Card */
.route-connector-card {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    padding: 22px 24px;
    box-shadow: 0 4px 20px rgba(23, 50, 77, 0.05);
}

.connector-header-flex {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
}

.connector-title-wrap {
    display: flex;
    align-items: center;
}

.connector-heading {
    font-size: 15.5px;
    font-weight: 800;
    color: #17324D;
    margin: 0;
}

.valhalla-engine-pill {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
    font-size: 11px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 12px;
}

.route-distance-highlight {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    border-radius: 16px;
    padding: 14px;
    margin-bottom: 16px;
}

.from-location-label {
    font-size: 11.5px;
    color: #5F7A91;
    margin-bottom: 6px;
}

.distance-metric-row {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin-bottom: 6px;
}

.distance-val {
    font-size: 26px;
    font-weight: 900;
    color: #126782;
}

.drive-time-pill {
    font-size: 12.5px;
    font-weight: 700;
    color: #17324D;
    background: #ffffff;
    border: 1px solid #D2E5EE;
    padding: 2px 8px;
    border-radius: 12px;
}

.route-safety-note {
    font-size: 11.5px;
    color: #5F7A91;
    line-height: 1.45;
    margin: 0;
}

/* Next Waypoints */
.next-waypoints-box {
    margin-bottom: 18px;
}

.waypoints-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
    font-size: 11px;
}

.wp-title {
    font-weight: 800;
    color: #3C5972;
    letter-spacing: 0.5px;
}

.wp-sub {
    color: #5F7A91;
}

.waypoints-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.waypoint-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    border-radius: 14px;
    padding: 8px 12px;
    font-size: 12.5px;
    gap: 10px;
    transition: all 0.2s ease;
}

.waypoint-item:hover {
    background: #EBF4F7;
    border-color: #126782;
    transform: translateX(2px);
}

.wp-thumb-wrapper {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    overflow: hidden;
    position: relative;
    flex-shrink: 0;
    border: 1.5px solid #D2E5EE;
    box-shadow: 0 2px 6px rgba(23, 50, 77, 0.08);
}

.wp-thumb-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.25s ease;
}

.wp-thumb-wrapper:hover .wp-thumb-img {
    transform: scale(1.15);
}

.wp-circle-badge {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #17324D;
    color: #FFB454;
    font-size: 9px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #ffffff;
}

.wp-info {
    flex: 1;
    overflow: hidden;
}

.wp-name {
    font-weight: 700;
    color: #17324D;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.wp-note {
    font-size: 11px;
    color: #5F7A91;
    display: block;
}

.wp-dist {
    text-align: right;
    font-size: 12px;
    flex-shrink: 0;
}

.wp-dist strong {
    color: #126782;
    display: block;
}

.wp-dist small {
    color: #5F7A91;
    font-size: 10.5px;
}

/* Route Action Buttons */
.route-actions-stack {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.btn-route-action {
    width: 100%;
    font-size: 13px;
    font-weight: 700;
    padding: 11px;
    border-radius: 20px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    transition: all 0.25s ease;
}

.btn-find-way {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #17324D;
}

.btn-find-way:hover {
    background: #D2E5EE;
    color: #17324D;
}

.btn-optimize-trip {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #ffffff;
    border: none;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.32);
}

.btn-optimize-trip:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.45);
    color: #ffffff;
}

/* Visual Map Card */
.visual-map-card {
    background: #ffffff;
    border: 1px solid #D2E5EE;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(23, 50, 77, 0.05);
}

.map-card-header-bar {
    padding: 10px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #D2E5EE;
    font-size: 12px;
}

.map-title-text {
    font-weight: 800;
    color: #17324D;
}

.map-epsg-text {
    color: #5F7A91;
    font-size: 11px;
}

.map-preview-viewport {
    height: 260px;
    background: #D2E5EE;
    position: relative;
    overflow: hidden;
}

#poiDetailLeafletMap {
    width: 100%;
    height: 100%;
    z-index: 1;
}

/* Leaflet Custom Marker & Pin */
:deep(.custom-poi-marker-current) {
    background: transparent;
    border: none;
}

:deep(.marker-pin-current) {
    width: 36px;
    height: 36px;
    background: #126782;
    color: #ffffff;
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.45);
    position: relative;
}

:deep(.marker-pin-current i) {
    transform: rotate(45deg);
    font-size: 18px;
    color: #ffffff;
}

:deep(.pulse-ring) {
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 2px solid #17BEBB;
    animation: markerPulse 1.8s infinite;
}

@keyframes markerPulse {
    0% { transform: scale(0.9); opacity: 0.8; }
    100% { transform: scale(1.6); opacity: 0; }
}

:deep(.custom-poi-marker-nearby) {
    background: transparent;
    border: none;
}

:deep(.marker-pin-nearby) {
    width: 26px;
    height: 26px;
    background: #FFB454;
    color: #17324D;
    border-radius: 50%;
    font-size: 12px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    border: 2px solid #ffffff;
}

/* ==========================================================================
   5. LIGHTBOX MODAL: FULLSCREEN PHOTO VIEWER
   ========================================================================== */
.lightbox-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: rgba(15, 23, 42, 0.94);
    backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.lightbox-modal-content {
    width: 100%;
    max-width: 1100px;
    height: 90vh;
    display: flex;
    flex-direction: column;
    background: #0f1d2d;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7);
}

.lightbox-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    color: #ffffff;
}

.lightbox-kicker {
    font-size: 11px;
    font-weight: 800;
    color: #FFB454;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    display: block;
}

.lightbox-heading {
    font-size: 17px;
    font-weight: 800;
    margin: 2px 0 0 0;
    color: #F5FAFC;
}

.lightbox-actions-top {
    display: flex;
    align-items: center;
    gap: 10px;
}

.btn-lightbox-switch {
    background: #126782;
    border: none;
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    padding: 7px 16px;
    border-radius: 20px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    transition: all 0.2s ease;
}

.btn-lightbox-switch:hover {
    background: #17BEBB;
    transform: translateY(-1px);
}

.btn-lightbox-close {
    background: rgba(255, 255, 255, 0.12);
    border: none;
    color: #ffffff;
    font-size: 24px;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
}

.btn-lightbox-close:hover {
    background: #ef4444;
    transform: rotate(90deg);
}

.lightbox-image-viewport {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 16px;
    position: relative;
    overflow: hidden;
}

.lightbox-nav-btn {
    background: rgba(255, 255, 255, 0.14);
    border: none;
    color: #ffffff;
    font-size: 32px;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    z-index: 10;
    flex-shrink: 0;
}

.lightbox-nav-btn:hover:not(:disabled) {
    background: #126782;
    transform: scale(1.1);
}

.lightbox-nav-btn:disabled {
    opacity: 0.25;
    cursor: not-allowed;
}

.lightbox-main-img-box {
    flex: 1;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
}

.lightbox-main-img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    user-select: none;
}

.lightbox-thumbs-strip {
    padding: 12px 20px;
    background: rgba(10, 16, 24, 0.85);
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    gap: 10px;
    overflow-x: auto;
    align-items: center;
    justify-content: center;
}

.lightbox-thumb-item {
    width: 76px;
    height: 52px;
    border-radius: 8px;
    overflow: hidden;
    position: relative;
    cursor: pointer;
    flex-shrink: 0;
    opacity: 0.6;
    border: 2px solid transparent;
    transition: all 0.2s ease;
}

.lightbox-thumb-item.active,
.lightbox-thumb-item:hover {
    opacity: 1;
    border-color: #17BEBB;
    transform: scale(1.05);
}

.lightbox-thumb-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.thumb-badge-type {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    font-size: 8px;
    font-weight: 700;
    text-align: center;
    padding: 1px;
}

.badge-current {
    background: rgba(18, 103, 130, 0.9);
    color: #ffffff;
}

.badge-nearby {
    background: rgba(255, 180, 84, 0.95);
    color: #17324D;
}

/* ==========================================================================
   4. BOTTOM COMPLIANCE BAR
   ========================================================================== */
.poi-bottom-compliance-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 24px;
    margin-top: 24px;
    border-top: 1px solid #D2E5EE;
    font-size: 12.5px;
    color: #5F7A91;
    flex-wrap: wrap;
    gap: 12px;
}

.compliance-left {
    display: flex;
    align-items: center;
}

.compliance-right-link {
    color: #5F7A91;
    text-decoration: underline;
    display: flex;
    align-items: center;
    transition: color 0.2s ease;
}

.compliance-right-link:hover {
    color: #126782;
}

/* ==========================================================================
   RESPONSIVE
   ========================================================================== */
@media (max-width: 991.98px) {
    .hero-gallery-grid {
        grid-template-columns: 1fr;
        min-height: auto;
    }

    .gallery-hero-card {
        min-height: 300px;
        height: 300px;
    }

    .gallery-side-stack {
        grid-template-columns: repeat(2, 1fr);
        grid-template-rows: auto;
        height: auto;
    }

    .gallery-all-photos-bar {
        grid-column: span 2;
    }

    .poi-metrics-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .advice-tips-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 575.98px) {
    .gallery-side-stack {
        grid-template-columns: 1fr;
        height: auto;
    }

    .gallery-all-photos-bar {
        grid-column: span 1;
    }

    .hero-sub-thumbs-row {
        display: none;
    }

    .lightbox-modal-content {
        height: 96vh;
        border-radius: 14px;
    }

    .poi-metrics-grid {
        grid-template-columns: 1fr;
    }

    .top-actions-group {
        width: 100%;
        justify-content: space-between;
    }

    .btn-top-add-planner {
        width: 100%;
        justify-content: center;
    }
}
</style>
