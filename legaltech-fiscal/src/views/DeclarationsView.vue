<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Liste des Déclarations</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <!-- 🔎 Filtres -->
      <DeclarationsFiltersComponent @updateFilters="updateFilters" />

      <DeclarationStatusCardsComponent></DeclarationStatusCardsComponent>

      <!-- 📊 Tableau des déclarations -->
      <TableDeclarationsComponent
        :declarations="declarations"
        :filters="filters"
        @view="viewDeclaration"
        @edit="editDeclaration"
        @delete="deleteDeclaration"
      />

      <!-- ➕ Bouton créer nouvelle déclaration -->
      <ion-button expand="block" color="success" @click="createDeclaration">
        Créer une déclaration
      </ion-button>

    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/vue';
import DeclarationsFiltersComponent from '@/components/tables/DeclarationsFiltersComponent.vue';
import TableDeclarationsComponent from '@/components/tables/TableDeclarationsComponent.vue';
import { useRouter } from 'vue-router';
import DeclarationStatusCardsComponent from '@/components/dashboard/DeclarationStatusCardsComponent.vue';

export default defineComponent({
  name: 'DeclarationsView',
  components: { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
    DeclarationsFiltersComponent, TableDeclarationsComponent, DeclarationStatusCardsComponent
  },
  setup() {
    const router = useRouter();
    const declarations = ref([]);
    const filters = ref({ taxType: null, status: [], period: null, keyword: '' });

    // Charger le fichier JSON
    const loadDeclarations = async () => {
      try {
        const response = await fetch('data/declaration.json');
        declarations.value = await response.json();
      } catch (err) {
        console.error('Erreur chargement déclarations JSON', err);
      }
    };

    onMounted(loadDeclarations);

    const updateFilters = (newFilters: any) => {
      filters.value = newFilters;
    };

    // Actions des boutons
    const viewDeclaration = (declaration: any) => {
      // alert(`Voir déclaration ID ${declaration.id}`);
      console.log("valeur de l'indice cliqué : " + declaration.id)
      // N'arrive pas à instancier le param ici
      router.push({ name: 'DeclarationRedirect', params: { id: declaration.id } });
    };

    const editDeclaration = (declaration: any) => {
      alert(`Modifier déclaration ID ${declaration.id}`);
    };

    const deleteDeclaration = (declaration: any) => {
      if (confirm(`Supprimer la déclaration ID ${declaration.id} ?`)) {
        declarations.value = declarations.value.filter(d => d.id !== declaration.id);
      }
    };

    const createDeclaration = () => {
      alert('Ouvrir page création déclaration');
    };

    return { declarations, filters, updateFilters, viewDeclaration, editDeclaration, deleteDeclaration, createDeclaration };
  }
});
</script>

<style scoped>
ion-page {
  --background: #f9f9f9;
}

ion-toolbar {
  --background:;
}


</style>
