<template>
  <div class="auth-page-wrapper">
    <!-- Nút quay lại Trang chủ -->
    <router-link to="/" class="back-home-pill" title="Quay lại Trang chủ">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
      <span>Về Trang Chủ</span>
    </router-link>

    <!-- Khối Card Trượt Kép (Double Sliding Card Container) -->
    <div class="auth-card-slider" :class="{ 'right-panel-active': laDangKy }">
      <!-- 1. Form Đăng Nhập (Bên Trái khi ở chế độ Đăng Nhập) -->
      <div class="form-container sign-in-container">
        <div class="form-content">
          <!-- Tên Thương Hiệu -->
          <div class="brand-pill">
            <span class="pulse-dot"></span>
            <span class="brand-text">DA NANG SMART TRIP PLANNER</span>
          </div>

          <h2 class="auth-title">Đăng Nhập</h2>
          <p class="auth-subtitle">Chào mừng bạn trở lại! Vui lòng nhập thông tin để tiếp tục.</p>

          <form @submit.prevent="dangNhapTaiKhoan()" novalidate class="custom-form">
            <!-- Địa chỉ Email -->
            <div class="input-wrapper mb-3">
              <label class="form-field-label">ĐỊA CHỈ EMAIL</label>
              <input
                type="email"
                v-model="dangNhap.email"
                class="custom-input"
                placeholder="nhapemail@domain.com"
                autocomplete="email"
              />
            </div>

            <!-- Mật khẩu -->
            <div class="input-wrapper mb-2">
              <label class="form-field-label">MẬT KHẨU</label>
              <div class="password-input-box">
                <input
                  :type="hienMatKhauDangNhap ? 'text' : 'password'"
                  v-model="dangNhap.mat_khau"
                  class="custom-input"
                  placeholder="••••••••••••"
                />
                <button
                  type="button"
                  class="eye-btn"
                  @click="hienMatKhauDangNhap = !hienMatKhauDangNhap"
                  title="Ẩn / Hiện mật khẩu"
                >
                  <svg v-if="!hienMatKhauDangNhap" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  <svg v-else viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Quên mật khẩu -->
            <div class="forgot-wrapper mb-4">
              <router-link to="/quen-mat-khau" class="forgot-password-link">
                Quên mật khẩu? (Nhận OTP qua Email)
              </router-link>
            </div>

            <!-- Nút bấm Đăng Nhập -->
            <div class="btn-container">
              <button type="submit" class="btn-solid-ocean" :disabled="dangTai">
                <span v-if="dangTai" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                <span>ĐĂNG NHẬP</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- 2. Form Đăng Ký (Bên Phải khi ở chế độ Đăng Ký) -->
      <div class="form-container sign-up-container">
        <div class="form-content">
          <!-- Tên Thương Hiệu -->
          <div class="brand-pill">
            <span class="pulse-dot"></span>
            <span class="brand-text">DA NANG SMART TRIP PLANNER</span>
          </div>

          <h2 class="auth-title">Tạo Tài Khoản Mới</h2>
          <p class="auth-subtitle">Đăng ký để khám phá trợ lý du lịch AI thông minh tại Đà Nẵng.</p>

          <form @submit.prevent="dangKyTaiKhoan()" novalidate class="custom-form">
            <!-- Họ và tên -->
            <div class="input-wrapper mb-2">
              <label class="form-field-label">HỌ VÀ TÊN</label>
              <input
                type="text"
                v-model="dangKy.ho_va_ten"
                class="custom-input"
                placeholder="Ví dụ: Nguyễn Văn A"
              />
            </div>

            <!-- Email & Số điện thoại -->
            <!-- Email riêng 1 hàng -->
            <div class="input-wrapper mb-2">
              <label class="form-field-label">EMAIL</label>
              <input
                type="email"
                v-model="dangKy.email"
                class="custom-input"
                placeholder="dukhach@danangtrip.vn"
              />
            </div>

            <!-- Số điện thoại & Ngày sinh -->
            <div class="row g-2 mb-2">
              <div class="col-6">
                <div class="input-wrapper">
                  <label class="form-field-label">SỐ ĐIỆN THOẠI</label>
                  <input
                    type="tel"
                    v-model="dangKy.so_dien_thoai"
                    class="custom-input"
                    placeholder="0905 xxx xxx"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="input-wrapper">
                  <label class="form-field-label">NGÀY SINH</label>
                  <input
                    type="date"
                    v-model="dangKy.ngay_sinh"
                    :max="ngayToiDa"
                    class="custom-input"
                  />
                </div>
              </div>
            </div>

            <!-- Mật khẩu & Xác nhận mật khẩu -->
            <div class="row g-2 mb-2">
              <div class="col-6">
                <div class="input-wrapper">
                  <label class="form-field-label">MẬT KHẨU</label>
                  <div class="password-input-box">
                    <input
                      :type="hienMatKhau ? 'text' : 'password'"
                      v-model="dangKy.mat_khau"
                      class="custom-input"
                      placeholder="Tối thiểu 6 ký tự"
                    />
                    <button
                      type="button"
                      class="eye-btn"
                      @click="hienMatKhau = !hienMatKhau"
                    >
                      <svg v-if="!hienMatKhau" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                      <svg v-else viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div class="col-6">
                <div class="input-wrapper">
                  <label class="form-field-label">XÁC NHẬN MK</label>
                  <div class="password-input-box">
                    <input
                      :type="hienXacNhanMatKhau ? 'text' : 'password'"
                      v-model="dangKy.xac_nhan_mk"
                      class="custom-input"
                      placeholder="Nhập lại mật khẩu"
                    />
                    <button
                      type="button"
                      class="eye-btn"
                      @click="hienXacNhanMatKhau = !hienXacNhanMatKhau"
                    >
                      <svg v-if="!hienXacNhanMatKhau" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                      <svg v-else viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Điều khoản -->
            <div class="terms-wrapper mb-3 text-start">
              <label class="terms-label">
                <input type="checkbox" v-model="dongYDieuKhoan" class="custom-checkbox" />
                <span>
                  Tôi đồng ý với <a href="/dieu-khoan-dich-vu.pdf" target="_blank" class="terms-link" title="Xem chi tiết Điều khoản dịch vụ (PDF)">Điều khoản</a> &amp;
                  <a href="/chinh-sach-bao-mat.pdf" target="_blank" class="terms-link" title="Xem chi tiết Chính sách bảo mật (PDF)">Chính sách bảo mật</a>
                </span>
              </label>
            </div>

            <!-- Nút bấm Đăng Ký -->
            <div class="btn-container">
              <button type="submit" class="btn-solid-ocean" :disabled="dangTai">
                <span v-if="dangTai" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                <span>ĐĂNG KÝ NGAY</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- 3. Khối Overlay Trượt Chuyển Động (Sliding Curved Overlay) -->
      <div class="overlay-container">
        <div class="overlay">
          <!-- Panel Bên Trái của Overlay (Hiện khi ở chế độ Đăng Ký -> Mời Đăng Nhập) -->
          <div class="overlay-panel overlay-left">
            <div class="overlay-content">
              <div class="overlay-badge">DA NANG SMART TRIP PLANNER</div>
              <h2 class="overlay-title">Đã Có Tài Khoản?</h2>
              <p class="overlay-desc">
                Chào mừng bạn quay trở lại! Đăng nhập ngay để tiếp tục hành trình và quản lý các chuyến đi của bạn.
              </p>
              <button type="button" class="btn-ghost-ocean" @click="chuyenCheDo(false)">
                ĐĂNG NHẬP
              </button>
            </div>
          </div>

          <!-- Panel Bên Phải của Overlay (Hiện khi ở chế độ Đăng Nhập -> Mời Đăng Ký) -->
          <div class="overlay-panel overlay-right">
            <div class="overlay-content">
              <div class="overlay-badge">DA NANG SMART TRIP PLANNER</div>
              <h2 class="overlay-title">Bạn Là Khách Mới?</h2>
              <p class="overlay-desc">
                Tạo tài khoản ngay hôm nay để trải nghiệm trợ lý du lịch AI cá nhân hóa và khám phá Đà Nẵng theo cách thông minh nhất.
              </p>
              <button type="button" class="btn-ghost-ocean" @click="chuyenCheDo(true)">
                ĐĂNG KÝ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '@/axios';

