<template>
    <v-col
        class="py-2"
        cols="12"
      >
        <p>{{ title }}</p>

        <v-btn-toggle
          :value="toggle"
          color="#223345"
          rounded="0"
          group
          density="comfortable"
        >
          <v-btn v-for="(item, index) in btnItems" :key="index" :value="item.value">
            {{ item.name }}
          </v-btn>
        </v-btn-toggle>
      </v-col>
</template>
<script setup>
import { ref } from 'vue'

const props = defineProps({
  toggle: Boolean,
  btnItems: Array,
  title: String
})
</script>