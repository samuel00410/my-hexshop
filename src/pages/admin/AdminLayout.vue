<template>
  <Navbar />
  <div class="container-fluid">
    <router-view />
  </div>
  <Toast ref="toastRef" />
</template>

<script setup lang="ts">
import Navbar from "../../components/Navbar.vue";
import { ref, onMounted, provide } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import Toast from "../../components/Toast.vue";

const apiUrl = import.meta.env.VITE_API_URL;
const router = useRouter();
const toastRef = ref<InstanceType<typeof Toast> | null>(null);

provide("toast", {
  showSuccess(title: string, message: string) {
    toastRef.value?.showToast(title, message, "success");
  },
  showError(title: string, message: string) {
    toastRef.value?.showToast(title, message, "error");
  },
  showWarning(title: string, message: string) {
    toastRef.value?.showToast(title, message, "warning");
  },
});

// 檢查使用者是否已登入
const checkLogin = async () => {
  const token = localStorage.getItem("hexToken");

  try {
    const res = await axios.post(
      `${apiUrl}/api/user/check`,
      {},
      {
        headers: {
          Authorization: token,
        },
      }
    );

    if (!res.data.success) {
      router.push("/login");
    }
  } catch (err) {
    console.error("驗證失敗:", err);
    router.push("/login");
  }
};

onMounted(() => {
  checkLogin();
});
</script>
