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
    { title: 'Dashboard', icon: 'mdi-home', name: 'index-admin-dashboard' },
    {
        title: 'Settings', icon: 'mdi-cog',
        children: [
            { title: 'Users', icon: 'mdi-account-group', name: 'index-admin-settings-users' },
            { title: 'Roles', icon: 'mdi-account-cog', name: 'index-admin-settings-roles' }
        ]
    }
]
</script>
