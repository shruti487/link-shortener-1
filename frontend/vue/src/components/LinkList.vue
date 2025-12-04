<template>
  <div>
    <h2>Shortened Links</h2>
    <ul>
      <li v-for="link in links" :key="link.id">
        <a :href="link.shortUrl" target="_blank">{{ link.shortUrl }}</a>
        <span> - Original: {{ link.originalUrl }}</span>
        <span> - Clicks: {{ link.clicks }}</span>
        <span> - Created: {{ link.createdAt }}</span>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      links: []
    };
  },
  created() {
    this.fetchLinks();
  },
  methods: {
    async fetchLinks() {
      try {
        const response = await fetch('http://localhost:5000/api/links'); // Adjust the URL as needed
        this.links = await response.json();
      } catch (error) {
        console.error('Error fetching links:', error);
      }
    }
  }
};
</script>

<style scoped>
h2 {
  color: #333;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  margin: 10px 0;
}
a {
  text-decoration: none;
  color: #007bff;
}
a:hover {
  text-decoration: underline;
}
</style>