<template>
<v-footer absolute>
  <v-row justify="center" align="center"
    :class="smAndDown ? 'caption' : ''"
    class="text-center"
  >
    <v-col xs="12">
      ©  {{ new Date().getFullYear() }}-{{ new Date().getFullYear() + 1 }} — <strong>All Rights Reserved</strong>
    </v-col>
    
    <li class="caption">Developed by</li>
    <v-img 
      priority="high"
      @click="newLink('https://infosoftstudio.com/')"
      class="mx-2 pointer"
      :src="infosoft_logo" style="max-width: 80px; max-height: 100px;" />
      
    <li class="caption">Powered by Infosfot</li>
  </v-row>
</v-footer>
</template />
<script setup>
  import { infosoft_logo } from '~/use/useImagePath'
  import { useDisplay } from 'vuetify'

  const { smAndDown } = useDisplay()

  const props = defineProps({
    colspan: String
  })
</script>
