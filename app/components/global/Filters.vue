<template>
<v-card :flat="flat" :class="cardClass ? cardClass : 'my-2 py-4'">
  <v-toolbar flat color="white"
    v-if="$vuetify.breakpoint.mdAndUp">
    <v-card-title class="break-word">{{ cardTitle }}</v-card-title>
    <v-spacer v-show="cardTitle" />
    <v-text-field
      v-if="isSearch"
      :rounded="rounded"
      :filled="filled"
      :solo="solo"
      :dense="dense"
      :append-icon="mobile ? '' : 'mdi-magnify'"
      :label="label"
      class="my-3 px-3 pt-6 black--text"
      :hint="hint"
      clearable
      v-model="keyword"
      :placeholder="placeholder"
      @click:clear="clear"
      @keyup.enter="EnterSearch"
      :color="color"
      :background-color="backgroundColor"
    ></v-text-field>
    <v-spacer v-show="!cardTitle" />
    <v-btn
      right
      :text="text"
      :large="large"
      class="text-none mr-1 mb-1"
      v-if="isBatchSign"
      :disabled="isBatchSignEnabled"
      @click="$emit('batch')">
      <span class="primary-text-color">Batch Sign</span>
      <v-icon right class="primary-text-color">mdi-file-sign</v-icon>
    </v-btn>
    <v-menu 
      offset-y>
      <template v-slot:activator="{ on, attrs }">
      <v-btn
        text
        right
        :text="text"
        :large="large"
        class="text-none mr-1 mb-1"
        v-if="isFilterSortBy"
        v-on="on"
      >
        {{ sortTitle }}
      </v-btn>
    </template>
      <v-list>
        <v-list-item @click="$emit('sortby', 'desc')">
          <v-list-item-title>Newest</v-list-item-title>
        </v-list-item>
        <v-list-item @click="$emit('sortby', 'asc')">
          <v-list-item-title>Oldest</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
    <v-btn
      right
      :text="text"
      :large="large"
      class="text-none mr-1 mb-1 primary-bg-color"
      v-if="!isSwitched && isFilter"
      @click="$emit('open')">
      <span class="white--text">Filter</span>
      <v-icon right class="white--text">arrow_drop_up</v-icon>
    </v-btn>
    <v-btn
      right
      :text="text"
      :large="large"
      class="text-none mr-1 mb-1 primary-bg-color"
      v-if="isSwitched && isFilter"
      @click="$emit('closeFilter')"
      @click:stop="$emit('clear')">
      <span class="white--text">Reset</span>
      <v-icon right size="20" class="white--text">mdi-refresh</v-icon>
    </v-btn>
    <v-btn
      right
      :text="text"
      :large="large"
      v-if="isAdd && $vuetify.breakpoint.smAndUp"
      class="text-none mr-1 mb-1 primary-bg-color"
      :loading="loading"
      :disabled="isAddDisabled"
      @click="$emit('add')">
      <v-icon left class="white--text">{{ addTitleIcon }}</v-icon>
      <span :class="addBtnClass">{{ addTitle }}</span>
    </v-btn>
    <v-toolbar-items>
      <v-btn
        style="border: solid;"
        v-if="isStatus && $vuetify.breakpoint.smAndUp"
        :width="statusWidth"
        color="accent"
        :class="fontSize"
        class="text-none mr-1 mb-1"
        :loading="statusloading"
        :disabled="isStatusDisabled"
        @click="$emit('clickStatus')">
        <span :class="addBtnClass">{{ status }}</span>
        <template v-slot:loader>
          <span>updating...</span>
        </template>
      </v-btn>
      <v-tooltip top>
        <template v-slot:activator="{ on }">
          <v-btn
            v-on="on"
            v-if="isStatus && $vuetify.breakpoint.xsOnly"
            :width="statusWidth"
            color="accent"
            :class="fontSize"
            class="text-none mr-1 mb-1"
            :loading="statusloading"
            :disabled="isStatusDisabled"
            @click="$emit('clickStatus')">
            <v-icon medium dark>{{ statusIcon }}</v-icon>
          </v-btn>
        </template>
        <span>{{ status }}</span>
      </v-tooltip>
    </v-toolbar-items>
  </v-toolbar>
  <v-card-title dark class="pa-0 mb-3"
    v-else>
    <v-row>
      <v-col xs="12">
        <v-card-title>{{ cardTitle }}</v-card-title>
      </v-col>
      <v-col xs="12">
        <v-text-field
          :rounded="rounded"
          :filled="filled"
          :solo="solo"
          :dense="dense"
          v-if="isSearch"
          prepend-inner-icon="mdi-magnify"
          :label="label"
          class="mb-3 mt-11 px-3 black--text"
          :hint="hint"
          clearable
          v-model="keyword"
          :color="color"
          :background-color="backgroundColor"
          :placeholder="placeholder"
          @click:clear="clear"
          @keyup.enter="EnterSearch"
        ></v-text-field>
      </v-col>
      <v-col xs="12">
        <v-card-actions v-if="breakPoints">
          <v-spacer />
            <v-tooltip top>
              <template v-slot:activator="{ on }">
                <v-btn
                  dark
                  right
                  text
                  v-on="on"
                  class="text-none mr-1 mb-1 primary-bg-color"
                  v-if="isBatchSign"
                  :disabled="isBatchSignEnabled"
                  @click="$emit('batch')">
                  <v-icon medium dark>mdi-file-sign</v-icon>
                </v-btn>
              </template>
              <span>{{ addFilterTitle }}</span>
            </v-tooltip>
            <v-menu 
              offset-y>
              <template v-slot:activator="{ on, attrs }">
              <v-btn
                text
                right
                :text="text"
                :large="large"
                class="text-none mr-1 mb-1"
                v-if="isFilterSortBy"
                v-on="on"
              >
                {{ sortTitle }}
              </v-btn>
            </template>
              <v-list>
                <v-list-item @click="$emit('sortby', 'asc')">
                  <v-list-item-title>Newest</v-list-item-title>
                </v-list-item>
                <v-list-item @click="$emit('sortby', 'desc')">
                  <v-list-item-title>Oldest</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          <v-tooltip top>
            <template v-slot:activator="{ on }">
                <v-btn
                dark
                right
                text
                v-on="on"
                v-if="isFilter"
                class="text-none mr-1 mb-1 primary-bg-color"
                :loading="loading"
                :disabled="isAddDisabled"
                @click.enter="!isSwitched && isFilter ? '' : $emit('reset')"
                @click:stop="!isSwitched && isFilter ? '' : $emit('clear')"
                @click="!isSwitched && isFilter ? $emit('open') : $emit('closeFilter')">
                <v-icon medium dark>{{ addFilterIcon }}</v-icon>
                </v-btn>
            </template>
            <span>{{ addFilterTitle }}</span>
            </v-tooltip>
            <v-tooltip top>
                <template v-slot:activator="{ on }">
                <v-btn
                    dark
                    right
                    text
                    v-on="on"
                    v-if="isAdd"
                    class="text-none mr-1 mb-1 primary-bg-color"
                    :loading="loading"
                    :disabled="isAddDisabled"
                    @click.enter="addTitle === 'Search' ? EnterSearch() : ''"
                    @click="$emit('add')">
                    <v-icon medium dark>{{ addTitleIcon }}</v-icon>
                </v-btn>
                </template>
                <span>{{ addTitle }}</span>
            </v-tooltip>
            <v-tooltip top>
                <template v-slot:activator="{ on }">
                <v-btn
                    dark
                    right
                    text
                    v-on="on"
                    v-if="isSearchIcon"
                    class="text-none mr-1 mb-1 primary-bg-color"
                    :loading="loading"
                    :disabled="isAddDisabled"
                    @click.enter="searchTitle === 'Search' ? EnterSearch() : ''"
                    @click="EnterSearch">
                    <v-icon medium dark>{{ searchIcon }}</v-icon>
                </v-btn>
                </template>
                <span>{{ searchTitle }}</span>
            </v-tooltip>
        </v-card-actions>
      </v-col>
    </v-row>
  </v-card-title>
  <v-card-title
    class="mb-3" v-if="isSwitched === true">
    <v-row
      class="ma-0 pa-0">
      <v-col xs="12"> 
        <v-tabs
          v-model="tab"
          background-color="white"
          light
          icons-and-text
          fixed-tabs
          show-arrows
          class="py-0 my-0"
        >
          <NuxtLink
            v-for="(item, index) in filterItems" :key="index"
            class="text-decor-none pa-0 ma-0"
            :to="{ name: item.name, params: item.params }">
            <v-tab
              v-if="item.filtername && item.field"
              :class="getActive(getFilteredFields(item.field))"
              class="text-none ma-0 pa-0"
            >
              <v-row
                class="mx-0 py-0">
                <v-avatar color="accent" class="mt-1 mx-0 px-0" size="40">
                  <v-icon color="white">{{ item.icon }}</v-icon>
                </v-avatar>
                <v-col xs="12" class="body-3 font-weight-regular">{{ item.filtername }}</v-col>
              </v-row>
            </v-tab>
          </NuxtLink>
        </v-tabs>
      </v-col>

      <v-col xs="12">
        <v-card flat color="grey lighten-4" class="pt-2">
           <v-tabs-items v-model="tab">
            <v-tab-item
              v-for="(item, index) in filterItems" :key="index"
            >
              <v-card flat
                v-if="item.filtername === 'Date' || item.filtername === 'Scheduled Visit' || item.filtername === 'Request Date'">
                <filters-date />
              </v-card>
              <v-card flat
                v-if="item.filtername === 'Pre-Evaluation Status' || item.filtername === 'Evaluation Status'">
                <filters-pre-status />
              </v-card>
              <v-card flat
                v-if="item.filtername === 'Proper Evaluation Status'">
                <filters-status />
              </v-card>
              <v-card flat
                v-if="item.filtername === 'Issuance Status'">
                <filters-issuance-status />
              </v-card>
              <v-card flat
                v-if="item.filtername === 'Year'">
                <filters-year />
              </v-card>
              <v-card flat
                v-if="item.filtername === 'Receiver Status' || item.filtername === 'Assessor Status'">
                <filters-receiver-status />
              </v-card>
              <v-card flat
                v-if="item.filtername === 'Application Type'">
                <filters-app-type />
              </v-card>
              <v-card flat
                v-if="item.filtername === 'Role'">
                <filters-roles />
              </v-card>
            </v-tab-item>
          </v-tabs-items>
        </v-card>
      </v-col>
    </v-row>
  </v-card-title>
