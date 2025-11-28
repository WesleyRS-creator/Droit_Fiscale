<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Simulation Fiscale</ion-card-title>
      <ion-card-subtitle>Prévisualisez vos déclarations</ion-card-subtitle>
    </ion-card-header>

    <ion-card-content>
      <ion-item>
        <ion-label position="floating">Montant à simuler</ion-label>
        <ion-input type="number" v-model.number="amount"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Type d’impôt</ion-label>
        <ion-select v-model="taxType">
          <ion-select-option value="TVA">TVA</ion-select-option>
          <ion-select-option value="IRSA">IRSA</ion-select-option>
          <ion-select-option value="IS">IS</ion-select-option>
          <ion-select-option value="IFPB">IFPB</ion-select-option>
        </ion-select>
      </ion-item>

      <ion-button expand="block" color="primary" @click="simulate">
        Lancer la simulation
      </ion-button>

      <div v-if="result !== null" class="simulation-result">
        <p>Montant simulé : <strong>{{ result }}</strong></p>
      </div>
    </ion-card-content>
  </ion-card>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton } from '@ionic/vue';

export default defineComponent({
  name: 'SimulationComponent',
  components: { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton },
  setup() {
    const amount = ref<number | null>(null);
    const taxType = ref<string>('TVA');
    const result = ref<number | null>(null);

    const simulate = () => {
      if (amount.value !== null) {
        // Ici tu peux mettre ta logique fiscale
        let rate = 0;
        switch (taxType.value) {
          case 'TVA': rate = 0.2; break;
          case 'IRSA': rate = 0.1; break;
          case 'IS': rate = 0.3; break;
          case 'IFPB': rate = 0.05; break;
        }
        result.value = amount.value * rate;
      }
    }

    return { amount, taxType, result, simulate };
  }
});
</script>

<style scoped>
.simulation-result {
  margin-top: 20px;
  font-size: 1.2rem;
  color: #3880ff;
}
</style>
