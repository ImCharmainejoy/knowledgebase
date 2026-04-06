<template>
  <v-container fluid fill-height>
    <v-layout wrap justify-center align-center>
      <v-flex xs12 sm8 md7>
        <v-card class="px-5 global-card-border" flat color="#F0F2F5">
          <v-card-title>Reset your Password</v-card-title>
          <v-card-text class="mb-12 text-justify" :class="titleClass">We have sent a reset password request to <span
              class="accent--text">{{ reset_email }}</span>. Please check your email.</v-card-text>
          <v-card-actions>
            <v-spacer />
            <v-btn large :loading="loading" @click="submit()" class="mb-2 px-5 white--text global-bg-color">continue to
              login</v-btn>
          </v-card-actions>
        </v-card>
      </v-flex>
    </v-layout>
  </v-container>
</template>
<script setup>
const { goTo } = await import('~/use/useRoutePush')

const email = ref('')
const errors = ref({})
const loading = ref(false)

const titleClass = computed(() => {
  if (useDisplay().lgAndUp.value) {
    return 'subtitle-1 ml-5'
  } else {
    return 'subtitle-2'
  }
})

function submit() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    goTo('/login')
  }, 2000)
}
function backHome() {
  goTo('/')
}
</script>
