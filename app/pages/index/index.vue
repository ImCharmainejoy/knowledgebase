<template>
    <v-row no-gutters justify="center" align-items="center">
      <v-col cols="12" sm="7" md="8" lg="9"
        v-if="!mobile" class="landing-bg">
        <v-container class="fill-height d-flex align-center justify-center">
          <v-card
            class="mx-auto text-white"
            max-width="800"
            flat
            color="transparent"
          >
            <v-card-item>
              <v-card-title class="break-word text-h2 font-weight-black mb-2 global-text-color">
                 "Quality first.
              </v-card-title>
              <v-card-title class="ml-12 break-word text-h2 font-weight-black mb-2 text-white">
                 Solutions always."
              </v-card-title>
            </v-card-item>

            <v-card-text>
              <v-list bg-color="transparent" class="text-white">

                <v-list-item
                  prepend-icon="mdi-rocket-launch-outline"
                  class="mb-2"
                >
                  <v-list-item-title class="break-word text-h5 font-weight-medium">
                    "Elevating service through superior solutions."
                  </v-list-item-title>
                </v-list-item>

                <v-list-item
                  prepend-icon="mdi-xml"
                  class="mb-2"
                >
                  <v-list-item-title class="text-h5 font-weight-medium">
                    "Your vision, our expert execution."
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-card-text>

            <v-card-actions>
              <v-btn
                variant="outlined"
                color="#081530"
                size="large"
                prepend-icon="mdi-send"
                class="px-6 text-white"
              >
                Contact US
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-container>
      </v-col>
      <v-col cols="12" sm="5" md="4" lg="3">
      <!-- add "landing-bg" in class if landing background exists in
      ~/assets/images/ folder -->
      <GlobalLogin @login="handleLogin" />
      </v-col>
    </v-row>
</template>

<script setup>
import { goTo } from '~/use/useRoutePush'
import { useDisplay } from 'vuetify'
const { mobile } = useDisplay()
const handleLogin = () => {
  const role = 'admin' // Replace with actual role from your auth store
  console.log('role:', role)

  if (role === 'admin') {
    goTo('index-admin-dashboard')
  } else if (role === 'client') {
    goTo('index-client-dashboard')
  } else {
    return goTo('index')
  }
  console.log('Login successful!')
}

definePageMeta({
  auth: false
})
</script>