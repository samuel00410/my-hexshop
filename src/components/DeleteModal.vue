<template>
  <div
    class="modal fade"
    id="exampleModal"
    tabindex="-1"
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
    ref="modalEl"
  >
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header bg-danger text-white">
          <h5 class="modal-title" id="exampleModalLabel">刪除產品</h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body">是否刪除該產品 (刪除後將無法恢復)</div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-secondary"
            data-bs-dismiss="modal"
            @click="closeModal"
          >
            取消
          </button>
          <button type="button" class="btn btn-danger" @click="deleteProduct">
            刪除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from "../types/product";
import Modal from "bootstrap/js/dist/modal";
import axios from "axios";
import { ref, onMounted, inject } from "vue";

const emit = defineEmits<{
  (e: "refresh"): void;
}>();

const toast = inject<{
  showSuccess(title: string, message: string): void;
  showError(title: string, message: string): void;
}>("toast");

const modalEl = ref<HTMLElement | null>(null);
let modal: Modal | null = null;
const tempProduct = ref<Product | null>(null);

const openDeleteModal = (product: Product) => {
  tempProduct.value = product;
  modal?.show();
};

const closeModal = () => {
  modal?.hide();
};

const deleteProduct = async () => {
  try {
    if (!tempProduct.value) return;
    const token = localStorage.getItem("hexToken");
    const res = await axios.delete(
      `${import.meta.env.VITE_API_URL}/api/${
        import.meta.env.VITE_API_PATH
      }/admin/product/${tempProduct.value.id}`,
      {
        headers: {
          Authorization: token,
        },
      }
    );

    if (res.data.success) {
      emit("refresh");
      toast?.showSuccess("刪除產品成功", "產品已成功刪除");
    }
  } catch (error) {
    console.error("刪除產品失敗:", error);
    toast?.showError("刪除產品失敗", "產品刪除失敗，請稍後再試");
  } finally {
    closeModal();
  }
};

onMounted(() => {
  if (modalEl.value) {
    modal = new Modal(modalEl.value);
  }
});

defineExpose({
  openDeleteModal,
});
</script>
