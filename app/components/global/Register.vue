<template>
  <ClientOnly>
    <v-container fluid class="fill-height">
      <v-row justify="center" align-items="center">
        <v-col cols="12" md="11">
          <v-row justify="center" align-items="center">
            <v-col cols="12" class="py-0">
              <v-card-title class="text-title-large">Register an Account</v-card-title>
            </v-col>
            <v-col cols="12">
              <v-row>
                <v-col cols="12">
                  <v-row>
                    <v-col cols="12" class="py-0">
                      <small class="text-title-large font-weight-bold">Basic Information</small>
                      <v-row>
                        <v-col cols="12" md="6" lg="3" class="mb-0 pb-0">
                          <small>First Name<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-text-field
                            hide-spin-buttons
                            flat
                            variant="solo-filled"
                            density="compact"
                            :hide-details="errors['first_name'] ? false : true"
                            v-model="form.first_name"
                            placeholder="Enter First Name"
                            bg-color="#F0F2F7"
                            color="#223345"
                            class="mx-2 my-0"
                            :error-messages="errors['first_name']">
                          </v-text-field>
                        </v-col>
                        <v-col cols="12" md="6" lg="3">
                          <small>Middle Name<span class="pl-1 text-title-large"></span></small>
                          <v-text-field
                            hide-spin-buttons
                            flat
                            variant="solo-filled"
                            density="compact"
                            :hide-details="errors['middle_name'] ? false : true"
                            v-model="form.middle_name"
                            placeholder="Enter Middle Name"
                            bg-color="#F0F2F7"
                            color="#223345"
                            class="mx-2 my-0"
                            :error-messages="errors['middle_name']">
                          </v-text-field>
                        </v-col>
                        <v-col cols="12" md="6" lg="3">
                          <small>Last Name<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-text-field
                            hide-spin-buttons
                            flat
                            variant="solo-filled"
                            density="compact"
                            :hide-details="errors['last_name'] ? false : true"
                            v-model="form.last_name"
                            placeholder="Enter Last Name"
                            bg-color="#F0F2F7"
                            color="#223345"
                            class="mx-2 my-0"
                            :error-messages="errors['last_name']">
                          </v-text-field>
                        </v-col>
                        <v-col cols="12" md="6" lg="3">
                          <small>Suffix<span class="pl-1 text-title-large"></span></small>
                          <v-autocomplete
                            hide-spin-buttons
                            flat
                            return-string
                            :items="suffixes"
                            :hide-details="errors['suffix'] ? false : true"
                            variant="solo-filled"
                            density="compact"
                            v-model="form.suffix"
                            placeholder="Select Suffix"
                            bg-color="#F0F2F7"
                            color="#223345"
                            class="mx-2 my-0"
                            :error-messages="errors['suffix']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="6">
                          <small>Contact No.<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-text-field
                            hide-spin-buttons
                            flat
                            variant="solo-filled"
                            density="compact"
                            :hide-details="errors['contact'] ? false : true"
                            prefix="+63"
                            v-model="form.contact"
                            v-maska="'###-###-####'"
                            :masked="true"
                            placeholder="Enter Contact No."
                            bg-color="#F0F2F7"
                            color="#223345"
                            class="mx-2 my-0"
                            :error-messages="errors['contact']">
                          </v-text-field>
                        </v-col>
                        <v-col cols="12" md="6">
                          <small>Gender<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-radio-group
                            inline
                            density="comfortable"
                            :hide-details="errors['gender'] ? false : true"
                            v-model="form.gender"
                            :error-messages="errors['gender']"
                            class="my-0 py-2">
                            <v-radio label="Male" value="Male"></v-radio>
                            <v-radio label="Female" value="Female"></v-radio>
                          </v-radio-group>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col cols="12" class="pb-1">
                      <small class="text-title-large font-weight-bold">Address Information</small>
                      <v-row>
                        <v-col cols="12">
                          <small class="ml-3">Status of Residence in Davao City
                            <span class="pl-1 text-red text-title-large">*</span></small>
                          <v-radio-group
                            inline
                            density="comfortable"
                            :hide-details="errors['is_resident'] ? false : true"
                            v-model="form.is_resident"
                            :error-messages="errors['is_resident']"
                            class="ml-3 my-0 py-2">
                            <v-radio label="Resident" :value="1"></v-radio>
                            <v-radio label="Non-Resident" :value="0"></v-radio>
                          </v-radio-group>
                        </v-col>
                        <v-col cols="12">
                          <small>Owner’s Address (No.,Street)<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-text-field
                            hide-spin-buttons
                            flat
                            variant="solo-filled"
                            density="compact"
                            :hide-details="errors['complete_address'] ? false : true"
                            v-model="form.complete_address"
                            v-maska="'###-###-####'"
                            :masked="true"
                            placeholder="Enter Complete Address"
                            bg-color="#F0F2F7"
                            color="#223345"
                            class="mx-2 my-0"
                            :error-messages="errors['complete_address']">
                          </v-text-field>
                        </v-col>
                        <v-col cols="12" md="4">
                          <small>Country<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-autocomplete
                            variant="solo-filled"
                            flat
                            density="compact"
                            :items="countries"
                            :hide-details="errors['country'] ? false : true"
                            v-model="form.country"
                            :disabled="form.is_resident === 1"
                            bg-color="#F0F2F7"
                            color="#223345"
                            placeholder="Select Country"
                            return-object
                            item-title="name"
                            item-value="name"
                            class="mx-2"
                            :error-messages="errors['country']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="4"
                          v-if="form.country == 'PHILIPPINES'">
                          <small>Province<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-autocomplete
                            variant="solo-filled"
                            flat
                            density="compact" 
                            :items="provinces"
                            :hide-details="errors['province'] ? false : true"
                            v-model="form.province"
                            :disabled="form.is_resident === 1 || form.country !== 'PHILIPPINES'"
                            bg-color="#F0F2F7"
                            color="#223345"
                            placeholder="Select Province"
                            return-object
                            item-title="province"
                            item-value="province"
                            class="mx-2"
                            :error-messages="errors['province']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="4"
                          v-if="form.country == 'PHILIPPINES'">
                          <small>City<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-autocomplete
                            variant="solo-filled"
                            flat
                            density="compact"
                            :hide-details="errors['city'] ? false : true"
                            v-model="form.city"
                            :items="cities"
                            return-object
                            :disabled="form.country !== 'PHILIPPINES'"
                            bg-color="#F0F2F7"
                            color="#223345"
                            placeholder="Select City"
                            item-title="city"
                            item-value="city"
                            class="mx-2"
                            :error-messages="errors['city']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="4"
                          v-if="form.is_resident === 1 && form.city === `CITY OF DAVAO`
                          && form.country == 'PHILIPPINES'">
                          <small>District<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-autocomplete
                            variant="solo-filled"
                            flat
                            density="compact"
                            :items="districtItems"
                            :hide-details="errors['district'] ? false : true"
                            v-model="form.district_id"
                            return-string
                            bg-color="#F0F2F7"
                            color="#223345"
                            placeholder="Select District"
                            item-title="name"
                            item-value="name"
                            class="mx-2"
                            :error-messages="errors['district']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="4"
                          v-if="form.country == 'PHILIPPINES'">
                          <small>Barangay<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-autocomplete
                            variant="solo-filled"
                            flat
                            density="compact"
                            :items="barangays"
                            :hide-details="errors['barangay'] ? false : true"
                            v-model="form.barangay"
                            :disabled="form.country !== 'PHILIPPINES'"
                            return-string
                            bg-color="#F0F2F7"
                            color="#223345"
                            placeholder="Select Barangay"
                            item-title="name"
                            item-value="name"
                            class="mx-2"
                            :error-messages="errors['barangay']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="4">
                          <small>Zip Code<span class="pl-1 text-red text-title-large">*</span></small>
                          <v-text-field
                            variant="solo-filled"
                            flat
                            density="compact"
                            :hide-details="errors['zipcode'] ? false : true"
                            v-model="form.zipcode"
                            bg-color="#F0F2F7"
                            color="#223345"
                            class="mx-2"
                            :error-messages="errors['zipcode']">
                          </v-text-field>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols="12" class="pb-1">
                  <small class="text-title-large font-weight-bold">Account Information</small>
                  <v-row>
                    <v-col cols="12">
                      <small>Email Address<span class="pl-1 text-red text-title-large">*</span></small>
                      <v-text-field
                        variant="solo-filled"
                        flat
                        density="compact"
                        autocomplete="off"
                        :hide-details="errors['email'] ? false : true"
                        v-model="form.email"
                        bg-color="#F0F2F7"
                        color="#223345"
                        class="mx-2"
                        prepend-inner-icon="mdi-email"
                        @keyup.enter="submit()"
                        :error-messages="errors['email']" />
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols="12">
                  <v-row>
                    <v-col cols="12" md="6">
                      <small>Password<span class="pl-1 text-red text-title-large">*</span></small>
                      <v-text-field
                        variant="solo-filled"
                        flat
                        density="compact"
                        bg-color="#F0F2F7"
                        @keyup.enter="submit()"
                        autocomplete="off"
                        :append-inner-icon="show.value ? 'mdi-eye-off' : 'mdi-eye'"
                        :type="show.value ? 'text' : 'password'"
                        @click:appendInner="changeType(show)"
                        v-model="form.password"
                        light
                        class="mx-2" prepend-inner-icon="mdi-lock"
                        :error-messages="errors['password']"
                        @input="checkPassword(form.password)" />
                        <div class="text-caption mb-1 mx-2" :class="`text-${strengthInfo(progress).color}`">
                          {{ strengthInfo(progress).text }}
                        </div>

                        <div class="d-flex mb-4 mx-2" style="gap: 8px;">
                          <v-progress-linear
                            v-for="i in 3"
                            :key="i"
                            :model-value="getProgressSegment(i, progress)"
                            :color="strengthInfo(progress).color"
                            height="6"
                            rounded
                          ></v-progress-linear>
                        </div>

                      <GlobalPasswordInfoCard
                        v-if="form.password"
                        :twelve_char="requireTwelveChar(form.password)"
                        :contains_number="containsNumber(form.password)"
                        :contains_uppercase="containsUppercase(form.password)"
                        :contains_lowercase="containsLowercase(form.password)"
                        :contains_special_char="containsSpecialChar(form.password)" />
                    </v-col>
                    <v-col cols="12" md="6">
                      <small>Confirm Password<span class="pl-1 text-red text-title-large">*</span></small>
                      <v-text-field
                        variant="solo-filled"
                        flat
                        density="compact"
                        bg-color="#F0F2F7"
                        @keyup.enter="submit()" autocomplete="off"
                        :append-inner-icon="show1.value ? 'mdi-eye-off' : 'mdi-eye'"
                        :type="show1.value ? 'text' : 'password'"
                        @click:appendInner="changeType(show1)"
                        v-model="form.confirm_password"
                        light
                        class="mx-2"
                        prepend-inner-icon="mdi-lock"
                        :error-messages="errors['confirm_password']"/>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-card-actions>
                <v-checkbox
                  v-model="terms"
                >
              <template v-slot:label>
              <div>
                By continuing, you agree to our
                <v-tooltip location="bottom">
                  <template v-slot:activator="{ props }">
                    <a
                      @click="goToTerms"
                      target="_blank"
                      class="text-blue"
                      v-bind="props"
                    >
                      Terms and Conditions
                    </a>
                  </template>
                  Opens in new window
                </v-tooltip>
              </div>
            </template>
            </v-checkbox>
                <v-spacer />
                <v-btn
                  large
                  width="100px"
                  :disabled="!terms || loading"
                  :loading="loading"
                  @click="submit()"
                  class="mb-2 px-5 global-bg-color text-white">Submit
                </v-btn>
              </v-card-actions>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </ClientOnly>
