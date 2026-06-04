<template>
  <pre>{{ data }}</pre>
  <FormKit id="form" type="form" @submit="submit" @input="data = $event" >
    <FormKit :type="hello1" name="hello1" />
    <FormKit type="hello2" name="hello2" />
    <FormKit :type="hello3" name="hello3"
      label="Hello3"
      help="Help for Hello3 component"
      validation="required"
      validation-visibility="live"
    />
    <FormKit :type="hello4" name="hello4"
      label="Hello4"
      help="Help for Hello4 component"
      validation="required"
      validation-visibility="live"
    />
    <FormKit type="hello5" name="hello5"
      label="Hello5"
      help="Help for Hello5 component"
      validation="required"
      validation-visibility="live"
      clearable
    />
  </FormKit>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { reset, type FormKitPlugin } from '@formkit/core'
import { createInput } from '@formkit/vue'

const data = ref<any>({})

const hello1 = {
  type: 'input',
  schema: ['Hello world'],
}

const myPlugin: FormKitPlugin = () => {}
myPlugin.library = node => {
  if (node.props.type === 'hello3') {
    node.define({
      type: 'input',
      schema: ['Hello world'],
    })
  }
}

const hello3 = createInput('Hello world')

const hello4 = {
  type: 'input',
  schema: [
    {
      $el: 'label',
      if: '$label',
      attrs: {
        class: '$classes.label',
      },
      children: '$label',
    },
    {
      $el: 'div',
      attrs: {
        class: '$classes.inner',
      },
      children: ['Hello world'],
    },
    {
      $el: 'div',
      if: '$help',
      attrs: {
        class: '$classes.help',
      },
      children: '$help',
    },
    {
      $el: 'ul',
      attrs: {
        class: '$classes.messages',
      },
      children: [
        {
          $el: 'li',
          for: ['message', '$messages'],
          attrs: {
            class: '$classes.message',
          },
          children: '$message.value',
        },
      ],
    },
  ],
}

onMounted(() => {
  reset('form', {
    hello1: 'Hello1',
    hello2: 'Hello2',
    hello3: 'Hello3',
    hello4: 'Hello4',
    hello5: 'Hello5 - from App.vue',
  })
})

function submit(data1: Record<string, any>) {
  console.log('Submitted data:', data1)
}
</script>

<style lang="postcss" scoped>
</style>
