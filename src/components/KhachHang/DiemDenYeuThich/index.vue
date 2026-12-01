<template>
    <div class="diem-den-yeu-thich-page pb-5">
        <!-- 1. Header Section -->
        <div class="card border-0 rounded-4 p-4 shadow-sm mb-4 bg-white position-relative overflow-hidden">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <span class="badge badge-collection-tag rounded-pill px-3 py-1 small fw-bold mb-2 d-inline-flex align-items-center gap-1">
                        <i class="bx bxs-heart text-pink"></i>BỘ SƯU TẬP CÁ NHÂN • ĐÀ NẴNG
                    </span>
                    <h1 class="h3 fw-bold text-dark mb-2">
                        Địa Điểm Yêu Thích &amp; Bộ Sưu Tập Khám Phá Đà Nẵng
                    </h1>
                    <p class="text-secondary small mb-0 line-clamp-2" style="max-width: 820px; font-size: 0.92rem;">
                        Lưu trữ và phân loại các thắng cảnh, quán ăn đặc sản, quán cafe check-in và bãi biển yêu thích để sẵn sàng nạp nhanh vào thuật toán AI tạo lịch trình.
                    </p>
                </div>
                <div class="d-flex align-items-center gap-2 flex-wrap">
                    <button type="button" class="btn btn-new-collection rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2" @click="hienModalTaoBoSuuTap = true">
                        <i class="bx bx-folder-plus fs-5"></i>
                        <span>Tạo Bộ Sưu Tập Mới</span>
                    </button>
                    <router-link to="/client/lich-trinh-toi-uu" class="btn btn-create-ai rounded-pill px-3 py-2 fw-bold text-white d-flex align-items-center gap-2 text-decoration-none">
                        <i class="bx bx-bot fs-5"></i>
                        <span>Tạo Lịch Trình AI Ngay</span>
                    </router-link>
                </div>
            </div>
        </div>

        <!-- 2. Thanh Bộ Sưu Tập Cá Nhân (Thay thế danh mục) -->
        <div class="collection-categories-bar d-flex align-items-center gap-2 mb-3 flex-wrap">
            <button 
                v-for="boSuuTap in danhMucBoSuuTap" 
                :key="boSuuTap.id"
                type="button" 
                class="btn btn-cat-pill rounded-pill px-3 py-2 small fw-semibold d-flex align-items-center gap-2"
                :class="{ active: danhMucDaChon === boSuuTap.id }"
                @click="danhMucDaChon = boSuuTap.id"
            >
                <i :class="boSuuTap.icon"></i>
                <span>{{ boSuuTap.label }}</span>
                <span class="badge rounded-pill" :class="danhMucDaChon === boSuuTap.id ? 'bg-white text-pink' : 'bg-light text-secondary'">
                    {{ boSuuTap.count }}
                </span>
                <span
                    v-if="boSuuTap.id !== 'all'"
                    class="ms-1 opacity-75 hover-opacity-100"
                    title="Xóa bộ sưu tập"
                    @click.stop="xoaBoSuuTap(boSuuTap.id)"
                >
                    <i class="bx bx-x"></i>
                </span>
            </button>
            <button
                type="button"
                class="btn btn-outline-secondary rounded-pill px-3 py-2 small fw-semibold d-flex align-items-center gap-1"
                @click="moModalTaoBoSuuTap"
            >
                <i class="bx bx-plus"></i>
                <span>Thêm bộ sưu tập</span>
            </button>
        </div>

        <!-- 3. Search & District Filter Bar -->
        <div class="card border rounded-4 shadow-sm p-3 mb-4 bg-white">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <!-- Search input -->
                <div class="search-input-wrap position-relative flex-grow-1" style="max-width: 320px;">
                    <i class="bx bx-search search-icon position-absolute"></i>
                    <input 
                        type="text" 
                        class="form-control form-control-sm search-input rounded-pill ps-4 pe-3 py-2" 
                        :placeholder="`Tìm nhanh trong ${tatCaDiaDiem.length} địa điểm đã lưu...`"
                        v-model="tuKhoaTimKiem"
                    >
                </div>

                <!-- District Filter Pills -->
                <div class="d-flex align-items-center gap-1 flex-wrap">
                    <span class="text-muted small fw-bold text-uppercase me-1" style="font-size: 0.72rem;">Quận/Huyện:</span>
                    <button 
                        v-for="quan in danhSachQuanHuyen" 
                        :key="quan.khoa"
                        type="button" 
                        class="btn btn-district-pill rounded-pill px-2 py-1 small fw-medium"
                        :class="{ active: quanHuyenDaChon === quan.khoa }"
                        @click="quanHuyenDaChon = quan.khoa"
                    >
                        {{ quan.nhan }}
                    </button>
                </div>

                <!-- Sort Dropdown -->
                <div class="d-flex align-items-center gap-1">
                    <span class="text-secondary small">Sắp xếp:</span>
                    <select class="form-select form-select-sm sort-select rounded-pill" v-model="tieuChiSapXep">
                        <option value="recent">Mới lưu gần đây</option>
                        <option value="rating">Đánh giá cao nhất</option>
                        <option value="distance">Gần bạn nhất</option>
                    </select>
                </div>
            </div>
        </div>

        <!-- 4. Main 2-Column Content Layout -->
        <div class="row g-4">
            <!-- Left Column: POI Cards (8 Cols) -->
            <div class="col-lg-8">
                <div v-if="dangTai" class="card border rounded-4 shadow-sm p-5 text-center bg-white">
                    <i class="bx bx-loader-alt bx-spin fs-2 text-pink mb-2"></i>
                    <div class="text-muted small">Đang tải danh sách điểm đến yêu thích của bạn...</div>
                </div>
                <div v-else-if="diaDiemDaLoc.length === 0" class="card border rounded-4 shadow-sm p-5 text-center bg-white">
                    <i class="bx bx-heart fs-1 text-muted mb-2"></i>
                    <h5 class="fw-bold text-dark">Chưa có địa điểm yêu thích phù hợp</h5>
                    <p class="text-muted small mb-3">Hãy khám phá bản đồ Đà Nẵng và nhấn biểu tượng trái tim để lưu các điểm đến bạn thích!</p>
                    <router-link to="/client/kham-pha-dia-diem" class="btn btn-pink text-white rounded-pill px-4 mx-auto">
                        <i class="bx bx-compass me-1"></i>Khám Phá Địa Điểm Ngay
                    </router-link>
                </div>
                <div v-else class="row g-3 g-md-4">
                    <div 
                        v-for="diaDiem in diaDiemDaLoc" 
                        :key="diaDiem.id"
                        class="col-md-6"
                    >
                        <div class="card poi-card border rounded-4 shadow-sm h-100 overflow-hidden bg-white d-flex flex-column">
                            <!-- Card Media Wrap -->
                            <div class="position-relative poi-media-wrap">
                                <img :src="diaDiem.hinh_anh" class="w-100 h-100 object-fit-cover cursor-pointer" :alt="diaDiem.ten" @click="diDenChiTiet(diaDiem)">

                                <!-- Top overlay action icons -->
                                <div class="position-absolute top-0 start-0 w-100 p-2 d-flex justify-content-between align-items-center">
                                    <button 
                                        type="button" 
                                        class="btn btn-select-poi rounded-circle"
                                        :class="{ selected: daChonChoAi(diaDiem.id) }"
                                        @click="batTatChonDiem(diaDiem)"
                                    >
                                        <i class="bx" :class="daChonChoAi(diaDiem.id) ? 'bx-check' : ''"></i>
                                    </button>
                                    <div class="d-flex align-items-center gap-1">
                                        <button
                                            type="button"
                                            class="btn btn-media-round rounded-circle"
                                            @click.stop="moModalGanBoSuuTap(diaDiem)"
                                            title="Lưu vào Bộ sưu tập"
                                        >
                                            <i class="bx bx-folder-plus text-primary"></i>
                                        </button>
                                        <button 
                                            type="button" 
                                            class="btn btn-media-round rounded-circle"
                                            :class="{ active: diaDiem.daThich }"
                                            @click="batTatYeuThich(diaDiem)"
                                            title="Bỏ lưu yêu thích"
                                        >
                                            <i class="bx" :class="diaDiem.daThich ? 'bxs-heart text-pink' : 'bx-heart'"></i>
                                        </button>
                                    </div>
                                </div>

                                <!-- Bottom distance & hours pill over image -->
                                <div class="media-bottom-pill position-absolute bottom-0 start-0 m-2 px-2 py-1 rounded-pill small d-flex align-items-center gap-2">
                                    <span class="d-flex align-items-center gap-1">
                                        <i class="bx bx-map-pin"></i>{{ diaDiem.khoang_cach }}
                                    </span>
                                    <span>•</span>
                                    <span class="d-flex align-items-center gap-1">
                                        <i class="bx bx-time"></i>{{ diaDiem.gio_mo_cua }}
                                    </span>
                                </div>
                            </div>

                            <!-- Card Body -->
                            <div class="card-body p-3 d-flex flex-column flex-grow-1">
                                <!-- Tags -->
                                <div class="d-flex flex-wrap gap-1 mb-2">
                                    <span v-for="the in diaDiem.tags" :key="the" class="badge badge-poi-tag rounded-pill px-2 py-0">
                                        {{ the }}
                                    </span>
                                </div>

                                <!-- Title -->
                                <h2 class="h6 fw-bold text-dark poi-title mb-1 text-truncate" :title="diaDiem.ten">
                                    {{ diaDiem.ten }}
                                </h2>

                                <!-- Address -->
                                <p class="text-secondary small poi-address mb-2 text-truncate" :title="diaDiem.dia_chi">
                                    {{ diaDiem.dia_chi }}
                                </p>

                                <!-- Rating & Price line -->
                                <div class="d-flex justify-content-between align-items-center small text-secondary mt-auto mb-3 pt-2 border-top">
                                    <div class="d-flex align-items-center gap-1">
                                        <i class="bx bxs-star text-warning"></i>
                                        <strong class="text-dark">{{ diaDiem.diem_danh_gia }}</strong>
                                        <span class="text-muted">({{ diaDiem.luot_danh_gia }})</span>
                                    </div>
                                    <div class="poi-price-info fw-semibold" :class="diaDiem.gia_ve_class || 'text-teal'">
                                        {{ diaDiem.gia_ve }}
                                    </div>
                                </div>

                                <!-- Action Button: Added to AI vs Add to AI -->
                                <button 
                                    v-if="daChonChoAi(diaDiem.id)"
                                    type="button" 
                                    class="btn btn-added-ai rounded-pill w-100 py-1 small fw-bold text-pink d-flex align-items-center justify-content-center gap-1 border border-pink-subtle"
                                    @click="batTatChonDiem(diaDiem)"
                                >
                                    <i class="bx bx-check fs-6"></i>
                                    <span>Đã Trong Lịch Trình AI</span>
                                </button>

                                <button 
                                    v-else
                                    type="button" 
                                    class="btn btn-add-ai rounded-pill w-100 py-1 small fw-bold text-secondary d-flex align-items-center justify-content-center gap-1 border"
                                    @click="batTatChonDiem(diaDiem)"
                                >
                                    <i class="bx bx-plus fs-6"></i>
                                    <span>Thêm vào Lịch Trình AI</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Column: Sticky AI Route Optimizer Sidebar (4 Cols) -->
            <div class="col-lg-4">
                <div class="ai-sticky-sidebar d-flex flex-column gap-3">
                    <!-- Widget 1: Bộ Lọc Điểm AI Sẵn Sàng -->
                    <div class="card border rounded-4 shadow-sm p-3 p-md-4 bg-white">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <div class="ai-box-icon rounded-3 text-pink d-flex align-items-center justify-content-center">
                                    <i class="bx bx-cube fs-4"></i>
                                </div>
                                <div>
                                    <h2 class="h6 fw-bold text-dark mb-0">Bộ Lọc Điểm AI Sẵn Sàng</h2>
                                    <small class="text-muted" style="font-size: 0.72rem;">Thuật toán tối ưu tuyến đường</small>
                                </div>
                            </div>
                            <span class="badge bg-pink text-white rounded-pill px-2 py-1 small">
                                {{ dsIdDiemDaChon.length }} điểm đã chọn
                            </span>
                        </div>

                        <!-- 2 KPI Mini Cards -->
                        <div class="row g-2 mb-3">
                            <div class="col-6">
                                <div class="kpi-mini-card p-2 rounded-3 border bg-light text-center">
                                    <div class="text-muted text-uppercase" style="font-size: 0.65rem;">Quãng Đường</div>
                                    <div class="fw-bold fs-6 text-dark mt-1">{{ quangDuongUocTinh }} km</div>
                                    <div class="text-teal small" style="font-size: 0.7rem;">Tối ưu OpenFreeMap</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="kpi-mini-card p-2 rounded-3 border bg-light text-center">
                                    <div class="text-muted text-uppercase" style="font-size: 0.65rem;">Thời Gian</div>
                                    <div class="fw-bold fs-6 text-dark mt-1">{{ thoiGianUocTinh }} giờ</div>
                                    <div class="text-muted small" style="font-size: 0.7rem;">Phù hợp {{ Math.max(1, Math.ceil(dsIdDiemDaChon.length / 4)) }} ngày</div>
                                </div>
                            </div>
                        </div>

                        <!-- TSP Sequence Timeline -->
                        <div class="tsp-sequence-box p-3 rounded-4 bg-light border mb-3">
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <span class="text-pink fw-bold text-uppercase" style="font-size: 0.7rem;">
                                    <i class="bx bx-trip me-1"></i>Thứ tự đề xuất (AI TSP):
                                </span>
                                <a href="javascript:void(0)" class="text-secondary text-decoration-none small" style="font-size: 0.7rem;" @click="xuLyDaoNguocLoTrinh">
                                    Đổi vị trí xuất phát
                                </a>
                            </div>

                            <div class="tsp-timeline-list d-flex flex-column gap-2 position-relative">
                                <div 
                                    v-for="(buoc, chiSo) in cacBuocTsp" 
                                    :key="buoc.id"
                                    class="d-flex align-items-center justify-content-between small tsp-step-item"
                                >
                                    <div class="d-flex align-items-center gap-2 text-truncate me-2">
                                        <span class="tsp-step-circle text-white fw-bold">{{ chiSo + 1 }}</span>
                                        <span class="text-dark fw-semibold text-truncate">{{ buoc.tieuDe }}</span>
                                    </div>
                                    <span class="text-primary fw-bold font-monospace flex-shrink-0" style="font-size: 0.75rem;">
                                        {{ buoc.thoiGian }}
                                    </span>
                                </div>
                            </div>
                        </div>

                    <button type="button" class="btn btn-run-ai-tsp w-100 rounded-pill py-2 fw-bold text-white shadow-sm d-flex align-items-center justify-content-center gap-2" @click="chayThuatToanToiUu">
                        <i class="bx bx-navigation fs-5"></i>
                        <span>Chạy Thuật Toán Tối Ưu Cho {{ dsIdDiemDaChon.length }} Điểm Này</span>
                    </button>
                    </div>

                    <!-- Widget 2: Cấu Hình AI Cá Nhân -->
                    <div class="card border rounded-4 shadow-sm p-3 p-md-4 bg-white">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-slider-alt text-secondary fs-5"></i>
                                <h3 class="h6 fw-bold text-dark mb-0 text-uppercase" style="font-size: 0.82rem;">Cấu Hình AI Cá Nhân</h3>
                            </div>
                            <a href="javascript:void(0)" class="text-pink small text-decoration-none fw-semibold" @click="hienModalCauHinh = true">
                                Tùy biến
                            </a>
                        </div>

                        <div class="d-flex flex-column gap-2 small">
                            <div class="d-flex justify-content-between align-items-center p-2 rounded-3 border bg-light">
                                <span class="d-flex align-items-center gap-2 text-secondary">
                                    <i class="bx bx-cycling text-teal fs-6"></i>Phương tiện ưu tiên
                                </span>
                                <span class="fw-bold text-dark">{{ phuongTienUuTien }}</span>
                            </div>

                            <div class="d-flex justify-content-between align-items-center p-2 rounded-3 border bg-light">
                                <span class="d-flex align-items-center gap-2 text-secondary">
                                    <i class="bx bx-coffee text-purple fs-6"></i>Nhịp độ di chuyển
                                </span>
                                <span class="fw-bold text-dark">{{ nhipDoThamQuan }}</span>
                            </div>

                            <div class="d-flex justify-content-between align-items-center p-2 rounded-3 border bg-light">
                                <span class="d-flex align-items-center gap-2 text-secondary">
                                    <i class="bx bx-sun text-warning fs-6"></i>Tránh nắng gắt 12h-14h
                                </span>
                                <span class="badge bg-pink text-white rounded-pill px-2 py-1">Đang kích hoạt</span>
                            </div>
                        </div>
                    </div>

                    <!-- Widget 3: Phân Bổ Bản Đồ OpenFreeMap -->
                    <div class="card border rounded-4 shadow-sm p-3 bg-white">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <div class="d-flex align-items-center gap-2">
                                <i class="bx bx-map-pin text-pink"></i>
                                <strong class="small text-dark text-uppercase" style="font-size: 0.8rem;">Phân Bổ Bản Đồ OpenFreeMap</strong>
                            </div>
                            <span class="text-muted small" style="font-size: 0.7rem;">Bản đồ OpenFreeMap</span>
                        </div>
                        <div class="map-mini-wrap rounded-4 overflow-hidden position-relative border" style="height: 260px;">
                            <div id="favoritesMiniMap" class="w-100 h-100"></div>
                            <div class="position-absolute bottom-0 start-0 w-100 p-2 text-center text-white small" style="background: rgba(23, 50, 77, 0.78); backdrop-filter: blur(4px); font-size: 0.72rem; z-index: 500; pointer-events: none;">
                                <i class="bx bx-check-circle text-teal me-1"></i>
                                <span v-if="daToiUuLoTrinh">Lộ trình tối ưu {{ dsIdThuTuToiUu.length }} điểm ({{ quangDuongUocTinh }} km)</span>
                                <span v-else>{{ diaDiemDaLoc.length }} điểm yêu thích trên bản đồ Đà Nẵng</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal: Tạo bộ sưu tập mới -->
        <div class="modal fade" :class="{ show: hienModalTaoBoSuuTap }" :style="{ display: hienModalTaoBoSuuTap ? 'block' : 'none' }" tabindex="-1" v-if="hienModalTaoBoSuuTap">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <h5 class="modal-title fw-bold text-dark">Tạo Bộ Sưu Tập Mới</h5>
                        <button type="button" class="btn-close" @click="hienModalTaoBoSuuTap = false"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Tên bộ sưu tập *</label>
                            <input type="text" class="form-control rounded-pill" placeholder="VD: Cafe view biển, Quán ăn đêm..." v-model="tenBoSuuTapMoi">
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Mô tả ngắn</label>
                            <textarea class="form-control rounded-3" rows="2" placeholder="Ghi chú về bộ sưu tập này..." v-model="moTaBoSuuTapMoi"></textarea>
                        </div>
                        <div v-if="tatCaDiaDiem.length > 0">
                            <label class="form-label small fw-bold">Chọn địa điểm đưa vào bộ sưu tập ({{ dsIdDiemBoSuuTapMoi.length }} đã chọn)</label>
                            <div class="border rounded-3 p-2 bg-light" style="max-height: 190px; overflow-y: auto;">
                                <label
                                    v-for="diaDiem in tatCaDiaDiem"
                                    :key="diaDiem.id"
                                    class="d-flex align-items-center gap-2 p-2 rounded-2 bg-white border mb-1 cursor-pointer small"
                                >
                                    <input type="checkbox" class="form-check-input mt-0" :value="diaDiem.id" v-model="dsIdDiemBoSuuTapMoi">
                                    <img :src="diaDiem.hinh_anh" class="rounded-2 object-fit-cover flex-shrink-0" style="width: 34px; height: 28px;" :alt="diaDiem.ten">
                                    <span class="fw-semibold text-dark text-truncate">{{ diaDiem.ten }}</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-secondary rounded-pill px-4" @click="hienModalTaoBoSuuTap = false">Hủy</button>
                        <button type="button" class="btn btn-pink text-white rounded-pill px-4" @click="xuLyTaoBoSuuTap">Tạo mới</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal: Tùy biến cấu hình AI -->
        <div class="modal fade" :class="{ show: hienModalCauHinh }" :style="{ display: hienModalCauHinh ? 'block' : 'none' }" tabindex="-1" v-if="hienModalCauHinh">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <h5 class="modal-title fw-bold text-dark">Tùy Biến Cấu Hình AI Cá Nhân</h5>
                        <button type="button" class="btn-close" @click="hienModalCauHinh = false"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Phương tiện ưu tiên</label>
                            <select class="form-select rounded-pill" v-model="phuongTienUuTien">
                                <option value="Xe máy / Grab">Xe máy / Grab</option>
                                <option value="Ô tô tự lái">Ô tô tự lái / Thuê có tài xế</option>
                                <option value="Đi bộ / Xe buýt">Đi bộ / Xe buýt</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-bold">Nhịp độ tham quan</label>
                            <select class="form-select rounded-pill" v-model="nhipDoThamQuan">
                                <option value="Thong thả, chill">Thong thả, chill (2–3 điểm/ngày)</option>
                                <option value="Vừa phải">Vừa phải (3–4 điểm/ngày)</option>
                                <option value="Dày đặc">Dày đặc (4+ điểm/ngày)</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-pink text-white rounded-pill px-4" @click="luuCauHinhAi">Lưu cấu hình</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal: Gán địa điểm vào Bộ Sưu Tập -->
        <div class="modal fade" :class="{ show: hienModalGanBoSuuTap }" :style="{ display: hienModalGanBoSuuTap ? 'block' : 'none' }" tabindex="-1" v-if="hienModalGanBoSuuTap && diemDangGan">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-bottom">
                        <h5 class="modal-title fw-bold text-dark mb-0">Lưu "{{ diemDangGan.ten }}" vào Bộ Sưu Tập</h5>
                        <button type="button" class="btn-close" @click="hienModalGanBoSuuTap = false"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div v-if="boSuuTapTuyChinh.length === 0" class="text-center py-3 text-muted small">
                            <p class="mb-2">Bạn chưa có bộ sưu tập nào.</p>
                            <button type="button" class="btn btn-sm btn-outline-primary rounded-pill px-3" @click="hienModalGanBoSuuTap = false; moModalTaoBoSuuTap()">
                                <i class="bx bx-plus me-1"></i>Tạo Bộ Sưu Tập Mới
                            </button>
                        </div>
                        <div v-else class="d-flex flex-column gap-2">
                            <label
                                v-for="boSuuTap in boSuuTapTuyChinh"
                                :key="boSuuTap.id"
                                class="d-flex align-items-center justify-content-between p-3 rounded-3 border bg-light cursor-pointer"
                            >
                                <div class="d-flex align-items-center gap-2">
                                    <input
                                        type="checkbox"
                                        class="form-check-input mt-0"
                                        :checked="(boSuuTap.poiIds || []).includes(diemDangGan.id)"
                                        @change="batTatDiemTrongBoSuuTap(boSuuTap, diemDangGan.id)"
                                    >
                                    <div>
                                        <strong class="text-dark small d-block">{{ boSuuTap.label }}</strong>
                                        <span class="text-muted" style="font-size: 0.72rem;">{{ (boSuuTap.poiIds || []).length }} địa điểm</span>
                                    </div>
                                </div>
                                <i class="bx bx-folder text-teal fs-5"></i>
                            </label>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" class="btn btn-pink text-white rounded-pill px-4" @click="hienModalGanBoSuuTap = false">Xong</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="modal-backdrop fade show" v-if="hienModalTaoBoSuuTap || hienModalCauHinh || hienModalGanBoSuuTap" @click="dongTatCaModal"></div>
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer } from '@/utils/openfreemap';

