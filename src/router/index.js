import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import FeaturesView from '../views/FeaturesView.vue';
import PlatformsView from '../views/PlatformsView.vue';
import DownloadView from '../views/DownloadView.vue';
import PrivacyView from '../views/PrivacyView.vue';
import NotFoundView from '../views/NotFoundView.vue';
import { syncHeadSeo } from '../stores/i18n.js';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/features', name: 'features', component: FeaturesView },
  { path: '/platforms', name: 'platforms', component: PlatformsView },
  { path: '/download', name: 'download', component: DownloadView },
  { path: '/privacy', name: 'privacy', component: PrivacyView },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' };
    }
    return { top: 0 };
  }
});

router.afterEach((to) => {
  syncHeadSeo(to.name, to.path);
});

export default router;
