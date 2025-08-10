<template>
  <div class="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
    <!-- الشريط الجانبي -->
    <Sidebar ref="sidebar" />

    <!-- المحتوى الرئيسي -->
    <div class="flex-1 flex flex-col">
      <!-- شريط التنقل العلوي -->
      <Navbar @toggle-sidebar="toggleSidebar" />

      <!-- محتوى الصفحات -->
      <main class="flex-1 p-6 overflow-y-auto w-full">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import Navbar from './components/Navbar.vue'
import { useDarkMode } from '@/composables/darkMode'

useDarkMode()

const sidebar = ref(null)

function toggleSidebar() {
  if (sidebar.value?.open !== undefined) {
    sidebar.value.open = !sidebar.value.open
  }
}
</script>
