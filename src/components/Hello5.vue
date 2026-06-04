<template>
  <input @input="context.handlers.DOMInput" />
  <pre>{{ JSON.stringify(context.attrs) }}</pre>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { FormKitFrameworkContext } from '@formkit/core'

defineProps({
  context: { type: Object as PropType<FormKitFrameworkContext>, required: true },
})
</script>
