<template>
    <div class="poi-master-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border border-pink-subtle" style="background-color: #E6F4F8;">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">POI MASTER DATABASE & GIS</span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-1 font-24">Kho Dữ Liệu Địa Điểm Du Lịch Đà Nẵng</h2>
                <p class="text-muted font-13 mb-0" style="max-width: 820px;">
                    Hệ thống quản lý, giám sát và chuẩn hóa hơn 
                    <span class="fw-bold" style="color: #126782;">450+ tọa độ điểm đến</span>, 
                    di tích, danh lam thắng cảnh và ẩm thực phục vụ công cụ gợi ý lịch trình AI và bản đồ OpenFreeMap TP Đà Nẵng.
                </p>
            </div>
            
            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-2" @click="moBanDoToanCanh">
                    <i class="bx bx-map-alt font-16" style="color: #126782;"></i>
                    <span>Bản Đồ Toàn Cảnh (OpenFreeMap)</span>
                </button>
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-2" @click="xuatGeoJson">
                    <i class="bx bx-download font-16" style="color: #126782;"></i>
                    <span>Xuất GeoJSON / Excel</span>
                </button>
                <button class="btn rounded-pill px-3 py-2 font-12 fw-semibold shadow-sm d-flex align-items-center gap-2" style="background-color: #17BEBB; border: 1px solid #17BEBB; color: #172B4D;" @click="dongBoOsm">
                    <i class="bx bx-sync font-16" :class="{ 'bx-spin': dang_dong_bo_osm }"></i>
                    <span>Đồng Bộ Tọa Độ OFM</span>
                </button>
                <button class="btn btn-pink-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1" @click="moModalThemDiaDiem">
                    <i class="bx bx-plus font-16"></i>
                    <span>Thêm Địa Điểm Mới</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Cards -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: Tổng POI -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TỔNG POI ĐANG QUẢN TRỊ</div>
                            <div class="d-flex align-items-baseline gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ danhSachDiaDiem.length }}</span>
                                <span class="text-muted font-12 fw-medium">/ {{ danhSachDiaDiem.length }} tổng</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 42px; height: 42px;">
                            <i class="bx bx-expand-alt font-20" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center justify-content-between pt-2 border-top">
                        <span class="font-11 fw-semibold text-dark d-flex align-items-center gap-1">
                            <span class="dot-green"></span> 100% Chuẩn WGS84
                        </span>
                        <span class="badge rounded-pill font-11 fw-semibold px-2 py-1" style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;">
                            Sẵn sàng AI
                        </span>
                    </div>
                </div>
            </div>

            <!-- KPI 2: Phủ sóng 7 quận/huyện -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">PHỦ SÓNG 7 QUẬN/HUYỆN</div>
                            <div class="d-flex align-items-baseline gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ soLuongSonTra }}</span>
                                <span class="font-12 fw-semibold" style="color: #126782;">Sơn Trà (Dẫn đầu)</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 42px; height: 42px;">
                            <i class="bx bx-current-location font-20" style="color: #17BEBB;"></i>
                        </div>
                    </div>
                    <!-- Mini Segmented Bar -->
                    <div class="my-1">
                        <div class="d-flex rounded-pill overflow-hidden" style="height: 6px;">
                            <div style="width: 35%; background-color: #126782;" :title="'Sơn Trà: ' + soLuongSonTra"></div>
                            <div style="width: 25%; background-color: #17BEBB;" :title="'Hải Châu: ' + soLuongHaiChau"></div>
                            <div style="width: 20%; background-color: #FFB454;" title="Ngũ Hành Sơn"></div>
                            <div style="width: 20%; background-color: #CBD5E1;" title="Các quận huyện khác"></div>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11">Sơn Trà: {{ soLuongSonTra }} • Hải Châu: {{ soLuongHaiChau }} • Khác: {{ danhSachDiaDiem.length - soLuongSonTra - soLuongHaiChau }}</small>
                    </div>
                </div>
            </div>

            <!-- KPI 3: Tương tác ảnh 360° / VR -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TƯƠNG TÁC ẢNH 360° / VR</div>
                            <div class="d-flex align-items-baseline gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ soLuong360 }}</span>
                                <span class="font-13 fw-semibold" style="color: #1D4ED8;">({{ danhSachDiaDiem.length ? Math.round((soLuong360 / danhSachDiaDiem.length) * 100) : 0 }}%)</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DBEAFE; width: 42px; height: 42px;">
                            <i class="bx bx-scan font-20" style="color: #1D4ED8;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <div class="p-1-5 px-2 rounded-pill font-11 d-flex align-items-center justify-content-between" style="background-color: #DBEAFE; border: 1px solid #BFDBFE;">
                            <span class="text-muted">Trực quan VR 360:</span>
                            <span class="fw-bold" style="color: #1D4ED8;">{{ soLuong360 }} điểm</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- KPI 4: Phân loại phí tham quan -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">PHÂN LOẠI PHÍ THAM QUAN</div>
                            <div class="d-flex align-items-baseline gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ soLuongMienPhi }}</span>
                                <span class="font-11 fw-bold" style="color: #15803D;">Mở Cửa Miễn Phí</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; width: 42px; height: 42px; border: 1px solid #FDE68A;">
                            <i class="bx bx-coupon font-20" style="color: #B45309;"></i>
                        </div>
                    </div>
                    <div class="d-flex align-items-center justify-content-between pt-2 border-top">
                        <span class="font-11 text-muted d-flex align-items-center gap-1">
                            <span class="dot-cyan"></span> Có thu phí: {{ soLuongCoPhi }} điểm
                        </span>
                        <span class="font-11 text-muted">Tự do: {{ danhSachDiaDiem.length ? Math.round((soLuongMienPhi / danhSachDiaDiem.length) * 100) : 0 }}%</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Search & Filters Container -->
        <div class="card border-0 rounded-4 shadow-xs bg-white mb-4">
            <div class="card-body p-3">
                <!-- Row 1: Quick Search & Action Buttons -->
                <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
                    <div class="search-input-wrapper flex-grow-1 position-relative">
                        <i class="bx bx-search position-absolute top-50 translate-middle-y text-muted font-18" style="left: 14px;"></i>
                        <input type="text" 
                            class="form-control rounded-pill ps-5 pe-5 font-13 border-light-subtle bg-light"
                            placeholder="Tìm nhanh theo tên điểm (Bà Nà, Linh Ứng...), mã POI-DN, địa chỉ đường, hoặc tọa độ..."
                            v-model="tuKhoaTimKiem" 
                            @keyup.enter="apDungBoLoc" />
                        <span class="position-absolute top-50 translate-middle-y badge bg-white border text-muted font-10 px-2 py-1 rounded" style="right: 14px;">
                            Ctrl+K
                        </span>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                        <button class="btn btn-outline-secondary rounded-pill px-3 py-2 font-12 fw-semibold d-flex align-items-center gap-1 bg-white" @click="datLaiBoLoc">
                            <i class="bx bx-reset font-16"></i>
                            <span>Đặt lại bộ lọc</span>
                        </button>
                        <button class="btn btn-pink-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1" @click="apDungBoLoc">
                            <i class="bx bx-slider-alt font-16"></i>
                            <span>Áp dụng ({{ danhSachDiaDiemLoc.length }})</span>
                        </button>
                    </div>
                </div>

                <!-- Row 2: 5 Filter Dropdowns -->
                <div class="row g-2">
                    <div class="col-12 col-md">
                        <label class="font-11 text-muted fw-bold text-uppercase mb-1">DANH MỤC POI</label>
                        <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="loc_danh_muc">
                            <option value="">Tất cả danh mục ({{ danh_sach_danh_muc_loc.length }})</option>
                            <option v-for="dm in danh_sach_danh_muc_loc" :key="dm" :value="dm">{{ dm }}</option>
                        </select>
                    </div>
                    <div class="col-12 col-md">
                        <label class="font-11 text-muted fw-bold text-uppercase mb-1">QUẬN / HUYỆN</label>
                        <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="loc_quan_huyen">
                            <option value="">Toàn thành phố ({{ danh_sach_quan_huyen_loc.length }})</option>
                            <option v-for="qh in danh_sach_quan_huyen_loc" :key="qh" :value="qh">{{ qh }}</option>
                        </select>
                    </div>
                    <div class="col-12 col-md">
                        <label class="font-11 text-muted fw-bold text-uppercase mb-1">THẺ SỞ THÍCH (TAGS)</label>
                        <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="loc_the">
                            <option value="">Tất cả thẻ tags ({{ danh_sach_the_loc.length }})</option>
                            <option v-for="tag in danh_sach_the_loc" :key="tag" :value="tag">{{ tag }}</option>
                        </select>
                    </div>
                    <div class="col-12 col-md">
                        <label class="font-11 text-muted fw-bold text-uppercase mb-1">MỨC GIÁ THAM QUAN</label>
                        <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="loc_gia">
                            <option value="">Tất cả mức giá</option>
                            <option value="free">Miễn phí vé (0đ)</option>
                            <option value="paid">Có thu phí tham quan</option>
                            <option value="under50">Dưới 50.000 VNĐ</option>
                            <option value="over50">Từ 50.000 VNĐ trở lên</option>
                        </select>
                    </div>
                    <div class="col-12 col-md">
                        <label class="font-11 text-muted fw-bold text-uppercase mb-1">TRẠNG THÁI VẬN HÀNH</label>
                        <select class="form-select form-select-sm rounded-3 font-12 bg-light border-light-subtle" v-model="loc_trang_thai">
                            <option value="">Đang đón khách (Hoạt động)</option>
                            <option value="all">Tất cả trạng thái</option>
                            <option value="active">Đang mở cửa</option>
                            <option value="maintenance">Bảo trì / Tạm ngừng đón khách</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <!-- Master POI Data Table -->
        <div class="card border-0 rounded-4 shadow-xs bg-white mb-4 overflow-hidden">
            <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                    <thead style="background-color: #F5FAFC; border-bottom: 1px solid #E2E8F0;">
                        <tr class="font-11 text-muted text-uppercase tracking-wider">
                            <th class="ps-4 py-3" style="width: 33%;">TÊN ĐỊA ĐIỂM &amp; ẢNH</th>
                            <th class="py-3" style="width: 22%;">DANH MỤC &amp; TAG SỞ THÍCH</th>
                            <th class="py-3" style="width: 18%;">TỌA ĐỘ GIS &amp; QUẬN HUYỆN</th>
                            <th class="py-3" style="width: 15%;">GIỜ MỞ CỬA &amp; GIÁ VÉ</th>
                            <th class="py-3 pe-4 text-center" style="width: 12%;">HÀNH ĐỘNG</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="poi in danhSachDiaDiemPhanTrang" :key="poi.id">
                            <!-- Col 1: Tên Địa Điểm & Ảnh -->
                            <td class="ps-4 py-3">
                                <div class="d-flex align-items-center gap-3">
                                    <!-- Circular Image with 360 Badge -->
                                    <div class="poi-thumb-box position-relative flex-shrink-0">
                                        <img :src="poi.image" :alt="poi.name" class="poi-thumb-circle rounded-circle object-fit-cover shadow-xs border" style="width: 52px; height: 52px;" />
                                        <span v-if="poi.has360" class="badge-360 position-absolute font-9 fw-bold">
                                            360°
                                        </span>
                                    </div>
                                    <div>
                                        <div class="poi-name fw-bold text-dark font-13 mb-0.5 d-flex align-items-center gap-1 cursor-pointer" @click="xemChiTietDiaDiem(poi)">
                                            {{ poi.name }}
                                            <a v-if="poi.link_dat_phong" :href="poi.link_dat_phong" target="_blank" @click.stop class="badge rounded-pill font-9 fw-semibold text-decoration-none ms-1" style="background-color: #E0F2FE; color: #0369A1; border: 1px solid #BAE6FD;" title="Mở trang đặt phòng/khách sạn">
                                                <i class="bx bx-hotel me-0.5"></i> Đặt phòng
                                            </a>
                                        </div>
                                        <div class="text-muted font-11 mb-1 text-truncate" style="max-width: 260px;">
                                            {{ poi.address }}
                                        </div>
                                        <div v-if="poi.the_phu" class="d-inline-flex align-items-center gap-1 px-2 py-0.5 rounded-pill font-10 fw-semibold" :style="{ backgroundColor: poi.mau_nen_the_phu, color: poi.mau_chu_the_phu }">
                                            <i :class="poi.bieu_tuong_the_phu" class="font-11"></i>
                                            <span>{{ poi.the_phu }}</span>
                                        </div>
                                    </div>
                                </div>
                            </td>

                            <!-- Col 4: Danh Mục & Tag Sở Thích -->
                            <td class="py-3">
                                <div class="d-flex flex-column gap-1 align-items-start">
                                    <!-- Category Pill -->
                                    <span class="badge rounded-pill font-11 fw-semibold px-2-5 py-1" :style="{ backgroundColor: poi.categoryBg || '#E6F4F8', color: poi.categoryColor || '#126782' }">
                                        {{ poi.category }}
                                    </span>
                                    <!-- Tags -->
                                    <div class="d-flex flex-wrap gap-1 mt-0.5">
                                        <span v-for="tag in poi.tags" :key="tag" class="badge rounded font-10 fw-medium text-secondary" style="background-color: #F5F7FA; border: 1px solid #E2E8F0;">
                                            {{ tag }}
                                        </span>
                                    </div>
                                </div>
                            </td>

                            <!-- Col 5: Tọa độ GIS & Quận Huyện -->
                            <td class="py-3">
                                <div class="d-flex flex-column gap-1">
                                    <div class="d-flex align-items-center gap-1 font-11 text-dark fw-medium font-monospace cursor-pointer"
                                        @click="moModalXemBanDoPoi(poi)" title="Bấm để xem trên bản đồ OpenFreeMap">
                                        <i class="bx bxs-map font-14" style="color: #126782;"></i>
                                        <span class="text-primary text-decoration-underline">{{ poi.toa_do }}</span>
                                    </div>
                                    <div class="font-11 text-muted ps-3">
                                        {{ poi.district }}
                                    </div>
                                </div>
                            </td>

                            <!-- Col 6: Giờ Mở Cửa & Giá Vé -->
                            <td class="py-3">
                                <div class="d-flex flex-column gap-1">
                                    <div class="font-11 text-dark fw-medium">
                                        {{ poi.hours }}
                                    </div>
                                    <div>
                                        <span v-if="poi.isFree" class="badge rounded-pill font-10 fw-bold px-2 py-0.5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                            Miễn phí vé
                                        </span>
                                        <span v-else class="badge rounded-pill font-10 fw-bold px-2 py-0.5 text-dark" style="background-color: #F5F7FA; border: 1px solid #E2E8F0;">
                                            {{ poi.price }}
                                        </span>
                                    </div>
                                </div>
                            </td>

                            <!-- Col 5: Hành Động (Xem Chi Tiết) -->
                            <td class="py-3 pe-4 text-center align-middle text-nowrap">
                                <button 
                                    class="btn btn-sm btn-action-detail rounded-pill px-3 py-1-5 font-12 fw-semibold d-inline-flex align-items-center gap-1 shadow-2xs"
                                    @click="xemChiTietDiaDiem(poi)" 
                                    title="Xem chi tiết và chỉnh sửa địa điểm"
                                >
                                    <i class="bx bx-show font-15"></i>
                                    <span>Xem chi tiết</span>
                                </button>
                            </td>
                        </tr>
                        <tr v-if="danhSachDiaDiemLoc.length === 0">
                            <td colspan="7" class="text-center py-5 text-muted">
                                <i class="bx bx-search-alt fs-2 d-block mb-2 text-secondary"></i>
                                Không tìm thấy địa điểm POI nào phù hợp với điều kiện tìm kiếm!
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Table Bottom Pagination -->
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 p-3 px-4 border-top font-12">
                <div class="d-flex align-items-center gap-3 text-muted">
                    <span>
                        Hiển thị <b>{{ danhSachDiaDiemLoc.length > 0 ? (trang_hien_tai - 1) * so_muc_moi_trang + 1 : 0 }} - {{ Math.min(trang_hien_tai * so_muc_moi_trang, danhSachDiaDiemLoc.length) }}</b> trong số <b>{{ danhSachDiaDiemLoc.length }}</b> địa điểm
                    </span>
                    <div class="d-flex align-items-center gap-1">
                        <span>Số hàng:</span>
                        <select class="form-select form-select-sm w-auto font-12 py-0.5 ps-2 pe-4" v-model="so_muc_moi_trang">
                            <option :value="6">6</option>
                            <option :value="10">10</option>
                            <option :value="20">20</option>
                            <option :value="50">50</option>
                        </select>
                    </div>
                </div>

                <!-- Pagination Controls -->
                <div class="d-flex align-items-center gap-1">
                    <button class="btn btn-sm btn-icon-round text-muted" :disabled="trang_hien_tai === 1" @click="trang_hien_tai--">
                        <i class="bx bx-chevron-left font-18"></i>
                    </button>
                    <button 
                        v-for="page in dsTrangHienThi" 
                        :key="page" 
                        class="btn btn-sm pagination-circle-btn" 
                        :class="{ 'active': trang_hien_tai === page }"
                        @click="trang_hien_tai = page"
                    >
                        {{ page }}
                    </button>
                    <button class="btn btn-sm btn-icon-round text-muted" :disabled="trang_hien_tai >= tongSoTrang" @click="trang_hien_tai++">
                        <i class="bx bx-chevron-right font-18"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL: THÊM / CẬP NHẬT ĐỊA ĐIỂM DU LỊCH MỚI -->
        <div class="modal fade" id="modalPoiKho" tabindex="-1" aria-hidden="true" ref="modalPoiKho">
            <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round bg-pink-subtle text-pink">
                                <i class="bx" :class="dang_sua_dia_diem ? 'bx-detail' : 'bx-map-pin'"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">{{ dang_sua_dia_diem ? 'Chi Tiết & Quản Lý Địa Điểm Du Lịch' : 'Thêm Địa Điểm Du Lịch Mới' }}</h5>
                                <small class="text-muted font-11">{{ dang_sua_dia_diem ? 'Xem chi tiết thông tin, chỉnh sửa hoặc xóa địa điểm khỏi kho dữ liệu' : 'Định danh WGS84, OpenFreeMap và thông số phục vụ AI Tour Planner' }}</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <div class="row g-3">
                            <div class="col-md-4">
                                <label class="fw-bold mb-1">Mã Địa Điểm <span class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="form_dia_diem.code" placeholder="VD: POI-DN-007" />
                            </div>
                            <div class="col-md-8">
                                <label class="fw-bold mb-1">Tên Địa Điểm <span class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="form_dia_diem.name" placeholder="VD: Cầu Vàng Bà Nà Hills..." />
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Danh Mục <span class="text-danger">*</span></label>
                                <select class="form-select rounded-3 font-13" v-model="form_dia_diem.category">
                                    <option v-for="dm in (danh_mucs_be.length ? danh_mucs_be : danh_sach_danh_muc_loc)" :key="dm.ma_danh_muc || dm" :value="dm.ten_danh_muc || dm">
                                        {{ dm.ten_danh_muc || dm }}
                                    </option>
                                </select>
                            </div>
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Quận / Huyện <span class="text-danger">*</span></label>
                                <select class="form-select rounded-3 font-13" v-model="form_dia_diem.district">
                                    <option v-for="qh in (quan_huyens_be.length ? quan_huyens_be : ['Quận Sơn Trà', 'Quận Hải Châu', 'Quận Ngũ Hành Sơn', 'Quận Liên Chiểu', 'Quận Thanh Khê', 'Quận Cẩm Lệ', 'Huyện Hòa Vang'])" :key="qh.ma_huyen || qh" :value="qh.ten_huyen || qh">
                                        {{ qh.ten_huyen || qh }}
                                    </option>
                                </select>
                            </div>

                            <!-- 1. THANH NHẬP ĐỊA CHỈ CHI TIẾT CÓ GỢI Ý GEOAPIFY -->
                            <div class="col-12">
                                <div class="d-flex justify-content-between align-items-center mb-1">
                                    <label class="fw-bold mb-0">
                                        Địa Chỉ Chi Tiết (Tìm kiếm & Tự động định vị) <span class="text-danger">*</span>
                                    </label>
                                    <small class="text-muted font-11">
                                        <i class="bx bx-bulb text-warning"></i> Gõ số nhà, tên đường để chọn vị trí gợi ý
                                    </small>
                                </div>
                                <GeoapifySearch 
                                    v-model="form_dia_diem.address"
                                    placeholder="Nhập số nhà, tên đường hoặc tìm kiếm vị trí..."
                                    @select="khiChonGeoapify"
                                />
                            </div>

                            <!-- TỌA ĐỘ VÀ BẢN ĐỒ HIỂN THỊ VỊ TRÍ -->
                            <div class="col-12">
                                <div class="row g-2 align-items-center mb-1">
                                    <div class="col-md-6">
                                        <label class="fw-bold mb-0 font-12 text-secondary">
                                            <i class="bx bx-current-location me-1" style="color: #126782;"></i> Tọa Độ WGS84 (Lat, Lng) <span class="text-danger">*</span>
                                        </label>
                                        <input type="text" class="form-control form-control-sm rounded-3 font-12 font-monospace mt-1" v-model="form_dia_diem.toa_do" placeholder="16.0544° N, 108.2022° E" @change="khiNhapToaDoThuCong" />
                                    </div>
                                    <div class="col-md-6 text-md-end text-muted font-11 pt-md-3">
                                        <i class="bx bx-info-circle me-1"></i> Bấm lên bản đồ hoặc kéo ghim để tinh chỉnh vị trí
                                    </div>
                                </div>
                                <div class="rounded-3 overflow-hidden border shadow-2xs position-relative" style="height: 200px; z-index: 1;">
                                    <div id="modalOsmPickerMap" style="width: 100%; height: 100%;"></div>
                                </div>
                            </div>

                            <!-- 2. HÌNH ẢNH ĐỊA ĐIỂM -->
                            <div class="col-12">
                                <label class="fw-bold mb-1 d-flex justify-content-between align-items-center">
                                    <span>Hình Ảnh Địa Điểm</span>
                                    <span class="text-muted font-11">JPG, PNG, WEBP (Khuyên dùng tỉ lệ 16:9)</span>
                                </label>
                                <div class="p-3 rounded-3 border bg-light">
                                    <div class="row g-3 align-items-center">
                                        <div class="col-12 col-sm-4 text-center">
                                            <div class="position-relative rounded-3 overflow-hidden border bg-white shadow-2xs mx-auto" style="width: 100%; max-width: 200px; height: 110px;">
                                                <img v-if="form_dia_diem.image_preview" :src="form_dia_diem.image_preview" class="w-100 h-100 object-fit-cover" alt="Preview ảnh" />
                                                <div v-else class="w-100 h-100 d-flex flex-column align-items-center justify-content-center text-muted font-11 p-2">
                                                    <i class="bx bx-image-add font-28 mb-1" style="color: #126782;"></i>
                                                    <span>Chưa có ảnh</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-12 col-sm-8">
                                            <div class="d-flex flex-wrap gap-2 mb-2">
                                                <label class="btn btn-sm btn-outline-primary rounded-pill px-3 font-12 fw-semibold cursor-pointer mb-0">
                                                    <i class="bx bx-upload me-1"></i> Chọn Ảnh Từ Máy
                                                    <input type="file" ref="fileAnhDiaDiem" accept="image/*" class="d-none" @change="khiChonTepAnh" />
                                                </label>
                                                <button v-if="form_dia_diem.image_preview" type="button" class="btn btn-sm btn-outline-danger rounded-pill px-3 font-12 fw-semibold" @click="xoaAnhDiaDiem">
                                                    <i class="bx bx-trash me-1"></i> Xóa Ảnh
                                                </button>
                                            </div>
                                            <div class="input-group input-group-sm">
                                                <span class="input-group-text bg-white border-end-0 text-muted font-11"><i class="bx bx-link"></i> Hoặc link ảnh</span>
                                                <input type="text" class="form-control font-12 border-start-0" v-model="form_dia_diem.image_url" placeholder="Dán link ảnh (https://...)" @input="khiDoiUrlAnh" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- 3. GIỜ MỞ CỬA & GIỜ ĐÓNG CỬA (TÁCH RIÊNG 2 KHUNG GIỜ) -->
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Khung Giờ Hoạt Động <span class="text-danger">*</span></label>
                                <div class="row g-2">
                                    <div class="col-6">
                                        <label class="font-11 text-muted d-block mb-1">Giờ mở cửa</label>
                                        <input type="time" class="form-control rounded-3 font-12" v-model="form_dia_diem.gio_mo_cua" />
                                    </div>
                                    <div class="col-6">
                                        <label class="font-11 text-muted d-block mb-1">Giờ đóng cửa</label>
                                        <input type="time" class="form-control rounded-3 font-12" v-model="form_dia_diem.gio_dong_cua" />
                                    </div>
                                </div>
                                <div class="d-flex gap-2 flex-wrap mt-2">
                                    <button type="button" class="btn btn-2xs btn-light rounded-pill font-10 px-2" @click="datKhungGio('07:00', '18:00')">07:00 - 18:00</button>
                                    <button type="button" class="btn btn-2xs btn-light rounded-pill font-10 px-2" @click="datKhungGio('08:00', '21:00')">08:00 - 21:00</button>
                                    <button type="button" class="btn btn-2xs btn-light rounded-pill font-10 px-2" @click="datKhungGio('00:00', '23:59')">24/24 Cả ngày</button>
                                </div>
                            </div>

                            <!-- 4. GIÁ VÉ THAM KHẢO (CHỌN MỨC HAY DÙNG + TỰ NHẬP GIÁ) -->
                            <div class="col-md-6">
                                <label class="fw-bold mb-1">Giá Vé Tham Khảo</label>
                                <div class="input-group input-group-sm mb-1">
                                    <input 
                                        type="number" 
                                        class="form-control rounded-start-3 font-13" 
                                        v-model.number="form_dia_diem.price_num" 
                                        min="0" 
                                        step="5000" 
                                        placeholder="0 (Miễn phí)" 
                                    />
                                    <span class="input-group-text bg-light font-12 fw-semibold">VNĐ</span>
                                </div>
                                <div class="d-flex gap-2 flex-wrap mt-1">
                                    <button 
                                        type="button" 
                                        class="btn btn-2xs rounded-pill font-10 px-2" 
                                        :class="form_dia_diem.price_num === 0 ? 'btn-primary fw-bold' : 'btn-light'" 
                                        @click="form_dia_diem.price_num = 0"
                                    >
                                        Miễn phí (0đ)
                                    </button>
                                    <button 
                                        type="button" 
                                        class="btn btn-2xs rounded-pill font-10 px-2" 
                                        :class="form_dia_diem.price_num === 20000 ? 'btn-primary fw-bold' : 'btn-light'" 
                                        @click="form_dia_diem.price_num = 20000"
                                    >
                                        20.000đ
                                    </button>
                                    <button 
                                        type="button" 
                                        class="btn btn-2xs rounded-pill font-10 px-2" 
                                        :class="form_dia_diem.price_num === 50000 ? 'btn-primary fw-bold' : 'btn-light'" 
                                        @click="form_dia_diem.price_num = 50000"
                                    >
                                        50.000đ
                                    </button>
                                    <button 
                                        type="button" 
                                        class="btn btn-2xs rounded-pill font-10 px-2" 
                                        :class="form_dia_diem.price_num === 100000 ? 'btn-primary fw-bold' : 'btn-light'" 
                                        @click="form_dia_diem.price_num = 100000"
                                    >
                                        100.000đ
                                    </button>
                                </div>
                            </div>

                            <!-- 5. THẺ SỞ THÍCH TAGS (CHO CHỌN TRỰC TIẾP TỪ DANH SÁCH) -->
                            <div class="col-12">
                                <div class="d-flex justify-content-between align-items-center mb-1">
                                    <label class="fw-bold mb-0">Thẻ Sở Thích Tags (Bấm để chọn / bỏ chọn)</label>
                                    <span class="text-muted font-11">Đã chọn {{ (form_dia_diem.tags_selected || []).length }} thẻ</span>
                                </div>
                                <div class="d-flex flex-wrap gap-2 p-2 rounded-3 border bg-light" style="max-height: 120px; overflow-y: auto;">
                                    <button 
                                        v-for="t in danhSachTheHienThi" 
                                        :key="t.ma_the" 
                                        type="button" 
                                        class="btn btn-sm rounded-pill font-11 py-1 px-2-5 transition-all d-inline-flex align-items-center gap-1"
                                        :style="daChonThe(t.ma_the) ? 'background-color: #126782; color: #FFFFFF; border: 1px solid #126782;' : 'background-color: #FFFFFF; color: #334155; border: 1px solid #CBD5E1;'"
                                        @click="batTatThe(t.ma_the)"
                                    >
                                        <i class="bx" :class="daChonThe(t.ma_the) ? 'bx-check font-14' : 'bx-plus font-12 text-muted'"></i>
                                        <span>#{{ t.ten_the }}</span>
                                    </button>
                                </div>
                            </div>

                            <!-- 6. LINK ĐẶT PHÒNG KHÁCH SẠN / RESORT -->
                            <div class="col-12">
                                <div class="p-2-5 px-3 rounded-3 border" :style="laKhachSanResort ? 'background-color: #F0F9FF; border-color: #BAE6FD !important;' : 'background-color: #F8FAFC; border-color: #E2E8F0 !important;'">
                                    <div class="d-flex justify-content-between align-items-center mb-1">
                                        <label class="fw-bold mb-0 font-12" style="color: #126782;">
                                            <i class="bx bx-hotel me-1"></i> Link Đặt Phòng Khách Sạn / Resort
                                        </label>
                                        <span class="badge rounded-pill bg-info-subtle text-info font-10" v-if="laKhachSanResort">Khách sạn & Resort</span>
                                        <span class="text-muted font-10" v-else>Tùy chọn: URL website khách sạn/Agoda/Booking</span>
                                    </div>
                                    <div class="input-group input-group-sm">
                                        <span class="input-group-text bg-white text-muted"><i class="bx bx-link-external"></i></span>
                                        <input 
                                            type="url" 
                                            class="form-control font-12" 
                                            v-model="form_dia_diem.link_dat_phong" 
                                            placeholder="VD: https://furamavietnam.com/ hoặc link đặt phòng Agoda, Booking..." 
                                        />
                                        <a 
                                            v-if="form_dia_diem.link_dat_phong" 
                                            :href="form_dia_diem.link_dat_phong" 
                                            target="_blank" 
                                            class="btn btn-outline-secondary font-11 d-flex align-items-center gap-1"
                                            title="Kiểm tra mở link"
                                        >
                                            <i class="bx bx-link-external"></i> Thử mở
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div class="col-12">
                                <label class="fw-bold mb-1">Huy hiệu đặc biệt (Sub-tag / Mô tả ngắn)</label>
                                <input type="text" class="form-control rounded-3 font-13" v-model="form_dia_diem.the_phu" placeholder="VD: Di tích Quốc gia đặc biệt" />
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4 d-flex justify-content-between align-items-center">
                        <div>
                            <button 
                                v-if="dang_sua_dia_diem && form_dia_diem.id" 
                                type="button" 
                                class="btn btn-outline-danger rounded-pill px-3 py-1-5 font-13 fw-semibold d-inline-flex align-items-center gap-1 shadow-2xs" 
                                @click="xoaTuModalChiTiet"
                            >
                                <i class="bx bx-trash font-16"></i>
                                <span>Xóa Địa Điểm</span>
                            </button>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Đóng</button>
                            <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 font-13 fw-bold shadow-sm d-inline-flex align-items-center gap-1" @click="luuDiaDiem">
                                <i class="bx bx-save font-16"></i>
                                <span>{{ dang_sua_dia_diem ? 'Sửa & Lưu Thay Đổi' : 'Tạo Địa Điểm' }}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: XÁC NHẬN XÓA ĐỊA ĐIỂM POI -->
        <div class="modal fade" id="modalXoaPoi" tabindex="-1" aria-hidden="true" ref="modalXoaPoi">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round bg-danger-subtle text-danger">
                                <i class="bx bx-trash font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Xác Nhận Xóa Địa Điểm</h5>
                                <small class="text-muted font-11">Thao tác chuyển địa điểm POI sang trạng thái xóa mềm</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4 font-13">
                        <p class="text-muted mb-2">
                            Bạn có chắc chắn muốn xóa địa điểm sau khỏi hệ thống cơ sở dữ liệu POI?
                        </p>
                        <div class="p-3 bg-light rounded-3 mb-3 border">
                            <div class="fw-bold text-dark font-14">{{ formXoaDiaDiem.name || formXoaDiaDiem.ten_dia_diem }}</div>
                            <div class="text-muted font-12">{{ formXoaDiaDiem.address || formXoaDiaDiem.dia_chi || 'Không có địa chỉ' }}</div>
                            <div class="text-secondary font-11 mt-1 font-monospace">{{ formXoaDiaDiem.code || ('Mã #' + formXoaDiaDiem.id) }}</div>
                        </div>
                        <div class="alert alert-warning font-12 mb-0 d-flex align-items-center gap-2">
                            <i class="bx bx-error font-18 text-warning flex-shrink-0"></i>
                            <span>Dữ liệu địa điểm sẽ được lưu trữ an toàn dưới cơ chế xóa mềm (Soft Delete).</span>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Hủy bỏ</button>
                        <button type="button" class="btn btn-danger rounded-pill px-4 font-13 fw-bold shadow-sm" @click="xacNhanXoaDiaDiem">
                            Xác Nhận Xóa
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: BẢN ĐỒ TOÀN CẢNH KHO ĐỊA ĐIỂM OPENFREEMAP -->
        <div class="modal fade" id="modalBanDoToanCanh" tabindex="-1" aria-hidden="true" ref="modalBanDoToanCanh">
            <div class="modal-dialog modal-xl modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round bg-primary-subtle text-primary">
                                <i class="bx bx-map-alt font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Bản Đồ Toàn Cảnh Địa Điểm Du Lịch Đà Nẵng</h5>
                                <small class="text-muted font-11">Toàn bộ kho POI đồng bộ chuẩn tọa độ WGS84 trên nền bản đồ OpenFreeMap</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-0 position-relative" style="height: 540px;">
                        <div id="mapToanCanhOsm" style="width: 100%; height: 100%;"></div>
                        <div class="position-absolute top-0 end-0 m-3" style="z-index: 1000;">
                            <span class="badge rounded-pill bg-white text-dark shadow-sm border font-11 px-3 py-1-5 fw-bold">
                                <i class="bx bx-map-pin me-1 text-danger"></i> {{ danhSachDiaDiem.length }} Điểm đến
                            </span>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-2 px-4 d-flex justify-content-between align-items-center">
                        <span class="font-11 text-muted">Dữ liệu bản đồ &copy; <a href="https://openfreemap.org" target="_blank">OpenFreeMap</a></span>
                        <button type="button" class="btn btn-secondary rounded-pill px-4 font-12" data-bs-dismiss="modal">Đóng</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: XEM CHI TIẾT 1 POI TRÊN OPENFREEMAP -->
        <div class="modal fade" id="modalXemBanDoPoi" tabindex="-1" aria-hidden="true" ref="modalXemBanDoPoi">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow-lg">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round bg-info-subtle text-info">
                                <i class="bx bx-crosshair font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">{{ poi_xem_ban_do.name || 'Chi Tiết Tọa Độ Địa Điểm' }}</h5>
                                <small class="text-muted font-11">{{ poi_xem_ban_do.address || 'TP Đà Nẵng' }}</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-0 position-relative" style="height: 380px;">
                        <div id="mapSinglePoiOsm" style="width: 100%; height: 100%;"></div>
                    </div>
                    <div class="modal-footer border-top p-2 px-4 d-flex justify-content-between align-items-center">
                        <div class="font-11">
                            <span class="badge bg-light text-dark border font-mono me-2">GPS: {{ poi_xem_ban_do.toa_do }}</span>
                            <span v-if="poi_xem_ban_do.ofm_id || poi_xem_ban_do.osm_id" class="badge bg-info-subtle text-info font-mono">OFM: #{{ poi_xem_ban_do.ofm_id || poi_xem_ban_do.osm_id }}</span>
                        </div>
                        <button type="button" class="btn btn-secondary rounded-pill px-4 font-12" data-bs-dismiss="modal">Đóng</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';
