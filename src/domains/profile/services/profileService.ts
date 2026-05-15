import type { Profile } from '@/domains/profile/types/profile.types'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchProfile(): Promise<Profile> {
  await delay(300)
  return {
    name: '이도하',
    nameEn: 'Lee Doha',
    role: '아기 / 걸어다니기',
    roleEn: 'Baby / Walking',
    bio: '1년 3개월 아이, 바나나를 좋아함',
    bioEn: '15-month-old, loves bananas',
    age: '1y 3m',
  }
}
