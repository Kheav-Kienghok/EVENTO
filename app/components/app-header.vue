<template>
  <UHeader>
    <template #title>
      <p class="font-anton text-3xl">
        Event0
      </p>
    </template>

    <UNavigationMenu
      :items="items"
      label-key="title"
    />

    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
        label-key="title"
      />
    </template>

    <template #right>
      <div
        v-if="loggedIn"
        class="flex items-center space-x-4"
      >
        <UButton
          variant="ghost"
          size="sm"
          @click="authStore.logout()"
        >
          Logout
        </UButton>
      </div>
    </template>
  </UHeader>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../stores/user.js'

const { loggedIn, user } = useUserSession()
const authStore = useAuthStore()

const items = computed(() => {
  const baseItems = [{ title: 'Home', to: '/', active: false }]

  if (loggedIn.value) {
    baseItems.push({
      title: 'Create Event',
      to: '/events/create-event',
      active: false
    })
  } else {
    baseItems.push({
      title: 'Sign Up/Login',
      to: '/auth/sign-up',
      active: false
    })
  }

  return baseItems
})

onMounted(async () => {
  if (loggedIn.value) {
    authStore.login(user.value)
  }
})
</script>
