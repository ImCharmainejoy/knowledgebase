<template>
    <v-container fluid>
        <v-row>
            <v-col cols="12">
                <v-breadcrumbs :items="breadCrumbsItems" />

                <globalFilters
                  cardTitle="Manage Users"
                  :isSearch="true"
                  :isFilter="true"
                  :isAdd="true"
                  addTitleIcon="mdi-account-plus"
                  addTitle="Add User"
                  @add="addRequest"
                  addBtnClass="text-white" 
                  :isSwitched="isSwitched"
                  @open="openFilter()"
                  @closeFilter="closeFilter()"
                  :filterItems="headers"
                  addFilterTitle="Filter"
                  addFilterIcon="mdi-filter"
                  :isSearchIcon="true"
                  searchIcon="mdi-magnify"
                  searchTitle="Search"
                  sortTitle="Sort by">
                    <template #search>
                        <v-text-field
                            v-model="search"
                            variant="outlined"
                            density="comfortable"
                            :prepend-inner-icon="mobile ? '' : 'mdi-magnify'"
                            hint="Hit enter to search"
                            placeholder="Search full name or email"
                            clearable
                            class="my-3 px-2 pt-5 text-black"
                            @click:clear="clear"
                            @keyup.enter="EnterSearch" />
                    </template>
                    <template #toggle_image>
                        <v-col cols="12">
                            <FilterToggle
                                :toggle="toggleVal"
                                :btnItems="toggleItems"
                                :title="toggleTitle"
                            />
                        </v-col>
                    </template>
                    <template #toggle_name>
                        <v-col cols="12">
                            <FilterToggle
                                :toggle="statusVal"
                                :btnItems="statusItems"
                                :title="statusTitle"
                            />
                        </v-col>
                    </template>
                    <template #switch_email>
                        <v-col cols="12">
                            <FilterSwitch
                                :switchValue="switchValue"
                                :switchItems="roleItems"
                                :title="statusTitle"
                            />
                        </v-col>
                    </template>
                </globalFilters>
            </v-col>
            <v-col cols="12">
                <v-card rounded>
                    <v-data-table
                      v-model:items-per-page="itemsPerPage"
                      :headers="headers" :items="serverItems"
                      :items-length="totalItems"
                      :loading="loading"
                      v-model:search="search"
                      :filter-keys="['name']"
                      :v-model:page.sync="page"
                      :server-items-length="count"
                      :fixed-header="!smAndDown"
                      @click:row="handleRowClick"
                      @update:options="loadItems"
                      class="cursor-pointer-table">
                        <template v-slot:item.status="{ item }">
                            <v-chip :color="item.status === 'Active' ? 'green' : 'red'"
                                :text="item.status" class="text-uppercase"
                                size="small"
                                variant="flat"></v-chip>
                        </template>
                        <template v-slot:item.allowed="{ item }">
                            <v-chip :color="item.allowed === 'Allowed' ? 'green' : 'red'"
                                :text="item.allowed" class="text-uppercase"
                                size="small"
                                variant="flat"></v-chip>
                        </template>
                        <template v-slot:item.image="{ item }">
                            <v-img :src="item.image"
                                class="border-dotted" color="grey" height="65"
                                width="65"
                                image-class="transition-400 hover:scale-90 elevation-2"
                                cover></v-img>
                        </template>
                        <template #bottom>
                            <v-col cols="12">
                                <v-card-actions v-show="serverItems.length / itemsPerPage > 0">
                                    <v-spacer />
                                    <v-row class="justify-end">
                                        <v-col :cols="smAndDown ? 12 : 'auto'">
                                            <span v-show="!smAndDown" class="text-title-small pt-6 position-absolute"
                                                text-center>Jump To:</span>
                                            <v-text-field :label="smAndDown ? 'Jump To' : ''" :persistent-hint="true"
                                                prefix="Page" density="comfortable"
                                                :class="!smAndDown ? 'pt-2 ml-12 pl-12' : ''" variant="outlined"
                                                hide-details v-model="page" />
                                        </v-col>
                                        <v-col :cols="smAndDown ? 12 : 'auto'">
                                            <v-data-table-footer
                                                :items-per-page-options="[5, 10, 20, 100]"></v-data-table-footer>
                                        </v-col>
                                    </v-row>
                                </v-card-actions>
                            </v-col>
                        </template>
                    </v-data-table>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>
