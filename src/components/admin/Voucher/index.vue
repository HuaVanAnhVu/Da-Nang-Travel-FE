<template>
    <div class="voucher-page p-3 p-lg-4">
        <!-- Top Title & Action Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2" style="background-color: #E6F4F8; border: 1px solid rgba(18, 103, 130, 0.22);">
                    <span class="pulse-dot-cyan"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">QUẢN LÝ ƯU ĐÃI &amp; MÃ GIẢM GIÁ</span>
                </div>
                <h2 class="page-title fw-bold text-dark mb-1 font-24">Quản Lý Danh Sách Voucher Toàn Sàn &amp; Đối Tác</h2>
                <p class="text-muted font-13 mb-0" style="max-width: 820px;">
                    Phát hành, theo dõi tiến độ sử dụng và điều phối các mã voucher kích cầu du lịch Đà Nẵng áp dụng trên toàn sàn hoặc cho đối tác cụ thể.
                </p>
            </div>

            <!-- Top Actions: Tạo Mới & Làm Mới -->
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-2xs d-flex align-items-center gap-1-5" 
                    @click="lamMoiDuLieu" :disabled="dangTai">
                    <i class="bx bx-refresh font-16" :class="{ 'bx-spin': dangTai }" style="color: #126782;"></i>
                    <span>Làm Mới</span>
                </button>
                <button class="btn btn-primary-ocean text-white rounded-pill px-4 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1-5" 
                    @click="moModalThem">
                    <i class="bx bx-plus-circle font-16"></i>
                    <span>Tạo Voucher Mới</span>
                </button>
            </div>
        </div>

        <!-- 4 KPI Cards Tính Từ Dữ Liệu Thực Tế -->
        <div class="row g-3 mb-4">
            <!-- KPI 1: Tổng số Voucher -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TỔNG SỐ VOUCHER</div>
                            <div class="font-26 fw-bold text-dark mt-1">{{ kpiTongSo }}</div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 44px; height: 44px;">
                            <i class="bx bxs-coupon font-22" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                        <span>Toàn sàn: <b style="color: #126782;">{{ kpiToanSan }}</b></span>
                        <span>Đối tác: <b style="color: #102A43;">{{ kpiDoiTac }}</b></span>
                    </div>
                </div>
            </div>

            <!-- KPI 2: Đang Hoạt Động -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">ĐANG HOẠT ĐỘNG</div>
                            <div class="font-26 fw-bold mt-1" style="color: #15803D;">{{ kpiHoatDong }}</div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DCFCE7; width: 44px; height: 44px;">
                            <i class="bx bx-check-shield font-22" style="color: #15803D;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top d-flex justify-content-between align-items-center font-11">
                        <span class="text-muted">Tạm dừng / Hết hạn:</span>
                        <span class="fw-bold text-danger">{{ kpiTamDung }}</span>
                    </div>
                </div>
            </div>

            <!-- KPI 3: Lượt Đã Sử Dụng -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">LƯỢT ĐÃ ÁP DỤNG</div>
                            <div class="font-26 fw-bold mt-1" style="color: #1D4ED8;">{{ kpiLuotDung.toLocaleString('vi-VN') }}</div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DBEAFE; width: 44px; height: 44px;">
                            <i class="bx bx-user-check font-22" style="color: #1D4ED8;"></i>
                        </div>
                    </div>
                    <div class="pt-2 border-top d-flex justify-content-between align-items-center font-11 text-muted">
                        <span>Tổng phát hành:</span>
                        <span class="fw-bold text-dark">{{ kpiTongGioiHan.toLocaleString('vi-VN') }} lượt</span>
                    </div>
                </div>
            </div>

            <!-- KPI 4: Tỷ lệ tiêu thụ Quota -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 text-white border shadow-xs h-100 d-flex flex-column justify-content-between" 
                    style="background: linear-gradient(135deg, #102A43 0%, #126782 100%); border-color: #102A43 !important;">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="font-11 fw-bold text-uppercase tracking-wider" style="color: #CBD5E1;">TỶ LỆ TIÊU THỤ VOUCHER</div>
                            <div class="font-26 fw-bold text-white mt-1">{{ kpiTyLeTieuThu }}%</div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: rgba(255, 255, 255, 0.16); width: 44px; height: 44px;">
                            <i class="bx bx-trending-up font-22" style="color: #FFB454;"></i>
                        </div>
                    </div>
                    <div>
                        <div class="progress rounded-pill mb-1" style="height: 6px; background-color: rgba(255, 255, 255, 0.25);">
                            <div class="progress-bar rounded-pill" :style="{ width: kpiTyLeTieuThu + '%', backgroundColor: '#FFB454' }"></div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center font-10" style="color: #E2E8F0;">
                            <span>Hiệu suất kích cầu</span>
                            <span class="badge rounded-pill px-2 py-0-5 font-9 fw-bold" style="background-color: #FFB454; color: #102A43;">ỔN ĐỊNH</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Filter & Search Bar -->
        <div class="card border-0 rounded-4 shadow-xs bg-white p-3 mb-4">
            <div class="row g-2 align-items-center mb-3">
                <!-- Search -->
                <div class="col-12 col-md-5">
                    <div class="position-relative">
                        <i class="bx bx-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted font-16"></i>
                        <input 
                            type="text" 
                            v-model="tuKhoaTim" 
                            class="form-control form-control-sm rounded-pill ps-5 bg-light border-0 font-12"
                            placeholder="Tìm kiếm theo mã voucher (VD: HELLOVN10, VIPMEMBER...)"
                        />
                    </div>
                </div>

                <!-- Lọc loại giảm giá -->
                <div class="col-6 col-md-3">
                    <select class="form-select form-select-sm rounded-pill bg-light border-0 font-12" v-model="locLoaiGiam">
                        <option value="">Tất cả loại giảm giá</option>
                        <option value="phan_tram">Phần trăm (%)</option>
                        <option value="tien_mat">Số tiền cố định (VNĐ)</option>
                    </select>
                </div>

                <!-- Lọc phạm vi đối tác -->
                <div class="col-6 col-md-3">
                    <select class="form-select form-select-sm rounded-pill bg-light border-0 font-12" v-model="locPhamVi">
                        <option value="">Tất cả phạm vi áp dụng</option>
                        <option value="toan_san">Voucher Toàn Hệ Thống</option>
                        <option value="doi_tac">Voucher Của Đối Tác</option>
                    </select>
                </div>

                <!-- Nút đặt lại -->
                <div class="col-12 col-md-1">
                    <button class="btn btn-sm btn-light w-100 rounded-pill font-12 fw-semibold text-secondary d-flex align-items-center justify-content-center gap-1" 
                        @click="datLaiBoLoc" title="Đặt lại bộ lọc">
                        <i class="bx bx-reset font-16"></i>
                    </button>
                </div>
            </div>

            <!-- Tab Pills Trạng Thái -->
            <div class="d-flex align-items-center gap-2 flex-wrap font-11 pt-2 border-top">
                <span class="fw-bold text-muted me-1">Trạng thái:</span>
                <button 
                    class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                    :class="tabTrangThai === 'tat_ca' ? 'btn-primary-ocean text-white shadow-xs' : 'btn-light text-muted'"
                    @click="tabTrangThai = 'tat_ca'"
                >
                    Tất cả ({{ dsVoucher.length }})
                </button>
                <button 
                    class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                    :class="tabTrangThai === 'hoat_dong' ? 'btn-primary-ocean text-white shadow-xs' : 'btn-light text-muted'"
                    @click="tabTrangThai = 'hoat_dong'"
                >
                    Đang hoạt động ({{ demTheoTrangThai('hoat_dong') }})
                </button>
                <button 
                    class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                    :class="tabTrangThai === 'tam_dung' ? 'btn-primary-ocean text-white shadow-xs' : 'btn-light text-muted'"
                    @click="tabTrangThai = 'tam_dung'"
                >
                    Tạm dừng ({{ demTheoTrangThai('tam_dung') }})
                </button>
                <button 
                    class="btn btn-sm rounded-pill px-3 py-1 font-11 fw-bold transition-all"
                    :class="tabTrangThai === 'het_han' ? 'btn-primary-ocean text-white shadow-xs' : 'btn-light text-muted'"
                    @click="tabTrangThai = 'het_han'"
                >
                    Hết hạn ({{ demTheoTrangThai('het_han') }})
                </button>
            </div>
        </div>

        <!-- Master Table: Danh Sách Voucher -->
        <div class="card border-0 rounded-4 shadow-xs bg-white overflow-hidden mb-4">
            <div class="d-flex justify-content-between align-items-center p-3 px-4 border-bottom flex-wrap gap-2">
                <div class="d-flex align-items-center gap-2">
                    <span class="dot-cyan"></span>
                    <h6 class="font-14 fw-bold text-dark mb-0">Danh Sách Mã Ưu Đãi Đang Quản Lý</h6>
                    <span class="badge rounded-pill font-11 px-2 py-0-5" style="background-color: #E6F4F8; color: #126782;">
                        {{ dsVoucherLoc.length }} mã
                    </span>
                </div>
                <div class="d-flex align-items-center gap-2 text-muted font-11">
                    <span>Trang {{ trangHienTai }} / {{ tongSoTrang }}</span>
                </div>
            </div>

            <div class="table-responsive">
                <table class="table table-hover align-middle mb-0 font-12">
                    <thead style="background-color: #F8FAFC; border-bottom: 1px solid #E2E8F0;">
                        <tr class="font-11 text-muted text-uppercase tracking-wider">
                            <th class="ps-4 py-3" style="width: 4%;">#</th>
                            <th class="py-3" style="width: 17%;">MÃ VOUCHER</th>
                            <th class="py-3" style="width: 18%;">MỨC GIẢM</th>
                            <th class="py-3" style="width: 13%;">ĐƠN TỐI THIỂU</th>
                            <th class="py-3" style="width: 16%;">PHẠM VI ÁP DỤNG</th>
                            <th class="py-3" style="width: 12%;">ĐÃ DÙNG / TỔNG</th>
                            <th class="py-3" style="width: 10%;">TRẠNG THÁI</th>
                            <th class="py-3 pe-4 text-center" style="width: 10%;">THAO TÁC</th>
                        </tr>
                    </thead>
                    <tbody>
                        <!-- Loading State -->
                        <tr v-if="dangTai">
                            <td colspan="8" class="text-center py-5 text-muted">
                                <i class="bx bx-loader-alt bx-spin font-24 mb-2 d-block" style="color: #126782;"></i>
                                <span>Đang tải danh sách voucher...</span>
                            </td>
                        </tr>

                        <!-- Empty State -->
                        <tr v-else-if="dsVoucherLoc.length === 0">
                            <td colspan="8" class="text-center py-5 text-muted">
                                <i class="bx bx-folder-open font-28 d-block mb-1 text-muted"></i>
                                <span>Không tìm thấy mã voucher nào phù hợp.</span>
                            </td>
                        </tr>

                        <!-- Data Rows -->
                        <tr v-else v-for="(v, chiSo) in dsVoucherPhanTrang" :key="v.ma_voucher">
                            <!-- STT -->
                            <td class="ps-4 py-3 text-muted font-11">
                                {{ (trangHienTai - 1) * soMucMoiTrang + chiSo + 1 }}
                            </td>

                            <!-- Mã Voucher & Copy -->
                            <td class="py-3">
                                <div class="d-flex align-items-center gap-1-5">
                                    <span class="badge rounded-pill font-11 fw-bold px-2-5 py-1 font-mono text-uppercase" 
                                        style="background-color: #E6F4F8; color: #126782; letter-spacing: 0.04em;">
                                        {{ v.ma_giam_gia }}
                                    </span>
                                    <button class="btn btn-sm btn-icon-subtle p-1" @click="saoChepMa(v.ma_giam_gia)" title="Sao chép mã voucher">
                                        <i class="bx bx-copy font-14 text-muted"></i>
                                    </button>
                                </div>
                                <div class="font-10 text-muted mt-1">
                                    {{ dinhDangNgay(v.ngay_bat_dau) }} &rarr; {{ dinhDangNgay(v.ngay_ket_thuc) }}
                                </div>
                            </td>

                            <!-- Mức giảm -->
                            <td class="py-3">
                                <div v-if="v.loai_giam_gia === 'phan_tram'">
                                    <span class="fw-bold font-13" style="color: #126782;">
                                        Giảm {{ Number(v.gia_tri_giam) }}%
                                    </span>
                                    <div class="font-10 text-muted" v-if="v.giam_toi_da > 0">
                                        Tối đa {{ Number(v.giam_toi_da).toLocaleString('vi-VN') }} đ
                                    </div>
                                </div>
                                <div v-else>
                                    <span class="fw-bold font-13" style="color: #102A43;">
                                        Giảm {{ Number(v.gia_tri_giam).toLocaleString('vi-VN') }} đ
                                    </span>
                                    <div class="font-10 text-muted">Giảm tiền mặt trực tiếp</div>
                                </div>
                            </td>

                            <!-- Đơn tối thiểu -->
                            <td class="py-3">
                                <span v-if="Number(v.gia_tri_don_toi_thieu) > 0" class="fw-bold text-dark font-12">
                                    {{ Number(v.gia_tri_don_toi_thieu).toLocaleString('vi-VN') }} đ
                                </span>
                                <span v-else class="badge bg-light text-muted font-10 rounded-pill px-2">
                                    0 đ (Không giới hạn)
                                </span>
                            </td>

                            <!-- Phạm vi áp dụng -->
                            <td class="py-3">
                                <div v-if="!v.ma_doi_tac" class="d-inline-flex align-items-center gap-1 badge rounded-pill font-10 fw-bold px-2-5 py-1" 
                                    style="background-color: #DBEAFE; color: #1D4ED8; border: 1px solid #BFDBFE;">
                                    <i class="bx bx-globe font-12"></i> Toàn sàn hệ thống
                                </div>
                                <div v-else class="d-inline-flex align-items-center gap-1 badge rounded-pill font-10 fw-bold px-2-5 py-1 text-truncate" 
                                    style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A; max-width: 170px;" 
                                    :title="v.doi_tac ? v.doi_tac.ten_cong_ty : ('Đối tác #' + v.ma_doi_tac)">
                                    <i class="bx bx-building font-12"></i> {{ v.doi_tac ? v.doi_tac.ten_cong_ty : ('Đối tác #' + v.ma_doi_tac) }}
                                </div>
                            </td>

                            <!-- Lượt sử dụng / Giới hạn -->
                            <td class="py-3">
                                <div class="d-flex align-items-center justify-content-between font-11 mb-1">
                                    <span class="fw-bold text-dark">{{ v.so_lan_da_dung || 0 }}</span>
                                    <span class="text-muted">/ {{ v.gioi_han_su_dung || 100 }}</span>
                                </div>
                                <div class="progress rounded-pill" style="height: 5px;">
                                    <div class="progress-bar rounded-pill" 
                                        :style="{ 
                                            width: tinhPhanTramDung(v) + '%', 
                                            backgroundColor: tinhPhanTramDung(v) > 85 ? '#DC2626' : '#126782' 
                                        }">
                                    </div>
                                </div>
                            </td>

                            <!-- Trạng thái (Bấm trực tiếp để đổi) -->
                            <td class="py-3">
                                <button class="btn btn-sm p-0 border-0 bg-transparent" 
                                    @click="doiTrangThaiVoucher(v)" 
                                    :title="v.trang_thai_kich_hoat ? 'Click để tạm dừng' : 'Click để kích hoạt'">
                                    <span v-if="v.trang_thai_kich_hoat" class="badge rounded-pill font-10 fw-bold px-2-5 py-1 d-inline-flex align-items-center gap-1 cursor-pointer" 
                                        style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                        <span class="dot-green"></span> Hoạt động
                                    </span>
                                    <span v-else class="badge rounded-pill font-10 fw-bold px-2-5 py-1 d-inline-flex align-items-center gap-1 cursor-pointer" 
                                        style="background-color: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;">
                                        <span class="dot-red"></span> Tạm dừng
                                    </span>
                                </button>
                            </td>

                            <!-- CỘT THAO TÁC CÓ 4 NÚT HÀNH ĐỘNG RÕ RÀNG -->
                            <td class="py-3 pe-4 text-center">
                                <div class="d-flex align-items-center justify-content-center gap-1">
                                    <!-- Xem chi tiết -->
                                    <button class="btn btn-sm btn-action-icon text-primary" 
                                        @click="moModalChiTiet(v)" 
                                        title="Xem chi tiết voucher">
                                        <i class="bx bx-show font-16"></i>
                                    </button>

                                    <!-- Chỉnh sửa -->
                                    <button class="btn btn-sm btn-action-icon text-warning" 
                                        @click="moModalSua(v)" 
                                        title="Chỉnh sửa voucher">
                                        <i class="bx bx-edit font-16"></i>
                                    </button>

                                    <!-- Xóa -->
                                    <button class="btn btn-sm btn-action-icon text-danger" 
                                        @click="moModalXoa(v)" 
                                        title="Xóa voucher">
                                        <i class="bx bx-trash font-16"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Pagination Footer -->
            <div v-if="dsVoucherLoc.length > 0" class="d-flex flex-wrap justify-content-between align-items-center gap-2 p-3 px-4 border-top font-12 bg-white">
                <div class="text-muted">
                    Hiển thị <b>{{ (trangHienTai - 1) * soMucMoiTrang + 1 }} – {{ Math.min(trangHienTai * soMucMoiTrang, dsVoucherLoc.length) }}</b> trong tổng số <b>{{ dsVoucherLoc.length }}</b> mã voucher
                </div>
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

        <!-- ==================== MODAL 1: TẠO VOUCHER MỚI ==================== -->
        <div v-if="hienModalThem" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 620px; width: 94%;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <h5 class="fw-bold text-dark mb-0 font-16 d-flex align-items-center gap-2">
                        <i class="bx bx-gift" style="color: #126782;"></i> Phát Hành Mã Voucher Mới
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalThem = false">
                        <i class="bx bx-x font-18"></i>
                    </button>
                </div>

                <div class="row g-2 mb-3 font-12">
                    <!-- Mã Voucher -->
                    <div class="col-12 col-md-7">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Mã Voucher (Code) *</label>
                        <div class="input-group input-group-sm">
                            <input type="text" v-model="formThem.ma_giam_gia" class="form-control font-12 font-mono text-uppercase fw-bold rounded-start-3" placeholder="VD: DIFF2025" />
                            <button class="btn btn-outline-secondary font-11" type="button" @click="sinhMaNgauNhien" title="Tạo mã ngẫu nhiên">
                                <i class="bx bx-dice-5 font-14"></i> Tự sinh mã
                            </button>
                        </div>
                    </div>

                    <!-- Phạm Vi Áp Dụng (Toàn sàn hoặc Đối tác) -->
                    <div class="col-12 col-md-5">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Phạm Vi Áp Dụng</label>
                        <select v-model="formThem.ma_doi_tac" class="form-select form-select-sm font-12 rounded-3">
                            <option :value="null">Toàn Hệ Thống (Admin)</option>
                            <option v-for="dt in dsDoiTac" :key="dt.ma_doi_tac" :value="dt.ma_doi_tac">
                                {{ dt.ten_cong_ty }}
                            </option>
                        </select>
                    </div>
                </div>

                <div class="row g-2 mb-3 font-12">
                    <!-- Loại giảm giá -->
                    <div class="col-12 col-md-4">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Loại Giảm Giá *</label>
                        <select v-model="formThem.loai_giam_gia" class="form-select form-select-sm font-12 rounded-3">
                            <option value="phan_tram">Phần trăm (%)</option>
                            <option value="tien_mat">Số tiền mặt (VNĐ)</option>
                        </select>
                    </div>

                    <!-- Giá trị giảm -->
                    <div class="col-12 col-md-4">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">
                            {{ formThem.loai_giam_gia === 'phan_tram' ? 'Mức Giảm (%) *' : 'Số Tiền Giảm (VNĐ) *' }}
                        </label>
                        <input type="number" v-model.number="formThem.gia_tri_giam" class="form-control form-control-sm font-12 rounded-3" 
                            :placeholder="formThem.loai_giam_gia === 'phan_tram' ? 'VD: 15' : 'VD: 100000'" min="1" />
                    </div>

                    <!-- Giảm tối đa (nếu phần trăm) -->
                    <div class="col-12 col-md-4">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Giảm Tối Đa (VNĐ)</label>
                        <input type="number" v-model.number="formThem.giam_toi_da" class="form-control form-control-sm font-12 rounded-3" 
                            :disabled="formThem.loai_giam_gia !== 'phan_tram'" placeholder="VD: 300000" min="0" />
                    </div>
                </div>

                <div class="row g-2 mb-3 font-12">
                    <!-- Đơn tối thiểu -->
                    <div class="col-12 col-md-6">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Đơn Hàng Tối Thiểu (VNĐ)</label>
                        <input type="number" v-model.number="formThem.gia_tri_don_toi_thieu" class="form-control form-control-sm font-12 rounded-3" placeholder="VD: 500000" min="0" />
                    </div>

                    <!-- Giới hạn số lượng (Quota) -->
                    <div class="col-12 col-md-6">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Số Lượng Phát Hành (Lượt) *</label>
                        <input type="number" v-model.number="formThem.gioi_han_su_dung" class="form-control form-control-sm font-12 rounded-3" placeholder="VD: 200" min="1" />
                    </div>
                </div>

                <div class="row g-2 mb-3 font-12">
                    <!-- Ngày bắt đầu -->
                    <div class="col-12 col-md-6">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Ngày Bắt Đầu Hiệu Lực</label>
                        <input type="date" v-model="formThem.ngay_bat_dau" class="form-control form-control-sm font-12 rounded-3" />
                    </div>

                    <!-- Ngày kết thúc -->
                    <div class="col-12 col-md-6">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Ngày Hết Hạn</label>
                        <input type="date" v-model="formThem.ngay_ket_thuc" class="form-control form-control-sm font-12 rounded-3" />
                    </div>
                </div>

                <!-- Trạng thái ban đầu -->
                <div class="form-check form-switch mb-3 font-12">
                    <input class="form-check-input" type="checkbox" id="checkTrangThaiThem" v-model="formThem.trang_thai_kich_hoat">
                    <label class="form-check-label fw-semibold text-dark" for="checkTrangThaiThem">
                        Kích hoạt mã voucher ngay sau khi tạo
                    </label>
                </div>

                <!-- Footer Buttons -->
                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button class="btn btn-sm btn-light rounded-pill px-3" @click="hienModalThem = false">Hủy Bỏ</button>
                    <button class="btn btn-sm btn-primary-ocean text-white rounded-pill px-4 fw-bold" @click="xacNhanThem" :disabled="dangXuLy">
                        <i class="bx font-14 me-1" :class="dangXuLy ? 'bx-loader-alt bx-spin' : 'bx-check'"></i>
                        {{ dangXuLy ? 'Đang Tạo...' : 'Phát Hành Voucher' }}
                    </button>
                </div>
            </div>
        </div>

        <!-- ==================== MODAL 2: CHỈNH SỬA VOUCHER ==================== -->
        <div v-if="hienModalSua" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 620px; width: 94%;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <h5 class="fw-bold text-dark mb-0 font-16 d-flex align-items-center gap-2">
                        <i class="bx bx-edit" style="color: #126782;"></i> Chỉnh Sửa Mã Voucher: <span class="font-mono text-uppercase" style="color: #126782;">{{ formSua.ma_giam_gia }}</span>
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalSua = false">
                        <i class="bx bx-x font-18"></i>
                    </button>
                </div>

                <div class="row g-2 mb-3 font-12">
                    <!-- Mã Voucher -->
                    <div class="col-12 col-md-7">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Mã Voucher (Code) *</label>
                        <input type="text" v-model="formSua.ma_giam_gia" class="form-control form-control-sm font-12 font-mono text-uppercase fw-bold rounded-3" />
                    </div>

                    <!-- Phạm Vi Áp Dụng -->
                    <div class="col-12 col-md-5">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Phạm Vi Áp Dụng</label>
                        <select v-model="formSua.ma_doi_tac" class="form-select form-select-sm font-12 rounded-3">
                            <option :value="null">Toàn Hệ Thống (Admin)</option>
                            <option v-for="dt in dsDoiTac" :key="dt.ma_doi_tac" :value="dt.ma_doi_tac">
                                {{ dt.ten_cong_ty }}
                            </option>
                        </select>
                    </div>
                </div>

                <div class="row g-2 mb-3 font-12">
                    <!-- Loại giảm giá -->
                    <div class="col-12 col-md-4">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Loại Giảm Giá *</label>
                        <select v-model="formSua.loai_giam_gia" class="form-select form-select-sm font-12 rounded-3">
                            <option value="phan_tram">Phần trăm (%)</option>
                            <option value="tien_mat">Số tiền mặt (VNĐ)</option>
                        </select>
                    </div>

                    <!-- Giá trị giảm -->
                    <div class="col-12 col-md-4">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">
                            {{ formSua.loai_giam_gia === 'phan_tram' ? 'Mức Giảm (%) *' : 'Số Tiền Giảm (VNĐ) *' }}
                        </label>
                        <input type="number" v-model.number="formSua.gia_tri_giam" class="form-control form-control-sm font-12 rounded-3" min="1" />
                    </div>

                    <!-- Giảm tối đa -->
                    <div class="col-12 col-md-4">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Giảm Tối Đa (VNĐ)</label>
                        <input type="number" v-model.number="formSua.giam_toi_da" class="form-control form-control-sm font-12 rounded-3" 
                            :disabled="formSua.loai_giam_gia !== 'phan_tram'" min="0" />
                    </div>
                </div>

                <div class="row g-2 mb-3 font-12">
                    <!-- Đơn tối thiểu -->
                    <div class="col-12 col-md-6">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Đơn Hàng Tối Thiểu (VNĐ)</label>
                        <input type="number" v-model.number="formSua.gia_tri_don_toi_thieu" class="form-control form-control-sm font-12 rounded-3" min="0" />
                    </div>

                    <!-- Giới hạn số lượng -->
                    <div class="col-12 col-md-6">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Số Lượng Quota (Lượt) *</label>
                        <input type="number" v-model.number="formSua.gioi_han_su_dung" class="form-control form-control-sm font-12 rounded-3" min="1" />
                    </div>
                </div>

                <div class="row g-2 mb-3 font-12">
                    <!-- Ngày bắt đầu -->
                    <div class="col-12 col-md-6">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Ngày Bắt Đầu Hiệu Lực</label>
                        <input type="date" v-model="formSua.ngay_bat_dau" class="form-control form-control-sm font-12 rounded-3" />
                    </div>

                    <!-- Ngày kết thúc -->
                    <div class="col-12 col-md-6">
                        <label class="form-label font-11 fw-bold text-uppercase text-muted">Ngày Hết Hạn</label>
                        <input type="date" v-model="formSua.ngay_ket_thuc" class="form-control form-control-sm font-12 rounded-3" />
                    </div>
                </div>

                <!-- Trạng thái -->
                <div class="form-check form-switch mb-3 font-12">
                    <input class="form-check-input" type="checkbox" id="checkTrangThaiSua" v-model="formSua.trang_thai_kich_hoat">
                    <label class="form-check-label fw-semibold text-dark" for="checkTrangThaiSua">
                        Đang hoạt động (Kích hoạt áp dụng trên sàn)
                    </label>
                </div>

                <!-- Footer Buttons -->
                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button class="btn btn-sm btn-light rounded-pill px-3" @click="hienModalSua = false">Hủy Bỏ</button>
                    <button class="btn btn-sm btn-primary-ocean text-white rounded-pill px-4 fw-bold" @click="xacNhanSua" :disabled="dangXuLy">
                        <i class="bx font-14 me-1" :class="dangXuLy ? 'bx-loader-alt bx-spin' : 'bx-save'"></i>
                        {{ dangXuLy ? 'Đang Lưu...' : 'Cập Nhật Voucher' }}
                    </button>
                </div>
            </div>
        </div>

        <!-- ==================== MODAL 3: XEM CHI TIẾT VOUCHER ==================== -->
        <div v-if="hienModalChiTiet && voucherChiTiet" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 520px; width: 92%;">
                <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <h5 class="fw-bold text-dark mb-0 font-16 d-flex align-items-center gap-2">
                        <i class="bx bxs-coupon" style="color: #126782;"></i> Thẻ Chi Tiết Voucher
                    </h5>
                    <button class="btn btn-sm btn-light rounded-circle p-1" @click="hienModalChiTiet = false">
                        <i class="bx bx-x font-18"></i>
                    </button>
                </div>

                <!-- Coupon Ticket Card Design -->
                <div class="coupon-ticket p-3 rounded-4 mb-3" style="background: linear-gradient(135deg, #102A43 0%, #126782 100%); color: #FFFFFF;">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <span class="badge rounded-pill font-10 fw-bold px-2 py-0-5 mb-1" style="background-color: #FFB454; color: #102A43;">
                                {{ voucherChiTiet.loai_giam_gia === 'phan_tram' ? 'GIẢM PHẦN TRĂM' : 'GIẢM TIỀN MẶT' }}
                            </span>
                            <div class="font-26 fw-bold text-white font-mono tracking-wider">
                                {{ voucherChiTiet.ma_giam_gia }}
                            </div>
                        </div>
                        <span v-if="voucherChiTiet.trang_thai_kich_hoat" class="badge rounded-pill font-10 px-2 py-1" style="background-color: #DCFCE7; color: #15803D;">
                            ● Đang hoạt động
                        </span>
                        <span v-else class="badge rounded-pill font-10 px-2 py-1" style="background-color: #FEE2E2; color: #B91C1C;">
                            ● Tạm dừng
                        </span>
                    </div>

                    <div class="coupon-dashed-line my-2"></div>

                    <div class="row g-2 font-12 pt-2">
                        <div class="col-6">
                            <span class="text-white-50 font-10 text-uppercase d-block">Mức giảm:</span>
                            <span class="fw-bold font-14" style="color: #FFB454;">
                                {{ voucherChiTiet.loai_giam_gia === 'phan_tram' ? (Number(voucherChiTiet.gia_tri_giam) + '%') : (Number(voucherChiTiet.gia_tri_giam).toLocaleString('vi-VN') + ' đ') }}
                            </span>
                        </div>
                        <div class="col-6 text-end">
                            <span class="text-white-50 font-10 text-uppercase d-block">Giảm tối đa:</span>
                            <span class="fw-bold">
                                {{ voucherChiTiet.giam_toi_da ? (Number(voucherChiTiet.giam_toi_da).toLocaleString('vi-VN') + ' đ') : 'Không giới hạn' }}
                            </span>
                        </div>
                        <div class="col-6">
                            <span class="text-white-50 font-10 text-uppercase d-block">Đơn tối thiểu:</span>
                            <span class="fw-bold">
                                {{ Number(voucherChiTiet.gia_tri_don_toi_thieu || 0).toLocaleString('vi-VN') }} đ
                            </span>
                        </div>
                        <div class="col-6 text-end">
                            <span class="text-white-50 font-10 text-uppercase d-block">Đã dùng / Giới hạn:</span>
                            <span class="fw-bold">
                                {{ voucherChiTiet.so_lan_da_dung || 0 }} / {{ voucherChiTiet.gioi_han_su_dung || 100 }} lượt
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Chi tiết bổ sung -->
                <div class="list-group list-group-flush font-12 mb-3">
                    <div class="list-group-item px-0 d-flex justify-content-between">
                        <span class="text-muted">Phạm vi áp dụng:</span>
                        <span class="fw-bold text-dark">
                            {{ voucherChiTiet.doi_tac ? voucherChiTiet.doi_tac.ten_cong_ty : 'Toàn sàn hệ thống (Admin phát hành)' }}
                        </span>
                    </div>
                    <div class="list-group-item px-0 d-flex justify-content-between">
                        <span class="text-muted">Thời hạn áp dụng:</span>
                        <span class="fw-semibold text-dark">
                            {{ dinhDangNgay(voucherChiTiet.ngay_bat_dau) }} &rarr; {{ dinhDangNgay(voucherChiTiet.ngay_ket_thuc) }}
                        </span>
                    </div>
                    <div class="list-group-item px-0 d-flex justify-content-between">
                        <span class="text-muted">Ngày tạo trên hệ thống:</span>
                        <span class="text-muted">
                            {{ dinhDangNgay(voucherChiTiet.created_at) }}
                        </span>
                    </div>
                </div>

                <!-- Footer Actions -->
                <div class="d-flex justify-content-end gap-2 pt-2 border-top">
                    <button class="btn btn-sm btn-outline-secondary rounded-pill px-3" @click="saoChepMa(voucherChiTiet.ma_giam_gia)">
                        <i class="bx bx-copy font-14 me-1"></i> Sao Chép Mã
                    </button>
                    <button class="btn btn-sm btn-light rounded-pill px-3" @click="hienModalChiTiet = false">
                        Đóng
                    </button>
                </div>
            </div>
        </div>

        <!-- ==================== MODAL 4: XÁC NHẬN XÓA VOUCHER ==================== -->
        <div v-if="hienModalXoa && voucherXoa" class="custom-modal-backdrop">
            <div class="custom-modal-content rounded-4 p-4 bg-white shadow-lg" style="max-width: 440px; width: 90%;">
                <div class="text-center mb-3">
                    <div class="rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-2" style="background-color: #FEE2E2;">
                        <i class="bx bx-trash font-28 text-danger"></i>
                    </div>
                    <h5 class="fw-bold text-dark mb-1 font-16">Xác Nhận Xóa Mã Voucher?</h5>
                    <p class="text-muted font-12 mb-0">
                        Bạn có chắc chắn muốn xóa mã voucher <b class="font-mono text-dark">{{ voucherXoa.ma_giam_gia }}</b>? Mã này sẽ bị thu hồi và khách hàng không thể nhập áp dụng được nữa.
                    </p>
                </div>

                <div class="d-flex justify-content-center gap-2 pt-2">
                    <button class="btn btn-sm btn-light rounded-pill px-3 font-12" @click="hienModalXoa = false">
                        Hủy Bỏ
                    </button>
                    <button class="btn btn-sm btn-danger rounded-pill px-4 font-12 fw-bold" @click="xacNhanXoa" :disabled="dangXuLy">
                        <i class="bx font-14 me-1" :class="dangXuLy ? 'bx-loader-alt bx-spin' : 'bx-trash'"></i>
                        {{ dangXuLy ? 'Đang Xóa...' : 'Đồng Ý Xóa' }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'VoucherAdminComponent',
    data() {
        return {
            dangTai: false,
            dangXuLy: false,
            dsVoucher: [],
            dsDoiTac: [],

            // Bộ lọc & Tìm kiếm
            tuKhoaTim: '',
            locLoaiGiam: '',
            locPhamVi: '',
            tabTrangThai: 'tat_ca',

            // Phân trang
            trangHienTai: 1,
            soMucMoiTrang: 8,

            // Modals
            hienModalThem: false,
            hienModalSua: false,
            hienModalChiTiet: false,
            hienModalXoa: false,

            // Form Data Thêm Mới
            formThem: {
                ma_giam_gia: '',
                ma_doi_tac: null,
                loai_giam_gia: 'phan_tram',
                gia_tri_giam: 15,
                giam_toi_da: 200000,
                gia_tri_don_toi_thieu: 1000000,
                gioi_han_su_dung: 100,
                ngay_bat_dau: '',
                ngay_ket_thuc: '',
                trang_thai_kich_hoat: true
            },

            // Form Data Chỉnh Sửa
            formSua: {
                ma_voucher: null,
                ma_giam_gia: '',
                ma_doi_tac: null,
                loai_giam_gia: 'phan_tram',
                gia_tri_giam: 15,
                giam_toi_da: 200000,
                gia_tri_don_toi_thieu: 1000000,
                gioi_han_su_dung: 100,
                ngay_bat_dau: '',
                ngay_ket_thuc: '',
                trang_thai_kich_hoat: true
            },

            // Voucher đang xem / xóa
            voucherChiTiet: null,
            voucherXoa: null
        };
    },
    watch: {
        tuKhoaTim() {
            this.trangHienTai = 1;
        },
        locLoaiGiam() {
            this.trangHienTai = 1;
        },
        locPhamVi() {
            this.trangHienTai = 1;
        },
        tabTrangThai() {
            this.trangHienTai = 1;
        }
    },
    computed: {
        // KPI: Tổng số voucher
        kpiTongSo() {
            return this.dsVoucher.length;
        },
        // KPI: Voucher toàn sàn (Admin)
        kpiToanSan() {
            return this.dsVoucher.filter(v => !v.ma_doi_tac).length;
        },
        // KPI: Voucher đối tác
        kpiDoiTac() {
            return this.dsVoucher.filter(v => v.ma_doi_tac).length;
        },
        // KPI: Voucher đang hoạt động
        kpiHoatDong() {
            return this.dsVoucher.filter(v => v.trang_thai_kich_hoat == 1).length;
        },
        // KPI: Voucher tạm dừng
        kpiTamDung() {
            return this.dsVoucher.filter(v => v.trang_thai_kich_hoat == 0).length;
        },
        // KPI: Tổng lượt dùng
        kpiLuotDung() {
            return this.dsVoucher.reduce((tong, v) => tong + (Number(v.so_lan_da_dung) || 0), 0);
        },
        // KPI: Tổng giới hạn quota
        kpiTongGioiHan() {
            return this.dsVoucher.reduce((tong, v) => tong + (Number(v.gioi_han_su_dung) || 0), 0);
        },
        // KPI: Tỷ lệ tiêu thụ quota
        kpiTyLeTieuThu() {
            if (this.kpiTongGioiHan === 0) return 0;
            return Math.round((this.kpiLuotDung / this.kpiTongGioiHan) * 100);
        },

        // Danh sách voucher sau khi lọc
        dsVoucherLoc() {
            let danhSach = [...this.dsVoucher];

            // 1. Tìm kiếm theo mã voucher
            if (this.tuKhoaTim && this.tuKhoaTim.trim()) {
                const tuKhoa = this.tuKhoaTim.toLowerCase().trim();
                danhSach = danhSach.filter(v => 
                    v.ma_giam_gia && v.ma_giam_gia.toLowerCase().includes(tuKhoa)
                );
            }

            // 2. Lọc loại giảm giá
            if (this.locLoaiGiam) {
                danhSach = danhSach.filter(v => v.loai_giam_gia === this.locLoaiGiam);
            }

            // 3. Lọc phạm vi
            if (this.locPhamVi === 'toan_san') {
                danhSach = danhSach.filter(v => !v.ma_doi_tac);
            } else if (this.locPhamVi === 'doi_tac') {
                danhSach = danhSach.filter(v => v.ma_doi_tac);
            }

            // 4. Lọc tab trạng thái
            if (this.tabTrangThai === 'hoat_dong') {
                danhSach = danhSach.filter(v => v.trang_thai_kich_hoat == 1);
            } else if (this.tabTrangThai === 'tam_dung') {
                danhSach = danhSach.filter(v => v.trang_thai_kich_hoat == 0);
            } else if (this.tabTrangThai === 'het_han') {
                const hienTai = new Date();
                danhSach = danhSach.filter(v => v.ngay_ket_thuc && new Date(v.ngay_ket_thuc) < hienTai);
            }

            return danhSach;
        },

        // Danh sách hiển thị theo phân trang
        dsVoucherPhanTrang() {
            const batDau = (this.trangHienTai - 1) * this.soMucMoiTrang;
            return this.dsVoucherLoc.slice(batDau, batDau + this.soMucMoiTrang);
        },

        // Tổng số trang
        tongSoTrang() {
            return Math.ceil(this.dsVoucherLoc.length / this.soMucMoiTrang) || 1;
        },

        // Danh sách số trang hiển thị
        dsTrangHienThi() {
            const dsTrang = [];
            const soTrangToiDa = 5;
            let batDau = Math.max(1, this.trangHienTai - Math.floor(soTrangToiDa / 2));
            let ketThuc = Math.min(this.tongSoTrang, batDau + soTrangToiDa - 1);
            if (ketThuc - batDau + 1 < soTrangToiDa) {
                batDau = Math.max(1, ketThuc - soTrangToiDa + 1);
            }
            for (let i = batDau; i <= ketThuc; i++) {
                dsTrang.push(i);
            }
            return dsTrang;
        }
    },
    mounted() {
        this.layDuLieu();
    },
    methods: {
        // Toast thông báo
        hienThongBao(thongBao, loai = 'info') {
            if (this.$toast) {
                if (loai === 'success') this.$toast.success(thongBao);
                else if (loai === 'error') this.$toast.error(thongBao);
                else if (loai === 'warning') this.$toast.warning(thongBao);
                else this.$toast.info(thongBao);
            }
        },

        // Định dạng ngày
        dinhDangNgay(ngayStr) {
            if (!ngayStr) return 'N/A';
            try {
                const ngay = new Date(ngayStr);
                if (isNaN(ngay.getTime())) return ngayStr;
                return ngay.toLocaleDateString('vi-VN');
            } catch {
                return ngayStr;
            }
        },

        // Định dạng ngày cho input type="date"
        dinhDangNgayInput(ngayStr) {
            if (!ngayStr) return '';
            try {
                const ngay = new Date(ngayStr);
                if (isNaN(ngay.getTime())) return '';
                return ngay.toISOString().slice(0, 10);
            } catch {
                return '';
            }
        },

        // Tính % đã dùng
        tinhPhanTramDung(v) {
            const daDung = Number(v.so_lan_da_dung) || 0;
            const tong = Number(v.gioi_han_su_dung) || 100;
            if (tong <= 0) return 0;
            return Math.min(100, Math.round((daDung / tong) * 100));
        },

        // Đếm theo trạng thái
        demTheoTrangThai(trangThai) {
            if (trangThai === 'hoat_dong') {
                return this.dsVoucher.filter(v => v.trang_thai_kich_hoat == 1).length;
            } else if (trangThai === 'tam_dung') {
                return this.dsVoucher.filter(v => v.trang_thai_kich_hoat == 0).length;
            } else if (trangThai === 'het_han') {
                const hienTai = new Date();
                return this.dsVoucher.filter(v => v.ngay_ket_thuc && new Date(v.ngay_ket_thuc) < hienTai).length;
            }
            return this.dsVoucher.length;
        },

        // Đặt lại bộ lọc
        datLaiBoLoc() {
            this.tuKhoaTim = '';
            this.locLoaiGiam = '';
            this.locPhamVi = '';
            this.tabTrangThai = 'tat_ca';
            this.trangHienTai = 1;
        },

        // Tải dữ liệu từ Backend API
        layDuLieu() {
            this.dangTai = true;
            api.get('/api/admin/voucher/get-data')
                .then(res => {
                    this.dangTai = false;
                    if (res.data && res.data.status) {
                        this.dsVoucher = res.data.data || [];
                        this.dsDoiTac = res.data.doi_tacs || [];
                    }
                })
                .catch(loi => {
                    this.dangTai = false;
                    console.error('Lỗi khi tải voucher:', loi);
                    this.hienThongBao('Không thể tải danh sách voucher!', 'error');
                });
        },

        // Làm mới dữ liệu
        lamMoiDuLieu() {
            this.layDuLieu();
            this.hienThongBao('Đang đồng bộ dữ liệu voucher mới nhất...', 'info');
        },

        // Sao chép mã voucher
        saoChepMa(ma) {
            if (!ma) return;
            navigator.clipboard.writeText(ma).then(() => {
                this.hienThongBao(`Đã sao chép mã "${ma}" vào clipboard!`, 'success');
            }).catch(() => {
                this.hienThongBao(`Mã voucher: ${ma}`, 'info');
            });
        },

        // Sinh mã ngẫu nhiên
        sinhMaNgauNhien() {
            const tienTo = 'DN';
            const kyTu = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
            let ketQua = '';
            for (let i = 0; i < 6; i++) {
                ketQua += kyTu.charAt(Math.floor(Math.random() * kyTu.length));
            }
            this.formThem.ma_giam_gia = `${tienTo}_${ketQua}`;
        },

        // ==================== CÁC THAO TÁC (ACTIONS) ====================

        // 1. Mở Modal Xem Chi Tiết
        moModalChiTiet(v) {
            this.voucherChiTiet = v;
            this.hienModalChiTiet = true;
        },

        // 2. Mở Modal Tạo Mới
        moModalThem() {
            const hienTai = new Date();
            const tuongLai = new Date();
            tuongLai.setDate(hienTai.getDate() + 30);

            this.formThem = {
                ma_giam_gia: `DN_${Math.floor(1000 + Math.random() * 9000)}`,
                ma_doi_tac: null,
                loai_giam_gia: 'phan_tram',
                gia_tri_giam: 15,
                giam_toi_da: 200000,
                gia_tri_don_toi_thieu: 500000,
                gioi_han_su_dung: 100,
                ngay_bat_dau: hienTai.toISOString().slice(0, 10),
                ngay_ket_thuc: tuongLai.toISOString().slice(0, 10),
                trang_thai_kich_hoat: true
            };
            this.hienModalThem = true;
        },

        // Xác nhận tạo mới
        xacNhanThem() {
            if (!this.formThem.ma_giam_gia || !this.formThem.ma_giam_gia.trim()) {
                this.hienThongBao('Vui lòng nhập mã voucher!', 'warning');
                return;
            }
            if (!this.formThem.gia_tri_giam || this.formThem.gia_tri_giam <= 0) {
                this.hienThongBao('Vui lòng nhập mức giảm hợp lệ!', 'warning');
                return;
            }

            this.dangXuLy = true;
            api.post('/api/admin/voucher/store', this.formThem)
                .then(res => {
                    this.dangXuLy = false;
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Tạo voucher thành công!', 'success');
                        this.hienModalThem = false;
                        this.layDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi tạo voucher!', 'error');
                    }
                })
                .catch(loi => {
                    this.dangXuLy = false;
                    const thongBao = loi.response?.data?.message || 'Có lỗi xảy ra khi tạo voucher!';
                    this.hienThongBao(thongBao, 'error');
                });
        },

        // 3. Mở Modal Chỉnh Sửa
        moModalSua(v) {
            this.formSua = {
                ma_voucher: v.ma_voucher,
                ma_giam_gia: v.ma_giam_gia,
                ma_doi_tac: v.ma_doi_tac,
                loai_giam_gia: v.loai_giam_gia,
                gia_tri_giam: Number(v.gia_tri_giam),
                giam_toi_da: v.giam_toi_da ? Number(v.giam_toi_da) : null,
                gia_tri_don_toi_thieu: Number(v.gia_tri_don_toi_thieu || 0),
                gioi_han_su_dung: Number(v.gioi_han_su_dung || 100),
                ngay_bat_dau: this.dinhDangNgayInput(v.ngay_bat_dau),
                ngay_ket_thuc: this.dinhDangNgayInput(v.ngay_ket_thuc),
                trang_thai_kich_hoat: !!v.trang_thai_kich_hoat
            };
            this.hienModalSua = true;
        },

        // Xác nhận chỉnh sửa
        xacNhanSua() {
            if (!this.formSua.ma_giam_gia || !this.formSua.ma_giam_gia.trim()) {
                this.hienThongBao('Vui lòng nhập mã voucher!', 'warning');
                return;
            }

            this.dangXuLy = true;
            api.post('/api/admin/voucher/update', this.formSua)
                .then(res => {
                    this.dangXuLy = false;
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Cập nhật voucher thành công!', 'success');
                        this.hienModalSua = false;
                        this.layDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi cập nhật voucher!', 'error');
                    }
                })
                .catch(loi => {
                    this.dangXuLy = false;
                    const thongBao = loi.response?.data?.message || 'Có lỗi xảy ra khi cập nhật!';
                    this.hienThongBao(thongBao, 'error');
                });
        },

        // 4. Đổi trạng thái trực tiếp
        doiTrangThaiVoucher(v) {
            api.post('/api/admin/voucher/change-status', { ma_voucher: v.ma_voucher })
                .then(res => {
                    if (res.data && res.data.status) {
                        v.trang_thai_kich_hoat = res.data.trang_thai_kich_hoat;
                        this.hienThongBao(res.data.message, 'success');
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi đổi trạng thái!', 'error');
                    }
                })
                .catch(() => {
                    this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
                });
        },

        // 5. Mở Modal Xóa
        moModalXoa(v) {
            this.voucherXoa = v;
            this.hienModalXoa = true;
        },

        // Xác nhận xóa
        xacNhanXoa() {
            if (!this.voucherXoa) return;

            this.dangXuLy = true;
            api.post('/api/admin/voucher/delete', { ma_voucher: this.voucherXoa.ma_voucher })
                .then(res => {
                    this.dangXuLy = false;
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Xóa voucher thành công!', 'success');
                        this.hienModalXoa = false;
                        this.voucherXoa = null;
                        this.layDuLieu();
                    } else {
                        this.hienThongBao(res.data.message || 'Lỗi khi xóa voucher!', 'error');
                    }
                })
                .catch(() => {
                    this.dangXuLy = false;
                    this.hienThongBao('Lỗi kết nối khi xóa voucher!', 'error');
                });
        }
    }
};
</script>

