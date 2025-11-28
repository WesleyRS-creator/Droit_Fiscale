<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Test Components</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <!-- Dashboard -->
      <filters-dashboard-component />
      <declaration-status-cards-component />
      <create-declaration-button-component />
      <fiscal-alerts-component />

      <hr />

      <!-- Tables -->
      <declarations-filters-component />
      <table-declarations-component :declarations="declarations" />
      <table-bordereaux-component :bordereaux="bordereaux" />

      <hr />

      <!-- Simulation / Upload / Validation -->
      <simulation-component />
      <validation-bordereau-component />
      <editable-table-component />
      <upload-component />
      <file-viewer-component />
      <pdf-viewer-component />

    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
import FiltersDashboardComponent from '../components/dashboard/FiltersDashboardComponent.vue';
import DeclarationStatusCardsComponent from '../components/dashboard/DeclarationStatusCardsComponent.vue';
import CreateDeclarationButtonComponent from '../components/dashboard/CreateDeclarationButtonComponent.vue';
import FiscalAlertsComponent from '../components/dashboard/FiscalAlertsComponent.vue';
import DeclarationsFiltersComponent from '../components/tables/DeclarationsFiltersComponent.vue';
import TableDeclarationsComponent from '../components/tables/TableDeclarationsComponent.vue';
import TableBordereauxComponent from '../components/tables/TableBordereauxComponent.vue';
import SimulationComponent from '../components/simulation/SimulationComponent.vue';
import ValidationBordereauComponent from '../components/validation/ValidationBordereauComponent.vue';
import EditableTableComponent from '../components/tables/EditableTableComponent.vue';
import UploadComponent from '../components/documents/UploadComponent.vue';
import FileViewerComponent from '../components/documents/FileViewerComponent.vue';
import PdfViewerComponent from '../components/documents/PdfViewerComponent.vue';

export default defineComponent({
  name: 'TestComponentsPage',
  components: {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    FiltersDashboardComponent,
    DeclarationStatusCardsComponent,
    CreateDeclarationButtonComponent,
    FiscalAlertsComponent,
    DeclarationsFiltersComponent,
    TableDeclarationsComponent,
    TableBordereauxComponent,
    SimulationComponent,
    ValidationBordereauComponent,
    EditableTableComponent,
    UploadComponent,
    FileViewerComponent,
    PdfViewerComponent
  },
  setup() {
    // mock data pour tester les tables
    const declarations = [
      { id: 1, type: 'TVA', period: '2025-11', amount: 1200, status: 'À faire' },
      { id: 2, type: 'IRSA', period: '2025-10', amount: 800, status: 'Soumise' }
    ];

    const bordereaux = [
      { id: 101, date: '2025-11-25', total: 5000, status: 'En attente' },
      { id: 102, date: '2025-11-20', total: 3200, status: 'Payé' }
    ];

    return { declarations, bordereaux };
  }
});
</script>

<style scoped>
hr { margin: 2rem 0; }
</style>
