<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Upload de fichiers</ion-card-title>
    </ion-card-header>

    <ion-card-content>

      <!-- Input fichier -->
      <input
        type="file"
        :multiple="multiple"
        @change="onFileChange"
        class="file-input"
      />

      <!-- Liste des fichiers sélectionnés -->
      <div v-if="selectedFiles.length > 0" class="file-list">
        <h3>Fichiers sélectionnés :</h3>

        <ion-list>
          <ion-item v-for="(file, index) in selectedFiles" :key="index">
            <ion-label>{{ file.name }}</ion-label>

            <ion-button
              color="danger"
              fill="clear"
              @click="removeFile(index)"
            >
              Supprimer
            </ion-button>
          </ion-item>
        </ion-list>
      </div>

    </ion-card-content>
  </ion-card>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton
} from '@ionic/vue';

export default defineComponent({
  name: 'UploadComponent',

  components: {
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton
  },

  props: {
    multiple: { type: Boolean, default: true }
  },

  emits: ['files-selected'],

  setup(_, { emit }) {
    const selectedFiles = ref<File[]>([]);

    const onFileChange = (event: Event) => {
      const input = event.target as HTMLInputElement;
      if (!input.files) return;

      selectedFiles.value = Array.from(input.files);

      emit('files-selected', selectedFiles.value); // renvoie les fichiers au parent
    };

    const removeFile = (index: number) => {
      selectedFiles.value.splice(index, 1);
      emit('files-selected', selectedFiles.value);
    };

    return { selectedFiles, onFileChange, removeFile };
  }
});
</script>

<style scoped>
.file-input {
  margin-bottom: 16px;
}

.file-list h3 {
  margin-bottom: 8px;
  font-size: 1rem;
}
</style>
