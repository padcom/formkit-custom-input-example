import './main.css'

import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import { plugin as formKit, defaultConfig as defaultFormkitConfig, createInput } from '@formkit/vue'

import App from './App.vue'
import './components/HTMLHelloWorldElement'

import { type FormKitTypeDefinition } from '@formkit/core'
import Hello5 from './components/Hello5.vue'

const hello2: FormKitTypeDefinition = {
  type: 'input',
  schema: ['HelloWorld'],
}

const hello5: FormKitTypeDefinition = createInput({
  $el: 'hello-world',
  attrs: {
    onInput: '$handlers.DOMInput',
    onReset1: (e: any) => { console.log('RESET:', e) },
    message: 'Hello, world! from main.ts',
  },
})

createApp(App)
  .component('Hello5', Hello5)
  .use(createI18n({
    legacy: false,
    messages: {},
  }))
  .use(formKit, defaultFormkitConfig({
    theme: 'genesis',
    inputs: {
      hello2,
      hello5,
    },
  }))
  .mount('#app')
