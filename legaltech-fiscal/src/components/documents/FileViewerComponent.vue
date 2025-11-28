<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Fichiers associés</ion-card-title>
    </ion-card-header>

    <ion-card-content>

      <!-- Aucun fichier -->
      <div v-if="files.length === 0" class="empty">
        Aucun fichier disponible.
      </div>

      <!-- Liste des fichiers -->
      <ion-list v-else>
        <ion-item v-for="(file, index) in files" :key="index">

          <ion-label>
            <h2>{{ file.name }}</h2>
            <p>{{ formatSize(file.size) }}</p>
          </ion-label>

          <!-- Bouton aperçu -->
          <ion-button fill="clear" color="primary" @click="preview(file)">
            Voir
          </ion-button>

          <!-- Bouton téléchargement (si URL disponible) -->
          <ion-button
            fill="clear"
            color="secondary"
            :disabled="!file.url"
            @click="download(file)"
          >
            Télécharger
          </ion-button>

          <!-- Bouton suppression -->
          <ion-button fill="clear" color="danger" @click="remove(index)">
            Supprimer
          </ion-button>

        </ion-item>
      </ion-list>

      <!-- Modal de prévisualisation -->
      <ion-modal :is-open="isPreviewOpen" @didDismiss="closePreview">
        <ion-header>
          <ion-toolbar>
            <ion-title>Prévisualisation</ion-title>
            <ion-buttons slot="end">
              <ion-button @click="closePreview">Fermer</ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>

        <ion-content class="ion-padding">

          <!-- PDF -->
          <iframe
            v-if="previewFile && isPdf(previewFile)"
            :src="previewFile.url"
            class="file-frame"
          ></iframe>

          <!-- Image -->
          <img
            v-else-if="previewFile && isImage(previewFile)"
            :src="previewFile.url"
            class="file-image"
          />

          <!-- Texte -->
          <iframe
            v-else-if="previewFile && isText(previewFile)"
            :src="previewFile.url"
            class="file-frame"
          ></iframe>

          <!-- Fallback -->
          <p v-else>
            Impossible d'afficher un aperçu pour ce type de fichier.
          </p>

        </ion-content>
      </ion-modal>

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
  IonItem,
  IonList,
  IonLabel,
  IonButton,
  IonModal,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonContent
} from '@ionic/vue';

export default defineComponent({
  name: 'FileViewerComponent',

  components: {
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonItem, IonList, IonLabel, IonButton,
    IonModal, IonHeader, IonToolbar, IonButtons, IonContent
  },

  props: {
    files: {
      type: Array,
      required: true
    }
  },

  emits: ['delete-file'],

  setup(props, { emit }) {
    const isPreviewOpen = ref(false);
    const previewFile = ref<any>(null);

    const formatSize = (size: number) => {
      if (!size) return '';
      const kb = size / 1024;
      return kb < 1024 ? `${kb.toFixed(1)} KB` : `${(kb / 1024).toFixed(1)} MB`;
    };

    const isPdf = (file: any) => file.type === 'application/pdf';
    const isImage = (file: any) => file.type?.startsWith('image');
    const isText = (file: any) => file.type?.startsWith('text');

    const preview = (file: any) => {
      if (!file.url) return;
      previewFile.value = file;
      isPreviewOpen.value = true;
    };

    const closePreview = () => {
      isPreviewOpen.value = false;
      previewFile.value = null;
    };

    const download = (file: any) => {
      if (!file.url) return;

      const a = document.createElement('a');
      a.href = file.url;
      a.download = file.name;
      a.click();
    };

    const remove = (index: number) => {
      emit('delete-file', index);
    };

    return {
      isPreviewOpen,
      previewFile,
      preview,
      closePreview,
      remove,
      download,
      formatSize,
      isPdf,
      isImage,
      isText
    };
  }
});
</script>

<style scoped>
.empty {
  font-style: italic;
  color: #777;
  padding: 10px 0;
}

.file-frame {
  width: 100%;
  height: 80vh;
  border: none;
}

.file-image {
  width: 100%;
  max-height: 80vh;
  object-fit: contain;
}
</style>
