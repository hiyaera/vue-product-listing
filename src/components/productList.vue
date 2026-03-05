<template>
  <div>
    <ProductFilter
      v-model:search="search"
      v-model:category="category"
      :categories="categories"
    />

    <ProductItem
      v-for="product in filteredProducts"
      :key="product.id"
      :product="product"
    />
  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import products from "../assets/products.json"

import ProductItem from "./ProductItem.vue"
import ProductFilter from "./ProductFilter.vue"

const search = ref("")
const category = ref("")

const categories = [...new Set(products.map(p => p.category))]

const filteredProducts = computed(() => {
  return products.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.value.toLowerCase())

    const matchesCategory =
      !category.value || p.category === category.value

    return matchesSearch && matchesCategory
  })
})
</script>