<template>
<v-row justify="center" align-items="center" class="fill-height">
  <v-col cols="12" md="6">
    <v-container fluid class="fill-height">
      <v-card class="px-5 elevation-12 global-card-border pt-2">
        <v-card-title>Forgot your Password?</v-card-title>
        <v-card-text class="mb-12 text-justify" :class="titleClass">Please enter you email address in the field below, once sent you will receive an email with the
          reset password instructions.</v-card-text>
        <v-row justify="center" align-items="center" class="mb-12">
          <v-col xs="12" md="8">
            <v-text-field
              variant="outlined"
              autocomplete="off"
              placeholder="Enter your email here"
              v-model="email"
              background-color="white"
              color="#223345"
              class="mx-2"
              prepend-inner-icon="mdi-email"
              @keyup.enter="submit()"
              :error-messages="errors['email']"
            />
            <v-card-actions>
              <v-spacer />
              <v-btn
                large
                :loading="loading"
                :disabled="loading"
                @click="submit()"
                class="mb-2 px-5 global-bg-color text-white"
              >Send Email</v-btn>
            </v-card-actions>
          </v-col>
        </v-row>
      </v-card>
    </v-container>
  </v-col>
</v-row>
</template>

<script setup>
  // import { goTo } from '../app/use/useRoutePush.ts'
  import { ref, reactive } from 'vue'
  import { useDisplay } from 'vuetify'

  const { lgAndUp } = useDisplay()

  const email = ref('')
  const errors = reactive({})
  const loading = ref(false)

  const titleClass = computed(() => {
    return lgAndUp ? 'subtitle-1 ml-5' : 'subtitle-2'
  })

  function submit () {
    console.log('submit!!')
  }
</script>
