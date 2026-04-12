export default defineNuxtRouteMiddleware((to, from) => {
  // const auth = useAuthStore()
  // const userRole = auth.user?.role
  const userRole = 'client' // Replace with actual user role from your auth store

  if (to.path.startsWith('/admin') && userRole !== 'admin') {
    return navigateTo('/')
  }

  if (to.path.startsWith('/client') && userRole !== 'client') {
    return navigateTo('/')
  }
})