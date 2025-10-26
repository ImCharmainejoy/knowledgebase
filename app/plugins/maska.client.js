import { Mask } from 'maska'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('maska', {
    mounted(el, binding) {
      new Mask({
        mask: binding.value,
        el,
      })
    },
  })
})
