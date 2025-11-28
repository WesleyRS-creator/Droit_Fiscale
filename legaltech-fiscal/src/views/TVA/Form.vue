<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Créer une déclaration TVA</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-card>
        <ion-card-content>
          <!-- Période -->
          <ion-item lines="full">
            <ion-label>Période</ion-label>
            <ion-select v-model="declaration.periode" placeholder="Sélectionnez une période">
              <ion-select-option value="2025-Q1">2025-Q1</ion-select-option>
              <ion-select-option value="2025-Q2">2025-Q2</ion-select-option>
              <ion-select-option value="2025-Q3">2025-Q3</ion-select-option>
              <ion-select-option value="2025-Q4">2025-Q4</ion-select-option>
            </ion-select>
          </ion-item>

          <!-- Référence client -->
          <ion-item lines="full">
            <ion-label>Référence client</ion-label>
            <ion-input v-model="declaration.referenceClient" placeholder="Ex: CLI123"></ion-input>
          </ion-item>

          <!-- Montant HT -->
          <ion-item lines="full">
            <ion-label>Montant HT</ion-label>
            <ion-input type="number" v-model.number="declaration.montantHT" placeholder="Montant hors taxe"></ion-input>
          </ion-item>

          <!-- Montant TVA -->
          <ion-item lines="full">
            <ion-label>Montant TVA</ion-label>
            <ion-input type="number" v-model.number="declaration.montantTVA" placeholder="Montant TVA"></ion-input>
          </ion-item>

          <!-- Montant TTC (facultatif si calculé automatiquement) -->
          <ion-item lines="full">
            <ion-label>Montant TTC</ion-label>
            <ion-input type="number" :value="declaration.montantHT + declaration.montantTVA" readonly></ion-input>
          </ion-item>

          <!-- Type de TVA -->
          <ion-item lines="full">
            <ion-label>Type TVA</ion-label>
            <ion-select v-model="declaration.typeTVA" placeholder="Sélectionnez un type">
              <ion-select-option value="Standard">Standard</ion-select-option>
              <ion-select-option value="Réduit">Réduit</ion-select-option>
              <ion-select-option value="Export">Export</ion-select-option>
            </ion-select>
          </ion-item>

          <!-- Observations -->
          <ion-item lines="full">
            <ion-label>Observations</ion-label>
            <ion-textarea v-model="declaration.notes" placeholder="Notes supplémentaires..."></ion-textarea>
          </ion-item>

          <!-- Bouton enregistrer -->
          <ion-button expand="block" color="success" @click="saveDeclaration">
            Enregistrer
          </ion-button>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useRouter } from 'vue-router';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, 
  IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonTextarea 
} from '@ionic/vue';
import declarationsData from '@/data/declaration.json';

export default defineComponent({
  name: 'TvaForm',
  components: {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardContent, IonItem, IonLabel, IonInput,
    IonSelect, IonSelectOption, IonButton, IonTextarea
  },
  setup() {
    const router = useRouter();

    const declaration = ref({
      id: declarationsData.length + 1,
      type: 'TVA',
      periode: '',
      referenceClient: '',
      montantHT: 0,
      montantTVA: 0,
      status: 'À faire',
      typeTVA: 'Standard',
      notes: ''
    });

    const saveDeclaration = () => {
      if (!declaration.value.periode || !declaration.value.referenceClient) {
        alert('Veuillez remplir tous les champs obligatoires.');
        return;
      }
      declarationsData.push({ ...declaration.value });
      console.log('Déclaration TVA créée :', declaration.value);
      router.push('/declarations');
    };

    return { declaration, saveDeclaration };
  }
});
</script>

<style scoped>
ion-card {
  margin-top: 20px;
}

ion-item {
  --background: #292929;
  margin-bottom: 12px;
  border-radius: 8px;
  padding: 8px 12px;
}
</style>
