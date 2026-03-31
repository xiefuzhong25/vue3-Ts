import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', () => {
  const appTitle = ref(import.meta.env.VITE_APP_TITLE)
  const networkStatus = ref<'idle' | 'loading' | 'success' | 'error'>('idle')

  const isBusy = computed(() => networkStatus.value === 'loading')

  const setNetworkStatus = (status: typeof networkStatus.value) => {
    networkStatus.value = status
  }

  return {
    appTitle,
    networkStatus,
    isBusy,
    setNetworkStatus,
  }
})
