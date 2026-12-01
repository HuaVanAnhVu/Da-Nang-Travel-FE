import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './axios'

import ClientLayout from './layout/wrapper/client.vue'
import DoiTacLayout from './layout/wrapper/doitac.vue'
import AdminLayout from './layout/wrapper/admin.vue'
import BlankLayout from './layout/wrapper/blank.vue'

import ToastPlugin from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-bootstrap.css';
import './assets/css/pure-black-white-theme.css';
import { xacNhanDialog } from './utils/confirmDialog';
import { choPhepHienToast } from './router/checkLogin';

// MapLibre GL JS (OpenFreeMap) toàn hệ thống
import './utils/openfreemap';

const app = createApp(App)

app.use(router)
app.use(ToastPlugin, {
    position: 'top-right',
    duration: 3000
})

// Chống hiển thị trùng lặp toast cùng nội dung trong 2 giây trên toàn dự án
const rawToast = app.config.globalProperties.$toast;
if (rawToast) {
    ['success', 'error', 'warning', 'info', 'default'].forEach((loai) => {
        const originalFn = rawToast[loai];
        if (typeof originalFn === 'function') {
            rawToast[loai] = (message, options) => {
                if (!choPhepHienToast(message, loai, 2000)) return;
                return originalFn.call(rawToast, message, options);
            };
        }
    });
}

app.config.globalProperties.$xacNhan = xacNhanDialog;


// Đăng ký Layout cho 3 tác nhân: Client, DoiTac, Admin & Blank
app.component("client-layout", ClientLayout);
app.component("default-layout", ClientLayout);
app.component("doitac-layout", DoiTacLayout);
app.component("doi-tac-layout", DoiTacLayout);
app.component("admin-layout", AdminLayout);
app.component("blank-layout", BlankLayout);

app.mount("#app")