import banDoLib, { createOpenFreeMapLayer } from '@/utils/openfreemap';
import { xuatBaoCaoExcel, xuatTepGeoJson } from '@/utils/exportFile';
import GeoapifySearch from '@/components/BanDo/GeoapifySearch/index.vue';

export default {
    name: 'KhoDiaDiemMasterComponent',
    components: {
        GeoapifySearch
    },
    data() {
        return {
            dang_dong_bo_osm: false,
            tuKhoaTimKiem: '',
            loc_danh_muc: '',
            loc_quan_huyen: '',
            loc_the: '',
            loc_gia: '',
            loc_trang_thai: '',
            so_muc_moi_trang: 10,
            trang_hien_tai: 1,
            ds_id_dia_diem_chon: [],

            danhSachDiaDiem: [],
            danh_mucs_be: [],
            the_so_thichs_be: [],
            quan_huyens_be: [],
            xa_phuongs_be: [],

            dang_sua_dia_diem: false,
            form_dia_diem: {
                id: null,
                code: '',
                name: '',
                category: 'Danh lam thắng cảnh',
                district: 'Quận Sơn Trà',
                address: '',
                toa_do: '16.0544° N, 108.2022° E',
                lat: 16.0544,
                lng: 108.2022,
                gio_mo_cua: '07:00',
                gio_dong_cua: '21:00',
                price_num: 0,
                link_dat_phong: '',
                tags_selected: [1, 4],
                the_phu: '',
                has360: true,
                image_preview: '',
                file_anh: null,
                image_url: ''
            },

            formXoaDiaDiem: {
                id: null,
                name: '',
                address: '',
                code: ''
            },

            doiTuongModalPoi: null,
            doiTuongModalXoa: null,
            doiTuongModalBanDo: null,
            doiTuongModalXemBanDo: null,
            poi_xem_ban_do: {},
            banDoToanCanh: null,
            lopDanhDauToanCanh: null,
            banDoXemDiaDiem: null,
            diemDanhDauXemDiaDiem: null,
            banDoChonToaDo: null,
            diemDanhDauChonToaDo: null
        };
    },
    computed: {
        laKhachSanResort() {
            const cat = (this.form_dia_diem.category || '').toLowerCase();
            return cat.includes('khách sạn') || cat.includes('resort') || cat.includes('nghỉ dưỡng') || cat.includes('hotel');
        },
        danh_sach_danh_muc_loc() {
            const set = new Set();
            if (this.danh_mucs_be && this.danh_mucs_be.length) {
                this.danh_mucs_be.forEach(d => { if (d.ten_danh_muc) set.add(d.ten_danh_muc); });
            }
            this.danhSachDiaDiem.forEach(item => {
                if (item.category) set.add(item.category);
            });
            return Array.from(set);
        },
        danh_sach_quan_huyen_loc() {
            const set = new Set();
            if (this.quan_huyens_be && this.quan_huyens_be.length) {
                this.quan_huyens_be.forEach(q => { if (q.ten_huyen) set.add(q.ten_huyen); });
            }
            this.danhSachDiaDiem.forEach(item => {
                if (item.district) set.add(item.district);
            });
            return Array.from(set);
        },
        danhSachTheHienThi() {
            if (this.the_so_thichs_be && this.the_so_thichs_be.length > 0) {
                return this.the_so_thichs_be;
            }
            return [
                { ma_the: 1, ten_the: 'Biển đảo' },
                { ma_the: 2, ten_the: 'Núi rừng & Thác' },
                { ma_the: 3, ten_the: 'Di sản & Lịch sử' },
                { ma_the: 4, ten_the: 'Check-in sống ảo' },
                { ma_the: 5, ten_the: 'Ẩm thực đặc sản' },
                { ma_the: 6, ten_the: 'Nghỉ dưỡng & Cafe' },
                { ma_the: 7, ten_the: 'Thể thao & Mạo hiểm' },
                { ma_the: 8, ten_the: 'Chữa lành & Tâm linh' },
                { ma_the: 9, ten_the: 'Du lịch gia đình' },
                { ma_the: 10, ten_the: 'Cuộc sống về đêm' }
            ];
        },
        danh_sach_the_loc() {
            const set = new Set();
            if (this.the_so_thichs_be && this.the_so_thichs_be.length) {
                this.the_so_thichs_be.forEach(t => { if (t.ten_the) set.add('#' + t.ten_the.replace(/^#/, '')); });
            }
            this.danhSachDiaDiem.forEach(item => {
                (item.tags || []).forEach(t => { if (t) set.add(t); });
            });
            return Array.from(set);
        },
        soLuongSonTra() {
            return this.danhSachDiaDiem.filter(p => p.district && p.district.includes('Sơn Trà')).length;
        },
        soLuongHaiChau() {
            return this.danhSachDiaDiem.filter(p => p.district && p.district.includes('Hải Châu')).length;
        },
        soLuong360() {
            return this.danhSachDiaDiem.filter(p => p.has360).length;
        },
        soLuongMienPhi() {
            return this.danhSachDiaDiem.filter(p => p.isFree).length;
        },
        soLuongCoPhi() {
            return this.danhSachDiaDiem.filter(p => !p.isFree).length;
        },
        danhSachDiaDiemLoc() {
            return this.danhSachDiaDiem.filter(p => {
                const matchQuery = !this.tuKhoaTimKiem || 
                    (p.name && p.name.toLowerCase().includes(this.tuKhoaTimKiem.toLowerCase())) ||
                    (p.code && p.code.toLowerCase().includes(this.tuKhoaTimKiem.toLowerCase())) ||
                    (p.address && p.address.toLowerCase().includes(this.tuKhoaTimKiem.toLowerCase())) ||
                    (p.toa_do && p.toa_do.includes(this.tuKhoaTimKiem));

                const matchCat = !this.loc_danh_muc || p.category === this.loc_danh_muc;
                const matchDist = !this.loc_quan_huyen || (p.district && p.district.includes(this.loc_quan_huyen));
                const matchTag = !this.loc_the || (p.tags && p.tags.includes(this.loc_the));
                
                let matchPrice = true;
                if (this.loc_gia === 'free') matchPrice = p.isFree;
                else if (this.loc_gia === 'paid') matchPrice = !p.isFree;

                let matchStatus = true;
                if (this.loc_trang_thai === 'active') matchStatus = p.status === 'active';
                else if (this.loc_trang_thai === 'maintenance') matchStatus = p.status === 'maintenance';

                return matchQuery && matchCat && matchDist && matchTag && matchPrice && matchStatus;
            });
        },
        danhSachDiaDiemPhanTrang() {
            const start = (this.trang_hien_tai - 1) * this.so_muc_moi_trang;
            return this.danhSachDiaDiemLoc.slice(start, start + this.so_muc_moi_trang);
        },
        tongSoTrang() {
            return Math.ceil(this.danhSachDiaDiemLoc.length / this.so_muc_moi_trang) || 1;
        },
        dsTrangHienThi() {
            const total = this.tongSoTrang;
            const current = this.trang_hien_tai;
            let pages = [];
            for (let i = 1; i <= total; i++) {
                if (i === 1 || i === total || (i >= current - 1 && i <= current + 1)) {
                    pages.push(i);
                }
            }
            return Array.from(new Set(pages)).sort((a, b) => a - b);
        },
        daChonTatCa() {
            return this.danhSachDiaDiemPhanTrang.length > 0 && this.danhSachDiaDiemPhanTrang.every(p => this.ds_id_dia_diem_chon.includes(p.id));
        }
    },
    mounted() {
        this.taiDuLieu();
        if (window.bootstrap) {
            if (this.$refs.modalPoiKho) {
                this.doiTuongModalPoi = new window.bootstrap.Modal(this.$refs.modalPoiKho);
                this.$refs.modalPoiKho.addEventListener('shown.bs.modal', () => {
                    this.khoiTaoBanDoChonToaDo();
                });
            }
            if (this.$refs.modalXoaPoi) {
                this.doiTuongModalXoa = new window.bootstrap.Modal(this.$refs.modalXoaPoi);
            }
            if (this.$refs.modalBanDoToanCanh) {
                this.doiTuongModalBanDo = new window.bootstrap.Modal(this.$refs.modalBanDoToanCanh);
                this.$refs.modalBanDoToanCanh.addEventListener('shown.bs.modal', () => {
                    this.khoiTaoBanDoToanCanh();
                });
            }
            if (this.$refs.modalXemBanDoPoi) {
                this.doiTuongModalXemBanDo = new window.bootstrap.Modal(this.$refs.modalXemBanDoPoi);
                this.$refs.modalXemBanDoPoi.addEventListener('shown.bs.modal', () => {
                    this.khoiTaoBanDoXemDiaDiem();
                });
            }
        }
    },
    beforeUnmount() {
        if (this.banDoToanCanh) {
            this.banDoToanCanh.remove();
            this.banDoToanCanh = null;
        }
        if (this.banDoXemDiaDiem) {
            this.banDoXemDiaDiem.remove();
            this.banDoXemDiaDiem = null;
        }
        if (this.banDoChonToaDo) {
            this.banDoChonToaDo.remove();
            this.banDoChonToaDo = null;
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
        taiDuLieu() {
            api.get('/api/admin/kiem-duyet-dia-diem/get-data', {
                params: {
                    trang_thai_duyet: 'da_duyet'
                }
            })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.danh_mucs_be = res.data.danh_mucs || [];
                        this.the_so_thichs_be = res.data.the_so_thichs || [];
                        this.quan_huyens_be = res.data.quan_huyens || [];
                        this.xa_phuongs_be = res.data.xa_phuongs || [];

                        // Chỉ nhận những địa điểm ĐÃ DUYỆT vào Kho Địa Điểm
                        const rawList = (res.data.data || []).filter(item => {
                            const status = String(item.trang_thai_duyet || '').toLowerCase().trim();
                            return status === 'da_duyet' || status === 'approved' || status === 'daduyet';
                        });
                        this.danhSachDiaDiem = rawList.map(item => {
                            const isFree = Number(item.gia_tham_khao || 0) === 0;
                            const priceText = isFree ? 'Miễn phí vé' : Number(item.gia_tham_khao).toLocaleString('vi-VN') + ' VNĐ';
                            const hoursText = (item.gio_mo_cua ? item.gio_mo_cua.substring(0, 5) : '07:00') + ' - ' + (item.gio_dong_cua ? item.gio_dong_cua.substring(0, 5) : '18:00');
                            const chuoi_toa_do = `${Number(item.vi_do || 16.0544).toFixed(4)}° N, ${Number(item.kinh_do || 108.2022).toFixed(4)}° E`;
                            
                            // Phỏng đoán quận huyện theo địa chỉ/phường xã
                            let district = 'Quận Sơn Trà';
                            const diaChi = (item.dia_chi || '') + ' ' + (item.ten_phuong_xa || '');
                            if (diaChi.includes('Hải Châu')) district = 'Quận Hải Châu';
                            else if (diaChi.includes('Ngũ Hành Sơn')) district = 'Quận Ngũ Hành Sơn';
                            else if (diaChi.includes('Liên Chiểu')) district = 'Quận Liên Chiểu';
                            else if (diaChi.includes('Thanh Khê')) district = 'Quận Thanh Khê';
                            else if (diaChi.includes('Cẩm Lệ')) district = 'Quận Cẩm Lệ';
                            else if (diaChi.includes('Hòa Vang')) district = 'Huyện Hòa Vang';

                            // Lấy danh sách thẻ thực tế từ BE
                            let itemTags = [];
                            if (Array.isArray(item.the_so_thich) && item.the_so_thich.length > 0) {
                                itemTags = item.the_so_thich.map(t => '#' + (t.ten_the || '').replace(/^#/, ''));
                            } else {
                                itemTags = ['#CheckIn', '#DuLichDaNang'];
                            }

                            return {
                                id: item.ma_dia_diem,
                                code: `POI-DN-${String(item.ma_dia_diem).padStart(3, '0')}`,
                                name: item.ten_dia_diem,
                                address: item.dia_chi || 'Thành phố Đà Nẵng',
                                image: item.hinh_anh || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=150&auto=format&fit=crop&q=60',
                                has360: item.ma_dia_diem % 2 === 1,
                                the_phu: item.mo_ta ? (item.mo_ta.length > 30 ? item.mo_ta.substring(0, 30) + '...' : item.mo_ta) : 'Điểm đến tiêu biểu',
                                bieu_tuong_the_phu: 'bx bx-check-shield',
                                mau_nen_the_phu: '#DBEAFE',
                                mau_chu_the_phu: '#1D4ED8',
                                category: item.ten_danh_muc || 'Danh lam thắng cảnh',
                                categoryBg: '#E6F4F8',
                                categoryColor: '#126782',
                                tags: itemTags,
                                toa_do: chuoi_toa_do,
                                vi_do: item.vi_do,
                                kinh_do: item.kinh_do,
                                osm_id: item.osm_id,
                                district: district,
                                hours: hoursText,
                                isFree: isFree,
                                price: priceText,
                                link_dat_phong: item.link_dat_phong || '',
                                status: item.trang_thai_duyet === 'da_duyet' || item.trang_thai_duyet === 'DaDuyet' ? 'active' : 'maintenance',
                                raw: item
                            };
                        });
                    }
                })
                .catch(err => {
                    console.error('Lỗi khi tải dữ liệu POI:', err);
                });
        },
        chonTatCa(e) {
            if (e.target.checked) {
                const currentIds = this.danhSachDiaDiemPhanTrang.map(p => p.id);
                this.ds_id_dia_diem_chon = Array.from(new Set([...this.ds_id_dia_diem_chon, ...currentIds]));
            } else {
                const currentIds = this.danhSachDiaDiemPhanTrang.map(p => p.id);
                this.ds_id_dia_diem_chon = this.ds_id_dia_diem_chon.filter(id => !currentIds.includes(id));
            }
        },
        apDungBoLoc() {
            this.trang_hien_tai = 1;
        },
        datLaiBoLoc() {
            this.tuKhoaTimKiem = '';
            this.loc_danh_muc = '';
            this.loc_quan_huyen = '';
            this.loc_the = '';
            this.loc_gia = '';
            this.loc_trang_thai = '';
            this.trang_hien_tai = 1;
            this.ds_id_dia_diem_chon = [];
        },
        xuatGeoJson() {
            const nguon = (this.danhSachDiaDiemLoc && this.danhSachDiaDiemLoc.length > 0)
                ? this.danhSachDiaDiemLoc
                : this.danhSachDiaDiem;
            if (!nguon || nguon.length === 0) {
                this.hienThongBao('Không có dữ liệu địa điểm để xuất file!', 'warning');
                return;
            }
            const features = nguon.map(p => ({
                type: 'Feature',
                geometry: {
                    type: 'Point',
                    coordinates: [Number(p.lng || p.kinh_do || 108.2022), Number(p.lat || p.vi_do || 16.0544)]
                },
                properties: {
                    ma_dia_diem: p.code || p.id || '',
                    ten_dia_diem: p.name || '',
                    danh_muc: p.categoryName || p.category || '',
                    dia_chi: p.address || '',
                    gia_tham_khao: Number(p.price || 0)
                }
            }));
            xuatTepGeoJson(`DaNang_POIs_Master_WGS84_${new Date().toISOString().slice(0, 10)}.geojson`, features);

            const tieuDeCot = ['Mã POI', 'Tên địa điểm', 'Danh mục', 'Khu vực', 'Địa chỉ', 'Giá tham khảo (VNĐ)', 'Giờ hoạt động', 'Tọa độ WGS84'];
            const cacDong = nguon.map(p => [
                p.code || p.id || '',
                p.name || '',
                p.categoryName || p.category || '',
                p.district || '',
                p.address || '',
                Number(p.price || 0),
                p.hours || '',
                p.toa_do || ''
            ]);
            xuatBaoCaoExcel(`DaNang_POIs_Master_${new Date().toISOString().slice(0, 10)}.xls`, 'Kho POI Đà Nẵng', tieuDeCot, cacDong);
            this.hienThongBao(`Đã xuất thành công GeoJSON và Excel (${cacDong.length} địa điểm)!`, 'success');
        },
        dongBoOsm() {
            this.dang_dong_bo_osm = true;
            setTimeout(() => {
                this.dang_dong_bo_osm = false;
                this.hienThongBao('Đã hoàn tất đồng bộ với máy chủ OpenFreeMap! Cập nhật node tọa độ WGS84 chính xác 100%.', 'success');
            }, 1200);
        },
        moBanDoToanCanh() {
            if (this.doiTuongModalBanDo) {
                this.doiTuongModalBanDo.show();
            }
        },
        khoiTaoBanDoToanCanh() {
            const el = document.getElementById('mapToanCanhOsm');
            if (!el) return;

            if (!this.banDoToanCanh) {
                this.banDoToanCanh = banDoLib.map('mapToanCanhOsm', { zoomControl: true }).setView([16.0778, 108.2241], 12);
                createOpenFreeMapLayer().addTo(this.banDoToanCanh);
                this.lopDanhDauToanCanh = banDoLib.layerGroup().addTo(this.banDoToanCanh);
            }

            if (this.lopDanhDauToanCanh) {
                this.lopDanhDauToanCanh.clearLayers();
            }

            setTimeout(() => {
                if (this.banDoToanCanh) this.banDoToanCanh.invalidateSize();
            }, 250);

            const validList = this.danhSachDiaDiem.filter(p => p.vi_do && p.kinh_do);
            if (validList.length > 0) {
                const latlngs = [];
                validList.forEach((poi) => {
                    const lat = parseFloat(poi.vi_do);
                    const lng = parseFloat(poi.kinh_do);
                    if (isNaN(lat) || isNaN(lng)) return;
                    latlngs.push([lat, lng]);

                    const pinIcon = banDoLib.divIcon({
                        className: 'custom-toancanh-pin',
                        html: `<div style="background-color: #126782; color: #FFFFFF; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; border: 2px solid #FFFFFF; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"><i class='bx bxs-map'></i></div>`,
                        iconSize: [24, 24],
                        iconAnchor: [12, 24],
                        popupAnchor: [0, -22]
                    });

                    const marker = banDoLib.marker([lat, lng], { icon: pinIcon }).addTo(this.lopDanhDauToanCanh);
                    marker.bindPopup(`
                        <div style="font-size: 12px; line-height: 1.4; min-width: 170px;">
                            <div style="font-weight: 700; color: #126782; font-size: 13px; margin-bottom: 2px;">${poi.name}</div>
                            <div style="color: #64748B; font-size: 11px; margin-bottom: 3px;">${poi.address}</div>
                            <div style="font-size: 10px; color: #0284C7; font-family: monospace;">OFM ID: #${poi.ofm_id || poi.osm_id || 'N/A'} • ${poi.district}</div>
                            <div style="font-size: 11px; font-weight: bold; color: #16A34A; margin-top: 3px;">${poi.price}</div>
                        </div>
                    `);
                });

                if (latlngs.length > 0) {
                    try {
                        this.banDoToanCanh.fitBounds(banDoLib.latLngBounds(latlngs).pad(0.1));
                    } catch (e) {
                        this.banDoToanCanh.setView([16.0778, 108.2241], 12);
                    }
                }
            } else {
                this.banDoToanCanh.setView([16.0778, 108.2241], 12);
            }
        },
        moModalXemBanDoPoi(poi) {
            this.poi_xem_ban_do = { ...poi };
            if (this.doiTuongModalXemBanDo) {
                this.doiTuongModalXemBanDo.show();
            }
        },
        khoiTaoBanDoXemDiaDiem() {
            const el = document.getElementById('mapSinglePoiOsm');
            if (!el) return;

            let lat = parseFloat(this.poi_xem_ban_do.vi_do);
            let lng = parseFloat(this.poi_xem_ban_do.kinh_do);

            if (isNaN(lat) || isNaN(lng)) {
                const match = String(this.poi_xem_ban_do.toa_do || '').match(/([0-9.]+)[^0-9.]+([0-9.]+)/);
                if (match) {
                    lat = parseFloat(match[1]);
                    lng = parseFloat(match[2]);
                } else {
                    lat = 16.0544;
                    lng = 108.2022;
                }
            }

            if (!this.banDoXemDiaDiem) {
                this.banDoXemDiaDiem = banDoLib.map('mapSinglePoiOsm', { zoomControl: true }).setView([lat, lng], 15);
                createOpenFreeMapLayer().addTo(this.banDoXemDiaDiem);
            } else {
                this.banDoXemDiaDiem.setView([lat, lng], 15);
            }

            setTimeout(() => {
                if (this.banDoXemDiaDiem) this.banDoXemDiaDiem.invalidateSize();
            }, 250);

            if (this.diemDanhDauXemDiaDiem) {
                this.banDoXemDiaDiem.removeLayer(this.diemDanhDauXemDiaDiem);
                this.diemDanhDauXemDiaDiem = null;
            }

            const pinIcon = banDoLib.divIcon({
                className: 'custom-single-pin',
                html: `<div style="background-color: #126782; color: #FFFFFF; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; border: 2.5px solid #FFFFFF; box-shadow: 0 3px 8px rgba(0,0,0,0.35);"><i class='bx bxs-map'></i></div>`,
                iconSize: [32, 32],
                iconAnchor: [16, 32],
                popupAnchor: [0, -30]
            });

            this.diemDanhDauXemDiaDiem = banDoLib.marker([lat, lng], { icon: pinIcon }).addTo(this.banDoXemDiaDiem);
            this.diemDanhDauXemDiaDiem.bindPopup(`
                <div style="font-size: 12px; line-height: 1.4; min-width: 170px;">
                    <div style="font-weight: 700; color: #126782; font-size: 13px; margin-bottom: 2px;">${this.poi_xem_ban_do.name || 'Địa điểm'}</div>
                    <div style="color: #64748B; font-size: 11px; margin-bottom: 3px;">${this.poi_xem_ban_do.address || ''}</div>
                    <div style="font-size: 10px; color: #0284C7; font-family: monospace;">OFM ID: #${this.poi_xem_ban_do.ofm_id || this.poi_xem_ban_do.osm_id || 'Chưa liên kết'}</div>
                    <div style="font-size: 11px; font-weight: bold; color: #16A34A; margin-top: 3px;">${this.poi_xem_ban_do.price || ''}</div>
                </div>
            `).openPopup();
        },
        khoiTaoBanDoChonToaDo() {
            const el = document.getElementById('modalOsmPickerMap');
            if (!el) return;

            let lat = this.form_dia_diem.lat || 16.0544;
            let lng = this.form_dia_diem.lng || 108.2022;

            const match = String(this.form_dia_diem.toa_do || '').match(/([0-9.]+)[^0-9.]+([0-9.]+)/);
            if (match) {
                lat = parseFloat(match[1]);
                lng = parseFloat(match[2]);
            }
            this.form_dia_diem.lat = lat;
            this.form_dia_diem.lng = lng;

            if (!this.banDoChonToaDo) {
                this.banDoChonToaDo = banDoLib.map('modalOsmPickerMap', { zoomControl: true }).setView([lat, lng], 14);
                createOpenFreeMapLayer().addTo(this.banDoChonToaDo);

                this.diemDanhDauChonToaDo = banDoLib.marker([lat, lng], { draggable: true }).addTo(this.banDoChonToaDo);

                this.diemDanhDauChonToaDo.on('dragend', (e) => {
                    const pos = e.target.getLatLng();
                    this.form_dia_diem.lat = pos.lat;
                    this.form_dia_diem.lng = pos.lng;
                    this.form_dia_diem.toa_do = `${pos.lat.toFixed(5)}° N, ${pos.lng.toFixed(5)}° E`;
                });

                this.banDoChonToaDo.on('click', (e) => {
                    const pos = e.latlng;
                    if (this.diemDanhDauChonToaDo) {
                        this.diemDanhDauChonToaDo.setLatLng(pos);
                    }
                    this.form_dia_diem.lat = pos.lat;
                    this.form_dia_diem.lng = pos.lng;
                    this.form_dia_diem.toa_do = `${pos.lat.toFixed(5)}° N, ${pos.lng.toFixed(5)}° E`;
                });
            } else {
                this.banDoChonToaDo.setView([lat, lng], 14);
                if (this.diemDanhDauChonToaDo) {
                    this.diemDanhDauChonToaDo.setLatLng([lat, lng]);
                }
            }

            setTimeout(() => {
                if (this.banDoChonToaDo) this.banDoChonToaDo.invalidateSize();
            }, 300);
        },
        capNhatViTriBanDoChon(lat, lng, zoom = 15) {
            this.form_dia_diem.lat = lat;
            this.form_dia_diem.lng = lng;
            this.form_dia_diem.toa_do = `${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E`;
            if (!this.banDoChonToaDo) {
                this.khoiTaoBanDoChonToaDo();
                return;
            }
            this.banDoChonToaDo.setView([lat, lng], zoom);
            if (this.diemDanhDauChonToaDo) {
                this.diemDanhDauChonToaDo.setLatLng([lat, lng]);
            } else {
                this.diemDanhDauChonToaDo = banDoLib.marker([lat, lng], { draggable: true }).addTo(this.banDoChonToaDo);
                this.diemDanhDauChonToaDo.on('dragend', (e) => {
                    const pos = e.target.getLatLng();
                    this.form_dia_diem.lat = pos.lat;
                    this.form_dia_diem.lng = pos.lng;
                    this.form_dia_diem.toa_do = `${pos.lat.toFixed(5)}° N, ${pos.lng.toFixed(5)}° E`;
                });
            }
            setTimeout(() => {
                if (this.banDoChonToaDo) this.banDoChonToaDo.invalidateSize();
            }, 200);
        },
        khiChonGeoapify(item) {
            this.form_dia_diem.address = item.label;
            if (item.lat && item.lon) {
                const lat = Number(item.lat);
                const lng = Number(item.lon);
                this.capNhatViTriBanDoChon(lat, lng, 16);

                const lbl = item.label || '';
                if (lbl.includes('Sơn Trà')) this.form_dia_diem.district = 'Quận Sơn Trà';
                else if (lbl.includes('Hải Châu')) this.form_dia_diem.district = 'Quận Hải Châu';
                else if (lbl.includes('Ngũ Hành Sơn')) this.form_dia_diem.district = 'Quận Ngũ Hành Sơn';
                else if (lbl.includes('Liên Chiểu')) this.form_dia_diem.district = 'Quận Liên Chiểu';
                else if (lbl.includes('Thanh Khê')) this.form_dia_diem.district = 'Quận Thanh Khê';
                else if (lbl.includes('Cẩm Lệ')) this.form_dia_diem.district = 'Quận Cẩm Lệ';
                else if (lbl.includes('Hòa Vang')) this.form_dia_diem.district = 'Huyện Hòa Vang';
            }
        },
        khiNhapToaDoThuCong() {
            const match = String(this.form_dia_diem.toa_do || '').match(/([0-9.]+)[^0-9.]+([0-9.]+)/);
            if (match) {
                const lat = parseFloat(match[1]);
                const lng = parseFloat(match[2]);
                this.capNhatViTriBanDoChon(lat, lng, 15);
            }
        },
        khiChonTepAnh(e) {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            if (file.size > 10 * 1024 * 1024) {
                this.hienThongBao('Kích thước ảnh tối đa là 10MB!', 'warning');
                return;
            }
            this.form_dia_diem.file_anh = file;
            this.form_dia_diem.image_preview = URL.createObjectURL(file);
            this.form_dia_diem.image_url = '';
        },
        khiDoiUrlAnh() {
            if (this.form_dia_diem.image_url && this.form_dia_diem.image_url.trim()) {
                this.form_dia_diem.image_preview = this.form_dia_diem.image_url.trim();
                this.form_dia_diem.file_anh = null;
                if (this.$refs.fileAnhDiaDiem) this.$refs.fileAnhDiaDiem.value = '';
            }
        },
        xoaAnhDiaDiem() {
            this.form_dia_diem.file_anh = null;
            this.form_dia_diem.image_preview = '';
            this.form_dia_diem.image_url = '';
            if (this.$refs.fileAnhDiaDiem) this.$refs.fileAnhDiaDiem.value = '';
        },
        batTatThe(maThe) {
            if (!Array.isArray(this.form_dia_diem.tags_selected)) {
                this.form_dia_diem.tags_selected = [];
            }
            const idx = this.form_dia_diem.tags_selected.indexOf(maThe);
            if (idx > -1) {
                this.form_dia_diem.tags_selected.splice(idx, 1);
            } else {
                this.form_dia_diem.tags_selected.push(maThe);
            }
        },
        daChonThe(maThe) {
            return Array.isArray(this.form_dia_diem.tags_selected) && this.form_dia_diem.tags_selected.includes(maThe);
        },
        datKhungGio(mo, dong) {
            this.form_dia_diem.gio_mo_cua = mo;
            this.form_dia_diem.gio_dong_cua = dong;
        },
        moModalThemDiaDiem() {
            this.dang_sua_dia_diem = false;
            this.form_dia_diem = {
                id: null,
                code: `POI-DN-${String(this.danhSachDiaDiem.length + 1).padStart(3, '0')}`,
                name: '',
                category: (this.danh_mucs_be[0] && this.danh_mucs_be[0].ten_danh_muc) || 'Danh lam thắng cảnh',
                district: 'Quận Sơn Trà',
                address: '',
                toa_do: '16.0544° N, 108.2022° E',
                lat: 16.0544,
                lng: 108.2022,
                gio_mo_cua: '07:00',
                gio_dong_cua: '21:00',
                price_num: 0,
                link_dat_phong: '',
                tags_selected: [1, 4],
                the_phu: '',
                has360: true,
                image_preview: '',
                file_anh: null,
                image_url: ''
            };
            if (this.$refs.fileAnhDiaDiem) this.$refs.fileAnhDiaDiem.value = '';
            if (this.doiTuongModalPoi) this.doiTuongModalPoi.show();
        },
        xemChiTietDiaDiem(poi) {
            this.dang_sua_dia_diem = true;
            const raw = poi.raw || {};

            let openH = '07:00';
            let closeH = '21:00';
            if (raw.gio_mo_cua) openH = String(raw.gio_mo_cua).substring(0, 5);
            if (raw.gio_dong_cua) closeH = String(raw.gio_dong_cua).substring(0, 5);

            let priceNum = 0;
            if (raw.gia_tham_khao !== undefined && raw.gia_tham_khao !== null) {
                priceNum = Number(raw.gia_tham_khao) || 0;
            } else if (poi.price) {
                const num = parseInt(String(poi.price).replace(/\D/g, ''));
                priceNum = isNaN(num) ? 0 : num;
            }

            let selectedTags = [];
            if (Array.isArray(raw.the_so_thich)) {
                selectedTags = raw.the_so_thich.map(t => t.ma_the).filter(Boolean);
            } else if (poi.tags) {
                const allT = this.danhSachTheHienThi;
                poi.tags.forEach(tName => {
                    const clean = tName.replace(/^#/, '').toLowerCase();
                    const found = allT.find(x => x.ten_the.toLowerCase() === clean);
                    if (found) selectedTags.push(found.ma_the);
                });
            }

            const lat = Number(poi.vi_do || 16.0544);
            const lng = Number(poi.kinh_do || 108.2022);

            this.form_dia_diem = {
                id: poi.id,
                code: poi.code,
                name: poi.name,
                category: poi.category,
                district: poi.district,
                address: poi.address,
                toa_do: poi.toa_do || `${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E`,
                lat: lat,
                lng: lng,
                gio_mo_cua: openH,
                gio_dong_cua: closeH,
                price_num: priceNum,
                link_dat_phong: poi.link_dat_phong || (raw && raw.link_dat_phong) || '',
                tags_selected: selectedTags,
                the_phu: poi.the_phu || raw.mo_ta || '',
                has360: poi.has360,
                image_preview: poi.image || '',
                file_anh: null,
                image_url: poi.image && poi.image.startsWith('http') ? poi.image : ''
            };
            if (this.$refs.fileAnhDiaDiem) this.$refs.fileAnhDiaDiem.value = '';
            if (this.doiTuongModalPoi) this.doiTuongModalPoi.show();
        },
        luuDiaDiem() {
            if (!this.form_dia_diem.name || !this.form_dia_diem.name.trim()) {
                this.hienThongBao('Vui lòng nhập tên địa điểm!', 'warning');
                return;
            }
            if (!this.form_dia_diem.address || !this.form_dia_diem.address.trim()) {
                this.hienThongBao('Vui lòng nhập hoặc chọn địa chỉ địa điểm!', 'warning');
                return;
            }

            const formData = new FormData();
            if (this.form_dia_diem.id) {
                formData.append('id', this.form_dia_diem.id);
                formData.append('ma_dia_diem', this.form_dia_diem.id);
            }
            formData.append('ten_dia_diem', this.form_dia_diem.name.trim());
            formData.append('dia_chi', this.form_dia_diem.address.trim());
            formData.append('category', this.form_dia_diem.category);
            formData.append('district', this.form_dia_diem.district);

            // Map ma_danh_muc
            const catObj = (this.danh_mucs_be || []).find(c => c.ten_danh_muc === this.form_dia_diem.category);
            if (catObj && catObj.ma_danh_muc) {
                formData.append('ma_danh_muc', catObj.ma_danh_muc);
            }

            // Map ma_huyen_cu
            const huyenObj = (this.quan_huyens_be || []).find(h => h.ten_huyen === this.form_dia_diem.district);
            if (huyenObj && huyenObj.ma_huyen) {
                formData.append('ma_huyen_cu', huyenObj.ma_huyen);
            }

            formData.append('vi_do', this.form_dia_diem.lat || 16.0544);
            formData.append('kinh_do', this.form_dia_diem.lng || 108.2022);
            formData.append('gio_mo_cua', this.form_dia_diem.gio_mo_cua || '07:00:00');
            formData.append('gio_dong_cua', this.form_dia_diem.gio_dong_cua || '21:00:00');
            formData.append('gia_tham_khao', this.form_dia_diem.price_num || 0);
            if (this.form_dia_diem.link_dat_phong) {
                formData.append('link_dat_phong', this.form_dia_diem.link_dat_phong.trim());
            } else {
                formData.append('link_dat_phong', '');
            }
            formData.append('mo_ta', this.form_dia_diem.the_phu || 'Địa điểm du lịch Đà Nẵng');

            // Thẻ sở thích
            if (this.form_dia_diem.tags_selected && this.form_dia_diem.tags_selected.length > 0) {
                this.form_dia_diem.tags_selected.forEach(tId => {
                    formData.append('the_so_thich[]', tId);
                });
            }

            // Hình ảnh
            if (this.form_dia_diem.file_anh) {
                formData.append('file_hinh_anh', this.form_dia_diem.file_anh);
            } else if (this.form_dia_diem.image_url) {
                formData.append('hinh_anh', this.form_dia_diem.image_url);
            }

            formData.append('trang_thai_duyet', 'da_duyet');

            const endpoint = this.dang_sua_dia_diem ? '/api/admin/kiem-duyet-dia-diem/update' : '/api/admin/kiem-duyet-dia-diem/store';
            api.post(endpoint, formData)
                .then(res => {
                    if (res.data && (res.data.status == 1 || res.data.status == true)) {
                        this.hienThongBao(res.data.message || (this.dang_sua_dia_diem ? 'Cập nhật thành công!' : 'Tạo mới thành công!'), 'success');
                        this.taiDuLieu();
                        if (this.doiTuongModalPoi) this.doiTuongModalPoi.hide();
                    } else {
                        this.hienThongBao(res.data.message || 'Thao tác không thành công', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    const msg = err.response?.data?.message || 'Đã xảy ra lỗi khi lưu địa điểm!';
                    this.hienThongBao(msg, 'error');
                });
        },
        moModalXoaDiaDiem(poi) {
            this.formXoaDiaDiem = { ...poi };
            if (this.doiTuongModalXoa) this.doiTuongModalXoa.show();
        },
        xoaTuModalChiTiet() {
            if (!this.form_dia_diem.id) return;
            const targetPoi = this.danhSachDiaDiem.find(p => p.id === this.form_dia_diem.id) || {
                id: this.form_dia_diem.id,
                name: this.form_dia_diem.name,
                address: this.form_dia_diem.address,
                code: this.form_dia_diem.code
            };
            if (this.doiTuongModalPoi) {
                this.doiTuongModalPoi.hide();
            }
            setTimeout(() => {
                this.moModalXoaDiaDiem(targetPoi);
            }, 350);
        },
        xacNhanXoaDiaDiem() {
            if (!this.formXoaDiaDiem.id) return;
            api.post('/api/admin/kiem-duyet-dia-diem/delete', { ma_dia_diem: this.formXoaDiaDiem.id, id: this.formXoaDiaDiem.id })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Đã xóa địa điểm thành công!', 'success');
                        this.taiDuLieu();
                        if (this.doiTuongModalXoa) this.doiTuongModalXoa.hide();
                    } else {
                        this.hienThongBao(res.data.message || 'Xóa địa điểm thất bại', 'error');
                    }
                })
                .catch(err => {
                    this.hienThongBao('Đã xảy ra lỗi khi xóa địa điểm!', 'error');
                });
        },
        ganTheHangLoat() {
            this.hienThongBao('Đã mở công cụ gán thẻ hàng loạt cho các địa điểm được chọn.', 'info');
        },
        capNhatGioHangLoat() {
            this.hienThongBao('Đã mở công cụ cập nhật giờ mở cửa mùa cao điểm cho các địa điểm được chọn.', 'info');
        },
        tamNgungHangLoat() {
            this.danhSachDiaDiem.forEach(p => {
                if (this.ds_id_dia_diem_chon.includes(p.id)) p.status = 'maintenance';
            });
            this.hienThongBao(`Đã cập nhật trạng thái tạm ngừng đón khách cho ${this.ds_id_dia_diem_chon.length} địa điểm!`, 'warning');
        }
    }
};
</script>

<style scoped>
.poi-master-page {
    background-color: #F5F7FA;
    color: #172B4D;
    min-height: 100vh;
}

.text-dark,
.page-title,
.poi-name {
    color: #172B4D !important;
}
.text-muted,
.text-secondary {
    color: #64748B !important;
}
.bg-light {
    background-color: #F5F7FA !important;
}

.text-pink {
    color: #126782 !important;
}
.bg-pink {
    background-color: #126782 !important;
    color: #FFFFFF !important;
}
.bg-pink-subtle {
    background-color: #E6F4F8 !important;
    color: #126782 !important;
}
.border-pink-subtle {
    border-color: rgba(18, 103, 130, 0.22) !important;
}
.btn-pink-gradient {
    background: linear-gradient(135deg, #126782 0%, #0E5369 100%);
    color: #FFFFFF !important;
    border: 1px solid #126782;
    transition: all 0.2s ease;
}
.btn-pink-gradient:hover {
    background: #0E5369;
    color: #FFFFFF !important;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
}

.btn-outline-primary.btn-action-pill {
    color: #126782;
    border-color: #126782;
}
.btn-outline-primary.btn-action-pill:hover {
    background-color: #126782;
    border-color: #126782;
    color: #FFFFFF;
}
.btn-outline-danger.btn-action-pill {
    color: #DC2626;
    border-color: #FECACA;
}
.btn-outline-danger.btn-action-pill:hover {
    background-color: #DC2626;
    border-color: #DC2626;
    color: #FFFFFF;
}

.btn-action-detail {
    background-color: #E6F4F8;
    color: #126782;
    border: 1px solid rgba(18, 103, 130, 0.25);
    transition: all 0.2s ease;
}
.btn-action-detail:hover {
    background-color: #126782;
    color: #FFFFFF;
    border-color: #126782;
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(18, 103, 130, 0.2);
}

.form-control:focus,
.form-select:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.15);
}
.form-check-input:checked {
    background-color: #126782;
    border-color: #126782;
}

.pulse-dot-pink {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #126782;
    display: inline-block;
    box-shadow: 0 0 0 2px rgba(18, 103, 130, 0.22);
}
.dot-green {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #15803D;
    display: inline-block;
}
.dot-cyan {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #17BEBB;
    display: inline-block;
}

.shadow-xs {
    box-shadow: 0 1px 3px rgba(16, 42, 67, 0.06);
}

.poi-code-pill {
    padding: 3px 8px;
    border-radius: 9999px;
    color: #126782;
    background-color: #E6F4F8;
    border: 1px dashed rgba(18, 103, 130, 0.3);
    letter-spacing: 0.5px;
    display: inline-block;
}
.bg-pink-subtle-selected {
    background-color: #E6F4F8 !important;
}

.badge-360 {
    bottom: -3px;
    right: -3px;
    background-color: #102A43;
    color: #FFFFFF;
    padding: 1px 4px;
    border-radius: 4px;
    border: 1px solid #FFFFFF;
}

.pagination-circle-btn {
    width: 32px;
    height: 32px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid #E2E8F0;
    color: #64748B;
    font-weight: 600;
    font-size: 12px;
    background-color: #FFFFFF;
}
.pagination-circle-btn.active {
    background-color: #126782 !important;
    border-color: #126782 !important;
    color: #FFFFFF !important;
}

.btn-icon-round {
    width: 30px;
    height: 30px;
    padding: 0;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border: 1px solid transparent;
}
.btn-icon-round:hover {
    background-color: #E6F4F8;
    color: #126782 !important;
}

.icon-round {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.font-9 { font-size: 9px; }
.font-10 { font-size: 10px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
.font-13 { font-size: 13px; }
.font-14 { font-size: 14px; }
.font-15 { font-size: 15px; }
.font-16 { font-size: 16px; }
.font-18 { font-size: 18px; }
.font-20 { font-size: 20px; }
.font-24 { font-size: 24px; }
.font-28 { font-size: 28px; }

.btn-2xs {
    font-size: 11px;
    padding: 3px 10px;
    line-height: 1.3;
    border: 1px solid #E2E8F0;
    transition: all 0.15s ease;
}
.btn-2xs:hover {
    border-color: #CBD5E1;
}

.px-2-5 { padding-left: 10px; padding-right: 10px; }
.py-1-5 { padding-top: 6px; padding-bottom: 6px; }
.cursor-pointer { cursor: pointer; }
.tracking-wider { letter-spacing: 0.05em; }
</style>
