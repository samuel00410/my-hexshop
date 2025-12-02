import axios from "axios";

const request = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// 請求攔截器：自動加入 token
request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("hexToken");
    if (token) {
      config.headers.Authorization = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 響應攔截器：統一處理錯誤
request.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // token 過期或無效，跳轉到登入頁
      localStorage.removeItem("hexToken");
      localStorage.removeItem("hexTokenExpired");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default request;
