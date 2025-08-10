import { ref, watchEffect } from 'vue'

export function useDarkMode() {
  const isDarkMode = ref(localStorage.getItem('darkMode') === 'true')

  const updateClass = () => {
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  watchEffect(() => {
    updateClass()
    localStorage.setItem('darkMode', isDarkMode.value)
  })

  const toggleDark = () => {
    isDarkMode.value = !isDarkMode.value
  }

  return { isDarkMode, toggleDark }
}
