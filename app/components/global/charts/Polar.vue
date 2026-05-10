<template>
  <PolarArea
    :data="data"
    :options="options"
    :style="myStyles" />
</template>

<script setup>
import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import { PolarArea } from 'vue-chartjs'

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend)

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
