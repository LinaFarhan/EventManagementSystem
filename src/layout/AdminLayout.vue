<template>
  <div :class="{ dark: isDark }" class="min-h-screen">
    <div class="flex bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen">

      <!-- الشريط الجانبي -->
      <Sidebar v-show="sidebarVisible" class="hidden md:block" />

      <!-- المحتوى الرئيسي -->
      <div class="flex-1 flex flex-col min-h-screen">

        <!-- الشريط العلوي -->
        <Navbar @toggle-sidebar="toggleSidebar" />

        <!-- محتوى الصفحات -->
        <main class="flex-1 p-6 overflow-auto">
          <router-view />
        </main>

      </div>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '@/components/Sidebar.vue'
import Navbar from '@/components/Navbar.vue'
import { useDarkMode } from '@/composables/darkmode'
import { ref } from 'vue'

const { isDark } = useDarkMode()
const sidebarVisible = ref(true)

function toggleSidebar() {
  sidebarVisible.value = !sidebarVisible.value
}
</script>

<style scoped>
/* تحسين التمرير */
main {
  scrollbar-width: thin;
  scrollbar-color: rgba(100, 100, 100, 0.5) transparent;
}
main::-webkit-scrollbar {
  width: 6px;
}
main::-webkit-scrollbar-thumb {
  background-color: rgba(100, 100, 100, 0.5);
  border-radius: 10px;
}
</style>