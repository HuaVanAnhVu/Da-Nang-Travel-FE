<template>
    <div class="geo-search-container">
        <div class="geo-search-input-wrap">
            <span class="geo-search-icon">
                <i class="bx bx-map-pin"></i>
            </span>
            <input
                v-model="tuKhoa"
                type="text"
                autocomplete="off"
                aria-label="Tìm địa chỉ trên bản đồ"
                :placeholder="placeholder"
                @keydown.esc="ketQua = []"
                @blur="xuLyMatFocus"
            />
            <button
                v-if="tuKhoa"
                type="button"
                class="geo-clear-btn"
                @click="xoaTimKiem"
                title="Xóa tìm kiếm"
            >
                ×
            </button>
            <div v-if="dangTai" class="geo-spinner" title="Đang tìm kiếm..."></div>
        </div>

        <div v-if="thongBaoLoi" class="geo-search-status error">
            <i class="bx bx-error-circle me-1"></i> {{ thongBaoLoi }}
        </div>

        <ul v-if="ketQua.length" class="geo-search-results">
            <li
                v-for="(muc, chiSo) in ketQua"
                :key="chiSo"
                class="geo-result-item"
            >
                <button
                    type="button"
                    class="geo-result-btn"
                    @click="chonDiaChi(muc)"
                >
                    <span class="geo-result-icon">
                        <i class="bx bxs-map-pin"></i>
                    </span>
                    <div class="geo-result-info">
                        <div class="geo-result-title">{{ muc.label }}</div>
                        <div class="geo-result-meta">
                            <span v-if="muc.housenumber" class="badge-house">
                                Số: {{ muc.housenumber }}
                            </span>
                            <span v-if="muc.street" class="badge-street">
                                Đường: {{ muc.street }}
                            </span>
                            <span v-if="!muc.housenumber && !muc.street" class="text-muted font-11">
                                Vị trí địa danh / tuyến đường
                            </span>
                        </div>
                    </div>
                </button>
            </li>
            <li class="geo-credit-item">
                <small class="geo-credit">
                    Dữ liệu định vị bởi
                    <a href="https://www.geoapify.com/" target="_blank" rel="noopener noreferrer">Geoapify</a>
                </small>
            </li>
        </ul>
    </div>
</template>

<script>
import api from '../../../axios';

export default {
    name: 'GeoapifySearchComponent',
    props: {
        modelValue: {
            type: String,
            default: ''
        },
        placeholder: {
            type: String,
            default: 'Tìm số nhà, đường, địa chỉ (Geoapify)...'
        }
    },
    emits: ['select', 'update:modelValue', 'clear'],
    data() {
        return {
            tuKhoa: '',
            ketQua: [],
            dangTai: false,
            thongBaoLoi: '',
            boHenGio: null,
            phienBanYeuCau: 0,
            boQuaLanTheoDoiKe: false
        };
    },
    watch: {
        modelValue: {
            immediate: true,
            handler(giaTriMoi) {
                if (giaTriMoi !== this.tuKhoa) {
                    this.boQuaLanTheoDoiKe = true;
                    this.tuKhoa = giaTriMoi || '';
                }
            }
        },
        tuKhoa(giaTri) {
            this.$emit('update:modelValue', giaTri);

            if (this.boQuaLanTheoDoiKe) {
                this.boQuaLanTheoDoiKe = false;
                return;
            }

            clearTimeout(this.boHenGio);
            this.phienBanYeuCau++;

            const phienBan = this.phienBanYeuCau;
            const vanBan = giaTri.trim();

            this.ketQua = [];
            this.thongBaoLoi = '';
            this.dangTai = false;

            // Chỉ tìm khi nhập ít nhất 3 ký tự
            if (vanBan.length < 3) return;

            // Đợi người dùng ngừng gõ 450ms để tối ưu hóa lượt gọi API
            this.boHenGio = setTimeout(async () => {
                this.dangTai = true;

                try {
                    const phanHoi = await api.get('/api/geoapify/goi-y', {
                        params: { q: vanBan }
                    });

                    // Bỏ qua phản hồi của truy vấn cũ
                    if (phienBan !== this.phienBanYeuCau) return;

                    if (!phanHoi.data?.success) {
                        throw new Error(phanHoi.data?.message || 'API trả về lỗi');
                    }

                    this.ketQua = phanHoi.data.data || [];
                } catch (loi) {
                    if (phienBan !== this.phienBanYeuCau) return;
                    this.thongBaoLoi = loi.response?.data?.message || loi.message || 'Không thể tìm kiếm địa chỉ lúc này.';
                } finally {
                    if (phienBan === this.phienBanYeuCau) {
                        this.dangTai = false;
                    }
                }
            }, 450);
        }
    },
    beforeUnmount() {
        clearTimeout(this.boHenGio);
        this.phienBanYeuCau++;
    },
    methods: {
        chonDiaChi(muc) {
            clearTimeout(this.boHenGio);
            this.phienBanYeuCau++;

            this.boQuaLanTheoDoiKe = true;
            this.tuKhoa = muc.label;

            this.ketQua = [];
            this.dangTai = false;
            this.thongBaoLoi = '';

            this.$emit('update:modelValue', muc.label);
            this.$emit('select', muc);
        },
        xoaTimKiem() {
            this.tuKhoa = '';
            this.ketQua = [];
            this.thongBaoLoi = '';
            this.dangTai = false;
            this.$emit('update:modelValue', '');
            this.$emit('clear');
        },
        xuLyMatFocus() {
            setTimeout(() => {
                this.ketQua = [];
            }, 250);
        }
    }
};
</script>

