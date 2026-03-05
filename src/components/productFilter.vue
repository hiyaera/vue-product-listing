<template>
  <div>
    <input
      :value="search"
      @input="$emit('update:search', $event.target.value)"
      placeholder="Search products..."
    />

    <select
      :value="category"
      @change="$emit('update:category', $event.target.value)"
    >
      <option value="">All Categories</option>
      <option v-for="c in categories" :key="c" :value="c">
        {{ c }}
      </option>
    </select>
  </div>
</template>

<script setup>
defineProps({
  search: String,
  category: String,
  categories: Array
})

defineEmits(["update:search", "update:category"])
</script>