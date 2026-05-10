<template>
  <Bubble
  :data="data"
  :options="options"
  :style="myStyles"  />
</template>

<script setup>
import {
  Chart as ChartJS,
  Tooltip,
  Legend,
  PointElement,
  LinearScale
} from 'chart.js'
import { Bubble } from 'vue-chartjs'


const props = defineProps({
  data: Object,
  options: Object,
})

ChartJS.register(LinearScale, PointElement, Tooltip, Legend)

const myStyles = computed(() => {
  return {
    height: '400px',
    position: 'relative',
    responsive: true
  }
})
</script>