<script setup>
import { ref } from 'vue'
import { useDisplay } from 'vuetify'
import goTo from '~/use/useRoutePush'
const { smAndDown, mobile } = useDisplay()

const search = ref('')
const count = ref(10)
const skip = ref(0)
const take = ref(0)
const skipItems = ref(null)
const takeItems = ref(null)
const prevPage = ref(null)
const currPage = ref(null)
const itemsPerPage = ref(10)
const options = ref({})
const totalItems = ref(0)
const loading = ref(false)
const page = ref(1)
let toggleVal = ref(false)
let toggleItems = [{
    value: 'Allowed',
    name: 'Allowed'
    },
    {
    value: 'Not Allowed',
    name: 'Not Allowed'
    }]
let toggleTitle = 'Allowed Login Option'
let statusVal = ref(false)
let statusItems = [{
    value: 'Active',
    name: 'Active'
    },
    {
    value: 'Inactive',
    name: 'Inactive'
    }]
let statusTitle = 'Status Option'

let switchValue = ref([])

watch(options, (val, oldValue) => {
    skipItems = isUndefined(newx.itemsPerPage) ? 0 : newx.itemsPerPage
    takeItems = oldValue.itemsPerPage
    prevPage = isUndefined(newx.page) ? 0 : newx.page
    currPage = oldValue.page
    skip = this.sortSkipped(this.skipItems, this.currPage, oldValue.itemsPerPage)
    take = oldValue.itemsPerPage
    this.getAccounts()
}, { deep: true })

const headers = [
    {
      title: 'Profile Image',
      key: 'image',
      align: 'center',
      icon: 'mdi-toggle-switch',
      filtername: 'Allowed Login',
      filtertype: 'toggle'
    },
    {
      title: 'Full Name',
      key: 'name',
      align: 'center',
      icon: 'mdi-toggle-switch',
      filtername: 'Status',
      filtertype: 'toggle'
    },
    {
      title: 'Email',
      key: 'email',
      align: 'center',
      icon: 'mdi-account-supervisor',
      filtername: 'Role',
      filtertype: 'switch'
    },
    {
      title: 'Role',
      key: 'role',
      align: 'center',
      icon: '',
      filtername: ''
    },
    {
      title: 'Status',
      key: 'status',
      align: 'center',
      icon: '',
      filtername: ''    
    },
    {
      title: 'Allowed Login',
      key: 'allowed',
      align: 'center',
      icon: '',
      filtername: ''
    },
    {
      title: 'Created At',
      key: 'created_at',
      align: 'center',
      icon: '',
      filtername: ''
    },
    {
      title: 'Created By',
      key: 'created_by',
      align: 'center',
      icon: '',
      filtername: ''
    }
]
const breadCrumbsItems = [
    {
        title: 'Settings',
        disabled: false,
        icon: 'mdi-cog',
        link: true,
        exact: true,
        to: { name: 'index-admin-settings-users' }
    },
    {
        title: 'Users',
        disabled: true,
        link: true,
        exact: true,
        to: { name: 'index-admin-settings-users' }
    }
]

