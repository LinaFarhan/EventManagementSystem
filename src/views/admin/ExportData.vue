 <template>
  <div>
    <h1 class="text-2xl font-bold mb-4">📤 تصدير البيانات</h1>

    <div class="space-y-4">
      <button @click="exportEvents" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        🗂 تصدير الفعاليات
      </button>

      <button @click="exportSpeakers" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        🎤 تصدير المتحدثين
      </button>
    </div>
  </div>
</template>

<script setup>
import { useToast } from 'vue-toastification'
const toast = useToast()

function exportToCSV(data, filename) {
  const headers = Object.keys(data[0] || {}).join(',')
  const rows = data.map(obj => Object.values(obj).join(','))
  const csv = [headers, ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

function exportEvents() {
  const events = JSON.parse(localStorage.getItem('events') || '[]')
  if (events.length === 0) {
    toast.warning('⚠ لا توجد فعاليات لتصديرها')
    return
  }
  const clean = events.map(e => ({
    id: e.id,
    title: e.title,
    location: e.location,
    date: e.date,
    description: e.description,
    speakers: e.speakers.map(s => s.name).join(' / ')
  }))
  exportToCSV(clean, 'events.csv')
  toast.success('✅ تم تصدير الفعاليات بنجاح')
}

function exportSpeakers() {
  const speakers = JSON.parse(localStorage.getItem('speakers') || '[]')
  if (speakers.length === 0) {
    toast.warning('⚠ لا يوجد متحدثين لتصديرهم')
    return
  }
  exportToCSV(speakers, 'speakers.csv')
  toast.success('✅ تم تصدير المتحدثين بنجاح')
}
</script>