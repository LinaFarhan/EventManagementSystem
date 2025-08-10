 <template>
  <div>
    <h1 class="text-2xl font-bold mb-4">➕ إضافة فعالية</h1>
    <form @submit.prevent="addEvent" class="space-y-4">
      <div>
        <label class="block mb-1">عنوان الفعالية</label>
        <input v-model="form.title" type="text" class="w-full p-2 rounded border" required />
      </div>

      <div>
        <label class="block mb-1">الموقع</label>
        <input v-model="form.location" type="text" class="w-full p-2 rounded border" required />
      </div>

      <div>
        <label class="block mb-1">الوقت</label>
        <input v-model="form.time" type="time" class="w-full p-2 rounded border" required />
      </div>

      <div>
        <label class="block mb-1">التاريخ</label>
        <input v-model="form.date" type="date" class="w-full p-2 rounded border" required />
      </div>

      <div>
        <label class="block mb-1">الوصف</label>
        <textarea v-model="form.description" class="w-full p-2 rounded border" rows="3"></textarea>
      </div>

      <div>
        <label class="block mb-1">المتحدثين</label>
        <select v-model="form.speakers" multiple class="w-full p-2 rounded border h-32" required>
          <option v-for="speaker in speakers" :key="speaker.id" :value="speaker.id">
            {{ speaker.name }}
          </option>
        </select>
      </div>


 <div>
  <label class="block mb-1">الجمهور</label>
  <select v-model="form.audience" multiple class="w-full p-2 rounded border h-32" required >
    <option v-for="item in audience" :key="item" :value="item">
      {{ item }}
    </option>
  </select>
</div>

      <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        حفظ
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'

const router = useRouter()
const toast = useToast()

const form = ref({
  title: '',
  location: '',
  time:'',
  date:'',
  description: '',
  speakers: [],
  audience: []
})

const speakers = ref([])

function loadSpeakers() {
  const saved = localStorage.getItem('speakers')
  speakers.value = saved ? JSON.parse(saved) : []
}
const audience = ref([])
function loadAudience() {
  const saved = localStorage.getItem('audience')
  audience.value = saved ? JSON.parse(saved) : []
}
function addEvent() {
  if (!form.value.title || !form.value.location || !form.value.date ||!form.value.time) {
    toast.error('يرجى تعبئة جميع الحقول المطلوبة ❌')
    return
  }

const newEvent = {
  id: Date.now(),
  title: form.value.title,
  location: form.value.location,
   time: form.value.time,
  date: form.value.date,
  description: form.value.description,
  // هنا نحتفظ فقط بالأسماء، لا نحتفظ بكائنات
  speakers: speakers.value
    .filter(s => form.value.speakers.includes(s.id))
    .map(s => s.name),   // => ["أحمد", "منى"]
  audience: form.value.audience  // => ["طلاب", "أساتذة"]
}


const events = JSON.parse(localStorage.getItem('events') || '[]')
events.push(newEvent)
localStorage.setItem('events', JSON.stringify(events))

  toast.success('تمت إضافة الفعالية بنجاح ✅')
  router.push('/overview')
}



onMounted(() => {
  loadSpeakers()
   loadAudience()
})
</script>