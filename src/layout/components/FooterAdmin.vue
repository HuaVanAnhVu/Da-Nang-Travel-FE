<template>
    <footer class="admin-footer">
        <div class="footer-inner">
            <div class="footer-left">
                <span class="status-dot-pure-black"></span>
                <span class="sync-info-text">
                    SmartTrip AI Admin Portal TP. Đà Nẵng: <strong>{{ dinhDangSo(soDoiTac) }} Đối tác</strong> • <strong>{{ dinhDangSo(soTourHoatDong) }} Tour hoạt động</strong> • <strong>{{ dinhDangSo(soKhachHang) }} Khách hàng</strong> • WAF Shield Active
                </span>
            </div>
            <div class="footer-right">
                <span class="security-badge">
                    <i class="bx bx-shield-quarter text-pure-black me-1"></i> An Ninh Mạng Quốc Gia &amp; GDPR
                </span>
                <span class="link-divider">|</span>
                <span class="time-stamp">
                    <i class="bx bx-time-five me-1"></i> Hệ thống vận hành: <strong>{{ thoiGianHienTai }}</strong>
                </span>
            </div>
        </div>
    </footer>
</template>

<script>
import api from '@/axios';

export default {
    name: 'FooterAdmin',
    data() {
        return {
            thoiGianHienTai: '',
            boDemThoiGian: null,
            soDoiTac: 0,
            soTourHoatDong: 0,
            soKhachHang: 0
        };
    },
    mounted() {
        this.capNhatThoiGian();
        this.boDemThoiGian = setInterval(this.capNhatThoiGian, 1000);
        this.taiSoLieuChanTrang();
    },
    beforeUnmount() {
        if (this.boDemThoiGian) {
            clearInterval(this.boDemThoiGian);
        }
    },
    methods: {
        dinhDangSo(so) {
            return Number(so || 0).toLocaleString('vi-VN');
        },
        taiSoLieuChanTrang() {
            api.get('/api/admin/thong-ke/chan-trang')
                .then((res) => {
                    if (res.data && res.data.status == 1 && res.data.data) {
                        this.soDoiTac = Number(res.data.data.so_doi_tac || 0);
                        this.soTourHoatDong = Number(res.data.data.so_tour_hoat_dong || 0);
                        this.soKhachHang = Number(res.data.data.so_khach_hang || 0);
                    }
                })
                .catch(() => {});
        },
        capNhatThoiGian() {
            const hienTai = new Date();
            const gio = String(hienTai.getHours()).padStart(2, '0');
            const phut = String(hienTai.getMinutes()).padStart(2, '0');
            const giay = String(hienTai.getSeconds()).padStart(2, '0');
            this.thoiGianHienTai = `${gio}:${phut}:${giay}`;
        }
    }
};
</script>

<style scoped>
.admin-footer {
    background-color: #FFFFFF;
    border-top: 1px solid #E2E8F0;
    padding: 12px 24px;
    font-size: 0.75rem;
    color: #64748B;
    margin-top: auto;
}

.footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
}

.footer-left {
    display: flex;
    align-items: center;
    gap: 8px;
}

.status-dot-pure-black {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #17BEBB;
    box-shadow: 0 0 0 3px rgba(23, 190, 187, 0.22);
    display: inline-block;
    flex-shrink: 0;
}

.sync-info-text strong {
    color: #172B4D;
}

.footer-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.security-badge {
    display: flex;
    align-items: center;
    color: #64748B;
    font-weight: 500;
}

.text-pure-black {
    color: #126782 !important;
}

.link-divider {
    color: #E2E8F0;
}

.time-stamp {
    color: #64748B;
    display: flex;
    align-items: center;
}

.time-stamp strong {
    color: #172B4D;
    font-family: monospace;
    font-size: 0.8rem;
    margin-left: 2px;
}

@media (max-width: 767.98px) {
    .admin-footer {
        padding: 12px 14px;
    }
    .footer-inner {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }
}
</style>
