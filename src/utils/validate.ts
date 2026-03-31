export const isMobile = (value: string) => /^1\d{10}$/.test(value)

export const isIdCard = (value: string) => /(^\d{15}$)|(^\d{17}(\d|X|x)$)/.test(value)

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
