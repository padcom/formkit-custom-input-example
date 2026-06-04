<template>
  <section>
    <label for="local-state">Edit value:'</label>
    <input id="local-state" type="text" v-model="value" @input.stop />
    <button @click="emitInputEvent()">Commit local state</button>
    <button @click="value = ''; emitInputEvent()">Reset</button>
  </section>
  <pre>{{ (host as any).context }}</pre>
</template>

<script lang="ts" setup>
import { useHost, watch } from 'vue'

const host = useHost()
const value = defineModel('value', { default: '' })

watch(value, newValue => {
  if (host) (host as any).value = newValue
})

function emitInputEvent() {
  // The `setTimeout()` here delays the dispatching of the `input` event
  // so that the `watch` above has time to update the host's `value` property
  setTimeout(() => {
    host?.dispatchEvent(new InputEvent('input', { bubbles: true }))
  })
}
</script>

<style lang="postcss">
</style>
