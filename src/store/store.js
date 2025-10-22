import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const LOCAL_STORAGE_KEY = 'libraryItems'

function saveToLocalStorage(items) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items))
}

function loadFromLocalStorage() {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export default new Vuex.Store({
  state: {
    items: loadFromLocalStorage()
  },
  mutations: {
    ADD_ITEM(state, item) {
      state.items.push(item)
      saveToLocalStorage(state.items)
    },
    DELETE_ITEM(state, id) {
      state.items = state.items.filter(item => item.id !== id)
      saveToLocalStorage(state.items)
    },
    TOGGLE_STATUS(state, id) {
      const item = state.items.find(item => item.id === id)
      if (item) {
        if (item.status === 'non lu') {
          item.status = 'lu'
        } else if (item.status === 'lu') {
          item.status = 'non lu'
        } else if (item.status === 'non vu') {
          item.status = 'vu'
        } else if (item.status === 'vu') {
          item.status = 'non vu'
        }
        saveToLocalStorage(state.items)
      }
    },
    TOGGLE_FAVORITE(state, id) {
      const item = state.items.find(item => item.id === id)
      if (item) {
        item.favorite = !item.favorite
        saveToLocalStorage(state.items)
      }
    }
  },
  actions: {
    addItem({ commit }, item) {
      commit('ADD_ITEM', item)
    },
    deleteItem({ commit }, id) {
      commit('DELETE_ITEM', id)
    },
    toggleStatus({ commit }, id) {
      commit('TOGGLE_STATUS', id)
    },
    toggleFavorite({ commit }, id) {
      commit('TOGGLE_FAVORITE', id)
    }
  },
  getters: {
    allItems: state => state.items,
    favoriteItems: state => state.items.filter(item => item.favorite)
  }
})
