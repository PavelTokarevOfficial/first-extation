import { defineConfig } from 'wxt';

// Документация: https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  manifest: {
    name: 'Hello World',
    version: '1.0',
    description: 'Моё первое расширение для Chrome на Vue + WXT',
    action: {
      default_title: 'Hello World',
    },
  },
});
