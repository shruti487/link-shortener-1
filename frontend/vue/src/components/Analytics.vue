<template>
  <div class="analytics">
    <h1>Link Analytics</h1>
    <table>
      <thead>
        <tr>
          <th>Short URL</th>
          <th>Original URL</th>
          <th>Clicks</th>
          <th>Created At</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="link in links" :key="link.id">
          <td>{{ link.shortUrl }}</td>
          <td>{{ link.originalUrl }}</td>
          <td>{{ link.clicks }}</td>
          <td>{{ new Date(link.createdAt).toLocaleString() }}</td>
        </tr>
      </tbody>
    </table>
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
    this.fetchAnalytics();
  },
  methods: {
    async fetchAnalytics() {
      try {
        const response = await fetch('/api/analytics');
        this.links = await response.json();
      } catch (error) {
        console.error('Error fetching analytics:', error);
      }
    }
  }
};
</script>

<style scoped>
.analytics {
  padding: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ddd;
  padding: 8px;
}

th {
  background-color: #f2f2f2;
}
</style>