<template>
  <v-container fluid class="fill-height">
    <!-- add "landing-bg" in class if landing background exists in
     ~/assets/images/ folder -->
    <GlobalLogin @login="handleLogin" />
  </v-container>
</template>

<script setup>
import { goTo } from '~/use/useRoutePush'
const handleLogin = () => {
  const role = 'client' // Replace with actual role from your auth store
  console.log('role:', role)

  if (role === 'admin') {
    goTo('index-admin-dashboard')
  } else if (role === 'client') {
    goTo('index-client-dashboard')
  } else {
    return goTo('index')
  }
  console.log('Login successful!')
}

definePageMeta({
  auth: false
})
</script>