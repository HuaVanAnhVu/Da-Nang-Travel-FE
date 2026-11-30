<template>
    <div class="p-3 p-lg-4 phuong-tien-page">
        <!-- 1. Page Header & Action Bar -->
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border border-emerald-soft bg-emerald-soft text-emerald font-11 fw-bold text-uppercase tracking-wider">
                    <span class="pulse-dot-emerald"></span>
                    <span>Fleet &amp; Transportation Logistics</span>
                </div>
                <h3 class="fw-bold text-dark mb-1 font-22">Quản Lý Phương Tiện Vận Chuyển Tour</h3>
                <p class="text-muted font-13 mb-0" style="max-width: 780px;">
                    Quản lý đội xe du lịch, du thuyền sông Hàn, biển số kiểm soát, tài xế chuyên trách và trạng thái bảo dưỡng phục vụ các chuyến tour.
                </p>
            </div>

            <!-- Top Actions -->
            <div class="d-flex flex-wrap align-items-center gap-2">
                <button class="btn btn-outline-secondary rounded-pill px-3 py-2 font-12 fw-semibold shadow-2xs d-flex align-items-center gap-1 bg-white" @click="xuatDanhSach">
                    <i class="bx bx-download font-16 text-muted"></i>
                    <span>Xuất Excel</span>
                </button>
                <button class="btn btn-emerald-primary text-white rounded-pill px-3 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1" @click="moModalThemMoi">
                    <i class="bx bx-plus font-16"></i>
                    <span>Thêm Phương Tiện Mới</span>
                </button>
            </div>
        </div>

        <!-- 2. Metric KPI Cards -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: Total Fleet -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">TỔNG ĐỘI XE / TÀU</div>
                            <div class="d-flex align-items-baseline gap-1 mt-1">
                                <span class="font-22 fw-bold text-dark font-mono">{{ thongKe.total_vehicles || danhSachPhuongTien.length }}</span>
                                <span class="text-muted font-11">phương tiện</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-emerald-soft" style="width: 42px; height: 42px;">
                            <i class="bx bx-bus font-22 text-emerald"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Quy mô vận chuyển thuộc đối tác
                    </div>
                </div>
            </div>

            <!-- Metric 2: Ready for Tours -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">SẴN SÀNG KHỞI HÀNH</div>
                            <div class="d-flex align-items-baseline gap-1 mt-1">
                                <span class="font-22 fw-bold text-success font-mono">{{ thongKe.active_vehicles || demHoatDong }}</span>
                                <span class="text-muted font-11">xe hoạt động</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-success-subtle" style="width: 42px; height: 42px;">
                            <i class="bx bx-check-circle font-22 text-success"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Phương tiện đạt chuẩn vận hành
                    </div>
                </div>
            </div>

            <!-- Metric 3: In Maintenance -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">ĐANG BẢO TRÌ / ĐỊNH KỲ</div>
                            <div class="d-flex align-items-baseline gap-1 mt-1">
                                <span class="font-22 fw-bold text-warning font-mono">{{ thongKe.maintenance_vehicles || demBaoTri }}</span>
                                <span class="text-muted font-11">phương tiện</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-warning-subtle" style="width: 42px; height: 42px;">
                            <i class="bx bx-wrench font-22 text-warning"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Bảo dưỡng kỹ thuật &amp; đăng kiểm
                    </div>
                </div>
            </div>

            <!-- Metric 4: Passenger Capacity -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-10 fw-bold text-uppercase tracking-wider">TỔNG SỨC CHỨA KHÁCH</div>
                            <div class="d-flex align-items-baseline gap-1 mt-1">
                                <span class="font-22 fw-bold text-primary font-mono">{{ thongKe.total_seats || tongGheNgoi }}</span>
                                <span class="text-muted font-11">chỗ ngồi</span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center bg-primary-subtle" style="width: 42px; height: 42px;">
                            <i class="bx bx-group font-22 text-primary"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Công suất phục vụ đồng thời
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Filter & Search Bar -->
        <div class="card border-0 shadow-sm rounded-4 p-3 bg-white mb-4">
            <div class="row g-2 align-items-center">
                <!-- Search Input -->
                <div class="col-12 col-md-5">
                    <div class="input-group">
                        <span class="input-group-text bg-light border-end-0 text-muted">
                            <i class="bx bx-search"></i>
                        </span>
                        <input 
                            type="text" 
                            class="form-control border-start-0 bg-light font-12" 
                            placeholder="Tìm theo biển số xe (43B-...), tên xe, tài xế, SĐT..."
                            v-model="tuKhoaTimKiem"
                        />
                    </div>
                </div>

                <!-- Filter by Vehicle Type -->
                <div class="col-6 col-md-3">
                    <select class="form-select bg-light font-12" v-model="locLoaiXe">
                        <option value="all">Tất cả chủng loại xe</option>
                        <option value="16 chỗ">Xe 16 chỗ</option>
                        <option value="29 chỗ">Xe 29 chỗ</option>
                        <option value="45 chỗ">Xe 45 chỗ</option>
                        <option value="Du thuyền">Du thuyền / Ca-nô</option>
                        <option value="Limousine">Xe Limousine VIP</option>
                    </select>
                </div>

                <!-- Filter by Status -->
                <div class="col-6 col-md-2">
                    <select class="form-select bg-light font-12" v-model="locTrangThai">
                        <option value="all">Tất cả trạng thái</option>
                        <option value="hoat_dong">Đang hoạt động</option>
                        <option value="bao_tri">Đang bảo trì</option>
                        <option value="ngung_hoat_dong">Tạm ngưng chạy</option>
                    </select>
                </div>

                <!-- Reset button -->
                <div class="col-12 col-md-2 text-md-end">
                    <button class="btn btn-light border w-100 rounded-3 font-12 py-1-5 text-muted" @click="datLaiBoLoc">
                        <i class="bx bx-reset me-1"></i>Đặt Lại
                    </button>
                </div>
            </div>
        </div>

        <!-- 4. Vehicles Cards Grid -->
        <div v-if="dangTai" class="text-center py-5">
            <div class="spinner-border text-emerald" role="status">
                <span class="visually-hidden">Đang tải...</span>
            </div>
            <p class="text-muted mt-2 font-13">Đang tải danh sách phương tiện...</p>
        </div>

        <div v-else-if="danhSachPhuongTienDaLoc.length === 0" class="card border-0 shadow-sm rounded-4 p-5 bg-white text-center">
            <i class="bx bx-bus font-40 text-muted mb-2 d-block"></i>
            <h6 class="text-dark fw-bold mb-1">Không tìm thấy phương tiện nào phù hợp</h6>
            <p class="text-muted font-12 mb-3">Thử thay đổi từ khóa tìm kiếm hoặc bấm nút "+ Thêm Phương Tiện Mới".</p>
            <div>
                <button class="btn btn-emerald-primary text-white rounded-pill px-4 py-1-5 font-12 fw-bold" @click="moModalThemMoi">
                    + Thêm Phương Tiện Mới
                </button>
            </div>
        </div>

        <div v-else class="row g-3">
            <div class="col-12 col-md-6 col-xl-4" v-for="xe in danhSachPhuongTienDaLoc" :key="xe.ma_phuong_tien">
                <div class="vehicle-card p-3 rounded-4 border bg-white h-100 position-relative d-flex flex-column justify-content-between shadow-2xs hover-shadow">
                    <div>
                        <!-- Card Top Badges -->
                        <div class="d-flex align-items-center justify-content-between mb-3">
                            <span class="badge font-10 px-2-5 py-1 rounded-pill fw-bold text-uppercase" :class="layLopHuyHieuLoaiXe(xe.loai_xe)">
                                <i :class="layBieuTuongLoaiXe(xe.loai_xe)" class="me-1"></i>{{ xe.loai_xe }}
                            </span>
                            <div class="dropdown">
                                <span 
                                    class="badge rounded-pill font-10 fw-bold px-2-5 py-1 cursor-pointer dropdown-toggle" 
                                    :class="layLopHuyHieuTrangThai(xe.trang_thai)"
                                    data-bs-toggle="dropdown"
                                >
                                    {{ layNhanTrangThai(xe.trang_thai) }}
                                </span>
                                <ul class="dropdown-menu dropdown-menu-end font-12 shadow-sm border-0">
                                    <li><a class="dropdown-item text-success" href="javascript:void(0)" @click="doiTrangThai(xe, 'hoat_dong')"><i class="bx bx-check-circle me-1"></i>Sẵn sàng hoạt động</a></li>
                                    <li><a class="dropdown-item text-warning" href="javascript:void(0)" @click="doiTrangThai(xe, 'bao_tri')"><i class="bx bx-wrench me-1"></i>Chuyển bảo trì</a></li>
                                    <li><a class="dropdown-item text-secondary" href="javascript:void(0)" @click="doiTrangThai(xe, 'ngung_hoat_dong')"><i class="bx bx-x-circle me-1"></i>Tạm ngưng phục vụ</a></li>
                                </ul>
                            </div>
                        </div>

                        <!-- Vehicle License Plate (BKS) & Main Title -->
                        <div class="d-flex align-items-center gap-3 mb-3">
                            <!-- License Plate Graphic Box -->
                            <div class="license-plate-box flex-shrink-0 text-center shadow-2xs">
                                <div class="plate-dot-top"></div>
                                <span class="plate-text font-mono font-14 fw-bold text-dark">{{ xe.ma_phuong_tien }}</span>
                            </div>
                            <div class="min-w-0">
                                <h6 class="fw-bold text-dark mb-1 font-14 text-truncate" :title="xe.ten_phuong_tien">{{ xe.ten_phuong_tien }}</h6>
                                <div class="font-11 text-muted d-flex align-items-center gap-2">
                                    <span><i class="bx bx-chair text-primary me-1"></i><strong>{{ xe.so_cho_ngoi }}</strong> chỗ ngồi</span>
                                    <span>&bull;</span>
                                    <span><i class="bx bx-navigation text-emerald me-1"></i><strong>{{ xe.so_chuyen_chay || 0 }}</strong> chuyến</span>
                                </div>
                            </div>
                        </div>

                        <!-- Driver Info Box -->
                        <div class="p-2-5 bg-light-soft rounded-3 mb-2 border">
                            <div class="d-flex justify-content-between align-items-center font-11 mb-1">
                                <span class="text-muted"><i class="bx bx-user me-1 text-muted"></i>Bác tài phụ trách:</span>
                                <strong class="text-dark">{{ xe.tai_xe_ten || 'Chưa phân công' }}</strong>
                            </div>
                            <div class="d-flex justify-content-between align-items-center font-11 mb-1">
                                <span class="text-muted"><i class="bx bx-phone me-1 text-muted"></i>Hotline lái xe:</span>
                                <strong class="text-emerald font-mono">{{ xe.tai_xe_sdt || '---' }}</strong>
                            </div>
                            <div v-if="xe.ghi_chu" class="font-11 text-muted text-truncate pt-1 border-top mt-1" :title="xe.ghi_chu">
                                <i class="bx bx-info-circle text-muted me-1"></i>{{ xe.ghi_chu }}
                            </div>
                        </div>
                    </div>

                    <!-- Card Footer Actions -->
                    <div class="d-flex align-items-center justify-content-between pt-2 border-top">
                        <span class="font-10 text-muted">
                            Biển kiểm soát: <strong class="text-dark font-mono">{{ xe.ma_phuong_tien }}</strong>
                        </span>
                        <div class="d-flex align-items-center gap-1">
                            <button class="btn btn-sm btn-icon-round" @click="suaPhuongTien(xe)" title="Chỉnh sửa thông tin">
                                <i class="bx bx-edit font-15 text-muted"></i>
                            </button>
                            <button class="btn btn-sm btn-icon-round" @click="xoaPhuongTien(xe)" title="Xóa phương tiện">
                                <i class="bx bx-trash font-15 text-danger"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- MODAL: THÊM / CHỈNH SỬA PHƯƠNG TIỆN -->
        <div class="modal fade" id="modalPhuongTien" tabindex="-1" aria-hidden="true" ref="modalPhuongTienRef">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="kpi-icon-wrap icon-emerald" style="width: 36px; height: 36px;">
                                <i class="bx bx-bus font-20"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">
                                    {{ dangChinhSua ? 'Chỉnh Sửa Thông Tin Phương Tiện' : 'Thêm Mới Phương Tiện Đội Xe Tour' }}
                                </h5>
                                <small class="text-muted font-11">Quản lý phương tiện vận chuyển hành khách và đón tiễn theo đoàn</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body p-4">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Biển Số Xe (BKS) / Mã Tàu <span class="text-danger">*</span></label>
                                <input 
                                    type="text" 
                                    class="form-control rounded-3 font-12 font-mono text-uppercase" 
                                    v-model="bieuMauXe.ma_phuong_tien" 
                                    :disabled="dangChinhSua"
                                    placeholder="VD: 43B-018.92" 
                                />
                                <small class="text-muted font-10" v-if="dangChinhSua">Biển số xe là khóa định danh duy nhất không thể thay đổi.</small>
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Tên Phương Tiện / Model Xe <span class="text-danger">*</span></label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="bieuMauXe.ten_phuong_tien" placeholder="VD: Ford Transit Luxury 16 chỗ đời mới" />
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Phân Loại Phương Tiện</label>
                                <select class="form-select rounded-3 font-12" v-model="bieuMauXe.loai_xe">
                                    <option value="16 chỗ">Xe 16 chỗ</option>
                                    <option value="29 chỗ">Xe 29 chỗ</option>
                                    <option value="45 chỗ">Xe 45 chỗ</option>
                                    <option value="Du thuyền">Du thuyền / Ca-nô</option>
                                    <option value="Limousine">Xe Limousine VIP</option>
                                    <option value="Khác">Phương tiện khác</option>
                                </select>
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Số Chỗ Ngồi Hành Khách <span class="text-danger">*</span></label>
                                <input type="number" class="form-control rounded-3 font-12 font-mono" v-model.number="bieuMauXe.so_cho_ngoi" min="1" placeholder="VD: 16" />
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Họ và Tên Tài Xế Chuyên Trách</label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="bieuMauXe.tai_xe_ten" placeholder="VD: Nguyễn Văn Tuấn" />
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Số Điện Thoại Tài Xế</label>
                                <input type="text" class="form-control rounded-3 font-12 font-mono" v-model="bieuMauXe.tai_xe_sdt" placeholder="VD: 0905123456" />
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Trạng Thái Vận Hành</label>
                                <select class="form-select rounded-3 font-12" v-model="bieuMauXe.trang_thai">
                                    <option value="hoat_dong">Đang hoạt động (Sẵn sàng nhận tour)</option>
                                    <option value="bao_tri">Đang bảo trì / Kiểm định</option>
                                    <option value="ngung_hoat_dong">Tạm ngưng phục vụ</option>
                                </select>
                            </div>

                            <div class="col-md-6">
                                <label class="form-label font-12 fw-bold text-dark">Ghi Chú Đội Xe / Lịch Trình</label>
                                <input type="text" class="form-control rounded-3 font-12" v-model="bieuMauXe.ghi_chu" placeholder="VD: Chuyên chạy tuyến Hội An, Bà Nà Hills..." />
                            </div>
                        </div>
                    </div>

                    <div class="modal-footer border-top p-3 px-4 d-flex justify-content-between">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-12" data-bs-dismiss="modal">Hủy Bỏ</button>
                        <button type="button" class="btn btn-emerald-primary text-white rounded-pill px-4 font-12 fw-bold" @click="luuPhuongTien" :disabled="dangLuu">
                            <i class="bx bx-save me-1" v-if="!dangLuu"></i>
                            <span class="spinner-border spinner-border-sm me-1" v-else></span>
                            {{ dangChinhSua ? 'Lưu Cập Nhật' : 'Tạo Phương Tiện' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'DoiTacPhuongTien',
    data() {
        return {
            dangTai: false,
            dangLuu: false,
            danhSachPhuongTien: [],
            thongKe: {
                total_vehicles: 0,
                active_vehicles: 0,
                maintenance_vehicles: 0,
                inactive_vehicles: 0,
                total_seats: 0,
            },
            tuKhoaTimKiem: '',
            locLoaiXe: 'all',
            locTrangThai: 'all',

            // Form state
            dangChinhSua: false,
            bieuMauXe: {
                ma_phuong_tien: '',
                ten_phuong_tien: '',
                loai_xe: '16 chỗ',
                so_cho_ngoi: 16,
                tai_xe_ten: '',
                tai_xe_sdt: '',
                trang_thai: 'hoat_dong',
                ghi_chu: '',
            },

            doiTuongModalXe: null,
        };
    },
    computed: {
        demHoatDong() {
            return this.danhSachPhuongTien.filter(xe => xe.trang_thai === 'hoat_dong').length;
        },
        demBaoTri() {
            return this.danhSachPhuongTien.filter(xe => xe.trang_thai === 'bao_tri').length;
        },
        tongGheNgoi() {
            return this.danhSachPhuongTien.reduce((tong, xe) => tong + (Number(xe.so_cho_ngoi) || 0), 0);
        },
        danhSachPhuongTienDaLoc() {
            let ketQua = [...this.danhSachPhuongTien];

            // 1. Tìm kiếm từ khóa
            if (this.tuKhoaTimKiem && this.tuKhoaTimKiem.trim()) {
                const tuKhoa = this.tuKhoaTimKiem.trim().toLowerCase();
                ketQua = ketQua.filter(xe => 
                    (xe.ma_phuong_tien && xe.ma_phuong_tien.toLowerCase().includes(tuKhoa)) ||
                    (xe.ten_phuong_tien && xe.ten_phuong_tien.toLowerCase().includes(tuKhoa)) ||
                    (xe.tai_xe_ten && xe.tai_xe_ten.toLowerCase().includes(tuKhoa)) ||
                    (xe.tai_xe_sdt && xe.tai_xe_sdt.includes(tuKhoa)) ||
                    (xe.loai_xe && xe.loai_xe.toLowerCase().includes(tuKhoa))
                );
            }

            // 2. Lọc loại xe
            if (this.locLoaiXe !== 'all') {
                ketQua = ketQua.filter(xe => xe.loai_xe && xe.loai_xe.includes(this.locLoaiXe));
            }

            // 3. Lọc trạng thái
            if (this.locTrangThai !== 'all') {
                ketQua = ketQua.filter(xe => xe.trang_thai === this.locTrangThai);
            }

            return ketQua;
        }
    },
    mounted() {
        this.taiDuLieu();
        if (window.bootstrap && this.$refs.modalPhuongTienRef) {
            this.doiTuongModalXe = new window.bootstrap.Modal(this.$refs.modalPhuongTienRef);
        }
    },
    methods: {
        hienThongBao(thongBao, loai = 'info') {
            if (this.$toast) {
                if (loai === 'success') this.$toast.success(thongBao);
                else if (loai === 'error') this.$toast.error(thongBao);
                else if (loai === 'warning') this.$toast.warning(thongBao);
                else this.$toast.info(thongBao);
            } else {
                console.log(`[${loai.toUpperCase()}] ${thongBao}`);
            }
        },

        layLopHuyHieuLoaiXe(loai) {
            if (!loai) return 'bg-light text-dark border';
            if (loai.includes('45')) return 'badge-status-info text-info-semantic';
            if (loai.includes('29')) return 'badge-teal-soft text-emerald';
            if (loai.includes('thuyền')) return 'bg-primary-subtle text-primary border border-primary-subtle';
            if (loai.includes('Limousine')) return 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
            return 'badge-emerald-soft text-success';
        },

        layBieuTuongLoaiXe(loai) {
            if (!loai) return 'bx bx-car';
            if (loai.includes('thuyền')) return 'bx bxs-ship';
            if (loai.includes('45') || loai.includes('29')) return 'bx bx-bus';
            return 'bx bx-car';
        },

        layLopHuyHieuTrangThai(trangThai) {
            if (trangThai === 'hoat_dong') return 'bg-success text-white';
            if (trangThai === 'bao_tri') return 'bg-warning text-dark';
            return 'bg-secondary text-white';
        },

        layNhanTrangThai(trangThai) {
            if (trangThai === 'hoat_dong') return '● Hoạt Động';
            if (trangThai === 'bao_tri') return '● Đang Bảo Trì';
            return '● Tạm Ngưng';
        },

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/phuong-tien/get-data')
                .then(res => {
                    if (res.data && res.data.status) {
                        this.danhSachPhuongTien = res.data.data || [];
                        this.thongKe = res.data.stats || {};
                    } else {
                        this.hienThongBao(res.data?.message || 'Không thể tải danh sách phương tiện!', 'error');
                    }
                })
                .catch(loi => {
                    console.error('Lỗi tải danh sách xe:', loi);
                    this.hienThongBao('Không thể kết nối đến máy chủ!', 'error');
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        datLaiBoLoc() {
            this.tuKhoaTimKiem = '';
            this.locLoaiXe = 'all';
            this.locTrangThai = 'all';
        },

        moModalThemMoi() {
            this.dangChinhSua = false;
            this.bieuMauXe = {
                ma_phuong_tien: '',
                ten_phuong_tien: '',
                loai_xe: '16 chỗ',
                so_cho_ngoi: 16,
                tai_xe_ten: '',
                tai_xe_sdt: '',
                trang_thai: 'hoat_dong',
                ghi_chu: '',
            };
            if (this.doiTuongModalXe) this.doiTuongModalXe.show();
        },

        suaPhuongTien(xe) {
            this.dangChinhSua = true;
            this.bieuMauXe = {
                ma_phuong_tien: xe.ma_phuong_tien,
                ten_phuong_tien: xe.ten_phuong_tien || '',
                loai_xe: xe.loai_xe || '16 chỗ',
                so_cho_ngoi: xe.so_cho_ngoi || 16,
                tai_xe_ten: xe.tai_xe_ten || '',
                tai_xe_sdt: xe.tai_xe_sdt || '',
                trang_thai: xe.trang_thai || 'hoat_dong',
                ghi_chu: xe.ghi_chu || '',
            };
            if (this.doiTuongModalXe) this.doiTuongModalXe.show();
        },

        luuPhuongTien() {
            if (!this.bieuMauXe.ma_phuong_tien || !this.bieuMauXe.ma_phuong_tien.trim()) {
                this.hienThongBao('Vui lòng nhập biển số xe (BKS)!', 'warning');
                return;
            }
            if (!this.bieuMauXe.ten_phuong_tien || !this.bieuMauXe.ten_phuong_tien.trim()) {
                this.hienThongBao('Vui lòng nhập tên phương tiện!', 'warning');
                return;
            }
            if (!this.bieuMauXe.so_cho_ngoi || this.bieuMauXe.so_cho_ngoi <= 0) {
                this.hienThongBao('Vui lòng nhập số chỗ ngồi hợp lệ!', 'warning');
                return;
            }

            this.dangLuu = true;
            const duongDanApi = this.dangChinhSua ? '/api/doi-tac/phuong-tien/update' : '/api/doi-tac/phuong-tien/store';

            api.post(duongDanApi, this.bieuMauXe)
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Lưu phương tiện thành công!', 'success');
                        if (this.doiTuongModalXe) this.doiTuongModalXe.hide();
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data?.message || 'Không thể lưu phương tiện!', 'error');
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi lưu phương tiện:', loi);
                    this.hienThongBao('Lỗi máy chủ khi lưu thông tin!', 'error');
                })
                .finally(() => {
                    this.dangLuu = false;
                });
        },

        doiTrangThai(xe, trangThaiMoi) {
            api.post('/api/doi-tac/phuong-tien/change-status', {
                ma_phuong_tien: xe.ma_phuong_tien,
                trang_thai: trangThaiMoi
            })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Đã cập nhật trạng thái phương tiện!', 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data?.message || 'Thao tác thất bại!', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    this.hienThongBao('Lỗi máy chủ khi đổi trạng thái!', 'error');
                });
        },

        async xoaPhuongTien(xe) {
            if (!(await this.$xacNhan({ title: 'Xóa phương tiện', message: `Bạn có chắc chắn muốn xóa phương tiện "${xe.ten_phuong_tien}" (BKS: ${xe.ma_phuong_tien}) khỏi đội xe?`, confirmText: 'Xóa phương tiện', variant: 'danger' }))) {
                return;
            }

            api.post('/api/doi-tac/phuong-tien/delete', {
                ma_phuong_tien: xe.ma_phuong_tien
            })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hienThongBao(res.data.message || 'Đã xóa phương tiện!', 'success');
                        this.taiDuLieu();
                    } else {
                        this.hienThongBao(res.data?.message || 'Xóa thất bại!', 'error');
                    }
                })
                .catch(loi => {
                    console.error(loi);
                    this.hienThongBao('Lỗi máy chủ khi xóa phương tiện!', 'error');
                });
        },

        xuatDanhSach() {
            if (this.danhSachPhuongTienDaLoc.length === 0) {
                this.hienThongBao('Không có dữ liệu phương tiện để xuất file!', 'warning');
                return;
            }

            const tieuDeCot = ['STT', 'Biển Số (BKS)', 'Tên Phương Tiện', 'Loại Xe', 'Số Chỗ Ngồi', 'Tài Xế', 'Hotline Tài Xế', 'Trạng Thái', 'Ghi Chú'];
            const cacDong = this.danhSachPhuongTienDaLoc.map((muc, chiSo) => [
                chiSo + 1,
                `"${muc.ma_phuong_tien}"`,
                `"${(muc.ten_phuong_tien || '').replace(/"/g, '""')}"`,
                `"${muc.loai_xe || ''}"`,
                muc.so_cho_ngoi || 16,
                `"${(muc.tai_xe_ten || '').replace(/"/g, '""')}"`,
                `"${(muc.tai_xe_sdt || '').replace(/"/g, '""')}"`,
                this.layNhanTrangThai(muc.trang_thai),
                `"${(muc.ghi_chu || '').replace(/"/g, '""')}"`
            ]);

            const noiDungCsv = '\uFEFF' + [tieuDeCot.join(','), ...cacDong.map(dong => dong.join(','))].join('\n');
            const tepCsv = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
            const theLienKet = document.createElement('a');
            theLienKet.href = URL.createObjectURL(tepCsv);
            theLienKet.download = `Danh_Sach_Doi_Xe_Tour_${new Date().toISOString().slice(0, 10)}.csv`;
            theLienKet.click();
            this.hienThongBao('Xuất danh sách phương tiện thành công!', 'success');
        }
    }
};
</script>