export default {
    name: 'DiemDenYeuThichComponent',
    data() {
        return {
            dangTai: false,
            tuKhoaTimKiem: '',
            danhMucDaChon: 'all',
            quanHuyenDaChon: 'all',
            tieuChiSapXep: 'recent',
            hienModalTaoBoSuuTap: false,
            hienModalCauHinh: false,
            hienModalGanBoSuuTap: false,
            diemDangGan: null,
            tenBoSuuTapMoi: '',
            moTaBoSuuTapMoi: '',
            dsIdDiemBoSuuTapMoi: [],
            phuongTienUuTien: 'Xe máy / Grab',
            nhipDoThamQuan: 'Thong thả, chill',
            dsIdDiemDaChon: [],
            boSuuTapTuyChinh: [],
            cacBuocTsp: [],
            daToiUuLoTrinh: false,
            dsIdThuTuToiUu: [],
            soKmToiUu: null,
            tatCaDiaDiem: []
        };
    },
    computed: {
        danhMucBoSuuTap() {
            const coBan = [
                { id: 'all', label: 'Tất cả đã lưu', count: this.tatCaDiaDiem.length, icon: 'bx bx-bookmark' }
            ];
            const tapIdHopLe = new Set(this.tatCaDiaDiem.map(p => p.id));
            const boSuuTapNguoiDung = this.boSuuTapTuyChinh.map(boSuuTap => ({
                ...boSuuTap,
                count: Array.isArray(boSuuTap.poiIds) ? boSuuTap.poiIds.filter(id => tapIdHopLe.has(id)).length : 0
            }));
            return [...coBan, ...boSuuTapNguoiDung];
        },
        danhSachQuanHuyen() {
            const coBan = [{ khoa: 'all', nhan: `Tất cả (${this.tatCaDiaDiem.length})` }];
            const bangQuanHuyen = {};
            this.tatCaDiaDiem.forEach(p => {
                const tenQuan = p.quanHuyen || 'Đà Nẵng';
                if (!bangQuanHuyen[tenQuan]) {
                    bangQuanHuyen[tenQuan] = { khoa: tenQuan, ten: tenQuan, dem: 0 };
                }
                bangQuanHuyen[tenQuan].dem++;
            });
            Object.values(bangQuanHuyen).forEach(q => {
                coBan.push({ khoa: q.khoa, nhan: `${q.ten} (${q.dem})` });
            });
            return coBan;
        },
        diaDiemDaLoc() {
            let danhSach = [...this.tatCaDiaDiem];

            if (this.tuKhoaTimKiem.trim()) {
                const tuKhoa = this.tuKhoaTimKiem.toLowerCase().trim();
                danhSach = danhSach.filter(diaDiem =>
                    diaDiem.ten.toLowerCase().includes(tuKhoa) ||
                    diaDiem.dia_chi.toLowerCase().includes(tuKhoa) ||
                    diaDiem.tags.some(the => the.toLowerCase().includes(tuKhoa))
                );
            }

            if (this.danhMucDaChon !== 'all') {
                const boSuuTapHienTai = this.boSuuTapTuyChinh.find(c => c.id === this.danhMucDaChon);
                const dsIdChoPhep = boSuuTapHienTai && Array.isArray(boSuuTapHienTai.poiIds) ? boSuuTapHienTai.poiIds : [];
                danhSach = danhSach.filter(diaDiem => dsIdChoPhep.includes(diaDiem.id));
            }

            if (this.quanHuyenDaChon !== 'all') {
                danhSach = danhSach.filter(diaDiem => diaDiem.quanHuyen === this.quanHuyenDaChon);
            }

            if (this.tieuChiSapXep === 'rating') {
                danhSach.sort((a, b) => parseFloat(b.diem_danh_gia) - parseFloat(a.diem_danh_gia));
            } else if (this.tieuChiSapXep === 'distance') {
                danhSach.sort((a, b) => (a.soKmKhoangCach || 99) - (b.soKmKhoangCach || 99));
            }

            return danhSach;
        },
        quangDuongUocTinh() {
            if (this.daToiUuLoTrinh && this.soKmToiUu !== null) {
                return Number(this.soKmToiUu).toFixed(1);
            }
            return (this.dsIdDiemDaChon.length * 3.4).toFixed(1);
        },
        thoiGianUocTinh() {
            return (this.dsIdDiemDaChon.length * 1.5).toFixed(1);
        }
    },
    watch: {
        diaDiemDaLoc() {
            this.$nextTick(() => {
                this.veBanDoNho();
            });
        }
    },
    mounted() {
        this.taiBoSuuTapTuBoNho();
        this.taiDiaDiemYeuThich();
        this.$nextTick(() => {
            this.veBanDoNho();
        });
    },
    beforeUnmount() {
        if (this._banDoNho) {
            this._banDoNho.remove();
            this._banDoNho = null;
            this._lopDiemBanDoNho = null;
            this._lopTuyenBanDoNho = null;
        }
    },
    methods: {
        taiDiaDiemYeuThich() {
            this.dangTai = true;
            api.get('/api/khach-hang/dia-diem-yeu-thich/get-data')
                .then(res => {
                    if (res.data.status && Array.isArray(res.data.data)) {
                        this.tatCaDiaDiem = res.data.data.map(p => ({
                            id: p.id,
                            ma_dia_diem: p.ma_dia_diem,
                            ten: p.name,
                            dia_chi: p.dia_chi || p.district,
                            khoang_cach: p.ten_huyen || 'Đà Nẵng',
                            soKmKhoangCach: 3.5,
                            gio_mo_cua: p.hours || '07:00 – 18:00',
                            tags: p.tags && p.tags.length ? p.tags : ['#YêuThích', '#ĐàNẵng'],
                            diem_danh_gia: p.rating || '4.8',
                            luot_danh_gia: (p.review_count || 0) + ' đánh giá',
                            gia_ve: p.ticketPrice || 'Vé: Miễn phí',
                            gia_ve_class: p.gia_tham_khao > 0 ? 'text-purple' : 'text-teal',
                            hinh_anh: p.image || 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&auto=format&fit=crop&q=80',
                            danhMuc: p.category || 'Khám phá',
                            quanHuyen: p.ten_huyen || 'Đà Nẵng',
                            vi_do: p.vi_do ? parseFloat(p.vi_do) : null,
                            kinh_do: p.kinh_do ? parseFloat(p.kinh_do) : null,
                            daThich: true
                        }));
                        this.dsIdDiemDaChon = this.tatCaDiaDiem.map(p => p.id);
                        this.taoLaiCacBuocTsp();
                        this.$nextTick(() => {
                            this.veBanDoNho();
                        });
                    }
                })
                .catch(() => {})
                .finally(() => {
                    this.dangTai = false;
                });
        },
        taoLaiCacBuocTsp() {
            const dsDaChon = this.tatCaDiaDiem.filter(p => this.dsIdDiemDaChon.includes(p.id));
            this.cacBuocTsp = dsDaChon.slice(0, 5).map((p, chiSo) => ({
                id: p.id,
                tieuDe: p.ten.length > 25 ? p.ten.substring(0, 25) + '...' : p.ten,
                thoiGian: ['08:30', '11:00', '14:30', '17:00', '19:30'][chiSo] || '20:00'
            }));
        },
        diDenChiTiet(diaDiem) {
            this.$router.push({ path: '/client/chi-tiet-danh-gia', query: { id: diaDiem.id } });
        },
        batTatYeuThich(diaDiem) {
            api.post('/api/khach-hang/dia-diem-yeu-thich/toggle', { ma_dia_diem: diaDiem.id || diaDiem.ma_dia_diem })
                .then(res => {
                    if (res.data.status) {
                        if (!res.data.is_favorited) {
                            this.tatCaDiaDiem = this.tatCaDiaDiem.filter(x => x.id !== diaDiem.id);
                            this.dsIdDiemDaChon = this.dsIdDiemDaChon.filter(id => id !== diaDiem.id);
                            this.taoLaiCacBuocTsp();
                        }
                        if (this.$toast) this.$toast.success(res.data.message);
                    }
                })
                .catch(() => {
                    if (this.$toast) this.$toast.error('Không thể cập nhật trạng thái yêu thích.');
                });
        },
        daChonChoAi(id) {
            return this.dsIdDiemDaChon.includes(id);
        },
        batTatChonDiem(diaDiem) {
            const chiSo = this.dsIdDiemDaChon.indexOf(diaDiem.id);
            if (chiSo >= 0) {
                this.dsIdDiemDaChon.splice(chiSo, 1);
            } else {
                this.dsIdDiemDaChon.push(diaDiem.id);
            }
            this.daToiUuLoTrinh = false;
            this.dsIdThuTuToiUu = [];
            this.soKmToiUu = null;
            this.taoLaiCacBuocTsp();
            this.$nextTick(() => {
                this.veBanDoNho();
            });
        },
        tinhKhoangCachKm(viDo1, kinhDo1, viDo2, kinhDo2) {
            const doiRadian = doGoc => (doGoc * Math.PI) / 180;
            const banKinhTraiDat = 6371;
            const dLat = doiRadian(viDo2 - viDo1);
            const dLng = doiRadian(kinhDo2 - kinhDo1);
            const a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(doiRadian(viDo1)) * Math.cos(doiRadian(viDo2)) *
                Math.sin(dLng / 2) * Math.sin(dLng / 2);
            return banKinhTraiDat * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        },
        chayThuatToanToiUu() {
            if (this.dsIdDiemDaChon.length === 0) {
                if (this.$toast) this.$toast.warning('Vui lòng chọn ít nhất 1 địa điểm để chạy thuật toán!');
                return;
            }
            const dsDaChon = this.tatCaDiaDiem.filter(p => this.dsIdDiemDaChon.includes(p.id));
            if (dsDaChon.length === 0) return;

            // Nearest-Neighbor TSP dựa trên tọa độ thực tế
            const conLai = [...dsDaChon];
            const daSapXep = [conLai.shift()];
            let tongKm = 0;

            while (conLai.length > 0) {
                const diemCuoi = daSapXep[daSapXep.length - 1];
                let chiSoTotNhat = 0;
                let khoangCachNganNhat = Infinity;

                conLai.forEach((ungVien, chiSo) => {
                    if (diemCuoi.vi_do && diemCuoi.kinh_do && ungVien.vi_do && ungVien.kinh_do) {
                        const kc = this.tinhKhoangCachKm(diemCuoi.vi_do, diemCuoi.kinh_do, ungVien.vi_do, ungVien.kinh_do);
                        if (kc < khoangCachNganNhat) {
                            khoangCachNganNhat = kc;
                            chiSoTotNhat = chiSo;
                        }
                    }
                });

                if (khoangCachNganNhat < Infinity) {
                    tongKm += khoangCachNganNhat * 1.25; // Hệ số đường bộ thực tế
                } else {
                    tongKm += 2.5;
                }
                daSapXep.push(conLai.splice(chiSoTotNhat, 1)[0]);
            }

            this.dsIdThuTuToiUu = daSapXep.map(p => p.id);
            this.soKmToiUu = tongKm;
            this.daToiUuLoTrinh = true;

            const phutBatDau = 8 * 60 + 30;
            this.cacBuocTsp = daSapXep.map((p, chiSo) => {
                const tongPhut = phutBatDau + chiSo * 90;
                const gio = String(Math.floor(tongPhut / 60) % 24).padStart(2, '0');
                const phut = String(tongPhut % 60).padStart(2, '0');
                return {
                    id: p.id,
                    tieuDe: p.ten.length > 25 ? p.ten.substring(0, 25) + '...' : p.ten,
                    thoiGian: `${gio}:${phut}`
                };
            });

            this.$nextTick(() => {
                this.veBanDoNho();
            });
            if (this.$toast) {
                this.$toast.success(`Đã tối ưu lộ trình ${daSapXep.length} điểm ngay trên bản đồ!`);
            }
        },
        veBanDoNho() {
            const phanTu = document.getElementById('favoritesMiniMap');
            if (!phanTu) return;

            if (!this._banDoNho) {
                this._banDoNho = banDoLib.map('favoritesMiniMap', {
                    zoomControl: false,
                    attributionControl: false
                }).setView([16.0544, 108.2022], 12);

                createOpenFreeMapLayer().addTo(this._banDoNho);
                banDoLib.control.zoom({ position: 'topright' }).addTo(this._banDoNho);
                this._lopDiemBanDoNho = banDoLib.layerGroup().addTo(this._banDoNho);
                this._lopTuyenBanDoNho = banDoLib.layerGroup().addTo(this._banDoNho);
            }

            setTimeout(() => {
                if (this._banDoNho) this._banDoNho.invalidateSize();
            }, 250);

            if (this._lopDiemBanDoNho) this._lopDiemBanDoNho.clearLayers();
            if (this._lopTuyenBanDoNho) this._lopTuyenBanDoNho.clearLayers();

            const khungBao = [];

            if (this.daToiUuLoTrinh && this.dsIdThuTuToiUu.length > 0) {
                // Chế độ đã chạy thuật toán: hiển thị số thứ tự 1, 2, 3... và đường đi
                const dsDiemDaSapXep = this.dsIdThuTuToiUu
                    .map(id => this.tatCaDiaDiem.find(p => p.id === id))
                    .filter(p => p && p.vi_do && p.kinh_do && !isNaN(p.vi_do) && !isNaN(p.kinh_do));

                const danhSachLatLng = [];
                dsDiemDaSapXep.forEach((diaDiem, chiSo) => {
                    const toaDo = [diaDiem.vi_do, diaDiem.kinh_do];
                    danhSachLatLng.push(toaDo);
                    khungBao.push(toaDo);

                    const bieuTuong = banDoLib.divIcon({
                        className: 'fav-route-pin',
                        html: `<div style="background:#126782;color:#fff;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.35);">${chiSo + 1}</div>`,
                        iconSize: [26, 26],
                        iconAnchor: [13, 13],
                        popupAnchor: [0, -13]
                    });

                    const diemDanhDau = banDoLib.marker(toaDo, { icon: bieuTuong });
                    diemDanhDau.bindPopup(
                        `<div style="font-size:12px;line-height:1.4;">
                            <span style="color:#126782;font-weight:700;">Điểm #${chiSo + 1}</span><br/>
                            <strong style="color:#17324D;">${diaDiem.ten}</strong><br/>
                            <span style="color:#5F7A91;">${diaDiem.dia_chi || diaDiem.quanHuyen}</span>
                        </div>`
                    );
                    diemDanhDau.addTo(this._lopDiemBanDoNho);
                });

                if (danhSachLatLng.length >= 2) {
                    const duongNoiDuPhong = banDoLib.polyline(danhSachLatLng, {
                        color: '#0284C7',
                        weight: 4,
                        opacity: 0.85,
                        dashArray: '6, 6'
                    }).addTo(this._lopTuyenBanDoNho);

                    // Thử lấy đường đi thực tế từ OSRM nếu khả dụng
                    const chuoiToaDo = dsDiemDaSapXep.map(p => `${p.kinh_do},${p.vi_do}`).join(';');
                    fetch(`https://router.project-osrm.org/route/v1/driving/${chuoiToaDo}?overview=full&geometries=geojson`)
                        .then(r => r.json())
                        .then(duLieu => {
                            if (!this.daToiUuLoTrinh || !this._lopTuyenBanDoNho) return;
                            if (duLieu && duLieu.routes && duLieu.routes[0] && duLieu.routes[0].geometry && duLieu.routes[0].geometry.coordinates) {
                                const toaDoDuong = duLieu.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
                                this._lopTuyenBanDoNho.clearLayers();
                                banDoLib.polyline(toaDoDuong, {
                                    color: '#0284C7',
                                    weight: 4.5,
                                    opacity: 0.92,
                                    lineJoin: 'round',
                                    lineCap: 'round'
                                }).addTo(this._lopTuyenBanDoNho);
                                if (duLieu.routes[0].distance) {
                                    this.soKmToiUu = duLieu.routes[0].distance / 1000;
                                }
                            }
                        })
                        .catch(() => {
                            // Giữ nguyên đường nối duongNoiDuPhong nếu OSRM không phản hồi
                            void duongNoiDuPhong;
                        });
                }
            } else {
                // Chế độ chưa chạy thuật toán: chỉ hiển thị ghim các địa điểm yêu thích
                this.diaDiemDaLoc.forEach(diaDiem => {
                    if (diaDiem.vi_do && diaDiem.kinh_do && !isNaN(diaDiem.vi_do) && !isNaN(diaDiem.kinh_do)) {
                        const toaDo = [diaDiem.vi_do, diaDiem.kinh_do];
                        khungBao.push(toaDo);

                        const daChon = this.daChonChoAi(diaDiem.id);
                        const bieuTuong = banDoLib.divIcon({
                            className: 'fav-poi-pin',
                            html: `<div style="background:${daChon ? '#17BEBB' : '#126782'};color:#fff;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.3);"><i class='bx bxs-heart'></i></div>`,
                            iconSize: [22, 22],
                            iconAnchor: [11, 11],
                            popupAnchor: [0, -11]
                        });

                        const diemDanhDau = banDoLib.marker(toaDo, { icon: bieuTuong });
                        diemDanhDau.bindPopup(
                            `<div style="font-size:12px;line-height:1.4;">
                                <strong style="color:#17324D;">${diaDiem.ten}</strong><br/>
                                <span style="color:#5F7A91;">${diaDiem.dia_chi || diaDiem.quanHuyen}</span>
                            </div>`
                        );
                        diemDanhDau.addTo(this._lopDiemBanDoNho);
                    }
                });
            }

            if (khungBao.length === 1) {
                this._banDoNho.setView(khungBao[0], 14);
            } else if (khungBao.length > 1) {
                this._banDoNho.fitBounds(khungBao, { padding: [32, 32], maxZoom: 14 });
            }
        },
        xuLyDaoNguocLoTrinh() {
            this.cacBuocTsp.reverse();
            if (this.daToiUuLoTrinh && this.dsIdThuTuToiUu.length > 1) {
                this.dsIdThuTuToiUu.reverse();
                this.$nextTick(() => {
                    this.veBanDoNho();
                });
            }
            if (this.$toast) this.$toast.info('Đã đảo ngược thứ tự các chặng di chuyển!');
        },
        luuCauHinhAi() {
            this.hienModalCauHinh = false;
            if (this.$toast) this.$toast.success('Đã lưu cấu hình AI cá nhân!');
        },
        taiBoSuuTapTuBoNho() {
            try {
                const duLieuTho = localStorage.getItem('smarttrip_user_collections');
                if (duLieuTho) {
                    const daGiaiMa = JSON.parse(duLieuTho);
                    if (Array.isArray(daGiaiMa)) {
                        this.boSuuTapTuyChinh = daGiaiMa;
                    }
                }
            } catch (e) {
                console.error('Lỗi đọc bộ sưu tập từ localStorage:', e);
            }
        },
        luuBoSuuTapVaoBoNho() {
            try {
                localStorage.setItem('smarttrip_user_collections', JSON.stringify(this.boSuuTapTuyChinh));
            } catch (e) {
                console.error('Lỗi lưu bộ sưu tập vào localStorage:', e);
            }
        },
        moModalTaoBoSuuTap() {
            this.tenBoSuuTapMoi = '';
            this.moTaBoSuuTapMoi = '';
            this.dsIdDiemBoSuuTapMoi = [];
            this.hienModalTaoBoSuuTap = true;
        },
        xuLyTaoBoSuuTap() {
            if (!this.tenBoSuuTapMoi.trim()) {
                if (this.$toast) this.$toast.error('Vui lòng nhập tên bộ sưu tập!');
                return;
            }
            const idMoi = 'custom-' + Date.now();
            this.boSuuTapTuyChinh.push({
                id: idMoi,
                label: this.tenBoSuuTapMoi.trim(),
                desc: this.moTaBoSuuTapMoi.trim(),
                poiIds: [...this.dsIdDiemBoSuuTapMoi],
                icon: 'bx bx-folder'
            });
            this.luuBoSuuTapVaoBoNho();
            if (this.$toast) this.$toast.success(`Đã tạo bộ sưu tập mới: "${this.tenBoSuuTapMoi.trim()}"!`);
            this.hienModalTaoBoSuuTap = false;
            this.tenBoSuuTapMoi = '';
            this.moTaBoSuuTapMoi = '';
            this.dsIdDiemBoSuuTapMoi = [];
            this.danhMucDaChon = idMoi;
        },
        xoaBoSuuTap(idBoSuuTap) {
            this.boSuuTapTuyChinh = this.boSuuTapTuyChinh.filter(c => c.id !== idBoSuuTap);
            this.luuBoSuuTapVaoBoNho();
            if (this.danhMucDaChon === idBoSuuTap) {
                this.danhMucDaChon = 'all';
            }
            if (this.$toast) this.$toast.info('Đã xóa bộ sưu tập.');
        },
        moModalGanBoSuuTap(diaDiem) {
            this.diemDangGan = diaDiem;
            this.hienModalGanBoSuuTap = true;
        },
        batTatDiemTrongBoSuuTap(boSuuTap, idDiaDiem) {
            if (!Array.isArray(boSuuTap.poiIds)) {
                boSuuTap.poiIds = [];
            }
            const chiSo = boSuuTap.poiIds.indexOf(idDiaDiem);
            if (chiSo > -1) {
                boSuuTap.poiIds.splice(chiSo, 1);
            } else {
                boSuuTap.poiIds.push(idDiaDiem);
            }
            this.luuBoSuuTapVaoBoNho();
        },
        dongTatCaModal() {
            this.hienModalTaoBoSuuTap = false;
            this.hienModalCauHinh = false;
            this.hienModalGanBoSuuTap = false;
        }
    }
};
</script>

