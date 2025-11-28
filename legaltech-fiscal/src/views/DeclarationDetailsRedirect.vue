<template>
  <ion-page>
    <ion-content class="ion-padding" tabindex="-1">
      Redirection en cours...
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, nextTick } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import declarationsData from '@/data/declaration.json';
import { IonPage, IonContent } from '@ionic/vue';

export default defineComponent({
  name: 'DeclarationDetailsRedirect',
  components: { IonPage, IonContent },
  setup() {
    const router = useRouter();
    const route = useRoute();
    const declarations = ref(declarationsData);

    onMounted(async () => {
      await nextTick(); // laisse la page se charger

      // retire le focus actif pour éviter le warning ARIA
      const active = document.activeElement as HTMLElement | null;
      if (active) active.blur();

      const id = Number(route.params.id);
      const declaration = declarations.value.find(d => d.id === id);

      if (!declaration) {
        return await router.replace('/declarations');
      }

      // petit délai pour laisser Ionic gérer la transition
      setTimeout(async () => {
        switch (declaration.type) {
          case 'TVA':
            await router.push(`/tva/details/${declaration.id}`);
            break;
          case 'IRSA':
            await router.push(`/irsa/details/${declaration.id}`);
            break;
          default:
            await router.push('/declarations');
        }
      }, 50);
    }
  );

  }
});
</script>

<style scoped>
ion-content {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  font-size: 1.2rem;
}
</style>
