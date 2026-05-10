<template>
  <v-container>
    <GlobalBack @back="goTo('index')" />
    <v-row justify="center" align-items="center">
      <v-col cols="12" sm="11">
          <GlobalPrivacyPolicy
            system_name="Software development team under Mini Clean Business Solutions"
            system_link="https://infosoft.poolreno.com"
            system_effectivity="2026"
            :personalItems="items"
            :systemItems="systemItems"
            email_contact="infosoftstudioofficial@gmail.com"
            />
      </v-col>
      <v-col cols="12">
        <GlobalFooter />
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup lang="ts">
import { goTo } from '~/use/useRoutePush'
  definePageMeta({
    auth: false
  })

  const items = [
    {
      title: 'Full Name'
    },
    {
      title: 'Gender'
    },
    {
      title: 'Phone/mobile number'
    },
    {
      title: 'Home/mailing address'
    }
  ]

  const systemItems = [
    {
      title: 'Internship Examination'
    },
    {
      title: 'Leave Application'
    }
  ]
</script>