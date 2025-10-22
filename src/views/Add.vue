<template>
    <div>
      <AddItem @add-item="handleAddItem" />
    </div>
  </template>
  
  <script>
  import AddItem from '@/components/AddItem.vue'
  import { mapActions } from 'vuex'
  import Swal from 'sweetalert2'
  
  export default {
    name: 'Add',
    components: {
      AddItem
    },
    methods: {
      ...mapActions({ addItemAction: 'addItem' }),
      handleAddItem(newItem) {
        this.addItemAction(newItem)
        Swal.fire({
          title: 'Ajouté !',
          text: 'Vous avez bien ajouté cela dans la bibliothèque !',
          icon: 'success'
        })
        this.$router.push({ name: 'Library' })
      }
    }
  }
  </script>
  
  