<template>
  <div>
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold">📋 كل الفعاليات</h1>
      <router-link
        to="/addevent"
        class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        ➕ إضافة فعالية
      </router-link>
    </div>

    <!-- حقل البحث -->
    <div class="mb-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="ابحث عن فعالية..."
        class="w-full p-2 rounded border border-gray-300"
      />
    </div>

    <!-- جدول الفعاليات -->
    <table class="w-full table-auto border-collapse bg-white dark:bg-gray-800">
      <thead>
        <tr class="bg-gray-200 dark:bg-gray-700 text-left">
          <th class="p-3">العنوان</th>
          <th class="p-3">الموقع</th>
           <th class="p-3">الوقت</th>
          <th class="p-3">التاريخ</th>
          <th class="p-3">المتحدثين</th>
          <th class="p-3">الجمهور</th>
          <th class="p-3 text-center">العمليات</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="event in filteredEvents"
          :key="event.id"
          class="border-b hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <td class="p-3">{{ event.title }}</td>
          <td class="p-3">{{ event.location }}</td>
           <td class="p-3">{{ event.time }}</td>
          <td class="p-3">{{ event.date }}</td>
 <td class="p-3">
  {{ Array.isArray(event.speakers) ? event.speakers.join(', ') : event.speakers || 'غير محدد' }}
</td>
<td class="p-3">
  {{ Array.isArray(event.audience) ? event.audience.join(', ') : event.audience || 'غير محدد' }}
</td>

          <td class="p-3 text-center space-x-2">
      <router-link
  :to="`/details/${event.id}`"
  class="text-blue-500 hover:underline"
>
  عرض
</router-link>

<router-link
  :to="`/edit/${event.id}`"
  class="text-green-600 hover:underline"
>
  تعديل
</router-link>

            <button
              @click="deleteEvent(event.id)"
              class="text-red-500 hover:underline"
            >
              حذف
            </button>
          </td>
        </tr>
        <tr v-if="filteredEvents.length === 0">
          <td colspan="6" class="p-4 text-center text-gray-500 dark:text-gray-400">
            لا توجد نتائج مطابقة.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useToast } from 'vue-toastification'

const toast = useToast()
const events = ref([])
const searchQuery = ref('')

function loadEvents() {
  const saved = localStorage.getItem('events')
  events.value = saved ? JSON.parse(saved) : []
}

function deleteEvent(id) {
   if (confirm("هل تريد الحذف بالفعل؟")){
  events.value = events.value.filter(e => e.id !== id)
  localStorage.setItem('events', JSON.stringify(events.value))
  toast.success('تم حذف الفعالية بنجاح')}
}

const filteredEvents = computed(() => {
  if (!searchQuery.value) return events.value
  return events.value.filter(event =>
    event.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

onMounted(() => {
  loadEvents()
})
</script>