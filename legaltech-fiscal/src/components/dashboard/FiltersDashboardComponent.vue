<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Filtres</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <ion-item>
        <ion-label>Année</ion-label>
        <ion-select v-model="year">
          <ion-select-option v-for="y in years" :key="y" :value="y">{{ y }}</ion-select-option>
        </ion-select>
      </ion-item>

      <ion-item>
        <ion-label>Mois</ion-label>
        <ion-select v-model="month">
          <ion-select-option v-for="m in months" :key="m.value" :value="m.value">{{ m.label }}</ion-select-option>
        </ion-select>
      </ion-item>

      <ion-item>
        <ion-label>Type d’impôt</ion-label>
        <ion-select v-model="taxType">
          <ion-select-option value="TVA">TVA</ion-select-option>
          <ion-select-option value="IRSA">IRSA</ion-select-option>
          <ion-select-option value="IS">IS</ion-select-option>
          <ion-select-option value="IFPB">IFPB</ion-select-option>
        </ion-select>
      </ion-item>
    </ion-card-content>
  </ion-card>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonSelect, IonSelectOption } from '@ionic/vue';

export default defineComponent({
  name: 'FiltersDashboardComponent',
  components: { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonSelect, IonSelectOption },
  setup() {
    const year = ref<number>(new Date().getFullYear());
    const month = ref<number>(new Date().getMonth() + 1);
    const taxType = ref<string>('TVA');

    const years = Array.from({length: 5}, (_, i) => new Date().getFullYear() - i);
    const months = [
      { label: 'Janvier', value: 1 },
      { label: 'Février', value: 2 },
      { label: 'Mars', value: 3 },
      { label: 'Avril', value: 4 },
      { label: 'Mai', value: 5 },
      { label: 'Juin', value: 6 },
      { label: 'Juillet', value: 7 },
      { label: 'Août', value: 8 },
      { label: 'Septembre', value: 9 },
      { label: 'Octobre', value: 10 },
      { label: 'Novembre', value: 11 },
      { label: 'Décembre', value: 12 },
    ];

    return { year, month, taxType, years, months };
  }
});
</script>

<style scoped>
/* Styles spécifiques pour le filtre */
</style>
