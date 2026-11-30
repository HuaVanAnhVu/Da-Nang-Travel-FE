export const confirmState = {
    visible: false,
    title: 'Xác nhận thao tác',
    message: '',
    confirmText: 'Đồng ý',
    cancelText: 'Hủy bỏ',
    variant: 'danger',
    resolver: null,
};

let confirmListener = null;

export function dangKyLangNgheXacNhan(listener) {
    confirmListener = listener;
}

function dongBoTrangThai() {
    if (typeof confirmListener === 'function') {
        confirmListener({ ...confirmState });
    }
}

export function xacNhanDialog(options) {
    const opts = typeof options === 'string' ? { message: options } : (options || {});
    return new Promise((resolve) => {
        confirmState.title = opts.title || 'Xác nhận thao tác';
        confirmState.message = opts.message || 'Bạn có chắc chắn muốn thực hiện thao tác này?';
        confirmState.confirmText = opts.confirmText || 'Đồng ý';
        confirmState.cancelText = opts.cancelText || 'Hủy bỏ';
        confirmState.variant = opts.variant || 'danger';
        confirmState.resolver = resolve;
        confirmState.visible = true;
        dongBoTrangThai();
    });
}

export function dongXacNhanDialog(result) {
    const resolve = confirmState.resolver;
    confirmState.visible = false;
    confirmState.resolver = null;
    dongBoTrangThai();
    if (resolve) resolve(Boolean(result));
}
