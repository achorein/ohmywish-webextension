<template>
  <div class="auth-shell" :class="{ 'auth-shell--page': variant === 'page' }">
    <div v-if="variant === 'page'" class="auth-shell__confetti" aria-hidden="true">
      <span class="auth-shell__conf" style="left: 8%; --dur: 11s; --delay: 0s; --o: 0.5; --spin: 340deg"></span>
      <span class="auth-shell__conf sq" style="left: 22%; --dur: 14s; --delay: 3s; --o: 0.4; --spin: -260deg"></span>
      <span class="auth-shell__conf" style="left: 38%; --dur: 12.5s; --delay: 6s; --o: 0.45; --spin: 300deg"></span>
      <span class="auth-shell__conf dot" style="left: 54%; --dur: 15s; --delay: 1.5s; --o: 0.35; --spin: -320deg"></span>
      <span class="auth-shell__conf" style="left: 70%; --dur: 10.5s; --delay: 4.5s; --o: 0.5; --spin: 280deg"></span>
      <span class="auth-shell__conf sq" style="left: 86%; --dur: 13s; --delay: 7.5s; --o: 0.4; --spin: -300deg"></span>
    </div>
    <a class="auth-shell__brand" href="https://ohmywish.me" target="_blank" rel="noreferrer">
      <img src="/img/brand-reverse.png" alt="Oh My Wish" />
    </a>
    <div class="auth-shell__cardzone">
      <div class="auth-shell__card">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'popup' | 'page';
  }>(),
  { variant: 'popup' },
);
</script>

<style src="../styles/auth-shell.scss"></style>
