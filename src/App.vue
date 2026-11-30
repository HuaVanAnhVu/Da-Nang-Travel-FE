<template>
  <component :is="layout">
      <router-view></router-view>
  </component>

  <!-- Global In-App Confirmation Modal (replaces native browser confirm()) -->
  <div v-if="confirmState.visible" class="global-confirm-backdrop" @click.self="chonXacNhan(false)">
    <div class="global-confirm-dialog card border-0 rounded-4 shadow-lg overflow-hidden">
      <div class="card-body p-4">
        <div class="d-flex align-items-start gap-3 mb-3">
          <div
            class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
            :class="confirmState.variant === 'danger' ? 'bg-danger-subtle text-danger' : 'bg-primary-subtle text-primary'"
            style="width: 44px; height: 44px;"
          >
            <i class="bx fs-4" :class="confirmState.variant === 'danger' ? 'bx-error-circle' : 'bx-help-circle'"></i>
          </div>
          <div>
            <h5 class="fw-bold text-dark mb-1" style="font-size: 1.02rem;">{{ confirmState.title }}</h5>
            <p class="text-secondary mb-0" style="font-size: 0.9rem; line-height: 1.5;">{{ confirmState.message }}</p>
          </div>
        </div>
        <div class="d-flex justify-content-end gap-2 pt-2">
          <button type="button" class="btn btn-light rounded-pill px-4 fw-semibold" @click="chonXacNhan(false)">
            {{ confirmState.cancelText }}
          </button>
          <button
            type="button"
            class="btn rounded-pill px-4 fw-bold text-white"
            :class="confirmState.variant === 'danger' ? 'btn-danger' : 'btn-primary'"
            @click="chonXacNhan(true)"
          >
            {{ confirmState.confirmText }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { confirmState, dangKyLangNgheXacNhan, dongXacNhanDialog } from './utils/confirmDialog';

const default_layout = "default";
export default {
  data() {
    return {
      confirmState: { ...confirmState },
    };
  },
  computed: {
    layout() {
      return (this.$route.meta.layout || default_layout) + "-layout";
    },
  },
  mounted() {
    dangKyLangNgheXacNhan((state) => {
      this.confirmState = state;
    });
  },
  methods: {
    chonXacNhan(result) {
      dongXacNhanDialog(result);
    },
  },
};
</script>
<style>
.global-confirm-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 99999;
}

.global-confirm-dialog {
  max-width: 440px;
  width: 100%;
  background: #fff;
  animation: globalConfirmFadeIn 0.16s ease-out;
}

@keyframes globalConfirmFadeIn {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
