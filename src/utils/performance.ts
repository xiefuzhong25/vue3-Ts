export const debounce = <T extends (...args: never[]) => void>(fn: T, delay = 300) => {
  let timer: number | undefined

  return (...args: Parameters<T>) => {
    window.clearTimeout(timer)
    timer = window.setTimeout(() => fn(...args), delay)
  }
}

export const throttle = <T extends (...args: never[]) => void>(fn: T, delay = 300) => {
  let previous = 0

  return (...args: Parameters<T>) => {
    const now = Date.now()

    if (now - previous < delay) {
      return
    }

    previous = now
    fn(...args)
  }
}
