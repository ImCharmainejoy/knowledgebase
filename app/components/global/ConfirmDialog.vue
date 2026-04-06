<template>
  <v-dialog :model-value="dialog" persistent :scrollable="hasDocuments" :max-width="dialogWidth || 420">
    <v-card class="pb-3" rounded="lg">
      <v-sheet height="8" class="global-bg-color" />

      <v-card-item class="justify-center pt-6">
        <div class="text-center">
          <v-icon size="72" :color="color || 'success'" :icon="icon || 'mdi-check-circle-outline'" />
        </div>
      </v-card-item>

      <v-card-text class="text-center text-body-1 px-6 pb-4">
        {{ message }}
      </v-card-text>

      <v-card-text v-if="hasDocuments || hasFileDocuments" :style="cardStyle" class="overflow-y-auto px-6">
        <div v-for="(item, index) in docsItems" :key="index" :class="['mb-4', item.flex]">
          <div v-show="item.title" class="font-weight-bold text-subtitle-1">{{ item.title }}</div>

          <div v-show="item.file_name" class="text-body-2">
            The <span class="font-weight-bold">{{ item.file_name }}</span> file has been changed as of
            <span class="font-weight-bold">{{ item.date }}</span>.
          </div>

          <div v-show="item.email" class="text-body-2">
            Email sent to <span class="font-weight-bold">{{ item.profession }}</span>
            at <span class="font-weight-bold">{{ item.email }}</span>.
          </div>

          <div v-if="item.items" class="ml-4 mt-2">
            <div v-for="(itemList, i) in item.items" :key="i" class="text-caption font-weight-bold">
              {{ i + 1 }}. {{ itemList.text }}
            </div>
          </div>

          <v-btn v-if="hasFileDocuments" variant="flat" class="global-bg-color text-white mt-3"
            append-icon="mdi-tray-arrow-down" @click="newLink(item.link)">
            Download File
          </v-btn>
        </div>
      </v-card-text>

      <v-divider v-if="hasAppTitle" />

      <v-card-actions class="pa-4">
        <div v-if="hasAppTitle" class="text-caption px-2">
          <div class="text-grey">Application No:</div>
          <div class="font-weight-bold">{{ tableAppNo }}</div>
        </div>

        <v-spacer />

        <v-btn v-if="hasClose" variant="text" class="global-text-style" @click="$emit('close')">
          {{ isCancel ? 'Cancel' : 'Close' }}
        </v-btn>

        <v-btn v-if="hasExport" variant="flat" class="global-bg-color text-white" append-icon="mdi-tray-arrow-down"
          @click="newLink(link)">
          Download Form
        </v-btn>

        <v-btn v-if="haschooseTitle" :variant="isOutlined ? 'outlined' : 'text'"
          :class="openColor || 'global-text-style'" :loading="hasChooseLoading"
          :append-icon="haschooseIcon ? chosenIcon : undefined" @click="$emit('choose')">
          {{ openTitle }}
        </v-btn>

        <v-btn v-if="hasConfirm" variant="flat" :class="confirmClass || 'text-white global-bg-color'"
          :loading="hasConfirmLoading" :width="btnWidth || undefined" @click="$emit('proceed')">
          <template v-slot:loader v-if="hasSlotLoader">
            {{ slotLoaderTitle }}
          </template>
          {{ isConfirm ? 'Confirm' : 'Proceed' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  dialog: Boolean,
  message: String,
  color: String,
  icon: String,
  hasClose: Boolean,
  isCancel: Boolean,
  isConfirm: Boolean,
  hasConfirm: Boolean,
  dialogWidth: Number,
  hasExport: Boolean,
  link: String,
  isOutlined: Boolean,
  btnWidth: [Number, String],
  hasDocuments: Boolean,
  hasFileDocuments: Boolean,
  docsItems: [Array, Object],
  haschooseTitle: Boolean,
  openTitle: String,
  confirmClass: String,
  count: Number,
  hasAppTitle: Boolean,
  tableAppNo: String,
  openColor: String,
  chosenIcon: String,
  hasConfirmLoading: Boolean,
  hasChooseLoading: Boolean,
  haschooseIcon: Boolean,
  hasSlotLoader: Boolean,
  slotLoaderTitle: String
})

const emit = defineEmits(['close', 'choose', 'proceed'])

function newLink(payload) {
  if (process.client && payload) {
    window.open(payload, '_blank')
  }
}

const cardStyle = computed(() => ({
  maxHeight: props.count > 7 ? '500px' : '250px'
}))
</script>