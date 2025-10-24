import { postApi, deleteApi, getApi } from '~/plugins/http'
const initialState = () => {
  return {
    reset_email: ''
  }
}

const state = () => {
  return initialState()
}

const mutations = {
  SET_RESET_EMAIL (state, payload) {
    state.reset_email = payload
  },
  RESET_EVENT_STATE (state) {
    /*
          FUNCTION:
          RESET TO INITIAL STATE. YOU WILL APPRECIATE THIS FUNCTIONALITY
          WHEN YOU ALREADY DEALING WITH COOKIE / LOCAL STORAGE
        */
    Object.assign(state, initialState())
  }
}

const actions = {
}

const getters = {
  reset_email: state => state.reset_email
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
