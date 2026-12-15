<template>
    <div class="ho-so-so-thich-page pb-5">
        <!-- 1. USER PROFILE HEADER CARD -->
        <div class="card profile-header-card border-0 rounded-4 shadow-sm p-4 bg-white mb-4 position-relative overflow-hidden">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-4">
                <!-- Left: Avatar + Details -->
                <div class="d-flex align-items-center gap-4 flex-wrap flex-md-nowrap">
                    <!-- Avatar with gradient ring and verified badge -->
                    <div class="profile-avatar-wrapper position-relative flex-shrink-0">
                        <img 
                            v-if="hoSo.anhDaiDien"
                            :src="hoSo.anhDaiDien" 
                            alt="Avatar" 
                            class="profile-avatar-img rounded-circle object-fit-cover"
                        />
                        <div 
                            v-else 
                            class="profile-avatar-img rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
                            style="background: linear-gradient(135deg, #126782, #17BEBB); font-size: 1.75rem;"
                        >
                            {{ (hoSo.ho_va_ten || 'U').trim().charAt(0).toUpperCase() }}
                        </div>
                        <div class="verified-badge-icon" title="Tài khoản đã xác thực">
                            <i class="bx bx-check"></i>
                        </div>
                    </div>

                    <!-- User Info Details -->
                    <div>
                        <div class="d-flex align-items-center gap-2 flex-wrap mb-1">
                            <h1 class="h3 fw-bold text-dark mb-0">{{ hoSo.ho_va_ten }}</h1>
                            <span class="badge-explorer-pill">
                                <i class="bx bx-shield-quarter me-1"></i>{{ hoSo.hang_thanh_vien }}
                            </span>
                        </div>

                        <!-- Email, Phone, Birthday, Location row with bullets -->
                        <div class="profile-meta-row d-flex align-items-center flex-wrap gap-2 text-muted small mb-2">
                            <span><i class="bx bx-envelope me-1 text-primary"></i>{{ hoSo.email }}</span>
                            <span class="meta-dot">•</span>
                            <span><i class="bx bx-mobile-alt me-1 text-primary"></i>{{ hoSo.so_dien_thoai }}</span>
                            <template v-if="hoSo.ngay_sinh">
                                <span class="meta-dot">•</span>
                                <span><i class="bx bx-cake me-1 text-info"></i>{{ dinhDangNgaySinh(hoSo.ngay_sinh) }}</span>
                            </template>
                            <span class="meta-dot">•</span>
                            <span><i class="bx bx-map me-1 text-danger"></i>{{ hoSo.dia_chi }}</span>
                        </div>

                        <!-- Bio / Objective -->
                        <p v-if="hoSo.muc_tieu" class="profile-bio-text text-secondary small mb-0">
                            <strong>Mục tiêu:</strong> {{ hoSo.muc_tieu }}
                        </p>
                    </div>
                </div>

                <!-- Right Action Buttons -->
                <div class="d-flex align-items-center gap-2 flex-wrap">
                    <button
                        v-if="!hoSoDoiTac"
                        type="button"
                        class="btn btn-partner-register rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2"
                        @click="moModalDangKyDoiTac"
                    >
                        <i class="bx bx-buildings font-18"></i>
                        <span>Đăng Ký Đối Tác</span>
                    </button>
                    <button
                        v-else-if="trangThaiDoiTacChuan === 'da_duyet'"
                        type="button"
                        class="btn btn-partner-register rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2"
                        @click="$router.push('/doitac/thong-ke')"
                    >
                        <i class="bx bx-store-alt font-18"></i>
                        <span>Vào Kênh Đối Tác</span>
                    </button>
                    <button
                        v-else-if="trangThaiDoiTacChuan === 'cho_bo_sung' || trangThaiDoiTacChuan === 'tu_choi'"
                        type="button"
                        class="btn btn-warning text-dark rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2"
                        @click="moModalDangKyDoiTac"
                    >
                        <i class="bx bx-edit-alt font-18"></i>
                        <span>Bổ Sung &amp; Gửi Duyệt Lại</span>
                    </button>
                    <span
                        v-else
                        class="badge rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1"
                        style="background: #E0F2FE; color: #0369A1; font-size: 0.84rem;"
                    >
                        <i class="bx bx-time-five font-16"></i>
                        <span>Hồ sơ Đối tác đang chờ duyệt</span>
                    </span>

                    <button type="button" class="btn btn-edit-profile rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2" @click="moModalChiTietHoSo">
                        <i class="bx bx-show font-18"></i>
                        <span>Xem Chi Tiết</span>
                    </button>
                </div>
            </div>

            <!-- PARTNER ONBOARDING STATUS BANNER -->
            <div
                v-if="hoSoDoiTac"
                class="mt-3 p-3 rounded-4 border d-flex flex-wrap align-items-center justify-content-between gap-3"
                :style="styleBannerDoiTac"
            >
                <div class="d-flex align-items-start gap-3">
                    <div
                        class="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                        style="width: 40px; height: 40px; background: rgba(18, 103, 130, 0.12); color: #126782;"
                    >
                        <i class="bx bx-briefcase font-22"></i>
                    </div>
                    <div>
                        <div class="d-flex align-items-center gap-2 flex-wrap">
                            <span class="fw-bold text-dark">{{ hoSoDoiTac.ten_cong_ty }}</span>
                            <span class="badge rounded-pill" :class="badgeTrangThaiDoiTac.cls">
                                {{ badgeTrangThaiDoiTac.text }}
                            </span>
                        </div>
                        <div class="small text-muted mt-1">
                            MST: <strong>{{ hoSoDoiTac.ma_so_thue }}</strong> • Email: {{ hoSoDoiTac.email_lien_he }} • SĐT: {{ hoSoDoiTac.so_dien_thoai }}
                        </div>
                        <div v-if="hoSoDoiTac.ly_do_tu_choi && (trangThaiDoiTacChuan === 'cho_bo_sung' || trangThaiDoiTacChuan === 'tu_choi')" class="small text-danger mt-1 fw-medium">
                            <i class="bx bx-info-circle me-1"></i>Phản hồi từ Quản trị viên: {{ hoSoDoiTac.ly_do_tu_choi }}
                        </div>
                    </div>
                </div>
            </div>

            <!-- STATS PILLS ROW -->
            <div class="profile-stats-grid mt-4 pt-4 border-top">
                <!-- Stat 1 -->
                <div class="stat-mini-card d-flex align-items-center gap-3 p-3 rounded-4">
                    <div class="stat-mini-icon icon-pink">
                        <i class="bx bx-bot"></i>
                    </div>
                    <div>
                        <div class="stat-mini-val">{{ String(thongKe.lich_trinh_count).padStart(2, '0') }}</div>
                        <div class="stat-mini-label">Lịch Trình AI Đã Lập</div>
                        <div class="stat-mini-sub text-pink">Đã lưu trữ</div>
                    </div>
                </div>

                <!-- Stat 2 -->
                <div class="stat-mini-card d-flex align-items-center gap-3 p-3 rounded-4">
                    <div class="stat-mini-icon icon-purple">
                        <i class="bx bx-heart"></i>
                    </div>
                    <div>
                        <div class="stat-mini-val">{{ String(thongKe.yeu_thich_count).padStart(2, '0') }}</div>
                        <div class="stat-mini-label">Điểm Đến Đã Ghim</div>
                        <div class="stat-mini-sub text-purple">Đà Nẵng &amp; Lân cận</div>
                    </div>
                </div>

                <!-- Stat 3 -->
                <div class="stat-mini-card d-flex align-items-center gap-3 p-3 rounded-4">
                    <div class="stat-mini-icon icon-cyan">
                        <i class="bx bx-briefcase-alt-2"></i>
                    </div>
                    <div>
                        <div class="stat-mini-val">{{ String(thongKe.dat_tour_count).padStart(2, '0') }}</div>
                        <div class="stat-mini-label">Tour Trải Nghiệm</div>
                        <div class="stat-mini-sub text-cyan">Đơn đã đặt</div>
                    </div>
                </div>

                <!-- Stat 4 -->
                <div class="stat-mini-card d-flex align-items-center gap-3 p-3 rounded-4">
                    <div class="stat-mini-icon icon-rose">
                        <i class="bx bx-award"></i>
                    </div>
                    <div>
                        <div class="stat-mini-val">{{ String(thongKe.danh_gia_count).padStart(2, '0') }}</div>
                        <div class="stat-mini-label">Đánh Giá &amp; Nhận Xét</div>
                        <div class="stat-mini-sub text-rose">Đóng góp cộng đồng</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 2. NAVIGATION TAB PILLS -->
        <div class="nav-tab-pills-bar d-flex align-items-center gap-2 mb-4 flex-wrap">
            <button 
                type="button" 
                class="btn btn-tab-pill rounded-pill px-4 py-2 small fw-bold d-flex align-items-center gap-2 active"
            >
                <i class="bx bx-sparkles"></i>
                <span>AI Personalization (Sở Thích)</span>
            </button>
            <router-link 
                to="/client/diem-den-yeu-thich"
                class="btn btn-tab-pill rounded-pill px-4 py-2 small fw-semibold text-secondary d-flex align-items-center gap-2 text-decoration-none"
            >
                <i class="bx bx-heart"></i>
                <span>Điểm Yêu Thích ({{ thongKe.yeu_thich_count }})</span>
            </router-link>
            <router-link 
                to="/client/bao-mat-tai-khoan"
                class="btn btn-tab-pill rounded-pill px-4 py-2 small fw-semibold text-secondary d-flex align-items-center gap-2 text-decoration-none"
            >
                <i class="bx bx-shield-quarter"></i>
                <span>Bảo Mật &amp; Phiên Đăng Nhập</span>
            </router-link>
        </div>

        <!-- 4. PREFERENCES 2x2 GRID (4 CATEGORIES) -->
        <div class="row g-4 mb-4">
            <!-- CATEGORY 1: THIÊN NHIÊN & BIỂN ĐẢO -->
            <div class="col-12 col-lg-6">
                <div class="card pref-group-card border-0 rounded-4 shadow-sm p-4 h-100 bg-white">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="cat-icon-circle icon-pink">
                                <i class="bx bx-landscape"></i>
                            </div>
                            <h3 class="h6 fw-bold text-dark mb-0">Thiên Nhiên &amp; Biển Đảo</h3>
                        </div>
                        <span class="badge-pref-tag tag-pink">ƯU TIÊN CAO</span>
                    </div>
                    <p class="cat-desc-text small text-muted mb-3">
                        Độ hấp dẫn đối với các kỳ quan sinh thái, bãi tắm và không gian xanh mở tại bán đảo Sơn Trà.
                    </p>

                    <!-- Items List -->
                    <div class="pref-items-list d-flex flex-column gap-2">
                        <div 
                            v-for="muc in danhMucSoThich.thienNhien.danhSach" 
                            :key="muc.maThe" 
                            class="pref-item-row p-3 rounded-3 d-flex align-items-center justify-content-between flex-wrap gap-2"
                        >
                            <div>
                                <div class="item-name fw-bold text-dark">{{ muc.ten }}</div>
                                <div class="item-sub text-muted smaller">{{ muc.moTaPhu }}</div>
                            </div>
                            <!-- Star Rating -->
                            <div class="star-rating-box d-flex align-items-center gap-1">
                                <i 
                                    v-for="sao in 5" 
                                    :key="sao"
                                    class="bx font-18 cursor-pointer"
                                    :class="sao <= muc.mucDoUuTien ? 'bxs-star star-pink' : 'bx-star star-empty'"
                                    @click="datMucDoUuTien(muc, sao)"
                                    title="Chỉnh mức độ yêu thích"
                                ></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- CATEGORY 2: VĂN HÓA & DI SẢN CỔ KÍNH -->
            <div class="col-12 col-lg-6">
                <div class="card pref-group-card border-0 rounded-4 shadow-sm p-4 h-100 bg-white">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="cat-icon-circle icon-purple">
                                <i class="bx bxs-landmark"></i>
                            </div>
                            <h3 class="h6 fw-bold text-dark mb-0">Văn Hóa &amp; Di Sản Cổ Kính</h3>
                        </div>
                        <span class="badge-pref-tag tag-purple">KHÁM PHÁ SÂU</span>
                    </div>
                    <p class="cat-desc-text small text-muted mb-3">
                        Độ ưu tiên các điểm văn hóa Chăm Pa, bảo tàng nghệ thuật và phố cổ lân cận.
                    </p>

                    <!-- Items List -->
                    <div class="pref-items-list d-flex flex-column gap-2">
                        <div 
                            v-for="muc in danhMucSoThich.vanHoa.danhSach" 
                            :key="muc.maThe" 
                            class="pref-item-row p-3 rounded-3 d-flex align-items-center justify-content-between flex-wrap gap-2"
                        >
                            <div>
                                <div class="item-name fw-bold text-dark">{{ muc.ten }}</div>
                                <div class="item-sub text-muted smaller">{{ muc.moTaPhu }}</div>
                            </div>
                            <!-- Star Rating -->
                            <div class="star-rating-box d-flex align-items-center gap-1">
                                <i 
                                    v-for="sao in 5" 
                                    :key="sao"
                                    class="bx font-18 cursor-pointer"
                                    :class="sao <= muc.mucDoUuTien ? 'bxs-star star-purple' : 'bx-star star-empty'"
                                    @click="datMucDoUuTien(muc, sao)"
                                    title="Chỉnh mức độ yêu thích"
                                ></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- CATEGORY 3: ẨM THỰC ĐẶC SẢN & CHỢ ĐÊM -->
            <div class="col-12 col-lg-6">
                <div class="card pref-group-card border-0 rounded-4 shadow-sm p-4 h-100 bg-white">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="cat-icon-circle icon-rose">
                                <i class="bx bx-restaurant"></i>
                            </div>
                            <h3 class="h6 fw-bold text-dark mb-0">Ẩm Thực Đặc Sản &amp; Chợ Đêm</h3>
                        </div>
                        <span class="badge-pref-tag tag-rose">YÊU THÍCH NHẤT</span>
                    </div>
                    <p class="cat-desc-text small text-muted mb-3">
                        Được xếp vào lịch trình trong các khung giờ vàng từ 11:30 – 13:00 và 18:00 – 21:00.
                    </p>

                    <!-- Items List -->
                    <div class="pref-items-list d-flex flex-column gap-2">
                        <div 
                            v-for="muc in danhMucSoThich.amThuc.danhSach" 
                            :key="muc.maThe" 
                            class="pref-item-row p-3 rounded-3 d-flex align-items-center justify-content-between flex-wrap gap-2"
                        >
                            <div>
                                <div class="item-name fw-bold text-dark">{{ muc.ten }}</div>
                                <div class="item-sub text-muted smaller">{{ muc.moTaPhu }}</div>
                            </div>
                            <!-- Star Rating -->
                            <div class="star-rating-box d-flex align-items-center gap-1">
                                <i 
                                    v-for="sao in 5" 
                                    :key="sao"
                                    class="bx font-18 cursor-pointer"
                                    :class="sao <= muc.mucDoUuTien ? 'bxs-star star-rose' : 'bx-star star-empty'"
                                    @click="datMucDoUuTien(muc, sao)"
                                    title="Chỉnh mức độ yêu thích"
                                ></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- CATEGORY 4: HOẠT ĐỘNG NGOÀI TRỜI & PHIÊU LƯU -->
            <div class="col-12 col-lg-6">
                <div class="card pref-group-card border-0 rounded-4 shadow-sm p-4 h-100 bg-white">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="cat-icon-circle icon-cyan">
                                <i class="bx bx-run"></i>
                            </div>
                            <h3 class="h6 fw-bold text-dark mb-0">Hoạt Động Ngoài Trời &amp; Phiêu Lưu</h3>
                        </div>
                        <span class="badge-pref-tag tag-cyan">NĂNG ĐỘNG</span>
                    </div>
                    <p class="cat-desc-text small text-muted mb-3">
                        Thích hợp cho các buổi sáng sớm (05:00 – 07:30) hoặc chiều muộn tránh nắng gắt miền Trung.
                    </p>

                    <!-- Items List -->
                    <div class="pref-items-list d-flex flex-column gap-2">
                        <div 
                            v-for="muc in danhMucSoThich.ngoaiTroi.danhSach" 
                            :key="muc.maThe" 
                            class="pref-item-row p-3 rounded-3 d-flex align-items-center justify-content-between flex-wrap gap-2"
                        >
                            <div>
                                <div class="item-name fw-bold text-dark">{{ muc.ten }}</div>
                                <div class="item-sub text-muted smaller">{{ muc.moTaPhu }}</div>
                            </div>
                            <!-- Star Rating -->
                            <div class="star-rating-box d-flex align-items-center gap-1">
                                <i 
                                    v-for="sao in 5" 
                                    :key="sao"
                                    class="bx font-18 cursor-pointer"
                                    :class="sao <= muc.mucDoUuTien ? 'bxs-star star-cyan' : 'bx-star star-empty'"
                                    @click="datMucDoUuTien(muc, sao)"
                                    title="Chỉnh mức độ yêu thích"
                                ></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 5. BOTTOM ACTION BAR -->
        <div class="card bottom-action-bar border-0 rounded-4 shadow-sm p-3 bg-white">
            <div class="d-flex align-items-center justify-content-between flex-wrap gap-3">
                <div class="d-flex align-items-center gap-3">
                    <div class="bot-icon-circle">
                        <i class="bx bx-edit-alt"></i>
                    </div>
                    <div>
                        <div class="fw-bold text-dark small">
                            Độ Tương Thích AI Hiện Tại: <span class="text-pink">{{ diemTuongThich }}%</span>
                        </div>
                        <div class="text-muted smaller">
                            Lần cập nhật gần nhất: {{ thoiGianCapNhatCuoi }} (Bởi {{ hoSo.ho_va_ten }})
                        </div>
                    </div>
                </div>

                <div class="d-flex align-items-center gap-2 flex-wrap">
                    <button type="button" class="btn btn-save-pref rounded-pill px-4 py-2 small fw-bold text-white d-flex align-items-center gap-2" @click="luuSoThich()" :disabled="dangLuu">
                        <i class="bx" :class="dangLuu ? 'bx-loader-alt bx-spin' : 'bxs-save'"></i>
                        <span>{{ dangLuu ? 'Đang lưu...' : 'Lưu Cập Nhật Sở Thích' }}</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL: CHI TIẾT & CẬP NHẬT THÔNG TIN CÁ NHÂN -->
        <div class="modal fade" id="modalEditProfile" tabindex="-1" aria-hidden="true" ref="hopThoaiSuaHoSoRef">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-0 pb-0">
                        <h5 class="modal-title fw-bold text-dark">
                            <i class="bx bx-user-circle text-pink me-2"></i>{{ cheDoChinhSua ? 'Cập Nhật Thông Tin Cá Nhân' : 'Chi Tiết Hồ Sơ Cá Nhân' }}
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div v-if="!cheDoChinhSua" class="d-flex flex-column gap-3">
                            <div class="d-flex align-items-center gap-3 p-3 rounded-4 bg-light border">
                                <img
                                    v-if="hoSo.anhDaiDien"
                                    :src="hoSo.anhDaiDien"
                                    alt="Avatar"
                                    class="rounded-circle object-fit-cover flex-shrink-0"
                                    style="width: 60px; height: 60px; border: 2px solid #17BEBB;"
                                >
                                <div
                                    v-else
                                    class="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                                    style="width: 60px; height: 60px; background: linear-gradient(135deg, #126782, #17BEBB); font-size: 1.4rem;"
                                >
                                    {{ (hoSo.ho_va_ten || 'U').trim().charAt(0).toUpperCase() }}
                                </div>
                                <div class="min-w-0">
                                    <div class="fw-bold text-dark fs-6 text-truncate">{{ hoSo.ho_va_ten }}</div>
                                    <span class="badge-explorer-pill mt-1 d-inline-block">{{ hoSo.hang_thanh_vien }}</span>
                                </div>
                            </div>
                            <div class="p-3 rounded-4 border bg-white d-flex flex-column gap-2 small">
                                <div class="d-flex justify-content-between gap-2">
                                    <span class="text-muted">Email:</span>
                                    <strong class="text-dark text-end">{{ hoSo.email || 'Chưa cập nhật' }}</strong>
                                </div>
                                <div class="d-flex justify-content-between gap-2">
                                    <span class="text-muted">Số điện thoại:</span>
                                    <strong class="text-dark text-end">{{ hoSo.so_dien_thoai }}</strong>
                                </div>
                                <div class="d-flex justify-content-between gap-2">
                                    <span class="text-muted">Ngày sinh:</span>
                                    <strong class="text-dark text-end">{{ dinhDangNgaySinh(hoSo.ngay_sinh) }}</strong>
                                </div>
                                <div class="d-flex justify-content-between gap-2">
                                    <span class="text-muted">Khu vực / Địa chỉ:</span>
                                    <strong class="text-dark text-end">{{ hoSo.dia_chi }}</strong>
                                </div>
                                <div class="pt-2 border-top">
                                    <span class="text-muted d-block mb-1">Mục tiêu du lịch &amp; phong cách:</span>
                                    <p class="text-dark mb-0 fw-medium">{{ hoSo.muc_tieu || 'Chưa cập nhật' }}</p>
                                </div>
                            </div>
                        </div>

                        <div v-else>
                            <!-- Tải ảnh đại diện lên (giới hạn <= 2MB) -->
                            <div class="d-flex align-items-center gap-3 p-3 rounded-4 bg-light border mb-3">
                                <div class="flex-shrink-0">
                                    <img
                                        v-if="anhXemTruocHienTai"
                                        :src="anhXemTruocHienTai"
                                        alt="Avatar Preview"
                                        class="rounded-circle object-fit-cover"
                                        style="width: 68px; height: 68px; border: 2px solid #17BEBB;"
                                    >
                                    <div
                                        v-else
                                        class="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
                                        style="width: 68px; height: 68px; background: linear-gradient(135deg, #126782, #17BEBB); font-size: 1.5rem;"
                                    >
                                        {{ (bieuMauSua.ho_va_ten || hoSo.ho_va_ten || 'U').trim().charAt(0).toUpperCase() }}
                                    </div>
                                </div>
                                <div class="flex-grow-1 min-w-0">
                                    <div class="d-flex flex-wrap gap-2 mb-1">
                                        <button
                                            type="button"
                                            class="btn btn-sm btn-outline-primary rounded-pill px-3 fw-semibold"
                                            @click="chonTepAnhDaiDien"
                                        >
                                            <i class="bx bx-upload me-1"></i>Tải ảnh lên
                                        </button>
                                        <button
                                            v-if="anhXemTruocHienTai"
                                            type="button"
                                            class="btn btn-sm btn-outline-danger rounded-pill px-3 fw-semibold"
                                            @click="xoaAnhDaiDienTam"
                                        >
                                            <i class="bx bx-trash me-1"></i>Xóa ảnh
                                        </button>
                                    </div>
                                    <div class="text-muted" style="font-size: 0.74rem;">
                                        Hỗ trợ định dạng JPG, PNG, WEBP • Kích thước tối đa <strong>2MB</strong>
                                    </div>
                                    <input
                                        ref="inputAnhDaiDien"
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        class="d-none"
                                        @change="xuLyChonTepAnh"
                                    >
                                </div>
                            </div>

                            <div class="mb-3">
                                <label class="form-label small fw-bold text-secondary">HỌ VÀ TÊN <span class="text-danger">*</span></label>
                                <input v-model="bieuMauSua.ho_va_ten" type="text" class="form-control rounded-3" placeholder="Nhập họ và tên...">
                            </div>
                            <div class="mb-3">
                                <label class="form-label small fw-bold text-secondary">EMAIL <span class="text-danger">*</span></label>
                                <input v-model="bieuMauSua.email" type="email" class="form-control rounded-3" placeholder="Nhập địa chỉ email...">
                            </div>
                            <div class="row g-2 mb-3">
                                <div class="col-sm-6">
                                    <label class="form-label small fw-bold text-secondary">SỐ ĐIỆN THOẠI</label>
                                    <input v-model="bieuMauSua.so_dien_thoai" type="tel" class="form-control rounded-3" placeholder="Nhập số điện thoại...">
                                </div>
                                <div class="col-sm-6">
                                    <label class="form-label small fw-bold text-secondary">NGÀY SINH</label>
                                    <input v-model="bieuMauSua.ngay_sinh" type="date" :max="ngayToiDa" class="form-control rounded-3">
                                </div>
                            </div>
                            <div class="mb-3">
                                <label class="form-label small fw-bold text-secondary">KHU VỰC / ĐỊA CHỈ</label>
                                <input v-model="bieuMauSua.dia_chi" type="text" class="form-control rounded-3" placeholder="VD: Hải Châu, Đà Nẵng">
                            </div>
                            <div class="mb-2">
                                <label class="form-label small fw-bold text-secondary">MỤC TIÊU DU LỊCH &amp; PHONG CÁCH</label>
                                <textarea v-model="bieuMauSua.muc_tieu" rows="2" class="form-control rounded-3" placeholder="Ghi chú gu trải nghiệm..."></textarea>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <template v-if="!cheDoChinhSua">
                            <button type="button" class="btn btn-light border rounded-pill px-4" data-bs-dismiss="modal">Đóng</button>
                            <button type="button" class="btn btn-save-pref text-white rounded-pill px-4 fw-bold d-flex align-items-center gap-1" @click="batCheDoChinhSua">
                                <i class="bx bx-edit"></i>
                                <span>Cập Nhật Thông Tin</span>
                            </button>
                        </template>
                        <template v-else>
                            <button type="button" class="btn btn-light border rounded-pill px-4" @click="cheDoChinhSua = false" :disabled="dangLuuHoSo">Quay Lại</button>
                            <button type="button" class="btn btn-save-pref text-white rounded-pill px-4 fw-bold" @click="luuHoSoCaNhan" :disabled="dangLuuHoSo">
                                <span v-if="dangLuuHoSo" class="spinner-border spinner-border-sm me-1"></span>
                                {{ dangLuuHoSo ? 'Đang lưu...' : 'Lưu thay đổi' }}
                            </button>
                        </template>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL ĐĂNG KÝ TRỞ THÀNH ĐỐI TÁC (GỬI DUYỆT ADMIN) -->
        <div class="modal fade" id="modalDangKyDoiTac" tabindex="-1" aria-hidden="true" ref="hopThoaiDangKyDoiTacRef">
            <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
                <div class="modal-content border-0 rounded-4 shadow-lg">
                    <div class="modal-header border-0 pb-2">
                        <h5 class="modal-title fw-bold text-dark d-flex align-items-center gap-2">
                            <i class="bx bx-buildings text-primary font-22"></i>
                            <span>{{ hoSoDoiTac ? 'Bổ Sung & Gửi Duyệt Lại Hồ Sơ Đối Tác' : 'Đăng Ký Trở Thành Đối Tác Doanh Nghiệp' }}</span>
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Đóng"></button>
                    </div>
                    <div class="modal-body pt-2">
                        <div class="alert border-0 rounded-3 small mb-3" style="background: #F0F9FF; color: #0C4A6E;">
                            <i class="bx bx-info-circle me-1"></i>
                            Sau khi gửi hồ sơ, <strong>Ban Quản Trị</strong> sẽ kiểm duyệt thông tin pháp lý tại trang <strong>Quản lý Đối tác</strong>. Khi được phê duyệt, tài khoản của bạn sẽ tự động được cấp quyền truy cập <strong>Kênh Đối Tác</strong> để đăng bán tour &amp; quản lý đơn đặt.
                        </div>

                        <div v-if="hoSoDoiTac && hoSoDoiTac.ly_do_tu_choi" class="alert alert-warning border-0 rounded-3 small mb-3">
                            <strong><i class="bx bx-error-circle me-1"></i>Lý do cần bổ sung từ Admin:</strong> {{ hoSoDoiTac.ly_do_tu_choi }}
                        </div>

                        <div class="row g-3">
                            <div class="col-12 col-md-7">
                                <label class="form-label small fw-bold text-secondary">TÊN CÔNG TY / DOANH NGHIỆP <span class="text-danger">*</span></label>
                                <input v-model="bieuMauDoiTac.ten_cong_ty" type="text" class="form-control rounded-3" placeholder="VD: Công ty TNHH Du Lịch Biển Xanh Đà Nẵng">
                            </div>
                            <div class="col-12 col-md-5">
                                <label class="form-label small fw-bold text-secondary">MÃ SỐ THUẾ <span class="text-danger">*</span></label>
                                <input v-model="bieuMauDoiTac.ma_so_thue" type="text" class="form-control rounded-3" placeholder="VD: 0401987654">
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label small fw-bold text-secondary">EMAIL LIÊN HỆ DOANH NGHIỆP <span class="text-danger">*</span></label>
                                <input v-model="bieuMauDoiTac.email_lien_he" type="email" class="form-control rounded-3" placeholder="lienhe@doanhnghiep.vn">
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label small fw-bold text-secondary">SỐ ĐIỆN THOẠI DOANH NGHIỆP <span class="text-danger">*</span></label>
                                <input v-model="bieuMauDoiTac.so_dien_thoai" type="text" class="form-control rounded-3" placeholder="0905xxxxxx">
                            </div>
                            <div class="col-12">
                                <label class="form-label small fw-bold text-secondary">ĐỊA CHỈ TRỤ SỞ <span class="text-danger">*</span></label>
                                <input v-model="bieuMauDoiTac.dia_chi" type="text" class="form-control rounded-3" placeholder="VD: 120 Bạch Đằng, Quận Hải Châu, TP. Đà Nẵng">
                            </div>

                            <div class="col-12">
                                <div class="fw-bold small text-primary text-uppercase border-bottom pb-1 mt-1">Thông tin ngân hàng đối soát</div>
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label small fw-bold text-secondary">NGÂN HÀNG</label>
                                <input v-model="bieuMauDoiTac.ngan_hang_ten" type="text" class="form-control rounded-3" placeholder="VD: MB Bank, Vietcombank...">
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label small fw-bold text-secondary">SỐ TÀI KHOẢN</label>
                                <input v-model="bieuMauDoiTac.ngan_hang_so_tk" type="text" class="form-control rounded-3" placeholder="Nhập số tài khoản nhận thanh toán">
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label small fw-bold text-secondary">CHỦ TÀI KHOẢN</label>
                                <input v-model="bieuMauDoiTac.ngan_hang_chu_tk" type="text" class="form-control rounded-3" placeholder="VD: CONG TY TNHH DU LICH BIEN XANH">
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label small fw-bold text-secondary">CHI NHÁNH</label>
                                <input v-model="bieuMauDoiTac.ngan_hang_chi_nhanh" type="text" class="form-control rounded-3" placeholder="VD: Chi nhánh Đà Nẵng">
                            </div>

                            <div class="col-12">
                                <label class="form-label small fw-bold text-secondary">GIẤY PHÉP KINH DOANH / LỮ HÀNH (PDF, JPG, PNG, WEBP ≤ 5MB)</label>
                                <input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" class="form-control rounded-3" @change="chonTepGiayPhep">
                                <div v-if="tepGiayPhepDoiTac" class="small text-success mt-1">
                                    <i class="bx bx-file me-1"></i>Đã chọn: {{ tepGiayPhepDoiTac.name }}
                                </div>
                                <div v-else-if="hoSoDoiTac && hoSoDoiTac.giay_phep_kinh_doanh_url" class="small text-muted mt-1">
                                    Hồ sơ hiện có: <a :href="hoSoDoiTac.giay_phep_kinh_doanh_url" target="_blank" class="text-primary">Xem file đã nộp</a>
                                </div>
                            </div>

                            <div class="col-12">
                                <label class="form-label small fw-bold text-secondary">GIỚI THIỆU NGẮN VỀ DOANH NGHIỆP</label>
                                <textarea v-model="bieuMauDoiTac.gioi_thieu" rows="2" class="form-control rounded-3" placeholder="Mô tả lĩnh vực tour, dịch vụ lữ hành, kinh nghiệm phục vụ du khách..."></textarea>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-2">
                        <button type="button" class="btn btn-light border rounded-pill px-4" data-bs-dismiss="modal" :disabled="dangGuiDoiTac">Hủy</button>
                        <button type="button" class="btn btn-save-pref text-white rounded-pill px-4 fw-bold d-flex align-items-center gap-2" @click="guiHoSoDoiTac" :disabled="dangGuiDoiTac">
                            <span v-if="dangGuiDoiTac" class="spinner-border spinner-border-sm"></span>
                            <i v-else class="bx bx-send"></i>
                            <span>{{ dangGuiDoiTac ? 'Đang gửi duyệt...' : 'Gửi Hồ Sơ Xét Duyệt' }}</span>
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
    name: 'HoSoSoThichComponent',
    data() {
        let nguoiDungCache = {};
        try {
            nguoiDungCache = JSON.parse(localStorage.getItem('nguoi_dung') || '{}') || {};
        } catch (e) {
            nguoiDungCache = {};
        }
        return {
            dangLuu: false,
            dangLuuHoSo: false,
            cheDoChinhSua: false,
            doiTuongModal: null,
            doiTuongModalDoiTac: null,
            dangGuiDoiTac: false,
            hoSoDoiTac: null,
            tepGiayPhepDoiTac: null,
            bieuMauDoiTac: {
                ten_cong_ty: '',
                ma_so_thue: '',
                email_lien_he: '',
                so_dien_thoai: '',
                dia_chi: '',
                ngan_hang_ten: 'MB Bank',
                ngan_hang_so_tk: '',
                ngan_hang_chu_tk: '',
                ngan_hang_chi_nhanh: 'Chi nhánh Đà Nẵng',
                gioi_thieu: ''
            },
            tepAnhDaiDienMoi: null,
            anhXemTruocTam: '',
            yeuCauXoaAnhDaiDien: false,
            ngayToiDa: new Date().toISOString().split('T')[0],
            thoiGianCapNhatCuoi: '',
            thongKe: {
                lich_trinh_count: 0,
                yeu_thich_count: 0,
                dat_tour_count: 0,
                danh_gia_count: 0
            },

            hoSo: {
                ho_va_ten: nguoiDungCache.ho_va_ten || '',
                email: nguoiDungCache.email || '',
                so_dien_thoai: nguoiDungCache.so_dien_thoai || '',
                ngay_sinh: nguoiDungCache.ngay_sinh || '',
                dia_chi: nguoiDungCache.dia_chi || '',
                hang_thanh_vien: nguoiDungCache.hang_thanh_vien || '',
                muc_tieu: nguoiDungCache.muc_tieu || nguoiDungCache.gioi_thieu || '',
                anhDaiDien: nguoiDungCache.anh_dai_dien || ''
            },

            bieuMauSua: {
                ho_va_ten: '',
                email: '',
                so_dien_thoai: '',
                ngay_sinh: '',
                dia_chi: '',
                muc_tieu: ''
            },

            // 4 nhóm sở thích liên kết trực tiếp với bảng the_so_thichs & so_thich_du_khachs
            danhMucSoThich: {
                thienNhien: { danhSach: [] },
                vanHoa: { danhSach: [] },
                amThuc: { danhSach: [] },
                ngoaiTroi: { danhSach: [] }
            }
        };
    },
    computed: {
        diemTuongThich() {
            let tongSao = 0;
            let soLuong = 0;
            Object.values(this.danhMucSoThich).forEach(nhom => {
                nhom.danhSach.forEach(muc => {
                    tongSao += muc.mucDoUuTien;
                    soLuong++;
                });
            });
            if (soLuong === 0) return '0.0';
            const trungBinh = tongSao / (soLuong * 5);
            return (trungBinh * 100).toFixed(1);
        },
        anhXemTruocHienTai() {
            if (this.anhXemTruocTam) return this.anhXemTruocTam;
            if (this.yeuCauXoaAnhDaiDien) return '';
            return this.hoSo.anhDaiDien || '';
        },
        trangThaiDoiTacChuan() {
            const raw = String(this.hoSoDoiTac?.trang_thai_duyet || '').toLowerCase();
            if (raw === 'da_duyet' || raw === 'daduyet') return 'da_duyet';
            if (raw === 'cho_bo_sung' || raw === 'can_bo_sung' || raw === 'chobosung') return 'cho_bo_sung';
            if (raw === 'tu_choi' || raw === 'tuchoi') return 'tu_choi';
            return 'cho_duyet';
        },
        badgeTrangThaiDoiTac() {
            const st = this.trangThaiDoiTacChuan;
            if (st === 'da_duyet') return { text: 'Đã phê duyệt Đối tác', cls: 'bg-success text-white' };
            if (st === 'cho_bo_sung') return { text: 'Cần bổ sung hồ sơ', cls: 'bg-warning text-dark' };
            if (st === 'tu_choi') return { text: 'Bị từ chối', cls: 'bg-danger text-white' };
            return { text: 'Đang chờ Admin duyệt', cls: 'bg-info text-dark' };
        },
        styleBannerDoiTac() {
            const st = this.trangThaiDoiTacChuan;
            if (st === 'da_duyet') return { background: '#F0FDF4', borderColor: '#BBF7D0' };
            if (st === 'cho_bo_sung' || st === 'tu_choi') return { background: '#FFFBEB', borderColor: '#FDE68A' };
            return { background: '#F0F9FF', borderColor: '#BAE6FD' };
        }
    },
    beforeUnmount() {
        if (this.anhXemTruocTam && this.anhXemTruocTam.startsWith('blob:')) {
            URL.revokeObjectURL(this.anhXemTruocTam);
        }
    },
    mounted() {
        if (window.bootstrap && this.$refs.hopThoaiSuaHoSoRef) {
            this.doiTuongModal = new window.bootstrap.Modal(this.$refs.hopThoaiSuaHoSoRef);
        }
        if (window.bootstrap && this.$refs.hopThoaiDangKyDoiTacRef) {
            this.doiTuongModalDoiTac = new window.bootstrap.Modal(this.$refs.hopThoaiDangKyDoiTacRef);
        }
        this.taiDuLieuSoThich();
        this.taiTrangThaiDoiTac();
    },
    methods: {
        taiDuLieuSoThich() {
            api.get('/api/khach-hang/so-thich/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        const duLieu = res.data.data;
                        if (duLieu.stats) {
                            this.thongKe = duLieu.stats;
                        }
                        if (duLieu.last_updated) {
                            this.thoiGianCapNhatCuoi = duLieu.last_updated;
                        }
                        const nguoiDung = duLieu.user;
                        if (nguoiDung) {
                            this.hoSo.ho_va_ten = nguoiDung.ho_va_ten || '';
                            this.hoSo.email = nguoiDung.email || '';
                            this.hoSo.so_dien_thoai = nguoiDung.so_dien_thoai || 'Chưa cập nhật';
                            this.hoSo.ngay_sinh = nguoiDung.ngay_sinh ? String(nguoiDung.ngay_sinh).slice(0, 10) : '';
                            this.hoSo.dia_chi = nguoiDung.dia_chi || 'Chưa cập nhật';
                            this.hoSo.anhDaiDien = nguoiDung.anh_dai_dien || '';
                            this.hoSo.muc_tieu = nguoiDung.muc_tieu || nguoiDung.gioi_thieu || this.hoSo.muc_tieu || '';
                            const tongTour = Number(duLieu.stats?.dat_tour_count || 0);
                            this.hoSo.hang_thanh_vien = nguoiDung.hang_thanh_vien || (tongTour >= 5 ? 'Thành viên VIP' : tongTour >= 1 ? 'Thành viên Thân thiết' : 'Thành viên Mới');
                        }

                        // Map real DB tags (ma_the 1..10) into the 4 UI categories
                        const danhSachThe = duLieu.tags || [];
                        const chuyenThanhMuc = the => ({
                            maThe: the.ma_the,
                            ten: the.ten_the,
                            moTaPhu: the.mo_ta || 'Sở thích du lịch cá nhân hóa',
                            mucDoUuTien: Number(the.muc_do_uu_tien || 3)
                        });

                        const theThienNhien = danhSachThe.filter(the => the.nhom_the === 'thien_nhien');
                        const theVanHoa = danhSachThe.filter(the => the.nhom_the === 'van_hoa' && !the.ten_the.toLowerCase().includes('ẩm thực'));
                        const theAmThuc = danhSachThe.filter(the => the.ten_the.toLowerCase().includes('ẩm thực') || the.ten_the.toLowerCase().includes('cafe') || the.ten_the.toLowerCase().includes('đêm'));
                        const dsIdDaDung = new Set([...theThienNhien, ...theVanHoa, ...theAmThuc].map(the => the.ma_the));
                        const theNgoaiTroi = danhSachThe.filter(the => !dsIdDaDung.has(the.ma_the));

                        this.danhMucSoThich = {
                            thienNhien: { danhSach: theThienNhien.map(chuyenThanhMuc) },
                            vanHoa: { danhSach: theVanHoa.map(chuyenThanhMuc) },
                            amThuc: { danhSach: theAmThuc.map(chuyenThanhMuc) },
                            ngoaiTroi: { danhSach: theNgoaiTroi.map(chuyenThanhMuc) }
                        };
                    }
                })
                .catch(() => {});
        },
        datMucDoUuTien(muc, soSao) {
            muc.mucDoUuTien = soSao;
        },
        moModalChiTietHoSo() {
            this.cheDoChinhSua = false;
            if (this.doiTuongModal) {
                this.doiTuongModal.show();
            } else {
                const phanTuModal = document.getElementById('modalEditProfile');
                if (phanTuModal && window.bootstrap) {
                    window.bootstrap.Modal.getOrCreateInstance(phanTuModal).show();
                }
            }
        },
        dinhDangNgaySinh(ngay) {
            if (!ngay) return 'Chưa cập nhật';
            const chuoi = String(ngay).slice(0, 10);
            const parts = chuoi.split('-');
            if (parts.length === 3) {
                return `${parts[2]}/${parts[1]}/${parts[0]}`;
            }
            return chuoi;
        },
        chonTepAnhDaiDien() {
            if (this.$refs.inputAnhDaiDien) {
                this.$refs.inputAnhDaiDien.click();
            }
        },
        xuLyChonTepAnh(event) {
            const file = event?.target?.files?.[0];
            if (!file) return;

            const dinhDangHopLe = ['image/jpeg', 'image/png', 'image/webp'];
            const kichThuocToiDa = 2 * 1024 * 1024; // 2MB

            if (!dinhDangHopLe.includes(file.type)) {
                if (this.$toast) {
                    this.$toast.warning('Ảnh đại diện chỉ hỗ trợ định dạng JPG, PNG hoặc WEBP!');
                }
                event.target.value = '';
                return;
            }
            if (file.size > kichThuocToiDa) {
                const dungLuongMb = (file.size / (1024 * 1024)).toFixed(2);
                if (this.$toast) {
                    this.$toast.warning(`Ảnh dung lượng ${dungLuongMb}MB vượt quá giới hạn tối đa 2MB! Vui lòng chọn ảnh nhẹ hơn.`);
                }
                event.target.value = '';
                return;
            }

            if (this.anhXemTruocTam && this.anhXemTruocTam.startsWith('blob:')) {
                URL.revokeObjectURL(this.anhXemTruocTam);
            }
            this.tepAnhDaiDienMoi = file;
            this.anhXemTruocTam = URL.createObjectURL(file);
            this.yeuCauXoaAnhDaiDien = false;
        },
        xoaAnhDaiDienTam() {
            if (this.anhXemTruocTam && this.anhXemTruocTam.startsWith('blob:')) {
                URL.revokeObjectURL(this.anhXemTruocTam);
            }
            this.tepAnhDaiDienMoi = null;
            this.anhXemTruocTam = '';
            this.yeuCauXoaAnhDaiDien = true;
            if (this.$refs.inputAnhDaiDien) {
                this.$refs.inputAnhDaiDien.value = '';
            }
        },
        batCheDoChinhSua() {
            if (this.anhXemTruocTam && this.anhXemTruocTam.startsWith('blob:')) {
                URL.revokeObjectURL(this.anhXemTruocTam);
            }
            this.tepAnhDaiDienMoi = null;
            this.anhXemTruocTam = '';
            this.yeuCauXoaAnhDaiDien = false;
            this.bieuMauSua = {
                ho_va_ten: this.hoSo.ho_va_ten,
                email: this.hoSo.email,
                so_dien_thoai: this.hoSo.so_dien_thoai === 'Chưa cập nhật' ? '' : this.hoSo.so_dien_thoai,
                ngay_sinh: this.hoSo.ngay_sinh ? String(this.hoSo.ngay_sinh).slice(0, 10) : '',
                dia_chi: this.hoSo.dia_chi === 'Chưa cập nhật' ? '' : this.hoSo.dia_chi,
                muc_tieu: this.hoSo.muc_tieu
            };
            this.cheDoChinhSua = true;
        },
        moModalSuaHoSo() {
            this.batCheDoChinhSua();
            if (this.doiTuongModal) {
                this.doiTuongModal.show();
            } else {
                const phanTuModal = document.getElementById('modalEditProfile');
                if (phanTuModal && window.bootstrap) {
                    window.bootstrap.Modal.getOrCreateInstance(phanTuModal).show();
                }
            }
        },
        luuHoSoCaNhan() {
            const hoTen = (this.bieuMauSua.ho_va_ten || '').trim();
            const email = (this.bieuMauSua.email || '').trim();
            if (!hoTen) {
                if (this.$toast) this.$toast.warning('Họ và tên không được để trống!');
                return;
            }
            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                if (this.$toast) this.$toast.warning('Vui lòng nhập địa chỉ email hợp lệ!');
                return;
            }

            const formData = new FormData();
            formData.append('ho_va_ten', hoTen);
            formData.append('email', email);
            formData.append('so_dien_thoai', (this.bieuMauSua.so_dien_thoai || '').trim());
            formData.append('ngay_sinh', (this.bieuMauSua.ngay_sinh || '').trim());
            formData.append('dia_chi', (this.bieuMauSua.dia_chi || '').trim());
            if (this.tepAnhDaiDienMoi) {
                formData.append('file_anh_dai_dien', this.tepAnhDaiDienMoi);
            } else if (this.yeuCauXoaAnhDaiDien) {
                formData.append('xoa_anh_dai_dien', '1');
            }

            this.dangLuuHoSo = true;
            api.post('/api/khach-hang/ho-so/update', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            }).then(res => {
                if (res.data.status) {
                    const updated = res.data.data || {};
                    this.hoSo.ho_va_ten = updated.ho_va_ten || hoTen;
                    this.hoSo.email = updated.email || email;
                    this.hoSo.so_dien_thoai = updated.so_dien_thoai || 'Chưa cập nhật';
                    this.hoSo.ngay_sinh = updated.ngay_sinh ? String(updated.ngay_sinh).slice(0, 10) : '';
                    this.hoSo.dia_chi = updated.dia_chi || 'Chưa cập nhật';
                    this.hoSo.anhDaiDien = updated.anh_dai_dien || '';
                    this.hoSo.muc_tieu = this.bieuMauSua.muc_tieu;

                    // Đồng bộ cache localStorage và thông báo HeaderClient cập nhật avatar/tên ngay lập tức
                    try {
                        const cached = JSON.parse(localStorage.getItem('nguoi_dung') || '{}') || {};
                        const nextCached = {
                            ...cached,
                            ho_va_ten: this.hoSo.ho_va_ten,
                            email: this.hoSo.email,
                            so_dien_thoai: updated.so_dien_thoai || '',
                            ngay_sinh: this.hoSo.ngay_sinh,
                            dia_chi: updated.dia_chi || '',
                            anh_dai_dien: this.hoSo.anhDaiDien,
                            muc_tieu: this.hoSo.muc_tieu
                        };
                        localStorage.setItem('nguoi_dung', JSON.stringify(nextCached));
                        window.dispatchEvent(new CustomEvent('smarttrip-profile-updated', { detail: nextCached }));
                    } catch (e) {}

                    if (this.$toast) this.$toast.success(res.data.message || 'Đã cập nhật thông tin cá nhân thành công!');
                    if (this.doiTuongModal) {
                        this.doiTuongModal.hide();
                    }
                    this.cheDoChinhSua = false;
                } else {
                    if (this.$toast) this.$toast.error(res.data.message || 'Lỗi cập nhật hồ sơ');
                }
            }).catch(err => {
                const msg = err?.response?.data?.message || 'Không thể kết nối máy chủ!';
                if (this.$toast) this.$toast.error(msg);
            }).finally(() => {
                this.dangLuuHoSo = false;
            });
        },
        khoiPhucMacDinh() {
            Object.values(this.danhMucSoThich).forEach(nhom => {
                nhom.danhSach.forEach(muc => {
                    muc.mucDoUuTien = 3;
                });
            });
            if (this.$toast) {
                this.$toast.info('Đã đưa các trọng số sở thích về mức trung bình (3 sao). Nhấn Lưu để áp dụng!');
            }
        },
        huanLuyenLaiAi() {
            this.luuSoThich('AI đã nạp lại ma trận sở thích và cập nhật mô hình đề xuất cá nhân!');
        },
        taiTrangThaiDoiTac() {
            api.get('/api/khach-hang/dang-ky-doi-tac/trang-thai')
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hoSoDoiTac = res.data.data || null;
                    }
                })
                .catch(() => {});
        },
        moModalDangKyDoiTac() {
            this.tepGiayPhepDoiTac = null;
            const cur = this.hoSoDoiTac;
            this.bieuMauDoiTac = {
                ten_cong_ty: cur?.ten_cong_ty || '',
                ma_so_thue: cur?.ma_so_thue || '',
                email_lien_he: cur?.email_lien_he || this.hoSo.email || '',
                so_dien_thoai: cur?.so_dien_thoai || (this.hoSo.so_dien_thoai !== 'Chưa cập nhật' ? this.hoSo.so_dien_thoai : ''),
                dia_chi: cur?.dia_chi || (this.hoSo.dia_chi !== 'Chưa cập nhật' ? this.hoSo.dia_chi : ''),
                ngan_hang_ten: cur?.ngan_hang_ten || 'MB Bank',
                ngan_hang_so_tk: cur?.ngan_hang_so_tk || '',
                ngan_hang_chu_tk: cur?.ngan_hang_chu_tk || '',
                ngan_hang_chi_nhanh: cur?.ngan_hang_chi_nhanh || 'Chi nhánh Đà Nẵng',
                gioi_thieu: cur?.gioi_thieu || ''
            };
            if (!this.doiTuongModalDoiTac && window.bootstrap && this.$refs.hopThoaiDangKyDoiTacRef) {
                this.doiTuongModalDoiTac = new window.bootstrap.Modal(this.$refs.hopThoaiDangKyDoiTacRef);
            }
            if (this.doiTuongModalDoiTac) {
                this.doiTuongModalDoiTac.show();
            }
        },
        chonTepGiayPhep(e) {
            const file = e.target.files?.[0];
            if (!file) {
                this.tepGiayPhepDoiTac = null;
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                if (this.$toast) this.$toast.warning('File giấy phép kinh doanh không được vượt quá 5MB.');
                e.target.value = '';
                this.tepGiayPhepDoiTac = null;
                return;
            }
            this.tepGiayPhepDoiTac = file;
        },
        guiHoSoDoiTac() {
            const f = this.bieuMauDoiTac;
            if (!f.ten_cong_ty.trim() || !f.ma_so_thue.trim() || !f.email_lien_he.trim() || !f.so_dien_thoai.trim() || !f.dia_chi.trim()) {
                if (this.$toast) this.$toast.warning('Vui lòng điền đầy đủ các trường bắt buộc (*).');
                return;
            }

            this.dangGuiDoiTac = true;
            const formData = new FormData();
            Object.entries(f).forEach(([k, v]) => {
                if (v !== null && v !== undefined && String(v).trim() !== '') {
                    formData.append(k, String(v).trim());
                }
            });
            if (this.tepGiayPhepDoiTac) {
                formData.append('giay_phep_kinh_doanh', this.tepGiayPhepDoiTac);
            }

            api.post('/api/khach-hang/dang-ky-doi-tac/gui-duyet', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })
                .then(res => {
                    if (res.data && res.data.status) {
                        this.hoSoDoiTac = res.data.data || this.hoSoDoiTac;
                        if (this.$toast) this.$toast.success(res.data.message || 'Gửi hồ sơ đăng ký đối tác thành công!');
                        if (this.doiTuongModalDoiTac) this.doiTuongModalDoiTac.hide();
                    } else {
                        if (this.$toast) this.$toast.error(res.data?.message || 'Không thể gửi hồ sơ đối tác.');
                    }
                })
                .catch(err => {
                    const errors = err?.response?.data?.errors;
                    const firstErr = errors ? Object.values(errors).flat()[0] : null;
                    const msg = firstErr || err?.response?.data?.message || 'Lỗi kết nối máy chủ khi gửi hồ sơ!';
                    if (this.$toast) this.$toast.error(msg);
                })
                .finally(() => {
                    this.dangGuiDoiTac = false;
                });
        },
        luuSoThich(thongBaoTuyChinh = null) {
            this.dangLuu = true;

            const danhSachUuTien = [];
            Object.values(this.danhMucSoThich).forEach(nhom => {
                nhom.danhSach.forEach(muc => {
                    danhSachUuTien.push({
                        ma_the: muc.maThe,
                        muc_do_uu_tien: muc.mucDoUuTien
                    });
                });
            });

            api.post('/api/khach-hang/so-thich/luu', { preferences: danhSachUuTien })
                .then(res => {
                    const hienTai = new Date();
                    this.thoiGianCapNhatCuoi = `Hôm nay, ${hienTai.getHours().toString().padStart(2, '0')}:${hienTai.getMinutes().toString().padStart(2, '0')}`;
                    if (res.data.status) {
                        if (this.$toast) {
                            this.$toast.success(thongBaoTuyChinh || res.data.message || 'Đã lưu cập nhật ma trận sở thích thành công!');
                        }
                    } else {
                        if (this.$toast) this.$toast.error(res.data.message || 'Lưu sở thích thất bại.');
                    }
                })
                .catch(() => {
                    if (this.$toast) this.$toast.error('Lỗi kết nối máy chủ!');
                })
                .finally(() => {
                    this.dangLuu = false;
                });
        }
    }
};
</script>

