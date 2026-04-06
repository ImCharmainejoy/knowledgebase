<template>
  <v-navigation-drawer dark app mobile-breakpoint v-model="isDrawer" :style="zindexstyle" :temporary="isTemporary"
    :apsolute="isTemporary" :permanent="isPermanent" class="global-bg-color">
    <v-row justify="center" align="center" class="mt-12 pt-12 mx-0 px-0">
      <v-col cols="12" class="text-center">

        <h4 class="mb-4">
          <v-avatar class="pa-1" size="60" color="white">
            <span :class="[wordCount(name_initials) > 3 ? 'text-caption' : 'text-h7', 'text-black']">
              {{ initialLetter(name_initials) }}
            </span>
          </v-avatar>
        </h4>

        <div :class="[wordCount(name) > 3 ? 'text-body-2' : 'text-subtitle-1', 'text-white font-weight-light mb-2']"
          style="overflow-wrap: break-word;">
          {{ name }}
        </div>

        <div class="mt-3">
          <v-chip label :size="wordCount(role_name) > 3 ? 'small' : 'default'" class="font-weight-medium">
            {{ role_name }}
          </v-chip>
        </div>

      </v-col>
    </v-row>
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
import { ref, computed } from 'vue'
import { goTo } from '~/use/useRoutePush'
import { initialLetter, wordCount } from '~/use/useTextTransform'
import { useDisplay } from 'vuetify'
import { useEventsStore } from '@/store/events'
const { smAndUp, mdAndUp, smAndDown } = useDisplay()

const props = defineProps({
  items: Array
})

const nav_drawer = ref(false)
const right = ref(null)
const mini = ref(false)
const model = ref(0)
const isActiveMenu = ref(null)
const activeMenuIndex = ref(null)

const imgWidth = computed(() => {
  if (smAndUp.value) {
    return '40px'
  } else {
    return '50px'
  }
})

const imgHeight = computed(() => {
  if (smAndUp.value) {
    return '40px'
  } else {
    return '40px'
  }
})

const fontSize = computed(() => {
  if (smAndUp.value) {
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

const logoTitle = computed(() => {
  if (mdAndUp.value) return ''
  return 'letter-spacing: -1px; font-size: 21px; margin-left: -1px;'
})
const eventsStore = useEventsStore()
const isPermanent = computed(() => {
  if (mdAndUp.value) {
    return eventsStore.drawer
  } else {
    return false
  }
})
const isDrawer = computed({
  get() {
    return eventsStore.drawer
  },
  // setter
  set(value) {
    return eventsStore.setDrawer(value)
  }
})
const isActiveModel = computed({
  get() {
    return eventsStore.is_active
  },
  // setter
  set(value) {
    return eventsStore.setIsActive(value)
  }
})
function setClickedRoute(model, index) {
  eventsStore.setActiveIndex(index)
  eventsStore.setIsActive(model)
}
function setClickedGroupRoute(model, index, groupIndex) {
  let totalIdx = null
  totalIdx = groupIndex + index + (index + 2)
  eventsStore.setActiveIndex(totalIdx)
  eventsStore.setIsActive(model)
}

const isTemporary = computed(() => {
  if (smAndDown.value) {
    return true
  } else {
    return false
  }
})
const zindexstyle = computed(() => {
  if (smAndDown.value) {
    return ''
  } else {
    return 'z-index: 1;'
  }
})

function LogoutUser() {
  this.$nextTick(() => {
    this.Logout()
  })
  this.goTo('/')
}
const name = "Your Long Name Here"
const name_initials = "Y L N H"
const role_name = "Senior Software Architect"

</script>
<style>
div.v-toolbar__extension {
  background-color: #082B49;
  text-align: left;
}

.v-toolbar--prominent .v-toolbar__content {
  align-items: center !important;
}

.v-toolbar--prominent:not(.v-toolbar--bottom) .v-toolbar__title {
  align-self: unset !important;
}

.v-toolbar__title.v-app-bar-title,
.v-toolbar__title.v-app-bar-title>div,
.v-toolbar__title.v-app-bar-title>div>div {
  width: 100% !important;
}
</style>
