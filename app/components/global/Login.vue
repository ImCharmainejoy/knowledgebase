<template>
  <v-row justify="center" align-items="center">
    <v-col xs="12" sm="8" md="5" lg="4">
      <v-card class="elevation-12 px-2 pt-1">
        <v-row no-gutters justify="center" align-items="center">
          <v-col cols="12" class="my-5 break-word primary-text-color text-center">

            <img src="~/assets/images/infosoft.png" />

            <span class="global-text-style" :style="mobile ? 'font-size: 1.7rem;' : 'font-size: 3rem;'">
              Infosoft</span><br />
            <span class="global-text-style my-0 py-0">Software development team under Mini Clean Business
              Solutions</span>
          </v-col>
          <v-col cols="12" v-if="message">
            <span class="text-red text-center align-center ml-5">{{ message }}</span>
          </v-col>
          <v-col cols="12">
            <v-card-text @submit.prevent="login">
               <small>Email<span class="pl-1 text-red text-title-large">*</span></small>
              <v-text-field
                density="comfortable"
                variant="outlined"
                v-model="form.email"
                placeholder="Enter Email"
                prepend-inner-icon="mdi-account"
                :error-messages="errors['email']"/>
               <small class="text-body-large text-medium-emphasis d-flex align-center">Password
                <span class="pl-1 text-red text-title-large">*</span>
                <p
                  class="text-body-small text-decoration-none global-text-color text-right mr-6 pointer position-absolute right-0"
                  target="_blank"
                  @click="goToForgotPass"
                >
                  Forgot login password?</p>
              </small>
              <v-text-field
                density="comfortable"
                variant="outlined"
                v-model="form.password"
                placeholder="Enter Password" 
                prepend-inner-icon="mdi-lock"
                :append-inner-icon="show ? 'mdi-eye-off' : 'mdi-eye'" :type="show ? 'text' : 'password'"
                @click:append="show = !show" :error-messages="errors['password']"/>
              <!-- <v-col  style="border: solid;"> -->
              <v-btn block size="large" @click="login" class="global-bg-color text-white">
                LOGIN
              </v-btn>
            </v-card-text>
          </v-col>
          <v-col cols="12">
            <v-card-text>
              Don't have an account yet?
              <v-btn size="large" block  @click="goToRegister"
              class="text-none global-text-color mt-1"
              variant="outlined">
              Register
            </v-btn>
            </v-card-text>
          </v-col>
        </v-row>
        <v-card-actions>
          <v-spacer class="mx-5" />
          <span class="text-right ml-3 pl-3 text-caption">
            Developed by &nbsp;
          </span>
          <v-avatar size="70" tile>
            <v-img height="18px" width="12px" class="pointer" @click="newLink('https://infosoft.poolreno.com/')"
              :src="'/images/infosoft.png'" />
          </v-avatar>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useDisplay } from 'vuetify'
import { goTo } from '~/use/useRoutePush'
const router = useRouter()

const { mobile } = useDisplay()

const message = ref('')
const show = ref(false)
const errors = reactive({})
const form = reactive({})

const emit = defineEmits(['login'])
function login() {
  emit('login')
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
