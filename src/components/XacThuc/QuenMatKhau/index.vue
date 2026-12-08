<template>
  <div class="auth-page-wrapper">
    <!-- Nút quay lại Đăng nhập -->
    <router-link to="/dang-nhap" class="back-home-pill" title="Quay lại Đăng nhập">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
      <span>Về Đăng Nhập</span>
    </router-link>

    <!-- Hộp Card Quên Mật Khẩu Trắng Bo Tròn -->
    <div class="auth-card">
      <!-- Icon Biểu Tượng Khóa Bảo Mật Gradient -->
      <div class="text-center">
        <div class="brand-icon-circle">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
        </div>
      </div>

      <!-- Tiêu Đề Chính -->
      <div class="text-center mb-3">
        <h2 class="auth-heading fw-bold mb-1">
          Quên <span class="text-gradient-ocean">Mật Khẩu</span>
        </h2>
        <p class="auth-subtitle mx-auto">
          Nhập địa chỉ email đăng ký để nhận mã xác thực <strong>8 chữ số</strong> và thiết lập lại mật khẩu mới cho tài khoản của bạn.
        </p>
      </div>

      <!-- Form Quên Mật Khẩu -->
      <form @submit.prevent="xuLyDatLaiMatKhau()" class="auth-form">
        <!-- Field 1: Email + Nút Gửi OTP 8 số -->
        <div class="mb-3 text-start">
          <label class="form-label-custom">ĐỊA CHỈ EMAIL LIÊN KẾT</label>
          <div class="input-pill-box">
            <span class="input-icon">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"></path>
              </svg>
            </span>
            <input
              type="email"
              v-model="duLieuForm.email"
              class="form-control-pill"
              placeholder="nhapemail@domain.com"
              required
            />
            <button
              type="button"
              class="btn-send-otp"
              :disabled="dangGuiOtp || demNguoc > 0 || !duLieuForm.email"
              @click="xuLyGuiOtp()"
            >
              <span v-if="dangGuiOtp" class="spinner-border spinner-border-sm me-1" role="status"></span>
              <span v-if="demNguoc > 0">Gửi lại ({{ demNguoc }}s)</span>
              <span v-else>Gửi OTP 8 số</span>
            </button>
          </div>
          <small v-if="daGuiOtp" class="font-11 mt-1 d-block ps-2" style="color: #17BEBB; font-weight: 600;">
            ✓ Đã gửi mã xác thực 8 số đến email của bạn. Vui lòng kiểm tra hộp thư!
          </small>
        </div>

        <!-- Field 2: 8 Ô Nhập Mã Xác Thực Riêng Biệt -->
        <div class="mb-3 text-start">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <label class="form-label-custom mb-0">MÃ XÁC THỰC (8 CHỮ SỐ TỪ EMAIL)</label>
            <button 
              type="button" 
              v-if="ma_xac_thuc" 
              class="btn btn-link p-0 text-decoration-none font-11 accent-link" 
              @click="xoaHetMa"
            >
              Xóa mã
            </button>
          </div>

          <!-- 8 Input Boxes Container -->
          <div ref="khungOtp" class="otp-boxes-wrapper" @paste="xuLyDanOtp($event)">
            <input
              v-for="(_, viTri) in cacSoOtp"
              :key="viTri"
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              maxlength="1"
              class="otp-single-box"
              :class="{ 'filled': cacSoOtp[viTri] !== '' }"
              :value="cacSoOtp[viTri]"
              @input="xuLyNhapOtp($event, viTri)"
              @keydown="xuLyPhimOtp($event, viTri)"
              @focus="$event.target.select()"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              spellcheck="false"
            />
          </div>
        </div>

        <!-- Hàng 2 Cột: Mật khẩu mới & Xác nhận -->
        <div class="row g-2 mb-4">
          <!-- Field 3: Mật khẩu mới -->
          <div class="col-md-6 text-start">
            <label class="form-label-custom">MẬT KHẨU MỚI</label>
            <div class="input-pill-box">
              <span class="input-icon">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </span>
              <input
                :type="showNewPassword ? 'text' : 'password'"
                v-model="formData.newPassword"
                class="form-control-pill"
                placeholder="Tối thiểu 6 ký tự"
                required
              />
              <button
                type="button"
                class="btn-eye-toggle"
                @click="showNewPassword = !showNewPassword"
                title="Ẩn / Hiện mật khẩu"
              >
                <svg v-if="!showNewPassword" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              </button>
            </div>
          </div>

          <!-- Field 4: Xác nhận mật khẩu mới -->
          <div class="col-md-6 text-start">
            <label class="form-label-custom">XÁC NHẬN MẬT KHẨU</label>
            <div class="input-pill-box">
              <span class="input-icon">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <path d="M9 12l2 2 4-4"></path>
                </svg>
              </span>
              <input
                :type="showConfirmPassword ? 'text' : 'password'"
                v-model="formData.confirmNewPassword"
                class="form-control-pill"
                placeholder="Nhập lại mật khẩu"
                required
              />
              <button
                type="button"
                class="btn-eye-toggle"
                @click="showConfirmPassword = !showConfirmPassword"
                title="Ẩn / Hiện mật khẩu xác nhận"
              >
                <svg v-if="!showConfirmPassword" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Nút Đặt Lại Mật Khẩu -->
        <button type="submit" class="btn-submit-ocean w-100 mb-3" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
          <span>XÁC NHẬN ĐẶT LẠI MẬT KHẨU</span>
          <svg class="ms-2" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 11 12 14 22 4"></polyline>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
          </svg>
        </button>

        <!-- Liên kết quay về đăng nhập -->
        <div class="text-center font-12 text-muted-custom">
          <span>Đã nhớ lại mật khẩu? </span>
          <router-link to="/dang-nhap" class="accent-link fw-semibold">Đăng nhập ngay</router-link>
        </div>
      </form>

      <!-- Footer Khối Thẻ Card -->
      <div class="auth-card-footer pt-3 mt-4 border-top d-flex flex-wrap justify-content-between align-items-center gap-2">
        <router-link to="/dang-nhap" class="font-11 text-decoration-none" style="color: #126782; font-weight: 600;">
          ← Quay lại đăng nhập
        </router-link>
        <div class="d-flex align-items-center gap-2 font-11 text-muted-custom">
          <span class="text-teal-status fw-bold">● Hệ thống Sẵn Sàng 99.9%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '@/axios';