<style scoped>
.ho-so-so-thich-page {
    color: #17324D;
}

.ho-so-so-thich-page .card {
    border: 1px solid #D2E5EE !important;
    box-shadow: 0 4px 18px rgba(23, 50, 77, 0.05) !important;
}

.ho-so-so-thich-page .text-dark { color: #17324D !important; }
.ho-so-so-thich-page .text-secondary { color: #3C5972 !important; }
.ho-so-so-thich-page .text-muted { color: #5F7A91 !important; }
.ho-so-so-thich-page .text-primary { color: #126782 !important; }
.ho-so-so-thich-page .profile-meta-row .text-danger { color: #126782 !important; }
.ho-so-so-thich-page .border-top { border-color: #D2E5EE !important; }
.ho-so-so-thich-page .btn-secondary {
    background-color: #F5FAFC;
    border-color: #D2E5EE;
    color: #17324D;
}
.ho-so-so-thich-page .btn-secondary:hover {
    background-color: #D2E5EE;
    color: #17324D;
}
.ho-so-so-thich-page .form-control {
    border-color: #D2E5EE;
    color: #17324D;
}
.ho-so-so-thich-page .form-control:focus {
    border-color: #126782;
    box-shadow: 0 0 0 0.2rem rgba(18, 103, 130, 0.16);
}
.btn-partner-register {
    background: linear-gradient(135deg, #126782, #17BEBB);
    color: #FFFFFF;
    border: none;
    transition: all 0.2s ease;
}
.btn-partner-register:hover {
    filter: brightness(1.06);
    color: #FFFFFF;
    transform: translateY(-1px);
}

/* ==========================================================================
   1. USER PROFILE HEADER
   ========================================================================== */
.profile-header-card {
    border: 1px solid #D2E5EE;
}

.profile-avatar-wrapper {
    width: 96px;
    height: 96px;
}

.profile-avatar-img {
    width: 96px;
    height: 96px;
    border: 3px solid #17BEBB;
    box-shadow: 0 4px 16px rgba(18, 103, 130, 0.24);
}

.verified-badge-icon {
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    border: 2px solid #FFFFFF;
    box-shadow: 0 2px 6px rgba(23, 50, 77, 0.18);
}

.badge-explorer-pill {
    background: #FFB454;
    color: #17324D;
    font-size: 11.5px;
    font-weight: 700;
    padding: 4px 12px;
    border-radius: 20px;
    display: inline-flex;
    align-items: center;
}

.meta-dot {
    color: #D2E5EE;
}

.profile-bio-text {
    line-height: 1.5;
    max-width: 680px;
}

.btn-edit-profile {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #17324D;
    font-size: 13px;
    transition: all 0.2s ease;
}

.btn-edit-profile:hover {
    background: #FFFFFF;
    border-color: #126782;
    color: #126782;
}

.btn-create-trip {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    font-size: 13px;
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.28);
    transition: all 0.25s ease;
}

.btn-create-trip:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(23, 50, 77, 0.35);
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
}

/* Stats mini grid */
.profile-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
}

.stat-mini-card {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    transition: all 0.25s ease;
}

.stat-mini-card:hover {
    background: #FFFFFF;
    border-color: #17BEBB;
    box-shadow: 0 6px 16px rgba(18, 103, 130, 0.08);
    transform: translateY(-2px);
}

.stat-mini-icon {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
}

.icon-pink { background: rgba(18, 103, 130, 0.12); color: #126782; }
.icon-purple { background: rgba(23, 50, 77, 0.1); color: #17324D; }
.icon-cyan { background: rgba(23, 190, 187, 0.16); color: #126782; }
.icon-rose { background: #FFB454; color: #17324D; }

.text-pink { color: #126782 !important; }
.text-purple { color: #17324D !important; }
.text-cyan { color: #126782 !important; }
.text-rose { color: #17324D !important; }

.stat-mini-val {
    font-size: 22px;
    font-weight: 800;
    color: #17324D;
    line-height: 1.1;
}

.stat-mini-label {
    font-size: 12px;
    font-weight: 700;
    color: #3C5972;
    margin-bottom: 2px;
}

.stat-mini-sub {
    font-size: 11px;
    font-weight: 600;
}

/* ==========================================================================
   2. NAV TAB PILLS BAR
   ========================================================================== */
.btn-tab-pill {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    color: #3C5972;
    transition: all 0.2s ease;
}

.btn-tab-pill:hover {
    background: #F5FAFC;
    border-color: #17BEBB;
    color: #17324D;
}

.btn-tab-pill.active {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border-color: #126782;
    color: #FFFFFF;
    box-shadow: 0 4px 14px rgba(18, 103, 130, 0.28);
}

/* ==========================================================================
   3. ALGO BANNER
   ========================================================================== */
.algo-banner-card {
    background: #F5FAFC;
    border: 1px solid #D2E5EE !important;
}

.algo-icon-circle {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
}

.badge-algo-ver {
    background: #FFB454;
    color: #17324D;
    font-size: 10.5px;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 6px;
    letter-spacing: 0.5px;
}

.algo-desc-text {
    line-height: 1.6;
}

.algo-desc-text code {
    background: rgba(18, 103, 130, 0.1);
    color: #126782;
    padding: 2px 6px;
    border-radius: 4px;
}

.btn-reset-algo {
    background: #FFFFFF;
    border: 1px solid #D2E5EE;
    color: #17324D;
    transition: all 0.2s ease;
}

.btn-reset-algo:hover {
    background: #FFFFFF;
    border-color: #126782;
    color: #126782;
}

/* ==========================================================================
   4. PREFERENCE GROUP CARDS
   ========================================================================== */
.pref-group-card {
    border: 1px solid #D2E5EE;
}

.cat-icon-circle {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
}

.badge-pref-tag {
    font-size: 10.5px;
    font-weight: 800;
    padding: 4px 10px;
    border-radius: 20px;
    letter-spacing: 0.6px;
}

.tag-pink { background: #F5FAFC; color: #126782; border: 1px solid #D2E5EE; }
.tag-purple { background: rgba(23, 50, 77, 0.08); color: #17324D; border: 1px solid #D2E5EE; }
.tag-rose { background: #FFB454; color: #17324D; }
.tag-cyan { background: rgba(23, 190, 187, 0.16); color: #126782; border: 1px solid rgba(23, 190, 187, 0.45); }

.cat-desc-text {
    line-height: 1.5;
}

/* Row items */
.pref-item-row {
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    transition: all 0.2s ease;
}

.pref-item-row:hover {
    background: #FFFFFF;
    border-color: #17BEBB;
    box-shadow: 0 4px 12px rgba(18, 103, 130, 0.08);
}

.item-name {
    font-size: 13px;
    line-height: 1.25;
}

.item-sub {
    font-size: 11px;
}

/* Stars */
.star-rating-box i {
    transition: transform 0.15s ease;
}

.star-rating-box i:hover {
    transform: scale(1.2);
}

.cursor-pointer {
    cursor: pointer;
}

.star-pink { color: #FFB454; }
.star-purple { color: #FFB454; }
.star-rose { color: #FFB454; }
.star-cyan { color: #FFB454; }
.star-empty { color: #D2E5EE; }

/* ==========================================================================
   5. BOTTOM ACTION BAR
   ========================================================================== */
.bottom-action-bar {
    border: 1px solid #D2E5EE;
}

.bot-icon-circle {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #F5FAFC;
    border: 1px solid #D2E5EE;
    color: #126782;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
}

.btn-retrain-ai {
    background: #17324D;
    color: #F5FAFC;
    border: none;
    transition: all 0.2s ease;
}

.btn-retrain-ai:hover {
    background: #126782;
    color: #FFFFFF;
}

.btn-save-pref {
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border: none;
    box-shadow: 0 6px 18px rgba(18, 103, 130, 0.28);
    transition: all 0.25s ease;
}

.btn-save-pref:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(23, 50, 77, 0.35);
    background: linear-gradient(135deg, #17324D 0%, #126782 100%);
}

.smaller {
    font-size: 0.8rem;
}

/* ==========================================================================
   RESPONSIVE
   ========================================================================== */
@media (max-width: 991.98px) {
    .profile-stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 575.98px) {
    .profile-stats-grid {
        grid-template-columns: 1fr;
    }
    .profile-avatar-wrapper {
        margin: 0 auto;
    }
}
</style>
