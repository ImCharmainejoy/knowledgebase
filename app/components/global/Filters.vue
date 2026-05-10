<template>
  <v-card :flat="flat" :class="cardClass || 'my-2 py-4'">
    <!-- Desktop Toolbar (md and up) -->
    <v-toolbar v-if="mdAndUp" flat color="white">
      <v-card-title class="text-wrap">{{ cardTitle }}</v-card-title>

      <v-spacer v-if="cardTitle" />

      <v-text-field v-if="isSearch" v-model="keyword" :variant="variant" :density="density"
        :prepend-inner-icon="mobile ? '' : 'mdi-magnify'" :label="label" :hint="hint" :placeholder="placeholder"
        :color="color" :bg-color="backgroundColor" clearable class="my-3 px-3 pt-6 text-black" @click:clear="clear"
        @keyup.enter="EnterSearch" />

      <v-spacer v-if="!cardTitle" />

      <!-- Batch Sign Action -->
      <v-btn v-if="isBatchSign" :disabled="isBatchSignEnabled" variant="text" size="large" class="text-none mr-1 mb-1"
        @click="$emit('batch')">
        <span class="primary-text-color">Batch Sign</span>
        <v-icon end class="primary-text-color">mdi-file-sign</v-icon>
      </v-btn>

      <!-- Sort Menu -->
      <v-menu v-if="isFilterSortBy">
        <template v-slot:activator="{ props }">
          <v-btn v-bind="props" variant="outlined" size="large" class="text-none mr-1 mb-1">
            {{ sortTitle }} {{ sortname }}<v-icon end>mdi-menu-down</v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item @click="sortBy('desc')" title="Newest" />
          <v-list-item @click="sortBy('asc')" title="Oldest" />
        </v-list>
      </v-menu>

      <!-- Filter/Reset Toggle -->
      <v-btn v-if="isFilter" size="large" class="text-none mr-1 mb-1 text-white"
        :class="isSwitched ? 'bg-error' : 'primary-bg-color'"
        @click="isSwitched ? $emit('closeFilter') : $emit('open')">
        {{ isSwitched ? 'Reset' : 'Filter' }}
        <v-icon end>{{ isSwitched ? 'mdi-refresh' : 'mdi-menu-down' }}</v-icon>
      </v-btn>

      <!-- Add Button -->
      <v-btn v-if="isAdd" :loading="loading" :disabled="isAddDisabled" size="large"
        class="text-none mr-1 mb-1 primary-bg-color text-white" @click="$emit('add')">
        <v-icon start>{{ addTitleIcon }}</v-icon>
        <span :class="addBtnClass">{{ addTitle }}</span>
      </v-btn>

      <!-- Status Button -->
      <v-btn v-if="isStatus" :width="statusWidth" :loading="statusloading" :disabled="isStatusDisabled" color="accent"
        variant="outlined" class="text-none mr-1 mb-1" :class="fontSize" @click="$emit('clickStatus')">
        {{ status }}
        <template v-slot:loader>updating...</template>
      </v-btn>
    </v-toolbar>

    <!-- Mobile Header (sm and down) -->
    <v-card-title v-if="!mdAndUp" class="pa-0 mb-3">
      <v-container fluid>
        <v-row>
          <v-col cols="12">
            <v-card-title>{{ cardTitle }}</v-card-title>
          </v-col>

          <v-col v-if="isSearch" cols="12">
            <v-text-field v-model="keyword" :variant="variant" :density="density" prepend-inner-icon="mdi-magnify"
              :label="label" class="mb-3 text-black" clearable @keyup.enter="EnterSearch" />
          </v-col>

          <!-- Mobile Actions -->
          <v-col v-if="breakPoints" cols="12" class="d-flex justify-end">
            <v-tooltip v-if="isBatchSign" text="Batch Sign" location="top">
              <template v-slot:activator="{ props }">
                <v-btn v-bind="props" icon="mdi-file-sign" class="primary-bg-color mr-1" @click="$emit('batch')" />
              </template>
            </v-tooltip>

            <v-tooltip v-if="isAdd" :text="addTitle" location="top">
              <template v-slot:activator="{ props }">
                <v-btn v-bind="props" :icon="addTitleIcon" class="primary-bg-color" @click="$emit('add')" />
              </template>
            </v-tooltip>
          </v-col>
        </v-row>
      </v-container>
    </v-card-title>

    <!-- Filter Tabs Section -->
    <v-expand-transition>
      <div v-if="isSwitched">
        <v-tabs v-model="tab" align-tabs="center" show-arrows class="mb-4">
          <v-tab v-for="(item, index) in filterItems" :key="index" :value="index" class="text-none">
            <div class="d-flex flex-column align-center pa-2">
              <v-avatar color="accent" size="40" class="mb-1">
                <v-icon color="white">{{ item.icon }}</v-icon>
              </v-avatar>
              <span class="text-caption">{{ item.filtername }}</span>
            </div>
          </v-tab>
        </v-tabs>

        <v-window v-model="tab" class="bg-grey-lighten-4 pa-4">
          <v-window-item v-for="(item, index) in filterItems" :key="index">
            <!-- Insert Dynamic Filter Components Here -->
            <p class="text-center text-grey">Filter content for {{ item.filtername }}</p>
          </v-window-item>
        </v-window>
      </div>
    </v-expand-transition>
  </v-card>