export default {
  name: 'DangNhap',
  data() {
    return {
      laDangKy: this.$route ? this.$route.path === '/dang-ky' : false,
      dangTai: false,
      hienMatKhauDangNhap: false,
      hienMatKhau: false,
      hienXacNhanMatKhau: false,
      dongYDieuKhoan: false,
      dangNhap: {
        email: '',
        mat_khau: ''
      },
      dangKy: {
        ho_va_ten: '',
        so_dien_thoai: '',
        ngay_sinh: '',
        email: '',
        mat_khau: '',
        xac_nhan_mk: ''
      },
      ngayToiDa: new Date().toISOString().split('T')[0]
    };
  },
  watch: {
    '$route.path'(duongDanMoi) {
      this.laDangKy = (duongDanMoi === '/dang-ky' || (this.$route.query && this.$route.query.mode === 'register'));
    },
    '$route.query.email'(emailMoi) {
      if (emailMoi && typeof emailMoi === 'string') {
        this.dangNhap.email = emailMoi.trim();
      }
    },
    '$route.query.redirect'(chuyenHuongMoi) {
      if (chuyenHuongMoi) {
        this.kiemTraThongBaoChuyenHuong(chuyenHuongMoi);
      }
    }
  },
  mounted() {
    this.laDangKy = (this.$route.path === '/dang-ky' || (this.$route.query && this.$route.query.mode === 'register'));
    if (this.$route.query && typeof this.$route.query.email === 'string' && this.$route.query.email.trim()) {
      this.dangNhap.email = this.$route.query.email.trim();
    }
    if (this.$route.query && this.$route.query.redirect) {
      this.kiemTraThongBaoChuyenHuong(this.$route.query.redirect);
    }
  },
  methods: {
    kiemTraThongBaoChuyenHuong(duongDanChuyenHuong) {
      if (!duongDanChuyenHuong) return;
      if (duongDanChuyenHuong.startsWith('/doitac')) {
        this.hienThongBao('Vui lòng đăng nhập tài khoản Đối Tác để truy cập trang này!', 'warning');
      } else if (duongDanChuyenHuong.startsWith('/admin')) {
        this.hienThongBao('Vui lòng đăng nhập tài khoản Quản Trị Viên để tiếp tục!', 'warning');
      } else {
        this.hienThongBao('Vui lòng đăng nhập để tiếp tục!', 'warning');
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
    chuyenCheDo(sangDangKy) {
      this.laDangKy = sangDangKy;
      const duongDanDich = sangDangKy ? '/dang-ky' : '/dang-nhap';
      if (this.$route.path !== duongDanDich) {
        this.$router.push(duongDanDich);
      }
    },
    dangNhapTaiKhoan() {
      const email = (this.dangNhap.email || '').trim();
      const matKhau = this.dangNhap.mat_khau || '';

      if (!email) {
        this.hienThongBao('Địa chỉ email không được để trống!', 'warning');
        return;
      }
      const bieuThucEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!bieuThucEmail.test(email)) {
        this.hienThongBao('Địa chỉ email không đúng định dạng!', 'warning');
        return;
      }
      if (!matKhau) {
        this.hienThongBao('Mật khẩu không được để trống!', 'warning');
        return;
      }
      this.dangTai = true;

      api.post('/api/dang-nhap', {
        email: email,
        mat_khau: matKhau
      })
      .then(phanHoi => {
        if (phanHoi.data.status == 1) {
          this.hienThongBao(phanHoi.data.message || 'Đăng nhập thành công! Chào mừng bạn trở lại.', 'success');

          const maToken = phanHoi.data.token;
          const laAdmin = Boolean(phanHoi.data.is_admin || phanHoi.data.vai_tro === 'admin' || (phanHoi.data.nguoi_dung && phanHoi.data.nguoi_dung.vai_tro === 'admin'));
          const laDoiTac = Boolean(phanHoi.data.is_doi_tac || phanHoi.data.vai_tro === 'doitac' || (phanHoi.data.nguoi_dung && phanHoi.data.nguoi_dung.vai_tro === 'doitac'));

          ['token_admin', 'token_doitac', 'token_client', 'nguoi_dung_token', 'token'].forEach(k => localStorage.removeItem(k));
          localStorage.setItem('xs', maToken);

          if (laAdmin && phanHoi.data.admin) {
            localStorage.setItem('admin', JSON.stringify(phanHoi.data.admin));
          }

          if (phanHoi.data.nguoi_dung) {
            localStorage.setItem('nguoi_dung', JSON.stringify(phanHoi.data.nguoi_dung));
          }

          if (phanHoi.data.danh_sach_chuc_nang) {
            localStorage.setItem('danh_sach_chuc_nang', JSON.stringify(phanHoi.data.danh_sach_chuc_nang));
            localStorage.setItem('permissions', JSON.stringify(phanHoi.data.danh_sach_chuc_nang));
          }

          let duongDanDich = this.$route.query.redirect;
          const khongHopLeTheoVaiTro =
            !duongDanDich ||
            duongDanDich === '/login' ||
            duongDanDich === '/dang-nhap' ||
            duongDanDich === '/dashboard' ||
            (laAdmin && !duongDanDich.startsWith('/admin')) ||
            (laDoiTac && !duongDanDich.startsWith('/doitac')) ||
            (!laAdmin && !laDoiTac && (duongDanDich.startsWith('/admin') || duongDanDich.startsWith('/doitac')));

          if (khongHopLeTheoVaiTro) {
            if (phanHoi.data.redirect) {
              duongDanDich = phanHoi.data.redirect;
            } else if (laAdmin) {
              duongDanDich = '/admin/thong-ke';
            } else if (laDoiTac) {
              duongDanDich = '/doitac/thong-ke';
            } else {
              duongDanDich = '/client/home';
            }
          }

          setTimeout(() => {
            this.$router.push(duongDanDich);
          }, 600);
        } else {
          if (phanHoi.data.not_verified) {
            this.hienThongBao(phanHoi.data.message || 'Tài khoản chưa được kích hoạt. Vui lòng nhập mã OTP 8 số từ email.', 'warning');
            setTimeout(() => {
              this.$router.push({
                path: '/kich-hoat',
                query: { email: phanHoi.data.email || this.dangNhap.email.trim() }
              });
            }, 1200);
          } else {
            this.hienThongBao(phanHoi.data.message || 'Email hoặc mật khẩu không đúng.', 'error');
          }
        }
      })
      .catch(loi => {
        if (loi.response && loi.response.data) {
          const danhSachLoi = loi.response.data.errors;
          if (danhSachLoi) {
            const khoaDauTien = Object.keys(danhSachLoi)[0];
            this.hienThongBao(danhSachLoi[khoaDauTien][0], 'error');
          } else {
            this.hienThongBao(loi.response.data.message || 'Có lỗi xảy ra khi đăng nhập!', 'error');
          }
        } else {
          this.hienThongBao('Không thể kết nối đến máy chủ API!', 'error');
        }
      })
      .finally(() => {
        this.dangTai = false;
      });
    },
    dangKyTaiKhoan() {
      const hoTen = (this.dangKy.ho_va_ten || '').trim();
      const email = (this.dangKy.email || '').trim().toLowerCase();
      const soDienThoai = (this.dangKy.so_dien_thoai || '').replace(/\s+/g, '').trim();
      const matKhau = this.dangKy.mat_khau || '';
      const xacNhan = this.dangKy.xac_nhan_mk || '';

      if (!hoTen) {
        this.hienThongBao('Họ và tên không được để trống!', 'warning');
        return;
      }
      if (!email) {
        this.hienThongBao('Địa chỉ email không được để trống!', 'warning');
        return;
      }
      const bieuThucEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!bieuThucEmail.test(email)) {
        this.hienThongBao('Địa chỉ email không đúng định dạng!', 'warning');
        return;
      }
      if (soDienThoai && soDienThoai.length > 20) {
        this.hienThongBao('Số điện thoại không được vượt quá 20 ký tự!', 'warning');
        return;
      }
      if (!matKhau) {
        this.hienThongBao('Mật khẩu không được để trống!', 'warning');
        return;
      }
      if (matKhau.length < 6) {
        this.hienThongBao('Mật khẩu phải có tối thiểu 6 ký tự!', 'warning');
        return;
      }
      if (!xacNhan) {
        this.hienThongBao('Vui lòng nhập lại mật khẩu xác nhận!', 'warning');
        return;
      }
      if (matKhau !== xacNhan) {
        this.hienThongBao('Mật khẩu xác nhận không trùng khớp! Vui lòng kiểm tra lại.', 'warning');
        return;
      }
      if (!this.dongYDieuKhoan) {
        this.hienThongBao('Vui lòng tích chọn đồng ý với Điều khoản dịch vụ & Chính sách bảo mật để tiếp tục!', 'warning');
        return;
      }

      this.dangTai = true;

      api.post('/api/dang-ky', {
        ho_va_ten: hoTen,
        email: email,
        so_dien_thoai: soDienThoai || null,
        ngay_sinh: this.dangKy.ngay_sinh || null,
        mat_khau: matKhau,
        xac_nhan_mk: xacNhan
      })
        .then(phanHoi => {
          if (!phanHoi || typeof phanHoi.data !== 'object' || phanHoi.data === null) {
            this.hienThongBao('Máy chủ API chưa phản hồi đúng định dạng JSON. Vui lòng kiểm tra kết nối Backend!', 'error');
            return;
          }
          if (phanHoi.data.status == 1) {
            if (phanHoi.data.auto_activated) {
              this.hienThongBao(phanHoi.data.message || 'Đăng ký tài khoản thành công! Bạn có thể đăng nhập ngay.', 'success');
              this.dangNhap.email = email;
              this.dangNhap.mat_khau = matKhau;
              setTimeout(() => {
                this.chuyenCheDo(false);
              }, 800);
            } else {
              this.hienThongBao(phanHoi.data.message || 'Đăng ký tài khoản thành công! Mã xác thực 8 số đã gửi về email.', 'success');
              setTimeout(() => {
                this.$router.push({
                  path: '/kich-hoat',
                  query: {
                    email: email
                  }
                });
              }, 1000);
            }
          } else {
            this.hienThongBao(phanHoi.data.message || 'Đăng ký thất bại!', 'error');
            if (phanHoi.data.already_registered) {
              this.dangNhap.email = email;
            }
          }
        })
        .catch(loi => {
          if (loi.response && loi.response.data) {
            const duLieuLoi = loi.response.data;
            if (duLieuLoi.errors && Object.keys(duLieuLoi.errors).length > 0) {
              const khoaDauTien = Object.keys(duLieuLoi.errors)[0];
              this.hienThongBao(duLieuLoi.errors[khoaDauTien][0], 'error');
            } else if (duLieuLoi.message) {
              this.hienThongBao(duLieuLoi.message, 'error');
            } else {
              this.hienThongBao('Đã có lỗi xảy ra khi đăng ký, vui lòng thử lại!', 'error');
            }
          } else {
            this.hienThongBao('Không thể kết nối đến máy chủ Backend (kiểm tra php artisan serve cổng 8000)!', 'error');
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
   PALETTE OCEAN BEACH (Màu biển xanh dương):
   #0C3559 (Deep Ocean Navy)
   #126782 (Deep Oceanic Blue)
   #0284C7 (Vibrant Sea Blue)
   #0EA5E9 (Coastal Sky Blue)
   #17BEBB (Turquoise / Teal Accent)
   #F5FAFC (Soft Ice Mint Canvas)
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

/* Nút Về Trang Chủ */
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
  z-index: 200;
}
.back-home-pill:hover {
  background: #126782;
  color: #FFFFFF;
  transform: translateX(-2px);
  box-shadow: 0 6px 20px rgba(18, 103, 130, 0.3);
}

/* ==========================================================================
   CARD TRƯỢT CHUYỂN ĐỘNG (SLIDING CONTAINER)
   ========================================================================== */
.auth-card-slider {
  background: #FFFFFF;
  border-radius: 30px;
  box-shadow: 0 25px 65px rgba(12, 53, 89, 0.35), 0 10px 30px rgba(0, 0, 0, 0.15);
  border-radius: 30px;
  box-shadow: 0 20px 60px rgba(18, 103, 130, 0.18), 0 4px 20px rgba(12, 53, 89, 0.08);
  position: relative;
  overflow: hidden;
  width: 100%;
  max-width: 920px;
  min-height: 660px;
}

/* Form Container Chung */
.form-container {
  position: absolute;
  top: 0;
  height: 100%;
  overflow-y: auto;
  transition: all 0.65s cubic-bezier(0.77, 0, 0.175, 1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-content {
  width: 100%;
  max-width: 380px;
  padding: 22px 24px;
  text-align: center;
}

/* 1. Đăng Nhập Container */
.sign-in-container {
  left: 0;
  width: 50%;
  z-index: 2;
  opacity: 1;
}

.auth-card-slider.right-panel-active .sign-in-container {
  transform: translateX(100%);
  opacity: 0;
  pointer-events: none;
}

/* 2. Đăng Ký Container */
.sign-up-container {
  left: 0;
  width: 50%;
  opacity: 0;
  z-index: 1;
  pointer-events: none;
}

.auth-card-slider.right-panel-active .sign-up-container {
  transform: translateX(100%);
  opacity: 1;
  z-index: 5;
  pointer-events: auto;
  animation: showSignUp 0.65s;
}

@keyframes showSignUp {
  0%, 49.99% {
    opacity: 0;
    z-index: 1;
  }
  50%, 100% {
    opacity: 1;
    z-index: 5;
  }
}

/* Brand Name Pill */
.brand-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 14px;
  background: #F0F7FA;
  border: 1px solid rgba(18, 103, 130, 0.2);
  border-radius: 50px;
  margin-bottom: 12px;
}

.brand-text {
  font-size: 10.5px;
  font-weight: 800;
  color: #126782;
  letter-spacing: 0.6px;
}

.pulse-dot {
  width: 7px;
  height: 7px;
  background-color: #0284C7;
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 0 0 rgba(2, 132, 199, 0.6);
  animation: pulse-ocean 2s infinite;
}

@keyframes pulse-ocean {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(2, 132, 199, 0.6); }
  70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(2, 132, 199, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(2, 132, 199, 0); }
}

.auth-title {
  font-size: 26px;
  font-weight: 800;
  color: #0C3559;
  margin-bottom: 6px;
  letter-spacing: -0.5px;
}

.auth-subtitle {
  font-size: 12px;
  color: #64748B;
  margin-bottom: 18px;
  line-height: 1.5;
}

.form-field-label {
  display: block;
  font-size: 10px;
  font-weight: 700;
  color: #0C3559;
  text-align: left;
  margin-bottom: 4px;
  letter-spacing: 0.4px;
}

/* Input Fields */
.input-wrapper {
  position: relative;
  width: 100%;
}

.custom-input {
  width: 100%;
  background: #F0F4F8;
  border: 1.5px solid transparent;
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 13px;
  color: #0C3559;
  outline: none;
  transition: all 0.25s ease;
  font-family: inherit;
}

.custom-input::placeholder {
  color: #94A3B8;
  font-size: 12px;
}

.custom-input:focus {
  background: #FFFFFF;
  border-color: #0284C7;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.16);
}

.password-input-box {
  position: relative;
  display: flex;
  align-items: center;
}

.password-input-box .custom-input {
  padding-right: 38px;
}

.eye-btn {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  color: #94A3B8;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: color 0.2s ease;
}

.eye-btn:hover {
  color: #0284C7;
}

.forgot-wrapper {
  text-align: center;
  margin: 6px 0 16px;
}

.forgot-password-link {
  font-size: 12px;
  color: #126782;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}

.forgot-password-link:hover {
  color: #0284C7;
  text-decoration: underline;
}

.terms-wrapper {
  margin: 4px 0 14px;
}

.terms-label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 11px;
  color: #64748B;
  line-height: 1.45;
  cursor: pointer;
  user-select: none;
}

.custom-checkbox {
  width: 14px;
  height: 14px;
  accent-color: #0284C7;
  border-radius: 4px;
  margin-top: 2px;
  cursor: pointer;
}

.terms-link {
  color: #126782;
  font-weight: 600;
  text-decoration: none;
}
.terms-link:hover {
  color: #0284C7;
  text-decoration: underline;
}

.btn-container {
  display: flex;
  justify-content: center;
}

/* Nút Submit Chính (Ocean Beach Blue Gradient) */
.btn-solid-ocean {
  background: linear-gradient(135deg, #0C3559 0%, #126782 50%, #0284C7 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 10px;
  padding: 12px 42px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(18, 103, 130, 0.28);
  transition: all 0.25s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 160px;
}

.btn-solid-ocean:hover:not(:disabled) {
  background: linear-gradient(135deg, #126782 0%, #0284C7 60%, #38BDF8 100%);
  transform: translateY(-2px);
  box-shadow: 0 10px 26px rgba(2, 132, 199, 0.38);
}

.btn-solid-ocean:disabled {
  opacity: 0.75;
  cursor: not-allowed;
}

/* ==========================================================================
   3. OVERLAY CONTAINER (KHỐI TRƯỢT LƯỢN CONG)
   ========================================================================== */
.overlay-container {
  position: absolute;
  top: 0;
  left: 50%;
  width: 50%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
  transition: transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), border-radius 0.65s cubic-bezier(0.77, 0, 0.175, 1);
  z-index: 100;
  /* Lượn cong bên trái khi ở chế độ Đăng Nhập */
  border-radius: 150px 0 0 150px / 50% 0 0 50%;
}

.auth-card-slider.right-panel-active .overlay-container {
  transform: translateX(-100%);
  /* Lượn cong bên phải khi ở chế độ Đăng Ký */
  border-radius: 0 150px 150px 0 / 0 50% 50% 0;
}

.overlay {
  background: linear-gradient(135deg, rgba(12, 53, 89, 0.90) 0%, rgba(18, 103, 130, 0.85) 45%, rgba(2, 132, 199, 0.80) 100%),
              url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsQDpUJfx9s9TFFv4tpnJUDAXMvcgucPmpFgNRA_jM0A&s=10') center center / cover no-repeat;
  color: #FFFFFF;
  position: relative;
  left: -100%;
  height: 100%;
  width: 200%;
  transform: translateX(0);
  transition: transform 0.65s cubic-bezier(0.77, 0, 0.175, 1);
}

.auth-card-slider.right-panel-active .overlay {
  transform: translateX(50%);
}

.overlay-panel {
  position: absolute;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0 44px;
  height: 100%;
  width: 50%;
  text-align: center;
  transform: translateX(0);
  transition: transform 0.65s cubic-bezier(0.77, 0, 0.175, 1);
}

.overlay-left {
  transform: translateX(-20%);
}

.auth-card-slider.right-panel-active .overlay-left {
  transform: translateX(0);
}

.overlay-right {
  right: 0;
  transform: translateX(0);
}

.auth-card-slider.right-panel-active .overlay-right {
  transform: translateX(20%);
}

.overlay-content {
  max-width: 300px;
  pointer-events: auto;
}

.overlay-badge {
  display: inline-block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1px;
  color: rgba(255, 255, 255, 0.85);
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  padding: 4px 12px;
  border-radius: 50px;
  margin-bottom: 16px;
}

.overlay-title {
  font-size: 30px;
  font-weight: 800;
  color: #FFFFFF;
  margin-bottom: 16px;
  letter-spacing: -0.5px;
}

.overlay-desc {
  font-size: 13px;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.92);
  margin-bottom: 28px;
  font-weight: 400;
}

/* Nút Viền Trắng Trong Suốt (Outline Ghost) */
.btn-ghost-ocean {
  background: transparent;
  border: 2px solid #FFFFFF;
  color: #FFFFFF;
  border-radius: 10px;
  padding: 10px 40px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  text-decoration: none;
  display: inline-block;
  cursor: pointer;
  transition: all 0.25s ease;
}

.btn-ghost-ocean:hover {
  background: #FFFFFF;
  color: #126782;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

/* ==========================================================================
   RESPONSIVE DESIGN (Mobile & Tablet)
   ========================================================================== */
@media (max-width: 768px) {
  .auth-card-slider {
    width: 100%;
    max-width: 440px;
    min-height: auto;
    border-radius: 24px;
    display: flex;
    flex-direction: column;
  }
  .form-container {
    position: static;
    width: 100%;
    transform: none !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    padding: 24px 16px;
  }
  .sign-in-container {
    display: block;
  }
  .sign-up-container {
    display: none;
  }
  .auth-card-slider.right-panel-active .sign-in-container {
    display: none;
  }
  .auth-card-slider.right-panel-active .sign-up-container {
    display: block;
  }
  .overlay-container {
    position: static;
    width: 100%;
    height: auto;
    transform: none !important;
    border-radius: 0 0 24px 24px !important;
  }
  .overlay {
    position: static;
    left: 0;
    width: 100%;
    transform: none !important;
  }
  .overlay-panel {
    position: static;
    width: 100%;
    height: auto;
    padding: 28px 20px;
    transform: none !important;
  }
  .overlay-left {
    display: none;
  }
  .overlay-right {
    display: flex;
  }
  .auth-card-slider.right-panel-active .overlay-left {
    display: flex;
  }
  .auth-card-slider.right-panel-active .overlay-right {
    display: none;
  }
  .back-home-pill {
    top: 14px;
    left: 14px;
    padding: 6px 14px;
    font-size: 11px;
  }
}
</style>