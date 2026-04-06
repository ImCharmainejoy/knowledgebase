import { defineStore, acceptHMRUpdate } from 'pinia'
import { useApi } from '~/use/useApi'

export const useEventsStore = defineStore('events', {
  state: () => ({
    drawer: false,
    is_active: false,
    active_index: 0,
    user: {}
  }),
  getters: {
    // user: (state) => {
    //   return state.user
    // },
    // drawer: (state) => {
    //   return state.drawer
    // },
    // is_active: (state) => {
    //   return state.is_active
    // },
    // active_index: (state) => {
    //   return state.active_index
    // },
  },
  actions: {
    setUser(user: object) {
      this.user = user
    },
    setDrawer(drawer: boolean) {
      this.drawer = drawer
    },
    setIsActive(is_active: boolean) {
      this.is_active = is_active
    },
    setActiveIndex(active_index: number) {
      this.active_index = active_index
    },
    POST_API (payload: { api: string, data: object }) {
      return useApi(`${payload.api}`, {
        method: 'POST',
        body: payload.data
      })
    },
    PATCH_API (payload: { api: string, data: object }) {
      return useApi(`${payload.api}`, {
        method: 'PATCH',
        body: payload.data
      })
    },
    GET_API (payload: { api: string, data?: object, query?: object }) {
      return useApi(`${payload.api}`, {
        method: 'GET',
        query: payload.query,
        body: payload.data
      })
    },
    DELETE_API (payload: { api: string, data?: object }) {
      return useApi(`${payload.api}`, { 
        method: 'DELETE',
        body: payload.data
      })
    }
  }
})

// make sure to pass the right store definition, `useAuth` in this case.
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useEventsStore, import.meta.hot))
}