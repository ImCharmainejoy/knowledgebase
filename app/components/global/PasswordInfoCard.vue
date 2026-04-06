<template>
  <v-row>
    <v-col cols="12">
      <small>Your password must contain the following below:</small>
    </v-col>
    <v-col cols="12">
      <v-row>
        <v-col cols="12" class="my-0 py-0">
          <v-icon>mdi-circle-small</v-icon>
          <small :class="twelve_char ? 'text-decoration-line-through' : ''">Longer than 12
            characters</small>
          <v-icon v-if="twelve_char" :class="twelve_char ? 'green--text' : ''" class="ml-2 mb-2">mdi-check-bold</v-icon>
        </v-col>
        <v-col cols="12" class="my-0 py-0">
          <v-icon>mdi-circle-small</v-icon>
          <small :class="contains_number ? 'text-decoration-line-through' : ''">Contains
            number</small>
          <v-icon v-if="contains_number" :class="contains_number ? 'green--text' : ''"
            class="ml-2 mb-2">mdi-check-bold</v-icon>
        </v-col>
        <v-col cols="12" class="my-0 py-0">
          <v-icon>mdi-circle-small</v-icon>
          <small :class="contains_uppercase ? 'text-decoration-line-through' : ''">Contains capital
            letter</small>
          <v-icon v-if="contains_uppercase" :class="contains_uppercase ? 'green--text' : ''"
            class="ml-2 mb-2">mdi-check-bold</v-icon>
        </v-col>
        <v-col cols="12" class="my-0 py-0">
          <v-icon>mdi-circle-small</v-icon>
          <small :class="contains_lowercase ? 'text-decoration-line-through' : ''">Contains lowercase
            letter</small>
          <v-icon v-if="contains_lowercase" :class="contains_lowercase ? 'green--text' : ''"
            class="ml-2 mb-2">mdi-check-bold</v-icon>
        </v-col>
        <v-col cols="12" class="my-0 py-0">
          <v-icon>mdi-circle-small</v-icon>
          <small :class="contains_special_char ? 'text-decoration-line-through' : ''">Contains special
            character</small>
          <v-icon v-if="contains_special_char" :class="contains_special_char ? 'green--text' : ''"
            class="ml-2 mb-2">mdi-check-bold</v-icon>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
</template>
<script setup>
const props = defineProps({
  twelve_char: {
    type: Boolean,
    default: false
  },
  contains_number: {
    type: Boolean,
    default: false
  },
  contains_uppercase: {
    type: Boolean,
    default: false
  },
  contains_lowercase: {
    type: Boolean,
    default: false
  },
  contains_special_char: {
    type: Boolean,
    default: false
  }
})
</script>