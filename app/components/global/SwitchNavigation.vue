<template>
    <v-navigation-drawer
        location="right"
        dark
        app
        mobile-breakpoint
        v-model="isDrawer"
        :style="zindexstyle"
        :temporary="isTemporary"
        :apsolute="isTemporary"
        :permanent="isPermanent"
      >
        <template v-slot:prepend>
          <v-list-item
            lines="two"
            prepend-avatar="https://randomuser.me/api/portraits/women/81.jpg"
            subtitle="Logged in"
            title="Jane Smith"
          ></v-list-item>
        </template>
        <v-divider class="my-2" />
        <v-list class="text-white">
        <template v-for="item in items" :key="item.title">

            <v-list-group v-if="item.children" :value="item.title">
            <template v-slot:activator="{ props }">
                <v-list-item v-bind="props" :prepend-icon="item.icon" :title="item.title"></v-list-item>
            </template>

            <v-list-item v-for="child in item.children" :key="child.title" :title="child.title" :value="child.name"
                :prepend-icon="child.icon" @click="goTo(child.name)"></v-list-item>
            </v-list-group>

            <v-list-item v-else :prepend-icon="item.icon" :title="item.title" :value="item.name"
            @click="goTo(item.name)"></v-list-item>

        </template>
        </v-list>
      </v-navigation-drawer>
</template>
<script setup>
import { useEventsStore } from '@/store/events'
const { smAndUp, mdAndUp, smAndDown } = useDisplay()

const props = defineProps({
  items: Array
})

const eventsStore = useEventsStore()
const isDrawer = computed({
  get() {
    return eventsStore.drawer
  },
  // setter
  set(value) {
    return eventsStore.setDrawer(value)
  }
})

const zindexstyle = computed(() => {
  if (smAndDown.value) {
    return ''
  } else {
    return 'z-index: 1;'
  }
})

const isTemporary = computed(() => {
  if (smAndDown.value) {
    return true
  } else {
    return false
  }
})

const isPermanent = computed(() => {
  if (mdAndUp.value) {
    return eventsStore.drawer
  } else {
    return false
  }
})
</script>