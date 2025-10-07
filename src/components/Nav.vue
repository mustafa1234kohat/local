<template>
  <ul class="nav">
    <li v-for="nav in navs" :key="nav.id">
      <!-- prepend '/' so 'about' becomes '/about' -->
      <router-link
        v-if="nav.name === 'Home'"
        :to="'/' + nav.link"
        :class="[nav.active ? 'text-gray-600' : ' hover:text-green-500 transition']"
        @click="handleNavActive(nav.id)"
        class=""
        ><i class="fa-solid fa-house"></i
      ></router-link>
      <router-link
        v-else
        :to="'/' + nav.link"
        :class="[nav.active ? 'text-white' : ' hover:text-green-500 transition']"
        @click="handleNavActive(nav.id)"
        class=""
      >
        {{ nav.name }}
      </router-link>
    </li>
  </ul>
</template>
<script setup>
import { ref } from "vue";
// import CartBtn from "./CartBtn.vue";
import { navData } from "@/data/data.js";

const navs = ref(navData);

console.log(navs.value);
navs.value.active = false;
const handleNavActive = (id) => {
  navs.value.forEach((nav) => {
    nav.active = nav.id === id;
  });
};
</script>
