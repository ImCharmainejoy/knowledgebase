<template>
  <v-container fluid class="fill-height">
    <GlobalBack @back="goTo('index')" />
    <v-row justify="center" align-items="center">
      <v-col cols="12">
        <GlobalForgotPassword />
      </v-col>
      <v-col cols="12" class="mt-12">
        <GlobalFooter />
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup>
import { goTo } from '~/use/useRoutePush'

const containerClass = computed(() => {
  return 'border: solid; position: relative; min-height: 500px;'
})

definePageMeta({
  auth: false
})
</script>