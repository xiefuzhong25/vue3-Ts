import type { DemoUser } from '@/types/api'
import { get } from '@/utils/request'

export const getDemoProfile = () => get<DemoUser>('/common/profile')
