 <template>
  <div>
    <h1 class="text-2xl font-bold mb-4">📄 تفاصيل الفعالية</h1>
    <div v-if="event">
      <p><strong>العنوان:</strong> {{ event.title }}</p>
      <p><strong>الموقع:</strong> {{ event.location }}</p>
      <p><strong>الوقت:</strong> {{ event.time }}</p>
      <p><strong>التاريخ:</strong> {{ event.date }}</p>
      <p><strong>الوصف:</strong> {{ event.description }}</p>
      <p><strong>المتحدثين:</strong></p>
      <ul class="list-disc list-inside">
       <li v-for="(speaker, index) in event.speakers" :key="index">
  {{ speaker }}
</li>

      </ul>
    </div>
    <div v-else>
      <p>لم يتم العثور على الفعالية.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const event = ref(null)

onMounted(() => {
  const events = JSON.parse(localStorage.getItem('events') || '[]')
  event.value = events.find(e => e.id === Number(route.params.id))
})
</script>