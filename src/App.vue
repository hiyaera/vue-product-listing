<template>
  <div>
    <h1>Product Store</h1>

    <CartSummary />

    <ProductList />
  </div>
</template>

<script setup>
import ProductList from "./components/ProductList.vue"
import CartSummary from "./components/CartSummary.vue"
</script>