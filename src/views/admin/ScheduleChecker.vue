 <template>
  <div>
    <h1 class="text-2xl font-bold mb-4">🧮 التحقق من تعارض المواعيد</h1>

    <ul class="space-y-4">
      <li
        v-for="conflict in conflicts"
        :key="conflict.id"
        class="p-4 bg-red-100 dark:bg-red-400 rounded"
      >
        <p>
          ⚠ <strong>تعارض:</strong> الفعالية "<strong>{{ conflict.title }}</strong>"
          في {{ conflict.location }} بتاريخ ووقت {{ formatDate(conflict.date) }}
        </p>

        <div class="mt-2 flex items-center gap-2 flex-wrap">
          <div class="flex items-center gap-1">
            <label class="text-sm">📅 تاريخ ووقت جديد:</label>
            <input v-model="conflict.newDate" type="datetime-local" class="p-2 border rounded" />
          </div>

          <div class="flex items-center gap-1">
            <label class="text-sm">📍 موقع جديد:</label>
            <input v-model="conflict.newLocation" type="text" class="p-2 border rounded" />
          </div>

          <button
            @click="updateConflict(conflict)"
            class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            تحديث البيانات
          </button>
        </div>
      </li>
    </ul>

    <div v-if="conflicts.length === 0" class="text-green-700 dark:text-green-300 mt-4">
      ✅ لا توجد تعارضات حالياً.
    </div>

    <div class="mt-6">
      <button @click="checkConflicts" class="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800">
        🔄 تحديث التعارضات
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const events = ref([])
const conflicts = ref([])

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleString('ar-EG')
}

function checkConflicts() {
  const found = []
  const format = dateStr => new Date(dateStr)

  for (let i = 0; i < events.value.length; i++) {
    for (let j = i + 1; j < events.value.length; j++) {
      const a = events.value[i]
      const b = events.value[j]

      const dateA = format(a.date)
      const dateB = format(b.date)

      const aStart = dateA.getTime()
      const aEnd = aStart + 60 * 60 * 1000 // ساعة واحدة
      const bStart = dateB.getTime()
      const bEnd = bStart + 60 * 60 * 1000

      const sameLocation = a.location === b.location
      const overlap = aStart < bEnd && bStart < aEnd

      if (sameLocation && overlap) {
        if (!found.some(e => e.id === a.id)) {
          found.push({ ...a, newDate: a.date, newLocation: a.location })
        }
        if (!found.some(e => e.id === b.id)) {
          found.push({ ...b, newDate: b.date, newLocation: b.location })
        }
      }
    }
  }

  conflicts.value = found
}

function updateConflict(conflict) {
  const index = events.value.findIndex(e => e.id === conflict.id)
  if (index !== -1) {
    events.value[index].date = conflict.newDate
    events.value[index].location = conflict.newLocation
    localStorage.setItem('events', JSON.stringify(events.value))
    checkConflicts()
  }
}

onMounted(() => {
  events.value = JSON.parse(localStorage.getItem('events') || '[]')
  checkConflicts()
})
</script>