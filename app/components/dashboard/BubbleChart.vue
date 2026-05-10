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
          <GlobalChartsBubble
            :data="data"
            :height="210"
            :chartOptions="options">
            <template #fallback>
              <p>Loading Chart...</p>
            </template>
        </GlobalChartsBubble>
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
      label: 'Data One',
      backgroundColor: '#f87979',
      data: [
        {
          x: 20,
          y: 25,
          r: 5
        },
        {
          x: 40,
          y: 10,
          r: 10
        },
        {
          x: 30,
          y: 22,
          r: 30
        }
      ]
    },
    {
      label: 'Data Two',
      backgroundColor: '#7C8CF8',
      data: [
        {
          x: 10,
          y: 30,
          r: 15
        },
        {
          x: 20,
          y: 20,
          r: 10
        },
        {
          x: 15,
          y: 8,
          r: 30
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