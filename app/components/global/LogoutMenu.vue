<template>
  <div class="text-center form-z-index">
    <v-menu v-model="menu" transition="slide-y-transition" persistent :close-on-content-click="false"
      location="bottom end" offset="10" max-width="450px">
      <template v-slot:activator="{ props }">
        <div v-bind="props" class="d-flex align-center cursor-pointer pa-2">
          <v-avatar class="global-bg-color" size="42">
            <span :class="['text-white', wordCount(name_initials) > 3 ? 'text-caption' : 'text-h7']">
              {{ initialLetter(name_initials) }}
            </span>
          </v-avatar>
          <v-icon class="ml-1">
            {{ menu ? 'mdi-chevron-up' : 'mdi-chevron-down' }}
          </v-icon>
        </div>
      </template>

      <v-card elevation="10" rounded="lg">
        <v-list>
          <v-list-item :title="textCapitalize(name)" :subtitle="`${email}`" class="pa-4">
            <template v-slot:prepend>
              <v-avatar class="global-bg-color text-white" size="60">
                <span :class="wordCount(name) > 3 ? 'text-caption' : 'text-h7'">
                  {{ initialLetter(name) }}
                </span>
              </v-avatar>
            </template>

            <template v-slot:subtitle>
              <div class="text-caption">
                {{ role_name === 'Applicant' ? textCapitalize(applicant_role_type) : role_name }}
              </div>
              <div class="text-caption">{{ email }}</div>
            </template>
          </v-list-item>
        </v-list>

        <v-divider></v-divider>

        <v-list density="comfortable">
          <v-list-item v-if="hasRoleAccess" prepend-icon="mdi-lock" title="Change Password"
            class="text-grey-darken-1 font-weight-medium" @click="viewChangePass"></v-list-item>

          <v-list-item v-if="hasRoleAccess" prepend-icon="mdi-account-switch" title="Switch Account"
            class="text-grey-darken-1 font-weight-medium" @click="goToSwitchAccount"></v-list-item>

          <v-list-item v-if="roleId === 3" prepend-icon="mdi-account-box" title="My Profile"
            class="text-grey-darken-1 font-weight-medium" @click="goToProfile"></v-list-item>

          <v-list-item prepend-icon="mdi-logout-variant" title="Log out" class="text-grey-darken-1 font-weight-medium"
            @click="dialog = true; menu = false"></v-list-item>
        </v-list>
      </v-card>
    </v-menu>

    <GlobalConfirmDialog :dialog="dialog" @proceed="logout()" @close="dialog = false"
      message="Are you sure you want to log out ?" color="global-bg-color" :hasConfirm="true" :hasClose="true"
      :isOutlined="true" icon="mdi-logout" />

    <GlobalSnackbar :snack="snackbar" :color="color" :message="snackMsg" @close="snackbar = false" />

    <GlobalConfirmDialog :dialog="confirmDialog" @close="confirmDialog = false" :message="confirmMessage"
      :color="colorStatus" :hasClose="true" :icon="confirmIcon" />

    <GlobalSwitchNavigation :items="switchedItems" />
  </div>
</template>
<script setup>
import { goTo } from '~/use/useRoutePush'
import { ref } from 'vue'
import { useEventsStore } from '@/store/events'
import { initialLetter, wordCount, textCapitalize } from '~/use/useTextTransform'

const dialog = ref(false)
const confirmDialog = ref(false)
const confirmMessage = ref('')
const colorStatus = ref('')
const confirmIcon = ref('')
const menu = ref(false)
const passDialog = ref(false)
const accountErrors = ref({})
const passLoading = ref(false)
const snackbar = ref(false)
const color = ref('')
const snackMsg = ref('')

const eventsStore = useEventsStore()


const name = "Your Long Name Here"
const name_initials = "Y L N H"
const role_name = "Senior Software Architect"

// function name_initials() {
//   return eventsStore.user?.user?.name || ''
// }
// function role_name() {
//   return eventsStore.user?.role_name || ''
// }
function applicant_role_type() {
  return eventsStore.user?.applicant_role_type || ''
}
function email() {
  return eventsStore.user?.user?.email || ''
}
function roleId() {
  return eventsStore.user?.role_id || null
}
function userName() {
  return eventsStore.user?.user?.name || ''
}
function viewChangePass() {
  menu.value = false
  passDialog.value = true
}
function closePassDialog() {
  passDialog.value = false
}
function changePassword(val) {
  snackbar.value = false
  let form = {
    password: val.password,
    confirm_password: val.confirm_password,
  }
}
function goToProfile() {
  menu.value = false
  goTo('/dashboard')
}
function logout() {
  // useNuxtApp().$nextTick(function () {
  //   Logout()
  // })
  goTo('/')
  dialog.value = false
}
function validateAllFields(form) {
  let isValid = true
  for (const key in form) {
    if (!form[key]) {
      isValid = false
    }
  }
  return isValid
}
function isValidationError(status) {
  return status === 422
}
function errorResponses(err, payload) {
  console.error('API Error:', err, 'Payload:', payload)
}

const hasRoleAccess = computed(() => {
  const restrictedRoles = [2, 3, 5, 6, 7, 8, 9]
  return !restrictedRoles.includes(roleId.value)
})

function goToSwitchAccount () {

}

const switchedItems = [
    { title: 'Secretary', icon: 'mdi-account-arrow-left', name: 'index-secretary-dashboard' },
    { title: 'Admin', icon: 'mdi-account-arrow-left', name: 'index-admin-dashboard' }
]
</script>
