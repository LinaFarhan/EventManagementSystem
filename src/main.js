 import { createApp } from 'vue'        // <-- هذا السطر مهم
import './assets/main.css'
import App from './App.vue'
import router from './router/index.js'

// استيراد Toastification
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import { useDarkMode } from '@/composables/darkmode.js'
// استيراد Pinia
import { createPinia } from 'pinia'

/* // استعادة الوضع من localStorage عند بدء التشغيل
if (localStorage.theme === 'dark') {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.remove('dark')
}
 */
// إنشاء تطبيق Vue
const app = createApp(App)

// إنشاء Pinia
const pinia = createPinia()

// استخدام Pinia و Toast و Router
app.use(pinia)
app.use(Toast)
app.use(router)

// ربط التطبيق بعنصر DOM
app.mount('#app')
