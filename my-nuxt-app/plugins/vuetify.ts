import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import 'vuetify/styles' // Import Vuetify styles
import '@mdi/font/css/materialdesignicons.css' // Import Material Design Icons
//import { defineNuxtPlugin } from '#app' 
import { defineNuxtPlugin } from '#app'


export default defineNuxtPlugin(nuxtApp => {
  const vuetify = createVuetify({
    ssr: true, // Enable SSR for server-side rendering
    components,
    directives,
    // You can add global Vuetify options here, e.g., themes, icons, defaults
    defaults: {
      global: {
        style: {
          fontFamily: 'Inter, sans-serif',
        },
      },
    },
    // theme: {
    //   defaultTheme: 'light',
    //   themes: {
    //     light: {
    //       colors: {
    //         primary: '#1867C0',
    //         secondary: '#5CBBF6',
    //       },
    //     },
    //   },
    // },
    // icons: {
    //   defaultSet: 'mdi',
    // },
  })
  nuxtApp.vueApp.use(vuetify)
})