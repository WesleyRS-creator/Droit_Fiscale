<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>Table éditable</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <table class="editable-table">
        <thead>
          <tr>
            <th v-for="col in columns" :key="col">
              {{ col }}
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(row, rowIndex) in rows" :key="rowIndex">
            <td v-for="col in columns" :key="col">
              <input
                v-if="editable"
                :value="row[col]"
                @input="onEdit(rowIndex, col, $event.target.value)"
                class="editable-input"
              />
              <span v-else>
                {{ row[col] }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </ion-card-content>
  </ion-card>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/vue';

export default defineComponent({
  name: 'EditableTableComponent',

  components: {
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  },

  props: {
    columns: { type: Array as () => string[], required: true },
    rows: { type: Array as () => Array<Record<string, any>>, required: true },
    editable: { type: Boolean, default: true }
  },

  emits: ['update-cell'],

  methods: {
    onEdit(rowIndex: number, key: string, value: any) {
      this.$emit('update-cell', { rowIndex, key, value });
    }
  }
});
</script>

<style scoped>
.editable-table {
  width: 100%;
  border-collapse: collapse;
}

.editable-table th,
.editable-table td {
  border-bottom: 1px solid #dcdcdc;
  padding: 8px;
}

.editable-input {
  width: 100%;
  padding: 4px;
  font-size: 14px;
}
</style>
