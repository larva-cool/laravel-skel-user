import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getProfile, updateProfile } from '@/api/user'
import type { UserProfile } from '@/types/user'

export const useUserStore = defineStore('user', () => {
  const profile = ref<UserProfile | null>(null)

  async function fetchProfile() {
    const response = await getProfile()
    profile.value = response.data
  }

  async function saveProfile(payload: Partial<UserProfile>) {
    const response = await updateProfile(payload)
    profile.value = response.data
  }

  return {
    profile,
    fetchProfile,
    saveProfile,
  }
})
