<template>
    <div class="giao-dich-thanh-toan-page min-vh-100 py-4 px-3 d-flex align-items-center justify-content-center">
        <div class="payment-card card border-0 rounded-4 shadow-lg overflow-hidden w-100" style="max-width: 560px;">
            <!-- Header -->
            <div class="payment-header text-white text-center px-4 py-4">
                <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2" style="background: rgba(255,255,255,0.16); font-size: 0.78rem; font-weight: 700;">
                    <i class="bx bx-qr-scan"></i>
                    <span>CỔNG GIAO DỊCH CHUYỂN KHOẢN VIETQR 24/7</span>
                </div>
                <h1 class="h5 fw-bold mb-1">Quét Mã QR Để Thanh Toán Đơn Đặt Tour</h1>
                <div class="small opacity-90" v-if="maHoaDon || maDonHang">
                    Hóa đơn: <strong class="font-monospace">#{{ maHoaDon || maDonHang }}</strong>
                    <span v-if="tenTour"> • Tour: <strong>{{ tenTour }}</strong></span>
                </div>
                <div class="small opacity-90 mt-1" v-if="tenDoiTac">
                    Đơn vị thụ hưởng: <strong>{{ tenDoiTac }}</strong>
                </div>
            </div>

            <div class="card-body p-4 text-center bg-white">
                <div v-if="!soTien || soTien <= 0 || daHetHan" class="py-5 text-muted">
                    <i class="bx fs-1 d-block mb-2" :class="daHetHan ? 'bx-time-five text-danger' : 'bx-error-circle text-warning'"></i>
                    <div class="fw-bold text-dark mb-1">
                        {{ daHetHan ? 'Phiên giao dịch tạm thời đã hết hạn (5 phút)' : 'Không tìm thấy phiên giao dịch hợp lệ' }}
                    </div>
                    <p class="small mb-3">
                        {{ daHetHan
                            ? 'Trang thanh toán QR chỉ tồn tại tạm thời trong vòng 5 phút. Vui lòng kiểm tra trạng thái đơn đặt hoặc đặt lại.'
                            : 'Trang này chỉ mở tạm thời khi bạn xác nhận đặt tour và chọn thanh toán Banking.' }}
                    </p>
                    <div class="d-flex justify-content-center gap-2 flex-wrap">
                        <router-link to="/client/quan-ly-don-dat-tour" class="btn btn-primary rounded-pill px-4 fw-bold small">
                            Quản Lý Đơn Đặt Tour
                        </router-link>
                        <router-link to="/client/danh-muc-tour" class="btn btn-light border rounded-pill px-4 fw-semibold small">
                            Danh Mục Tour
                        </router-link>
                    </div>
                </div>

                <template v-else>
                    <!-- Đồng hồ đếm ngược 5 phút -->
                    <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border" :class="soGiayConLai <= 60 ? 'bg-danger-subtle text-danger border-danger-subtle' : 'bg-warning-subtle text-dark border-warning-subtle'">
                        <i class="bx bx-timer fs-5"></i>
                        <span class="small fw-semibold">Phiên giao dịch tồn tại trong:</span>
                        <strong class="font-monospace fs-6">{{ thoiGianDemNguoc }}</strong>
                    </div>

                    <!-- 1. Mã QR nằm ở trên, căn giữa (amount & addInfo nhúng trực tiếp trong mã QR) -->
                    <div class="qr-frame mx-auto mb-4 p-3 rounded-4 border bg-light d-block shadow-sm" style="max-width: 320px;">
                        <img
                            :src="urlQrThanhToan"
                            alt="Mã QR Thanh Toán VietQR"
                            class="img-fluid rounded-3"
                            style="max-width: 290px; width: 100%; height: auto;"
                        />
                    </div>

                    <!-- 2. Các nguồn / phương thức quét mã được chấp nhận -->
                    <div class="accepted-sources-box text-start p-3 rounded-4 border bg-white mb-4">
                        <div class="text-center fw-bold text-dark small text-uppercase mb-3" style="letter-spacing: 0.4px;">
                            <i class="bx bx-check-shield text-teal me-1"></i>Chấp Nhận Quét Mã Từ Các Ứng Dụng
                        </div>
                        <div class="row g-2 text-center">
                            <div class="col-6 col-sm-3">
                                <div class="source-pill p-2 rounded-3 border bg-light h-100 d-flex flex-column align-items-center justify-content-center">
                                    <i class="bx bxs-bank fs-4 text-primary mb-1"></i>
                                    <span class="fw-bold text-dark" style="font-size: 0.74rem;">Ngân hàng VietQR</span>
                                    <small class="text-muted" style="font-size: 0.65rem;">MB, VCB, BIDV, TCB...</small>
                                </div>
                            </div>
                            <div class="col-6 col-sm-3">
                                <div class="source-pill p-2 rounded-3 border bg-light h-100 d-flex flex-column align-items-center justify-content-center">
                                    <i class="bx bx-wallet fs-4 text-danger mb-1"></i>
                                    <span class="fw-bold text-dark" style="font-size: 0.74rem;">Ví MoMo</span>
                                    <small class="text-muted" style="font-size: 0.65rem;">Quét QR đa năng</small>
                                </div>
                            </div>
                            <div class="col-6 col-sm-3">
                                <div class="source-pill p-2 rounded-3 border bg-light h-100 d-flex flex-column align-items-center justify-content-center">
                                    <i class="bx bx-qr fs-4 text-info mb-1"></i>
                                    <span class="fw-bold text-dark" style="font-size: 0.74rem;">VNPay QR</span>
                                    <small class="text-muted" style="font-size: 0.65rem;">40+ ngân hàng</small>
                                </div>
                            </div>
                            <div class="col-6 col-sm-3">
                                <div class="source-pill p-2 rounded-3 border bg-light h-100 d-flex flex-column align-items-center justify-content-center">
                                    <i class="bx bx-credit-card-front fs-4 text-success mb-1"></i>
                                    <span class="fw-bold text-dark" style="font-size: 0.74rem;">ZaloPay</span>
                                    <small class="text-muted" style="font-size: 0.65rem;">Thanh toán tức thì</small>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 4. Ghi chú tự động từ hệ thống ngân hàng -->
                    <div class="p-3 rounded-4 border bg-light text-center">
                        <div class="small fw-semibold text-dark mb-1">
                            <i class="bx bx-loader-alt bx-spin text-teal me-1"></i>
                            Đang chờ ngân hàng tự động ghi nhận giao dịch của bạn...
                        </div>
                        <div class="text-muted" style="font-size: 0.76rem;">
                            Sau khi bạn quét mã và hoàn tất chuyển khoản, ngân hàng sẽ tự động ghi nhận thanh toán và thông báo đã được gửi đến <strong>{{ tenDoiTac }}</strong> để xác nhận đơn.
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>