</template>
<script setup>
import { goTo } from '~/use/useRoutePush'
import { countries } from '~/use/useCountries'
import { brgyItems } from '~/use/useBarangays'
import { provinces } from '~/use/useProvinces'
import { suffixes } from '~/use/useSuffixes'
import { districtItems } from '~/use/useDistrict'
import {
  requireTwelveChar, containsNumber,
  containsUppercase, containsLowercase,
  containsSpecialChar, checkPassword, getProgressSegment,
  strengthInfo
} from '~/use/useSecurity'
import { findIndex } from 'lodash'
import { ref, reactive, watch } from 'vue'

const loading = ref(false)
const terms = ref(false)
const show = reactive({ value: false })
const show1 = reactive({ value: false })

function changeType(show) {
  return show.value = !show.value
}

const form = reactive({
  is_resident: 1,
  country: 'PHILIPPINES',
  province: 'DAVAO DEL SUR',
  city: 'CITY OF DAVAO',
  barangay: [],
  password: '',
  confirm_password: '',
  first_name: '',
  district_id: ''
})

const errors = reactive({})
const barangays = ref([])

const brgyChoices = computed(() => {
  if (form.district_id) {
    let items = brgyItems.filter(item => item.district_id === Number(district_id.id))
    return items
  } else {
    return []
  }
})

