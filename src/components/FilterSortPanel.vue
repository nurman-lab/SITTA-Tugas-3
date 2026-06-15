<template>
  <div class="bg-white p-4 rounded shadow-md mb-6 border">
    <h3 class="text-lg font-semibold mb-2">🔍 Filter & Sort</h3>

    <div class="flex flex-wrap gap-4 mb-2">
      <label class="flex flex-col text-sm">
        UT Daerah:
        <select v-model="selectedUpbjj" @change="updateFilter" class="form-select px-2 py-1 border rounded">
          <option value="">-- Semua --</option>
          <option v-for="u in upbjjList" :key="u" :value="u">{{ u }}</option>
        </select>
      </label>

      <label v-if="selectedUpbjj" class="flex flex-col text-sm">
        Kategori:
        <select v-model="selectedKategori" @change="updateFilter" class="form-select px-2 py-1 border rounded">
          <option value="">-- Semua --</option>
          <option v-for="k in kategoriList" :key="k" :value="k">{{ k }}</option>
        </select>
      </label>

      <label class="text-sm mt-6">
        <input type="checkbox" v-model="onlyReorder" @change="updateFilter" class="mr-1" />
        Tampilkan stok kritis
      </label>
    </div>

    <div class="mb-2">
      <label class="text-sm">Urutkan:
        <select v-model="selectedSort" @change="updateSort" class="form-select px-2 py-1 border rounded">
          <option value="">-- Default --</option>
          <option value="judul">Judul</option>
          <option value="qty">Stok</option>
          <option value="harga">Harga</option>
        </select>
      </label>
    </div>

    <button
      class="bg-gray-200 text-sm px-4 py-1 rounded hover:bg-gray-300"
      @click="reset"
    >
      Reset Filter
    </button>
  </div>
</template>

<script>
export default {
  props: {
    upbjjList: Array,
    kategoriList: Array,
  },
  data() {
    return {
      selectedUpbjj: "",
      selectedKategori: "",
      onlyReorder: false,
      selectedSort: "",
    };
  },
  methods: {
    updateFilter() {
      this.$emit("filter-changed", {
        upbjj: this.selectedUpbjj,
        kategori: this.selectedKategori,
        reOrder: this.onlyReorder,
      });
    },
    updateSort() {
      this.$emit("sort-changed", this.selectedSort);
    },
    reset() {
      this.selectedUpbjj = "";
      this.selectedKategori = "";
      this.onlyReorder = false;
      this.selectedSort = "";
      this.$emit("reset-filters");
    },
  },
};
</script>
