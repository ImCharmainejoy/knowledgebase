<template>
  <Pie
    :data="data"
    :options="options"
    :style="myStyles" />
</template>

<script setup>
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'vue-chartjs'

ChartJS.register(ArcElement, Tooltip, Legend)

const props = defineProps({
  data: Object,
  options: Object,
})

const myStyles = computed(() => {
  return {
    height: '400px',
    position: 'relative',
    responsive: true
  }
})
</script>
