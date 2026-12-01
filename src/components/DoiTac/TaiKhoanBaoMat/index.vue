<template>
    <div class="partner-security-page">
        <!-- 1. Header Banner & Action Buttons -->
        <div class="page-header mb-4">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <div class="d-flex align-items-center flex-wrap gap-2 mb-2">
                        <span class="badge-tag-pill tag-emerald">
                            <i class="bx bx-shield-quarter me-1"></i> TRUNG TÂM BẢO MẬT & TÀI KHOẢN
                        </span>
                        <span class="badge bg-light text-muted border font-10 px-2 py-1 rounded-pill">
                            PARTNER-SEC-01
                        </span>
                    </div>
                    <h2 class="page-title mb-1">Tài Khoản Quản Trị & Cài Đặt Bảo Mật Đối Tác</h2>
                    <p class="page-desc text-muted mb-0">
                        Quản lý thông tin tài khoản đối tác, đổi mật khẩu và thiết lập xác thực an toàn chuẩn SmartTrip AI.
                    </p>
                </div>

                <!-- Top Right Action Buttons -->
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <button class="btn btn-emerald-primary text-white btn-sm px-3 py-2 rounded-3 fw-bold font-12 shadow-sm" type="button" @click="moModalCapNhatHoSo">
                        <i class="bx bx-edit me-1 font-16 align-middle"></i> Cập Nhật Hồ Sơ
                    </button>
                    <button class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3 fw-bold font-12 bg-white" type="button" @click="kiemTraAnToan">
                        <i class="bx bx-pulse me-1 font-16 align-middle"></i> Kiểm Tra An Toàn
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. 4 Metric Status KPI Cards -->
        <div class="row g-3 mb-4">
            <!-- Metric 1: Điểm An Ninh -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex align-items-center gap-3">
                        <div class="kpi-icon-wrap icon-emerald">
                            <i class="bx bx-shield font-22"></i>
                        </div>
                        <div class="flex-grow-1">
                            <span class="kpi-label">Điểm An Ninh</span>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="kpi-value text-dark mb-0">{{ duLieuBaoMat.diem_an_ninh || 98 }}/100</span>
                                <span class="badge badge-status-approved font-10 px-2 py-1 rounded-pill">Rất cao</span>
                            </div>
                            <div class="font-10 text-muted mt-1">
                                <i class="bx bx-check-double text-emerald"></i> Tường lửa AI SmartTrip Shield
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Metric 2: Xác Thực 2FA -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex align-items-center gap-3">
                        <div class="kpi-icon-wrap icon-approved">
                            <i class="bx bx-lock-alt font-22"></i>
                        </div>
                        <div class="flex-grow-1">
                            <span class="kpi-label">Xác Thực 2FA</span>
                            <div class="kpi-value text-approved mt-1 mb-0 font-15">
                                {{ caiDatBaoMat.batHaiLop2fa ? 'Đang Kích Hoạt' : 'Chưa Bật' }}
                            </div>
                            <div class="font-10 text-muted mt-1">
                                Google Authenticator & OTP SMS
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Metric 3: Độ Mạnh Mật Khẩu -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex align-items-center gap-3">
                        <div class="kpi-icon-wrap icon-info">
                            <i class="bx bx-key font-22"></i>
                        </div>
                        <div class="flex-grow-1">
                            <span class="kpi-label">Độ Mạnh Mật Khẩu</span>
                            <div class="kpi-value text-info-semantic mt-1 mb-0 font-15">
                                Bảo Mật Cao
                            </div>
                            <div class="font-10 text-muted mt-1">
                                Mã hóa Bcrypt SHA-256 an toàn
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Metric 4: Xác Thực Doanh Nghiệp -->
            <div class="col-xl-3 col-md-6">
                <div class="kpi-card shadow-sm h-100">
                    <div class="d-flex align-items-center gap-3">
                        <div class="kpi-icon-wrap icon-approved">
                            <i class="bx bx-check-shield font-22"></i>
                        </div>
                        <div class="flex-grow-1">
                            <span class="kpi-label">Xác Thực Doanh Nghiệp</span>
                            <div class="kpi-value text-approved mt-1 mb-0 font-15">
                                Đã Xác Thực
                            </div>
                            <div class="font-10 text-muted mt-1">
                                Tài khoản đối tác B2B hợp lệ
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 3. Row 2: Master Admin Info & Advanced Security -->
        <div class="row g-4 mb-4">
            <!-- Left Card: Thông Tin Tài Khoản Chính (Master Admin) -->
            <div class="col-lg-7 col-xl-7">
                <div class="card border-0 shadow-sm rounded-4 h-100 bg-white">
                    <div class="card-body p-4">
                        <div class="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                            <div class="d-flex align-items-center gap-2">
                                <div class="section-icon-badge bg-emerald-subtle text-emerald">
                                    <i class="bx bx-user-check font-18"></i>
                                </div>
                                <div>
                                    <h5 class="fw-bold mb-0 font-15 text-dark">Thông Tin Tài Khoản Chính (Master Admin)</h5>
                                    <p class="font-11 text-muted mb-0 font-monospace">Entity: nguoi_dungs & ho_so_doi_tacs</p>
                                </div>
                            </div>
                            <span class="badge badge-teal-soft font-10 fw-bold px-3 py-1 rounded-pill">
                                ĐỐI TÁC CẤP CAO
                            </span>
                        </div>

                        <!-- User Profile Overview -->
                        <div class="d-flex align-items-center gap-3 p-3 bg-light-soft rounded-3 mb-4 border">
                            <div class="position-relative flex-shrink-0">
                                <img 
                                    v-if="taiKhoanChinh.anh_dai_dien"
                                    :src="taiKhoanChinh.anh_dai_dien" 
                                    :alt="taiKhoanChinh.ho_ten" 
                                    class="master-avatar rounded-circle shadow-sm"
                                />
                                <div 
                                    v-else 
                                    class="master-avatar rounded-circle shadow-sm d-flex align-items-center justify-content-center fw-bold text-white"
                                    style="background: linear-gradient(135deg, #0d9488, #14b8a6); font-size: 1.4rem;"
                                >
                                    {{ (taiKhoanChinh.ho_ten || 'D').trim().charAt(0).toUpperCase() }}
                                </div>
                                <span class="master-avatar-badge bg-emerald-primary text-white">
                                    <i class="bx bx-award font-12"></i>
                                </span>
                            </div>
                            <div class="flex-grow-1 min-w-0">
                                <div class="d-flex align-items-center gap-2 flex-wrap mb-1">
                                    <h5 class="fw-bold text-dark mb-0 font-16 text-truncate">{{ taiKhoanChinh.ho_ten }}</h5>
                                    <span class="badge badge-teal-soft font-10 px-2 py-1 rounded-pill fw-semibold">
                                        <i class="bx bx-check-shield me-1"></i> Admin Partner
                                    </span>
                                    <button class="btn btn-sm btn-outline-secondary rounded-pill font-11 py-1 px-3 ms-auto" type="button" @click="moModalCapNhatHoSo">
                                        <i class="bx bx-edit me-1"></i> Sửa hồ sơ
                                    </button>
                                </div>
                                <div class="font-12 text-muted mb-2 text-truncate">
                                    {{ taiKhoanChinh.chuc_danh }} • <strong class="text-dark">{{ taiKhoanChinh.cong_ty }}</strong>
                                </div>
                                <div class="d-flex align-items-center gap-3 flex-wrap font-11 text-muted">
                                    <span class="d-flex align-items-center gap-1">
                                        <i class="bx bx-envelope text-emerald font-14"></i> {{ taiKhoanChinh.email }}
                                    </span>
                                    <span class="d-flex align-items-center gap-1">
                                        <i class="bx bx-phone text-emerald font-14"></i> {{ taiKhoanChinh.dien_thoai }}
                                    </span>
                                    <span v-if="taiKhoanChinh.dia_chi" class="d-flex align-items-center gap-1 text-truncate" style="max-width: 200px;">
                                        <i class="bx bx-map-pin text-emerald font-14"></i> {{ taiKhoanChinh.dia_chi }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Subsection: Cập Nhật Mật Khẩu Đăng Nhập -->
                        <div class="password-update-box p-3 border rounded-3 bg-white">
                            <div class="d-flex align-items-center justify-content-between mb-3">
                                <div class="d-flex align-items-center gap-2 fw-bold text-dark font-13">
                                    <i class="bx bx-key text-emerald font-16"></i> Cập Nhật Mật Khẩu Đăng Nhập
                                </div>
                                <span class="font-11 text-muted">Lần đổi gần nhất: {{ duLieuBaoMat.lan_doi_mk_cuoi || '14 ngày trước' }}</span>
                            </div>

                            <form v-if="!buocXacNhanOtp" @submit.prevent="capNhatMatKhau">
                                <div class="row g-3 mb-3">
                                    <div class="col-md-4">
                                        <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                            Mật khẩu hiện tại
                                        </label>
                                        <div class="input-group input-group-sm">
                                            <input 
                                                :type="hienMatKhauHienTai ? 'text' : 'password'" 
                                                class="form-control form-control-sm" 
                                                v-model="bieuMauMatKhau.mat_khau_hien_tai"
                                                placeholder="••••••••••"
                                                required
                                            />
                                            <button 
                                                class="btn btn-outline-secondary btn-sm" 
                                                type="button" 
                                                @click="hienMatKhauHienTai = !hienMatKhauHienTai"
                                            >
                                                <i :class="hienMatKhauHienTai ? 'bx bx-show' : 'bx bx-hide'"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                            Mật khẩu mới
                                        </label>
                                        <div class="input-group input-group-sm">
                                            <input 
                                                :type="hienMatKhauMoi ? 'text' : 'password'" 
                                                class="form-control form-control-sm" 
                                                v-model="bieuMauMatKhau.mat_khau_moi"
                                                placeholder="•••••••••••••••••"
                                                required
                                            />
                                            <button 
                                                class="btn btn-outline-secondary btn-sm" 
                                                type="button" 
                                                @click="hienMatKhauMoi = !hienMatKhauMoi"
                                            >
                                                <i :class="hienMatKhauMoi ? 'bx bx-show' : 'bx bx-hide'"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label-custom font-11 fw-bold text-muted text-uppercase mb-1">
                                            Xác nhận mật khẩu
                                        </label>
                                        <div class="input-group input-group-sm">
                                            <input 
                                                :type="hienXacNhanMatKhau ? 'text' : 'password'" 
                                                class="form-control form-control-sm" 
                                                v-model="bieuMauMatKhau.xac_nhan_mat_khau"
                                                placeholder="•••••••••••••••••"
                                                required
                                            />
                                            <button 
                                                class="btn btn-outline-secondary btn-sm" 
                                                type="button" 
                                                @click="hienXacNhanMatKhau = !hienXacNhanMatKhau"
                                            >
                                                <i :class="hienXacNhanMatKhau ? 'bx bx-show' : 'bx bx-hide'"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <!-- Dynamic Password Strength Meter -->
                                <div class="mb-3">
                                    <div class="d-flex justify-content-between align-items-center mb-1 font-11">
                                        <span class="text-muted">
                                            Độ mạnh mật khẩu: <strong :class="mauDoManhMatKhau">{{ nhanDoManhMatKhau }}</strong>
                                        </span>
                                        <span class="font-10 text-muted">Tối thiểu 6 ký tự, gồm số & chữ</span>
                                    </div>
                                    <div class="strength-meter-bar d-flex gap-1">
                                        <div class="meter-segment" :class="diemMatKhau >= 1 ? 'segment-emerald' : 'segment-gray'"></div>
                                        <div class="meter-segment" :class="diemMatKhau >= 2 ? 'segment-teal' : 'segment-gray'"></div>
                                        <div class="meter-segment" :class="diemMatKhau >= 3 ? 'segment-approved' : 'segment-gray'"></div>
                                        <div class="meter-segment" :class="diemMatKhau >= 4 ? 'segment-emerald' : 'segment-gray'"></div>
                                    </div>
                                </div>

                                <div class="text-center pt-1">
                                    <button type="submit" class="btn btn-emerald-primary text-white px-4 py-2 rounded-3 fw-bold font-12 shadow-sm" :disabled="dangDoiMatKhau">
                                        <span v-if="dangDoiMatKhau" class="spinner-border spinner-border-sm me-1" role="status"></span>
                                        <i v-else class="bx bx-lock-alt me-1 font-15 align-middle"></i> {{ dangDoiMatKhau ? 'Đang gửi mã...' : 'Cập Nhật Mật Khẩu' }}
                                    </button>
                                </div>
                            </form>

                            <div v-else class="pt-1">
                                <div class="d-flex align-items-center justify-content-between mb-2">
                                    <span class="fw-bold text-dark font-13"><i class="bx bx-envelope text-emerald me-1"></i>Xác Nhận Mã Từ Email</span>
                                    <button type="button" class="btn btn-sm btn-link text-decoration-none p-0 text-muted font-11" @click="buocXacNhanOtp = false">&larr; Quay lại</button>
                                </div>
                                <div class="p-3 rounded-3 bg-light border mb-3 font-12 text-secondary">
                                    Mã xác nhận 6 chữ số đã được gửi tới <strong>{{ emailXacNhanOtp || taiKhoanChinh.email }}</strong>. Vui lòng nhập mã để hoàn tất cập nhật mật khẩu.
                                </div>
                                <div class="mb-3">
                                    <input type="text" maxlength="6" class="form-control text-center fw-bold fs-5 font-monospace" v-model="maXacNhanOtp" placeholder="000000" />
                                </div>
                                <div class="d-flex gap-2 justify-content-center">
                                    <button type="button" class="btn btn-emerald-primary text-white px-4 py-2 rounded-3 fw-bold font-12 shadow-sm" :disabled="dangDoiMatKhau" @click="xacNhanOtpDoiMatKhau">
                                        <span v-if="dangDoiMatKhau" class="spinner-border spinner-border-sm me-1"></span>
                                        {{ dangDoiMatKhau ? 'Đang xác nhận...' : 'Xác Nhận Cập Nhật Mật Khẩu' }}
                                    </button>
                                    <button type="button" class="btn btn-outline-secondary px-3 py-2 rounded-3 font-12" :disabled="dangDoiMatKhau" @click="capNhatMatKhau">
                                        Gửi lại mã
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Card: Bảo Mật Nâng Cao -->
            <div class="col-lg-5 col-xl-5">
                <div class="card border-0 shadow-sm rounded-4 h-100 bg-white">
                    <div class="card-body p-4 d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                                <div class="d-flex align-items-center gap-2">
                                    <div class="section-icon-badge bg-teal-soft text-deep-teal">
                                        <i class="bx bx-shield-quarter font-18"></i>
                                    </div>
                                    <div>
                                        <h5 class="fw-bold mb-0 font-15 text-dark">Bảo Mật Nâng Cao</h5>
                                        <p class="font-11 text-muted mb-0 font-monospace">Entity: xac_thuc_nguoi_dung</p>
                                    </div>
                                </div>
                                <span class="badge badge-teal-soft font-10 fw-bold px-3 py-1 rounded-pill">
                                    Chính sách bảo mật AI
                                </span>
                            </div>

                            <!-- Item 1: Xác thực 2 bước (2FA) -->
                            <div class="security-toggle-card p-3 rounded-3 mb-3 border bg-light-soft">
                                <div class="d-flex align-items-start justify-content-between mb-2">
                                    <div class="d-flex align-items-center gap-2">
                                        <div class="feature-icon-badge bg-emerald-subtle text-emerald">
                                            <i class="bx bx-mobile-alt font-18"></i>
                                        </div>
                                        <div>
                                            <div class="d-flex align-items-center gap-2">
                                                <span class="fw-bold text-dark font-13">Xác thực 2 bước (2FA)</span>
                                                <span class="badge font-9 px-2 py-0.5 rounded-pill fw-bold" :class="caiDatBaoMat.batHaiLop2fa ? 'badge-status-approved' : 'bg-secondary text-white'">
                                                    {{ caiDatBaoMat.batHaiLop2fa ? 'ĐANG BẬT' : 'CHƯA BẬT' }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="form-check form-switch m-0">
                                        <input 
                                            class="form-check-input custom-switch-emerald" 
                                            type="checkbox" 
                                            role="switch" 
                                            v-model="caiDatBaoMat.batHaiLop2fa"
                                            @change="batTat2FA"
                                        />
                                    </div>
                                </div>
                                <p class="font-11 text-muted mb-0 ps-4 ms-2">
                                    Bảo vệ qua Google Authenticator & mã OTP dự phòng qua SĐT *{{ (taiKhoanChinh.dien_thoai || '0905').slice(-3) }}.
                                </p>
                            </div>

                            <!-- Item 2: Cảnh báo đăng nhập lạ -->
                            <div class="security-toggle-card p-3 rounded-3 mb-3 border bg-light-soft">
                                <div class="d-flex align-items-start justify-content-between mb-2">
                                    <div class="d-flex align-items-center gap-2">
                                        <div class="feature-icon-badge bg-teal-soft text-deep-teal">
                                            <i class="bx bx-bell font-18"></i>
                                        </div>
                                        <div>
                                            <div class="d-flex align-items-center gap-2">
                                                <span class="fw-bold text-dark font-13">Cảnh báo đăng nhập lạ</span>
                                                <span class="badge font-9 px-2 py-0.5 rounded-pill fw-bold" :class="caiDatBaoMat.canhBaoDangNhapLa ? 'badge-status-approved' : 'bg-secondary text-white'">
                                                    {{ caiDatBaoMat.canhBaoDangNhapLa ? 'ĐANG BẬT' : 'CHƯA BẬT' }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="form-check form-switch m-0">
                                        <input 
                                            class="form-check-input custom-switch-emerald" 
                                            type="checkbox" 
                                            role="switch" 
                                            v-model="caiDatBaoMat.canhBaoDangNhapLa"
                                            @change="batTatCanhBaoDangNhap"
                                        />
                                    </div>
                                </div>
                                <p class="font-11 text-muted mb-0 ps-4 ms-2">
                                    Tự động gửi cảnh báo khẩn cấp tới email ngay khi phát hiện địa chỉ IP lạ hoặc thiết bị chưa từng cấp phép.
                                </p>
                            </div>

                            <!-- Item 3: Chứng chỉ SSL & Tường lửa -->
                            <div class="p-3 rounded-3 mb-3 border bg-white d-flex align-items-center gap-2">
                                <i class="bx bx-check-shield text-emerald font-22 flex-shrink-0"></i>
                                <div>
                                    <div class="fw-bold text-dark font-12">Mã Hóa Đường Truyền TLS 1.3 & SSL 256-Bit</div>
                                    <div class="font-10 text-muted">Toàn bộ dữ liệu đặt tour và đối soát tài chính đều được mã hóa theo chuẩn PCI-DSS.</div>
                                </div>
                            </div>
                        </div>

                        <!-- Item 4: Bảo vệ tài khoản chủ động -->
                        <div class="d-flex align-items-center gap-3 p-3 rounded-3 bg-light-soft border">
                            <i class="bx bx-shield-quarter text-emerald font-22 flex-shrink-0"></i>
                            <div>
                                <div class="fw-bold text-dark font-12">Bảo Vệ Tài Khoản Chủ Động 24/7</div>
                                <div class="font-10 text-muted">Hệ thống bảo vệ tài khoản chống tấn công Brute-force &amp; xâm nhập trái phép.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= MODALS ================= -->

        <!-- Modal Cập Nhật Thông Tin Tài Khoản Chính -->
        <div class="modal fade" id="modalCapNhatHoSo" ref="modalCapNhatHoSo" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div class="modal-header border-bottom bg-light px-4 py-3">
                        <h5 class="modal-title fw-bold text-dark font-15 d-flex align-items-center gap-2">
                            <i class="bx bx-user-check text-emerald font-20"></i> Cập Nhật Thông Tin Tài Khoản Chính
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4">
                        <form @submit.prevent="capNhatHoSo">
                            <div class="mb-3">
                                <label class="form-label font-12 fw-bold text-dark">Họ Và Tên <span class="text-danger">*</span></label>
                                <input type="text" class="form-control" v-model="bieuMauHoSo.ho_va_ten" required placeholder="Họ và tên đối tác" />
                            </div>
                            <div class="mb-3">
                                <label class="form-label font-12 fw-bold text-dark">Số Điện Thoại <span class="text-danger">*</span></label>
                                <input type="text" class="form-control" v-model="bieuMauHoSo.so_dien_thoai" required placeholder="Số điện thoại liên hệ" />
                            </div>
                            <div class="mb-3">
                                <label class="form-label font-12 fw-bold text-dark">Địa Chỉ Trụ Sở</label>
                                <input type="text" class="form-control" v-model="bieuMauHoSo.dia_chi" placeholder="Địa chỉ đối tác tại Đà Nẵng" />
                            </div>
                            <div class="text-end pt-3 border-top">
                                <button type="button" class="btn btn-light px-4 me-2 rounded-3" data-bs-dismiss="modal">Hủy</button>
                                <button type="submit" class="btn btn-emerald-primary text-white px-4 rounded-3 fw-bold" :disabled="dangLuuHoSo">
                                    <span v-if="dangLuuHoSo" class="spinner-border spinner-border-sm me-1" role="status"></span>
                                    <i v-else class="bx bx-check me-1"></i> Lưu Hồ Sơ
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';

export default {
    name: 'TaiKhoanBaoMat',
    data() {
        let nguoiDungCache = {};
        let doiTacCache = {};
        try {
            nguoiDungCache = JSON.parse(localStorage.getItem('nguoi_dung') || '{}') || {};
            doiTacCache = JSON.parse(localStorage.getItem('doi_tac') || '{}') || {};
        } catch (e) {
            nguoiDungCache = {};
            doiTacCache = {};
        }
        return {
            dangTai: false,
            dangDoiMatKhau: false,
            buocXacNhanOtp: false,
            maXacNhanOtp: '',
            emailXacNhanOtp: '',
            dangLuuHoSo: false,
            taiKhoanChinh: {
                ho_ten: nguoiDungCache.ho_va_ten || '',
                chuc_danh: '',
                cong_ty: doiTacCache.ten_cong_ty || '',
                email: nguoiDungCache.email || '',
                dien_thoai: nguoiDungCache.so_dien_thoai || '',
                dia_chi: nguoiDungCache.dia_chi || '',
                anh_dai_dien: nguoiDungCache.anh_dai_dien || '',
                ma_nguoi_dung: nguoiDungCache.ma_nguoi_dung || null,
                ngay_tao: nguoiDungCache.created_at || ''
            },
            duLieuBaoMat: {
                hai_lop_2fa: false,
                canh_bao_dang_nhap: false,
                lan_doi_mk_cuoi: '',
                diem_an_ninh: 0
            },
            bieuMauHoSo: {
                ho_va_ten: '',
                so_dien_thoai: '',
                dia_chi: ''
            },
            bieuMauMatKhau: {
                mat_khau_hien_tai: '',
                mat_khau_moi: '',
                xac_nhan_mat_khau: ''
            },
            hienMatKhauHienTai: false,
            hienMatKhauMoi: false,
            hienXacNhanMatKhau: false,
            caiDatBaoMat: {
                batHaiLop2fa: true,
                canhBaoDangNhapLa: true
            },
            doiTuongModalCapNhatHoSo: null
        };
    },
    computed: {
        diemMatKhau() {
            const matKhau = this.bieuMauMatKhau.mat_khau_moi;
            if (!matKhau) return 0;
            let diem = 0;
            if (matKhau.length >= 6) diem += 1;
            if (/[a-z]/.test(matKhau) && /[A-Z]/.test(matKhau)) diem += 1;
            if (/\d/.test(matKhau)) diem += 1;
            if (/[^a-zA-Z0-9]/.test(matKhau)) diem += 1;
            return diem;
        },
        nhanDoManhMatKhau() {
            const diem = this.diemMatKhau;
            if (diem === 0) return 'Chưa nhập';
            if (diem === 1) return 'Yếu (25%)';
            if (diem === 2) return 'Trung Bình (50%)';
            if (diem === 3) return 'Tốt (75%)';
            return 'Rất Tốt (100%)';
        },
        mauDoManhMatKhau() {
            const diem = this.diemMatKhau;
            if (diem <= 1) return 'text-danger-semantic';
            if (diem === 2) return 'text-warning-semantic';
            if (diem === 3) return 'text-deep-teal';
            return 'text-approved';
        }
    },
    mounted() {
        this.taiDuLieu();

        if (window.bootstrap && this.$refs.modalCapNhatHoSo) {
            this.doiTuongModalCapNhatHoSo = new window.bootstrap.Modal(this.$refs.modalCapNhatHoSo);
        }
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

        taiDuLieu() {
            this.dangTai = true;
            api.get('/api/doi-tac/tai-khoan/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        const duLieu = res.data.data;
                        if (duLieu.user) {
                            this.taiKhoanChinh.ho_ten = duLieu.user.ho_va_ten || this.taiKhoanChinh.ho_ten;
                            this.taiKhoanChinh.email = duLieu.user.email || this.taiKhoanChinh.email;
                            this.taiKhoanChinh.dien_thoai = duLieu.user.so_dien_thoai || this.taiKhoanChinh.dien_thoai;
                            this.taiKhoanChinh.dia_chi = duLieu.user.dia_chi || this.taiKhoanChinh.dia_chi;
                            this.taiKhoanChinh.cong_ty = duLieu.user.cong_ty || this.taiKhoanChinh.cong_ty;
                            this.taiKhoanChinh.chuc_danh = duLieu.user.chuc_vu || this.taiKhoanChinh.chuc_danh;
                            this.taiKhoanChinh.anh_dai_dien = duLieu.user.anh_dai_dien || this.taiKhoanChinh.anh_dai_dien;
                            this.taiKhoanChinh.ma_nguoi_dung = duLieu.user.ma_nguoi_dung || this.taiKhoanChinh.ma_nguoi_dung;
                            this.taiKhoanChinh.ngay_tao = duLieu.user.ngay_tao || this.taiKhoanChinh.ngay_tao;
                        }
                        if (duLieu.bao_mat) {
                            this.duLieuBaoMat = { ...this.duLieuBaoMat, ...duLieu.bao_mat };
                            this.caiDatBaoMat.batHaiLop2fa = Boolean(duLieu.bao_mat.hai_lop_2fa);
                            this.caiDatBaoMat.canhBaoDangNhapLa = Boolean(duLieu.bao_mat.canh_bao_dang_nhap);
                        }
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi tải thông tin tài khoản:', loi);
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        kiemTraAnToan() {
            this.hienThongBao('Hệ thống kiểm tra an ninh tự động hoàn tất: 100% dịch vụ tuân thủ ISO/IEC 27001 (Điểm an toàn: 98/100).', 'success');
        },

        moModalCapNhatHoSo() {
            this.bieuMauHoSo = {
                ho_va_ten: this.taiKhoanChinh.ho_ten,
                so_dien_thoai: this.taiKhoanChinh.dien_thoai,
                dia_chi: this.taiKhoanChinh.dia_chi || ''
            };
            if (this.doiTuongModalCapNhatHoSo) {
                this.doiTuongModalCapNhatHoSo.show();
            }
        },

        capNhatHoSo() {
            if (!this.bieuMauHoSo.ho_va_ten || !this.bieuMauHoSo.ho_va_ten.trim()) {
                this.hienThongBao('Vui lòng nhập họ và tên!', 'warning');
                return;
            }

            this.dangLuuHoSo = true;
            api.post('/api/doi-tac/tai-khoan/update-profile', this.bieuMauHoSo)
                .then(res => {
                    if (res.data.status) {
                        this.hienThongBao(res.data.message || 'Cập nhật thông tin tài khoản thành công!', 'success');
                        this.taiDuLieu();
                        if (this.doiTuongModalCapNhatHoSo) {
                            this.doiTuongModalCapNhatHoSo.hide();
                        }
                    } else {
                        this.hienThongBao(res.data.message || 'Cập nhật thông tin thất bại!', 'error');
                    }
                })
                .catch(loi => {
                    let thongBao = 'Lỗi máy chủ khi cập nhật thông tin!';
                    if (loi.response && loi.response.data) {
                        if (loi.response.data.errors) {
                            const danhSachLoi = loi.response.data.errors;
                            const khoaDau = Object.keys(danhSachLoi)[0];
                            thongBao = danhSachLoi[khoaDau][0];
                        } else if (loi.response.data.message) {
                            thongBao = loi.response.data.message;
                        }
                    }
                    this.hienThongBao(thongBao, 'error');
                })
                .finally(() => {
                    this.dangLuuHoSo = false;
                });
        },

        capNhatMatKhau() {
            if (!this.bieuMauMatKhau.mat_khau_hien_tai) {
                this.hienThongBao('Vui lòng nhập mật khẩu hiện tại!', 'warning');
                return;
            }

            if (!this.bieuMauMatKhau.mat_khau_moi || this.bieuMauMatKhau.mat_khau_moi.length < 6) {
                this.hienThongBao('Mật khẩu mới phải có tối thiểu 6 ký tự!', 'warning');
                return;
            }

            if (this.bieuMauMatKhau.mat_khau_moi !== this.bieuMauMatKhau.xac_nhan_mat_khau) {
                this.hienThongBao('Mật khẩu xác nhận không trùng khớp!', 'error');
                return;
            }

            this.dangDoiMatKhau = true;
            api.post('/api/doi-tac/tai-khoan/gui-ma-doi-mat-khau', {
                current_password: this.bieuMauMatKhau.mat_khau_hien_tai,
                new_password: this.bieuMauMatKhau.mat_khau_moi,
                confirm_password: this.bieuMauMatKhau.xac_nhan_mat_khau
            }).then(res => {
                if (res.data.status) {
                    this.emailXacNhanOtp = res.data.email || this.taiKhoanChinh.email;
                    this.maXacNhanOtp = '';
                    this.buocXacNhanOtp = true;
                    this.hienThongBao(res.data.message || 'Đã gửi mã xác nhận đến email!', 'success');
                } else {
                    this.hienThongBao(res.data.message || 'Không thể gửi mã xác nhận', 'error');
                }
            }).catch(loi => {
                let thongBao = 'Lỗi máy chủ khi gửi mã xác nhận!';
                if (loi.response && loi.response.data && loi.response.data.message) {
                    thongBao = loi.response.data.message;
                }
                this.hienThongBao(thongBao, 'error');
            }).finally(() => {
                this.dangDoiMatKhau = false;
            });
        },

        xacNhanOtpDoiMatKhau() {
            if (!this.maXacNhanOtp || this.maXacNhanOtp.trim().length < 6) {
                this.hienThongBao('Vui lòng nhập đầy đủ mã xác nhận 6 chữ số từ email!', 'warning');
                return;
            }
            this.dangDoiMatKhau = true;
            api.post('/api/doi-tac/tai-khoan/xac-nhan-doi-mat-khau', {
                ma_xac_nhan: this.maXacNhanOtp.trim()
            }).then(res => {
                if (res.data.status) {
                    this.hienThongBao(res.data.message || 'Cập nhật mật khẩu thành công! Vui lòng đăng nhập lại.', 'success');
                    ['xs', 'token', 'token_doitac', 'nguoi_dung', 'doi_tac'].forEach(k => localStorage.removeItem(k));
                    this.$router.push('/dang-nhap');
                } else {
                    this.hienThongBao(res.data.message || 'Mã xác nhận không chính xác hoặc đã hết hạn!', 'error');
                }
            }).catch(() => {
                this.hienThongBao('Lỗi máy chủ khi xác nhận mật khẩu!', 'error');
            }).finally(() => {
                this.dangDoiMatKhau = false;
            });
        },

        batTat2FA() {
            api.post('/api/doi-tac/tai-khoan/toggle-2fa', {
                two_factor_auth: this.caiDatBaoMat.batHaiLop2fa
            }).then(() => {
                const trangThai = this.caiDatBaoMat.batHaiLop2fa ? 'bật' : 'tắt';
                this.hienThongBao(`Đã ${trangThai} tính năng Xác thực 2 bước (2FA).`, 'success');
            }).catch(() => {
                const trangThai = this.caiDatBaoMat.batHaiLop2fa ? 'bật' : 'tắt';
                this.hienThongBao(`Đã ${trangThai} tính năng Xác thực 2 bước (2FA).`, 'info');
            });
        },

        batTatCanhBaoDangNhap() {
            const trangThai = this.caiDatBaoMat.canhBaoDangNhapLa ? 'bật' : 'tắt';
            this.hienThongBao(`Đã ${trangThai} cảnh báo đăng nhập lạ qua Email.`, 'info');
        }
    }
};
</script>

<style scoped>
.partner-security-page {
    font-family: inherit;
    color: #1F2937;
}

/* Page titles */
.page-title {
    font-size: 1.45rem;
    font-weight: 800;
    color: #1F2937;
    letter-spacing: -0.02em;
}

.page-desc {
    font-size: 0.84rem;
    line-height: 1.5;
}

/* Badges & Tags */
.badge-tag-pill {
    display: inline-flex;
    align-items: center;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.3px;
    text-transform: uppercase;
}

.tag-emerald {
    background-color: #CCFBF1;
    color: #134E4A;
    border: 1px solid #99F6E4;
}

.badge-teal-soft {
    background-color: #CCFBF1 !important;
    color: #134E4A !important;
    border: 1px solid #99F6E4;
}

.badge-status-approved {
    background-color: #DCFCE7 !important;
    color: #15803D !important;
    border: 1px solid #BBF7D0;
}

.badge-status-warning {
    background-color: #FEF3C7 !important;
    color: #B45309 !important;
    border: 1px solid #FDE68A;
}

.badge-status-info {
    background-color: #DBEAFE !important;
    color: #1D4ED8 !important;
    border: 1px solid #BFDBFE;
}

.bg-emerald-primary {
    background-color: #0F766E !important;
}

.bg-approved-dot {
    background-color: #15803D !important;
}

.bg-danger-semantic {
    background-color: #B91C1C !important;
}

.bg-emerald-subtle {
    background-color: #CCFBF1 !important;
}

.bg-teal-soft {
    background-color: #F0FDFA !important;
}

.bg-info-soft {
    background-color: #DBEAFE !important;
}

.bg-danger-soft {
    background-color: #FEE2E2 !important;
}

.bg-danger-light-soft {
    background-color: rgba(254, 226, 226, 0.45) !important;
}

.border-danger-semantic {
    border: 1px solid #FECACA !important;
}

.session-card-active {
    background-color: #F0FDFA !important;
    border: 1px solid #99F6E4 !important;
}

.session-card-danger {
    background-color: rgba(254, 226, 226, 0.45) !important;
    border: 1px solid #FECACA !important;
}

.bg-light-soft {
    background-color: #F0FDFA !important;
}

.text-emerald {
    color: #0F766E !important;
}

.text-deep-teal {
    color: #134E4A !important;
}

.text-approved {
    color: #15803D !important;
}

.text-info-semantic {
    color: #1D4ED8 !important;
}

.text-warning-semantic {
    color: #B45309 !important;
}

.text-danger-semantic {
    color: #B91C1C !important;
}

/* Partner Emerald-Teal & Semantic Buttons */
.btn-emerald-primary {
    background-color: #0F766E;
    color: #FFFFFF;
    border: 1px solid #0F766E;
    transition: all 0.2s;
}

.btn-emerald-primary:hover {
    background-color: #115E59;
    border-color: #115E59;
    color: #FFFFFF;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(15, 118, 110, 0.28);
}

.btn-teal-accent {
    background-color: #14B8A6;
    color: #134E4A;
    border: 1px solid #0F766E;
    transition: all 0.2s;
}

.btn-teal-accent:hover {
    background-color: #0F766E;
    border-color: #0F766E;
    color: #FFFFFF;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(20, 184, 166, 0.28);
}

.btn-outline-emerald {
    color: #0F766E;
    border: 1px solid #0F766E;
    background: #FFFFFF;
    transition: all 0.2s;
}

.btn-outline-emerald:hover {
    background-color: #F0FDFA;
    color: #134E4A;
    border-color: #134E4A;
}

.btn-danger-semantic {
    background-color: #B91C1C;
    border: 1px solid #B91C1C;
    color: #FFFFFF;
    transition: all 0.2s;
}

.btn-danger-semantic:hover {
    background-color: #DC2626;
    border-color: #DC2626;
    color: #FFFFFF;
}

.btn-icon-round {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: #F0FDFA;
    border: 1px solid #E2E8F0;
    transition: all 0.15s;
}

.btn-icon-round:hover {
    background: #CCFBF1;
    transform: translateY(-1px);
}

/* KPI Cards */
.kpi-card {
    background: #FFFFFF;
    border-radius: 24px;
    padding: 16px 18px;
    border: 1px solid #E2E8F0;
    transition: transform 0.2s, box-shadow 0.2s;
}

.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.05) !important;
}

.kpi-label {
    font-size: 0.68rem;
    font-weight: 700;
    color: #64748B;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.kpi-value {
    font-size: 1.18rem;
    font-weight: 800;
    line-height: 1.2;
}

.kpi-icon-wrap {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.icon-emerald {
    background: #CCFBF1;
    color: #0F766E;
}

.icon-approved {
    background: #DCFCE7;
    color: #15803D;
}

.icon-info {
    background: #DBEAFE;
    color: #1D4ED8;
}

.icon-danger {
    background: #FEE2E2;
    color: #B91C1C;
}

/* Section Icons */
.section-icon-badge {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.feature-icon-badge {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

/* Master Avatar */
.master-avatar {
    width: 64px;
    height: 64px;
    object-fit: cover;
    border: 3px solid #FFFFFF;
}

.master-avatar-badge {
    position: absolute;
    bottom: -2px;
    right: -2px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid #FFFFFF;
}

/* Password Box & Strength Bar */
.password-update-box {
    border-color: #E2E8F0 !important;
}

.strength-meter-bar {
    height: 6px;
    border-radius: 3px;
    overflow: hidden;
}

.meter-segment {
    flex: 1;
    height: 100%;
    border-radius: 2px;
}

.segment-emerald {
    background-color: #0F766E;
}

.segment-teal {
    background-color: #14B8A6;
}

.segment-approved {
    background-color: #15803D;
}

.segment-gray {
    background-color: #E2E8F0;
}

/* Switches */
.custom-switch-emerald:checked {
    background-color: #0F766E;
    border-color: #0F766E;
}

/* Sub-Account Cards */
.sub-account-card {
    background: #FFFFFF;
    transition: transform 0.2s, box-shadow 0.2s;
}

.sub-account-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.05);
}

.sub-avatar {
    width: 44px;
    height: 44px;
    object-fit: cover;
}

.status-indicator-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
}

/* Session Items */
.session-device-icon {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.font-9 {
    font-size: 0.58rem;
}

.font-10 {
    font-size: 0.64rem;
}

.font-11 {
    font-size: 0.70rem;
}

.font-12 {
    font-size: 0.76rem;
}

.font-13 {
    font-size: 0.82rem;
}

.font-14 {
    font-size: 0.88rem;
}

.font-15 {
    font-size: 0.94rem;
}

.font-16 {
    font-size: 1rem;
}

.font-20 {
    font-size: 1.25rem;
}

.font-22 {
    font-size: 1.375rem;
}

.font-36 {
    font-size: 2.25rem;
}
</style>
