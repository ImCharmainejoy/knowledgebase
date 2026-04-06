<template>
    <v-container fluid fill-height>
        <v-row wrap justify="center" align-items="center">
            <v-col xs="12" sm="8" md="7">
                <v-card class="px-5 global-card-border" flat color="#F0F2F5">
                    <v-card-title>Reset your Password</v-card-title>
                    <v-card-text class="mb-12 text-justify" :class="titleClass">We have sent a reset password request to
                        <span class="accent--text">{{ reset_email }}</span>. Please check your email.</v-card-text>
                    <v-card-actions>
                        <v-spacer />
                        <v-btn large :loading="loading" @click="submit()"
                            class="mb-2 px-5 white--text global-bg-color">continue to login</v-btn>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>
<script setup>
import { useDisplay } from 'vuetify'
import { goTo } from '~/use/useRoutePush'
const { lgAndUp } = useDisplay()
const email = ref('')
const errors = reactive({})
const loading = ref(false)

const reset_email = computed(() => {
    // Replace with actual getter from your store
    return ''
})


const titleClass = computed(() => {
    if (lgAndUp.value) {
        return 'subtitle-1 ml-5'
    } else {
        return 'subtitle-2'
    }
})

function submit() {
    goTo('/')
}
</script>
