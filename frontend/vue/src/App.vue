<template>
  <div id="app">
    <h1>Link Shortener</h1>
    <ShortenForm />
    <LinkList />
    <Analytics />
  </div>
</template>

<script>
import ShortenForm from './components/ShortenForm.vue';
import LinkList from './components/LinkList.vue';
import Analytics from './components/Analytics.vue';

export default {
  name: 'App',
  components: {
    ShortenForm,
    LinkList,
    Analytics
  }
}
</script>

<style>
#app {
  text-align: center;
  margin-top: 50px;
}

h1 {
  font-size: 2.5em;
  color: #42b983;
}
</style>