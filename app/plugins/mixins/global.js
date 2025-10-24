import { isEmpty, isUndefined, isNumber, isNull, capitalize, includes } from "lodash"
// import { mapMutations, mapGetters,mapActions } from 'vuex'
export default {
  data () {
    return {
      confirmIcon: '',
      colorStatus: '',
      confirmMessage: '',
      confirmDialog: false,
      validationStatuses: ['422','400','409'],
      isErrResponse: false
    }
  },
  methods: {
    // ...mapActions('user', ['GET_API', 'POST_API']),
    goTo (route) {
      this.$router.push(route)
    },
    newLink (link) {
      if (process.client) {
        window.open(link, '_blank')
      }
    },
    wordCount (val) {
      if (!isEmpty(val) || !isUndefined(val)) {
        if (isNumber(val)) {
          const num = val
          const len = Math.floor(Math.log10(num)) + 1
          return len
        } else {
          const lowerLabel = val.toLowerCase()
          const splitLabel = lowerLabel.split(' ')
          return splitLabel.length
        }
      } else {
        return 0
      }
    },
    initialLetter (item) {
      if (!isNull(item) && !isUndefined(item)) {
        const splitName = item.split(' ')
        const initial = splitName.map((word) => {
          if (word) {
            return word[0].toUpperCase()
          } else {
            return word
          }
        })
        const joinName = initial.join('')
        if (isUndefined(joinName)) {
          const joinName = initial.join(' ')
          const replaceName = joinName.replaceAll(' ', '')
          return `${replaceName}`
        } else {
          return `${joinName}`
        }
      } else {
        return ''
      }
    },
    getActive (val, idx) {
      return {
        'active': Number(val) === Number(idx),
        'white--text': Number(val) === Number(idx),
        'menu': Number(val) === Number(idx)
      }
    },
    textCapitalize (value) {
      if (!value) return ''
      value = capitalize(value)
      let str = value.split(' ')
       for (var i = 0; i < str.length; i++) {
        str[i] = str[i].charAt(0).toUpperCase() + str[i].slice(1)
      }
      return str.join(' ')
    },
    validateAllFields(obj) {
      return Object.values(obj).every(value => {
        return value
      })
    },
    isValidationError (status) {
      return includes(this.validationStatuses, status)
    },
    sendConcern (msg, mod) {
      if (!this.isErrResponse) {
        this.hasChooseLoading = true
      }
      let payload = {
        api: 'concern_log/create',
        message: msg,
        module: mod
      }
      // this.POST_API(payload).then(res => {
      //   if (!this.isErrResponse) {
      //     this.confirmIcon = 'mdi-message-alert-outline'
      //     this.colorStatus = 'blue'
      //     if (res.data.log) {
      //       this.confirmMessage = `Thanks for reaching out! We've taken note of your message and have assigned reference number ${res.data.log.ref_no} to your concern.
      //       You may use this number to track your request's status. We will let you know, or you can go to Administrator's Office for an update. In the meantime, you may proceed with your other tasks.`
      //       this.confirmDialog = true
      //       this.hasConfirm = false
      //       this.hasConcern = false
      //     } else {
      //       this.confirmMessage = `Thanks for reaching out! We've taken note of your message. We will let you know, or you can go to Administrator's Office for an update.`
      //       this.confirmDialog = true
      //       this.hasConfirm = false
      //       this.hasConcern = false
      //     }
      //   } else {
      //   }
      // }).catch(err => {
      //   if (err) {
      //     console.log('err:', err)
      //   }
      // }).finally(() => {
      //   this.hasChooseLoading = false
      // })
    },
    errorResponses (err, mod) {
      let msg = err.response.data.message ? `${err.response.data.message}` : `${err.response.data.exception}`
      this.isErrResponse = true
      this.confirmDialog = true
      this.colorStatus = 'error'
      this.confirmIcon = 'mdi-alert-circle'
      // 401 - Unauthorized
      // 429 - too many attempts
      if (err.response.status === 401 || err.response.status === 429) {
        this.confirmMessage = `Unauthorized Access.`
        setTimeout(() => {
          this.goTo('index')
          this.RESET_USER_STATE()
          this.RESET_EVENT_STATE()
          window.localStorage.clear()
        }, 1200)
      } else {
        // 500 - internal server error
        // 502 - bad gateway
        if (this.roleId !== 1 && this.roleId !== 2 && this.roleId !== 3) {
          this.confirmMessage = `There has been a technical problem with your action. Please refer to your system administrator.`
        } else if (this.roleId === 3) {
          if (this.$nuxt._route.name === 'index-application') {
            this.confirmMessage = `Sorry for the inconvenience.There has been a technical problem with your action.For the mean time, You will be directed to Applications, where you can choose other options to apply or regularly check your application to see if this problem has been addressed already. Thank you!`
            setTimeout(() => {
              this.goTo('index-application')
            }, 16000)
          } else {
            this.confirmMessage = `Sorry for the inconvenience.There has been a technical problem with your action.While we're looking into it, you may visit other features. Thank you!`
          }
        } else {
          this.confirmMessage = `Sorry for the inconvenience.There has been a technical problem with your action.While we're looking into it, you may visit other features. Thank you!`
        }
        this.sendConcern(msg, mod)
      }
    }
  }
}
