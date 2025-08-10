 <template>
  <div class="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 rounded shadow">
    <h2 class="text-2xl font-bold mb-4">👥 إدارة الجمهور المستهدف</h2>

    <!-- ✅ نموذج اختيار الجمهور من قائمة -->
    <form @submit.prevent="addAudience" class="mb-6">
      <div class="flex gap-4 mb-4">
        <select v-model="selectedAudience" class="flex-1 p-2 border rounded" required>
          <option disabled value="">-- اختر الجمهور لإضافته --</option>
          <option v-for="option in predefinedAudiences" :key="option" :value="option">
            {{ option }}
          </option>
        </select>
        <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          ➕ إضافة
        </button>
      </div>
    </form>

    <!-- ✅ قائمة الجمهور الحالي -->
    <ul class="divide-y divide-gray-300 dark:divide-gray-600   ck">
      <li
        v-for="(aud, index) in audience"
        :key="index"
        class="flex justify-between items-center py-2"
      >
        <span>{{ aud }}</span>
        <button @click="removeAudience(index)" class="text-red-500 hover:underline">🗑 حذف</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'

const toast = useToast()

// ✅ قائمة الخيارات الثابتة للجمهور
const predefinedAudiences = [
  'طلاب',
  'موظفين',
  'عامة الناس',
  'مختصين'
]

const audience= ref([])
const selectedAudience = ref('')

function loadAudiences() {
  const saved = localStorage.getItem('audience')
  audience.value = saved ? JSON.parse(saved) : []
}

function saveAudiences() {
  localStorage.setItem('audience', JSON.stringify(audience.value))
}

function addAudience() {
  const name = selectedAudience.value
  if (!name) {
    toast.error('❌ يرجى اختيار نوع الجمهور')
    return
  }
  if (audience.value.includes(name)) {
    toast.error('⚠ هذا الجمهور مضاف بالفعل')
    return
  }
  audience.value.push(name)
  saveAudiences()
  toast.success('✅ تم إضافة الجمهور بنجاح')
  selectedAudience.value = ''
}

function removeAudience(index) {
  if (confirm("هل تريد الحذف بالفعل؟")) {
    audience.value.splice(index, 1);
    saveAudiences();
    toast.success('🗑 تم حذف الجمهور');
  }
}


onMounted(() => {
  loadAudiences()
})
</script>