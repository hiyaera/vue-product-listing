<template>
  <div class="cart">
    <h3>Cart Summary</h3>
    <p>Items: {{ cart.itemCount }}</p>
    <p>Total: ${{ cart.totalPrice.toFixed(2) }}</p>
  </div>
</template>

<script setup>
import { useCartStore } from "../stores/cartStore"

const cart = useCartStore()
</script>