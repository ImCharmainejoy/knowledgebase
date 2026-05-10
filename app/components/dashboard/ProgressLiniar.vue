<template>
    <v-container fluid>
        <v-card
            border="opacity-10 sm"
            rounded="lg"
            variant="text">
            <v-card-title>
                <div class="text-label-medium text-uppercase my-1">BUDGET</div>

                <div class="text-green-darken-3 text-display-medium font-weight-bold">90%</div>

                <div class="text-title-large text-medium-emphasis font-weight-regular">
                P2,938.00 remaining
                </div>
            </v-card-title>
            <v-card-text class="pt-2 mt-8">
                <div
                :style="`right: calc(${review} - 32px)`"
                class="position-absolute mt-n8 text-body-small text-green-darken-3"
                >
                Eligibility review
                </div>
                <v-progress-linear
                color="green-darken-3"
                height="22"
                model-value="90"
                rounded="lg"
                >
                <v-badge
                    :style="`right: ${review}`"
                    class="position-absolute"
                    color="white"
                    dot
                    inline
                ></v-badge>
                </v-progress-linear>

                <div class="d-flex justify-space-between py-3">
                <span class="text-green-darken-3 font-weight-medium">
                    P26,442.00 remitted
                </span>

                <span class="text-medium-emphasis"> P29,380.00 total </span>
                </div>
            </v-card-text>  
            </v-card>
    </v-container>
</template>
<script setup>
const props = defineProps({
    review: String
})
</script>