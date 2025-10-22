<template>
    <div>
      <div class="filters">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Rechercher par titre ou auteur/réalisateur"
        />
        <select v-model="statusFilter">
          <option value="all">Tous les statuts</option>
          <option value="non lu">Non lu</option>
          <option value="lu">Lu</option>
          <option value="non vu">Non vu</option>
          <option value="vu">Vu</option>
        </select>
        <input
          type="number"
          v-model="yearFilter"
          placeholder="Filtrer par année"
        />
      </div>
  
      <div class="item-list">
        <LibraryItem
          v-for="item in filteredItems"
          :key="item.id"
          :item="item"
          @toggle-status="toggleStatus"
          @delete-item="handleDelete"
          @toggle-favorite="toggleFavorite"
        />
      </div>
  
      <router-link to="/add" class="button">Ajouter à la bibliothèque</router-link>
    </div>
  </template>
  
  <script>
  import LibraryItem from '@/components/LibraryItem.vue'
  import { mapGetters, mapActions } from 'vuex'
  import Swal from 'sweetalert2'
  
  export default {
    name: 'Library',
    components: { LibraryItem },
    data() {
      return {
        searchQuery: '',
        statusFilter: 'all',
        yearFilter: ''
      }
    },
    computed: {
      ...mapGetters(['allItems']),
      filteredItems() {
        return this.allItems.filter(item => {
          const matchesSearch =
            item.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            item.author.toLowerCase().includes(this.searchQuery.toLowerCase())
  
          const matchesStatus =
            this.statusFilter === 'all' ? true : item.status === this.statusFilter
  
          const matchesYear =
            this.yearFilter === '' ? true : item.year == this.yearFilter
  
          return matchesSearch && matchesStatus && matchesYear
        })
      }
    },
    methods: {
      ...mapActions(['toggleStatus', 'deleteItem', 'toggleFavorite']),
      handleDelete(id) {
        Swal.fire({
          title: "Supprimer cet élément ?",
          text: "Cette action est irréversible !",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "Oui, supprime-le !"
        }).then((result) => {
          if (result.isConfirmed) {
            this.deleteItem(id)
            Swal.fire({
              title: "Supprimé !",
              text: "L'élément a été retiré de la bibliothèque.",
              icon: "success"
            })
          }
        })
      }
    }
  }
  </script>
  
  <style scoped>
  .filters {
    margin-bottom: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .filters input[type="text"],
  .filters input[type="number"],
  .filters select {
    flex: 1;
    min-width: 200px;
    padding: 8px;
  }
  </style>
  