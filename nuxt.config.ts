// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      title: "Mi tienda de servicios",
      meta: [
        {
          name: "description",
          content: "Bienvenidos a mi tiennda de servicios generales",
        },
      ],
    },
  },
  modules: [
    "@nuxt/eslint",
    '@nuxt/fonts',
    '@nuxt/icon',
    "@nuxt/image",
    "@nuxt/ui",
    '@prisma/nuxt',
    'nuxt-auth-utils'
  ],

  // SPA - Single Page Application
  // ssr: false,
  // nitro: {
  //   preset: 'static',
  //   static: true
  // }

  // Prender - Todo el sitio
  nitro: {
    prerender: {
      routes: ['/', '/about', '/contact', '/pricing', '/products'], // rutas pregeneradas
      ignore: ['/dashboard', '/dashboard/**', '/error-old'], // rutas ignoradas
      // Habilitar el crawlLinks para descubrit enlaces automaticamante
      crawlLinks: true,
    }
  },

  prisma: {
    // Para desarrollo: desactivar auto-migrate
    // Para producción: mantener auto-migrate: false
  }
});