export default {
  name: 'QuenMatKhau',
  data() {
    return {
      duLieuForm: {
        email: '',
        matKhauMoi: '',
        xacNhanMatKhauMoi: ''
      },
      cacSoOtp: ['', '', '', '', '', '', '', ''],
      dangTai: false,
      dangGuiOtp: false,
      daGuiOtp: false,
      demNguoc: 0,
      boDemThoiGian: null,
      hienMatKhauMoi: false,
      hienXacNhanMatKhau: false
    };
  },
  computed: {
    maXacThuc() {
      return this.cacSoOtp.join('');
    }
  },
  mounted() {
    if (this.$route && this.$route.query && this.$route.query.email) {
      this.duLieuForm.email = this.$route.query.email;
    }
  },
  beforeUnmount() {
    if (this.boDemThoiGian) clearInterval(this.boDemThoiGian);
  },
  methods: {
    layDanhSachOInput() {
      if (this.$refs.khungOtp) {
        return this.$refs.khungOtp.querySelectorAll('input.otp-single-box');
      }
      return [];
    },
    xoaHetMa() {
      this.cacSoOtp = ['', '', '', '', '', '', '', ''];
      this.$nextTick(() => {
        const cacOInput = this.layDanhSachOInput();
        if (cacOInput && cacOInput[0]) {
          cacOInput[0].value = '';
          cacOInput[0].focus();
        }
      });
    },
    xuLyNhapOtp(suKien, viTri) {
      const giaTriTho = suKien.target.value || '';
      const chuSo = giaTriTho.replace(/\D/g, '');

      if (!chuSo) {
        this.cacSoOtp[viTri] = '';
        suKien.target.value = '';
        return;
      }

      // Chỉ lấy đúng 1 chữ số cuối cùng người dùng vừa bấm
      const kyTu = chuSo.slice(-1);
      this.cacSoOtp[viTri] = kyTu;
      suKien.target.value = kyTu;

      // Di chuyển focus sang ô kế tiếp sau khi cập nhật DOM
      if (viTri < 7) {
        this.$nextTick(() => {
          const cacOInput = this.layDanhSachOInput();
          if (cacOInput && cacOInput[viTri + 1]) {
            cacOInput[viTri + 1].focus();
            cacOInput[viTri + 1].select();
          }
        });
      }
    },
    xuLyPhimOtp(suKien, viTri) {
      // Phím Backspace
      if (suKien.key === 'Backspace') {
        if (!this.cacSoOtp[viTri]) {
          // Ô hiện tại rỗng -> nhảy lùi về ô trước và xóa ký tự ô trước
          if (viTri > 0) {
            this.cacSoOtp[viTri - 1] = '';
            suKien.preventDefault();
            this.$nextTick(() => {
              const cacOInput = this.layDanhSachOInput();
              if (cacOInput && cacOInput[viTri - 1]) {
                cacOInput[viTri - 1].value = '';
                cacOInput[viTri - 1].focus();
                cacOInput[viTri - 1].select();
              }
            });
          }
        } else {
          // Ô hiện tại có số -> xóa số ô hiện tại
          this.cacSoOtp[viTri] = '';
          suKien.target.value = '';
          suKien.preventDefault();
        }
        return;
      }

      // Phím điều hướng mũi tên trái / phải
      if (suKien.key === 'ArrowLeft' && viTri > 0) {
        suKien.preventDefault();
        const cacOInput = this.layDanhSachOInput();
        if (cacOInput && cacOInput[viTri - 1]) {
          cacOInput[viTri - 1].focus();
          cacOInput[viTri - 1].select();
        }
        return;
      }
      if (suKien.key === 'ArrowRight' && viTri < 7) {
        suKien.preventDefault();
        const cacOInput = this.layDanhSachOInput();
        if (cacOInput && cacOInput[viTri + 1]) {
          cacOInput[viTri + 1].focus();
          cacOInput[viTri + 1].select();
        }
        return;
      }

      // Các phím điều khiển hệ thống hợp lệ
      if (['Tab', 'Enter', 'Delete', 'Home', 'End'].includes(suKien.key) || suKien.ctrlKey || suKien.metaKey) {
        return;
      }

      // Chặn các ký tự không phải số
      if (!/^[0-9]$/.test(suKien.key)) {
        suKien.preventDefault();
      }
    },
    xuLyDanOtp(suKien) {
      suKien.preventDefault();
      const duLieuDan = (suKien.clipboardData || window.clipboardData).getData('text') || '';
      const cacChuSo = duLieuDan.replace(/\D/g, '').slice(0, 8).split('');

      if (cacChuSo.length > 0) {
        for (let i = 0; i < 8; i++) {
          this.cacSoOtp[i] = cacChuSo[i] || '';
        }
        this.$nextTick(() => {
          const cacOInput = this.layDanhSachOInput();
          if (cacOInput) {
            cacOInput.forEach((oInput, chiSo) => {
              oInput.value = this.cacSoOtp[chiSo] || '';
            });
            const viTriDich = Math.min(cacChuSo.length, 7);
            if (cacOInput[viTriDich]) {
              cacOInput[viTriDich].focus();
              cacOInput[viTriDich].select();
            }
          }
        });
        if (cacChuSo.length === 8) {
          this.hienThongBao('Đã dán thành công mã xác thực 8 chữ số!', 'info');
        }
      }
    },
    hienThongBao(noiDung, loai = 'info') {
      if (this.$toast) {
        if (loai === 'success') this.$toast.success(noiDung);
        else if (loai === 'error') this.$toast.error(noiDung);
        else if (loai === 'warning') this.$toast.warning(noiDung);
        else this.$toast.info(noiDung);
      }
    },
    xuLyGuiOtp() {
      if (!this.duLieuForm.email || !this.duLieuForm.email.trim()) {
        this.hienThongBao('Vui lòng nhập địa chỉ email trước!', 'warning');
        return;
      }

      this.dangGuiOtp = true;
      api.post('/api/quen-mat-khau', {
        email: this.duLieuForm.email.trim()
      })
      .then(phanHoi => {
        if (phanHoi.data.status == 1) {
          this.daGuiOtp = true;
          this.hienThongBao(phanHoi.data.message || 'Mã xác thực 8 số đã gửi về email của bạn! Vui lòng mở hộp thư kiểm tra.', 'success');
          this.cacSoOtp = ['', '', '', '', '', '', '', ''];
          this.batDauDemNguoc(60);
          this.$nextTick(() => {
            const cacOInput = this.layDanhSachOInput();
            if (cacOInput && cacOInput[0]) {
              cacOInput[0].focus();
            }
          });
        } else {
          this.hienThongBao(phanHoi.data.message || 'Tài khoản không tồn tại trên hệ thống.', 'error');
        }
      })
      .catch(loi => {
        if (loi.response && loi.response.data && loi.response.data.message) {
          this.hienThongBao(loi.response.data.message, 'error');
        } else {
          this.hienThongBao('Có lỗi xảy ra khi gửi mã OTP!', 'error');
        }
      })
      .finally(() => {
        this.dangGuiOtp = false;
      });
    },
    batDauDemNguoc(soGiay) {
      this.demNguoc = soGiay;
      if (this.boDemThoiGian) clearInterval(this.boDemThoiGian);
      this.boDemThoiGian = setInterval(() => {
        if (this.demNguoc > 0) {
          this.demNguoc--;
        } else {
          clearInterval(this.boDemThoiGian);
        }
      }, 1000);
    },
    xuLyDatLaiMatKhau() {
      if (!this.duLieuForm.email) {
        this.hienThongBao('Vui lòng nhập địa chỉ email!', 'warning');
        return;
      }
      const maOtp = this.maXacThuc;
      if (!maOtp || maOtp.length < 8) {
        this.hienThongBao('Vui lòng nhập đầy đủ mã xác thực 8 chữ số nhận từ email!', 'warning');
        return;
      }
      if (!this.duLieuForm.matKhauMoi) {
        this.hienThongBao('Vui lòng nhập mật khẩu mới!', 'warning');
        return;
      }
      if (this.duLieuForm.matKhauMoi.length < 6) {
        this.hienThongBao('Mật khẩu mới phải có tối thiểu 6 ký tự!', 'warning');
        return;
      }
      if (this.duLieuForm.matKhauMoi !== this.duLieuForm.xacNhanMatKhauMoi) {
        this.hienThongBao('Mật khẩu mới và xác nhận mật khẩu không khớp!', 'warning');
        return;
      }

      this.dangTai = true;

      api.post('/api/dat-mat-khau-moi', {
        email: this.duLieuForm.email.trim(),
        ma_xac_thuc: maOtp,
        mat_khau_moi: this.duLieuForm.matKhauMoi
      })
      .then(phanHoi => {
        if (phanHoi.data.status == 1) {
          this.hienThongBao(phanHoi.data.message || 'Đặt lại mật khẩu thành công! Đang chuyển hướng về Đăng nhập...', 'success');
          setTimeout(() => {
            this.$router.push('/dang-nhap');
          }, 1200);
        } else {
          this.hienThongBao(phanHoi.data.message || 'Mã xác thực không chính xác hoặc đã hết hạn.', 'error');
        }
      })
      .catch(loi => {
        if (loi.response && loi.response.data && loi.response.data.message) {
          this.hienThongBao(loi.response.data.message, 'error');
        } else {
          this.hienThongBao('Có lỗi xảy ra khi cập nhật mật khẩu!', 'error');
        }
      })
      .finally(() => {
        this.dangTai = false;
      });
    }
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');

/* ==========================================================================
   PALETTE:
   #126782 (Deep Oceanic Blue / Primary)
   #17BEBB (Turquoise / Teal / Secondary)
   #FFB454 (Warm Sunset Amber / Accent)
   #F5FAFC (Soft Mint Ice / Light Background)
   #17324D (Deep Navy / Text / Contrast)
   ========================================================================== */

.auth-page-wrapper {
  min-height: 100vh;
  background: linear-gradient(135deg, rgba(12, 53, 89, 0.45) 0%, rgba(18, 103, 130, 0.35) 50%, rgba(2, 132, 199, 0.3) 100%),
              url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsQDpUJfx9s9TFFv4tpnJUDAXMvcgucPmpFgNRA_jM0A&s=10') center center / cover no-repeat fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
  position: relative;
  font-family: 'Montserrat', sans-serif;
}

/* Nút Về Đăng Nhập */
.back-home-pill {
  position: absolute;
  top: 24px;
  left: 24px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(18, 103, 130, 0.2);
  border-radius: 50px;
  color: #126782;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  transition: all 0.25s ease;
}
.back-home-pill:hover {
  background: #126782;
  color: #FFFFFF;
  transform: translateX(-2px);
  box-shadow: 0 6px 20px rgba(18, 103, 130, 0.3);
}

/* Card Chính */
.auth-card {
  background: #FFFFFF;
  border-radius: 32px;
  box-shadow: 0 25px 65px rgba(12, 53, 89, 0.35), 0 10px 30px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(18, 103, 130, 0.15);
  max-width: 580px;
  width: 100%;
  padding: 38px 46px;
  position: relative;
  transition: all 0.3s ease;
}

@media (max-width: 576px) {
  .auth-card {
    padding: 26px 20px;
    border-radius: 24px;
  }
  .otp-boxes-wrapper {
    gap: 4px;
  }
  .otp-single-box {
    height: 44px;
    font-size: 17px;
    border-radius: 8px;
  }
}

/* Icon Logo Tròn Gradient */
.brand-icon-circle {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: linear-gradient(135deg, #17324D 0%, #126782 55%, #17BEBB 100%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 10px auto 14px;
  box-shadow: 0 10px 24px rgba(18, 103, 130, 0.3);
  transition: transform 0.3s ease;
}
.brand-icon-circle:hover {
  transform: rotate(-10deg) scale(1.05);
}

/* Heading & Typography */
.auth-heading {
  font-size: 26px;
  line-height: 1.35;
  letter-spacing: -0.3px;
  color: #17324D;
}

.text-gradient-ocean {
  background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.auth-subtitle {
  font-size: 12.5px;
  line-height: 1.55;
  color: #556B82;
  max-width: 480px;
}

/* Form Styles */
.form-label-custom {
  display: block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.6px;
  color: #17324D;
  margin-bottom: 6px;
}

.input-pill-box {
  display: flex;
  align-items: center;
  background: #F5FAFC;
  border: 1.5px solid rgba(18, 103, 130, 0.16);
  border-radius: 50px;
  padding: 5px 18px;
  transition: all 0.2s ease;
}

.input-pill-box:focus-within {
  background: #FFFFFF;
  border-color: #17BEBB;
  box-shadow: 0 0 0 3px rgba(23, 190, 187, 0.2);
}

.input-icon {
  color: #126782;
  display: flex;
  align-items: center;
  margin-right: 10px;
}

.form-control-pill {
  flex: 1;
  border: none;
  background: transparent;
  padding: 9px 0;
  font-size: 13px;
  color: #17324D;
  outline: none;
}

/* 8 Ô OTP Boxes Styling */
.otp-boxes-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin-top: 4px;
}

.otp-single-box {
  flex: 1 1 0;
  width: 0;
  height: 50px;
  text-align: center;
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 800;
  color: #17324D;
  background-color: #F8FAFC;
  border: 1.5px solid #D2E5EE;
  border-radius: 12px;
  outline: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 2px 4px rgba(18, 103, 130, 0.04);
}

.otp-single-box:focus {
  border-color: #126782;
  background-color: #FFFFFF;
  box-shadow: 0 0 0 3.5px rgba(18, 103, 130, 0.18);
  transform: translateY(-2px);
}

.otp-single-box.filled {
  border-color: #17BEBB;
  background-color: #FFFFFF;
  color: #126782;
}

.form-control-pill::placeholder {
  color: #8C9EA8;
  font-size: 12.5px;
  letter-spacing: 0;
}

/* Nút Gửi OTP mini bên trong input */
.btn-send-otp {
  background: linear-gradient(135deg, #126782 0%, #17BEBB 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  padding: 6px 14px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(18, 103, 130, 0.25);
}
.btn-send-otp:hover:not(:disabled) {
  background: #17324D;
  transform: translateY(-1px);
}
.btn-send-otp:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-eye-toggle {
  background: none;
  border: none;
  color: #8C9EA8;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  transition: color 0.2s ease;
}
.btn-eye-toggle:hover {
  color: #126782;
}

.accent-link {
  color: #126782;
  text-decoration: none;
  transition: all 0.2s ease;
}
.accent-link:hover {
  color: #17BEBB;
  text-decoration: underline;
}

/* Nút Submit Chính */
.btn-submit-ocean {
  background: linear-gradient(135deg, #17324D 0%, #126782 50%, #17BEBB 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  padding: 13px 28px;
  font-size: 14px;
  font-weight: 700;
  box-shadow: 0 10px 24px rgba(18, 103, 130, 0.32);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s ease;
}

.btn-submit-ocean:hover:not(:disabled) {
  transform: translateY(-1px);
  background: linear-gradient(135deg, #126782 0%, #17BEBB 65%, #FFB454 100%);
  box-shadow: 0 14px 30px rgba(23, 190, 187, 0.38);
}

.btn-submit-ocean:disabled {
  opacity: 0.75;
  cursor: not-allowed;
}

/* Footer Card */
.auth-card-footer {
  border-top: 1px solid rgba(18, 103, 130, 0.1) !important;
}

.text-muted-custom {
  color: #556B82;
}

.text-teal-status {
  color: #17BEBB;
}

.font-10 { font-size: 10px; }
.font-11 { font-size: 11px; }
.font-12 { font-size: 12px; }
</style>