<script>
import api from '@/axios';

const BANK_ALIAS_MAP = [
    { code: 'VCB', keys: ['VIETCOMBANK', 'VCB', 'NGOAI THUONG'] },
    { code: 'TCB', keys: ['TECHCOMBANK', 'TCB', 'KY THUONG'] },
    { code: 'BIDV', keys: ['BIDV', 'DAU TU VA PHAT TRIEN'] },
    { code: 'ICB', keys: ['VIETINBANK', 'VIETIN', 'ICB', 'CONG THUONG'] },
    { code: 'ACB', keys: ['ACB', 'A CHAU'] },
    { code: 'MB', keys: ['MBBANK', 'MB BANK', 'QUAN DOI', 'MB'] },
    { code: 'VPB', keys: ['VPBANK', 'VPB', 'VIET NAM THINH VUONG'] },
    { code: 'TPB', keys: ['TPBANK', 'TPB', 'TIEN PHONG'] },
    { code: 'STB', keys: ['SACOMBANK', 'STB', 'SAI GON THUONG TIN'] },
    { code: 'VBA', keys: ['AGRIBANK', 'VBA', 'NONG NGHIEP'] },
    { code: 'VIB', keys: ['VIB', 'QUOC TE'] },
    { code: 'HDB', keys: ['HDBANK', 'HDB', 'PHAT TRIEN TP HCM'] },
    { code: 'OCB', keys: ['OCB', 'PHUONG DONG'] },
    { code: 'SHB', keys: ['SHB', 'SAI GON HA NOI'] },
    { code: 'MSB', keys: ['MSB', 'MARITIME', 'HANG HAI'] },
    { code: 'LPB', keys: ['LPBANK', 'LIENVIET', 'LPB', 'LOC PHAT'] },
    { code: 'SEAB', keys: ['SEABANK', 'SEAB', 'DONG NAM A'] },
    { code: 'EIB', keys: ['EXIMBANK', 'EIB', 'XUAT NHAP KHAU'] },
    { code: 'NAB', keys: ['NAMABANK', 'NAM A', 'NAB'] },
    { code: 'BAB', keys: ['BACABANK', 'BAC A', 'BAB'] },
    { code: 'BVB', keys: ['BAOVIET', 'BVB'] },
    { code: 'CAKE', keys: ['CAKE'] },
    { code: 'UBANK', keys: ['UBANK'] },
    { code: 'TIMO', keys: ['TIMO'] },
    { code: 'ABB', keys: ['ABBANK', 'AN BINH', 'ABB'] },
    { code: 'SGB', keys: ['SAIGONBANK', 'SGB'] },
    { code: 'NVB', keys: ['NCB', 'QUOC DAN', 'NVB'] },
    { code: 'KLB', keys: ['KIENLONGBANK', 'KIEN LONG', 'KLB'] },
    { code: 'VAB', keys: ['VIETABANK', 'VIET A', 'VAB'] },
    { code: 'PGB', keys: ['PGBANK', 'PGB'] },
    { code: 'VCCB', keys: ['BVBANK', 'VIETCAPITAL', 'BAN VIET', 'VCCB'] },
];

