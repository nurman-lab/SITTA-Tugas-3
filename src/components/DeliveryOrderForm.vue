<template>
  <div class="bg-white p-4 rounded shadow-md mb-6 border">
    <h3 class="text-lg font-semibold mb-2">➕ Tambah Delivery Order Baru</h3>

    <form @submit.prevent="submitForm" class="grid grid-cols-2 md:grid-cols-3 gap-4">
      <input v-model="form.nim" class="input" placeholder="NIM" required />
      <input v-model="form.nama" class="input" placeholder="Nama" required />

      <label class="text-sm">
        Ekspedisi:
        <select v-model="form.ekspedisi" class="input" required>
          <option disabled value="">-- Pilih --</option>
          <option v-for="e in ekspedisiList" :key="e.kode" :value="e.nama">
            {{ e.nama }}
          </option>
        </select>
      </label>

      <label class="text-sm">
        Paket Bahan Ajar:
        <select v-model="form.paket" @change="updateHarga" class="input" required>
          <option disabled value="">-- Pilih Paket --</option>
          <option v-for="p in paketList" :key="p.kode" :value="p.kode">
            {{ p.kode }} - {{ p.nama }}
          </option>
        </select>
      </label>

      <div v-if="selectedPaket" class="col-span-full text-sm">
        <p><strong>Isi Paket:</strong></p>
        <ul class="list-disc list-inside ml-4 text-gray-700">
          <li v-for="isi in selectedPaket.isi" :key="isi">📘 {{ isi }}</li>
        </ul>
      </div>

      <input v-model="form.tanggalKirim" type="date" class="input" required />

      <div class="col-span-full text-sm text-gray-600">
        <p><strong>Total:</strong> Rp {{ form.total.toLocaleString() }}</p>
      </div>

      <button
        type="submit"
        class="col-span-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
      >
        Simpan DO
      </button>
    </form>
  </div>
</template>

<script>
import data from "@/assets/dataBahanAjar.json";

export default {
  data() {
    return {
      ekspedisiList: data.pengirimanList,
      paketList: data.paket,
      form: {
        no: "",
        nim: "",
        nama: "",
        ekspedisi: "",
        paket: "",
        tanggalKirim: "",
        total: 0,
        perjalanan: [],
      },
    };
  },
  computed: {
    selectedPaket() {
      return this.paketList.find((p) => p.kode === this.form.paket);
    },
  },
  methods: {
    generateNomorDO() {
      const year = new Date().getFullYear();
      const rand = Math.floor(Math.random() * 900 + 100);
      return `DO${year}-${rand}`;
    },
    updateHarga() {
      const paket = this.selectedPaket;
      if (paket) this.form.total = paket.harga;
    },
    submitForm() {
      this.form.no = this.generateNomorDO();
      this.$emit("do-created", { ...this.form });
      this.resetForm();
    },
    resetForm() {
      this.form = {
        no: "",
        nim: "",
        nama: "",
        ekspedisi: "",
        paket: "",
        tanggalKirim: "",
        total: 0,
        perjalanan: [],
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