const residentData = {
  country: 'PHILIPPINES',
  province: 'DAVAO DEL SUR',
  city: 'CITY OF DAVAO'
}

const nonResidentData = {
  province: '',
  city: {},
  district_id: ''
}

watch(form, (val, oldValue) => {
  if (val.is_resident === 1) {
    for (const key in residentData) {
      form[key] = residentData[key]
    }
    setProvince()
    if (val.district_id) {
      form['district'] = val.district_id.name
    }
  }
  if (val.province) {
    setProvince()
  }
}, { deep: true })

function checkResidency() {
  let dataToSet = form.is_resident === 1 ? residentData : nonResidentData
  for (const key in dataToSet) {
    // form[key] = dataToSet[key]
  }
}

const cities = reactive([])
function setProvince() {
  if (form.province) {
    barangays.value = []
    let index = findIndex(provinces, { province: String(form.province) })
    if (index !== -1) {
      for (let index2 of Object.keys(provinces[index].cities)) {
        cities.push(provinces[index].cities[index2])
      }
      let cindex = findIndex(cities, { city: String(form.city) })
      if (cindex !== -1) {
        barangays.value = cities[cindex].barangays
      } else {
        barangays.value = brgyChoices
      }
    }
  } else {
    barangays.value = brgyChoices
  }
}

