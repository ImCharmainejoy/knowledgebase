<template>
    <v-container fluid>
        <v-row>
            <v-col cols="12">
                <h1>Admin Dashboard</h1>
                <p>Welcome to the admin dashboard! Here you can manage your application settings, users, and more.<br />
                See <a href="https://vue-chartjs.org/guide/" target="_blank">Charts</a> for more information.</p>
            </v-col>
            <v-col cols="12">
                <DashboardCards :items="items" />
            </v-col>
            <v-col cols="12">
                <DashboardProgressLiniar :review="review" />
            </v-col>
            <v-col cols="12" md="6">
                <DashboardBarChart />
            </v-col>
            <v-col cols="12" md="6">
                <DashboardBubbleChart />
            </v-col>
            <v-col cols="12" md="6">
                <DashboardScatterChart />
            </v-col>
            <v-col cols="12" md="6">
                <DashboardLineChart />
            </v-col>
            <v-col cols="12" md="6">
                <DashboardPieChart />
            </v-col>
            <v-col cols="12" md="6">
                <DashboardPolarChart />
            </v-col>
            <v-col cols="12" md="6">
                <DashboardRadarChart />
            </v-col>
            <v-col cols="12" md="6">
                <DashboardDoughnutChart />
            </v-col>
        </v-row>
    </v-container>
</template>
<script setup>
  const items = [
    {
        title: 'ROLES',
        icon: 'mdi-account-multiple-outline',
        percent: '100%',
        percent_icon: 'mdi-trending-up',
        label: 'View all system registered roles',
        as_of: 'Today',
        color: 'blue',
        value: '10'
    },
    {
        title: 'USERS',
        icon: 'mdi-account-group-outline',
        percent: '100%',
        percent_icon: 'mdi-trending-up',
        label: 'View all system registered users',
        as_of: 'Today',
        color: 'purple',
        value: '11,000'
    },
    {
        title: 'ACTIVE USERS',
        icon: 'mdi-account-heart-outline',
        percent: '80%',
        percent_icon: 'mdi-trending-up',
        label: 'View all system registered active users',
        as_of: 'Today',
        color: 'teal',
        value: '9,000'
    },
    {
        title: 'INACTIVE USERS',
        icon: 'mdi-account-remove-outline',
        percent: '20%',
        percent_icon: 'mdi-trending-up',
        label: 'View all system registered inactive users',
        as_of: 'Today',
        color: 'orange',
        value: '3,000'
    }
  ]
  const review = ''

  const monthItems = [
    { 
    id: 1, month: 'January', value: 'january'
    },
    {
    id: 2, month: 'February', value: 'february'
    },
    {
    id: 3, month: 'March', value: 'march'
    },
    {
    id: 4, month: 'April', value: 'april'
    },
    {
    id: 5, month: 'May', value: 'may'
    },
    {
    id: 6, month: 'June', value: 'june'
    },
    {
    id: 7, month: 'July', value: 'july'
    },
    {
    id: 8, month: 'August', value: 'august'
    },
    {
    id: 9, month: 'September', value: 'september'
    },
    {
    id: 10, month: 'October', value: 'october'
    },
    {
    id: 11, month: 'November', value: 'november'
    },
    {
    id: 12, month: 'December', value: 'december'
    }
  ]
</script>
<style>
.v-sheet--offset {
    top: -24px;
    position: relative;
}
</style>