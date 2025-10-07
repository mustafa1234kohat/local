<template>
  <div class="cartBtn flex items-center gap-2 relative">
    <router-link to="/cart" class="cart text-blue-600 font-semibold">
      <i class="fa-solid fa-cart-shopping"></i>
    </router-link>
    <span
      class="absolute -top-3 left-1 bg-red-500 text-white p-1 rounded-full w-5 h-5 textt-[10px] flex justify-center items-center text-[12px]"
    >
      {{ count }}
    </span>

    <!-- Button to test function -->
  </div>
</template>

<script>
export default {
  name: "CartBtn", // ✅ important: give your component a name
  data() {
    return {
      count: 3, // initial value
    };
  },

  methods: {},
};
</script>
