import { vMaska } from "maska/vue" // Add /vue to the end

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("maska", vMaska)
})