<template>
  <div
    class="modal fade"
    id="myModal"
    tabindex="-1"
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
    ref="modalEl"
  >
    <div class="modal-dialog modal-xl" role="document">
      <div class="modal-content border-0">
        <div class="modal-header bg-dark text-white">
          <h5 class="modal-title" id="exampleModalLabel">
            <span>{{ isEdit ? "編輯產品" : "新增產品" }}</span>
          </h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body">
          <div class="row">
            <div class="col-sm-4">
              <div class="mb-3">
                <label for="image" class="form-label">輸入圖片網址</label>
                <input
                  v-model="formData.imageUrl"
                  type="text"
                  class="form-control"
                  id="image"
                  placeholder="請輸入圖片連結"
                />
              </div>
              <div class="mb-3">
                <label for="customFile" class="form-label"
                  >或 上傳圖片
                  <i class="fas fa-spinner fa-spin"></i>
                </label>
                <input
                  ref="inputFile"
                  type="file"
                  id="customFile"
                  class="form-control"
                  @change="uploadFile"
                />
              </div>
              <img class="img-fluid" alt="" />

              <!-- <div class="mt-5">
                <div class="mb-3 input-group">
                  <input
                    v-model="formData.imagesUrl"
                    type="url"
                    class="form-control form-control"
                    placeholder="請輸入連結"
                  />
                  <button type="button" class="btn btn-outline-danger">
                    移除
                  </button>
                </div>
                <div>
                  <button
                    class="btn btn-outline-primary btn-sm d-block w-100"
                  >
                    新增圖片
                  </button>
                </div>
              </div> -->
            </div>
            <div class="col-sm-8">
              <div class="mb-3">
                <label for="title" class="form-label">標題</label>
                <input
                  v-model="formData.title"
                  type="text"
                  class="form-control"
                  id="title"
                  placeholder="請輸入標題"
                />
              </div>

              <div class="row gx-2">
                <div class="mb-3 col-md-6">
                  <label for="category" class="form-label">分類</label>
                  <input
                    v-model="formData.category"
                    type="text"
                    class="form-control"
                    id="category"
                    placeholder="請輸入分類"
                  />
                </div>
                <div class="mb-3 col-md-6">
                  <label for="price" class="form-label">單位</label>
                  <input
                    v-model="formData.unit"
                    type="text"
                    class="form-control"
                    id="unit"
                    placeholder="請輸入單位"
                  />
                </div>
              </div>

              <div class="row gx-2">
                <div class="mb-3 col-md-6">
                  <label for="origin_price" class="form-label">原價</label>
                  <input
                    v-model.number="formData.origin_price"
                    type="number"
                    class="form-control"
                    id="origin_price"
                    placeholder="請輸入原價"
                  />
                </div>
                <div class="mb-3 col-md-6">
                  <label for="price" class="form-label">售價</label>
                  <input
                    v-model.number="formData.price"
                    type="number"
                    class="form-control"
                    id="price"
                    placeholder="請輸入售價"
                  />
                </div>
              </div>
              <hr />

              <div class="mb-3">
                <label for="description" class="form-label">產品描述</label>
                <textarea
                  v-model="formData.description"
                  type="text"
                  class="form-control"
                  id="description"
                  placeholder="請輸入產品描述"
                ></textarea>
              </div>
              <div class="mb-3">
                <label for="content" class="form-label">說明內容</label>
                <textarea
                  v-model="formData.content"
                  type="text"
                  class="form-control"
                  id="content"
                  placeholder="請輸入產品說明內容"
                ></textarea>
              </div>
              <div class="mb-3">
                <div class="form-check">
                  <input
                    v-model="formData.is_enabled"
                    class="form-check-input"
                    type="checkbox"
                    :true-value="1"
                    :false-value="0"
                    id="is_enabled"
                  />
                  <label class="form-check-label" for="is_enabled">
                    是否啟用
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-outline-secondary"
            data-bs-dismiss="modal"
            @click="closeModal"
          >
            取消
          </button>
          <button type="button" class="btn btn-primary" @click="submitProduct">
            確認
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product, ProductForm } from "../types/product";
import Modal from "bootstrap/js/dist/modal";
import { ref, onMounted, watch, computed, inject } from "vue";
import axios from "axios";

const props = defineProps<{
  product?: Product;
}>();

const emit = defineEmits<{
  (e: "refresh"): void;
}>();