</v-card>
</template>
<script>
import { filteredData,
    clearFilteredData,
    setFilteredData,
    getFilteredFields } from '~/use/useFilter'
import { useDisplay  } from 'vuetify'
const { smAndUp } = useDisplay()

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
    rounded: {
      type: Boolean,
      default: () => {
        return true
      }
    },
    filled: {
      type: Boolean,
      default: () => {
        return true
      }
    },
    solo: {
      type: Boolean,
      default: () => {
        return false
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
    dense: {
      type: Boolean,
      default: () => {
        return true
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
        return false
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
        return this.drawer
    },
    // setter
    set (value) {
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
  if (this.$vuetify.breakpoint.smAndUp) return 'body-1'
  return 'caption'
})
const filterWidth = computed(() => {
  if (this.$vuetify.breakpoint.smAndUp) return '110px'
  return '90px'
})
const addWidth = computed(() => {
  if (!this.isAddDefault) {
    if (this.$vuetify.breakpoint.smAndUp) return '150px'
    return ''
  }
})
const statusWidth = computed(() => {
  if (this.$vuetify.breakpoint.smAndUp) return '170px'
  return ''
})
export default {
  computed: {
    ...mapGetters('filters', ['filter']),
    ...mapGetters('user', ['user'])
  },
  watch: {
    filter: {
      handler (val) {
        if (val.search) {
          this.keyword = val.search
        } else {
          this.keyword = val.search
        }
      },
      deep: true
    }
  },
  methods: {
    ...mapMutations('user', ['setDrawer']),
    ...mapMutations('filters', ['SET_FILTER']),
    checkInput () {
      this.isInput = true
    },
    EnterSearch () {
      let payload = {
        search: this.keyword
      }
      this.SET_FILTER(payload)
      this.$emit('enterSearch')
    },
    clear () {
      this.keyword = ''
      let payload = {
        search: ''
      }
      this.SET_FILTER(payload)
      this.$emit('clearSearch')
    },
  }
}
</script>
