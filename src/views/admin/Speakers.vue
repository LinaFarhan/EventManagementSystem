 
<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">🎤 إدارة المتحدثين</h1>

    <!--   المتحدث  إضافة أو تعديل -->
    <form @submit.prevent="editingId ? updateSpeaker() : addSpeaker()" class="mb-6 space-y-4">
      <div>
        <label class="block mb-1">الاسم</label>
        <input v-model="form.name" type="text" class="w-full p-2 border rounded" required />
      </div>

      <div>
        <label class="block mb-1">السيرة الذاتية</label>
        <textarea v-model="form.bio" rows="3" class="w-full p-2 border rounded" required></textarea>
      </div>

      <div class="flex gap-3">
        <button type="submit" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          {{ editingId ? '💾 حفظ التعديلات' : '➕ إضافة متحدث' }}
        </button>

        <button
          v-if="editingId"
          type="button"
          @click="cancelEdit"
          class="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          إلغاء
        </button>
      </div>
    </form>

    <!-- جدول المتحدثين -->
    <table class="w-full table-auto border-collapse bg-white dark:bg-gray-800">
      <thead>
        <tr class="bg-gray-200 dark:bg-gray-700 text-left">
          <th class="p-3">الاسم</th>
          <th class="p-3">السيرة</th>
          <th class="p-3 text-center">العمليات</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="speaker in speakers"
          :key="speaker.id"
          class="border-b hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <td class="p-3">{{ speaker.name }}</td>
          <td class="p-3">{{ speaker.bio }}</td>
          <td class="p-3 text-center space-x-2">
            <button @click="editSpeaker(speaker)" class="text-yellow-500 hover:underline">✏ تعديل</button>
            <button @click="deleteSpeaker(speaker.id)" class="text-red-500 hover:underline">🗑 حذف</button>
          </td>
        </tr>
        <tr v-if="speakers.length === 0">
          <td colspan="3" class="p-4 text-center text-gray-500 dark:text-gray-400">لا يوجد متحدثين حتى الآن.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'

const toast = useToast()

const speakers = ref([])
const form = ref({ name: '', bio: '' })
const editingId = ref(null)

function loadSpeakers() {
  const saved = localStorage.getItem('speakers')
  speakers.value = saved ? JSON.parse(saved) : []
}

function saveSpeakers() {
  localStorage.setItem('speakers', JSON.stringify(speakers.value))
}

function addSpeaker() {
  const newSpeaker = { ...form.value, id: Date.now() }
  speakers.value.push(newSpeaker)
  saveSpeakers()
  form.value = { name: '', bio: '' }
  toast.success('تمت إضافة المتحدث بنجاح  ')
}

function editSpeaker(speaker) {
  form.value = { name: speaker.name, bio: speaker.bio }
  editingId.value = speaker.id
}

function updateSpeaker() {
  const index = speakers.value.findIndex(s => s.id === editingId.value)
  if (index !== -1) {
    speakers.value[index] = { ...form.value, id: editingId.value }
    saveSpeakers()
    cancelEdit()
    toast.success('تم تحديث بيانات المتحدث  ')
  }

  const events = JSON.parse(localStorage.getItem('events') || '[]')
  for (const event of events) {
    if (Array.isArray(event.speakers)) {
      event.speakers = event.speakers.map(s => {
        if (typeof s === 'object' && s.id === editingId.value) {
          return { ...s, name: form.value.name }
        }
        return s
      })
    }
  }
  localStorage.setItem('events', JSON.stringify(events))
}

function deleteSpeaker(id) {
  if (confirm("هل تريد الحذف بالفعل؟")) {
    speakers.value = speakers.value.filter(s => s.id !== id)
    saveSpeakers()
    if (editingId.value === id) cancelEdit()
    toast.success('تم حذف المتحدث  ')
  }
}


function cancelEdit() {
  editingId.value = null
  form.value = { name: '', bio: '' }
}

onMounted(() => {
  loadSpeakers()
})
</script>