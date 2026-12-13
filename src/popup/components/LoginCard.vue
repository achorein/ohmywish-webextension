<template>
  <div>
    <h1 class="auth-card__title">Connexion</h1>
    <p class="auth-card__lead">Connectez-vous pour ajouter un souhait.</p>

    <div v-if="apiError" class="auth-card__alert" role="alert">{{ apiError }}</div>

    <form @submit.prevent="submit">
      <div class="auth-card__field">
        <label class="auth-card__label" for="login-email">Adresse e-mail</label>
        <input
          id="login-email"
          ref="emailInput"
          v-model="email"
          class="auth-card__control"
          type="email"
          name="username"
          placeholder="monadresse@mail.com"
          autocomplete="email"
          @keyup.enter="submit"
        />
        <span v-if="emailError" class="auth-card__error">{{ emailError }}</span>
      </div>

      <div class="auth-card__field">
        <label class="auth-card__label" for="login-password">Mot de passe</label>
        <PasswordField id="login-password" v-model="password" placeholder="mon mot de passe" autocomplete="current-password" @submit="submit" />
        <span v-if="passwordError" class="auth-card__error">{{ passwordError }}</span>
      </div>

      <a class="auth-card__forgot" href="https://app.ohmywish.me/forgot" target="_blank" rel="noreferrer"> Mot de passe oublié ? </a>

      <button class="auth-card__submit" type="submit" :disabled="loading">
        <font-awesome-icon v-if="loading" :icon="['fas', 'spinner']" spin />
        {{ loading ? 'Connexion...' : 'Connexion' }}
      </button>
    </form>

    <p class="auth-card__switch">
      Pas encore de compte ?
      <a href="https://app.ohmywish.me/inscription" target="_blank" rel="noreferrer">Inscrivez-vous</a>
    </p>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue';
import { isValidEmail } from '../../lib/validateEmail';
import { useSessionStore } from '../../stores/session';
import PasswordField from '../../common/PasswordField.vue';

const emit = defineEmits<{
  logged: [];
}>();

const session = useSessionStore();
const email = ref(session.user?.email ?? '');
const password = ref('');
const emailError = ref('');
const passwordError = ref('');
const apiError = ref('');
const loading = ref(false);
const emailInput = ref<HTMLInputElement | null>(null);

onMounted(() => {
  void nextTick(() => emailInput.value?.focus());
});

function validate(): boolean {
  emailError.value = '';
  passwordError.value = '';
  apiError.value = '';
  if (!email.value) {
    emailError.value = "L'adresse e-mail est obligatoire !";
    return false;
  }
  if (!isValidEmail(email.value)) {
    emailError.value = "L'adresse e-mail est invalide !";
    return false;
  }
  if (!password.value) {
    passwordError.value = 'Le mot de passe est obligatoire !';
    return false;
  }
  return true;
}

async function submit(): Promise<void> {
  if (loading.value || !validate()) {
    return;
  }
  loading.value = true;
  try {
    await session.login(email.value, password.value);
    emit('logged');
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    apiError.value = `Erreur lors de la connexion : ${message}`;
  } finally {
    loading.value = false;
  }
}
</script>
