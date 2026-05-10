<template>
<v-footer absolute class="bottom-0">
  <v-row justify="center" align-items="center"
    :class="smAndDown ? 'caption' : ''"
    class="text-center"
  >
    <v-col cols="12">
      ©  {{ new Date().getFullYear() }} Infosoft. All Rights Reserved.
    </v-col>
    
    <p class="caption">Developed & Powered by </p>
    <img 
      priority="high"
      @click="newLink('https://infosoftstudio.com/')"
      class="mx-2 pointer"
      src="~/assets/images/infosoft.png"
      style="max-width: 80px; max-height: 100px;" />
  </v-row>
</v-footer>
</template >
<script setup>
  import { useDisplay } from 'vuetify'

  const { smAndDown } = useDisplay()

  const props = defineProps({
    colspan: String
  })
</script>
