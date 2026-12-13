import { createPinia } from 'pinia';
import { createApp } from 'vue';
import { registerIcons } from '../plugins/icons';
import '../assets/app.scss';
import PopupApp from './PopupApp.vue';

const app = createApp(PopupApp);
app.use(createPinia());
registerIcons(app);
app.mount('#app');
