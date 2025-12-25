<template>
  <div class="flex items-center justify-center">
    <div class="w-full max-w-md p-6 bg-white border border-gray-200 rounded-lg shadow-md">
      <h1 class="font-anton text-center mb-6 text-5xl">
        {{ type == 'sign-up' ? 'Sign up' : 'Sign in' }}
      </h1>

      <UForm
        :schema="schema"
        :state="formData"
        class="space-y-4"
        @submit="onSubmit"
      >
        <UFormField
          name="email"
          label="Email"
          type="email"
          required
          class="w-full"
        >
          <UInput
            v-model="formData.email"
            type="email"
            class="w-full"
          />
        </UFormField>

        <UFormField
          name="password"
          label="Password"
          type="password"
          required
          class="w-full"
        >
          <UInput
            v-model="formData.password"
            type="password"
            class="w-full"
          />
        </UFormField>

        <div class="flex items-center justify-between">
          <UButton
            type="button"
            leading-icon="material-symbols:arrow-left-alt-rounded"
            variant="text"
            color="grey"
            class="text-sm text-gray-500 hover:text-gray-900"
            @click="navigateTo('/')"
          >
            Go Back
          </UButton>

          <UButton
            type="submit"
            :loading="loading"
            trailing-icon="material-symbols:arrow-right-alt-rounded"
          >
            {{ type == 'sign-up' ? 'Sign up' : 'Sign in' }}
          </UButton>
        </div>

        <USeparator />

        <UButton
          trailing-icon="material-symbols:account-circle-outline"
          variant="ghost"
          color="info"
          @click="type = type == 'sign-up' ? 'sign-in' : 'sign-up'"
        >
          {{ type == 'sign-up' ? 'Already have an account? Sign in' : "Don't have an account? Sign up" }}
        </UButton>
      </UForm>
    </div>
  </div>
</template>

<script setup>
import * as yup from 'yup'
import { ref } from 'vue'

const type = ref('sign-up')
const loading = ref(false)
const formData = ref({
  email: 'admin@example.com',
  password: 'aDmin123'
})

const schema = yup.object({
  email: yup.string().email('Invalid Email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required')
})

async function onSubmit() {
  loading.value = true

  try {
    await signUpHelper(formData, type.value)
  } finally {
    loading.value = false
  }
}

definePageMeta({
  layout: 'auth',
  middleware: ['sign-up-guard']
})
</script>
