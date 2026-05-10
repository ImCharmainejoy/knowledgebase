<template>
  <ClientOnly>
    <v-container fluid>
      <v-card
          border="opacity-10 sm"
          rounded="lg"
          variant="text">
          <v-card-actions class="mx-2">
              <v-icon>mdi-chart-bar</v-icon>
              <span class="font-weight-black">Bar Chart</span>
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
            <GlobalChartsBar
              :data="data"
            :height="210"
              :chartOptions="options">
              <template #fallback>
                <p>Loading Chart...</p>
              </template>
            </GlobalChartsBar>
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
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ],
  datasets: [
    {
      label: 'Data One',
      backgroundColor: '#f87979',
      data: [40, 20, 12, 39, 10, 40, 39, 80, 40, 20, 12, 11]
    }
  ]
}

const options = {
  responsive: true,
  maintainAspectRatio: false
}
</script>