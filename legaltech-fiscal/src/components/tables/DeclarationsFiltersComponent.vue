<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Filtres des déclarations</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <!-- Filtre par type d'impôt -->
      <ion-item lines="full">
        <ion-label>Type d'impôt</ion-label>
        <ion-select v-model="selectedTaxType" placeholder="Sélectionnez un type" @ionChange="updateFilters">
          <ion-select-option value="TVA">TVA</ion-select-option>
          <ion-select-option value="IRSA">IRSA</ion-select-option>
          <ion-select-option value="ISIR">IS / IR</ion-select-option>
          <ion-select-option value="Retenues">Retenues</ion-select-option>
          <ion-select-option value="IFPB">IFPB</ion-select-option>
        </ion-select>
      </ion-item>

      <!-- Filtre par période -->
      <ion-item lines="full">
        <ion-label>Période</ion-label>
        <ion-datetime-button :datetime="datetime"></ion-datetime-button>
        <ion-modal :keep-contents-mounted="true">
          <ion-datetime
            id="datetime"
            v-model="selectedPeriod"
            presentation="date"
            @ionChange="updateFilters"
          ></ion-datetime>
        </ion-modal>
      </ion-item>

      <!-- Filtre par statut -->
      <ion-item lines="full">
        <ion-label>Status</ion-label>
        <ion-select v-model="selectedStatus" multiple placeholder="Sélectionnez un ou plusieurs" @ionChange="updateFilters">
          <ion-select-option value="À faire">À faire</ion-select-option>
          <ion-select-option value="En cours">En cours</ion-select-option>
          <ion-select-option value="Soumise">Soumise</ion-select-option>
          <ion-select-option value="Payée">Payée</ion-select-option>
        </ion-select>
      </ion-item>

      <!-- Filtre par mot-clé -->
      <ion-item lines="full">
        <ion-label>Mot-clé</ion-label>
        <ion-input v-model="keyword" placeholder="Ex: Client, Réf" @ionInput="updateFilters"/>
      </ion-item>
    </ion-card-content>
  </ion-card>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import {
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonItem, IonLabel, IonSelect, IonSelectOption,
  IonInput, IonDatetimeButton, IonDatetime, IonModal
} from '@ionic/vue';

export default defineComponent({
  name: 'DeclarationsFiltersComponent',
  components: { 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonItem, IonLabel, IonSelect, IonSelectOption,
    IonInput, IonDatetimeButton, IonDatetime, IonModal 
  },
  emits: ['updateFilters'],
  setup(props, { emit }) {
    const selectedTaxType = ref<string | null>(null);
    const selectedPeriod = ref<string | null>(null);
    const selectedStatus = ref<string[]>([]);
    const keyword = ref<string>('');

    const updateFilters = () => {
      emit('updateFilters', {
        taxType: selectedTaxType.value,
        period: selectedPeriod.value,
        status: selectedStatus.value,
        keyword: keyword.value
      });
    };

    const datetime = 'datetime';

    return { selectedTaxType, selectedPeriod, selectedStatus, keyword, updateFilters, datetime };
  }
});
</script>

<style scoped>
ion-card {
  margin-bottom: 16px;
}

/* Espacement entre items */
ion-item {
    --background: #272727;
    border-radius: 10px;
    margin-bottom: 14px; 
}

:deep(ion-select)::part(text),
:deep(ion-select)::part(placeholder) {
  text-align: right;
  justify-content: flex-end;
}

</style>
