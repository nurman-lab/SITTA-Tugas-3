<template>
  <div class="min-h-screen bg-gray-50 text-gray-800">
    <nav class="bg-blue-600 text-white p-4 shadow">
      <div class="container mx-auto flex gap-6">
        <router-link to="/stok" class="hover:underline">📚 Stok Bahan Ajar</router-link>
        <router-link to="/tracking" class="hover:underline">🚚 Tracking DO</router-link>
      </div>
    </nav>

    <main class="container mx-auto p-4">
      <router-view />
    </main>
  </div>
</template>
