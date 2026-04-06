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
  const role = 'admin' // Replace with actual role from your auth store

  if (role === 'admin') {
    goTo('/admin/dashboard')
  } else if (role === 'client') {
    goTo('/client/dashboard')
  } else {
    return goTo('/')
  }
  console.log('Login successful!')
}

definePageMeta({
  auth: false
})
</script>