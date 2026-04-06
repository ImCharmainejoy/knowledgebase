<template>
  <v-flex xs12>
    <v-img
      priority="high"
      width="100%"
      :height="heightClass"
      contain
      alt="INFOSOFT"
      :src="no_bg_logo">
    </v-img>
  <p class="mb-12 mt-3 font-weight-medium text-center"
    :style="fontStyle"
    :class="titleClass">Infosoft</p>
  </v-flex>
</template>
<script setup>
  import { no_bg_logo } from '../app/use/useImagePath'
  import { useDisplay } from 'vuetify'
  import { computed } from 'vue'

  const { lgAndUp } = useDisplay()
  
  const props = defineProps ({
    fontStyle: String
  })

  const heightClass = computed(() => {
    if (lgAndUp) {
      return '150px'
    } else {
      return '100px'
    }
  })

  const titleClass = computed(() => {
    if (lgAndUp) {
      return 'title'
    } else {
      return 'subtitle-1'
    }
  })
</script>
