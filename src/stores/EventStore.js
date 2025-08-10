 import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useEventStore = defineStore('eventStore', () => {
  const events = ref([])

  function loadEvents() {
    const saved = localStorage.getItem('events')
    events.value = saved ? JSON.parse(saved) : []
  }

  function deleteEvent(id) {
    events.value = events.value.filter(e => e.id !== id)
    localStorage.setItem('events', JSON.stringify(events.value))
  }

  return { events, loadEvents, deleteEvent }
})
