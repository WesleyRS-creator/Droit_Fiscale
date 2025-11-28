<template>
  <ion-card color="danger">
    <ion-card-header>
      <ion-card-title>Alertes fiscales</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <ion-list>
        <ion-item v-for="alert in alerts" :key="alert.id">
          <ion-label>
            <h2>{{ alert.title }}</h2>
            <p>{{ alert.dueDate }}</p>
          </ion-label>
        </ion-item>
      </ion-list>
    </ion-card-content>
  </ion-card>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel } from '@ionic/vue';

export default defineComponent({
  name: 'FiscalAlertsComponent',
  components: { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel },
  setup() {
    // Données simulées pour l'instant
    const alerts = ref([
      { id: 1, title: 'Déclaration TVA - Mars', dueDate: '2025-12-10' },
      { id: 2, title: 'Déclaration IRSA - Trimestre 4', dueDate: '2025-12-15' },
      { id: 3, title: 'Paiement IS - Année 2025', dueDate: '2026-01-20' },
    ]);

    return { alerts };
  }
});
</script>

<style scoped>
ion-card {
  margin-bottom: 16px;
}
</style>
