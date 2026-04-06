export function goTo(routename: string) {
  // navigateTo is globally available in Nuxt 3
  return navigateTo(routename)
}
// Add this line to resolve the 'default' binding error
export default goTo