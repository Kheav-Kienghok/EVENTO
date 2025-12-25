export default defineNuxtRouteMiddleware(async () => {
  const { loggedIn, fetch: fetchUser } = useUserSession();
  await fetchUser();

  if (!loggedIn.value) {
    return navigateTo("/auth/sign-up");
  }
});
