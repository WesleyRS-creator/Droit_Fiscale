<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Filtres Bordereaux</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <ion-item>
        <ion-label>Période</ion-label>
        <ion-select v-model="filters.period" placeholder="Choisir une période" @ionChange="emitFilters">
          <ion-select-option value="2025-01">Janvier 2025</ion-select-option>
          <ion-select-option value="2025-02">Février 2025</ion-select-option>
          <ion-select-option value="2025-03">Mars 2025</ion-select-option>
        </ion-select>
      </ion-item>

      <ion-item>
        <ion-label>Status</ion-label>
        <ion-select v-model="filters.status" multiple="true" placeholder="Choisir le statut" @ionChange="emitFilters">
          <ion-select-option value="En attente">En attente</ion-select-option>
          <ion-select-option value="Validé">Validé</ion-select-option>
          <ion-select-option value="Payé">Payé</ion-select-option>
        </ion-select>
      </ion-item>

      <ion-item>
        <ion-label>Mot-clé</ion-label>
        <ion-input v-model="filters.keyword" placeholder="Rechercher..." @ionInput="emitFilters"/>
      </ion-item>
    </ion-card-content>
  </ion-card>
</template>

<script lang="ts">
import { defineComponent, reactive } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonSelect, IonSelectOption, IonInput } from '@ionic/vue';

export default defineComponent({
  name: 'BordereauxFiltersComponent',
  components: { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonSelect, IonSelectOption, IonInput },
  setup(_, { emit }) {
    const filters = reactive({
      period: '',
      status: [] as string[],
      keyword: ''
    });

    const emitFilters = () => {
      emit('filter-changed', { ...filters });
    };

    return { filters, emitFilters };
  }
});
</script>

<style scoped>
ion-card {
  margin-bottom: 1rem;
}
</style>
