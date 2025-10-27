import './assets/main.css'
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.js"

import { createApp } from 'vue'
import App from './App.vue'
import { router } from './routes'

// const router = createRouter ({
//     history: createWebHashHistory(),
//     routes,
//     scrollBehavior (to, from, savedPosition) {
//         return {top:0}
//     }
// })

createApp(App).use(router)
createApp(App).mount('#app')
