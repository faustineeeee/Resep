<script setup>
import WebFooter from './components/footer/WebFooter.vue';
import WebHeader from './components/header/WebHeader.vue';
import { RouterView } from 'vue-router';
</script>

<template>
  <web-header></web-header>
  <router-view></router-view>
  <web-footer></web-footer>
</template>

<style scoped>
</style>
