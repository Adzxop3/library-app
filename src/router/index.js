import Vue from 'vue'
import Router from 'vue-router'
import Library from '@/views/Library.vue'
import Add from '@/views/Add.vue'
import Favorites from '@/views/Favorites.vue'

Vue.use(Router)

export default new Router({
  mode: 'hash',
  routes: [
    { path: '/', redirect: '/library' },
    { path: '/library', name: 'Library', component: Library },
    { path: '/add', name: 'Add', component: Add },
    { path: '/favorites', name: 'Favorites', component: Favorites }
  ]
})
