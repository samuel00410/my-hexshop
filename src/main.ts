import { createApp } from "vue";
import "./assets/all.scss";
import App from "./App.vue";
import router from "./router";
import Loading from "vue-loading-overlay";
import "vue-loading-overlay/dist/css/index.css";

const app = createApp(App);

app.use(router);
app.component("Loading", Loading);
app.mount("#app");
