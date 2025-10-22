<template>
    <div class="item-list">
      <LibraryItem
        v-for="item in favorites"
        :key="item.id"
        :item="item"
        @toggle-status="$emit('toggle-status', item.id)"
        @delete-item="$emit('delete-item', item.id)"
        @toggle-favorite="$emit('toggle-favorite', item.id)"
      />
    </div>
  </template>
  
  <script>
  import LibraryItem from './LibraryItem.vue'
  export default {
    name: 'Favorites',
    props: {
      favorites: {
        type: Array,
        required: true
      }
    }
  }
  </script>
  
