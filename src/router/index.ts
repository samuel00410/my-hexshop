import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
  // ==== 前台 =====
  {
    path: "/",
    name: "Home",
    component: () => import("../pages/Home.vue"),
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("../pages/Login.vue"),
  },

  // ==== 後台 (Admin) =====
  {
    path: "/dashboard",
    name: "Dashboard",
    component: () => import("../pages/Dashboard.vue"),
    children: [
      {
        path: "products",
        name: "Products",
        component: () => import("../pages/Products.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