<style scoped>
.text-emerald { color: #0F766E !important; }
.bg-emerald-primary { background-color: #0F766E !important; }
.btn-emerald-primary {
    background-color: #0F766E !important;
    border-color: #0F766E !important;
}
.btn-emerald-primary:hover {
    background-color: #0D655E !important;
}

.bg-emerald-soft {
    background-color: #F0FDFA !important;
}
.border-emerald-soft {
    border-color: #CCFBF1 !important;
}

.pulse-dot-emerald {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #0F766E;
    box-shadow: 0 0 0 0 rgba(15, 118, 110, 0.7);
    animation: pulseEm 1.8s infinite;
}
@keyframes pulseEm {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(15, 118, 110, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 118, 110, 0); }
}

.badge-status-info {
    background-color: #E0F2FE !important;
    color: #0369A1 !important;
    border: 1px solid #BAE6FD !important;
}
.badge-teal-soft {
    background-color: #CCFBF1 !important;
    color: #0F766E !important;
    border: 1px solid #99F6E4 !important;
}
.badge-emerald-soft {
    background-color: #DCFCE7 !important;
    color: #15803D !important;
    border: 1px solid #BBF7D0 !important;
}

.text-info-semantic { color: #0369A1 !important; }

/* License Plate Graphic styling */
.license-plate-box {
    background: #FFFFFF;
    border: 2px solid #1E293B;
    border-radius: 6px;
    padding: 6px 12px;
    position: relative;
    box-shadow: inset 0 0 0 1px #94A3B8;
}
.plate-dot-top {
    width: 4px;
    height: 4px;
    background: #475569;
    border-radius: 50%;
    margin: 0 auto 2px auto;
}
.plate-text {
    letter-spacing: 0.5px;
}

.bg-light-soft {
    background-color: #F8FAFC;
}

.vehicle-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.vehicle-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(15, 118, 110, 0.08);
}

.btn-icon-round {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: #F8FAFC;
    border: 1px solid #E2E8F0;
    transition: all 0.15s ease;
}
.btn-icon-round:hover {
    background-color: #E2E8F0;
}

.kpi-card {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(15, 118, 110, 0.08);
}

.cursor-pointer { cursor: pointer; }
.font-9 { font-size: 9px; }
.font-10 { font-size: 10px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
.font-13 { font-size: 13px; }
.font-14 { font-size: 14px; }
.font-16 { font-size: 16px; }
.font-20 { font-size: 20px; }
.font-22 { font-size: 22px; }
.font-40 { font-size: 40px; }

.shadow-2xs {
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}
.shadow-xs {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}
</style>
