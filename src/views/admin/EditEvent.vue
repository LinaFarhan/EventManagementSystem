 <template>
  <div class="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded shadow">
    <h1 class="text-2xl font-bold mb-4">✏ تعديل فعالية</h1>
    <form @submit.prevent="updateEvent">
      <div class="mb-4">
        <label class="block font-semibold mb-1">📌 العنوان</label>
        <input v-model="form.title" type="text" class="w-full p-2 border rounded" required />
      </div>

      <div class="mb-4">
        <label class="block font-semibold mb-1">📍 الموقع</label>
        <input v-model="form.location" type="text" class="w-full p-2 border rounded" required />
      </div>
       <div class="mb-4">
        <label class="block font-semibold mb-1">📅الوقت</label>
        <input v-model="form.time" type="time" class="w-full p-2 border rounded" required />
      </div>

      <div class="mb-4">
        <label class="block font-semibold mb-1">📅 التاريخ</label>
        <input v-model="form.date" type="date" class="w-full p-2 border rounded" required />
      </div>

      <div class="mb-4">
        <label class="block font-semibold mb-1">🎤 المتحدثين (مفصولين بفاصلة)</label>
        <input v-model="form.speakers" type="text" class="w-full p-2 border rounded" />
      </div>

      <button type="submit" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        حفظ التعديلات
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'

const route = useRoute()
const router = useRouter()
const toast = useToast()

const form = ref({
  title: '',
  location: '',
  time:'',
  date: '',
  speakers: ''
})

onMounted(() => {
  const events = JSON.parse(localStorage.getItem('events') || '[]')
  const target = events.find(e => e.id === Number(route.params.id))

  if (target) {
    form.value = {
      title: target.title,
      location: target.location,
      time: target.time,
      date: target.date,
      speakers: (target.speakers || []).map(s => typeof s === 'object' ? s.name : s).join(', ')
    }
  } else {
    toast.error('لم يتم العثور على الفعالية')
    router.push('/overview')
  }
})

function updateEvent() {
  const events = JSON.parse(localStorage.getItem('events') || '[]')
  const index = events.findIndex(e => e.id === Number(route.params.id))

  if (index !== -1) {
    events[index] = {
      ...events[index],
      title: form.value.title,
      location: form.value.location,
      time: form.value.time,
      date: form.value.date,
      speakers: form.value.speakers.split(',').map(s => s.trim())
    }

    localStorage.setItem('events', JSON.stringify(events))
    toast.success('تم تحديث الفعالية بنجاح ')
    router.push('/overview')
  } else {
    toast.error('حدث خطأ أثناء تحديث الفعالية ')
  }
}
</script>