export default {
    name: 'GiaoDichThanhToanComponent',
    data() {
        return {
            daHetHan: false,
            soGiayConLai: 300,
            boDemNguoc: null,
            thongTinDb: null,
        };
    },
    mounted() {
        this.khoiTaoPhienTamThoi();
        this.taiThongTinQrMoiNhat();
    },
    beforeUnmount() {
        if (this.boDemNguoc) {
            clearInterval(this.boDemNguoc);
            this.boDemNguoc = null;
        }
    },
    computed: {
        maDonHang() {
            return this.$route.query.ma_dat_tour || this.$route.query.ma_don_hang || '';
        },
        maHoaDon() {
            return (this.thongTinDb && this.thongTinDb.ma_hoa_don) || this.$route.query.ma_hoa_don || this.$route.query.ma_dat_tour || this.$route.query.ma_don_hang || '';
        },
        tenKhachHang() {
            return this.$route.query.customer || 'Khach hang';
        },
        soTien() {
            const raw = (this.thongTinDb && this.thongTinDb.thanh_tien) ? this.thongTinDb.thanh_tien : (this.$route.query.amount || 0);
            const val = Number(raw);
            return isNaN(val) ? 0 : Math.round(val);
        },
        tenDoiTac() {
            return (this.thongTinDb && this.thongTinDb.ten_doi_tac) || this.$route.query.partner || 'Đối tác SmartTrip';
        },
        tenTour() {
            return (this.thongTinDb && this.thongTinDb.tour_name) || this.$route.query.tour_name || '';
        },
        thoiGianDemNguoc() {
            const phut = Math.floor(Math.max(0, this.soGiayConLai) / 60);
            const giay = Math.max(0, this.soGiayConLai) % 60;
            return `${String(phut).padStart(2, '0')}:${String(giay).padStart(2, '0')}`;
        },
        tenNganHangRaw() {
            return (this.thongTinDb && this.thongTinDb.ngan_hang_ten) || this.$route.query.bank_name || 'MB';
        },
        maNganHangQr() {
            const normalized = String(this.tenNganHangRaw || '')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd')
                .replace(/Đ/g, 'D')
                .toUpperCase()
                .trim();
            if (!normalized) return 'MB';
            for (const entry of BANK_ALIAS_MAP) {
                if (entry.keys.some(k => normalized === k || normalized.includes(k))) {
                    return entry.code;
                }
            }
            const directCode = normalized.replace(/[^A-Z0-9]/g, '');
            return directCode && directCode.length <= 12 ? directCode : 'MB';
        },
        soTaiKhoanQr() {
            const raw = (this.thongTinDb && this.thongTinDb.ngan_hang_so_tk) || this.$route.query.bank_account || '';
            const cleaned = String(raw).replace(/[\s-]+/g, '');
            return cleaned || '0762841204';
        },
        noiDungHienThi() {
            const phanTour = this.tenTour ? ` - Tour ${this.tenTour}` : '';
            return `Thanh toán cho đối tác ${this.tenDoiTac}${phanTour} - Hóa đơn ${this.maHoaDon}`;
        },
        noiDungChuyenKhoanQr() {
            const boDau = (s) => String(s || '')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd')
                .replace(/Đ/g, 'D')
                .trim();
            const doiTacKhongDau = boDau(this.tenDoiTac);
            const tourKhongDau = boDau(this.tenTour);
            const phanTour = tourKhongDau ? ` - Tour ${tourKhongDau}` : '';
            return `Thanh toan cho doi tac ${doiTacKhongDau}${phanTour} - Hoa don ${this.maHoaDon}`;
        },
        urlQrThanhToan() {
            const addInfo = encodeURIComponent(this.noiDungChuyenKhoanQr);
            return `https://img.vietqr.io/image/${this.maNganHangQr}-${this.soTaiKhoanQr}-compact.png?amount=${this.soTien}&addInfo=${addInfo}`;
        }
    },
    methods: {
        taiThongTinQrMoiNhat() {
            if (!this.maDonHang && !this.maHoaDon) return;
            api.get('/api/khach-hang/dat-tour/thong-tin-qr', {
                params: {
                    ma_dat_tour: this.maDonHang,
                    ma_hoa_don: this.maHoaDon,
                }
            }).then(res => {
                if (res.data && res.data.status == 1 && res.data.data) {
                    this.thongTinDb = res.data.data;
                }
            }).catch(() => {});
        },
        khoiTaoPhienTamThoi() {
            const storageKey = this.maDonHang ? `smarttrip_qr_tx_${this.maDonHang}` : '';
            let expiresAt = Number(this.$route.query.exp || 0);

            if (storageKey) {
                try {
                    const raw = localStorage.getItem(storageKey);
                    if (raw) {
                        const parsed = JSON.parse(raw);
                        if (parsed && parsed.expiresAt) {
                            expiresAt = Number(parsed.expiresAt);
                        }
                    } else {
                        this.daHetHan = true;
                        this.soGiayConLai = 0;
                        return;
                    }
                } catch (e) {}
            } else {
                this.daHetHan = true;
                this.soGiayConLai = 0;
                return;
            }

            if (!expiresAt || expiresAt <= Date.now()) {
                this.daHetHan = true;
                this.soGiayConLai = 0;
                if (storageKey) {
                    try { localStorage.removeItem(storageKey); } catch (e) {}
                }
                return;
            }

            const capNhatDemNguoc = () => {
                const conLai = Math.ceil((expiresAt - Date.now()) / 1000);
                if (conLai <= 0) {
                    this.soGiayConLai = 0;
                    this.daHetHan = true;
                    if (this.boDemNguoc) {
                        clearInterval(this.boDemNguoc);
                        this.boDemNguoc = null;
                    }
                    if (storageKey) {
                        try { localStorage.removeItem(storageKey); } catch (e) {}
                    }
                } else {
                    this.soGiayConLai = conLai;
                }
            };

            capNhatDemNguoc();
            this.boDemNguoc = setInterval(capNhatDemNguoc, 1000);
        },
        dinhDangVnd(giaTri) {
            if (!giaTri) return '0 đ';
            return new Intl.NumberFormat('vi-VN').format(giaTri) + ' đ';
        },
        saoChepNoiDung() {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(this.noiDungChuyenKhoanQr).catch(() => {});
            }
            if (this.$toast) {
                this.$toast.success('Đã sao chép nội dung chuyển khoản!');
            }
        }
    }
};
</script>

<style scoped>
.giao-dich-thanh-toan-page {
    background: linear-gradient(135deg, #F0F6F9 0%, #E2F2F6 100%);
    color: #17324D;
}

.payment-header {
    background: linear-gradient(135deg, #17324D 0%, #126782 55%, #17BEBB 100%);
}

.text-teal {
    color: #126782 !important;
}
</style>
