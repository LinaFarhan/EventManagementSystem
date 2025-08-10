 <template>
  <div class="space-y-8">
    <h1 class="text-2xl font-bold">⚙ الإعدادات</h1>

    <!-- Theme Toggle -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 rounded bg-gray-100 dark:bg-gray-800">
      <label class="font-medium">🌓 الوضع</label>
      <button 
        @click="toggleDark" 
        class="px-4 py-2 rounded bg-gray-300 dark:bg-gray-700 text-black dark:text-white hover:opacity-80"
      >
        {{ isDarkMode ? '☀️ الوضع الفاتح' : '🌙 الوضع الليلي' }}
      </button>
    </div>

    <!-- Reset All -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 rounded bg-red-100 dark:bg-red-900">
      <label class="font-medium text-red-700 dark:text-red-300">🔄 إعادة ضبط النظام بالكامل</label>
      <button 
        @click="resetAll" 
        class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
      >
        مسح كل البيانات
      </button>
    </div>

    <!-- Clear Events -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 rounded bg-yellow-100 dark:bg-yellow-900">
      <label class="font-medium">🗑 مسح جميع الفعاليات</label>
      <button 
        @click="clearEvents" 
        class="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
      >
        مسح الفعاليات
      </button>
    </div>

    <!-- Clear Speakers -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 rounded bg-yellow-100 dark:bg-yellow-900">
      <label class="font-medium">🗑 مسح جميع المتحدثين</label>
      <button 
        @click="clearSpeakers" 
        class="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
      >
        مسح المتحدثين
      </button>
    </div>
  </div>
</template>
