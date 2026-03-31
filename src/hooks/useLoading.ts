import { computed, ref } from 'vue'

import { DEFAULT_LOADING_TEXT } from '@/constants/app'

export const useLoading = (initialText = DEFAULT_LOADING_TEXT) => {
  const loading = ref(false)
  const loadingText = ref(initialText)

  const startLoading = (text = initialText) => {
    loading.value = true
    loadingText.value = text
  }

  const stopLoading = () => {
    loading.value = false
  }

  return {
    loading: computed(() => loading.value),
    loadingText: computed(() => loadingText.value),
    startLoading,
    stopLoading,
  }
}
