<template>
  <ClientOnly>
    <v-container fluid>
      <v-card
          border="opacity-10 sm"
          rounded="lg"
          variant="text">
          <v-card-actions class="mx-2">
              <v-icon>mdi-chart-bar</v-icon>
              <span class="font-weight-black">Scatter Chart</span>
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
          <GlobalChartsScatter
            :data="data"
            :height="210"
            :chartOptions="options">
            <template #fallback>
              <p>Loading Chart...</p>
            </template>
          </GlobalChartsScatter>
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
  datasets: [
    {
      label: 'Scatter Dataset 1',
      fill: false,
      borderColor: '#f87979',
      backgroundColor: '#f87979',
      data: [
        {
          x: -2,
          y: 4
        },
        {
          x: -1,
          y: 1
        },
        {
          x: 0,
          y: 0
        },
        {
          x: 1,
          y: 1
        },
        {
          x: 2,
          y: 4
        }
      ]
    },
    {
      label: 'Scatter Dataset 2',
      fill: false,
      borderColor: '#7acbf9',
      backgroundColor: '#7acbf9',
      data: [
        {
          x: -2,
          y: -4
        },
        {
          x: -1,
          y: -1
        },
        {
          x: 0,
          y: 1
        },
        {
          x: 1,
          y: -1
        },
        {
          x: 2,
          y: -4
        }
      ]
    }
  ]
}

const options = {
  responsive: true,
  maintainAspectRatio: false
}

</script>