import { defineStore } from "pinia"

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: []
  }),

  actions: {
    addToCart(product) {
      this.items.push(product)
    },

    removeFromCart(id) {
      const index = this.items.findIndex(p => p.id === id)
      if (index !== -1) this.items.splice(index, 1)
    }
  },

  getters: {
    itemCount: (state) => state.items.length,

    totalPrice: (state) =>
      state.items.reduce((sum, item) => sum + item.price, 0)
  }
})