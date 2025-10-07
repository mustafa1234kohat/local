import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/tailwind.css' // ✅ Add this

const app = createApp(App)

app.use(router)

app.mount('#app')
