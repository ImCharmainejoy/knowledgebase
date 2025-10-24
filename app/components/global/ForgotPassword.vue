<template>
<v-container fluid class="fill-height">
  <v-btn
    fixed
    top
    left
    dark
    text
    style="z-index: 999;"
    class="global-text-color" 
    @click="backHome">
    <v-icon medium class="global-text-color">chevron_left</v-icon>
    Back
  </v-btn>
  <v-row justify="center" align-items="center">
    <v-col xs="12" md="8">
      <v-card class="px-5 elevation-12 global-card-border" flat>
        <v-card-title>Forgot your Password?</v-card-title>
        <v-card-text class="mb-12 text-justify" :class="titleClass">Please enter you email address in the field below, once sent you will receive an email with the
          reset password instructions.</v-card-text>
        <v-row justify="center" align-items="center" class="mb-12">
          <v-col xs12 md8>
            <v-text-field
              outlined
              autocomplete="off"
              placeholder="Enter your email here"
              v-model="email"
              background-color="white"
              color="#223345"
              class="mx-2"
              prepend-inner-icon="email"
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
    </v-col>
  </v-row>
  </v-container>
</template>

<script setup>
  import Global from "~/plugins/mixins/global"
  import imagePath from '~/plugins/mixins/imagepath'
  import { ref, reactive } from 'vue'
  import { onMounted } from 'vue'
  import { useDisplay } from 'vuetify'

  const router = useRouter()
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

  function backHome () {
    router.push('/')
  }
</script>
