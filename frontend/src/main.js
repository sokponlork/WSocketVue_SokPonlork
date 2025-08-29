import { createApp } from 'vue'; //Imports the createApp function from Vue 3
import { createPinia } from 'pinia'; //Imports Pinia, the modern state management library for Vue 3.
import App from './App.vue'; //Imports the root component of the application.
import router from './router'; //Imports Vue Router, which handles page navigation (Login, Register, Chat).

const app = createApp(App); //Creates the Vue app instance using App.vue as the root component.
app.use(createPinia()); //This allows all components to access global stores, e.g., useAuthStore().
app.use(router); //Registers Vue Router as a plugin, enabling navigation between different views.
app.mount('#app'); //Mounts the Vue app to the HTML element with id app (<div id="app"></div> in index.html).
