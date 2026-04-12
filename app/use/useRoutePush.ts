export function goTo(routename: string, params?: object) {
  // navigateTo is globally available in Nuxt 3
  return navigateTo({ name: routename, params: { ...params } })
}
// Add this line to resolve the 'default' binding error
export default goTo