</template>
<script setup>
import {
  filteredData,
  clearFilteredData,
  setFilteredData,
  getFilteredFields
} from '~/use/useFilter'
import { useDisplay } from 'vuetify'
const { smAndUp, mdAndUp, mobile } = useDisplay()
import { useFiltersStore } from '~/store/filters'
import { useEventsStore } from '~/store/events'
const { filter, SET_FILTER } = useFiltersStore()
const { setDrawer } = useEventsStore()

const props = defineProps({
  addTitle: {
    required: false,
    type: String
  },
  addTitleIcon: {
    required: false,
    type: String
  },
  addFilterIcon: {
    required: false,
    type: String
  },
  label: {
    required: false,
    type: String
  },
  hint: {
    required: false,
    type: String
  },
  isSwitched: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  isSearch: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  filterItems: {
    required: false,
    type: [Object, Array]
  },
  isFilter: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  isAdd: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  isExport: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  btnEnrollTitle: {
    required: false,
    type: String
  },
  value: [String, Number, Array, Object, Boolean],
  loading: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  link: {
    required: false,
    type: String
  },
  isDisabled: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  isWord: {
    type: Boolean,
    default: () => {
      return true
    }
  },
  isExcel: {
    type: Boolean,
    default: () => {
      return true
    }
  },
  isPdf: {
    type: Boolean,
    default: () => {
      return true
    }
  },
  importLink: {
    type: String
  },
  addBtnClass: {
    type: String,
    default: () => {
      return ''
    }
  },
  isAddDisabled: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  isStatus: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  statusloading: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  isStatusDisabled: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  status: {
    required: false,
    type: String
  },
  statusIcon: {
    required: false,
    type: String
  },
  btnEnrollIcon: {
    required: false,
    type: String
  },
  exportClass: {
    required: false,
    type: String
  },
  lecLink: {
    required: false,
    type: String
  },
  lecLabLink: {
    required: false,
    type: String
  },
  labLink: {
    required: false,
    type: String
  },
  isImport: {
    type: Boolean,
    default: () => {
      return false
    }
  },
  importClass: {
    required: false,
    type: String
  },
  isAddDefault: {
    type: Boolean,
    default: () => {
      return false
    }
  },
  placeholder: String,
  addFilterTitle: String,
  cardTitle: String,
  variant: {
    type: String,
    default: () => {
      return 'default'
    }
  },
  flat: {
    type: Boolean,
    default: () => {
      return false
    }
  },
  text: {
    type: Boolean,
    default: () => {
      return true
    }
  },
  large: {
    type: Boolean,
    default: () => {
      return false
    }
  },
  density: {
    type: String,
    default: () => {
      return 'default'
    }
  },
  cardClass: String,
  color: String,
  backgroundColor: String,
  isSearchIcon: {
    required: false,
    type: Boolean,
    default: () => {
      return false
    }
  },
  searchIcon: String,
  searchTitle: String,
  isFilterSortBy: {
    type: Boolean,
    default: () => {
      return true
    }
  },
  sortTitle: String,
  isBatchSign: {
    type: Boolean,
    default: () => {
      return false
    }
  },
  isBatchSignEnabled: {
    type: Boolean,
    default: () => {
      return false
    }
  }
})

const tab = ref(0)
const keyword = ref(0)

const isDrawer = computed({
  get() {
    return this.getDrawer
  },
  // setter
  set(value) {
    return this.setDrawer(value)
  }
})

const breakPoints = computed(() => {
  if (isDrawer === true) {
    return smAndUp
  } else {
    return
  }
})

const fontSize = computed(() => {
  if (smAndUp) return 'body-1'
  return 'caption'
})
const filterWidth = computed(() => {
  if (smAndUp) return '110px'
  return '90px'
})
const addWidth = computed(() => {
  if (!isAddDefault) {
    if (smAndUp) return '150px'
    return ''
  }
})
const statusWidth = computed(() => {
  if (smAndUp) return '170px'
  return ''
})
watch(filter, (val) => {
  if (val.search) {
    keyword.value = val.search
  } else {
    keyword.value = val.search
  }
}, { deep: true })

function getActive(field) {
  if (getFilteredFields(field).length > 0) {
    return 'primary--text'
  } else {
    return ''
  }
}

function clear() {
  keyword.value = ''
  let payload = {
    search: ''
  }
  this.SET_FILTER(payload)
  this.$emit('clearSearch')
}

function clearFilter() {
  clearFilteredData()
  this.$emit('clear')
}

function EnterSearch() {
  let payload = {
    search: keyword.value
  }
  this.SET_FILTER(payload)
  this.$emit('enterSearch')
}

function checkInput() {
  this.isInput = true
}

function openFilter() {
  this.$emit('open')
}

const closeFilter = () => {
  this.$emit('closeFilter')
}

const sortname = ref('')

function sortBy(value) {
  sortname.value = value
}

</script>
