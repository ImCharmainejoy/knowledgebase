<template>
  <v-container>
    <GlobalBack @back="goToRegister" />
    <v-row justify="center" align-items="center">
      <v-col cols="12" sm="11">
          <GlobalTerms
            system_name="Software development team under Mini Clean Business Solutions"
            system_link="https://infosoft.poolreno.com"
            system_effectivity="2026"
            :personalItems="items"
            :systemItems="systemItems"
            email_contact="infosoftstudioofficial@gmail.com"
            :accountItems="accountItems"
            :intellectualItems="intellectualItems"
            />
      </v-col>
      <v-col cols="12">
        <GlobalFooter />
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup>
import { goTo } from '~/use/useRoutePush'
  definePageMeta({
    auth: false
  })

function goToRegister () {
  goTo('index-register')
}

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
  const accountItems = [
    {
      title: 'You are responsible for safeguarding the password that you use to access the service.'
    },
    {
      title: 'You agree not to disclose your password to any third party.'
    },
    {
      title: 'You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.'
    }
  ]

  const intellectualItems = [
    {
      title: 'Logo and visual design'
    },
    {
      title: 'Trademarks and service marks'
    },
    {
      title: 'Proprietary software and code'
    }
  ]
</script>