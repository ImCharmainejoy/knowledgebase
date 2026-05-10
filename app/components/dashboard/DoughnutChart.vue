<template>
  <ClientOnly>
    <v-container fluid>
      <v-card
          border="opacity-10 sm"
          rounded="lg"
          variant="text">
          <v-card-actions class="mx-2">
              <v-icon>mdi-chart-bar</v-icon>
              <span class="font-weight-black">Doughnut Chart</span>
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
          <GlobalChartsDoughnut
            :data="data"
            :height="210"
            :chartOptions="options">
            <template #fallback>
              <p>Loading Chart...</p>
            </template>
        </GlobalChartsDoughnut>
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
  labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],
  datasets: [
    {
      backgroundColor: ['#41B883', '#E46651', '#00D8FF', '#DD1B16'],
      data: [40, 20, 80, 10]
    }
  ]
}

const options = {
  responsive: true,
  maintainAspectRatio: false
}


</script>