<template>
    <div class="partner-danh-gia-container">
        <!-- Banner Title -->
        <div class="card border-0 shadow-sm rounded-4 mb-4 page-banner-card">
            <div class="card-body p-4">
                <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <div>
                        <div class="d-flex align-items-center gap-2 mb-2">
                            <span class="badge bg-emerald-primary text-white px-3 py-1 rounded-pill font-11 fw-bold">
                                CHẤT LƯỢNG DỊCH VỤ & CSAT
                            </span>
                            <span class="text-muted small">/ Đánh giá từ du khách</span>
                        </div>
                        <h3 class="fw-bold text-dark mb-1">Quản Lý Đánh Giá & Phản Hồi Trải Nghiệm</h3>
                        <p class="text-muted small mb-0">
                            Theo dõi mức độ hài lòng của khách hàng, lắng nghe phản hồi và gửi thư cảm ơn hoặc giải đáp thắc mắc sau tour.
                        </p>
                    </div>

                    <!-- Top Action Buttons -->
                    <div class="d-flex align-items-center gap-2 flex-wrap">
                        <button class="btn btn-outline-secondary bg-white rounded-pill px-3 py-2 font-12 fw-semibold shadow-xs d-flex align-items-center gap-2" :disabled="dangXuatFile" @click="xuatDanhSach">
                            <span v-if="dangXuatFile" class="spinner-border spinner-border-sm text-emerald" role="status" aria-hidden="true"></span>
                            <i v-else class="bx bx-download font-16 text-emerald"></i>
                            <span>{{ dangXuatFile ? 'Đang Xuất File...' : 'Xuất Danh Sách Đánh Giá' }}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Rating Overview Metrics (Dynamic from Database) -->
        <div class="row g-4 mb-4">
            <div class="col-md-4">
                <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100 text-center d-flex flex-column justify-content-center">
                    <h1 class="display-4 fw-bold text-dark mb-1">{{ diemTrungBinh }}</h1>
                    <div class="text-star fs-5 mb-2">
                        <i class="bx bxs-star" v-for="s in Math.round(diemTrungBinh)" :key="'star-' + s"></i>
                    </div>
                    <p class="text-muted small mb-0">Dựa trên <strong>{{ tongDanhGia }} lượt đánh giá</strong> đã xác thực sau chuyến đi</p>
                    <div class="mt-3">
                        <span class="badge badge-status-approved px-3 py-1 rounded-pill fw-bold">{{ tyLeHaiLong }}% Khách Hài Lòng</span>
                    </div>
                </div>
            </div>
            <div class="col-md-8">
                <div class="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
                    <h6 class="fw-bold text-dark mb-3">Phân Bổ Xếp Hạng Sao</h6>
                    <div class="d-flex flex-column gap-2">
                        <!-- 5 sao -->
                        <div class="d-flex align-items-center gap-3">
                            <span class="small text-muted" style="width: 50px;">5 sao</span>
                            <div class="progress flex-grow-1" style="height: 8px;">
                                <div class="progress-bar bg-emerald" :style="{ width: phanTram5Sao + '%' }"></div>
                            </div>
                            <span class="small fw-bold text-dark" style="width: 45px;">{{ phanTram5Sao }}%</span>
                        </div>
                        <!-- 4 sao -->
                        <div class="d-flex align-items-center gap-3">
                            <span class="small text-muted" style="width: 50px;">4 sao</span>
                            <div class="progress flex-grow-1" style="height: 8px;">
                                <div class="progress-bar bg-teal-accent" :style="{ width: phanTram4Sao + '%' }"></div>
                            </div>
                            <span class="small fw-bold text-dark" style="width: 45px;">{{ phanTram4Sao }}%</span>
                        </div>
                        <!-- 3 sao -->
                        <div class="d-flex align-items-center gap-3">
                            <span class="small text-muted" style="width: 50px;">3 sao</span>
                            <div class="progress flex-grow-1" style="height: 8px;">
                                <div class="progress-bar bg-amber-bar" :style="{ width: phanTram3Sao + '%' }"></div>
                            </div>
                            <span class="small fw-bold text-dark" style="width: 45px;">{{ phanTram3Sao }}%</span>
                        </div>
                        <!-- 2 sao -->
                        <div class="d-flex align-items-center gap-3">
                            <span class="small text-muted" style="width: 50px;">2 sao</span>
                            <div class="progress flex-grow-1" style="height: 8px;">
                                <div class="progress-bar bg-secondary" :style="{ width: phanTram2Sao + '%' }"></div>
                            </div>
                            <span class="small fw-bold text-dark" style="width: 45px;">{{ phanTram2Sao }}%</span>
                        </div>
                        <!-- 1 sao -->
                        <div class="d-flex align-items-center gap-3">
                            <span class="small text-muted" style="width: 50px;">1 sao</span>
                            <div class="progress flex-grow-1" style="height: 8px;">
                                <div class="progress-bar bg-danger" :style="{ width: phanTram1Sao + '%' }"></div>
                            </div>
                            <span class="small fw-bold text-dark" style="width: 45px;">{{ phanTram1Sao }}%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Filter bar -->
        <div class="card border-0 shadow-sm rounded-4 mb-4 p-3 bg-white">
            <div class="d-flex flex-wrap gap-2">
                <button class="btn btn-sm rounded-pill" :class="locSoSao === '' ? 'btn-emerald-primary text-white' : 'btn-filter-neutral'" @click="locSoSao = ''">
                    Tất cả ({{ danhSachDanhGia.length }})
                </button>
                <button class="btn btn-sm rounded-pill" :class="locSoSao === '5' ? 'btn-emerald-primary text-white' : 'btn-filter-neutral'" @click="locSoSao = '5'">
                    5 Sao ({{ dem5Sao }})
                </button>
                <button class="btn btn-sm rounded-pill" :class="locSoSao === '4' ? 'btn-emerald-primary text-white' : 'btn-filter-neutral'" @click="locSoSao = '4'">
                    4 Sao ({{ dem4Sao }})
                </button>
                <button class="btn btn-sm rounded-pill" :class="locSoSao === '3' ? 'btn-emerald-primary text-white' : 'btn-filter-neutral'" @click="locSoSao = '3'">
                    3 Sao ({{ dem3Sao }})
                </button>
                <button class="btn btn-sm rounded-pill" :class="locSoSao === 'chua_phan_hoi' ? 'btn-emerald-primary text-white' : 'btn-filter-neutral'" @click="locSoSao = 'chua_phan_hoi'">
                    Chưa phản hồi ({{ demChuaPhanHoi }})
                </button>
            </div>
        </div>

        <!-- Reviews List -->
        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <div v-if="dangTai" class="text-center py-5">
                <div class="spinner-border text-emerald" role="status">
                    <span class="visually-hidden">Đang tải...</span>
                </div>
                <p class="text-muted mt-2 font-13">Đang tải danh sách đánh giá...</p>
            </div>

            <div v-else-if="danhSachDanhGiaDaLoc.length === 0" class="text-center py-5 text-muted">
                <i class="bx bx-message-rounded-x font-40 d-block mb-2 text-secondary"></i>
                <span class="font-14">Không tìm thấy đánh giá nào phù hợp với bộ lọc.</span>
            </div>

            <div v-else class="d-flex flex-column gap-4">
                <div class="p-3 rounded-4 bg-light review-card" v-for="danhGia in danhSachDanhGiaDaLoc" :key="danhGia.id">
                    <div class="d-flex align-items-center justify-content-between mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <div class="avatar-wrap position-relative">
                                <img 
                                    :src="danhGia.anh_dai_dien" 
                                    class="avatar-circle-sm rounded-circle object-fit-cover border shadow-2xs" 
                                    :alt="danhGia.khach"
                                    @error="$event.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(danhGia.khach) + '&background=0f766e&color=fff&size=100'"
                                />
                            </div>
                            <div>
                                <strong class="text-dark d-block font-13">{{ danhGia.khach }}</strong>
                                <small class="text-muted">Tour: <span class="text-emerald fw-semibold">{{ danhGia.tour }}</span></small>
                            </div>
                        </div>
                        <div class="text-end">
                            <div class="text-star">
                                <i class="bx bxs-star" v-for="sao in danhGia.sao" :key="sao"></i>
                            </div>
                            <small class="text-muted font-11">{{ danhGia.ngay }}</small>
                        </div>
                    </div>
                    <p class="text-dark small mb-3 fst-italic">"{{ danhGia.noi_dung }}"</p>
                    
                    <!-- Partner Reply Box if replied -->
                    <div class="p-2 bg-white rounded-3 small partner-reply-box mb-2" v-if="danhGia.phanHoi">
                        <strong class="text-emerald d-block"><i class="bx bx-reply me-1"></i>Phản hồi từ đối tác:</strong>
                        <span class="text-muted">{{ danhGia.phanHoi }}</span>
                    </div>

                    <div class="d-flex justify-content-end">
                        <button class="btn btn-outline-emerald btn-sm rounded-pill px-3" @click="moModalPhanHoi(danhGia)">
                            <i class="bx bx-comment-detail me-1"></i> {{ danhGia.phanHoi ? 'Sửa phản hồi' : 'Gửi lời cảm ơn / Phản hồi' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL: PHẢN HỒI ĐÁNH GIÁ (Bootstrap 5 via template ref) -->
        <div class="modal fade" id="modalPhanHoiDanhGia" tabindex="-1" aria-hidden="true" ref="modalPhanHoiRef">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header border-bottom p-3 px-4">
                        <div class="d-flex align-items-center gap-2">
                            <div class="avatar-circle-sm bg-emerald-primary text-white">
                                <i class="bx bx-comment-detail font-18"></i>
                            </div>
                            <div>
                                <h5 class="modal-title fw-bold text-dark font-16 mb-0">Phản Hồi Đánh Giá Của Khách Hàng</h5>
                                <small class="text-muted font-11">Nội dung phản hồi sẽ hiển thị công khai trên ứng dụng</small>
                            </div>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4 font-13" v-if="danhGiaDangChon">
                        <!-- Thông tin đánh giá tóm tắt -->
                        <div class="p-3 bg-light rounded-3 mb-3 border">
                            <div class="d-flex justify-content-between align-items-center mb-1">
                                <strong class="text-dark">{{ danhGiaDangChon.khach }}</strong>
                                <span class="text-star font-12">
                                    <i class="bx bxs-star" v-for="s in danhGiaDangChon.sao" :key="'mstar-' + s"></i>
                                </span>
                            </div>
                            <div class="text-muted font-11 mb-2">Tour: {{ danhGiaDangChon.tour }}</div>
                            <div class="text-secondary fst-italic font-12 bg-white p-2 rounded border">"{{ danhGiaDangChon.noi_dung }}"</div>
                        </div>

                        <!-- Form nhập phản hồi -->
                        <div class="mb-3">
                            <label class="fw-bold mb-1 text-dark">Nội Dung Phản Hồi Từ Đối Tác <span class="text-danger">*</span></label>
                            <textarea 
                                class="form-control rounded-3 font-13" 
                                rows="4" 
                                v-model="noiDungPhanHoi" 
                                placeholder="Gửi lời cảm ơn du khách hoặc giải đáp chi tiết trải nghiệm chuyến đi..."
                                maxlength="1000"
                            ></textarea>
                            <div class="d-flex justify-content-between text-muted font-11 mt-1">
                                <span>Tối đa 1000 ký tự</span>
                                <span>{{ (noiDungPhanHoi || '').length }}/1000</span>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer border-top p-3 px-4">
                        <button type="button" class="btn btn-light rounded-pill px-4 font-13" data-bs-dismiss="modal">Hủy bỏ</button>
                        <button type="button" class="btn btn-emerald-primary text-white rounded-pill px-4 font-13 fw-bold shadow-sm" :disabled="dangGuiPhanHoi" @click="guiPhanHoi">
                            <span v-if="dangGuiPhanHoi" class="spinner-border spinner-border-sm me-1" role="status"></span>
                            <span>{{ dangGuiPhanHoi ? 'Đang gửi...' : 'Gửi Phản Hồi' }}</span>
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
    name: 'DoiTacDanhGia',
    data() {
        return {
            dangTai: false,
            dangXuatFile: false,
            dangGuiPhanHoi: false,
            locSoSao: '',
            danhSachDanhGia: [],
            danhGiaDangChon: null,
            noiDungPhanHoi: '',
            doiTuongModalPhanHoi: null
        };
    },
    computed: {
        tongDanhGia() {
            return this.danhSachDanhGia.length;
        },
        diemTrungBinh() {
            if (!this.danhSachDanhGia.length) return 5.0;
            const tong = this.danhSachDanhGia.reduce((tichLuy, hienTai) => tichLuy + (Number(hienTai.sao) || 5), 0);
            return +(tong / this.danhSachDanhGia.length).toFixed(2);
        },
        tyLeHaiLong() {
            if (!this.danhSachDanhGia.length) return 100;
            const haiLong = this.danhSachDanhGia.filter(danhGia => (Number(danhGia.sao) || 5) >= 4).length;
            return Math.round((haiLong / this.danhSachDanhGia.length) * 100);
        },
        dem5Sao() {
            return this.danhSachDanhGia.filter(danhGia => Number(danhGia.sao) === 5).length;
        },
        dem4Sao() {
            return this.danhSachDanhGia.filter(danhGia => Number(danhGia.sao) === 4).length;
        },
        dem3Sao() {
            return this.danhSachDanhGia.filter(danhGia => Number(danhGia.sao) === 3).length;
        },
        dem2Sao() {
            return this.danhSachDanhGia.filter(danhGia => Number(danhGia.sao) === 2).length;
        },
        dem1Sao() {
            return this.danhSachDanhGia.filter(danhGia => Number(danhGia.sao) === 1).length;
        },
        demChuaPhanHoi() {
            return this.danhSachDanhGia.filter(danhGia => !danhGia.phanHoi).length;
        },
        phanTram5Sao() {
            return this.tongDanhGia ? Math.round((this.dem5Sao / this.tongDanhGia) * 100) : 0;
        },
        phanTram4Sao() {
            return this.tongDanhGia ? Math.round((this.dem4Sao / this.tongDanhGia) * 100) : 0;
        },
        phanTram3Sao() {
            return this.tongDanhGia ? Math.round((this.dem3Sao / this.tongDanhGia) * 100) : 0;
        },
        phanTram2Sao() {
            return this.tongDanhGia ? Math.round((this.dem2Sao / this.tongDanhGia) * 100) : 0;
        },
        phanTram1Sao() {
            return this.tongDanhGia ? Math.round((this.dem1Sao / this.tongDanhGia) * 100) : 0;
        },
        danhSachDanhGiaDaLoc() {
            if (this.locSoSao === '5') return this.danhSachDanhGia.filter(danhGia => Number(danhGia.sao) === 5);
            if (this.locSoSao === '4') return this.danhSachDanhGia.filter(danhGia => Number(danhGia.sao) === 4);
            if (this.locSoSao === '3') return this.danhSachDanhGia.filter(danhGia => Number(danhGia.sao) === 3);
            if (this.locSoSao === 'chua_phan_hoi') return this.danhSachDanhGia.filter(danhGia => !danhGia.phanHoi);
            return this.danhSachDanhGia;
        }
    },
    mounted() {
        this.taiDuLieu();
        if (window.bootstrap && this.$refs.modalPhanHoiRef) {
            this.doiTuongModalPhanHoi = new window.bootstrap.Modal(this.$refs.modalPhanHoiRef);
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
            api.get('/api/doi-tac/danh-gia/get-data')
                .then(res => {
                    if (res.data.status && res.data.data) {
                        this.danhSachDanhGia = res.data.data.map(muc => {
                            const tenKhach = muc.khach || muc.ten_khach || 'Du khách';
                            const cacTu = tenKhach.trim().split(' ');
                            const chuVietTat = cacTu.length >= 2 
                                ? (cacTu[0][0] + cacTu[cacTu.length - 1][0]).toUpperCase()
                                : tenKhach.substring(0, 2).toUpperCase();

                            const anhDaiDienThuc = muc.anh_dai_dien 
                                ? muc.anh_dai_dien 
                                : `https://ui-avatars.com/api/?name=${encodeURIComponent(tenKhach)}&background=0f766e&color=fff&size=100`;

                            return {
                                id: muc.id || muc.ma_danh_gia,
                                khach: tenKhach,
                                chuVietTat,
                                anh_dai_dien: anhDaiDienThuc,
                                tour: muc.tour || muc.ten_tour || 'Tour Khám Phá Đà Nẵng',
                                noi_dung: muc.noi_dung || 'Trải nghiệm rất tuyệt vời và đáng nhớ!',
                                sao: muc.sao || muc.so_sao || 5,
                                ngay: muc.ngay ? new Date(muc.ngay).toLocaleDateString('vi-VN') : 'Gần đây',
                                phanHoi: muc.phan_hoi || null
                            };
                        });
                    }
                })
                .catch(loi => {
                    console.error('Lỗi khi tải đánh giá:', loi);
                    this.hienThongBao('Lỗi máy chủ khi tải đánh giá!', 'error');
                })
                .finally(() => {
                    this.dangTai = false;
                });
        },

        moModalPhanHoi(danhGia) {
            this.danhGiaDangChon = danhGia;
            this.noiDungPhanHoi = danhGia.phanHoi || '';
            if (this.doiTuongModalPhanHoi) {
                this.doiTuongModalPhanHoi.show();
            } else if (window.bootstrap && this.$refs.modalPhanHoiRef) {
                this.doiTuongModalPhanHoi = new window.bootstrap.Modal(this.$refs.modalPhanHoiRef);
                this.doiTuongModalPhanHoi.show();
            }
        },

        guiPhanHoi() {
            if (!this.noiDungPhanHoi || !this.noiDungPhanHoi.trim()) {
                this.hienThongBao('Vui lòng nhập nội dung phản hồi!', 'warning');
                return;
            }

            this.dangGuiPhanHoi = true;
            api.post('/api/doi-tac/danh-gia/phan-hoi', {
                id: this.danhGiaDangChon.id,
                ma_danh_gia: this.danhGiaDangChon.id,
                phan_hoi: this.noiDungPhanHoi.trim()
            }).then(res => {
                if (res.data.status) {
                    this.hienThongBao(res.data.message || 'Đã gửi phản hồi đến du khách thành công!', 'success');
                    if (this.danhGiaDangChon) {
                        this.danhGiaDangChon.phanHoi = this.noiDungPhanHoi.trim();
                    }
                    if (this.doiTuongModalPhanHoi) {
                        this.doiTuongModalPhanHoi.hide();
                    }
                    this.taiDuLieu();
                } else {
                    this.hienThongBao(res.data.message || 'Lỗi khi gửi phản hồi!', 'error');
                }
            }).catch(loi => {
                console.error(loi);
                let thongBao = 'Có lỗi xảy ra khi gửi phản hồi!';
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
            }).finally(() => {
                this.dangGuiPhanHoi = false;
            });
        },

        xuatDanhSach() {
            this.dangXuatFile = true;
            try {
                const duLieu = this.danhSachDanhGiaDaLoc;
                if (!duLieu || duLieu.length === 0) {
                    this.hienThongBao('Không có dữ liệu đánh giá để xuất file!', 'warning');
                    this.dangXuatFile = false;
                    return;
                }

                const tieuDeCot = ['STT', 'Mã Đánh Giá', 'Du Khách', 'Tour', 'Số Sao', 'Nội Dung', 'Phản Hồi Đối Tác', 'Ngày Đánh Giá'];
                const cacDong = duLieu.map((muc, chiSo) => [
                    chiSo + 1,
                    muc.id,
                    `"${(muc.khach || '').replace(/"/g, '""')}"`,
                    `"${(muc.tour || '').replace(/"/g, '""')}"`,
                    muc.sao,
                    `"${(muc.noi_dung || '').replace(/"/g, '""')}"`,
                    `"${(muc.phanHoi || '').replace(/"/g, '""')}"`,
                    `"${(muc.ngay || '').replace(/"/g, '""')}"`
                ]);

                const noiDungCsv = '\uFEFF' + [tieuDeCot.join(','), ...cacDong.map(dong => dong.join(','))].join('\n');
                const tepTin = new Blob([noiDungCsv], { type: 'text/csv;charset=utf-8;' });
                const duongDan = window.URL.createObjectURL(tepTin);
                const theLienKet = document.createElement('a');
                theLienKet.setAttribute('href', duongDan);
                theLienKet.setAttribute('download', `danh_sach_danh_gia_${new Date().toISOString().slice(0, 10)}.csv`);
                document.body.appendChild(theLienKet);
                theLienKet.click();
                document.body.removeChild(theLienKet);
                window.URL.revokeObjectURL(duongDan);

                this.hienThongBao('Xuất danh sách đánh giá thành công!', 'success');
            } catch (loi) {
                console.error('Lỗi khi xuất file:', loi);
                this.hienThongBao('Có lỗi xảy ra khi xuất file!', 'error');
            } finally {
                this.dangXuatFile = false;
            }
        }
    }
};
</script>

<style scoped>
.partner-danh-gia-container {
    color: #1F2937;
}
.page-banner-card {
    border: 1px solid #E2E8F0 !important;
}
.bg-emerald-primary {
    background-color: #0F766E !important;
}
.bg-emerald {
    background-color: #0F766E !important;
}
.bg-teal-accent {
    background-color: #14B8A6 !important;
}
.bg-amber-bar {
    background-color: #F59E0B !important;
}
.text-emerald {
    color: #0F766E !important;
}
.text-star {
    color: #F59E0B !important;
}
.badge-status-approved {
    background-color: #DCFCE7 !important;
    color: #15803D !important;
    border: 1px solid #BBF7D0 !important;
}
.btn-emerald-primary {
    background-color: #0F766E;
    color: #FFFFFF;
    border: none;
}
.btn-emerald-primary:hover {
    background-color: #115E59;
    color: #FFFFFF;
}
.btn-filter-neutral {
    background-color: #F0FDFA;
    color: #1F2937;
    border: 1px solid #E2E8F0;
}
.btn-filter-neutral:hover {
    background-color: #CCFBF1;
    color: #134E4A;
    border-color: #99F6E4;
}
.btn-outline-emerald {
    border: 1px solid #0F766E;
    color: #0F766E;
    background-color: #FFFFFF;
}
.btn-outline-emerald:hover {
    background-color: #0F766E;
    color: #FFFFFF;
}
.review-card {
    border: 1px solid #E2E8F0;
}
.partner-reply-box {
    border: 1px solid #99F6E4;
    border-left: 3px solid #0F766E;
}
.avatar-circle-sm {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
}
.font-40 {
    font-size: 40px;
}
</style>
