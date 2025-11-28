<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Liste des Bordereaux</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <!-- Composant des filtres -->
      <BordereauxFiltersComponent @filter-changed="handleFilters" />

      <!-- Composant du tableau -->
      <TableBordereauxComponent
        :bordereaux="bordereaux"
        :itemsPerPage="5"
        v-if="filteredBordereaux.length > 0"
      >
        <template #actions="{ bordereau }">
          <ion-button size="small" color="primary" @click="viewBordereau(bordereau)">Voir</ion-button>
          <ion-button size="small" color="warning" @click="editBordereau(bordereau)">Modifier</ion-button>
          <ion-button size="small" color="danger" @click="deleteBordereau(bordereau)">Supprimer</ion-button>
        </template>
      </TableBordereauxComponent>

      <div v-else class="ion-text-center ion-padding">
        Aucun bordereau trouvé
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';
import BordereauxFiltersComponent from '@/components/tables/BordereauxFilterComponent.vue';
import TableBordereauxComponent from '@/components/tables/TableBordereauxComponent.vue';

interface Bordereau {
  id: number;
  date: string;
  total: number;
  status: 'En attente' | 'Validé' | 'Payé';
}

interface Filters {
  period?: string;
  status?: string[];
  keyword?: string;
}

export default defineComponent({
  name: 'BordereauxView',
  components: { BordereauxFiltersComponent, TableBordereauxComponent },
  setup() {
    const filters = ref<Filters>({});
    const bordereaux = ref<Bordereau[]>([
      { id: 1, date: '2025-01-15', total: 2000000, status: 'En attente' },
      { id: 2, date: '2025-01-20', total: 1200000, status: 'Validé' },
      { id: 3, date: '2025-02-10', total: 1800000, status: 'Payé' },
      { id: 4, date: '2025-02-18', total: 500000, status: 'En attente' }
    ]);

    const handleFilters = (newFilters: Filters) => {
      filters.value = newFilters;
    };

    const filteredBordereaux = computed(() => {
      return bordereaux.value
        .filter(b => !filters.value.period || b.date.startsWith(filters.value.period))
        .filter(b => !filters.value.status?.length || filters.value.status.includes(b.status))
        .filter(b => !filters.value.keyword ||
          b.id.toString().includes(filters.value.keyword) ||
          b.total.toString().includes(filters.value.keyword)
        );
    });

    const viewBordereau = (bordereau: Bordereau) => {
      console.log('Voir bordereau:', bordereau);
    };

    const editBordereau = (bordereau: Bordereau) => {
      console.log('Modifier bordereau:', bordereau);
    };

    const deleteBordereau = (bordereau: Bordereau) => {
      console.log('Supprimer bordereau:', bordereau);
      bordereaux.value = bordereaux.value.filter(b => b.id !== bordereau.id);
    };

    return { bordereaux, filters, filteredBordereaux, handleFilters, viewBordereau, editBordereau, deleteBordereau };
  }
});
</script>

<style scoped>
ion-page {
  --background: #f9f9f9;
}
</style>
