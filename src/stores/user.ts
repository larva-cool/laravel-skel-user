import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getProfile, updateProfile, type UpdateProfilePayload } from '@/api/user'
import type { UserProfile } from '@/types/user'

export const useUserStore = defineStore('user', () => {
  const profile = ref<UserProfile | null>(null)

  async function fetchProfile() {
    const user = await getProfile()
    profile.value = user
  }

  async function saveProfile(payload: UpdateProfilePayload) {
    const user = await updateProfile(payload)
    profile.value = user
  }

  return {
    profile,
    fetchProfile,
    saveProfile,
  }
})
