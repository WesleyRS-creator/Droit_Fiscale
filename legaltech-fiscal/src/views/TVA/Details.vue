<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import declarationsData from '../../data/declaration.json';

export default defineComponent({
  name: 'TvaDetails',

  setup() {
    const route = useRoute();
    const router = useRouter();

    const declaration = ref<any | null>(null);

    onMounted(() => {
      const id = Number(route.params.id);
      const allDeclarations = declarationsData;

      // Récupération de la déclaration TVA correspondant à l'ID
      declaration.value = allDeclarations.find(
        (d: any) => d.id === id && d.type === 'TVA'
      );

      if (!declaration.value) {
        console.warn("Déclaration introuvable, retour à /declarations");
        router.replace('/declarations');
      }
    });

    return { declaration };
  }
});
</script>

<template>
  <div class="tva-details-container">
    <h1>Détails de la TVA</h1>

    <div v-if="declaration" class="card">

      <div class="field">
        <span class="label">ID :</span>
        <span>{{ declaration.id }}</span>
      </div>

      <div class="field">
        <span class="label">Période :</span>
        <span>{{ declaration.periode }}</span>
      </div>

      <div class="field">
        <span class="label">Référence client :</span>
        <span>{{ declaration.referenceClient }}</span>
      </div>

      <div class="field">
        <span class="label">Statut :</span>
        <span>{{ declaration.status }}</span>
      </div>

      <div class="field">
        <span class="label">Montant :</span>
        <span>{{ declaration.montant }} Ar</span>
      </div>

    </div>

    <p v-else>Chargement...</p>
  </div>
</template>

<style scoped>
.tva-details-container {
  padding: 20px;
}

.card {
  /* background: white; */
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.field {
  display: flex;
  margin: 10px 0;
}

.label {
  font-weight: bold;
  width: 150px;
}
</style>
