<template>
    <div class="admin-profile-page p-3 p-lg-4">
        <!-- 1. Header Banner & Page Title -->
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2 border" 
                     style="background-color: #E6F4F8; border-color: rgba(18, 103, 130, 0.25) !important;">
                    <span class="pulse-dot"></span>
                    <span class="font-11 fw-bold text-uppercase tracking-wider" style="color: #126782;">Admin Profile & Security</span>
                </div>
                <h2 class="page-title fw-bold mb-1 font-24" style="color: #172B4D;">Hồ Sơ Quản Trị Viên</h2>
                <p class="font-13 mb-0" style="max-width: 820px; color: #64748B;">
                    Quản lý thông tin định danh cá nhân, ảnh đại diện, chức vụ đảm nhiệm và bảo mật tài khoản quản trị hệ thống Đà Nẵng SmartTrip.
                </p>
            </div>

            <!-- Top Action Buttons -->
            <div class="d-flex align-items-center gap-2">
                <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-2xs d-flex align-items-center gap-1"
                    @click="taiThongTinHoSo" :disabled="dang_tai">
                    <i class="bx bx-refresh font-16" :class="{ 'bx-spin': dang_tai }" style="color: #126782;"></i>
                    <span>Làm Mới</span>
                </button>
            </div>
        </div>

        <!-- 2. 4 Metric Status KPI Cards -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: Chức Vụ -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">CHỨC VỤ ĐẢM NHIỆM</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-18 fw-bold text-truncate" style="color: #172B4D; max-width: 170px;" :title="hoSo.ten_chuc_vu">
                                    {{ hoSo.ten_chuc_vu || 'Quản trị viên' }}
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 44px; height: 44px;">
                            <i class="bx bx-shield-quarter font-22" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2 text-truncate" :title="hoSo.mo_ta_chuc_vu">
                        {{ hoSo.mo_ta_chuc_vu || 'Phân quyền điều hành hệ thống' }}
                    </div>
                </div>
            </div>

            <!-- Metric 2: Trạng Thái Hoạt Động -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">TRẠNG THÁI TÀI KHOẢN</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="badge rounded-pill font-12 fw-bold px-3 py-1" style="background-color: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;">
                                    <i class="bx bx-check-circle me-1"></i>Đang Hoạt Động
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #DCFCE7; width: 44px; height: 44px;">
                            <i class="bx bx-check-shield font-22" style="color: #15803D;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Tài khoản hợp lệ trên toàn hệ thống
                    </div>
                </div>
            </div>

            <!-- Metric 3: Xác Thực Email -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">XÁC THỰC EMAIL</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span v-if="hoSo.is_kich_hoat == 1" class="badge rounded-pill font-12 fw-bold px-3 py-1" style="background-color: #E0F2FE; color: #0369A1; border: 1px solid #BAE6FD;">
                                    <i class="bx bxs-badge-check me-1"></i>Đã Xác Thực
                                </span>
                                <span v-else class="badge rounded-pill font-12 fw-bold px-3 py-1" style="background-color: #FEF3C7; color: #B45309; border: 1px solid #FDE68A;">
                                    <i class="bx bx-time me-1"></i>Chưa Xác Thực
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E0F2FE; width: 44px; height: 44px;">
                            <i class="bx bx-envelope font-22" style="color: #0369A1;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2 font-mono text-truncate" :title="hoSo.email">
                        {{ hoSo.email || 'Email công vụ' }}
                    </div>
                </div>
            </div>

            <!-- Metric 4: Số Phân Hệ Quyền -->
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="kpi-card p-3 rounded-4 bg-white border shadow-xs h-100 d-flex flex-column justify-content-between">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div>
                            <div class="text-muted font-11 fw-bold text-uppercase tracking-wider">PHÂN QUYỀN HỆ THỐNG</div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="font-26 fw-bold" style="color: #126782;">
                                    {{ hoSo.danh_sach_quyen ? hoSo.danh_sach_quyen.length : 12 }}
                                </span>
                                <span class="badge rounded-pill font-11 fw-semibold px-2 py-0.5" style="background-color: #E6F4F8; color: #126782; border: 1px solid rgba(18, 103, 130, 0.2);">
                                    Chức năng
                                </span>
                            </div>
                        </div>
                        <div class="kpi-icon-box rounded-3 d-flex align-items-center justify-content-center" style="background-color: #E6F4F8; width: 44px; height: 44px;">
                            <i class="bx bx-lock-open-alt font-22" style="color: #126782;"></i>
                        </div>
                    </div>
                    <div class="font-11 text-muted border-top pt-2">
                        Toàn quyền phân hệ quản trị
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Main Content: Profile Form & Password Security -->
        <div class="row g-4">
            <!-- Left Column: Thông Tin Định Danh & Cập Nhật Hồ Sơ -->
            <div class="col-12 col-lg-7 col-xl-8">
                <div class="card border-0 rounded-4 shadow-xs bg-white overflow-hidden mb-4">
                    <div class="p-3 px-4 border-bottom bg-white d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round" style="background-color: #E6F4F8; color: #126782;">
                                <i class="bx bx-user font-18"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold text-dark font-14 mb-0">Thông Tin Định Danh Cá Nhân</h6>
                                <small class="text-muted font-11">Cập nhật họ tên, liên hệ và ảnh đại diện hiển thị trên hệ thống</small>
                            </div>
                        </div>
                    </div>

                    <div class="card-body p-4">
                        <!-- Khối Avatar Preview & Tải Ảnh -->
                        <div class="p-3 rounded-4 border mb-4 d-flex flex-wrap align-items-center gap-3" style="background-color: #F8FAFC;">
                            <div class="position-relative flex-shrink-0">
                                <img v-if="anhHienThi" :src="anhHienThi" alt="Avatar" class="profile-avatar-large rounded-circle object-fit-cover border shadow-sm" />
                                <div v-else class="profile-avatar-large rounded-circle d-flex align-items-center justify-content-center fw-bold text-white font-24 shadow-sm"
                                    :style="{ backgroundColor: layMauAvatar(hoSoForm.ho_ten) }">
                                    {{ layChuCaiDau(hoSoForm.ho_ten) }}
                                </div>
                            </div>

                            <div class="flex-grow-1 min-w-0">
                                <div class="fw-bold text-dark font-15 mb-1">{{ hoSoForm.ho_ten || 'Chưa đặt tên' }}</div>
                                <div class="text-muted font-12 mb-2 font-mono">{{ hoSo.email }}</div>
                                <div class="d-flex flex-wrap align-items-center gap-2">
                                    <label class="btn btn-sm btn-outline-secondary rounded-pill px-3 font-11 fw-semibold cursor-pointer mb-0">
                                        <i class="bx bx-upload me-1"></i> Tải Ảnh Mới
                                        <input type="file" ref="fileInput" accept="image/*" class="d-none" @change="chonFileAnh" />
                                    </label>
                                    <button v-if="anhHienThi" type="button" class="btn btn-sm btn-outline-danger rounded-pill px-3 font-11 fw-semibold" @click="xoaAnh">
                                        <i class="bx bx-trash me-1"></i> Xóa Ảnh
                                    </button>
                                </div>
                                <small class="text-muted font-10 d-block mt-1">Định dạng JPG, PNG, WEBP (Tối đa 5MB)</small>
                            </div>
                        </div>

                        <!-- Form Thông Tin Chi Tiết -->
                        <form @submit.prevent="luuCapNhatHoSo">
                            <div class="row g-3">
                                <div class="col-12 col-md-6">
                                    <label class="form-label font-11 fw-bold text-uppercase text-muted">Họ và Tên <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control rounded-3 font-12 bg-light border-light-subtle" 
                                           v-model="hoSoForm.ho_ten" placeholder="Nhập họ và tên đầy đủ" required />
                                </div>

                                <div class="col-12 col-md-6">
                                    <label class="form-label font-11 fw-bold text-uppercase text-muted">Số Điện Thoại</label>
                                    <input type="text" class="form-control rounded-3 font-12 bg-light border-light-subtle" 
                                           v-model="hoSoForm.so_dien_thoai" placeholder="Nhập số điện thoại liên hệ" />
                                </div>

                                <div class="col-12 col-md-6">
                                    <label class="form-label font-11 fw-bold text-uppercase text-muted">Địa Chỉ Email Công Vụ</label>
                                    <input type="email" class="form-control rounded-3 font-12 bg-light border-light-subtle font-mono text-muted" 
                                           :value="hoSo.email" disabled readonly title="Email công vụ không thể tự thay đổi" />
                                </div>

                                <div class="col-12 col-md-6">
                                    <label class="form-label font-11 fw-bold text-uppercase text-muted">Chức Vụ Đảm Nhiệm</label>
                                    <input type="text" class="form-control rounded-3 font-12 bg-light border-light-subtle text-muted fw-semibold" 
                                           :value="hoSo.ten_chuc_vu || 'Quản trị viên'" disabled readonly />
                                </div>

                                <div class="col-12 col-md-6">
                                    <label class="form-label font-11 fw-bold text-uppercase text-muted">Ngày Sinh</label>
                                    <input type="date" class="form-control rounded-3 font-12 bg-light border-light-subtle" 
                                           v-model="hoSoForm.ngay_sinh" />
                                </div>

                                <div class="col-12 col-md-6">
                                    <label class="form-label font-11 fw-bold text-uppercase text-muted">Mã Quản Trị Viên</label>
                                    <input type="text" class="form-control rounded-3 font-12 bg-light border-light-subtle font-mono text-muted" 
                                           :value="'#AD-' + (hoSo.ma_admin ? String(hoSo.ma_admin).padStart(3, '0') : hoSo.ma_nguoi_dung)" disabled readonly />
                                </div>

                                <div class="col-12">
                                    <label class="form-label font-11 fw-bold text-uppercase text-muted">Địa Chỉ Thường Trú</label>
                                    <input type="text" class="form-control rounded-3 font-12 bg-light border-light-subtle" 
                                           v-model="hoSoForm.dia_chi" placeholder="Nhập địa chỉ cư trú hoặc đơn vị công tác" />
                                </div>
                            </div>

                            <div class="mt-4 pt-3 border-top d-flex justify-content-end">
                                <button type="submit" class="btn btn-coastal-primary text-white rounded-pill px-4 py-2 font-12 fw-bold shadow-sm d-flex align-items-center gap-1"
                                    :disabled="dang_luu">
                                    <i v-if="dang_luu" class="bx bx-loader-alt bx-spin font-16"></i>
                                    <i v-else class="bx bx-check-circle font-16"></i>
                                    <span>{{ dang_luu ? 'Đang Lưu Thay Đổi...' : 'Lưu Cập Nhật Hồ Sơ' }}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <!-- Right Column: Đổi Mật Khẩu & Danh Sách Quyền Hạn -->
            <div class="col-12 col-lg-5 col-xl-4">
                <!-- Card Đổi Mật Khẩu -->
                <div class="card border-0 rounded-4 shadow-xs bg-white overflow-hidden mb-4">
                    <div class="p-3 px-4 border-bottom bg-white d-flex align-items-center gap-2">
                        <div class="icon-round" style="background-color: #FEF3C7; color: #B45309;">
                            <i class="bx bx-key font-18"></i>
                        </div>
                        <div>
                            <h6 class="fw-bold text-dark font-14 mb-0">Bảo Mật &amp; Đổi Mật Khẩu</h6>
                            <small class="text-muted font-11">Thay đổi mật khẩu đăng nhập tài khoản</small>
                        </div>
                    </div>

                    <div class="card-body p-4">
                        <form v-if="!buocXacNhanOtp" @submit.prevent="xuLyDoiMatKhau">
                            <div class="mb-3">
                                <label class="form-label font-11 fw-bold text-uppercase text-muted">Mật Khẩu Hiện Tại <span class="text-danger">*</span></label>
                                <div class="input-group input-group-sm">
                                    <input :type="hien_mk_hien_tai ? 'text' : 'password'" class="form-control rounded-start-3 font-12 bg-light border-light-subtle" 
                                           v-model="matKhauForm.mat_khau_hien_tai" placeholder="••••••••" required />
                                    <button class="btn btn-outline-secondary bg-light border-light-subtle rounded-end-3" type="button" 
                                            @click="hien_mk_hien_tai = !hien_mk_hien_tai">
                                        <i class="bx" :class="hien_mk_hien_tai ? 'bx-hide' : 'bx-show'"></i>
                                    </button>
                                </div>
                            </div>

                            <div class="mb-3">
                                <label class="form-label font-11 fw-bold text-uppercase text-muted">Mật Khẩu Mới <span class="text-danger">*</span></label>
                                <div class="input-group input-group-sm">
                                    <input :type="hien_mk_moi ? 'text' : 'password'" class="form-control rounded-start-3 font-12 bg-light border-light-subtle" 
                                           v-model="matKhauForm.mat_khau_moi" placeholder="Tối thiểu 6 ký tự" required />
                                    <button class="btn btn-outline-secondary bg-light border-light-subtle rounded-end-3" type="button" 
                                            @click="hien_mk_moi = !hien_mk_moi">
                                        <i class="bx" :class="hien_mk_moi ? 'bx-hide' : 'bx-show'"></i>
                                    </button>
                                </div>
                            </div>

                            <div class="mb-3">
                                <label class="form-label font-11 fw-bold text-uppercase text-muted">Xác Nhận Mật Khẩu Mới <span class="text-danger">*</span></label>
                                <div class="input-group input-group-sm">
                                    <input :type="hien_mk_xac_nhan ? 'text' : 'password'" class="form-control rounded-start-3 font-12 bg-light border-light-subtle" 
                                           v-model="matKhauForm.mat_khau_moi_confirmation" placeholder="Nhập lại mật khẩu mới" required />
                                    <button class="btn btn-outline-secondary bg-light border-light-subtle rounded-end-3" type="button" 
                                            @click="hien_mk_xac_nhan = !hien_mk_xac_nhan">
                                        <i class="bx" :class="hien_mk_xac_nhan ? 'bx-hide' : 'bx-show'"></i>
                                    </button>
                                </div>
                            </div>

                            <button type="submit" class="btn btn-outline-dark rounded-pill w-100 py-2 font-12 fw-bold mt-2 d-flex align-items-center justify-content-center gap-1"
                                :disabled="dang_doi_mk">
                                <i v-if="dang_doi_mk" class="bx bx-loader-alt bx-spin"></i>
                                <i v-else class="bx bx-lock-alt"></i>
                                <span>{{ dang_doi_mk ? 'Đang gửi mã xác nhận...' : 'Cập Nhật Mật Khẩu' }}</span>
                            </button>
                        </form>

                        <div v-else>
                            <div class="d-flex align-items-center justify-content-between mb-2">
                                <span class="fw-bold text-dark font-12"><i class="bx bx-envelope text-primary me-1"></i>Nhập Mã Xác Nhận Mail</span>
                                <button type="button" class="btn btn-sm btn-link text-decoration-none p-0 text-muted font-11" @click="buocXacNhanOtp = false">&larr; Quay lại</button>
                            </div>
                            <div class="p-2 px-3 rounded-3 bg-light border mb-3 font-11 text-secondary">
                                Mã xác nhận 6 chữ số đã gửi tới <strong>{{ emailXacNhanOtp || hoSo.email }}</strong>.
                            </div>
                            <div class="mb-3">
                                <input type="text" maxlength="6" class="form-control text-center fw-bold fs-5 font-monospace" v-model="maXacNhanOtp" placeholder="000000" />
                            </div>
                            <div class="d-flex flex-column gap-2">
                                <button type="button" class="btn btn-dark rounded-pill w-100 py-2 font-12 fw-bold" :disabled="dang_doi_mk" @click="xacNhanOtpDoiMatKhau">
                                    <i v-if="dang_doi_mk" class="bx bx-loader-alt bx-spin me-1"></i>
                                    {{ dang_doi_mk ? 'Đang xác nhận...' : 'Xác Nhận Cập Nhật Mật Khẩu' }}
                                </button>
                                <button type="button" class="btn btn-light border rounded-pill w-100 py-1 font-11" :disabled="dang_doi_mk" @click="xuLyDoiMatKhau">
                                    Gửi lại mã
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Card Nhóm Quyền Hạn -->
                <div class="card border-0 rounded-4 shadow-xs bg-white overflow-hidden">
                    <div class="p-3 px-4 border-bottom bg-white d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center gap-2">
                            <div class="icon-round" style="background-color: #E6F4F8; color: #126782;">
                                <i class="bx bx-shield font-18"></i>
                            </div>
                            <div>
                                <h6 class="fw-bold text-dark font-14 mb-0">Quyền Hạn Đảm Nhiệm</h6>
                                <small class="text-muted font-11">Phân quyền theo chức vụ hiện tại</small>
                            </div>
                        </div>
                        <span class="badge rounded-pill font-10 px-2 py-1" style="background-color: #E6F4F8; color: #126782;">
                            {{ hoSo.ten_chuc_vu || 'ADMIN' }}
                        </span>
                    </div>

                    <div class="card-body p-3">
                        <div v-if="hoSo.danh_sach_quyen && hoSo.danh_sach_quyen.length > 0" class="d-flex flex-column gap-2" style="max-height: 280px; overflow-y: auto;">
                            <div v-for="q in hoSo.danh_sach_quyen" :key="q.ma_chuc_nang" 
                                 class="p-2-5 rounded-3 border bg-light d-flex align-items-center justify-content-between font-12">
                                <div class="d-flex align-items-center gap-2 min-w-0">
                                    <i class="bx bx-check-circle text-success font-15"></i>
                                    <span class="fw-semibold text-dark text-truncate">{{ q.ten_chuc_nang }}</span>
                                </div>
                                <span class="badge bg-white text-muted border font-10">Cho phép</span>
                            </div>
                        </div>
                        <div v-else class="text-center py-3 text-muted font-12">
                            <i class="bx bx-check-double text-success font-20 d-block mb-1"></i>
                            Toàn quyền quản trị tất cả phân hệ
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '../../../axios';

