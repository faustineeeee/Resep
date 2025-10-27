import HomePage from "./components/pages/HomePage.vue";
import LoginPage from "./components/pages/LoginPage.vue";
import SignupPage from "./components/pages/SignupPage.vue";
import { createMemoryHistory, createRouter, createWebHistory} from 'vue-router'


const routes = [
    {path: "/", name: "homePage", component: HomePage},
    {path: "/signup", name: "signup", component: SignupPage},
    {path: "/login", name: "login", component: LoginPage},
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})