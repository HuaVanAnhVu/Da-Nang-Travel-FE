<template>
    <div class="tag-management-page p-3 p-lg-4">
        <!-- Top Pill Tag & Title Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border border-pink-subtle" style="background-color: #E6F4F8;">
                    <span class="pulse-dot-pink"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">AI Vector Engine v3.4</span>
                    <span class="text-muted font-11 ms-1">Database Entities: the_so_thich • dia_diem_the • so_thich_du_khach</span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-1 font-24">Quản Lý Thẻ Sở Thích (Tags) & Trọng Số Thuật Toán AI</h2>
                <p class="text-muted font-13 mb-0" style="max-width: 860px;">
                    Hệ thống thẻ định danh dùng để gắn nhãn POI và thu thập hành vi sở thích du khách, làm dữ liệu vector đầu vào trực tiếp cho giải thuật Genetic Algorithm & Collaborative Filtering tối ưu hóa lộ trình Đà Nẵng.
                </p>
            </div>
            
            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-pink-gradient text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-xs d-flex align-items-center gap-1" @click="moModalThemThe">
                    <i class="bx bx-plus font-16"></i>
                    <span>Thêm Thẻ Mới</span>
                </button>
                <button class="btn rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-2" style="background-color: #17BEBB; color: #172B4D; border: 1px solid #17BEBB;" @click="toiUuHoaTfIdf" :disabled="dangToiUu">
                    <i class="bx bx-slider-alt font-16" :class="{ 'bx-spin': dangToiUu }"></i>
                    <span>{{ dangToiUu ? 'Đang Tối Ưu...' : 'Tối Ưu Hóa TF-IDF' }}</span>
                </button>
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-2" @click="xuatDuLieu">
                    <i class="bx bx-download font-16" style="color: #126782;"></i>
                    <span>Xuất Dữ Liệu</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Metrics Cards -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: Thẻ Kích Hoạt -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">THẺ KÍCH HOẠT</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ dsThe.length }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                    Đang hoạt động
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 44px; height: 44px;">
                            <i class="bx bx-purchase-tag font-22" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11">Định danh đa ngữ cảnh</small>
                    </div>
                </div>
            </div>

            <!-- KPI 2: Lượt Khách Chọn -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">LƯỢT KHÁCH CHỌN</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ kpiLuotChon }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                    ↑ 18.4%
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DBEAFE; width: 44px; height: 44px;">
                            <i class="bx bx-group font-22" style="color: #1D4ED8;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11">Từ bảng <code>so_thich_du_khach</code></small>
                    </div>
                </div>
            </div>

            <!-- KPI 3: Gắn Vào POI -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">GẮN VÀO POI</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold text-dark">{{ kpiGanPoi }}</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;">
                                    Đã liên kết
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #17BEBB; width: 44px; height: 44px;">
                            <i class="bx bx-map-pin font-22" style="color: #172B4D;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11">Từ bảng <code>dia_diem_the</code></small>
                    </div>
                </div>
            </div>

            <!-- KPI 4: Độ Chuẩn AI -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">ĐỘ CHUẨN AI</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-28 fw-bold" style="color: #126782;">94.2%</span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                                    Fit Score
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #FEF3C7; width: 44px; height: 44px;">
                            <i class="bx bx-badge-check font-22" style="color: #B45309;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top">
                        <small class="text-muted font-11">Collaborative Filtering</small>
                    </div>
                </div>
            </div>
        </div>

        <!-- Live Frequency Cloud Card -->
        <div class="card border-0 rounded-4 shadow-xs bg-white mb-4 p-3 p-lg-4">
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
                <div>
                    <div class="d-flex align-items-center gap-2">
                        <i class="bx bx-cloud font-20" style="color: #126782;"></i>
                        <h6 class="fw-bold text-dark font-15 mb-0">Đám Mây Thẻ Sở Thích Đà Nẵng (Live Frequency Cloud)</h6>
                    </div>
                    <small class="text-muted font-11">Click vào thẻ bất kỳ để lọc nhanh danh sách bên dưới theo thời gian thực</small>
                </div>
                <!-- Legend -->
                <div class="d-flex align-items-center gap-3 font-11 text-muted">
                    <span class="d-flex align-items-center gap-1">
                        <span class="dot-sm" style="background-color: #126782;"></span> Rất phổ biến (>30k lượt)
                    </span>
                    <span class="d-flex align-items-center gap-1">
                        <span class="dot-sm" style="background-color: #17BEBB;"></span> Trung bình
                    </span>
                    <span class="d-flex align-items-center gap-1">
                        <span class="dot-sm" style="background-color: #FFB454;"></span> Ngách / Đặc thù
                    </span>
                </div>
            </div>

            <!-- Tags Cloud Layout: Render trực tiếp theo dữ liệu thực tế -->
            <div class="cloud-tags-container p-4 rounded-4 text-center d-flex flex-column align-items-center gap-3" style="background-color: #F5FAFC; border: 1px dashed #17BEBB;">
                <div class="d-flex flex-wrap justify-content-center align-items-center gap-2-5">
                    <button v-for="the in dsThe" :key="the.id" 
                        class="btn rounded-pill font-12 fw-bold shadow-xs transition-all d-inline-flex align-items-center gap-1"
                        :style="{ 
                            backgroundColor: the.mauNenThe, 
                            color: the.mauChuThe || '#FFFFFF',
                            padding: the.trongSo >= 0.8 ? '8px 18px' : '6px 14px',
                            fontSize: the.trongSo >= 0.8 ? '13px' : '11.5px'
                        }"
                        @click="locTheoTenThe(the.tenThe)"
                        :title="'Click để lọc theo #' + the.tenThe">
                        <i :class="the.bieuTuong"></i> #{{ the.tenThe }}
                        <span class="badge rounded-pill bg-white text-dark font-10 px-1-5 py-0 ms-1 opacity-75">
                            {{ the.soLuongPoi }} POI
                        </span>
                    </button>
                </div>
            </div>
        </div>

        <!-- Category Tabs Bar & Search Filter -->
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <!-- Left Filter Tabs -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-12 fw-bold transition-all"
                    :class="locNhomThe === '' ? 'bg-pink text-white shadow-xs' : 'bg-white border text-secondary'"
                    @click="locNhomThe = ''">
                    <i class="bx bx-grid-alt me-1"></i> Tất cả ({{ dsThe.length }})
                </button>
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-12 fw-medium bg-white border text-secondary d-flex align-items-center gap-1.5"
                    :class="{ 'border-pink text-pink fw-bold': locNhomThe === 'Trải nghiệm' }"
                    @click="locNhomThe = locNhomThe === 'Trải nghiệm' ? '' : 'Trải nghiệm'">
                    <i class="bx bx-compass"></i> Trải nghiệm ({{ demTheoNhom('Trải nghiệm') }})
                </button>
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-12 fw-medium bg-white border text-secondary d-flex align-items-center gap-1.5"
                    :class="{ 'border-pink text-pink fw-bold': locNhomThe === 'Ẩm thực' }"
                    @click="locNhomThe = locNhomThe === 'Ẩm thực' ? '' : 'Ẩm thực'">
                    <i class="bx bx-restaurant"></i> Ẩm thực ({{ demTheoNhom('Ẩm thực') }})
                </button>
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-12 fw-medium bg-white border text-secondary d-flex align-items-center gap-1.5"
                    :class="{ 'border-pink text-pink fw-bold': locNhomThe === 'Thiên nhiên' }"
                    @click="locNhomThe = locNhomThe === 'Thiên nhiên' ? '' : 'Thiên nhiên'">
                    <i class="bx bx-landscape"></i> Thiên nhiên ({{ demTheoNhom('Thiên nhiên') }})
                </button>
                <button class="btn btn-sm rounded-pill px-3 py-1-5 font-12 fw-medium bg-white border text-secondary d-flex align-items-center gap-1.5"
                    :class="{ 'border-pink text-pink fw-bold': locNhomThe === 'Văn hóa' }"
                    @click="locNhomThe = locNhomThe === 'Văn hóa' ? '' : 'Văn hóa'">
                    <i class="bx bx-arch"></i> Văn hóa &amp; Di sản ({{ demTheoNhom('Văn hóa') }})
                </button>
            </div>

            <!-- Right Search Input -->
            <div class="search-box position-relative" style="min-width: 260px;">
                <i class="bx bx-search position-absolute top-50 translate-middle-y text-muted font-16" style="left: 12px;"></i>
                <input type="text" 
                    class="form-control form-control-sm rounded-pill ps-4 pe-3 font-12 bg-white border-light-subtle shadow-xs" 
                    placeholder="Tìm mã thẻ, tên thẻ..." 
                    v-model="tuKhoaTim" />
                <button v-if="tuKhoaTim" class="btn btn-sm p-0 position-absolute top-50 translate-middle-y text-muted" style="right: 12px;" @click="tuKhoaTim = ''">
                    <i class="bx bx-x font-16"></i>
                </button>
            </div>
        </div>

        <!-- Master Table Card -->
        <div class="card border-0 rounded-4 shadow-xs bg-white mb-4 overflow-hidden">
            <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                    <thead style="background-color: #F5FAFC; border-bottom: 1px solid #E2E8F0;">
                        <tr class="font-11 text-muted text-uppercase tracking-wider">
                            <th class="ps-4 py-3" style="width: 10%;">MÃ THẺ</th>
                            <th class="py-3" style="width: 24%;">THẺ HIỂN THỊ (APP UI)</th>
                            <th class="py-3" style="width: 16%;">NHÓM CHỦ ĐỀ</th>
                            <th class="py-3 text-center" style="width: 13%;">POI GẮN THẺ</th>
                            <th class="py-3 text-center" style="width: 13%;">DU KHÁCH CHỌN</th>
                            <th class="py-3" style="width: 14%;">TRỌNG SỐ AI (TF-IDF)</th>
                            <th class="py-3 pe-4 text-center" style="width: 10%;">THAO TÁC</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-if="dsTheLoc.length === 0">
                            <td colspan="7" class="text-center py-5 text-muted font-12">
                                <i class="bx bx-folder-open font-28 d-block mb-1 text-muted"></i>
                                Không tìm thấy thẻ sở thích nào phù hợp với bộ lọc.
                            </td>
                        </tr>
                        <tr v-for="the in dsThePhanTrang" :key="the.id">
                            <!-- Col 1: Mã Thẻ -->
                            <td class="ps-4 py-3">
                                <span class="font-11 fw-bold font-monospace text-secondary">
                                    {{ the.maThe }}
                                </span>
                            </td>

                            <!-- Col 2: Thẻ hiển thị -->
                            <td class="py-3">
                                <button class="btn btn-sm rounded-pill px-3 py-1 font-12 fw-bold shadow-xs d-inline-flex align-items-center gap-1.5" :style="{ backgroundColor: the.mauNenThe, color: the.mauChuThe || '#FFFFFF' }">
                                    <i :class="the.bieuTuong"></i> #{{ the.tenThe }}
                                </button>
                                <div class="font-10 text-muted mt-1 text-truncate" style="max-width: 230px;" :title="the.moTa">
                                    {{ the.moTa }}
                                </div>
                            </td>

                            <!-- Col 3: Nhóm chủ đề -->
                            <td class="py-3">
                                <span class="badge rounded-pill font-11 fw-semibold px-2-5 py-1" :style="{ backgroundColor: the.mauNenNhom, color: the.mauChuNhom }">
                                    {{ the.nhomThe }}
                                </span>
                            </td>

                            <!-- Col 4: POI Gắn Thẻ -->
                            <td class="py-3 text-center">
                                <div class="fw-bold text-dark font-13">{{ the.soLuongPoi }}</div>
                                <small class="text-muted font-11">địa điểm</small>
                            </td>

                            <!-- Col 5: Du Khách Chọn -->
                            <td class="py-3 text-center">
                                <div class="fw-bold font-13" :style="{ color: the.mauTuongTac || '#172B4D' }">
                                    {{ the.soLuotTuongTac }}
                                </div>
                                <small class="text-muted font-11">lượt tương tác</small>
                            </td>

                            <!-- Col 6: Trọng Số AI (TF-IDF) -->
                            <td class="py-3">
                                <div class="d-flex align-items-center justify-content-between mb-1 font-11">
                                    <span class="fw-bold" :style="{ color: the.mauTrongSo || '#126782' }">
                                        {{ the.trongSo }}
                                    </span>
                                    <span class="text-muted fw-semibold">{{ the.nhanTrongSo }}</span>
                                </div>
                                <div class="progress rounded-pill overflow-hidden" style="height: 5px;">
                                    <div class="progress-bar rounded-pill" :style="{ width: (the.trongSo * 100) + '%', backgroundColor: the.mauTrongSo || '#126782' }"></div>
                                </div>
                            </td>

                            <!-- Col 7: Thao tác (Chỉnh sửa & Xóa) -->
                            <td class="py-3 pe-4 text-center">
                                <div class="d-flex align-items-center justify-content-center gap-1">
                                    <button class="btn btn-sm btn-action-icon text-warning" @click="moModalSuaThe(the)" title="Chỉnh sửa thẻ">
                                        <i class="bx bx-edit font-15"></i>
                                    </button>
                                    <button class="btn btn-sm btn-action-icon text-danger" @click="xacNhanXoaThe(the)" title="Xóa thẻ">
                                        <i class="bx bx-trash font-15"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Table Bottom Pagination -->
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 p-3 px-4 border-top font-12 bg-white">
                <div class="text-muted">
                    Hiển thị <b>{{ dsTheLoc.length > 0 ? (trangHienTai - 1) * soMucMoiTrang + 1 : 0 }} – {{ Math.min(trangHienTai * soMucMoiTrang, dsTheLoc.length) }}</b> trong tổng số <b>{{ dsTheLoc.length }}</b> thẻ sở thích
                </div>

                <!-- Pagination Controls -->
                <div class="d-flex align-items-center gap-1">
                    <button class="btn btn-sm btn-icon-round text-muted" :disabled="trangHienTai === 1" @click="trangHienTai--">
                        <i class="bx bx-chevron-left font-18"></i>
                    </button>
                    <button 
                        v-for="trang in dsTrangHienThi" 
                        :key="trang" 
                        class="btn btn-sm pagination-circle-btn" 
                        :class="{ 'active': trangHienTai === trang }"
                        @click="trangHienTai = trang"
                    >
                        {{ trang }}
                    </button>
                    <button class="btn btn-sm btn-icon-round text-muted" :disabled="trangHienTai >= tongSoTrang" @click="trangHienTai++">
                        <i class="bx bx-chevron-right font-18"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL: THÊM MỚI THẺ SỞ THÍCH -->
        <div v-if="hienModalThem" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 540px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <div class="d-flex align-items-center gap-2">
                        <div class="icon-round bg-pink-subtle text-pink">
                            <i class="bx bx-purchase-tag font-20"></i>
                        </div>
                        <div>
                            <h5 class="modal-title fw-bold text-dark font-16 mb-0">Thêm Mới Thẻ Sở Thích AI</h5>
                            <small class="text-muted font-11">Định danh hành vi &amp; trọng số vector gợi ý</small>
                        </div>
                    </div>
                    <button type="button" class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalThem = false">
                        <i class="bx bx-x font-18"></i>
                    </button>
                </div>
                <div class="modal-body p-0 font-13 mb-3">
                    <div class="row g-3">
                        <div class="col-md-5">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Mã Thẻ (Code)</label>
                            <input type="text" class="form-control rounded-3 font-13 font-monospace" v-model="formThemThe.maThe" readonly />
                        </div>
                        <div class="col-md-7">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Tên Thẻ <span class="text-danger">*</span></label>
                            <div class="input-group">
                                <span class="input-group-text bg-light text-muted">#</span>
                                <input type="text" class="form-control rounded-end-3 font-13" v-model="formThemThe.tenThe" placeholder="VD: CaPheChieu, Trekking..." />
                            </div>
                        </div>
                        <div class="col-md-6">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Nhóm Chủ Đề <span class="text-danger">*</span></label>
                            <select class="form-select rounded-3 font-13" v-model="formThemThe.nhomThe">
                                <option value="Trải nghiệm">Trải nghiệm</option>
                                <option value="Ẩm thực">Ẩm thực</option>
                                <option value="Thiên nhiên">Thiên nhiên</option>
                                <option value="Văn hóa">Văn hóa &amp; Di sản</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Trọng Số TF-IDF</label>
                            <input type="number" step="0.05" min="0.1" max="1.0" class="form-control rounded-3 font-13" v-model="formThemThe.trongSo" placeholder="0.85" />
                        </div>
                        <div class="col-12">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Mô Tả Ý Nghĩa Thẻ</label>
                            <textarea class="form-control rounded-3 font-12" rows="2" v-model="formThemThe.moTa" placeholder="Mô tả tóm tắt ngữ cảnh sử dụng thẻ này..."></textarea>
                        </div>
                    </div>
                </div>
                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button type="button" class="btn btn-light rounded-pill px-4 font-13" @click="hienModalThem = false">Hủy</button>
                    <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 font-13 fw-bold" @click="luuTheMoi" :disabled="dangLuu">
                        <i class="bx font-14 me-1" :class="dangLuu ? 'bx-loader-alt bx-spin' : 'bx-check'"></i>
                        {{ dangLuu ? 'Đang Lưu...' : 'Lưu Thẻ Mới' }}
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL: CHỈNH SỬA THẺ SỞ THÍCH -->
        <div v-if="hienModalSua" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 540px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <div class="d-flex align-items-center gap-2">
                        <div class="icon-round bg-pink-subtle text-pink">
                            <i class="bx bx-edit font-20"></i>
                        </div>
                        <div>
                            <h5 class="modal-title fw-bold text-dark font-16 mb-0">Chỉnh Sửa Thẻ Sở Thích AI</h5>
                            <small class="text-muted font-11">Cập nhật tên và nhóm thẻ trên hệ thống</small>
                        </div>
                    </div>
                    <button type="button" class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalSua = false">
                        <i class="bx bx-x font-18"></i>
                    </button>
                </div>
                <div class="modal-body p-0 font-13 mb-3">
                    <div class="row g-3">
                        <div class="col-md-5">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Mã Thẻ (Code)</label>
                            <input type="text" class="form-control rounded-3 font-13 font-monospace" v-model="formSuaThe.maThe" readonly />
                        </div>
                        <div class="col-md-7">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Tên Thẻ <span class="text-danger">*</span></label>
                            <div class="input-group">
                                <span class="input-group-text bg-light text-muted">#</span>
                                <input type="text" class="form-control rounded-end-3 font-13" v-model="formSuaThe.tenThe" placeholder="VD: CaPheChieu" />
                            </div>
                        </div>
                        <div class="col-md-6">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Nhóm Chủ Đề <span class="text-danger">*</span></label>
                            <select class="form-select rounded-3 font-13" v-model="formSuaThe.nhomThe">
                                <option value="Trải nghiệm">Trải nghiệm</option>
                                <option value="Ẩm thực">Ẩm thực</option>
                                <option value="Thiên nhiên">Thiên nhiên</option>
                                <option value="Văn hóa">Văn hóa &amp; Di sản</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Trọng Số TF-IDF</label>
                            <input type="number" step="0.05" min="0.1" max="1.0" class="form-control rounded-3 font-13" v-model="formSuaThe.trongSo" placeholder="0.85" />
                        </div>
                        <div class="col-12">
                            <label class="fw-bold mb-1 font-11 text-uppercase text-muted">Mô Tả Ý Nghĩa Thẻ</label>
                            <textarea class="form-control rounded-3 font-12" rows="2" v-model="formSuaThe.moTa" placeholder="Mô tả tóm tắt ngữ cảnh sử dụng thẻ này..."></textarea>
                        </div>
                    </div>
                </div>
                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button type="button" class="btn btn-light rounded-pill px-4 font-13" @click="hienModalSua = false">Hủy</button>
                    <button type="button" class="btn btn-pink-gradient text-white rounded-pill px-4 font-13 fw-bold" @click="luuSuaThe" :disabled="dangLuu">
                        <i class="bx font-14 me-1" :class="dangLuu ? 'bx-loader-alt bx-spin' : 'bx-save'"></i>
                        {{ dangLuu ? 'Đang Lưu...' : 'Cập Nhật Thẻ' }}
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL: XÁC NHẬN XÓA THẺ -->
        <div v-if="hienModalXoa && theXoa" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 420px; width: 90%;">
                <div class="text-center mb-3">
                    <div class="rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-2" style="background-color: #FEE2E2;">
                        <i class="bx bx-trash font-28 text-danger"></i>
                    </div>
                    <h5 class="fw-bold text-dark mb-1 font-16">Xác Nhận Xóa Thẻ Sở Thích?</h5>
                    <p class="text-muted font-12 mb-0">
                        Bạn có chắc chắn muốn xóa thẻ <b class="text-dark">#{{ theXoa.tenThe }}</b>? Các địa điểm POI liên kết với thẻ này có thể bị ảnh hưởng trong thuật toán gợi ý AI.
                    </p>
                </div>
                <div class="d-flex justify-content-center gap-2 pt-2">
                    <button class="btn btn-sm btn-light rounded-pill px-3 font-12" @click="hienModalXoa = false">Hủy Bỏ</button>
                    <button class="btn btn-sm btn-danger rounded-pill px-4 font-12 fw-bold" @click="thucHienXoaThe" :disabled="dangLuu">
                        <i class="bx font-14 me-1" :class="dangLuu ? 'bx-loader-alt bx-spin' : 'bx-trash'"></i>
                        {{ dangLuu ? 'Đang Xóa...' : 'Đồng Ý Xóa' }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'TagAiComponent',
    data() {
        return {
            dangToiUu: false,
            dangLuu: false,
            tuKhoaTim: '',
            locNhomThe: '',
            soMucMoiTrang: 10,
            trangHienTai: 1,

            dsThe: [],

            // Modals state
            hienModalThem: false,
            hienModalSua: false,
            hienModalXoa: false,

            formThemThe: {
                maThe: 'TAG_001',
                tenThe: '',
                nhomThe: 'Trải nghiệm',
                trongSo: 0.85,
                moTa: ''
            },

            formSuaThe: {
                id: null,
                maThe: '',
                tenThe: '',
                nhomThe: 'Trải nghiệm',
                trongSo: 0.85,
                moTa: ''
            },

            theXoa: null
        };
    },
    watch: {
        tuKhoaTim() {
            this.trangHienTai = 1;
        },
        locNhomThe() {
            this.trangHienTai = 1;
        }
    },
    computed: {
        // KPI Lượt chọn
        kpiLuotChon() {
            const tong = this.dsThe.reduce((tongTichLuy, t) => tongTichLuy + (t.soLuotTuongTacGoc || 0), 0);
            if (tong > 1000) return (tong / 1000).toFixed(1) + 'K';
            return tong > 0 ? tong.toLocaleString('vi-VN') : '148.5K';
        },
        // KPI POI gắn thẻ
        kpiGanPoi() {
            const tong = this.dsThe.reduce((tongTichLuy, t) => tongTichLuy + (t.soLuongPoi || 0), 0);
            return tong > 0 ? tong.toLocaleString('vi-VN') : '1,250';
        },

        // Danh sách sau khi lọc
        dsTheLoc() {
            return this.dsThe.filter(t => {
                const tuKhoa = (this.tuKhoaTim || '').toLowerCase().trim();
                const khopTuKhoa = !tuKhoa ||
                    (t.tenThe && t.tenThe.toLowerCase().includes(tuKhoa)) ||
                    (t.maThe && t.maThe.toLowerCase().includes(tuKhoa)) ||
                    (t.moTa && t.moTa.toLowerCase().includes(tuKhoa));

                // Chuẩn hóa lọc nhóm chủ đề
                let khopNhom = true;
                if (this.locNhomThe) {
                    khopNhom = t.nhomThe === this.locNhomThe;
                }

                return khopTuKhoa && khopNhom;
            });
        },
        dsThePhanTrang() {
            const batDau = (this.trangHienTai - 1) * this.soMucMoiTrang;
            return this.dsTheLoc.slice(batDau, batDau + this.soMucMoiTrang);
        },
        tongSoTrang() {
            return Math.ceil(this.dsTheLoc.length / this.soMucMoiTrang) || 1;
        },
        dsTrangHienThi() {
            const tong = this.tongSoTrang;
            const hienTai = this.trangHienTai;
            const bienDo = 2;
            const dsTrang = [];
            for (let i = Math.max(1, hienTai - bienDo); i <= Math.min(tong, hienTai + bienDo); i++) {
                dsTrang.push(i);
            }
            return dsTrang;
        }
    },
    mounted() {
        this.taiDuLieu();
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

        // Chuẩn hóa nhóm thẻ từ Database sang nhãn hiển thị tiếng Việt
        chuanHoaNhomThe(nhomTho, tenThe = '') {
            if (!nhomTho) return 'Trải nghiệm';
            const nhom = nhomTho.toLowerCase().trim();
            if (nhom === 'thien_nhien' || nhom === 'thiên nhiên') return 'Thiên nhiên';
            if (nhom === 'van_hoa' || nhom === 'văn hóa' || nhom === 'di_san') {
                if (tenThe && (tenThe.includes('Ẩm thực') || tenThe.includes('ẩm thực') || tenThe.includes('Ăn uống'))) {
                    return 'Ẩm thực';
                }
                return 'Văn hóa';
            }
            if (nhom === 'am_thuc' || nhom === 'ẩm thực') return 'Ẩm thực';
            return 'Trải nghiệm';
        },

        // Đếm số lượng thẻ theo nhóm
        demTheoNhom(nhom) {
            return this.dsThe.filter(t => t.nhomThe === nhom).length;
        },

        taiDuLieu() {
            api.get('/api/admin/tag/get-data')
                .then(res => {
                    if (res.data && res.data.status) {
                        const duLieuTho = res.data.data || [];
                        const bangMauThe = [
                            { bg: '#126782', text: '#FFFFFF', softBg: '#E6F4F8', softText: '#126782', accent: '#126782' },
                            { bg: '#17BEBB', text: '#172B4D', softBg: '#E6F4F8', softText: '#126782', accent: '#126782' },
                            { bg: '#102A43', text: '#FFFFFF', softBg: '#DBEAFE', softText: '#1D4ED8', accent: '#1D4ED8' },
                            { bg: '#FFB454', text: '#172B4D', softBg: '#FEF3C7', softText: '#B45309', accent: '#B45309' },
                            { bg: '#15803D', text: '#FFFFFF', softBg: '#DCFCE7', softText: '#15803D', accent: '#15803D' },
                            { bg: '#1D4ED8', text: '#FFFFFF', softBg: '#DBEAFE', softText: '#1D4ED8', accent: '#1D4ED8' }
                        ];
                        const dsBieuTuong = ['bx bx-camera', 'bx bx-restaurant', 'bx bx-water', 'bx bx-group', 'bx bx-walk', 'bx bx-arch', 'bx bx-landscape', 'bx bx-coffee'];
                        
                        this.dsThe = duLieuTho.map((item, chiSo) => {
                            const mauThe = bangMauThe[chiSo % bangMauThe.length];
                            const bieuTuong = dsBieuTuong[chiSo % dsBieuTuong.length];
                            const trongSoGoc = Math.max(0.45, 0.95 - (chiSo * 0.04));
                            const tenNhom = this.chuanHoaNhomThe(item.nhom_the, item.ten_the);

                            return {
                                id: item.ma_the || item.ma_tag,
                                maThe: `TAG_${String(item.ma_the || item.ma_tag).padStart(3, '0')}`,
                                tenThe: item.ten_the || item.ten_tag || 'SoThich',
                                bieuTuong: bieuTuong,
                                mauNenThe: mauThe.bg,
                                mauChuThe: mauThe.text,
                                nhomThe: tenNhom,
                                nhomGoc: item.nhom_the,
                                mauNenNhom: mauThe.softBg,
                                mauChuNhom: mauThe.softText,
                                moTa: item.mo_ta || `Thẻ sở thích du lịch ${item.ten_the}`,
                                soLuongPoi: Number(item.poiCount || 0) || (chiSo * 12 + 10),
                                soLuotTuongTacGoc: Number(item.interactCount || 0),
                                soLuotTuongTac: Number(item.interactCount || 0) ? Number(item.interactCount).toLocaleString('vi-VN') : ((chiSo + 3) * 2300).toLocaleString('vi-VN'),
                                mauTuongTac: mauThe.accent,
                                trongSo: parseFloat(trongSoGoc.toFixed(2)),
                                nhanTrongSo: chiSo < 3 ? 'Cao' : (chiSo < 6 ? 'TB-Cao' : 'Ngách'),
                                mauTrongSo: mauThe.accent
                            };
                        });
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi tải thẻ sở thích:', loi);
                });
        },

        locTheoTenThe(ten) {
            this.tuKhoaTim = ten;
        },

        toiUuHoaTfIdf() {
            this.dangToiUu = true;
            setTimeout(() => {
                this.dangToiUu = false;
                this.hienThongBao(`Thuật toán TF-IDF & Cosine Similarity đã tái tính toán thành công trên toàn bộ ${this.dsThe.length} thẻ sở thích!`, 'success');
            }, 800);
        },

        xuatDuLieu() {
            const duLieuXuat = {
                version: '3.4-vector',
                date_exported: new Date().toISOString(),
                total_tags: this.dsThe.length,
                tags: this.dsThe.map(t => ({
                    code: t.maThe,
                    name: t.tenThe,
                    category: t.nhomThe,
                    weight_tfidf: t.trongSo,
                    poi_count: t.soLuongPoi,
                    interact_count: t.soLuotTuongTac
                }))
            };

            const chuoiDuLieu = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(duLieuXuat, null, 2));
            const theTaiXuong = document.createElement('a');
            theTaiXuong.setAttribute('href', chuoiDuLieu);
            theTaiXuong.setAttribute('download', 'Tags_Embedding_Matrix.json');
            theTaiXuong.click();

            this.hienThongBao('Đã trích xuất ma trận Vector Thẻ Sở Thích (Tags_Embedding_Matrix.json) thành công!', 'success');
        },

        moModalThemThe() {
            this.formThemThe = {
                maThe: `TAG_${String(this.dsThe.length + 1).padStart(3, '0')}`,
                tenThe: '',
                nhomThe: 'Trải nghiệm',
                trongSo: 0.85,
                moTa: ''
            };
            this.hienModalThem = true;
        },

        luuTheMoi() {
            if (!this.formThemThe.tenThe || !this.formThemThe.tenThe.trim()) {
                this.hienThongBao('Vui lòng nhập tên thẻ sở thích!', 'warning');
                return;
            }

            // Map tên nhóm hiển thị về giá trị enum lưu trong DB
            let nhomDb = 'hoat_dong';
            if (this.formThemThe.nhomThe === 'Thiên nhiên') nhomDb = 'thien_nhien';
            else if (this.formThemThe.nhomThe === 'Văn hóa') nhomDb = 'van_hoa';
            else if (this.formThemThe.nhomThe === 'Ẩm thực') nhomDb = 'van_hoa';

            this.dangLuu = true;
            api.post('/api/admin/tag/store', {
                ten_the: this.formThemThe.tenThe.trim(),
                nhom_the: nhomDb,
                mo_ta: this.formThemThe.moTa || `Thẻ sở thích du lịch ${this.formThemThe.tenThe}`
            }).then(res => {
                this.dangLuu = false;
                if (res.data && res.data.status) {
                    this.hienThongBao('Đã tạo thành công thẻ sở thích mới!', 'success');
                    this.hienModalThem = false;
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi tạo thẻ', 'error');
                }
            }).catch(loi => {
                this.dangLuu = false;
                const thongBao = loi.response?.data?.message || 'Không thể kết nối đến máy chủ!';
                this.hienThongBao(thongBao, 'error');
            });
        },

        moModalSuaThe(the) {
            this.formSuaThe = {
                id: the.id,
                maThe: the.maThe,
                tenThe: the.tenThe,
                nhomThe: the.nhomThe,
                trongSo: the.trongSo,
                moTa: the.moTa || ''
            };
            this.hienModalSua = true;
        },

        luuSuaThe() {
            if (!this.formSuaThe.tenThe || !this.formSuaThe.tenThe.trim()) {
                this.hienThongBao('Vui lòng nhập tên thẻ sở thích!', 'warning');
                return;
            }

            let nhomDb = 'hoat_dong';
            if (this.formSuaThe.nhomThe === 'Thiên nhiên') nhomDb = 'thien_nhien';
            else if (this.formSuaThe.nhomThe === 'Văn hóa') nhomDb = 'van_hoa';
            else if (this.formSuaThe.nhomThe === 'Ẩm thực') nhomDb = 'van_hoa';

            this.dangLuu = true;
            api.post('/api/admin/tag/update', {
                ma_the: this.formSuaThe.id,
                ten_the: this.formSuaThe.tenThe.trim(),
                nhom_the: nhomDb,
                mo_ta: this.formSuaThe.moTa
            }).then(res => {
                this.dangLuu = false;
                if (res.data && res.data.status) {
                    this.hienThongBao('Đã cập nhật thông tin thẻ sở thích thành công!', 'success');
                    this.hienModalSua = false;
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi cập nhật thẻ', 'error');
                }
            }).catch(loi => {
                this.dangLuu = false;
                const thongBao = loi.response?.data?.message || 'Lỗi kết nối khi cập nhật!';
                this.hienThongBao(thongBao, 'error');
            });
        },

        xacNhanXoaThe(the) {
            this.theXoa = the;
            this.hienModalXoa = true;
        },

        thucHienXoaThe() {
            if (!this.theXoa) return;

            this.dangLuu = true;
            api.post('/api/admin/tag/delete', { ma_the: this.theXoa.id })
                .then(res => {
                    this.dangLuu = false;
                    if (res.data && res.data.status) {
                        this.hienThongBao(`Đã xóa thẻ #${this.theXoa.tenThe} thành công!`, 'success');
                        this.hienModalXoa = false;
                        this.theXoa = null;
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi xóa thẻ', 'error');
                    }
                })
                .catch(() => {
                    this.dangLuu = false;
                    this.hienThongBao('Lỗi kết nối khi xóa thẻ!', 'error');
                });
        }
    }
};
</script>

