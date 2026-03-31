import { computed, onBeforeUnmount, ref } from 'vue'

import { formatCountdown } from '@/utils/date'

export const useCountdown = (initialSeconds = 60) => {
  const current = ref(initialSeconds)
  let timer: number | undefined

  const clear = () => {
    window.clearInterval(timer)
  }

  const start = () => {
    clear()
    current.value = initialSeconds

    timer = window.setInterval(() => {
      if (current.value <= 1) {
        clear()
        current.value = 0
        return
      }

      current.value -= 1
    }, 1000)
  }

  onBeforeUnmount(clear)

  return {
    seconds: computed(() => current.value),
    text: computed(() => formatCountdown(current.value)),
    start,
    clear,
  }
}
