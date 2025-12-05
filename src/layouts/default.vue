<script setup lang="ts">
import { useAuth } from '@/composables/useAuth'
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'

const { user } = useAuth()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <Header :user="user" />
    <main class="flex-1">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>
