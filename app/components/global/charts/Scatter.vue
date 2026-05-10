<template>
  <Scatter
    :data="data"
    :options="options"
    :style="myStyles" />
</template>

<script setup>
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js'
import { Scatter } from 'vue-chartjs'

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend)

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
