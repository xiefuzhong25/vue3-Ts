export const formatMoney = (amount: number | string, digits = 2) => {
  const value = Number(amount)

  if (Number.isNaN(value)) {
    return '--'
  }

  return value.toLocaleString('zh-CN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

export const maskMobile = (mobile: string) => {
  return mobile.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2')
}

export const maskName = (name: string) => {
  if (name.length <= 1) {
    return name
  }

  return `${name[0]}${'*'.repeat(Math.max(name.length - 1, 1))}`
}
