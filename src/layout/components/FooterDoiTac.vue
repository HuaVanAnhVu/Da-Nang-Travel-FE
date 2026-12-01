<template>
    <footer class="doitac-footer">
        <div class="footer-inner">
            <div class="footer-left">
                <span class="status-dot-black"></span>
                <span class="sync-info-text">
                    Đồng bộ thực thi dữ liệu đối tác: <strong>{{ dinhDangSo(soTour) }} tour</strong> • <strong>{{ dinhDangSo(soVeXuat) }} vé xuất</strong> • Hóa đơn điện tử e-Invoice tự động kích hoạt
                </span>
            </div>
            <div class="footer-right">
                <span class="security-badge">
                    <i class="bx bx-shield-quarter text-pure-black me-1"></i> Đối soát PCI-DSS Bảo mật
                </span>
                <span class="link-divider">|</span>
                <span class="time-stamp">
                    <i class="bx bx-time-five me-1"></i> Cập nhật lúc: <strong>{{ thoiGianHienTai }}</strong>
                </span>
            </div>
        </div>
    </footer>
</template>

<script>
import api from '@/axios';

export default {
    name: 'FooterDoiTac',
    data() {
        return {
            thoiGianHienTai: '',
            boDemThoiGian: null,
            soTour: 0,
            soVeXuat: 0
        }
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
            api.get('/api/doi-tac/thong-ke/chan-trang')
                .then((res) => {
                    if (res.data && res.data.status == 1 && res.data.data) {
                        this.soTour = Number(res.data.data.so_tour || 0);
                        this.soVeXuat = Number(res.data.data.so_ve_xuat || 0);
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
}
</script>

<style scoped>
.doitac-footer {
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

.status-dot-black {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: #14B8A6;
    box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.22);
    display: inline-block;
    flex-shrink: 0;
}

.sync-info-text strong {
    color: #1F2937;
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
    color: #1F2937;
    font-weight: 500;
}

.text-pure-black {
    color: #0F766E !important;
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
    color: #1F2937;
    font-family: monospace;
    font-size: 0.8rem;
    margin-left: 2px;
}

@media (max-width: 767.98px) {
    .doitac-footer {
        padding: 12px 14px;
    }
    .footer-inner {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }
}
</style>
