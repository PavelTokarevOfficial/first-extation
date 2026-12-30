<script setup lang="ts">
import { ref } from 'vue';

const clicks = ref(0);
</script>

<template>
  <main>
    <h1>Hello, World!</h1>
    <button type="button" @click="clicks++">Нажми меня</button>
    <p class="counter">Кликов: {{ clicks }}</p>
  </main>
</template>
