import { useAuthStore } from '../stores/user.js'

export const signUpHelper = async (formData, type) => {
  const { fetch: refreshSession } = useUserSession()
  const authStore = useAuthStore()
  const toast = useToast()
  let response

  try {
    if (type === 'sign-up') {
      response = await $fetch('/api/auth/sign-up', {
        method: 'POST',
        body: formData.value
      })
    } else if (type === 'sign-in') {
      response = await $fetch('/api/auth/sign-in', {
        method: 'POST',
        body: formData.value
      })
    }

    // Pinia store to refresh user session
    authStore.login(response.user)
    toast.add({
      title: 'Congratulations!',
      description: 'Welcome !!!',
      color: 'success'
    })

    await refreshSession() // Important
    await navigateTo('/')

    return true
  } catch (error) {
    if (error.statusCode === 400 && error.data) {
      const errorsArray = error.data.data.errorsArray
      errorsArray.forEach((err) => {
        toast.add({
          title: 'Validation Error',
          description: err,
          color: 'error'
        })
      })
    } else {
      toast.add({
        title: 'Opps!',
        description: error.statusMessage || 'Something went wrong!',
        color: 'error'
      })
    }

    return false
  }
}
