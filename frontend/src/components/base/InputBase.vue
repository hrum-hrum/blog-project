<script setup>
import { Field } from 'vee-validate'

// defineProps({
//   name: String,
//   type: String,
//   id: String,
//   as: String,
//   modelValue: [String, Number],
//   rows: [String, Number],
// })

// defineEmits(['update:modelValue'])
</script>

<!-- <template>
  <Field v-slot="{ field }" :name="name">
    <component
      :is="as || 'input'"
      v-bind="{ ...field, ...$attrs }"
      :type="type"
      :id="id"
      :rows="rows"
      class="w-full rounded-md border border-gray-300 bg-white p-2"
    />
  </Field>
</template> -->

<template>
  <Field class="w-full rounded-md border border-gray-300 bg-white p-2"></Field>
</template>
