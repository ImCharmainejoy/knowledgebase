<template>
  <v-container fluid fill-height>
    <v-row justify="center" align="center">
      <v-col xs="12" md="11">
        <v-card flat>
          <v-card-title>Prerequisites</v-card-title>
          <v-card-text>
            <ul>
              <li><strong>Node.js</strong> - 20.x or newer (but we recommend the <a class="
                text-decoration font-weight-bold pointer" href="https://github.com/nodejs/release#release-schedule"
                  target="_blank">active LTS release</a>)
              </li>
              <li><strong>Text editor</strong> - There is no IDE requirement, but we recommend <a class="
                text-decoration font-weight-bold pointer" href="https://code.visualstudio.com/" target="_blank">Visual
                  Studio Code</a>with the
                <a class="text-decoration font-weight-bold pointer"
                  href="https://marketplace.visualstudio.com/items?itemName=Vue.volar" target="_blank">official Vue
                  extension</a>
                (previously known as Volar) or
                <a class="text-decoration font-weight-bold pointer" href="https://www.jetbrains.com/webstorm/"
                  target="_blank">WebStorm</a>, which,
                along with
                <a class="text-decoration font-weight-bold pointer" href="https://www.jetbrains.com/ides/"
                  target="_blank">other JetBrains IDEs</a>,
                offers
                great Nuxt support right out-of-the-box. If you use another editor, such as Neovim,
                you can configure
                <a class="text-decoration font-weight-bold pointer" href="https://github.com/vuejs/language-tools"
                  target="_blank">Vue Language
                  Server</a>support by following the
                <a class="text-decoration font-weight-bold pointer" href="https://github.com/vuejs/language-tools/wiki"
                  target="_blank">Vue Language
                  Tools setup
                  guides</a>.
              </li>
              <li><strong>Terminal</strong> - In order to run Nuxt commands</li>
            </ul>
          </v-card-text>
          <v-card-title>Package Versions</v-card-title>
          <v-card-text>
            <ul>
              <li>Nuxt@v3.x for the The Full-stack Framework</li>
              <li>Vue@v3.x for The UI Library (Composition API)</li>
              <li>Pinia@v2.x for State Management (Standard for Vue 3)</li>
              <li>Vite@v5.x / v6.x for The Build Tool / Bundler</li>
              <li>Vuetify@v3.x for Vue Component Framework</li>
            </ul>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup>
const items = [
  { title: 'Dashboard', icon: 'mdi-home', name: 'client/dashboard' },
  { title: 'FAQ', icon: 'mdi-frequently-asked-questions', name: 'client/faqs' }
]
function newLink(link) {
  if (process.client) {
    window.open(link, '_blank')
  }
}
</script>
