<template>
    <v-container fluid>
        <v-row>
            <v-col cols="12">
                <h1>Admin Dashboard</h1>
                <p>Welcome to the admin dashboard! Here you can manage your application settings, users, and more.</p>
            </v-col>
            <v-col cols="12" md="6">
                <v-card class="mt-8 mx-auto overflow-visible" height="300">
                    <v-sheet class="v-sheet--offset mx-auto" color="cyan" elevation="1" max-width="calc(100% - 32px)"
                        rounded="lg">
                        <v-sparkline :labels="labels" :model-value="value" color="white" line-width="2"
                            padding="16"></v-sparkline>
                    </v-sheet>

                    <v-card-text class="pt-0">
                        <div class="text-title-large font-weight-light mb-2">
                            User Registrations
                        </div>
                        <div class="subheading font-weight-light text-grey">
                            Last Campaign Performance
                        </div>
                        <v-divider class="my-2"></v-divider>
                        <v-icon class="me-2" size="small">
                            mdi-clock
                        </v-icon>
                        <span class="text-body-small text-grey font-weight-light">last registration 26 minutes
                            ago</span>
                    </v-card-text>
                </v-card>
            </v-col>
            <v-col cols="12" md="6">
                <v-card class="mt-8 mx-auto overflow-visible" height="300">
                    <v-sheet class="v-sheet--offset mx-auto" color="cyan" elevation="1" max-width="calc(100% - 32px)"
                        rounded="lg">
                        <v-sparkline :key="String(avg)" :gradient="['#f72047', '#ffd200', '#1feaea']" :line-width="3"
                            :model-value="heartbeats" :smooth="16" stroke-linecap="round" auto-draw></v-sparkline>
                    </v-sheet>

                    <v-card-text class="pt-0">
                        <div class="text-title-large font-weight-light mb-2">
                            Role Registrations
                        </div>
                        <div class="subheading font-weight-light text-grey">
                            Last Campaign Performance
                        </div>
                        <v-divider class="my-2"></v-divider>
                        <v-icon class="me-2" size="small">
                            mdi-clock
                        </v-icon>
                        <span class="text-body-small text-grey font-weight-light">last registration 26 minutes
                            ago</span>
                    </v-card-text>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>
<script setup>
import { computed, ref } from 'vue'

const labels = ref([
    '12am',
    '3am',
    '6am',
    '9am',
    '12pm',
    '3pm',
    '6pm',
    '9pm',
])
const value = ref([
    200,
    675,
    410,
    390,
    310,
    460,
    250,
    240,
])

const exhale = ms => new Promise(resolve => setTimeout(resolve, ms))
const checking = ref(false)
const heartbeats = ref([])
const avg = computed(() => {
    const sum = heartbeats.value.reduce((acc, cur) => acc + cur, 0)
    const length = heartbeats.value.length
    if (!sum && !length) return 0
    return Math.ceil(sum / length)
})
function heartbeat() {
    return Math.ceil(Math.random() * (120 - 80) + 80)
}
async function takePulse(inhale = true) {
    checking.value = true
    inhale && await exhale(1000)
    heartbeats.value = Array.from({ length: 20 }, heartbeat)
    checking.value = false
}
takePulse(false)
</script>
<style>
.v-sheet--offset {
    top: -24px;
    position: relative;
}
</style>