import { defineStore, acceptHMRUpdate } from 'pinia'
import { useApi } from '~/use/useApi'

export const useFiltersStore = defineStore('filters', {
    state: () => ({
        filter: {
            first: 10,
            skip: 0,
            search: ''
        }
    }),
    getters: {
        getFilter: (state) => {
            return state.filter
        },
    },
    actions: {
        SET_FILTER(payload: object) {
            this.filter = Object.assign({}, this.filter, payload)
        }
    }
})

// make sure to pass the right store definition, `useAuth` in this case.
if (import.meta.hot) {
    import.meta.hot.accept(acceptHMRUpdate(useFiltersStore, import.meta.hot))
}