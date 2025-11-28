<template>
  <ion-button expand="block" color="success" @click="handleClick">
    Créer une déclaration
  </ion-button>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IonButton } from '@ionic/vue';

export default defineComponent({
  name: 'CreateDeclarationButtonComponent',
  components: { IonButton },
  setup() {
    const handleClick = () => {
      // Ici tu pourras ouvrir une modal ou naviguer vers une page de création
      console.log('Créer une déclaration clicked!');
    };

    return { handleClick };
  }
});
</script>

<style scoped>
/* Styles spécifiques au bouton si nécessaire */
</style>