const toast = inject<{
  showSuccess(title: string, message: string): void;
  showError(title: string, message: string): void;
  showWarning(title: string, message: string): void;
}>("toast");

onMounted(() => {
  if (modalEl.value) {
    modalInstance = new Modal(modalEl.value);
  }

  // 監聽 Modal 關閉事件
  modalEl.value?.addEventListener("hidden.bs.modal", () => {
    resetModal(); // 執行清空邏輯
  });
});

const modalEl = ref<HTMLElement | null>(null);
let modalInstance: Modal | null = null;
const inputFile = ref<HTMLInputElement | null>(null);

const formData = ref<ProductForm>({
  title: "",
  category: "",
  unit: "",
  origin_price: 0,
  price: 0,
  description: "",
  content: "",
  is_enabled: 0,
  imageUrl: "",
});

const isEdit = computed(() => {
  return props.product !== undefined;
});

const openModal = () => {
  modalInstance?.show();
};

const closeModal = () => {
  modalInstance?.hide();
  resetModal();
};

const resetModal = () => {
  formData.value = {
    title: "",
    category: "",
    unit: "",
    origin_price: 0,
    price: 0,
    description: "",
    content: "",
    is_enabled: 0,
    imageUrl: "",
  };

  // 清空檔案選擇
  if (inputFile.value) {
    inputFile.value.value = "";
  }
};

const submitProduct = async () => {
  if (isEdit.value) {
    await updateProduct();
  } else {
    await createProduct();
  }
};

const createProduct = async () => {
  const token = localStorage.getItem("hexToken");
  const api = `${import.meta.env.VITE_API_URL}/api/${
    import.meta.env.VITE_API_PATH
  }/admin/product`;

  try {
    const res = await axios.post(
      api,
      { data: formData.value },
      {
        headers: {
          Authorization: token,
        },
      }
    );
    if (res.data.success) {
      emit("refresh");
      toast?.showSuccess("新增產品成功", "產品已新增至列表");
    }
  } catch (err: any) {
    const errorMsg = err.response.data.message;
    if (Array.isArray(errorMsg)) {
      toast?.showError("新增產品失敗", errorMsg.join("、"));
    } else {
      console.error("新增產品失敗:", err);
      toast?.showError("新增產品失敗", "產品新增失敗，請稍後再試");
    }
  } finally {
    closeModal();
  }
};

const updateProduct = async () => {
  const token = localStorage.getItem("hexToken");
  const api = `${import.meta.env.VITE_API_URL}/api/${
    import.meta.env.VITE_API_PATH
  }/admin/product/${props.product?.id}`;

  try {
    const res = await axios.put(
      api,
      { data: formData.value },
      {
        headers: {
          Authorization: token,
        },
      }
    );

    if (res.data.success) {
      resetModal();
      emit("refresh");
      toast?.showSuccess("更新產品成功", "產品已成功更新");
    }
  } catch (err: any) {
    const errorMsg = err.response.data.message;
    if (Array.isArray(errorMsg)) {
      toast?.showError("更新產品失敗", errorMsg.join("、"));
    } else {
      console.error("更新產品失敗:", err);
      toast?.showError("更新產品失敗", "產品更新失敗，請稍後再試");
    }
  } finally {
    closeModal();
  }
};

// 上傳圖片
const uploadFile = () => {
  const uploadedFiles = inputFile.value.files[0];
  console.dir(uploadedFiles);

  const uploadFormData = new FormData();
  uploadFormData.append("file-to-upload", uploadedFiles as Blob);

  const token = localStorage.getItem("hexToken");

  const api = `${import.meta.env.VITE_API_URL}/api/${
    import.meta.env.VITE_API_PATH
  }/admin/upload`;

  axios
    .post(api, uploadFormData, {
      headers: {
        Authorization: token,
      },
    })
    .then((res) => {
      console.log(res.data);
      if (res.data.success) {
        formData.value.imageUrl = res.data.imageUrl;
      }
    });
};

watch(
  () => props.product,
  (newProduct) => {
    if (newProduct) {
      formData.value = {
        title: newProduct.title,
        category: newProduct.category,
        unit: newProduct.unit,
        origin_price: newProduct.origin_price,
        price: newProduct.price,
        description: newProduct.description || "",
        content: newProduct.content || "",
        is_enabled: newProduct.is_enabled,
        imageUrl: newProduct.imageUrl || "",
      };
    } else {
      resetModal();
    }
  },
  { immediate: true }
);

defineExpose({
  openModal,
});
</script>
