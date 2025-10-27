import { createApp } from "vue";
import App from "./App.vue";
import router from "./Routes";

var app = createApp(App);
app.config.globalProperties.$filters = {
  isPar(number) {
    if (number % 2 == 0) {
      return true;
    }
    return false;
  },
  getOperacion(number, i) {
    return   number + " x " + i ;
  },
  getResultado(number, i) {
   return number*i
  }
};

app.use(router).mount("#app");
