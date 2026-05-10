<template>
  <Doughnut
    :data="data"
    :options="options"
    :style="myStyles" />
</template>

<script setup >
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'vue-chartjs'

const props = defineProps({
  data: Object,
  options: Object,
})

ChartJS.register(ArcElement, Tooltip, Legend)

const myStyles = computed(() => {
  return {
    height: '400px',
    position: 'relative',
    responsive: true
  }
})
</script>