const users = [
    {
        id: 1,
        allowed: 'Allowed',
        name: "John Doe",
        role: "Admin",
        status: "Active",
        email: "john@example.com",
        image: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    },
    {
        id: 2, allowed: 'Allowed', name: "Mariah Carey", role: "Client",
        status: "Inactive",
        email: "mariah@example.com",
        image: 'https://cdn.vuetifyjs.com/images/lists/2.jpg',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    },
    {
        id: 3, allowed: 'Allowed', name: "Alexander Hamilton Smith", role: "Applicant"
        , email: "alex@example.com",
        status: "Active",
        image: 'https://cdn.vuetifyjs.com/images/lists/3.jpg',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    },
    {
        id: 4, allowed: 'Allowed', name: "Li Na", role: "Client"
        , email: "lina@example.com",
        status: "Active",
        image: 'https://cdn.vuetifyjs.com/images/lists/4.jpg',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    },
    {
        id: 5, allowed: 'Allowed', name: "Christopher Nolan", role: "Admin"
        , email: "chris@example.com",
        status: "Active",
        image: 'https://cdn.vuetifyjs.com/images/lists/5.jpg',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    },
    {
        id: 6, allowed: 'Allowed', name: "Sarah Jessica Parker", role: "Client"
        , email: "sjp@example.com",
        status: "Active",
        image: 'https://randomuser.me/api/portraits/men/1.jpg',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    },
    {
        id: 7, allowed: 'Allowed', name: "Bo Ana", role: "Applicant"
        , email: "bo@example.com",
        status: "Active",
        image: 'https://randomuser.me/api/portraits/women/2.jpg',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    },
    {
        id: 8, allowed: 'Allowed', name: "Victoria Elizabeth Regina", role: "Admin"
        , email: "queen@example.com",
        status: "Active",
        image: 'https://randomuser.me/api/portraits/women/1.jpg',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    },
    {
        id: 9, allowed: 'Allowed', name: "Leonardo Da Vinci", role: "Client"
        , email: "leo@example.com",
        status: "Active",
        image: 'https://randomuser.me/api/portraits/women/4.jpg',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    },
    {
        id: 10, allowed: 'Allowed', name: "X", role: "Applicant", email: "x@example.com",
        status: "Active",
        image: 'https://i.pravatar.cc/300?img=12',
        created_at: 'April 27, 2026',
        created_by: 'Admin'
    }
]

const FakeAPI = {
    async fetch({ page, itemsPerPage, sortBy }) {
        return new Promise(resolve => {
            setTimeout(() => {
                const start = (page - 1) * itemsPerPage
                const end = start + itemsPerPage
                const items = users.slice()
                if (sortBy.length) {
                    const sortKey = sortBy[0].key
                    const sortOrder = sortBy[0].order
                    items.sort((a, b) => {
                        const aValue = a[sortKey]
                        const bValue = b[sortKey]
                        return sortOrder === 'desc' ? bValue - aValue : aValue - bValue
                    })
                }
                const paginated = items.slice(start, end)
                resolve({ items: paginated, total: items.length })
            }, 500)
        })
    },
}
const serverItems = ref([])
function loadItems({ page, itemsPerPage, sortBy }) {
    console.log('page:', page)
    console.log('itemsPerPage:', itemsPerPage)
    console.log('sortBy:', sortBy)
    loading.value = true
    FakeAPI.fetch({ page, itemsPerPage, sortBy }).then(({ items, total }) => {
        serverItems.value = items
        totalItems.value = total
        loading.value = false
    })
}

const handleRowClick = (event, { item }) => {
    console.log('Row clicked:', item)
    // Example: Navigate to a detail page
    // router.push(`/studio/project/${item.id}`)
}

const isSwitched = ref(false)

function openFilter() {
    isSwitched.value = true
}

function closeFilter() {
    isSwitched.value = false
}

function addRequest() {
    console.log('Add Request clicked')
    // Example: Open a dialog or navigate to an add request page
    // router.push('/studio/project/add')
}

function clear () {
    search.value = ''
}

function EnterSearch () {
    console.log('search.value:', search.value)
    // do something
}
</script>
<style scoped>
/* Target the rows specifically */
.cursor-pointer-table :deep(tbody tr) {
    cursor: pointer;
}
</style>