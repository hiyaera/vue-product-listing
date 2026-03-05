<template>
  <div class="product">
    <h3>{{ product.name }}</h3>
    <p>${{ product.price }}</p>
    <p>{{ product.category }}</p>

    <button @click="addToCart(product)">Add</button>
    <button @click="removeFromCart(product.id)">Remove</button>
  </div>
</template>

<script setup>
import { useCartStore } from "../stores/cartStore"

const props = defineProps({
  product: Object
})

const cart = useCartStore()

const addToCart = (product) => {
  cart.addToCart(product)
}

const removeFromCart = (id) => {
  cart.removeFromCart(id)
}
</script>