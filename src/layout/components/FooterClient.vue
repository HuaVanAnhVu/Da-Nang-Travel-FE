<template>
    <footer class="client-footer">
        <div class="footer-container">
            <div class="row g-4 py-4 footer-top-divider">
                <!-- Brand Info -->
                <div class="col-lg-4 col-md-6">
                    <div class="d-flex align-items-center gap-2 mb-2">
                        <div class="footer-logo-box">
                            <i class="bx bx-paper-plane text-white"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 fw-bold footer-brand-name">Da Nang <span class="footer-brand-gold">SmartTrip</span></h6>
                            <small class="footer-brand-sub fw-semibold">Hệ Thống Tối Ưu Hóa Tuyến Điểm Du Lịch Đa Mục Tiêu</small>
                        </div>
                    </div>
                    <p class="footer-desc small mt-2 mb-3 pe-lg-4">
                        Nền tảng hỗ trợ lập kế hoạch du lịch cá nhân hóa tại Đà Nẵng ứng dụng thuật toán di truyền (GA) và ma trận khoảng cách OpenFreeMap, giúp du khách tối ưu thời gian di chuyển và ngân sách.
                    </p>
                    <div class="d-flex gap-2">
                        <a href="https://www.facebook.com/danangfantasticity" target="_blank" rel="noopener noreferrer" class="social-circle-btn" title="Facebook Du lịch Đà Nẵng"><i class="bx bxl-facebook"></i></a>
                        <a href="https://www.instagram.com/danang_fantasticity" target="_blank" rel="noopener noreferrer" class="social-circle-btn" title="Instagram Du lịch Đà Nẵng"><i class="bx bxl-instagram"></i></a>
                        <a href="https://www.tiktok.com/@danangfantasticity" target="_blank" rel="noopener noreferrer" class="social-circle-btn" title="TikTok Du lịch Đà Nẵng"><i class="bx bxl-tiktok"></i></a>
                        <a href="https://www.youtube.com/@DanangFantastiCity" target="_blank" rel="noopener noreferrer" class="social-circle-btn" title="YouTube Du lịch Đà Nẵng"><i class="bx bxl-youtube"></i></a>
                    </div>
                </div>

                <!-- Column 1: Lập Kế Hoạch AI & Bản Đồ -->
                <div class="col-lg-3 col-md-3 col-6">
                    <h6 class="footer-col-title mb-3">Khám Phá &amp; Lập Kế Hoạch AI</h6>
                    <ul class="list-unstyled footer-link-list mb-0 small">
                        <li><router-link to="/client/kham-pha-dia-diem">Khám Phá Địa Điểm OpenFreeMap</router-link></li>
                        <li><router-link to="/client/chi-tiet-danh-gia">Chi Tiết &amp; Đánh Giá</router-link></li>
                        <li><router-link to="/client/danh-muc-tour">Danh Mục Tour &amp; So Sánh</router-link></li>
                        <li><router-link to="/client/ai-travel-planner">AI Travel Planner</router-link></li>
                        <li><router-link to="/client/lich-trinh-toi-uu">Lịch Trình Tối Ưu</router-link></li>
                        <li><router-link to="/client/lich-su-ke-hoach">Lịch Sử Kế Hoạch</router-link></li>
                    </ul>
                </div>

                <!-- Column 2: Trải Nghiệm & Cá Nhân -->
                <div class="col-lg-2 col-md-3 col-6">
                    <h6 class="footer-col-title mb-3">Trải Nghiệm &amp; Cá Nhân</h6>
                    <ul class="list-unstyled footer-link-list mb-0 small">
                        <li><router-link to="/client/don-dat-thanh-toan">Đơn Đặt &amp; Thanh Toán</router-link></li>
                        <li><router-link to="/client/diem-den-yeu-thich">Điểm Đến Yêu Thích</router-link></li>
                        <li><router-link to="/client/quan-ly-don-dat-tour">Quản Lý Đơn Đặt Tour</router-link></li>
                        <li><router-link to="/client/bao-cao-su-co">Báo Cáo Sự Cố</router-link></li>
                        <li><router-link to="/client/ho-so-so-thich">Hồ Sơ &amp; Sở Thích</router-link></li>
                        <li><router-link to="/client/bao-mat-tai-khoan">Bảo Mật Tài Khoản</router-link></li>
                    </ul>
                </div>

                <!-- Column 3: Hỗ Trợ 24/7 -->
                <div class="col-lg-3 col-md-12">
                    <h6 class="footer-col-title mb-3">Trung Tâm Hỗ Trợ Khách Hàng</h6>
                    <div class="support-hotline-box p-3 rounded-3 mb-3">
                        <div class="d-flex align-items-center gap-3">
                            <div class="hotline-icon-circle">
                                <i class="bx bx-headphone fs-4"></i>
                            </div>
                            <div>
                                <small class="hotline-label d-block">Hotline Đà Nẵng 24/7</small>
                                <a href="tel:02363650111" class="fw-bold hotline-number fs-5 text-decoration-none">0236 3650 111</a>
                            </div>
                        </div>
                    </div>
                    <router-link to="/client/bao-cao-su-co" class="btn btn-coastal-gold btn-sm w-100 rounded-pill">
                        <i class="bx bx-error-alt me-1"></i> Báo Cáo Sự Cố &amp; Góp Ý
                    </router-link>
                </div>
            </div>

            <!-- Bottom Copyright -->
            <div class="d-flex flex-wrap align-items-center justify-content-between py-3 small footer-bottom-bar">
                <div>
                    © 2026 <strong>Da Nang Smart Trip Planner</strong>. Tối ưu hóa hành trình du lịch thông minh.
                </div>
                <div class="d-flex align-items-center gap-3 mt-2 mt-md-0">
                    <span><i class="bx bx-shield-check footer-shield-icon me-1"></i>Bản đồ OpenFreeMap GIS</span>
                    <span class="footer-sep">·</span>
                    <span class="footer-version fw-bold">v3.5 Optimizer</span>
                </div>
            </div>
        </div>
    </footer>
