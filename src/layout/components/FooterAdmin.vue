<template>
    <footer class="admin-footer">
        <div class="footer-inner">
            <div class="footer-left">
                <span class="status-dot-pure-black"></span>
                <span class="sync-info-text">
                    SmartTrip AI Admin Portal TP. Đà Nẵng: <strong>856 Đối tác</strong> • <strong>1.240 Tour hoạt động</strong> • WAF Shield Active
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
export default {
    name: 'FooterAdmin',
    data() {
        return {
            thoiGianHienTai: '14:32:05',
            boDemThoiGian: null
        };
    },
    mounted() {
        this.capNhatThoiGian();
        this.boDemThoiGian = setInterval(this.capNhatThoiGian, 1000);
    },
    beforeUnmount() {
        if (this.boDemThoiGian) {
            clearInterval(this.boDemThoiGian);
        }
    },
    methods: {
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
