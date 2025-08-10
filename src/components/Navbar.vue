<template>
  <header
    class="bg-white dark:bg-gray-800 shadow px-6 py-4 flex justify-between items-center"
  >
    <!-- زر إظهار/إخفاء الشريط الجانبي -->
    <button
      @click="$emit('toggle-sidebar')"
      class="text-2xl md:hidden p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      aria-label="Toggle Sidebar"
    >
      ☰
    </button>

    <!-- عنوان الصفحة -->
    <h1 class="text-xl font-semibold text-gray-800 dark:text-white">
      إدارة الفعاليات
    </h1>

    <!-- أزرار التحكم -->
    <div class="flex items-center gap-4">
      <!-- زر الوضع الداكن -->
      <button
        @click="toggleDark"
        class="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        aria-label="Toggle Dark Mode"
      >
        {{ isDark ? '🌞 الوضع الفاتح' : '🌙 الوضع الداكن' }}
      </button>

      <!-- اسم المستخدم -->
      <div class="flex items-center gap-2 cursor-default select-none text-gray-700 dark:text-gray-300">
        <span>👤</span>
        <span>مشرف</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useDarkMode } from '@/composables/darkmode'
const { isDark, toggleDark } = useDarkMode()
</script>