<template>
  <v-app-bar color="white" fixed clipped class="toolbar-bg elevation-1 xs12"
    style='padding-left: 10px; padding-right: auto; z-index: 999;'>
    <v-app-bar-nav-icon @click="doToggleNav(toggle = !toggle)">
    </v-app-bar-nav-icon>
    <v-toolbar-title class="pointer" v-if="smAndUp">Mini Clean Business Solution's Development Team
      Infosoft</v-toolbar-title>
    <v-toolbar-title v-if="smAndDown" class="pointer font-weight-bold caption">INFOSOFT
    </v-toolbar-title>
    <v-spacer />

    <GlobalLogoutMenu />
  </v-app-bar>
</template>
<script setup>
import { useEventsStore } from '~/store/events'
import { includes } from 'lodash'
import { ref, computed, watch, onMounted } from 'vue'
import { goTo } from '~/use/useRoutePush'

const toggle = ref(false)
const openMenu = ref(false)

const { smAndUp, smAndDown } = useDisplay()

const fontSize = computed(() => {
  if (smAndUp) {
    return 'text-h7'
  } else {
    return 'caption'
  }
})

const isToken = computed(() => {
  const token = localStorage.getItem('token')
  if (!token) return false
  return true
})

const routePath = computed(() => {
  return useNuxtApp().$route.path
})
const isRemarkedDocument = computed(() => {
  return routePath.value === '/remarkeduploads'
})

const eventsStore = useEventsStore()

watch(() => eventsStore.drawer, (val) => {
  toggle.value = val
}, { deep: true })

function hasViewRoute(route) {
  return includes(route, 'viewmore')
}
function doToggleNav(val) {
  eventsStore.setDrawer(val)
}
function goToRegister() {
  // eventsStore.SET_PRIVACY_DIALOG(true)
  goTo({ name: 'index-registerbusiness' })
}
function goToLogin() {
  eventsStore.SET_IS_TOOLBAR(true)
  eventsStore.SET_VIEW_MORE_DIALOG(true)
  eventsStore.SET_IS_EMAIL(false)
}
function goToBusiness() {
  useNuxtApp().$nextTick(function () {
    // Logout()
  })
  goTo({ name: 'index-businessincentives' })
}

onMounted(() => {
  toggle.value = eventsStore.drawer
})

onMounted(() => {
  // Cleanup if needed
})  
</script>