<style scoped>
.geo-search-container {
    position: relative;
    flex: 1 1 250px;
    min-width: 220px;
    z-index: 1050;
}

.geo-search-input-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #f8fbfb;
    border: 1px solid #14869b;
    border-radius: 9px;
    padding: 0 12px;
    height: 38px;
    transition: all 0.2s ease;
    box-shadow: 0 1px 3px rgba(18, 103, 130, 0.08);
}

.geo-search-input-wrap:focus-within {
    background: #ffffff;
    border-color: #0f766e;
    box-shadow: 0 0 0 3px rgba(20, 134, 155, 0.18);
}

.geo-search-icon {
    font-size: 15px;
    color: #14869b;
    display: flex;
    align-items: center;
}

.geo-search-input-wrap input {
    border: none;
    outline: none;
    background: transparent;
    width: 100%;
    min-width: 0;
    font-size: 12px;
    color: #17324d;
}

.geo-search-input-wrap input::placeholder {
    color: #64748b;
}

.geo-clear-btn {
    border: none;
    background: #e2e8f0;
    color: #64748b;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 13px;
    cursor: pointer;
    line-height: 1;
    padding: 0;
    transition: 0.15s;
    flex-shrink: 0;
}

.geo-clear-btn:hover {
    background: #cbd5e1;
    color: #1e293b;
}

.geo-spinner {
    width: 15px;
    height: 15px;
    border: 2px solid rgba(20, 134, 155, 0.25);
    border-top-color: #14869b;
    border-radius: 50%;
    animation: geo-spin 0.6s linear infinite;
    flex-shrink: 0;
}

@keyframes geo-spin {
    to { transform: rotate(360deg); }
}

.geo-search-status {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    padding: 6px 12px;
    border-radius: 8px;
    background: #fff;
    border: 1px solid #fee2e2;
    color: #dc2626;
    font-size: 11px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    z-index: 1100;
}

.geo-search-results {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    z-index: 1200;
    list-style: none;
    padding: 6px;
    margin: 0;
    background: #ffffff;
    border: 1px solid #dce8eb;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(23, 50, 77, 0.15);
    max-height: 280px;
    overflow-y: auto;
}

.geo-result-item {
    margin-bottom: 2px;
}

.geo-result-btn {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    width: 100%;
    padding: 8px 10px;
    border: none;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    text-align: left;
    transition: background 0.15s ease;
}

.geo-result-btn:hover {
    background: #f0fdfa;
}

.geo-result-icon {
    color: #0f766e;
    font-size: 16px;
    margin-top: 2px;
    flex-shrink: 0;
}

.geo-result-info {
    flex: 1;
    min-width: 0;
}

.geo-result-title {
    font-size: 12px;
    font-weight: 600;
    color: #17324d;
    line-height: 1.35;
    word-break: break-word;
}

.geo-result-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 3px;
    flex-wrap: wrap;
}

.badge-house {
    font-size: 10px;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 4px;
    background: #dcfce7;
    color: #166534;
}

.badge-street {
    font-size: 10px;
    color: #0369a1;
    background: #e0f2fe;
    padding: 1px 6px;
    border-radius: 4px;
}

.geo-credit-item {
    border-top: 1px dashed #e2e8f0;
    margin-top: 4px;
    padding-top: 4px;
    text-align: right;
    padding-right: 8px;
}

.geo-credit {
    font-size: 10px;
    color: #94a3b8;
}

.geo-credit a {
    color: #14869b;
    text-decoration: none;
    font-weight: 600;
}

.geo-credit a:hover {
    text-decoration: underline;
}
</style>
