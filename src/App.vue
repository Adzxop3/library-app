<template>
    <div id="app">
      <header>
        <h1>Ma Bibliothèque</h1>
        <nav>
          <router-link to="/library">Bibliothèque</router-link>
          <router-link to="/add">Ajouter</router-link>
          <router-link to="/favorites">Favoris</router-link>
        </nav>
      </header>
      <div class="container">
        <router-view></router-view>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'App'
  }
  </script>
  
  <style src="./assets/styles.css"></style>
  