import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';

// Import des pages
import DashboardPage from '../views/DashboardPage.vue';
import DeclarationsView from '../views/DeclarationsView.vue';
import DeclarationDetailsRedirect from '@/views/DeclarationDetailsRedirect.vue';
import DetailsTVA from '@/views/TVA/Details.vue';
import TvaForm from '@/views/TVA/Form.vue'; // <-- import du formulaire

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/declarations'
  },
  {
    path: '/declarations',
    name: 'declarationListe',
    component: DeclarationsView
  },
  {
    path: '/redirectDeclaration/:id',
    name: 'DeclarationRedirect',
    component: DeclarationDetailsRedirect,
    props: true
  },
  {
    path: '/tva/details/:id',
    name: 'TVADetails',
    component: DetailsTVA,
    props: true
  },
  {
    path: '/tva/new',
    name: 'TVACreation',      // <-- nom de la route
    component: TvaForm,       // <-- composant du formulaire
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
