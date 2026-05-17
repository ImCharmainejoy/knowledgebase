<template>
    <v-col
        class="py-2"
        cols="12"
      >
        <p>{{ title }}</p>

        <v-switch
            v-for="(item, index) in switchItems"
            :key="index"
            :value="item.value"
            :color="item.color"
            :label="item.label"
            hide-details
            v-model="switchValue[`${item.key}`]"
            ></v-switch>
      </v-col>
</template>
<script setup>
import { ref } from 'vue'

const props = defineProps({
  switchValue: Array,
  switchItems: Array,
  title: String
})
</script>