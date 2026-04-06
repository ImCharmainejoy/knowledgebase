<template>
  <v-container>
    <GlobalBack />
    <v-row justify="center" align="center">
      <v-col xs="12" sm="11">
        <GlobalForgotPassword />
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup>

const containerClass = computed(() => {
  return 'border: solid; position: relative; min-height: 500px;'
})

definePageMeta({
  auth: false
})
</script>