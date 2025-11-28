<template>
  <ion-grid>
    <ion-row>
      <ion-col size="6" size-md="3" v-for="card in cards" :key="card.label">
        <ion-card :color="card.color">
          <ion-card-header>
            <ion-card-title>{{ card.label }}</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>{{ card.count }} déclarations</p>
          </ion-card-content>
        </ion-card>
      </ion-col>
    </ion-row>
  </ion-grid>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/vue';

export default defineComponent({
  name: 'DeclarationStatusCardsComponent',
  components: { IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent },
  setup() {
    // Données simulées, tu pourras les remplacer par des props ou API
    const cards = ref([
      { label: 'À faire', count: 5, color: 'warning' },
      { label: 'En cours', count: 3, color: 'primary' },
      { label: 'Soumise', count: 7, color: 'success' },
      { label: 'Payée', count: 2, color: 'tertiary' },
    ]);

    return { cards };
  }
});
</script>

<style scoped>
ion-card {
  text-align: center;
}
</style>
