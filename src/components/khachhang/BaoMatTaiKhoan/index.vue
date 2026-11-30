<template>
    <div class="card coastal-security-card border-0 shadow-sm rounded-4 p-4">
        <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <div>
                <h4 class="fw-bold text-dark mb-1">
                    <i class="bx bx-shield-quarter text-coastal-teal me-2"></i>Bảo Mật Tài Khoản
                </h4>
                <p class="text-muted small mb-0">
                    Thay đổi mật khẩu, quản lý phiên đăng nhập và bảo mật thông tin tài khoản
                    <strong v-if="emailTaiKhoan" class="text-dark">({{ emailTaiKhoan }})</strong>.
                </p>
            </div>
            <span class="badge rounded-pill px-3 py-2 bg-gold-subtle fw-bold">
                <i class="bx bx-lock-alt me-1"></i>Bảo vệ đa lớp
            </span>
        </div>

        <div class="row g-4">
            <!-- Đổi mật khẩu -->
            <div class="col-lg-6">
                <div class="card coastal-sub-card rounded-4 p-4 shadow-none h-100">
                    <template v-if="!buocXacNhanOtp">
                        <h6 class="fw-bold text-dark mb-3">Đổi Mật Khẩu Đăng Nhập</h6>
                        <div class="mb-3">
                            <label class="form-label small fw-semibold text-muted">MẬT KHẨU HIỆN TẠI</label>
                            <input v-model="bieuMauMatKhau.mat_khau_cu" type="password" class="form-control" placeholder="••••••••">
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-semibold text-muted">MẬT KHẨU MỚI</label>
                            <input v-model="bieuMauMatKhau.mat_khau_moi" type="password" class="form-control" placeholder="Tối thiểu 6 ký tự">
                        </div>
                        <div class="mb-4">
                            <label class="form-label small fw-semibold text-muted">XÁC NHẬN MẬT KHẨU MỚI</label>
                            <input v-model="bieuMauMatKhau.xac_nhan" type="password" class="form-control" placeholder="Nhập lại mật khẩu mới">
                        </div>
                        <button type="button" class="btn btn-primary rounded-pill px-4 fw-semibold" :disabled="dangGui" @click="doiMatKhau">
                            <i class="bx" :class="dangGui ? 'bx-loader-alt bx-spin me-1' : 'bx-check-shield me-1'"></i>
                            {{ dangGui ? 'Đang gửi mã xác nhận...' : 'Cập nhật mật khẩu' }}
                        </button>
                    </template>

                    <template v-else>
                        <div class="d-flex align-items-center justify-content-between mb-3">
                            <h6 class="fw-bold text-dark mb-0">
                                <i class="bx bx-envelope text-coastal-teal me-1"></i>Nhập Mã Xác Nhận Từ Mail
                            </h6>
                            <button type="button" class="btn btn-sm btn-link text-decoration-none p-0 text-muted" @click="buocXacNhanOtp = false">
                                &larr; Quay lại
                            </button>
                        </div>
                        <div class="p-3 rounded-3 bg-light border mb-3 small text-secondary">
                            Mã xác nhận gồm <strong>6 chữ số</strong> đã được gửi tới email
                            <strong class="text-dark">{{ emailXacNhanOtp || emailTaiKhoan }}</strong>. Vui lòng kiểm tra hộp thư để hoàn tất đổi mật khẩu.
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-semibold text-muted">MÃ XÁC NHẬN (6 SỐ)</label>
                            <input v-model="maXacNhanOtp" type="text" maxlength="6" class="form-control text-center fw-bold fs-5 font-monospace" placeholder="000000">
                        </div>
                        <div class="d-flex flex-wrap gap-2">
                            <button type="button" class="btn btn-primary rounded-pill px-4 fw-semibold flex-grow-1" :disabled="dangGui" @click="xacNhanOtpDoiMatKhau">
                                <i class="bx" :class="dangGui ? 'bx-loader-alt bx-spin me-1' : 'bx-check-double me-1'"></i>
                                {{ dangGui ? 'Đang xác nhận...' : 'Xác nhận cập nhật mật khẩu' }}
                            </button>
                            <button type="button" class="btn btn-outline-secondary rounded-pill px-3" :disabled="dangGui" @click="doiMatKhau">
                                Gửi lại mã
                            </button>
                        </div>
                    </template>
                </div>
            </div>

            <!-- Phiên đăng nhập -->
            <div class="col-lg-6">
                <div class="card coastal-sub-card rounded-4 p-4 shadow-none h-100">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h6 class="fw-bold text-dark mb-0">Quản Lý Phiên Đăng Nhập</h6>
                        <span class="badge bg-light text-secondary border rounded-pill px-2 py-1 small">
                            {{ danhSachPhien.length }} phiên hoạt động
                        </span>
                    </div>

                    <div v-if="dangTai" class="text-center py-4 text-muted small">
                        <i class="bx bx-loader-alt bx-spin me-1"></i>Đang tải danh sách phiên đăng nhập...
                    </div>

                    <div v-else-if="danhSachPhien.length === 0" class="text-center py-4 text-muted small">
                        Chưa ghi nhận phiên đăng nhập nào khác.
                    </div>

                    <div v-else class="d-flex flex-column gap-2">
                        <div
                            v-for="phien in danhSachPhien"
                            :key="phien.source + '-' + phien.id"
                            class="d-flex align-items-center justify-content-between p-3 rounded-3 coastal-session-box gap-2"
                        >
                            <div>
                                <div class="fw-bold text-dark small">
                                    <i class="bx bx-laptop me-1 text-primary"></i>{{ phien.thiet_bi }}
                                </div>
                                <small class="text-muted">
                                    IP: {{ phien.ip_address }} · {{ phien.thoi_gian }}
                                </small>
                            </div>
                            <span v-if="phien.la_hien_tai" class="badge coastal-device-badge flex-shrink-0">
                                Thiết bị này
                            </span>
                            <button
                                v-else
                                type="button"
                                class="btn btn-sm btn-outline-danger rounded-pill px-3 flex-shrink-0"
                                @click="thuHoiPhien(phien)"
                            >
                                Thu hồi
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'BaoMatTaiKhoanComponent',
    data() {
        return {
            dangTai: false,
            dangGui: false,
            buocXacNhanOtp: false,
            maXacNhanOtp: '',
            emailXacNhanOtp: '',
            emailTaiKhoan: '',
            danhSachPhien: [],
            bieuMauMatKhau: {
                mat_khau_cu: '',
                mat_khau_moi: '',
                xac_nhan: ''
            }
        };
    },
    mounted() {
        this.taiDuLieuBaoMat();
    },
    methods: {
        taiDuLieuBaoMat() {
            this.dangTai = true;
            api.get('/api/khach-hang/bao-mat/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.emailTaiKhoan = res.data.data.email || '';
                        this.danhSachPhien = res.data.data.sessions || [];
                    }
                })
                .catch(() => {})
                .finally(() => {
                    this.dangTai = false;
                });
        },
        doiMatKhau() {
            if (!this.bieuMauMatKhau.mat_khau_cu || !this.bieuMauMatKhau.mat_khau_moi) {
                if (this.$toast) this.$toast.error('Vui lòng nhập đầy đủ thông tin mật khẩu!');
                return;
            }
            if (this.bieuMauMatKhau.mat_khau_moi.length < 6) {
                if (this.$toast) this.$toast.error('Mật khẩu mới phải có tối thiểu 6 ký tự!');
                return;
            }
            if (this.bieuMauMatKhau.mat_khau_moi !== this.bieuMauMatKhau.xac_nhan) {
                if (this.$toast) this.$toast.error('Xác nhận mật khẩu mới không khớp!');
                return;
            }

            this.dangGui = true;
            api.post('/api/khach-hang/bao-mat/gui-ma-doi-mat-khau', this.bieuMauMatKhau)
                .then(res => {
                    if (res.data.status) {
                        this.emailXacNhanOtp = res.data.email || this.emailTaiKhoan;
                        this.maXacNhanOtp = '';
                        this.buocXacNhanOtp = true;
                        if (this.$toast) this.$toast.success(res.data.message || 'Đã gửi mã xác nhận về email của bạn!');
                    } else {
                        if (this.$toast) this.$toast.error(res.data.message || 'Không thể gửi mã xác nhận!');
                    }
                })
                .catch(() => {
                    if (this.$toast) this.$toast.error('Không thể kết nối đến máy chủ!');
                })
                .finally(() => {
                    this.dangGui = false;
                });
        },
        xacNhanOtpDoiMatKhau() {
            if (!this.maXacNhanOtp || this.maXacNhanOtp.trim().length < 6) {
                if (this.$toast) this.$toast.error('Vui lòng nhập đầy đủ mã xác nhận 6 chữ số từ email!');
                return;
            }
            this.dangGui = true;
            api.post('/api/khach-hang/bao-mat/xac-nhan-doi-mat-khau', {
                ma_xac_nhan: this.maXacNhanOtp.trim()
            }).then(res => {
                if (res.data.status) {
                    if (this.$toast) this.$toast.success(res.data.message || 'Cập nhật mật khẩu thành công! Vui lòng đăng nhập lại.');
                    ['xs', 'token', 'token_client', 'nguoi_dung_token', 'nguoi_dung'].forEach(k => localStorage.removeItem(k));
                    this.$router.push('/dang-nhap');
                } else {
                    if (this.$toast) this.$toast.error(res.data.message || 'Mã xác nhận không đúng hoặc đã hết hạn!');
                }
            }).catch(() => {
                if (this.$toast) this.$toast.error('Không thể kết nối đến máy chủ!');
            }).finally(() => {
                this.dangGui = false;
            });
        },
        thuHoiPhien(phien) {
            api.post('/api/khach-hang/bao-mat/thu-hoi-phien', {
                id: phien.id,
                source: phien.source
            }).then(res => {
                if (res.data.status) {
                    if (this.$toast) this.$toast.success(res.data.message || 'Đã thu hồi phiên đăng nhập!');
                    this.danhSachPhien = this.danhSachPhien.filter(s => !(s.id === phien.id && s.source === phien.source));
                } else {
                    if (this.$toast) this.$toast.error(res.data.message || 'Không thể thu hồi phiên!');
                }
            }).catch(() => {
                if (this.$toast) this.$toast.error('Lỗi kết nối máy chủ!');
            });
        }
    }
};
</script>

<style scoped>
.coastal-security-card {
    background-color: #FFFFFF;
    border: 1px solid #D2E5EE !important;
}

.coastal-sub-card {
    background-color: #FFFFFF;
    border: 1px solid #D2E5EE !important;
}

.coastal-session-box {
    background-color: #F5FAFC;
    border: 1px solid #D2E5EE;
}

.text-coastal-teal {
    color: #17BEBB;
}

.coastal-device-badge {
    background-color: rgba(23, 190, 187, 0.16);
    color: #126782;
    border: 1px solid rgba(23, 190, 187, 0.35);
    font-weight: 700;
}
</style>