<style scoped>
.diem-den-yeu-thich-page {
    max-width: 100%;
    overflow-x: hidden;
    color: #17324D;
}

/* Coastal Bootstrap Utility Overrides */
.text-dark { color: #17324D !important; }
.text-secondary { color: #3C5972 !important; }
.text-muted { color: #5F7A91 !important; }
.text-warning { color: #FFB454 !important; }
.text-primary { color: #126782 !important; }
.bg-light { background-color: #F5FAFC !important; }
.border { border-color: #D2E5EE !important; }
.border-top { border-top-color: #D2E5EE !important; }
.border-pink-subtle { border-color: #17BEBB !important; }

/* Color tokens */
.text-pink { color: #126782 !important; }
.text-teal { color: #126782 !important; }
.text-purple { color: #17324D !important; }
.bg-pink { background: linear-gradient(135deg, #126782 0%, #17BEBB 100%) !important; }
.map-mini-wrap .text-teal { color: #17BEBB !important; }

.btn-pink {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border: none;
    color: #ffffff;
}
.btn-pink:hover {
    opacity: 0.94;
    color: #ffffff;
}

/* 1. Header */
.badge-collection-tag {
    background: #F5FAFC;
    color: #126782;
    border: 1px solid #D2E5EE;
}
.btn-new-collection {
    background: #17324D;
    color: #FFB454;
    border: none;
    box-shadow: 0 4px 10px rgba(23, 50, 77, 0.24);
    font-size: 0.88rem;
    transition: all 0.2s;
}
.btn-new-collection:hover {
    opacity: 0.95;
    transform: translateY(-1px);
    color: #FFB454;
}
.btn-create-ai {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
    font-size: 0.88rem;
    transition: all 0.2s;
}
.btn-create-ai:hover {
    opacity: 0.95;
    transform: translateY(-1px);
}

/* 2. Collection Category Pills */
.btn-cat-pill {
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    transition: all 0.2s;
}
.btn-cat-pill:hover {
    background-color: #D2E5EE;
    color: #17324D;
}
.btn-cat-pill.active {
    background: #126782;
    border-color: #126782;
    color: #fff;
    box-shadow: 0 2px 8px rgba(18, 103, 130, 0.28);
}

/* 3. Search & District Pills */
.search-icon {
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #5F7A91;
    font-size: 0.95rem;
}
.search-input {
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
    font-size: 0.82rem;
}
.search-input:focus {
    background-color: #ffffff;
    border-color: #126782;
    box-shadow: 0 0 0 3px rgba(18, 103, 130, 0.14);
}
.btn-district-pill {
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #5F7A91;
    font-size: 0.78rem;
    transition: all 0.2s;
}
.btn-district-pill:hover {
    background-color: #D2E5EE;
    color: #17324D;
}
.btn-district-pill.active {
    background-color: #17324D;
    border-color: #17324D;
    color: #FFB454;
}
.sort-select {
    width: auto;
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
    font-size: 0.82rem;
}

/* 4. POI Cards */
.poi-card {
    border-color: #D2E5EE !important;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.poi-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(23, 50, 77, 0.1) !important;
}
.poi-media-wrap {
    height: 160px;
    overflow: hidden;
}
.btn-select-poi {
    width: 30px;
    height: 30px;
    padding: 0 !important;
    border-radius: 50% !important;
    background-color: rgba(255, 255, 255, 0.95);
    border: 2px solid #D2E5EE;
    color: #fff;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    text-align: center !important;
    backdrop-filter: blur(4px);
    transition: all 0.2s;
    flex-shrink: 0;
}
.btn-select-poi.selected {
    background: #126782;
    border-color: #126782;
    color: #fff;
}
.btn-select-poi i {
    font-size: 16px;
    line-height: 1 !important;
    margin: 0 !important;
    padding: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 100% !important;
    height: 100% !important;
    text-align: center !important;
}
.btn-media-round {
    width: 30px;
    height: 30px;
    padding: 0 !important;
    border-radius: 50% !important;
    background-color: rgba(255, 255, 255, 0.95);
    border: 1px solid #D2E5EE;
    color: #3C5972;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    text-align: center !important;
    backdrop-filter: blur(4px);
    transition: all 0.2s;
    flex-shrink: 0;
}
.btn-media-round:hover {
    background-color: #F5FAFC;
    color: #126782;
}
.btn-media-round i {
    font-size: 16px;
    line-height: 1 !important;
    margin: 0 !important;
    padding: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 100% !important;
    height: 100% !important;
    text-align: center !important;
}
.media-bottom-pill {
    background: rgba(23, 50, 77, 0.84);
    color: #F5FAFC;
    backdrop-filter: blur(4px);
    font-size: 0.72rem;
}
.badge-poi-tag {
    background: #F5FAFC;
    color: #3C5972;
    border: 1px solid #D2E5EE;
    font-size: 0.7rem;
    font-weight: 500;
}
.poi-title {
    font-size: 0.95rem;
}
.poi-address {
    font-size: 0.78rem;
}
.btn-added-ai {
    background: #F5FAFC;
    transition: all 0.2s;
}
.btn-add-ai {
    background: #fff;
    transition: all 0.2s;
}
.btn-add-ai:hover {
    background: #F5FAFC;
    border-color: #126782 !important;
    color: #126782 !important;
}

/* 5. Sticky AI Sidebar */
.ai-sticky-sidebar {
    position: sticky;
    top: 80px;
}
.ai-box-icon {
    width: 38px;
    height: 38px;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
}
.kpi-mini-card {
    border-color: #D2E5EE !important;
}
.tsp-sequence-box {
    border-color: #D2E5EE !important;
}
.tsp-step-circle {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #126782;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    flex-shrink: 0;
}
.btn-run-ai-tsp {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border: none;
    font-size: 0.85rem;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
    transition: all 0.2s;
}
.btn-run-ai-tsp:hover {
    opacity: 0.95;
    transform: translateY(-1px);
}
</style>
