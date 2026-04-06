
/* eslist-disasble */
export const useApi = $fetch.create({
  baseURL: useRuntimeConfig().public.apiBaseUrl,
  onRequest({ request, options }) {
    // 1. Initialize headers as a standard Headers object
    const headers = new Headers(options.headers)

    // 2. Get the token
    const token = useCookie('auth_token').value

    if (token) {
      // 3. Use .set() - this is type-safe and avoids the "known properties" error
      headers.set('Authorization', `Bearer ${token}`)
    }
    // 4. Assign it back to options
    options.headers = headers
    console.log('[Request]', request)
  },

  // 3. Response Interceptor (e.g., handle errors globally)
  async onResponseError({ response }) {
    if (response.status === 401) {
      // Redirect to login if unauthorized
      await navigateTo('/login')
    }
  }
})