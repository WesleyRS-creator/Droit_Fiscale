<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Historique des Déclarations</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Type d'impôt</th>
            <th>Période</th>
            <th>Montant</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="declaration in paginatedData" :key="declaration.id">
            <td>{{ declaration.id }}</td>
            <td>{{ declaration.type }}</td>
            <td>{{ declaration.period }}</td>
            <td>{{ formatCurrency(declaration.amount) }}</td>
            <td>
              <ion-badge :color="statusColor(declaration.status)">
                {{ declaration.status }}
              </ion-badge>
            </td>
            <td>
              <slot name="actions" :declaration="declaration">
                <ion-button size="small" @click="$emit('view', declaration)">Voir</ion-button>
                <ion-button size="small" color="warning" @click="$emit('edit', declaration)">Modifier</ion-button>
                <ion-button size="small" color="danger" @click="$emit('delete', declaration)">Supprimer</ion-button>
              </slot>
            </td>
          </tr>
          <tr v-if="paginatedData.length === 0">
            <td colspan="6" class="ion-text-center">Aucune déclaration trouvée</td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination simple -->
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
import { defineComponent, computed, ref, PropType, watch } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonRow, IonCol, IonBadge } from '@ionic/vue';

interface Declaration {
  id: number;
  type: string;
  period: string;
  amount: number;
  status: 'À faire' | 'En cours' | 'Soumise' | 'Payée';
}

interface Filters {
  taxType?: string;
  status: string[];
  period?: string;
  keyword?: string;
}

export default defineComponent({
  name: 'TableDeclarationsComponent',
  components: { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonRow, IonCol, IonBadge },
  props: {
    declarations: {
      type: Array as PropType<Declaration[]>,
      required: true
    },
    filters: {
      type: Object as PropType<Filters>,
      default: () => ({ status: [] })
    },
    itemsPerPage: {
      type: Number,
      default: 5
    }
  },
  setup(props) {
    const currentPage = ref(1);

    watch(() => props.filters, () => {
      currentPage.value = 1;
    }, { deep: true });

    const filteredDeclarations = computed(() => {
      return props.declarations
        .filter(d => !props.filters.taxType || d.type === props.filters.taxType)
        .filter(d => !props.filters.status.length || props.filters.status.includes(d.status))
        .filter(d => !props.filters.period || d.period === props.filters.period)
        .filter(d => !props.filters.keyword ||
          d.id.toString().includes(props.filters.keyword) ||
          d.type.toLowerCase().includes(props.filters.keyword.toLowerCase()));
    });

    const totalPages = computed(() => Math.ceil(filteredDeclarations.value.length / props.itemsPerPage));

    const paginatedData = computed(() => {
      const start = (currentPage.value - 1) * props.itemsPerPage;
      return filteredDeclarations.value.slice(start, start + props.itemsPerPage);
    });

    const nextPage = () => { if (currentPage.value < totalPages.value) currentPage.value++; };
    const prevPage = () => { if (currentPage.value > 1) currentPage.value--; };

    const statusColor = (status: string) => {
      switch (status) {
        case 'À faire': return 'medium';
        case 'En cours': return 'primary';
        case 'Soumise': return 'tertiary';
        case 'Payée': return 'success';
        default: return 'medium';
      }
    };

    const formatCurrency = (value: number) => {
      return new Intl.NumberFormat('ar-DZ', { style: 'currency', currency: 'DZD' }).format(value);
    };

    return { currentPage, totalPages, paginatedData, nextPage, prevPage, statusColor, formatCurrency };
  }
});
</script>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}

table th,
table td {
  padding: 0.5rem;
  text-align: left;
  border-bottom: 1px solid #ccc;
}

ion-badge {
  font-size: 0.8rem;
}

</style>
