<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Dashboard Déclarations Fiscales</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <!-- 🔔 Alertes fiscales -->
      <FiscalAlertsComponent />

      <!-- 📊 Filtres Dashboard -->
      <FiltersDashboardComponent />

      <!-- 📌 États des déclarations -->
      <DeclarationStatusCardsComponent />

      <!-- ➕ Bouton création déclaration -->
      <CreateDeclarationButtonComponent />

      <!-- 🧪 Simulation (temporaire pour tests) -->
      <SimulationComponent />

    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent
} from '@ionic/vue';

import FiscalAlertsComponent from '../components/dashboard/FiscalAlertsComponent.vue';
import FiltersDashboardComponent from '../components/dashboard/FiltersDashboardComponent.vue';
import DeclarationStatusCardsComponent from '../components/dashboard/DeclarationStatusCardsComponent.vue';
import CreateDeclarationButtonComponent from '../components/dashboard/CreateDeclarationButtonComponent.vue';

import SimulationComponent from '../components/simulation/SimulationComponent.vue';

export default defineComponent({
  name: 'DashboardPage',
  components: {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    FiscalAlertsComponent,
    FiltersDashboardComponent,
    DeclarationStatusCardsComponent,
    CreateDeclarationButtonComponent,
    SimulationComponent
  }
});
</script>

<style scoped>
/* Ajoute tes styles page si besoin */
</style>
