<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">還沒想好Logo</router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item">
            <router-link class="nav-link" to="/">首頁</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/dashboard/products"
              >產品</router-link
            >
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="#">訂單</router-link>
          </li>
          <li class="nav-item">
            <button class="nav-link" @click.prevent="logOut">登出</button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();

const logOut = async () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const token = localStorage.getItem("hexToken");

  try {
    const res = await axios.post(
      `${apiUrl}/logout`,
      {},
      { headers: { Authorization: token } }
    );
    if (res.data.success) {
      router.push("/login");
    }
  } catch (err) {
    console.error("登出失敗:", err);
  } finally {
    localStorage.removeItem("hexToken");
    localStorage.removeItem("hexTokenExpired");
  }
};
</script>
