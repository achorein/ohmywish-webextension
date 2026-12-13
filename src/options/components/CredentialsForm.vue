<template>
  <div>
    <h1 class="auth-card__title">Connexion</h1>
    <p class="auth-card__lead">Identifiants de l'extension. Le mot de passe n'est jamais enregistré.</p>

    <div v-if="apiError" class="auth-card__alert" role="alert">{{ apiError }}</div>
    <div v-if="success" class="auth-card__alert auth-card__alert--success" role="status">{{ success }}</div>

    <form @submit.prevent="save">
      <div class="auth-card__field">
        <label class="auth-card__label" for="options-email">Adresse e-mail</label>
        <input id="options-email" v-model="email" class="auth-card__control" type="email" autocomplete="username" placeholder="monadresse@mail.com" />
        <span v-if="emailError" class="auth-card__error">{{ emailError }}</span>
      </div>
      <div class="auth-card__field">
        <label class="auth-card__label" for="options-password">Mot de passe</label>
        <PasswordField id="options-password" v-model="password" placeholder="mon mot de passe" autocomplete="current-password" @submit="save" />
        <span v-if="passwordError" class="auth-card__error">{{ passwordError }}</span>
      </div>
      <div class="auth-card__actions">
        <button class="auth-card__ghost" type="button" @click="reset">Réinitialiser</button>
        <button class="auth-card__submit" type="submit" :disabled="loading">
          <font-awesome-icon v-if="loading" :icon="['fas', 'spinner']" spin />
          {{ loading ? 'Connexion...' : 'Sauvegarder' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { isValidEmail } from '../../lib/validateEmail';
import { useSessionStore } from '../../stores/session';
import PasswordField from '../../common/PasswordField.vue';

const session = useSessionStore();
const email = ref('');
const password = ref('');
const emailError = ref('');
const passwordError = ref('');
const apiError = ref('');
const success = ref('');
const loading = ref(false);

onMounted(async () => {
  const stored = await session.restore();
  email.value = stored?.email ?? '';
});

function clearFeedback(): void {
  emailError.value = '';
  passwordError.value = '';
  apiError.value = '';
  success.value = '';
}

async function save(): Promise<void> {
  clearFeedback();
  if (!email.value) {
    emailError.value = "L'adresse e-mail est obligatoire !";
    return;
  }
  if (!isValidEmail(email.value)) {
    emailError.value = "L'adresse e-mail est invalide !";
    return;
  }
  if (!password.value) {
    passwordError.value = 'Le mot de passe est obligatoire !';
    return;
  }
  loading.value = true;
  try {
    await session.login(email.value, password.value);
    password.value = '';
    success.value = "Identifiants sauvegardés, vous pouvez maintenant fermer cette page et utiliser l'extension !";
  } catch (error) {
    apiError.value = error instanceof Error ? error.message : String(error);
  } finally {
    loading.value = false;
  }
}

async function reset(): Promise<void> {
  clearFeedback();
  await session.logout();
  email.value = '';
  password.value = '';
  success.value = "Identifiants réinitialisés, vous n'êtes plus connecté !";
}
</script>
