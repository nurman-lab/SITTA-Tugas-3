<template>
  <div class="stok-page">
    <h1 class="text-2xl font-bold mb-4">📚 Daftar Stok Bahan Ajar UT</h1>

    <FilterSortPanel
      :upbjjList="upbjjList"
      :kategoriList="kategoriList"
      @filter-changed="handleFilter"
      @sort-changed="handleSort"
      @reset-filters="resetFilters"
    />

    <BahanAjarForm @new-item="addItem" />

    <table class="w-full text-sm text-left text-gray-700 border border-gray-300 shadow rounded-lg">
      <thead class="text-xs uppercase bg-gray-100 text-gray-600">
        <tr>
          <th class="px-4 py-2">Kode</th>
          <th class="px-4 py-2">Judul</th>
          <th class="px-4 py-2">Kategori</th>
          <th class="px-4 py-2">UT Daerah</th>
          <th class="px-4 py-2">Rak</th>
          <th class="px-4 py-2">Harga</th>
          <th class="px-4 py-2">Stok</th>
          <th class="px-4 py-2">Safety</th>
          <th class="px-4 py-2">Status</th>
          <th class="px-4 py-2">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(item, index) in filteredStok"
          :key="index"
          :class="['hover:bg-gray-50 transition-colors', statusClass(item)]"
        >
          <td class="px-4 py-2">{{ item.kode }}</td>
          <td class="px-4 py-2">{{ item.judul }}</td>
          <td class="px-4 py-2">{{ item.kategori }}</td>
          <td class="px-4 py-2">{{ item.upbjj }}</td>
          <td class="px-4 py-2">{{ item.lokasiRak }}</td>
          <td class="px-4 py-2">Rp {{ item.harga.toLocaleString() }}</td>
          <td class="px-4 py-2">{{ item.qty }} buah</td>
          <td class="px-4 py-2">{{ item.safety }} buah</td>
          <td class="px-4 py-2 relative">
            <span
              class="status-tooltip cursor-pointer underline decoration-dotted"
              @mouseenter="showTooltip(item.catatanHTML, $event)"
              @mouseleave="hideTooltip"
            >
              {{ getStatusText(item) }}
            </span>
          </td>
          <td class="px-4 py-2 space-x-2">
            <button @click="editItem(index)">✏️</button>
            <button @click="confirmDelete(index)">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Tooltip preview -->
    <div
      v-if="tooltip"
      class="tooltip fixed bg-white border p-2 text-sm rounded shadow z-50"
      :style="{ top: tooltipY + 'px', left: tooltipX + 'px' }"
      v-html="tooltip"
    ></div>
  </div>
</template>

<script>
import stokData from "@/assets/dataBahanAjar.json";
import FilterSortPanel from "@/components/FilterSortPanel.vue";
import BahanAjarForm from "@/components/BahanAjarForm.vue";

export default {
  components: {
    FilterSortPanel,
    BahanAjarForm,
  },
  data() {
    return {
      allStok: stokData.stok,
      filteredStok: stokData.stok,
      upbjjList: stokData.upbjjList,
      kategoriList: stokData.kategoriList,
      tooltip: "",
      tooltipX: 0,
      tooltipY: 0,
    };
  },
  methods: {
    getStatusText(item) {
      if (item.qty === 0) return "Kosong";
      if (item.qty < item.safety) return "Menipis";
      return "Aman";
    },
    statusClass(item) {
      if (item.qty === 0) return "bg-red-100 text-red-700";
      if (item.qty < item.safety) return "bg-yellow-100 text-yellow-700";
      return "bg-green-100 text-green-700";
    },
    showTooltip(content, event) {
      this.tooltip = content;
      this.tooltipX = event.clientX + 10;
      this.tooltipY = event.clientY + 10;
    },
    hideTooltip() {
      this.tooltip = "";
    },
    handleFilter(filters) {
      this.filteredStok = this.allStok.filter(item => {
        const upbjjMatch = !filters.upbjj || item.upbjj === filters.upbjj;
        const kategoriMatch = !filters.kategori || item.kategori === filters.kategori;
        const reOrderMatch =
          !filters.reOrder || item.qty < item.safety || item.qty === 0;
        return upbjjMatch && kategoriMatch && reOrderMatch;
      });
    },
    handleSort(key) {
      this.filteredStok = [...this.filteredStok].sort((a, b) => {
        if (key === "judul") return a.judul.localeCompare(b.judul);
        if (key === "qty") return b.qty - a.qty;
        if (key === "harga") return b.harga - a.harga;
        return 0;
      });
    },
    resetFilters() {
      this.filteredStok = this.allStok;
    },
    addItem(newItem) {
      this.allStok.push(newItem);
      this.filteredStok = [...this.allStok];
    },
    editItem(index) {
      alert("Fitur edit bisa kamu kembangkan dari form yang sama 😉");
    },
    confirmDelete(index) {
      if (confirm("Yakin ingin menghapus data ini?")) {
        const kode = this.filteredStok[index].kode;
        this.allStok = this.allStok.filter((item) => item.kode !== kode);
        this.filteredStok = [...this.allStok];
      }
    },
  },
};
</script>

<style scoped>
.tooltip {
  pointer-events: none;
}
</style>