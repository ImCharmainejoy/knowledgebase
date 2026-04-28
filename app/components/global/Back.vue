<template>
    <v-app-bar color="transparent" elevation="0">
        <v-btn variant="text" class="global-text-color" @click="goTo('index')">
            <v-icon>mdi-chevron-left</v-icon>
            Back
        </v-btn>
    </v-app-bar>
</template>
<script setup lang="ts">
import { goTo } from '@/use/useRoutePush.js'
</script>