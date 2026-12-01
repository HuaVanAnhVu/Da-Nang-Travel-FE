import api from "@/axios";
import { useToast } from "vue-toast-notification";

export function choPhepHienToast(message, type = "info", khoangChongTrungMs = 2500) {
    const noiDung = String(message ?? "").trim();
    if (!noiDung) return false;
    const now = Date.now();
    const state = window.__smartTripLastToast || { msg: "", type: "", time: 0 };
    if (now - state.time < khoangChongTrungMs && state.msg === noiDung && state.type === type) {
        return false;
    }
    window.__smartTripLastToast = { msg: noiDung, type, time: now };
    return true;
}

export function showAuthToast(message, type = "warning") {
    if (!choPhepHienToast(message, type, 2500)) {
        return;
    }
    try {
        const toast = useToast();
        if (toast && typeof toast.clear === "function") {
            toast.clear();
        }
        if (toast && typeof toast[type] === "function") {
            toast[type](message, { position: "top-right", duration: 4000 });
        }
    } catch (e) {
        console.warn("Toast error:", e);
    }
}

export function xoaToanBoToken() {
    localStorage.removeItem("xs");
    localStorage.removeItem("token_admin");
    localStorage.removeItem("token_doitac");
    localStorage.removeItem("token_client");
    localStorage.removeItem("nguoi_dung_token");
    localStorage.removeItem("token");
    localStorage.removeItem("nguoi_dung");
    localStorage.removeItem("admin");
    localStorage.removeItem("doi_tac");
    localStorage.removeItem("danh_sach_chuc_nang");
    localStorage.removeItem("permissions");
    sessionStorage.clear();
}

function getStoredToken() {
    return localStorage.getItem("xs") || null;
}

/**
 * Kiểm tra xác thực đăng nhập chung
 * Hỗ trợ cả Vue Router 4 (return location/true) và callback next()
 */
export async function checkLogin(to, from) {
    const next = typeof arguments[2] === "function" ? arguments[2] : null;
    const anyToken = getStoredToken();

    const redirectPath = to ? to.fullPath : "/";

    if (!anyToken) {
        showAuthToast("Vui lòng đăng nhập để tiếp tục!", "warning");
        if (next) {
            return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
        }
        return { path: "/dang-nhap", query: { redirect: redirectPath } };
    }

    try {
        const res = await api.get("/api/kiem-tra-dang-nhap");
        if (res.data && res.data.status == 1) {
            if (res.data.is_doi_tac) {
                showAuthToast("Tài khoản Đối tác không thể truy cập trang Khách hàng!", "error");
                if (next) {
                    return next({ path: "/doitac/thong-ke" });
                }
                return { path: "/doitac/thong-ke" };
            }
            if (res.data.is_admin) {
                showAuthToast("Tài khoản Quản trị viên không thể truy cập trang Khách hàng!", "error");
                if (next) {
                    return next({ path: "/admin/thong-ke" });
                }
                return { path: "/admin/thong-ke" };
            }
            if (res.data.nguoi_dung) {
                localStorage.setItem("nguoi_dung", JSON.stringify(res.data.nguoi_dung));
            }
            if (res.data.doi_tac) {
                localStorage.setItem("doi_tac", JSON.stringify(res.data.doi_tac));
            }
            if (res.data.admin) {
                localStorage.setItem("admin", JSON.stringify(res.data.admin));
            }
            if (next) return next();
            return true;
        } else {
            xoaToanBoToken();
            showAuthToast("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!", "warning");
            if (next) {
                return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
            }
            return { path: "/dang-nhap", query: { redirect: redirectPath } };
        }
    } catch (err) {
        const httpStatus = err?.response?.status;
        // Chỉ xóa token khi backend trả về 401/403; tránh xóa nhầm khi mạng chậm / cold start sau deploy
        if (httpStatus === 401 || httpStatus === 403) {
            xoaToanBoToken();
            showAuthToast("Phiên đăng nhập đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại!", "warning");
            if (next) {
                return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
            }
            return { path: "/dang-nhap", query: { redirect: redirectPath } };
        }
        if (next) return next();
        return true;
    }
}

/**
 * Kiểm tra xác thực riêng cho Cổng Đối Tác (/doitac/*)
 * Chỉ cho phép tài khoản Đối tác (is_doi_tac = true) truy cập
 */
