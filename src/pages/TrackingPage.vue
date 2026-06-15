
<template>
  <div class="tracking-page">
    <h1 class="text-2xl font-bold mb-4">🚚 Tracking Delivery Order (DO)</h1>

    <div class="mb-4">
      <input
        v-model="searchQuery"
        class="w-full max-w-lg border px-4 py-2 rounded shadow"
        placeholder="Cari berdasarkan Nomor DO atau NIM"
        @keyup.enter="handleSearch"
        @keyup.esc="resetSearch"
      />
    </div>

    <DeliveryOrderForm @do-created="addDeliveryOrder" />

    <div v-if="filteredDOs.length === 0">
      <p class="text-gray-500">⚠️ Tidak ada hasil yang ditemukan.</p>
    </div>

    <div v-else>
      <div
        v-for="(order, index) in filteredDOs"
        :key="index"
        class="border border-gray-300 p-4 rounded shadow mb-6"
      >
        <h3 class="font-bold text-lg">📦 {{ order.no }}</h3>
        <p><strong>NIM:</strong> {{ order.nim }}</p>
        <p><strong>Nama:</strong> {{ order.nama }}</p>
        <p><strong>Ekspedisi:</strong> {{ order.ekspedisi }}</p>
        <p><strong>Paket:</strong> {{ order.paket }}</p>
        <p><strong>Tanggal Kirim:</strong> {{ formatTanggal(order.tanggalKirim) }}</p>
        <p><strong>Total:</strong> Rp {{ order.total.toLocaleString() }}</p>

        <div class="mt-4">
          <h4 class="font-semibold mb-1">📍 Status Perjalanan:</h4>
          <ul class="list-disc list-inside text-sm mb-2">
            <li v-for="(p, idx) in order.perjalanan" :key="idx">
              🕒 {{ p.waktu }} — {{ p.keterangan }}
            </li>
          </ul>

          <form @submit.prevent="addProgress(index)" class="flex gap-2">
            <input
              v-model="newProgress[index]"
              class="flex-1 border px-2 py-1 rounded"
              placeholder="Tambah keterangan perjalanan"
            />
            <button
              type="submit"
              class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
            >
              Tambah
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import data from "@/assets/dataBahanAjar.json";
import DeliveryOrderForm from "@/components/DeliveryOrderForm.vue";

export default {
  components: { DeliveryOrderForm },
  data() {
    return {
      DOs: [],
      searchQuery: "",
      filteredDOs: [],
      newProgress: {},
    };
  },
  mounted() {
    this.DOs = this.loadInitialData();
    this.filteredDOs = [...this.DOs];
  },
  methods: {
    loadInitialData() {
      return data.tracking.map((obj) => {
        const [no, value] = Object.entries(obj)[0];
        return {
          no,
          ...value,
          perjalanan: value.perjalanan || [],
        };
      });
    },
    formatTanggal(dateStr) {
      const options = { day: "numeric", month: "long", year: "numeric" };
      return new Date(dateStr).toLocaleDateString("id-ID", options);
    },
    handleSearch() {
      const q = this.searchQuery.toLowerCase();
      this.filteredDOs = this.DOs.filter(
        (d) =>
          d.no.toLowerCase().includes(q) || d.nim.toLowerCase().includes(q)
      );
    },
    resetSearch() {
      this.searchQuery = "";
      this.filteredDOs = [...this.DOs];
    },
    addDeliveryOrder(newDO) {
      this.DOs.push(newDO);
      this.filteredDOs = [...this.DOs];
    },
    addProgress(index) {
      const now = new Date().toISOString().replace("T", " ").split(".")[0];
      const desc = this.newProgress[index];
      if (!desc) return;
      this.DOs[index].perjalanan.push({ waktu: now, keterangan: desc });
      this.newProgress[index] = "";
    },
  },
};
</script>