<style scoped>
.voucher-page {
    background-color: #F5F7FA;
    color: #172B4D;
    min-height: 100vh;
}

.page-title {
    color: #172B4D !important;
}

.text-dark { color: #172B4D !important; }
.text-muted { color: #64748B !important; }
.bg-light { background-color: #F8FAFC !important; }

.font-28 { font-size: 28px; }
.font-26 { font-size: 26px; }
.font-24 { font-size: 24px; }
.font-22 { font-size: 22px; }
.font-18 { font-size: 18px; }
.font-16 { font-size: 16px; }
.font-14 { font-size: 14px; }
.font-13 { font-size: 13px; }
.font-12 { font-size: 12px; }
.font-11 { font-size: 11px; }
.font-10 { font-size: 10px; }
.font-9  { font-size: 9px; }

.font-mono {
    font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
}

.tracking-wider { letter-spacing: 0.05em; }

/* Nút & Badge Màu Ocean Beach */
.btn-primary-ocean {
    background: linear-gradient(135deg, #126782 0%, #0E5369 100%) !important;
    border: 1px solid #126782 !important;
    color: #FFFFFF !important;
    transition: all 0.2s ease;
}
.btn-primary-ocean:hover {
    background: #0E5369 !important;
    color: #FFFFFF !important;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.28);
}

.shadow-xs { box-shadow: 0 1px 3px rgba(16, 42, 67, 0.06); }
.shadow-2xs { box-shadow: 0 1px 2px rgba(16, 42, 67, 0.04); }

.pulse-dot-cyan {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #126782;
    display: inline-block;
    box-shadow: 0 0 0 0 rgba(18, 103, 130, 0.7);
    animation: pulseCyan 2s infinite;
}
@keyframes pulseCyan {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(18, 103, 130, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(18, 103, 130, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(18, 103, 130, 0); }
}

.dot-cyan {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #126782;
    display: inline-block;
}
.dot-green {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #15803D;
    display: inline-block;
}
.dot-red {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #B91C1C;
    display: inline-block;
}

/* Nút Thao Tác (Action Icons) */
.btn-action-icon {
    width: 30px;
    height: 30px;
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

.btn-icon-subtle {
    border: none;
    background: transparent;
    border-radius: 4px;
}
.btn-icon-subtle:hover {
    background-color: rgba(18, 103, 130, 0.1);
}

/* Coupon Ticket Style */
.coupon-ticket {
    position: relative;
    box-shadow: 0 4px 14px rgba(16, 42, 67, 0.15);
}
.coupon-dashed-line {
    border-bottom: 1px dashed rgba(255, 255, 255, 0.35);
}

/* Custom Modals */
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
    max-height: 92vh;
    overflow-y: auto;
}
@keyframes modalIn {
    from { transform: scale(0.95); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

.transition-all {
    transition: all 0.2s ease;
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
    transition: all 0.15s ease-in-out;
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
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    background-color: transparent;
    border: none;
    color: #64748B;
    transition: all 0.15s ease-in-out;
}
.btn-icon-round:disabled {
    opacity: 0.35;
    cursor: not-allowed;
}
.btn-icon-round:not(:disabled):hover {
    background-color: #E2E8F0;
    color: #126782;
}
</style>
