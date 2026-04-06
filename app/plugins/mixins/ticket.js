// import { includes } from "lodash"
// import { mapMutations,mapActions } from 'vuex'
// export default {
//   data () {
//     return {
//       isErrResponse: false,
//       confirmIcon: '',
//       colorStatus: '',
//       confirmMessage: '',
//       confirmDialog: false,
//       hasConfirm: false,
//       hasConcern: false,
//       hasConcernLoading: false
//     }
//   },
//   methods: {
//     ...mapActions('user', ['GET_API', 'POST_API']),
//     ...mapMutations('user', ['RESET_USER_STATE']),
//     ...mapMutations('events', ['RESET_EVENT_STATE']),
//     sendConcern (msg, mod) {
//       if (!this.isErrResponse) {
//         this.hasConcernLoading = true
//       }
//       let payload = {
//         api: 'concern_log/create',
//         message: msg,
//         module: mod
//       }
//       this.POST_API(payload).then(res => {
//         if (!this.isErrResponse) {
//           this.confirmIcon = 'mdi-message-alert-outline'
//           this.colorStatus = 'blue'
//           let refNo = res?.data?.log?.ref_no ?? ''
//           if (refNo) {
//             this.confirmMessage = `Thanks for reaching out! We've taken note of your message and have assigned 
//             reference number ${refNo} to your concern.You may use this number to track your request's status. 
//             We will let you know, or you can go to Administrator's Office for an update. In the meantime, 
//             you may proceed with your other tasks.`
//             this.confirmDialog = true
//             this.hasConfirm = false
//             this.hasConcern = false
//           } else {
//             this.confirmMessage = `Thanks for reaching out! We've taken note of your message. 
//             We will let you know, or you can go to Administrator's Office for an update.`
//             this.confirmDialog = true
//             this.hasConfirm = false
//             this.hasConcern = false
//           }
//         } else {
//         }
//       }).catch(err => {
//         if (err) {
//           console.log('err:', err)
//         }
//       }).finally(() => {
//         this.hasConcernLoading = false
//       })
//     },
//     errorResponses (err, mod) {
//       let msg = `${err?.response?.data?.message}` ?? `${err?.response?.data?.exception ?? ''}`
//       this.isErrResponse = true
//       this.confirmDialog = true
//       this.colorStatus = 'error'
//       this.confirmIcon = 'mdi-alert-circle'
//       // 401 - Unauthorized
//       // 429 - too many attempts
//       let statuses = ['401', '429']
//       if (includes(statuses, err.response.status)) {
//         this.confirmMessage = `Unauthorized Access.`
//         setTimeout(() => {
//           this.goTo('index')
//           this.RESET_USER_STATE()
//           this.RESET_EVENT_STATE()
//           window.localStorage.clear()
//         }, 1200)
//       } else {
//         // 500 - internal server error
//         // 502 - bad gateway
//         let roles = ['1', '2', '3']
//         if (!includes(roles, err.response.status)) {
//           this.confirmMessage = `There has been a technical problem with your action. 
//           Please refer to your system administrator.`
//         } else if (this.roleId === 3) {
//           if (this.$nuxt._route.name === 'index-application') {
//             this.confirmMessage = `Sorry for the inconvenience.There has been a technical problem with your action.
//             For the mean time, You will be directed to Applications, where you can choose other options to apply 
//             or regularly check your application to see if this problem has been addressed already. Thank you!`
//             setTimeout(() => {
//               this.goTo('index-application')
//             }, 16000)
//           } else {
//             this.confirmMessage = `Sorry for the inconvenience.There has been a technical problem with your action.
//             While we're looking into it, you may visit other features. Thank you!`
//           }
//         } else {
//           this.confirmMessage = `Sorry for the inconvenience.There has been a technical problem with your action.
//           While we're looking into it, you may visit other features. Thank you!`
//         }
//         this.sendConcern(msg, mod)
//       }
//     }
//   }
// }
