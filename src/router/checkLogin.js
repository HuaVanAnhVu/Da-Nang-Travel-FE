import api from "@/axios";
import { useToast } from "vue-toast-notification";

let lastToastTime = 0;
let lastToastMsg = "";

export function showAuthToast(message, type = "warning") {
    const now = Date.now();
    if (now - lastToastTime < 2500 && lastToastMsg === message) {
        return;
    }
    lastToastTime = now;
    lastToastMsg = message;
    try {
        const toast = useToast();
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

/**
 * Kiểm tra xác thực đăng nhập chung
 * Hỗ trợ cả Vue Router 4 (return location/true) và callback next()
 */
export async function checkLogin(to, from) {
    const next = typeof arguments[2] === "function" ? arguments[2] : null;
    const tokenAdmin = localStorage.getItem("token_admin");
    const tokenDoiTac = localStorage.getItem("token_doitac");
    const tokenGeneral = localStorage.getItem("xs")
        || localStorage.getItem("token")
        || localStorage.getItem("nguoi_dung_token")
        || localStorage.getItem("token_client");
    const anyToken = tokenAdmin || tokenDoiTac || tokenGeneral;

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
        xoaToanBoToken();
        showAuthToast("Phiên đăng nhập đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại!", "warning");
        if (next) {
            return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
        }
        return { path: "/dang-nhap", query: { redirect: redirectPath } };
    }
}

/**
 * Kiểm tra xác thực riêng cho Cổng Đối Tác (/doitac/*)
 * Yêu cầu tài khoản phải có quyền Đối tác (is_doi_tac = true) hoặc Admin
 */
export async function checkLoginDoiTac(to, from) {
    const next = typeof arguments[2] === "function" ? arguments[2] : null;
    const tokenDoiTac = localStorage.getItem("token_doitac");
    const tokenAdmin = localStorage.getItem("token_admin");
    const tokenGeneral = localStorage.getItem("xs")
        || localStorage.getItem("token")
        || localStorage.getItem("nguoi_dung_token");
    const anyToken = tokenDoiTac || tokenAdmin || tokenGeneral;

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
            const isAdmin = Boolean(res.data.is_admin);

            if (!isDoiTac && !isAdmin) {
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
        xoaToanBoToken();
        showAuthToast("Không thể xác thực quyền đối tác. Vui lòng đăng nhập lại!", "warning");
        if (next) {
            return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
        }
        return { path: "/dang-nhap", query: { redirect: redirectPath } };
    }
}

/**
 * Kiểm tra xác thực riêng cho Cổng Quản Trị (/admin/*)
 */
export async function checkLoginAdmin(to, from) {
    const next = typeof arguments[2] === "function" ? arguments[2] : null;
    const tokenAdmin = localStorage.getItem("token_admin");
    const tokenGeneral = localStorage.getItem("xs")
        || localStorage.getItem("token")
        || localStorage.getItem("nguoi_dung_token");
    const anyToken = tokenAdmin || tokenGeneral;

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
        xoaToanBoToken();
        showAuthToast("Không thể xác thực quyền quản trị. Vui lòng đăng nhập lại!", "warning");
        if (next) {
            return next({ path: "/dang-nhap", query: { redirect: redirectPath } });
        }
        return { path: "/dang-nhap", query: { redirect: redirectPath } };
    }
}

export default checkLogin;
