<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Liste des Bordereaux</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <ion-table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Montant Total</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="bordereau in paginatedData" :key="bordereau.id">
            <td>{{ bordereau.id }}</td>
            <td>{{ bordereau.date }}</td>
            <td>{{ bordereau.total | currency }}</td>
            <td>
              <ion-badge :color="statusColor(bordereau.status)">
                {{ bordereau.status }}
              </ion-badge>
            </td>
            <td>
              <slot name="actions" :bordereau="bordereau">
                <ion-button size="small" @click="$emit('view', bordereau)">Voir</ion-button>
                <ion-button size="small" color="warning" @click="$emit('edit', bordereau)">Modifier</ion-button>
                <ion-button size="small" color="danger" @click="$emit('delete', bordereau)">Supprimer</ion-button>
              </slot>
            </td>
          </tr>
          <tr v-if="paginatedData.length === 0">
            <td colspan="5" class="ion-text-center">Aucun bordereau trouvé</td>
          </tr>
        </tbody>
      </ion-table>

      <!-- Pagination -->
      <ion-row class="ion-justify-content-center ion-margin-top">
        <ion-col size="auto">
          <ion-button :disabled="currentPage === 1" @click="prevPage">Précédent</ion-button>
        </ion-col>
        <ion-col size="auto" class="ion-text-center">
          Page {{ currentPage }} / {{ totalPages }}
        </ion-col>
        <ion-col size="auto">
          <ion-button :disabled="currentPage === totalPages" @click="nextPage">Suivant</ion-button>
        </ion-col>
      </ion-row>
    </ion-card-content>
  </ion-card>
</template>

<script lang="ts">
import { defineComponent, ref, computed, PropType } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonRow, IonCol, IonBadge } from '@ionic/vue';

interface Bordereau {
  id: number;
  date: string;
  total: number;
  status: 'En attente' | 'Validé' | 'Payé';
}

export default defineComponent({
  name: 'TableBordereauxComponent',
  components: { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonRow, IonCol, IonBadge },
  props: {
    bordereaux: {
      type: Array as PropType<Bordereau[]>,
      required: true
    },
    itemsPerPage: {
      type: Number,
      default: 5
    }
  },
  setup(props) {
    const currentPage = ref(1);

    const totalPages = computed(() => Math.ceil(props.bordereaux.length / props.itemsPerPage));

    const paginatedData = computed(() => {
      const start = (currentPage.value - 1) * props.itemsPerPage;
      return props.bordereaux.slice(start, start + props.itemsPerPage);
    });

    const nextPage = () => { if (currentPage.value < totalPages.value) currentPage.value++; };
    const prevPage = () => { if (currentPage.value > 1) currentPage.value--; };

    const statusColor = (status: string) => {
      switch (status) {
        case 'En attente': return 'medium';
        case 'Validé': return 'primary';
        case 'Payé': return 'success';
        default: return 'medium';
      }
    };

    return { currentPage, totalPages, paginatedData, nextPage, prevPage, statusColor };
  }
});
</script>

<style scoped>
ion-table {
  width: 100%;
  border-collapse: collapse;
}

ion-table th,
ion-table td {
  padding: 0.5rem;
  text-align: left;
  border-bottom: 1px solid #ccc;
}

ion-badge {
  font-size: 0.8rem;
}
</style>
