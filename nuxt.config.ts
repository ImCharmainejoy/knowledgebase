// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4
  },
  routeRules: {
    // Set layout for specific route
    '/client': { redirect: '/client/dashboard' },
    '/admin': { redirect: '/admin/dashboard' },
    // // Set layout for multiple routes
    '/client/**': { appLayout: 'client-default' },
    // // Set layout for multiple routes
    '/admin/**': { appLayout: 'admin-default' },
    // // Disable layout for a route
    // '/landing': { appLayout: false },
  },
  app: {
    head: { 
        title: 'infosoft',
        meta: [
          { charset: 'utf-8' },
          { name: 'viewport', content: 'width=device-width, initial-scale=1' },
          { key: 'description',
            name: 'description',
            content: 'We are a multi-awarded software company based in Davao, specializing in software and staff augmentation services. For 9 years, we’ve created positive experiences and quality products for local and international clients. We serve local governments and private organizations with meticulous attention to detail and reasonable pricing. PhilGEPS registered, we have an established government portfolio.' },
          { property: "og:site_name", content: "infosoft" },
          { key: "og:type", property: "og:type", content: "website" },
          {
            key: "og:url",
            property: "og:url",
            content: "https://infosoft.com",
          },
          {
            key: "og:title",
            property: "og:title",
            content: "infosoft",
          },
          {
            key: "og:description",
            property: "og:description",
            content:
              "The infosoft is a specially designed web-based application designed to assist the province of Camiguin's local government unit in streamlining and expediting the processes involved in providing aid to the public.",
          },
        ],
        link: [
          { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
        ]
      },
  },

  ssr: false,
  components: {
    global: true,
    dirs: ['~/components']
  },

  // when enabling ssr option you need to disable inlineStyles and maybe devLogs
  features: {
    inlineStyles: false,
    devLogs: false,
  },

  build: {
    transpile: ['vuetify', 'maska']
  },

  vite: {
    ssr: {
      noExternal: ['vuetify'],
    },
  },
  plugins: [
  ],

  css: [
    '~/assets/style/app.styl'
  ],
  modules: [
    '@nuxt/fonts',
    'vuetify-nuxt-module',
    '@nuxt/eslint',
    '@pinia/nuxt'],
   $production: {
    routeRules: {
      '/**': { isr: true }
    }
  },
  $development: {
    //
  },
  $env: {
    staging: {
      // 
    }
  },

  // vuetify: {
  //   moduleOptions: {
  //     // check https://nuxt.vuetifyjs.com/guide/server-side-rendering.html
  //     ssrClientHints: {
  //       reloadOnFirstRequest: false,
  //       viewportSize: true,
  //       prefersColorScheme: false,

  //       prefersColorSchemeOptions: {
  //         useBrowserThemeOnly: false,
  //       },
  //     },

  //     // /* If customizing sass global variables ($utilities, $reset, $color-pack, $body-font-family, etc) */
  //     // disableVuetifyStyles: true,
  //     styles: {
  //       configFile: 'assets/settings.scss',
  //     },
  //   },
  // },
  runtimeConfig: {
    // The private keys which are only available within server-side
    apiSecret: process.env.NUXT_API_SECRET,
    // Keys within public, will be also exposed to the client-side
    public: {
      apiBaseUrl: process.env.API_URL
    }
  }
})