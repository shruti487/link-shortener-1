<template>
  <div class="shorten-form">
    <h2>Shorten Your URL</h2>
    <form @submit.prevent="submitForm">
      <input
        type="text"
        v-model="url"
        placeholder="Enter your URL"
        required
      />
      <input
        type="text"
        v-model="customAlias"
        placeholder="Custom alias (optional)"
      />
      <button type="submit">Shorten</button>
    </form>
    <div v-if="shortenedUrl">
      <p>Shortened URL: <a :href="shortenedUrl" target="_blank">{{ shortenedUrl }}</a></p>
      <button @click="generateQRCode">Generate QR Code</button>
      <img v-if="qrCode" :src="qrCode" alt="QR Code" />
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      url: '',
      customAlias: '',
      shortenedUrl: '',
      qrCode: ''
    };
  },
  methods: {
    async submitForm() {
      const response = await fetch('/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          url: this.url,
          alias: this.customAlias
        })
      });
      const data = await response.json();
      this.shortenedUrl = data.shortenedUrl;
    },
    generateQRCode() {
      this.qrCode = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(this.shortenedUrl)}`;
    }
  }
};
</script>

<style scoped>
.shorten-form {
  max-width: 400px;
  margin: auto;
  text-align: center;
}
input {
  width: 100%;
  padding: 10px;
  margin: 5px 0;
}
button {
  padding: 10px 15px;
  background-color: #28a745;
  color: white;
  border: none;
  cursor: pointer;
}
button:hover {
  background-color: #218838;
}
</style>