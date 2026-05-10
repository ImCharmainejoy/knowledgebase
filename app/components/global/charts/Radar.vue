<template>
  <Radar
    :data="data"
    :options="options"
    :style="myStyles" />
</template>

<script setup>
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js'
import { Radar } from 'vue-chartjs'

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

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
