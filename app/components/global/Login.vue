<template>
<v-layout wrap justify-center align-center>
  <v-flex xs12 sm8 md5 lg4>
    <v-card class="elevation-12 px-2 pt-10">
      <v-layout wrap justify-center align-center>
        <v-flex xs12 class="my-5 break-word primary-text-color text-center">
       
          <img src="~/assets/images/infosoft.png" />

          <span class="global-text-style" :style="mobile ? 'font-size: 1.7rem;' : 'font-size: 3rem;'">
          Infosoft</span><br/>
          <span class="global-text-style my-0 py-0">Software development team under Mini Clean Business Solutions</span><br/>
          <span class="global-text-style font-weight-bold my-0 py-0">PHILGEPS Platinum Certified</span>
        </v-flex>
        <v-flex xs12 v-if="message">
          <span class="red--text text-center align-center ml-5">{{ message }}</span>
        </v-flex>
     <!--    <v-flex xs12>
          <v-card-text @submit.prevent="login">
            <v-text-field
              outlined
              v-model="form.email"
              label="Email Address"
              prepend-inner-icon="person"
              :error-messages="errors['email']"
              />
            <v-text-field
              outlined
              v-model="form.password"
              label="Password"
              prepend-inner-icon="lock"
              :append-icon="show ? 'visibility_off' : 'visibility'"
              :type="show ? 'text' : 'password'"
              @click:append="show = !show"
              :error-messages="errors['password']"
            />
            <v-flex>
              <v-btn block large @click="login" class=" global-bg-color white--text">
                LOGIN
            </v-btn>
            </v-flex>
          </v-card-text>
        </v-flex> -->
      </v-layout>
      
      <v-card-actions>
        <NuxtLink to="/register" class="ml-2">
          Register
        </NuxtLink>
        <v-spacer></v-spacer>

        <NuxtLink to="/forgotpassword" class="mr-2">
          Forgot password
        </NuxtLink>

      </v-card-actions>
      <v-card-actions>
        <v-spacer class="mx-5" />
        <span class="text-right"
        :class="mobile ? 'ml-3 pl-3 caption' : 'ml-2 mr-1 overline'">
          Developed by &nbsp;
        </span>

          <v-avatar
            size="70">
          <img
            height="100px"
            width="100px"
            contain
            class="mb-0 px-0 mx-0 mr-2"
            @click="newLink('https://infosoftstudio.com/')"
            :src="'/images/infosoft.png'"/>
          </img>
        </v-avatar>
      </v-card-actions>
    </v-card>
  </v-flex>
</v-layout>
</template>


<script setup>
  import { ref, reactive } from 'vue'
  import { onMounted } from 'vue'
  import { useDisplay } from 'vuetify'

  const { mobile } = useDisplay()

  const message = ref('')
  const show = ref(false)
  const errors = reactive({})
  const form = reactive({})
</script>
