import { defineCustomElement } from 'vue'
import HelloWorldCe from './HelloWorld.ce.vue'

const HelloWorld = defineCustomElement(HelloWorldCe, {
  shadowRootOptions: { delegatesFocus: true },
})

class HTMLHelloWorldElement extends HelloWorld {
}

declare global {
  interface HTMLElementTagNameMap {
    'hello-world': HTMLHelloWorldElement
  }
}

if (!customElements.get('hello-world')) {
  customElements.define('hello-world', HTMLHelloWorldElement)
}

document
  .createElement('hello-world')
  .addEventListener('clear', e => { console.log(e) })
