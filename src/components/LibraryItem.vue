<template>
    <div class="library-item">
      <img v-if="item.image" :src="item.image" alt="Couverture" class="cover-image" />
  
      <h2>{{ item.title }}</h2>
      <p>{{ item.author }}</p>
      <p>Année : {{ item.year }}</p>
      <p class="status">{{ item.status }}</p>
  
      <div class="item-actions">
        <button class="button" @click="$emit('toggle-status', item.id)">
          Marquer comme {{ toggleText }}
        </button>
        <button class="button" @click="$emit('delete-item', item.id)">
          Supprimer
        </button>
        <button class="button" @click="$emit('toggle-favorite', item.id)">
          {{ item.favorite ? 'Retirer des favoris' : 'Ajouter aux favoris' }}
        </button>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'LibraryItem',
    props: {
      item: {
        type: Object,
        required: true
      }
    },
    computed: {
      toggleText() {
        if (this.item.status === 'non lu') return 'lu'
        if (this.item.status === 'lu') return 'non lu'
        if (this.item.status === 'non vu') return 'vu'
        if (this.item.status === 'vu') return 'non vu'
        return ''
      }
    }
  }
  </script>
  
  <style scoped>
  .cover-image {
    max-width: 100%;
    height: auto;
    display: block;
    margin-bottom: 10px;
    border-radius: 4px;
  }
  </style>
  