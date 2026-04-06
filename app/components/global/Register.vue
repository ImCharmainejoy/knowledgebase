<template>
  <ClientOnly>
    <v-container fluid class="fill-height">
      <v-row justify="center" align-items="center">
        <v-col cols="12" md="11">
          <v-row justify="center" align-items="center" class="mb-12">
            <v-col cols="12">
              <v-card-title>Register an Account</v-card-title>
            </v-col>
            <v-col cols="12">
              <v-row>
                <v-col cols="12">
                  <v-row>
                    <v-col cols="12">
                      <small>Basic Information</small>
                      <v-row>
                        <v-col cols="12" md="6" lg="3">
                          <small>First Name<span class="pl-1 red--text title">*</span></small>
                          <v-text-field v-model="form.first_name" variant="solo-filled" flat density="compact"
                            placeholder="First Name" bg-color="#F0F2F7" color="#223345" class="mx-2"
                            :error-messages="errors['first_name']"></v-text-field>
                        </v-col>
                        <v-col cols="12" md="6" lg="3">
                          <small>Middle Name<span class="pl-1 title"></span></small>
                          <v-text-field v-model="form.middle_name" variant="solo-filled" flat density="compact"
                            placeholder="Middle Name" bg-color="#F0F2F7" color="#223345" class="mx-2"
                            :error-messages="errors['middle_name']"></v-text-field>
                        </v-col>
                        <v-col cols="12" md="6" lg="3">
                          <small>Last Name<span class="pl-1 red--text title">*</span></small>
                          <v-text-field v-model="form.last_name" variant="solo-filled" flat density="compact"
                            placeholder="Last Name" bg-color="#F0F2F7" color="#223345" class="mx-2"
                            :error-messages="errors['last_name']"></v-text-field>
                        </v-col>
                        <v-col cols="12" md="6" lg="3">
                          <small>Suffix<span class="pl-1 title"></span></small>
                          <v-autocomplete v-model="form.suffix" :items="suffixes" variant="solo-filled" flat
                            density="compact" bg-color="#F0F2F7" base-color="#223345" placeholder="Select Suffix"
                            return-string class="mx-2" required :error-messages="errors['suffix']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="6">
                          <small>Contact No. (Please make sure to use your active contact number for application
                            tracking purposes.)<span class="pl-1 red--text title">*</span></small>
                          <v-text-field v-model="form.contact" variant="solo-filled" flat density="compact"
                            placeholder="Contact No." bg-color="#F0F2F7" color="#223345" v-maska="'###-###-####'"
                            :masked="true" prefix="+63" class="mx-2" :error-messages="errors['contact']"></v-text-field>
                        </v-col>
                        <v-col cols="12" md="3">
                          <small>Gender<span class="pl-1 red--text title">*</span></small>
                          <v-radio-group v-model="form.gender" row :error-messages="errors['gender']" class="my-0 py-2">
                            <v-radio label="Male" value="Male"></v-radio>
                            <v-radio label="Female" value="Female"></v-radio>
                          </v-radio-group>
                        </v-col>
                        <v-col cols="12" md="3">
                          <small>PSN (PhilSys Number)<span class="pl-1 title"></span></small>
                          <v-text-field v-model="form.psn" variant="solo-filled" flat density="compact"
                            v-maska="'####-####-####-####'" placeholder="####-####-####-####" bg-color="#F0F2F7"
                            color="#223345" class="mx-2"></v-text-field>
                        </v-col>
                      </v-row>
                    </v-col>
                    <v-col cols="12">
                      <small class="subtitle-1 font-weight-medium">Address Information</small>
                      <v-row>
                        <v-col cols="12">
                          <small class="ml-3">Status of Residence in Davao City
                            <span class="pl-1 red--text">*</span><span class="pl-1 red--text title">*</span></small>
                          <v-radio-group v-model="form.is_resident" class="ml-3 my-0 py-2" inline>
                            <v-radio label="Resident" :value="1"></v-radio>
                            <v-radio label="Non-Resident" :value="0"></v-radio>
                          </v-radio-group>
                        </v-col>
                        <v-col cols="12">
                          <small>Owner’s Address (No.,Street)<span class="pl-1 red--text title">*</span></small>
                          <v-text-field v-model="form.complete_address" variant="solo-filled" flat density="compact"
                            placeholder="Complete Address" bg-color="#F0F2F7" color="#223345" class="mx-2"
                            :error-messages="errors['complete_address']"></v-text-field>
                        </v-col>
                        <v-col cols="12" md="4">
                          <small>Country<span class="pl-1 red--text title">*</span></small>
                          <v-autocomplete v-model="form.country" :items="countries" variant="solo-filled" flat
                            density="compact" :disabled="form.is_resident === 1" bg-color="#F0F2F7" color="#223345"
                            placeholder="Select Country" return-object item-text="name" item-value="name" class="mx-2"
                            required :error-messages="errors['country']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="4">
                          <small>Province<span class="pl-1 red--text title">*</span></small>
                          <v-autocomplete v-model="form.province" :items="provinces" variant="solo-filled" flat
                            density="compact" :disabled="form.is_resident === 1 || form.country !== 'PHILIPPINES'"
                            bg-color="#F0F2F7" color="#223345" placeholder="Select Province" return-string
                            item-title="province" item-value="province" class="mx-2" required
                            :error-messages="errors['province']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="4">
                          <small>City<span class="pl-1 red--text title">*</span></small>
                          <v-autocomplete v-if="form.is_resident === 0" v-model="form.city" :items="cities"
                            variant="solo-filled" flat density="compact" return-string
                            :disabled="form.country !== 'PHILIPPINES'" bg-color="#F0F2F7" color="#223345"
                            placeholder="Select City" item-text="city" item-value="city" class="mx-2"
                            :error-messages="errors['city']">
                          </v-autocomplete>
                          <v-text-field v-model="form.city" variant="solo-filled" flat density="compact"
                            v-if="form.is_resident === 1" :disabled="form.is_resident === 1" placeholder="City"
                            bg-color="#F0F2F7" color="#223345" class="mx-2"
                            :error-messages="errors['city']"></v-text-field>
                        </v-col>
                        <v-col cols="12" md="4" v-if="form.is_resident === 1">
                          <small>District<span class="pl-1 red--text title">*</span></small>
                          <v-autocomplete v-model="form.district_id" :items="districtItems" variant="solo-filled" flat
                            density="compact" return-object bg-color="#F0F2F7" color="#223345"
                            placeholder="Select District" item-title="name" item-value="name" class="mx-2"
                            :error-messages="errors['district']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="4">
                          <small>Barangay<span class="pl-1 red--text title">*</span></small>
                          <v-autocomplete v-model="form.barangay" :items="barangays" variant="solo-filled" flat
                            density="compact" :disabled="form.country !== 'PHILIPPINES'" return-string
                            bg-color="#F0F2F7" color="#223345" placeholder="Select Barangay" item-text="name"
                            item-value="name" class="mx-2" :error-messages="errors['barangay']">
                          </v-autocomplete>
                        </v-col>
                        <v-col cols="12" md="4">
                          <small>Zip Code<span class="pl-1 red--text title">*</span></small>
                          <v-text-field v-model="form.zipcode" variant="solo-filled" flat density="compact"
                            bg-color="#F0F2F7" color="#223345" class="mx-2"
                            :error-messages="errors['zipcode']"></v-text-field>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols="12">
                  <small class="subtitle-1 font-weight-bold">Account Information</small>
                  <v-row>
                    <v-col cols="12">
                      <small>Email Address<span class="pl-1 red--text title">*</span></small>
                      <v-text-field variant="solo-filled" flat density="compact" autocomplete="off" v-model="form.email"
                        bg-color="#F0F2F7" color="#223345" class="mx-2" prepend-inner-icon="mdi-email"
                        @keyup.enter="submit()" :error-messages="errors['email']" />
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols="12">
                  <v-row>
                    <v-col cols="12">
                      <GlobalPasswordInfoCard :twelve_char="requireTwelveChar(form.password)"
                        :contains_number="containsNumber(form.password)"
                        :contains_uppercase="containsUppercase(form.password)"
                        :contains_lowercase="containsLowercase(form.password)"
                        :contains_special_char="containsSpecialChar(form.password)" />
                    </v-col>
                    <v-col cols="12" md="6">
                      <small>Password<span class="pl-1 red--text title">*</span>:</small>
                      <v-text-field variant="solo-filled" flat density="compact" bg-color="#F0F2F7"
                        @keyup.enter="submit()" autocomplete="off"
                        :append-inner-icon="show.value ? 'mdi-eye-off' : 'mdi-eye'"
                        :type="show.value ? 'text' : 'password'" @click:appendInner="changeType(show)"
                        v-model="form.password" light class="mx-2" prepend-inner-icon="mdi-lock"
                        :error-messages="errors['password']" :rules="[rules.required, rules.min, rules.strength]"
                        @input="checkPassword(form.password)" :color="score(form.password).color" />
                    </v-col>
                    <v-col cols="12" md="6">
                      <small>Confirm Password<span class="pl-1 red--text title">*</span></small>
                      <v-text-field variant="solo-filled" flat density="compact" bg-color="#F0F2F7"
                        @keyup.enter="submit()" autocomplete="off"
                        :append-inner-icon="show1.value ? 'mdi-eye-off' : 'mdi-eye'"
                        :type="show1.value ? 'text' : 'password'" @click:appendInner="changeType(show1)"
                        v-model="form.confirm_password" light class="mx-2" prepend-inner-icon="mdi-lock"
                        :error-messages="errors['confirm_password']"
                        :rules="[rules.required, rules.min, rules.strength]"
                        :color="score(form.confirm_password).color" />
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-card-actions>
                <v-spacer />
                <v-btn large width="100px" :disabled="loading" :loading="loading" @click="submit()"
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
  containsSpecialChar, checkPassword, rules, score
} from '~/use/useSecurity'
import { findIndex } from 'lodash'
import { ref, reactive, watch } from 'vue'

const loading = ref(false)
const show = reactive({ value: false })
const show1 = reactive({ value: false })

function changeType(show) {
  return show.value = !show.value
}

const form = reactive({
  is_resident: 1,
  city: 'Davao City',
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
  city: '',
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
</script>