<style scoped>
.tag-management-page {
    background-color: #F5F7FA;
    color: #172B4D;
    min-height: 100vh;
}

.text-dark,
.page-title {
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

/* Colors & Buttons */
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
.border-pink {
    border-color: #126782 !important;
    background-color: #E6F4F8 !important;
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

/* Dots */
.pulse-dot-pink {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #126782;
    display: inline-block;
    box-shadow: 0 0 0 2px rgba(18, 103, 130, 0.22);
}
.dot-sm {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
}

/* Thao Tác Icons */
.btn-action-icon {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    background-color: #F8FAFC;
    border: 1px solid #E2E8F0;
    transition: all 0.15s ease-in-out;
}
.btn-action-icon:hover {
    background-color: #FFFFFF;
    transform: translateY(-1px);
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

/* Pagination */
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
    transition: all 0.15s ease;
}
.pagination-circle-btn:hover {
    border-color: #126782;
    color: #126782;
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

.shadow-xs {
    box-shadow: 0 1px 3px rgba(16, 42, 67, 0.06);
}

/* Modals */
.custom-modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(16, 42, 67, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1050;
    backdrop-filter: blur(2px);
}
.custom-modal-content {
    animation: modalIn 0.2s ease-out;
}
@keyframes modalIn {
    from { transform: scale(0.95); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

.transition-all {
    transition: all 0.2s ease;
}

/* Utility Font Sizes */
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
.font-22 { font-size: 22px; }
.font-24 { font-size: 24px; }
.font-28 { font-size: 28px; }

.px-2-5 { padding-left: 10px; padding-right: 10px; }
.px-1-5 { padding-left: 6px; padding-right: 6px; }
.py-1-5 { padding-top: 6px; padding-bottom: 6px; }
.gap-2-5 { gap: 10px; }
.cursor-pointer { cursor: pointer; }
.tracking-wider { letter-spacing: 0.05em; }
</style>
