import { reactive } from 'vue';

export const confirmState = reactive({
    visible: false,
    title: 'Xác nhận thao tác',
    message: '',
    confirmText: 'Đồng ý',
    cancelText: 'Hủy bỏ',
    variant: 'danger',
    resolver: null,
});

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
    });
}

export function dongXacNhanDialog(result) {
    const resolve = confirmState.resolver;
    confirmState.visible = false;
    confirmState.resolver = null;
    if (resolve) resolve(Boolean(result));
}
