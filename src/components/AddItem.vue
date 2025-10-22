<template>
    <form @submit.prevent="handleSubmit">
      <label for="title">Titre</label>
      <input type="text" id="title" v-model="title" required />
      <div class="button-group">
        <button type="button" class="button" @click="fetchOmdbData">Rechercher infos OMDb</button>
        <button type="button" class="button" @click="fetchGoogleData">Rechercher infos Google Books</button>
      </div>
      <div v-if="loading">Chargement...</div>
      <div v-if="error" style="color:red;">{{ error }}</div>
      <div v-if="omdbData">
        <p>OMDb - Titre: {{ omdbData.Title }}</p>
        <p>OMDb - Année: {{ omdbData.Year }}</p>
        <p>OMDb - Réalisateur: {{ omdbData.Director }}</p>
        <img v-if="omdbData.Poster && omdbData.Poster !== 'N/A'" :src="omdbData.Poster" alt="Affiche OMDb" class="cover-image" />
      </div>
      <div v-if="googleData">
        <p>Google Books - Titre: {{ googleData.title }}</p>
        <p>Google Books - Année: {{ googleData.publishedDate ? googleData.publishedDate.split('-')[0] : '' }}</p>
        <p>Google Books - Auteur: {{ googleData.authors ? googleData.authors.join(', ') : '' }}</p>
        <img v-if="googleData.imageLinks && googleData.imageLinks.thumbnail" :src="googleData.imageLinks.thumbnail" alt="Couverture Google Books" class="cover-image" />
      </div>
      <label for="author">Auteur/Réalisateur</label>
      <input type="text" id="author" v-model="author" required />
      <label for="year">Année</label>
      <input type="number" id="year" v-model="year" required />
      <label for="status">Statut</label>
      <select id="status" v-model="status">
        <option value="non lu">Non lu</option>
        <option value="lu">Lu</option>
        <option value="non vu">Non vu</option>
        <option value="vu">Vu</option>
      </select>
      <label for="image">Couverture/Affiche (URL)</label>
      <input type="text" id="image" v-model="image" placeholder="https://..." />
      <button type="submit" class="button">Ajouter à la bibliothèque</button>
    </form>
  </template>
  
  <script>
  export default {
    name: 'AddItem',
    data() {
      return {
        title: '',
        author: '',
        year: new Date().getFullYear(),
        status: 'non lu',
        image: '',
        omdbData: null,
        googleData: null,
        loading: false,
        error: ''
      }
    },
    methods: {
      async fetchOmdbData() {
        if (!this.title) return;
        this.loading = true;
        this.error = '';
        this.omdbData = null;
        try {
          const response = await fetch(`https://www.omdbapi.com/?apikey=cc8ae10d&t=${encodeURIComponent(this.title)}`);
          const data = await response.json();
          if (data.Response === 'False') {
            this.error = data.Error;
          } else {
            this.omdbData = data;
            this.title = data.Title || this.title;
            this.author = data.Director || this.author;
            this.year = data.Year || this.year;
            if (data.Poster && data.Poster !== 'N/A') {
              this.image = data.Poster;
            }
          }
        } catch (err) {
          this.error = "Erreur lors de la récupération des données OMDb.";
        } finally {
          this.loading = false;
        }
      },
      async fetchGoogleData() {
        if (!this.title) return;
        this.loading = true;
        this.error = '';
        this.googleData = null;
        try {
          const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(this.title)}&maxResults=1`);
          const data = await response.json();
          if (!data.items || data.items.length === 0) {
            this.error = 'Aucun résultat trouvé pour Google Books';
          } else {
            const book = data.items[0].volumeInfo;
            this.googleData = book;
            this.title = book.title || this.title;
            this.author = (book.authors && book.authors.join(', ')) || this.author;
            if (book.publishedDate) {
              this.year = book.publishedDate.split('-')[0] || this.year;
            }
            this.image = (book.imageLinks && book.imageLinks.thumbnail) || this.image;
          }
        } catch (err) {
          this.error = "Erreur lors de la récupération des données Google Books.";
        } finally {
          this.loading = false;
        }
      },
      handleSubmit() {
        const newItem = {
          id: Date.now(),
          title: this.title,
          author: this.author,
          year: this.year,
          status: this.status,
          favorite: false,
          image: this.image
        }
        this.$emit('add-item', newItem)
        this.title = ''
        this.author = ''
        this.year = new Date().getFullYear()
        this.status = 'non lu'
        this.image = ''
        this.omdbData = null
        this.googleData = null
      }
    }
  }
  </script>
  
  <style scoped>
  .button-group {
    display: flex;
    gap: 10px;
    margin-bottom: 10px;
  }
  .cover-image {
    width: 150px;
    height: 225px;
    object-fit: cover;
    border-radius: 4px;
    margin-bottom: 10px;
  }
  </style>
  