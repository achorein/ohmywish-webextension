import { createPinia } from 'pinia';
import { createApp } from 'vue';
import { registerIcons } from '../plugins/icons';
import '../assets/app.scss';
import OptionsApp from './OptionsApp.vue';

const app = createApp(OptionsApp);
app.use(createPinia());
registerIcons(app);
app.mount('#app');
