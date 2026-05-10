<template>
  <ClientOnly>
    <v-container fluid>
      <v-card
          border="opacity-10 sm"
          rounded="lg"
          variant="text">
          <v-card-actions class="mx-2">
              <v-icon>mdi-chart-bar</v-icon>
              <span class="font-weight-black">Radar Chart</span>
            <v-spacer />
            <v-autocomplete
              :width="mobile ? '70px' : '40px'"
              class="mt-3"
              v-model="values"
              :items="items"
              density="compact"
              label="Filter"
              variant="outlined"
            ></v-autocomplete>
          </v-card-actions>
          <v-card-text>
          <GlobalChartsRadar
            :data="data"
            :height="210"
            :chartOptions="options">
            <template #fallback>
              <p>Loading Chart...</p>
            </template>
          </GlobalChartsRadar>
        </v-card-text>
        </v-card>
    </v-container>
  </ClientOnly>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useDisplay  } from 'vuetify'
const { mobile } = useDisplay()

const items = ['foo', 'bar', 'fizz', 'buzz']

const values = ref('foo')
const data = {
  labels: [
    'Eating',
    'Drinking',
    'Sleeping',
    'Designing',
    'Coding',
    'Cycling',
    'Running'
  ],
  datasets: [
    {
      label: 'My First dataset',
      backgroundColor: 'rgba(179,181,198,0.2)',
      borderColor: 'rgba(179,181,198,1)',
      pointBackgroundColor: 'rgba(179,181,198,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(179,181,198,1)',
      data: [65, 59, 90, 81, 56, 55, 40]
    },
    {
      label: 'My Second dataset',
      backgroundColor: 'rgba(255,99,132,0.2)',
      borderColor: 'rgba(255,99,132,1)',
      pointBackgroundColor: 'rgba(255,99,132,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(255,99,132,1)',
      data: [28, 48, 40, 19, 96, 27, 100]
    }
  ]
}
const options = {
  responsive: true,
  maintainAspectRatio: false
}
</script>