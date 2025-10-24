import Vue from 'vue'
import { createPinia } from 'pinia'

const pinia = createPinia()

import events from './modules/events'
import login from './modules/login'

Vue.use(pinia)

const store = () => {
  return new pinia.Store({
    modules: {
      events,
      login
    }
  })
}

export default store
