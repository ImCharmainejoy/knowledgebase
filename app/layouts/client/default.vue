<template>
    <v-app>
        <GlobalToolbar />
        <GlobalNavigation :items="items" />
        <v-main>
            <slot />
        </v-main>
    </v-app>
</template>
<script setup>
const items = [
    { title: 'Dashboard', icon: 'mdi-home', name: 'index-client-dashboard' },
    { title: 'FAQ', icon: 'mdi-frequently-asked-questions', name: 'index-client-faqs' }
]
</script>