function submit() {
  const userId = 1
  // router.push("/")
  // loading.value = true
  this.verify({ api: `verify/${userId}` })
}
function verify(payload) {
  // this.POST_API(payload).then(res => {
  //   this.goTo('index-validate')
  // }).catch(err => {
  //   if (err) {
  //     console.log(err)
  //   }
  // }).finally(() => {
  //   this.loading = false
  // })
}

function goToTerms () {
    goTo('index-termsandconditions')
}

const isLongEnough = computed(() => form.password.length >= 12)
const hasNumber = computed(() => /\d/.test(form.password))
const hasCapital = computed(() => /[A-Z]/.test(form.password))
const hasLowercase = computed(() => /[a-z]/.test(form.password))
const hasSpecial = computed(() => /[!@#$%^&*(),.?":{}|<>]/.test(form.password))

const requirements = computed(() => [
  { text: 'Longer than 12 characters', met: isLongEnough.value },
  { text: 'Contains number', met: hasNumber.value },
  { text: 'Contains capital letter', met: hasCapital.value },
  { text: 'Contains lowercase letter', met: hasLowercase.value },
  { text: 'Contains special character', met: hasSpecial.value },
])

const progress = computed(() => {
  const metCount = requirements.value.filter(r => r.met).length
  return (metCount / requirements.value.length) * 100
})
</script>