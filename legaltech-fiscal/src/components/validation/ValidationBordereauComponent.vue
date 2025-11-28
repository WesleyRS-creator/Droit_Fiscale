    <template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Validation & Génération du Bordereau</ion-card-title>
    </ion-card-header>

    <ion-card-content>

      <!-- Résumé des données -->
      <div class="resume-container">
        <h3>Résumé de la déclaration</h3>
        <p v-if="!resumeData">Aucune donnée disponible.</p>
        <ul v-else>
          <li v-for="(value, key) in resumeData" :key="key">
            <strong>{{ key }} :</strong> {{ value }}
          </li>
        </ul>
      </div>

      <!-- Alerte d’erreurs -->
      <ion-alert
        v-if="showError"
        :is-open="showError"
        header="Champs manquants"
        message="Veuillez vérifier les informations avant validation."
        @didDismiss="showError = false"
      ></ion-alert>

      <div class="actions">
        <ion-button color="medium" @click="valider">
          Valider
        </ion-button>

        <ion-button color="primary" @click="genererBordereau">
          Générer le bordereau
        </ion-button>
      </div>

    </ion-card-content>
  </ion-card>
</template>


<script lang="ts">
import { defineComponent, PropType } from 'vue';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonAlert
} from '@ionic/vue';

export default defineComponent({
  name: 'ValidationBordereauComponent',

  props: {
    resumeData: {
      type: Object as PropType<Record<string, any>>,
      required: false
    }
  },

  data() {
    return {
      showError: false
    };
  },

  methods: {
    valider() {
      if (!this.resumeData) {
        this.showError = true;
        return;
      }

      console.log("Validation OK");
      this.$emit("validated", true);
    },

    genererBordereau() {
      if (!this.resumeData) {
        this.showError = true;
        return;
      }

      console.log("Génération du bordereau…");
      this.$emit("generate-bordereau");
    }
  }
});
</script>


<style scoped>
.resume-container {
  margin-bottom: 20px;
}

.actions {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}
</style>
