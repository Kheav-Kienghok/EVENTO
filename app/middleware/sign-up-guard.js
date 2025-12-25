export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn } = useUserSession();
  if (loggedIn.value && to.path !== "/events/create-event") {
    return navigateTo("/events/create-event");
  }
});