</template>

<script>
export default {
    name: 'FooterClient'
};
</script>

<style scoped>
.client-footer {
    background: linear-gradient(180deg, #17324D 0%, #10253A 100%);
    border-top: 3px solid #17BEBB;
    color: #F5FAFC;
    margin-top: auto;
    font-size: 0.82rem;
}

.footer-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 24px;
}

.footer-top-divider {
    border-bottom: 1px solid rgba(245, 250, 252, 0.14);
}

.footer-logo-box {
    width: 34px;
    height: 34px;
    background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    box-shadow: 0 3px 10px rgba(23, 190, 187, 0.3);
}

.footer-brand-name {
    color: #F5FAFC;
}

.footer-brand-gold {
    color: #FFB454;
}

.footer-brand-sub {
    color: #17BEBB;
    font-size: 0.76rem;
}

.footer-desc {
    color: rgba(245, 250, 252, 0.76);
    line-height: 1.55;
}

.footer-col-title {
    font-size: 0.85rem;
    font-weight: 700;
    color: #FFFFFF;
}

.footer-link-list li {
    margin-bottom: 8px;
}

.footer-link-list a {
    color: rgba(245, 250, 252, 0.74);
    text-decoration: none;
    transition: color 0.15s;
}

.footer-link-list a:hover {
    color: #17BEBB;
    text-decoration: underline;
}

.social-circle-btn {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background-color: rgba(18, 103, 130, 0.48);
    border: 1px solid rgba(23, 190, 187, 0.35);
    color: #F5FAFC;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    transition: all 0.2s;
}

.social-circle-btn:hover {
    background-color: #FFB454;
    border-color: #FFB454;
    color: #17324D;
    transform: translateY(-2px);
}

.support-hotline-box {
    background-color: rgba(18, 103, 130, 0.32);
    border: 1px solid rgba(23, 190, 187, 0.35);
}

.hotline-icon-circle {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background-color: #FFB454;
    color: #17324D;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.hotline-label {
    color: rgba(245, 250, 252, 0.78);
}

.hotline-number {
    color: #FFB454;
}

.hotline-number:hover {
    color: #17BEBB;
}

.footer-bottom-bar {
    color: rgba(245, 250, 252, 0.74);
}

.footer-shield-icon {
    color: #17BEBB;
}

.footer-sep {
    color: rgba(245, 250, 252, 0.4);
}

.footer-version {
    color: #FFB454;
}
</style>
