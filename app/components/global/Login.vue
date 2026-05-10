<template>
  <v-container fluid class="fill-height global-bg-color h-screen overflow-hidden">
      <v-row no-gutters class="fill-height mt-12" justify="center" align-items="center">
        <v-col cols="12" class="text-white mb-5 mt-12 pt-12 break-word text-center">
          <img
          color="white"
          src="~/assets/images/infosoft.png"
          style="background-color: #ffffff; border-radius: 20px;" />

          <span class="text-white" :style="mobile ? 'font-size: 1.7rem;' : 'font-size: 3rem;'">
            Infosoft</span><br />
          <span class="text-white my-0 py-0">Software development team under Mini Clean Business
            Solutions</span>
        </v-col>
        <v-col cols="12" v-if="message">
          <span class="text-red text-center align-center ml-5">{{ message }}</span>
        </v-col>
        <v-col cols="12" class="my-0 py-0">
          <v-card-text @submit.prevent="login"
            class="pb-0">
            <small class="text-white">Email
              <span class="pl-1 text-red text-title-large">*</span>
            </small>
            <v-text-field
              bg-color="white"
              color="#081530"
              density="comfortable"
              variant="outlined"
              v-model="form.email"
              placeholder="Enter Email"
              prepend-inner-icon="mdi-account"
              :error-messages="errors['email']"/>
              <small class="text-white">Password
                <span class="pl-1 text-red text-title-large">*</span>
              </small>
            <v-text-field
              bg-color="white"
              color="#081530"
              density="comfortable"
              variant="outlined"
              v-model="form.password"
              placeholder="Enter Password" 
              prepend-inner-icon="mdi-lock"
              :append-inner-icon="show ? 'mdi-eye-off' : 'mdi-eye'" :type="show ? 'text' : 'password'"
              @click:append="show = !show"
              :error-messages="errors['password']"
              :hide-details="errors['password'] ? false : true"/>
          </v-card-text>
          <v-card-actions class="py-0">
            <v-spacer />
            <v-btn
              class="pt-0 mb-7 text-none text-white
              pointer"
              text
              density="compact"
              @click="goToForgotPass"
            >Forgot login password?</v-btn>
          </v-card-actions>
        </v-col>
        <v-col cols="12" class="py-0">
          <v-card-text class="text-white py-0">
            <v-btn
              block
              size="large"
              :loading="loading"
              class="text-none text-white secondary-bg-color"
              @click="login()">
              <template v-slot:loader>
                <span class="text-none">Logging In...</span>
              </template>
              Login
            </v-btn>
          </v-card-text>
        </v-col>
        <v-col cols="12" class="mb-12 pb-12">
          <v-card-text class="text-white py-0">
            Don't have an account yet?
            <v-btn size="large" block  @click="goToRegister"
            class="text-none mt-1"
            variant="outlined">
            Register
          </v-btn>
          </v-card-text>
        </v-col>
        <v-col cols="12">
          <v-card-actions class="text-white card-actions my-0 py-0">
          <v-btn
            class="position-absolute right-0 bottom-0 text-white"
            text
            plain
            @click="goToPrivacyPolicy"
          >PRIVACY POLICY</v-btn>
          </v-card-actions>
        </v-col>
      </v-row>
  </v-container>
</template>

<script setup>
import { infosoft } from '~/use/useImagePath'
import { ref, reactive } from 'vue'
import { useDisplay } from 'vuetify'
import { goTo } from '~/use/useRoutePush'
const router = useRouter()

const { mobile } = useDisplay()

const message = ref('')
const show = ref(false)
const errors = reactive({})
const form = reactive({})
const loading = ref(false)

const emit = defineEmits(['login'])
function login() {
  emit('login')
}

function goToPrivacyPolicy () {
  goTo('index-privacypolicy')
}

function goToForgotPass() {
  goTo('index-forgotpassword')
}
function goToRegister() {
  goTo('index-register')
}
function newLink(link) {
  window.open(link, '_blank')
}
</script>
