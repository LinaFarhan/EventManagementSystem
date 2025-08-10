<template>
  <aside
    :class="[
      'fixed top-0 left-0 h-full bg-white dark:bg-gray-900 border-r dark:border-gray-700 shadow transition-all duration-300',
      isExpanded ? 'w-64' : 'w-16'
    ]"
    @mouseenter="isExpanded = true"
    @mouseleave="isExpanded = false"
  >
    <nav class="flex flex-col h-full">
      <!-- الروابط -->
      <ul class="flex-1 mt-6 space-y-2">
        <li v-for="link in links" :key="link.name" class="group">
          <router-link
            :to="link.path"
            class="flex items-center gap-3 py-3 px-4 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md transition"
            :class="{ 'bg-gray-300 dark:bg-gray-700 font-semibold': route.path === link.path }"
          >
            <span class="text-xl">{{ link.icon }}</span>
            <span v-show="isExpanded" class="whitespace-nowrap">
              {{ link.name }}
            </span>
          </router-link>
        </li>
      </ul>

      <!-- زر الوضع الداكن -->
      <div class="p-4 border-t dark:border-gray-700">
        <button
          @click="toggleDark"
          class="w-full py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          {{ isDark ? '🌞 الوضع الفاتح' : '🌙 الوضع الداكن' }}
        </button>
      </div>
    </nav>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useDarkMode } from '@/composables/darkmode'

const isExpanded = ref(true)
const route = useRoute()
const { isDark, toggleDark } = useDarkMode()

// روابط لوحة التحكم
const links = [
  { name: 'الفعاليات', icon: '📋', path: '/admin/overview' },
  { name: 'إضافة فعالية', icon: '🗒', path: '/admin/addevent' },
  { name: 'المتحدثين', icon: '🎤', path: '/admin/speakers' },
  { name: 'الجمهور', icon: '👥', path: '/admin/audience' },
  { name: 'تصدير البيانات', icon: '📤', path: '/admin/exportdata' },
  { name: 'فحص التعارض', icon: '📅', path: '/admin/schedule' },
  { name: 'الإعدادات', icon: '⚙', path: '/admin/settings' }
]
</script>