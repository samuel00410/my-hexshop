<template>
  <nav aria-label="Page navigation example">
    <ul class="pagination justify-content-center">
      <li class="page-item">
        <a
          class="page-link"
          :class="{ disabled: !pages.has_pre }"
          href="#"
          aria-label="Previous"
          @click.prevent="$emit('page-changed', pages.current_page - 1)"
        >
          <span aria-hidden="true">&laquo;</span>
        </a>
      </li>
      <li class="page-item" v-for="page in pages.total_pages" :key="page">
        <a
          class="page-link"
          :class="{ active: page === pages.current_page }"
          href="#"
          @click.prevent="$emit('page-changed', page)"
          >{{ page }}</a
        >
      </li>
      <li class="page-item">
        <a
          class="page-link"
          :class="{ disabled: !pages.has_next }"
          href="#"
          aria-label="Next"
          @click.prevent="$emit('page-changed', pages.current_page + 1)"
        >
          <span aria-hidden="true">&raquo;</span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { watch } from "vue";
import type { Tpagination } from "../types/product";

const props = defineProps<{
  pages: Tpagination;
}>();

const emit = defineEmits<{
  (e: "page-changed", page: number): void;
}>();
</script>