export default {
    name: 'HoSoCaNhanAdmin',
    data() {
        return {
            dang_tai: false,
            dang_luu: false,
            dang_doi_mk: false,
            buocXacNhanOtp: false,
            maXacNhanOtp: '',
            emailXacNhanOtp: '',

            hoSo: {},
            hoSoForm: {
                ho_ten: '',
                so_dien_thoai: '',
                dia_chi: '',
                ngay_sinh: '',
            },

            fileAnhMoi: null,
            anhXemTruoc: '',
            daXoaAnh: false,

            matKhauForm: {
                mat_khau_hien_tai: '',
                mat_khau_moi: '',
                mat_khau_moi_confirmation: ''
            },
            hien_mk_hien_tai: false,
            hien_mk_moi: false,
            hien_mk_xac_nhan: false,
        };
    },
    computed: {
        anhHienThi() {
            if (this.daXoaAnh) return '';
            if (this.anhXemTruoc) return this.anhXemTruoc;
            return this.hoSo.anh_dai_dien || '';
        }
    },
    mounted() {
        this.taiThongTinHoSo();
    },
    methods: {
        showToast(message, type = 'info') {
            if (this.$toast) {
                if (type === 'success') this.$toast.success(message);
                else if (type === 'error') this.$toast.error(message);
                else if (type === 'warning') this.$toast.warning(message);
                else this.$toast.info(message);
            }
        },
        layChuCaiDau(ten) {
            if (!ten) return 'A';
            const parts = String(ten).trim().split(/\s+/);
            const lastPart = parts[parts.length - 1];
            return lastPart ? lastPart.charAt(0).toUpperCase() : 'A';
        },
        layMauAvatar(ten) {
            if (!ten) return '#126782';
            const colors = [
                '#126782', '#102A43', '#0284C7', '#0D9488',
                '#4F46E5', '#7C3AED', '#2563EB', '#059669'
            ];
            let hash = 0;
            for (let i = 0; i < ten.length; i++) {
                hash = ten.charCodeAt(i) + ((hash << 5) - hash);
            }
            const index = Math.abs(hash) % colors.length;
            return colors[index];
        },
        taiThongTinHoSo() {
            this.dang_tai = true;
            api.get('/api/admin/ho-so-ca-nhan/get-data')
                .then(res => {
                    if (res.data && res.data.status == 1) {
                        this.hoSo = res.data.data || {};
                        this.hoSoForm = {
                            ho_ten: this.hoSo.ho_ten || '',
                            so_dien_thoai: this.hoSo.so_dien_thoai || '',
                            dia_chi: this.hoSo.dia_chi || '',
                            ngay_sinh: this.hoSo.ngay_sinh ? String(this.hoSo.ngay_sinh).slice(0, 10) : '',
                        };
                        this.anhXemTruoc = '';
                        this.daXoaAnh = false;
                        this.fileAnhMoi = null;
                    } else {
                        this.showToast(res.data.message || 'Không thể tải hồ sơ cá nhân', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    this.showToast('Lỗi máy chủ khi tải hồ sơ!', 'error');
                })
                .finally(() => {
                    this.dang_tai = false;
                });
        },
        chonFileAnh(e) {
            const file = e.target.files && e.target.files[0];
            if (!file) return;

            if (file.size > 5 * 1024 * 1024) {
                this.showToast('Dung lượng ảnh tối đa là 5MB!', 'warning');
                return;
            }

            this.fileAnhMoi = file;
            this.anhXemTruoc = URL.createObjectURL(file);
            this.daXoaAnh = false;
        },
        xoaAnh() {
            this.fileAnhMoi = null;
            this.anhXemTruoc = '';
            this.daXoaAnh = true;
            if (this.$refs.fileInput) {
                this.$refs.fileInput.value = '';
            }
        },
        luuCapNhatHoSo() {
            if (!this.hoSoForm.ho_ten || !this.hoSoForm.ho_ten.trim()) {
                this.showToast('Vui lòng nhập họ và tên!', 'warning');
                return;
            }

            this.dang_luu = true;
            const formData = new FormData();
            formData.append('ho_ten', this.hoSoForm.ho_ten.trim());
            if (this.hoSoForm.so_dien_thoai) formData.append('so_dien_thoai', this.hoSoForm.so_dien_thoai.trim());
            if (this.hoSoForm.dia_chi) formData.append('dia_chi', this.hoSoForm.dia_chi.trim());
            if (this.hoSoForm.ngay_sinh) formData.append('ngay_sinh', this.hoSoForm.ngay_sinh);

            if (this.fileAnhMoi) {
                formData.append('file_anh_dai_dien', this.fileAnhMoi);
            } else if (this.daXoaAnh) {
                formData.append('xoa_anh_dai_dien', '1');
            }

            api.post('/api/admin/ho-so-ca-nhan/update', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })
                .then(res => {
                    if (res.data && res.data.status == 1) {
                        this.showToast(res.data.message || 'Cập nhật hồ sơ thành công!', 'success');
                        this.taiThongTinHoSo();
                        // Cập nhật lại localStorage để Header hiển thị đồng bộ ngay lập tức
                        const adminStorage = JSON.parse(localStorage.getItem('admin') || '{}');
                        adminStorage.ho_ten = this.hoSoForm.ho_ten;
                        adminStorage.name = this.hoSoForm.ho_ten;
                        if (res.data.data && res.data.data.anh_dai_dien) {
                            adminStorage.anh_dai_dien = res.data.data.anh_dai_dien;
                        }
                        localStorage.setItem('admin', JSON.stringify(adminStorage));
                    } else {
                        this.showToast(res.data.message || 'Cập nhật thất bại!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    const msg = err.response && err.response.data && err.response.data.message 
                        ? err.response.data.message 
                        : 'Lỗi khi cập nhật hồ sơ cá nhân!';
                    this.showToast(msg, 'error');
                })
                .finally(() => {
                    this.dang_luu = false;
                });
        },
        xuLyDoiMatKhau() {
            if (!this.matKhauForm.mat_khau_hien_tai) {
                this.showToast('Vui lòng nhập mật khẩu hiện tại!', 'warning');
                return;
            }
            if (!this.matKhauForm.mat_khau_moi || this.matKhauForm.mat_khau_moi.length < 6) {
                this.showToast('Mật khẩu mới phải có tối thiểu 6 ký tự!', 'warning');
                return;
            }
            if (this.matKhauForm.mat_khau_moi !== this.matKhauForm.mat_khau_moi_confirmation) {
                this.showToast('Xác nhận mật khẩu mới không khớp!', 'warning');
                return;
            }

            this.dang_doi_mk = true;
            api.post('/api/admin/ho-so-ca-nhan/gui-ma-doi-mat-khau', this.matKhauForm)
                .then(res => {
                    if (res.data && res.data.status == 1) {
                        this.emailXacNhanOtp = res.data.email || this.hoSo.email || '';
                        this.maXacNhanOtp = '';
                        this.buocXacNhanOtp = true;
                        this.showToast(res.data.message || 'Đã gửi mã xác nhận đến email!', 'success');
                    } else {
                        this.showToast(res.data.message || 'Không thể gửi mã xác nhận!', 'error');
                    }
                })
                .catch(err => {
                    console.error(err);
                    const msg = err.response && err.response.data && err.response.data.message 
                        ? err.response.data.message 
                        : 'Không thể gửi mã xác nhận!';
                    this.showToast(msg, 'error');
                })
                .finally(() => {
                    this.dang_doi_mk = false;
                });
        },
        xacNhanOtpDoiMatKhau() {
            if (!this.maXacNhanOtp || this.maXacNhanOtp.trim().length < 6) {
                this.showToast('Vui lòng nhập đầy đủ mã xác nhận 6 chữ số từ email!', 'warning');
                return;
            }
            this.dang_doi_mk = true;
            api.post('/api/admin/ho-so-ca-nhan/xac-nhan-doi-mat-khau', {
                ma_xac_nhan: this.maXacNhanOtp.trim()
            }).then(res => {
                if (res.data && res.data.status == 1) {
                    this.showToast(res.data.message || 'Cập nhật mật khẩu thành công! Vui lòng đăng nhập lại.', 'success');
                    ['xs', 'token', 'token_admin', 'admin', 'nguoi_dung'].forEach(k => localStorage.removeItem(k));
                    this.$router.push('/dang-nhap');
                } else {
                    this.showToast((res.data && res.data.message) || 'Mã xác nhận không đúng hoặc đã hết hạn!', 'error');
                }
            }).catch(() => {
                this.showToast('Không thể xác nhận đổi mật khẩu!', 'error');
            }).finally(() => {
                this.dang_doi_mk = false;
            });
        }
    }
};
</script>

<style scoped>
.admin-profile-page {
    background-color: #F8FAFC;
    min-height: calc(100vh - 64px);
}

.pulse-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #126782;
    animation: pulseAnimation 2s infinite;
}

@keyframes pulseAnimation {
    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(18, 103, 130, 0.7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(18, 103, 130, 0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(18, 103, 130, 0); }
}

.profile-avatar-large {
    width: 80px;
    height: 80px;
    flex-shrink: 0;
}

.icon-round {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-coastal-primary {
    background-color: #126782;
    border-color: #126782;
    transition: all 0.2s;
}

.btn-coastal-primary:hover {
    background-color: #0E4E63;
    border-color: #0E4E63;
}

.cursor-pointer {
    cursor: pointer;
}
</style>
