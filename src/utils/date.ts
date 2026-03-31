const pad = (value: number) => String(value).padStart(2, '0')

export const formatDateTime = (input: string | number | Date, withSeconds = true) => {
  const date = new Date(input)

  if (Number.isNaN(date.getTime())) {
    return '--'
  }

  const base = [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-')
  const time = [pad(date.getHours()), pad(date.getMinutes()), pad(date.getSeconds())].join(':')

  return withSeconds ? `${base} ${time}` : `${base} ${time.slice(0, 5)}`
}

export const formatCountdown = (seconds: number) => {
  const safeSeconds = Math.max(seconds, 0)
  const minute = Math.floor(safeSeconds / 60)
  const second = safeSeconds % 60

  return `${pad(minute)}:${pad(second)}`
}
