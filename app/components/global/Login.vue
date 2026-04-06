<template>
  <v-row justify="center" align-items="center">
    <v-col xs="12" sm="8" md="5" lg="4">
      <v-card class="elevation-12 px-2 pt-10">
        <v-row no-gutters justify="center" align-items="center">
          <v-col cols="12" class="my-5 break-word primary-text-color text-center">

            <img src="~/assets/images/infosoft.png" />

            <span class="global-text-style" :style="mobile ? 'font-size: 1.7rem;' : 'font-size: 3rem;'">
              Infosoft</span><br />
            <span class="global-text-style my-0 py-0">Software development team under Mini Clean Business
              Solutions</span><br />
            <span class="global-text-style font-weight-bold my-0 py-0">PHILGEPS Platinum Certified</span><br />
            <span class="global-text-style font-weight-bold my-0 py-0">Vue3</span>
          </v-col>
          <v-col cols="12" v-if="message">
            <span class="red--text text-center align-center ml-5">{{ message }}</span>
          </v-col>
          <v-col cols="12">
            <v-card-text @submit.prevent="login">
              <v-text-field variant="outlined" v-model="form.email" label="Email Address"
                prepend-inner-icon="mdi-account" :error-messages="errors['email']" />
              <v-text-field variant="outlined" v-model="form.password" label="Password" prepend-inner-icon="mdi-lock"
                :append-inner-icon="show ? 'mdi-eye-off' : 'mdi-eye'" :type="show ? 'text' : 'password'"
                @click:append="show = !show" :error-messages="errors['password']" />
              <!-- <v-col  style="border: solid;"> -->
              <v-btn block size="large" @click="login" class="global-bg-color text-white">
                LOGIN
              </v-btn>
            </v-card-text>
          </v-col>
        </v-row>

        <v-card-actions>
          <NuxtLink to="/register" class="ml-2" @click="goToRegister">
            Register
          </NuxtLink>
          <v-spacer></v-spacer>

          <NuxtLink to="/forgotpassword" class="mr-2" @click="goToForgotPass">
            Forgot password
          </NuxtLink>
        </v-card-actions>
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
  console.log("goToForgotPass!!")
}
function goToRegister() {
  goTo('/register')
}
function newLink(link) {
  window.open(link, '_blank')
}
</script>
