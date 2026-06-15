<template>
  <div class="bg-white p-4 rounded shadow-md border mb-6">
    <h3 class="text-lg font-semibold mb-2">➕ Tambah / Edit Bahan Ajar</h3>
    <form @submit.prevent="submitForm" class="grid grid-cols-2 md:grid-cols-3 gap-4">
      <input v-model="form.kode" class="input" placeholder="Kode MK" required />
      <input v-model="form.judul" class="input" placeholder="Judul MK" required />
      <select v-model="form.kategori" class="input" required>
        <option disabled value="">-- Pilih Kategori --</option>
        <option v-for="k in kategoriList" :key="k" :value="k">{{ k }}</option>
      </select>
      <select v-model="form.upbjj" class="input" required>
        <option disabled value="">-- Pilih UT Daerah --</option>
        <option v-for="u in upbjjList" :key="u" :value="u">{{ u }}</option>
      </select>
      <input v-model="form.lokasiRak" class="input" placeholder="Lokasi Rak" required />
      <input v-model.number="form.harga" class="input" placeholder="Harga (Rp)" type="number" required />
      <input v-model.number="form.qty" class="input" placeholder="Qty (buah)" type="number" required />
      <input v-model.number="form.safety" class="input" placeholder="Safety Stok" type="number" required />
      <input v-model="form.catatanHTML" class="input" placeholder="Catatan HTML (opsional)" />

      <button
        type="submit"
        class="col-span-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
      >
        Simpan
      </button>
    </form>
  </div>
</template>

<script>
import stokData from "@/assets/dataBahanAjar.json";

export default {
  props: {
    item: Object, // optional untuk edit future
  },
  data() {
    return {
      kategoriList: stokData.kategoriList,
      upbjjList: stokData.upbjjList,
      form: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      },
    };
  },
  methods: {
    submitForm() {
      if (!this.form.kode || !this.form.judul) {
        alert("Kode dan Judul wajib diisi!");
        return;
      }
      this.$emit("new-item", { ...this.form });
      this.resetForm();
    },
    resetForm() {
      this.form = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      };
    },
  },
};
</script>

<style scoped>
.input {
  @apply px-2 py-1 border rounded w-full;
}
</style>
