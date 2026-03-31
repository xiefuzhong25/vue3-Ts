import { APP_NAMESPACE } from '@/constants/app'

type StorageValue = string | number | boolean | Record<string, unknown> | null

const buildStorageKey = (key: string) => `${APP_NAMESPACE}:${key}`

const safeParse = <T>(value: string | null): T | null => {
  if (!value) {
    return null
  }

  try {
    return JSON.parse(value) as T
  } catch {
    return value as T
  }
}

const write = (target: Storage, key: string, value: StorageValue) => {
  target.setItem(buildStorageKey(key), JSON.stringify(value))
}

const read = <T>(target: Storage, key: string) => {
  return safeParse<T>(target.getItem(buildStorageKey(key)))
}

const remove = (target: Storage, key: string) => {
  target.removeItem(buildStorageKey(key))
}

export const local = {
  set: (key: string, value: StorageValue) => write(window.localStorage, key, value),
  get: <T>(key: string) => read<T>(window.localStorage, key),
  remove: (key: string) => remove(window.localStorage, key),
  clear: () => window.localStorage.clear(),
}

export const session = {
  set: (key: string, value: StorageValue) => write(window.sessionStorage, key, value),
  get: <T>(key: string) => read<T>(window.sessionStorage, key),
  remove: (key: string) => remove(window.sessionStorage, key),
  clear: () => window.sessionStorage.clear(),
}
