<template>
    <v-container fluid>
        <v-row>
            <v-col cols="12">
                <h1>Admin Users Settings</h1>
                <p>Welcome to the admin users settings page!</p>
            </v-col>
            <v-col cols="12">
                <v-card flat>
                    <v-card-title class="d-flex align-center pe-2">
                        <v-icon icon="mdi-account-group"></v-icon> &nbsp;
                        Users

                        <v-spacer></v-spacer>

                        <v-text-field v-model="search" density="compact" label="Search" prepend-inner-icon="mdi-magnify"
                            variant="solo-filled" flat hide-details single-line></v-text-field>
                    </v-card-title>

                    <v-divider></v-divider>
                    <v-data-table v-model:search="search" :filter-keys="['name']" :items="items">
                        <template v-slot:item.image="{ item }">
                            <v-card flat class="my-2" rounded>
                                <v-img :src="item.image" class="border-dotted" color="grey" height="65" width="65"
                                    image-class="transition-400 hover:scale-90 elevation-2" cover></v-img>
                            </v-card>
                        </template>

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
    { id: 1, name: "John Doe", role: "Admin", email: "john@example.com", image: 'https://cdn.vuetifyjs.com/images/lists/1.jpg' },
    { id: 2, name: "Mariah Carey", role: "Client", email: "mariah@example.com", image: 'https://cdn.vuetifyjs.com/images/lists/2.jpg' },
    { id: 3, name: "Alexander Hamilton Smith", role: "Applicant", email: "alex@example.com", image: 'https://cdn.vuetifyjs.com/images/lists/3.jpg' },
    { id: 4, name: "Li Na", role: "Client", email: "lina@example.com", image: 'https://cdn.vuetifyjs.com/images/lists/4.jpg' },
    { id: 5, name: "Christopher Nolan", role: "Admin", email: "chris@example.com", image: 'https://cdn.vuetifyjs.com/images/lists/5.jpg' },
    { id: 6, name: "Sarah Jessica Parker", role: "Client", email: "sjp@example.com", image: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { id: 7, name: "Bo", role: "Applicant", email: "bo@example.com", image: 'https://randomuser.me/api/portraits/women/2.jpg' },
    { id: 8, name: "Victoria Elizabeth Regina", role: "Admin", email: "queen@example.com", image: 'https://randomuser.me/api/portraits/women/1.jpg' },
    { id: 9, name: "Leonardo Da Vinci", role: "Client", email: "leo@example.com", image: 'https://randomuser.me/api/portraits/women/4.jpg' },
    { id: 10, name: "X", role: "Applicant", email: "x@example.com", image: 'https://i.pravatar.cc/300?img=12' }
]
</script>