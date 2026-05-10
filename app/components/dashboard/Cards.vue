<template>
    <v-container fluid>
        <v-row wrap justify="center" align-items="center">
            <v-col v-for="(item, index) in items" :key="index"
                cols="12" sm="6" md="6" lg="3">
                <v-card
                    border="opacity-10 sm"
                    max-width="360"
                    rounded="lg"
                    variant="text"
                    :prepend-icon="item.icon"
                    >
                    <template v-slot:title>
                        <div class="text-body-small font-weight-bold">{{ item.title }}</div>
                    </template>

                    <template v-slot:append>
                        <v-chip
                        border="sm opacity-100"
                        size="small"
                        variant="text"
                        :class="`text-${item.color}`"
                        >
                        <v-icon :icon="item.percent_icon" start></v-icon> {{ item.percent }}
                        </v-chip>
                    </template>

                    <template v-slot:text>
                        <div class="text-h5 font-weight-black"
                        :class="`text-${item.color}`">{{ item.value }}</div>
                        <small class="text-body-small text-medium-emphasis d-flex justify-space-between align-center">
                        <div>
                            <span>{{ item.as_of }}
                            </span>
                        </div>
                        </small>
                    </template>
                    </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>
<script setup>
const props = defineProps({
    items: Array
})
</script>