export async function checkLoginDoiTac(to, from) {
    const next = typeof arguments[2] === "function" ? arguments[2] : null;
    const anyToken = getStoredToken();

    const redirectPath = to ? to.fullPath : "/doitac/thong-ke";

    if (!anyToken) {
        showAuthToast("Vui lòng đăng nhập tài khoản Đối Tác để truy cập trang này!", "warning");
        if (next) {
            return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
        }
        return { path: "/dang-nhap", query: { redirect: redirectPath } };
    }

    try {
        const res = await api.get("/api/kiem-tra-dang-nhap");
        if (res.data && res.data.status == 1) {
            const isDoiTac = Boolean(res.data.is_doi_tac);

            if (!isDoiTac) {
                showAuthToast("Tài khoản của bạn không có quyền truy cập Cổng Đối Tác Doanh Nghiệp!", "error");
                if (next) {
                    return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
                }
                return { path: "/dang-nhap", query: { redirect: redirectPath } };
            }

            if (res.data.nguoi_dung) {
                localStorage.setItem("nguoi_dung", JSON.stringify(res.data.nguoi_dung));
            }
            if (res.data.doi_tac) {
                localStorage.setItem("doi_tac", JSON.stringify(res.data.doi_tac));
            }
            if (res.data.admin) {
                localStorage.setItem("admin", JSON.stringify(res.data.admin));
            }

            if (next) return next();
            return true;
        } else {
            xoaToanBoToken();
            showAuthToast("Phiên đăng nhập đối tác đã hết hạn. Vui lòng đăng nhập lại!", "warning");
            if (next) {
                return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
            }
            return { path: "/dang-nhap", query: { redirect: redirectPath } };
        }
    } catch (err) {
        const httpStatus = err?.response?.status;
        if (httpStatus === 401 || httpStatus === 403) {
            xoaToanBoToken();
            showAuthToast("Không thể xác thực quyền đối tác. Vui lòng đăng nhập lại!", "warning");
            if (next) {
                return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
            }
            return { path: "/dang-nhap", query: { redirect: redirectPath } };
        }
        if (next) return next();
        return true;
    }
}

/**
 * Kiểm tra xác thực riêng cho Cổng Quản Trị (/admin/*)
 */
export async function checkLoginAdmin(to, from) {
    const next = typeof arguments[2] === "function" ? arguments[2] : null;
    const anyToken = getStoredToken();

    const redirectPath = to ? to.fullPath : "/admin/thong-ke";

    if (!anyToken) {
        showAuthToast("Vui lòng đăng nhập tài khoản Quản Trị Viên để tiếp tục!", "warning");
        if (next) {
            return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
        }
        return { path: "/dang-nhap", query: { redirect: redirectPath } };
    }

    try {
        const res = await api.get("/api/kiem-tra-dang-nhap");
        if (res.data && res.data.status == 1) {
            const isAdmin = Boolean(res.data.is_admin);

            if (!isAdmin) {
                showAuthToast("Tài khoản của bạn không có quyền Quản Trị Hệ Thống!", "error");
                if (next) {
                    return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
                }
                return { path: "/dang-nhap", query: { redirect: redirectPath } };
            }

            if (res.data.nguoi_dung) {
                localStorage.setItem("nguoi_dung", JSON.stringify(res.data.nguoi_dung));
            }
            if (res.data.admin) {
                localStorage.setItem("admin", JSON.stringify(res.data.admin));
            }

            if (next) return next();
            return true;
        } else {
            xoaToanBoToken();
            showAuthToast("Phiên đăng nhập quản trị đã hết hạn. Vui lòng đăng nhập lại!", "warning");
            if (next) {
                return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
            }
            return { path: "/dang-nhap", query: { redirect: redirectPath } };
        }
    } catch (err) {
        const httpStatus = err?.response?.status;
        if (httpStatus === 401 || httpStatus === 403) {
            xoaToanBoToken();
            showAuthToast("Không thể xác thực quyền quản trị. Vui lòng đăng nhập lại!", "warning");
            if (next) {
                return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
            }
            return { path: "/dang-nhap", query: { redirect: redirectPath } };
        }
        if (next) return next();
        return true;
    }
}

/**
 * Chặn tài khoản Đối tác / Admin đang đăng nhập truy cập các trang public của Khách hàng (/client/*)
 */
export async function checkPublicClientAccess() {
    const staffToken = getStoredToken(["token_doitac", "token_admin"]);
    const anyToken = staffToken || getStoredToken(["xs", "token", "nguoi_dung_token"]);
    if (!anyToken) {
        return true;
    }
    try {
        const res = await api.get("/api/kiem-tra-dang-nhap");
        if (res.data && res.data.status == 1) {
            if (res.data.is_doi_tac) {
                showAuthToast("Tài khoản Đối tác không thể truy cập trang Khách hàng!", "error");
                return { path: "/doitac/thong-ke" };
            }
            if (res.data.is_admin) {
                showAuthToast("Tài khoản Quản trị viên không thể truy cập trang Khách hàng!", "error");
                return { path: "/admin/thong-ke" };
            }
        }
    } catch (e) {
        // Nếu token lỗi/hết hạn ở trang public thì vẫn cho xem trang public bình thường
    }
    return true;
}

export default checkLogin;
