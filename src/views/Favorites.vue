<template>
    <div>
      <div class="item-list">
        <LibraryItem
          v-for="item in favorites"
          :key="item.id"
          :item="item"
          @toggle-status="toggleStatus"
          @delete-item="deleteItem"
          @toggle-favorite="toggleFavorite"
        />
      </div>
      <router-link to="/library" class="button">Retour à la bibliothèque</router-link>
    </div>
  </template>
  
  <script>
  import LibraryItem from '@/components/LibraryItem.vue'
  import { mapGetters, mapActions } from 'vuex'
  
  export default {
    name: 'Favorites',
    components: { LibraryItem },
    computed: {
      ...mapGetters(['favoriteItems']),
      favorites() {
        return this.favoriteItems
      }
    },
    methods: {
      ...mapActions(['toggleStatus', 'deleteItem', 'toggleFavorite'])
    }
  }
  </script>
  
