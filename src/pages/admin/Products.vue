<template>
  <Loading :active="isLoading" />
  <div class="text-end">
    <button type="button" class="btn btn-primary" @click="openModal(true)">
      新增產品
    </button>
  </div>
  <table class="table mt-4">
    <thead>
      <tr>
        <th width="120">分類</th>
        <th>產品名稱</th>
        <th width="120">原價</th>
        <th width="120">售價</th>
        <th width="100">是否啟用</th>
        <th width="200">編輯</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="product in products" :key="product.id">
        <td>{{ product.category }}</td>
        <td>{{ product.title }}</td>
        <td class="text-right">{{ currencyFormat(product.origin_price) }}</td>
        <td class="text-right">{{ currencyFormat(product.price) }}</td>
        <td>
          <span v-if="product.is_enabled" class="text-success"> 啟用 </span>
          <span v-else class="text-danger"> 未啟用 </span>
        </td>
        <td>
          <div class="btn-group">
            <button
              @click="openModal(false, product)"
              class="btn btn-outline-primary btn-sm"
            >
              編輯
            </button>
            <button
              class="btn btn-outline-danger btn-sm"
              @click="openDeleteModal(product)"
            >
              刪除
            </button>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
  <Pagination :pages="pagination" @pageChanged="updatePage" />

  <ProductModal
    ref="productModal"
    :product="tempProduct"
    @refresh="refreshPage"
  />
  <DeleteModal ref="deleteModal" @refresh="refreshPage" />
</template>

<script setup lang="ts">
import type {
  Product,
  ProductsResponse,
  Tpagination,
} from "../../types/product";
import { ref, onMounted } from "vue";
import axios from "axios";
import ProductModal from "../../components/ProductModal.vue";
import DeleteModal from "../../components/DeleteModal.vue";
import Pagination from "../../components/Pagination.vue";
import { currencyFormat } from "../../utils/format";

const isLoading = ref(false);
const products = ref<Product[]>([]);
const pagination = ref<Tpagination>({});
const tempProduct = ref<Product | undefined>(undefined);

const productModal = ref<InstanceType<typeof ProductModal> | null>(null);
const deleteModal = ref<InstanceType<typeof DeleteModal> | null>(null);

const updatePage = (page: number) => {
  getProducts(page);
};

const getProducts = async (page = 1) => {
  const token = localStorage.getItem("hexToken");

  const api = `${import.meta.env.VITE_API_URL}/api/${
    import.meta.env.VITE_API_PATH
  }/admin/products?page=${page}`;

  try {
    isLoading.value = true;
    const res = await axios.get<ProductsResponse>(api, {
      headers: {
        Authorization: token,
      },
    });
    if (res.data.success) {
      products.value = res.data.products;
      pagination.value = res.data.pagination;
    }
  } catch (err) {
    console.error("取得產品列表失敗:", err);
  } finally {
    isLoading.value = false;
  }
};

const openModal = (isNew: boolean, product?: Product) => {
  if (isNew) {
    tempProduct.value = undefined;
  } else if (product) {
    tempProduct.value = { ...product };
  }
  productModal.value?.openModal();
};

const openDeleteModal = (product: Product) => {
  deleteModal.value?.openDeleteModal(product);
};

const refreshPage = () => {
  getProducts();
};

onMounted(() => {
  getProducts();
});
</script>
