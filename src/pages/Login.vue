<template>
  <div class="container mt-5">
    <form @submit.prevent="signIn" class="row justify-content-center">
      <div class="col-md-6">
        <h1 class="h3 mb-3 font-weight-normal">請先登入</h1>
        <div class="mb-2">
          <label for="inputEmail" class="sr-only">Email address</label>
          <input
            v-model="user.username"
            type="email"
            id="inputEmail"
            class="form-control"
            placeholder="Email address"
            required
            autofocus
          />
        </div>
        <div class="mb-2">
          <label for="inputPassword" class="sr-only">Password</label>
          <input
            v-model="user.password"
            type="password"
            id="inputPassword"
            class="form-control"
            placeholder="Password"
            required
          />
        </div>

        <div class="text-end mt-4">
          <button class="btn btn-lg btn-primary btn-block" type="submit">
            登入
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";

const router = useRouter();

const apiUrl = import.meta.env.VITE_API_URL;

const user = ref({
  username: "",
  password: "",
});

const signIn = async () => {
  try {
    const res = await axios.post(`${apiUrl}/admin/signin`, user.value);

    const { token, expired } = res.data;
    if (res.data.success) {
      localStorage.setItem("hexToken", token);
      localStorage.setItem("hexTokenExpired", expired.toString());

      router.push("/dashboard");
    }
  } catch (error) {
    console.error("登入失敗:", error);
  }
};
</script>
