<template>
  <v-container>
    <GlobalBack @back="goToLandingPage" />
    <v-row justify="center" align="center">
      <v-col cols="12" md="11" class="pt-0">
        <GlobalRegister />
      </v-col>
      <v-col cols="12">
        <GlobalFooter />
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup>
import { goTo } from '~/use/useRoutePush'

definePageMeta({
  auth: false
})

function goToLandingPage () {
  goTo('index')
}
</script>