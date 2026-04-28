<template>
  <v-container>
    <GlobalBack />
    <v-row justify="center" align="center">
      <v-col xs="12" md="11" class="pt-0">
        <GlobalRegister />
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup>
definePageMeta({
  auth: false
})
</script>