<template>
    <v-container fluid>
        <v-row>
            <v-col cols="12">
                <h1>Admin Roles Settings</h1>
                <p>Welcome to the admin roles settings page!</p>
            </v-col>
            <v-col cols="12">
                <v-card flat>
                    <v-card-title class="d-flex align-center pe-2">
                        <v-icon icon="mdi-account-cog"></v-icon> &nbsp;
                        Roles

                        <v-spacer></v-spacer>

                        <v-text-field v-model="search" density="compact" label="Search" prepend-inner-icon="mdi-magnify"
                            variant="solo-filled" flat hide-details single-line></v-text-field>
                    </v-card-title>

                    <v-divider></v-divider>
                    <v-data-table v-model:search="search" :filter-keys="['role']" :items="items">
                        <template v-slot:item.role="{ item }">
                            <v-chip :color="item.role === 'Admin' ? 'blue' : item.role === 'Client' ? 'green' : 'grey'"
                                :text="item.role" class="text-uppercase" size="small" label></v-chip>
                        </template>
                    </v-data-table>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>
<script setup>
import { ref } from 'vue'

const search = ref('')
const items = [
    { id: 1, role: "Admin", description: "an Administrator acts as the \"Superuser\" or the orchestrator of the platform" },
    { id: 2, role: "Client", description: "a regular user with limited privileges" },
    { id: 3, role: "Applicant", description: "a user who has applied for access to the platform" }
]
</script>