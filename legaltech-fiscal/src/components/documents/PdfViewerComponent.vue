<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>{{ title }}</ion-card-title>
    </ion-card-header>

    <ion-card-content>

      <!-- Preview PDF -->
      <iframe
        class="pdf-frame"
        :src="pdfUrl"
      ></iframe>

      <div class="actions">

        <!-- Télécharger -->
        <ion-button color="secondary" @click="downloadPdf">
          Télécharger
        </ion-button>

        <!-- Voir en plein écran -->
        <ion-button color="primary" @click="openModal">
          Plein écran
        </ion-button>

      </div>

      <!-- Modal plein écran -->
      <ion-modal :is-open="modalOpen" @didDismiss="closeModal">
        <ion-header>
          <ion-toolbar>
            <ion-title>{{ title }}</ion-title>
            <ion-buttons slot="end">
              <ion-button @click="closeModal">Fermer</ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>

        <ion-content>
          <iframe class="pdf-frame-full" :src="pdfUrl"></iframe>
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
  IonButton,
  IonModal,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonContent
} from '@ionic/vue';

export default defineComponent({
  name: 'PdfViewerComponent',

  components: {
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonButton, IonModal, IonHeader, IonToolbar, IonButtons, IonContent
  },

  props: {
    pdfUrl: {
      type: String,
      required: true
    },
    title: {
      type: String,
      default: 'Document PDF'
    }
  },

  setup(props) {
    const modalOpen = ref(false);

    const openModal = () => {
      modalOpen.value = true;
    };

    const closeModal = () => {
      modalOpen.value = false;
    };

    const downloadPdf = () => {
      const a = document.createElement('a');
      a.href = props.pdfUrl;
      a.download = props.title.replace(/\s+/g, '_') + '.pdf';
      a.click();
    };

    return {
      modalOpen,
      openModal,
      closeModal,
      downloadPdf
    };
  }
});
</script>

<style scoped>
.pdf-frame {
  width: 100%;
  height: 50vh;
  border: none;
  border-radius: 6px;
}

.pdf-frame-full {
  width: 100%;
  height: 95vh;
  border: none;
}

.actions {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}
</style>
