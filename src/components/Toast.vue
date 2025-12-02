<template>
  <div class="position-fixed top-0 end-0 p-3" style="z-index: 11">
    <div
      ref="toastEl"
      class="toast"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div class="toast-header" :class="headerColorClass">
        <strong class="me-auto">{{ currentTitle }}</strong>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="toast"
          aria-label="Close"
        ></button>
      </div>
      <div class="toast-body">{{ currentMessage }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Toast from "bootstrap/js/dist/toast";
import { ref, onMounted, computed } from "vue";

let toastEl = ref<HTMLElement | null>(null);
let toastInstance: Toast | null = null;

const currentTitle = ref("");
const currentMessage = ref("");
const currentType = ref<"success" | "error" | "warning">("success");

const headerColorClass = computed(() => {
  switch (currentType.value) {
    case "success":
      return "bg-success text-white";
    case "error":
      return "bg-danger text-white";
    case "warning":
      return "bg-warning text-dark";
    default:
      return "";
  }
});

const showToast = (
  title: string,
  message: string,
  type: "success" | "error" | "warning" = "success"
) => {
  toastInstance?.show();
  currentTitle.value = title;
  currentMessage.value = message;
  currentType.value = type;
};

onMounted(() => {
  if (toastEl.value) {
    toastInstance = new Toast(toastEl.value, {
      autohide: true, // 自動隱藏
      delay: 3000, // 3 秒後消失
    });
  }
});

defineExpose({
  showToast,
});
</script>
